const {chromium}=require('C:/Users/Tcl/AppData/Local/npm-cache/_npx/e41f203b7505f1fb/node_modules/playwright');
const fs=require('node:fs');

(async()=>{
 const browser=await chromium.launch({executablePath:'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',headless:true});
 const page=await browser.newPage({hasTouch:true});const results=[];const failures=[];
 page.on('pageerror',error=>failures.push(error.message));
 await page.goto('http://localhost:3000',{waitUntil:'networkidle'});await page.evaluate(()=>document.fonts.ready);
 const state=async()=>page.locator('#feedback').evaluate(root=>({active:[...root.querySelectorAll('[data-feedback-choice]')].findIndex(el=>el.getAttribute('aria-pressed')==='true'),reviews:[...root.querySelectorAll('.fb-review-panel')].map((el,i)=>({i,visible:getComputedStyle(el).visibility!=='hidden'&&+getComputedStyle(el).opacity>0.99})).filter(el=>el.visible).map(el=>el.i),impacts:[...root.querySelectorAll('.fb-impact-panel')].map((el,i)=>({i,visible:getComputedStyle(el).visibility!=='hidden'&&+getComputedStyle(el).opacity>0.99})).filter(el=>el.visible).map(el=>el.i)}));
 const choose=async(index)=>{
  const button=page.locator('[data-feedback-choice]').nth(index);
  await button.evaluate(el=>el.scrollIntoView({block:'center',behavior:'instant'}));
  await page.waitForFunction(i=>{const el=document.querySelectorAll('[data-feedback-choice]')[i];return getComputedStyle(el).visibility!=='hidden'&&+getComputedStyle(el).opacity>0.99},index);
  await button.click();await page.waitForTimeout(850);const s=await state();
  if(s.active!==index||s.reviews.join(',')!==String(index)||s.impacts.join(',')!==String(index))failures.push('Review selection failed: '+index);
  return s;
 };
 const checkDialog=async(label,index)=>{
  const s=await page.locator('#fb-review-popup').evaluate(el=>{const r=el.getBoundingClientRect();return {open:el.open,title:el.querySelector('h3').textContent,quote:el.querySelector('blockquote').textContent,focus:el.contains(document.activeElement),width:el.clientWidth,contentWidth:el.scrollWidth,bounds:{left:r.left,right:r.right,top:r.top,bottom:r.bottom},viewport:[innerWidth,innerHeight]}});
  const quote=await page.locator('.fb-review-panel blockquote').nth(index).textContent();
  if(!s.open||!s.focus||s.quote!==quote||s.contentWidth>s.width+1||s.bounds.left<15||s.bounds.right>s.viewport[0]-15||s.bounds.top<15||s.bounds.bottom>s.viewport[1]-15)failures.push(label+': popup geometry, content, or focus failed');
  results.push({dialog:label,...s});
 };

 for(const [width,height]of [[320,568],[360,640],[375,667],[390,844],[430,932],[568,320],[844,390],[768,1024],[1024,768],[1280,600],[1280,720],[1440,900],[1920,1080],[2560,1440]]){
  await page.setViewportSize({width,height});await page.waitForTimeout(350);await choose(0);
  const s=await page.locator('#feedback').evaluate(root=>({viewport:[innerWidth,innerHeight],width:root.clientWidth,contentWidth:root.scrollWidth,documentWidth:document.documentElement.scrollWidth,card:{width:root.querySelector('.fb-card').clientWidth,contentWidth:root.querySelector('.fb-card').scrollWidth,height:root.querySelector('.fb-card').clientHeight,contentHeight:root.querySelector('.fb-card').scrollHeight},selectors:[...root.querySelectorAll('[data-feedback-choice]')].map(el=>({width:el.clientWidth,contentWidth:el.scrollWidth,height:el.offsetHeight}))}));
  if(s.documentWidth>width||s.contentWidth>s.width+1||s.card.contentWidth>s.card.width+1||s.card.contentHeight>s.card.height+1||s.selectors.some(b=>b.contentWidth>b.width+1||b.height<44))failures.push(width+'x'+height+': section overflow');results.push(s);
  await page.getByRole('button',{name:'Read full review',exact:true}).click();await page.waitForTimeout(450);await checkDialog(width+'x'+height,0);await page.keyboard.press('Escape');await page.waitForTimeout(300);
 }

 for(const [width,height]of [[1440,900],[320,568]]){
  await page.setViewportSize({width,height});await page.waitForTimeout(350);
  for(let i=0;i<3;i++){
   results.push({choice:i,viewport:[width,height],...await choose(i)});
   const opener=page.getByRole('button',{name:'Read full review',exact:true});if(width===320)await opener.tap();else await opener.click();await page.waitForTimeout(400);await checkDialog('review '+i+' at '+width,i);
   if(i===1)await page.screenshot({path:`output/feedback-${width}-popup.png`});
   await page.getByRole('button',{name:'Back to reviews',exact:true}).click();await page.waitForTimeout(300);
   if(!await opener.evaluate(el=>document.activeElement===el))failures.push(width+': focus was not restored');
  }
  await page.getByRole('button',{name:'Next testimonial'}).click();await page.waitForTimeout(850);if((await state()).active!==0)failures.push('Next did not wrap at '+width);
  await page.getByRole('button',{name:'Previous testimonial'}).click();await page.waitForTimeout(850);if((await state()).active!==2)failures.push('Previous did not wrap at '+width);
  await page.locator('.fb-card').focus();await page.keyboard.press('ArrowRight');await page.waitForTimeout(850);if((await state()).active!==0)failures.push('Keyboard arrow failed at '+width);
  await page.locator('#feedback').evaluate(el=>window.scrollTo(0,el.getBoundingClientRect().top+scrollY-document.querySelector('body>header').offsetHeight));await page.screenshot({path:`output/feedback-${width}.png`});
 }

 await page.setViewportSize({width:1440,height:900});await page.waitForTimeout(350);await choose(0);
 await page.locator('.fb-card').evaluate(el=>el.scrollIntoView({block:'center'}));await page.waitForTimeout(300);
 await page.getByRole('button',{name:'Play automatic reviews'}).click();await page.mouse.move(4,4);
 const progress=async()=>page.locator('.fb-progress').evaluate(el=>new DOMMatrix(getComputedStyle(el).transform).a);
 await page.waitForTimeout(300);const movingA=await progress();await page.waitForTimeout(600);const movingB=await progress();if(movingB<=movingA)failures.push('Autoplay progress is not advancing');
 await page.locator('.fb-card').hover();await page.waitForTimeout(120);const hoverA=await progress();await page.waitForTimeout(500);const hoverB=await progress();if(Math.abs(hoverB-hoverA)>0.002)failures.push('Hover did not pause autoplay');
 await page.mouse.move(4,4);await page.locator('.fb-card').focus();await page.waitForTimeout(100);const focusA=await progress();await page.waitForTimeout(450);const focusB=await progress();if(Math.abs(focusB-focusA)>0.002)failures.push('Keyboard focus did not pause autoplay');
 await page.getByRole('button',{name:'Next testimonial'}).focus();await page.mouse.move(4,4);await page.waitForTimeout(9500);
 if((await state()).active!==1)failures.push('Autoplay did not advance to the next review');results.push({autoplay:{movingA,movingB,hoverPaused:Math.abs(hoverB-hoverA)<=0.002,focusPaused:Math.abs(focusB-focusA)<=0.002,advanced:(await state()).active}});
 await page.evaluate(()=>window.scrollTo(0,0));await page.waitForTimeout(200);const offscreenA=await progress();await page.waitForTimeout(600);const offscreenB=await progress();if(Math.abs(offscreenA-offscreenB)>0.002)failures.push('Offscreen autoplay did not pause');results.push({offscreenPaused:Math.abs(offscreenA-offscreenB)<=0.002});

 await choose(1);await page.getByRole('button',{name:'Read full review',exact:true}).click();await page.waitForTimeout(400);
 for(const key of [...Array(5).fill('Tab'),...Array(4).fill('Shift+Tab')]){await page.keyboard.press(key);if(!await page.locator('#fb-review-popup').evaluate(el=>el.contains(document.activeElement)))failures.push('Popup focus escaped on '+key)}
 await page.mouse.click(4,4);await page.waitForTimeout(300);if(await page.locator('#fb-review-popup').evaluate(el=>el.open))failures.push('Backdrop did not dismiss popup');

 await page.setViewportSize({width:390,height:844});await choose(0);await page.locator('.fb-card').evaluate(el=>el.scrollIntoView({block:'center'}));
 await page.locator('.fb-card').dispatchEvent('pointerdown',{pointerType:'touch',clientX:300,clientY:300});await page.locator('.fb-card').dispatchEvent('pointerup',{pointerType:'touch',clientX:80,clientY:305});await page.waitForTimeout(850);if((await state()).active!==1)failures.push('Touch swipe did not advance review');results.push({touchSwipe:(await state()).active===1});

 await page.emulateMedia({reducedMotion:'reduce'});await page.waitForTimeout(400);await choose(2);const reduced=await state();if(reduced.active!==2||reduced.reviews.join(',')!=='2')failures.push('Reduced motion selection failed');
 if(await page.getByRole('button',{name:'Play automatic reviews'}).isVisible())failures.push('Autoplay control visible in reduced motion');results.push({reducedMotion:reduced});
 await page.addStyleTag({content:'html {font-size:200% !important}'});
 for(const [width,height]of [[1440,900],[320,568]]){
  await page.setViewportSize({width,height});await page.waitForTimeout(400);await choose(1);
  const zoom=await page.locator('#feedback').evaluate(root=>({width:root.clientWidth,contentWidth:root.scrollWidth,cardWidth:root.querySelector('.fb-card').clientWidth,cardContentWidth:root.querySelector('.fb-card').scrollWidth,selectors:[...root.querySelectorAll('[data-feedback-choice]')].map(el=>({width:el.clientWidth,contentWidth:el.scrollWidth}))}));
  if(zoom.contentWidth>zoom.width+1||zoom.cardContentWidth>zoom.cardWidth+1||zoom.selectors.some(el=>el.contentWidth>el.width+1))failures.push(width+': enlarged text overflow');results.push({enlargedText:zoom});
  await page.getByRole('button',{name:'Read full review',exact:true}).click();await page.waitForTimeout(200);await checkDialog('enlarged text at '+width,1);await page.keyboard.press('Escape');await page.waitForTimeout(200);
 }
 fs.writeFileSync('output/feedback-validation.json',JSON.stringify({results,failures},null,2));console.log(JSON.stringify({viewports:14,reviews:3,popups:22,autoplay:true,keyboard:true,touch:true,reducedMotion:true,enlargedText:true,failures},null,2));
 await browser.close();if(failures.length)process.exitCode=1;
})().catch(error=>{console.error(error);process.exit(1)});
