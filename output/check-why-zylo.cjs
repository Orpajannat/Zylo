const {chromium}=require('C:/Users/Tcl/AppData/Local/npm-cache/_npx/e41f203b7505f1fb/node_modules/playwright');
const fs=require('node:fs');

(async()=>{
 const browser=await chromium.launch({executablePath:'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',headless:true});
 const page=await browser.newPage();const failures=[];const results=[];
 const root='section[aria-labelledby=wz-heading]';
 page.on('pageerror',e=>failures.push(e.message));
 await page.goto('http://localhost:3000',{waitUntil:'networkidle'});await page.evaluate(()=>document.fonts.ready);
 const close=async()=>{await page.keyboard.press('Escape');await page.waitForTimeout(350)};
 const checkPopup=async(index,label)=>{
  const state=await page.locator('#wz-popup').evaluate(el=>{
   const r=el.getBoundingClientRect();return {title:el.querySelector('h3').textContent,visible:getComputedStyle(el).visibility,opacity:+getComputedStyle(el).opacity,inert:el.inert,hidden:el.getAttribute('aria-hidden'),rect:{left:r.left,right:r.right,top:r.top,bottom:r.bottom},viewport:[innerWidth,innerHeight],horizontalOverflow:el.scrollWidth>el.clientWidth,focus:el.contains(document.activeElement)};
  });
  const title=await page.locator('.wz-tile h3').nth(index).textContent();
  if(state.title!==title||state.visible!=='visible'||state.opacity<0.99||state.inert||state.hidden!=='false'||!state.focus)failures.push(`${label}: popup content/focus failed`);
  if(state.rect.left<15||state.rect.right>state.viewport[0]-15||state.rect.top<15||state.rect.bottom>state.viewport[1]-15||state.horizontalOverflow)failures.push(`${label}: popup is outside viewport`);
  results.push({popup:label,...state});
 };

 for(const [width,height]of [[320,568],[360,640],[375,667],[390,844],[430,932],[568,320],[844,390],[768,1024],[1024,768],[1280,600],[1280,720],[1440,900],[1920,1080],[2560,1440]]){
  await close();await page.evaluate(()=>window.scrollTo(0,0));await page.setViewportSize({width,height});await page.waitForTimeout(350);
  await page.locator('[data-reason-button]').nth(0).click();await page.waitForTimeout(750);await checkPopup(0,`${width}x${height}`);await close();
  const state=await page.locator(root).evaluate(el=>({viewport:[innerWidth,innerHeight],documentWidth:document.documentElement.scrollWidth,tiles:[...el.querySelectorAll('.wz-tile')].map(tile=>{const r=tile.getBoundingClientRect();const graphic=tile.querySelector('.wz-graphic').getBoundingClientRect();const text=tile.querySelector('h3').getBoundingClientRect();return {width:tile.clientWidth,contentWidth:tile.scrollWidth,height:tile.clientHeight,contentHeight:tile.scrollHeight,graphicOverlapsText:tile.querySelector('.wz-graphic').parentElement.offsetTop+tile.querySelector('.wz-graphic').parentElement.offsetHeight>tile.querySelector('h3').parentElement.offsetTop-4,clipped:[...tile.querySelectorAll('h3,p,button')].some(child=>{const b=child.getBoundingClientRect();return b.left<r.left-1||b.right>r.right+1||b.bottom>r.bottom+1})}})}));
  if(state.documentWidth>width||state.tiles.some(t=>t.contentWidth>t.width+1||t.contentHeight>t.height+1||t.clipped||t.graphicOverlapsText))failures.push(`${width}x${height}: tile overlap/overflow`);
  results.push(state);
 }

 for(const [width,height]of [[1440,900],[320,568]]){
  await page.setViewportSize({width,height});await page.waitForTimeout(350);
  for(let i=0;i<6;i++){
   const button=page.locator('[data-reason-button]').nth(i);
   await button.click();await page.waitForTimeout(650);await checkPopup(i,`benefit ${i} at ${width}`);
   if(await button.getAttribute('aria-expanded')!=='true')failures.push(`Benefit ${i}: expanded state missing`);
   if(i===0||i===5)await page.screenshot({path:`output/why-zylo-${width}-benefit-${i}.png`});
   await close();
   if(await button.getAttribute('aria-expanded')!=='false'||!await button.evaluate(el=>el===document.activeElement))failures.push(`Benefit ${i}: Escape/focus return failed`);
  }
 }

 await page.setViewportSize({width:1440,height:900});await page.waitForTimeout(300);
 const first=page.locator('[data-reason-button]').nth(0);await first.focus();await page.keyboard.press('Enter');await page.waitForTimeout(550);await checkPopup(0,'keyboard Enter');
 await page.getByRole('button',{name:'Close benefit details'}).click();await page.waitForTimeout(350);
 if(await page.locator('#wz-popup').getAttribute('aria-hidden')!=='true'||!await first.evaluate(el=>el===document.activeElement))failures.push('Close button/focus failed');
 await first.click();await page.waitForTimeout(400);await page.mouse.click(8,880);await page.waitForTimeout(350);
 if(await page.locator('#wz-popup').getAttribute('aria-hidden')!=='true')failures.push('Outside click did not close popup');

 await first.click();await page.waitForTimeout(400);await page.setViewportSize({width:390,height:844});await page.waitForTimeout(550);
 if(await page.locator('#wz-popup').getAttribute('aria-hidden')==='false')await checkPopup(0,'resize while open');
 await close();

 await page.setViewportSize({width:1440,height:900});await page.locator('.wz-tile').nth(0).scrollIntoViewIfNeeded();await page.waitForTimeout(1300);
 const spin=page.locator('.wz-tile .spin').first();const liveA=await spin.evaluate(el=>[el.getAttribute('style'),el.getAttribute('transform')].join('|'));await page.waitForTimeout(400);const liveB=await spin.evaluate(el=>[el.getAttribute('style'),el.getAttribute('transform')].join('|'));
 if(liveA===liveB)failures.push('Live graphic is not animating');
 await page.evaluate(()=>window.scrollTo(0,0));await page.waitForTimeout(300);const pausedA=await spin.evaluate(el=>[el.getAttribute('style'),el.getAttribute('transform')].join('|'));await page.waitForTimeout(400);const pausedB=await spin.evaluate(el=>[el.getAttribute('style'),el.getAttribute('transform')].join('|'));
 if(pausedA!==pausedB)failures.push('Offscreen animation did not pause');
 results.push({motion:{live:liveA!==liveB,pausedOffscreen:pausedA===pausedB}});

 await page.emulateMedia({reducedMotion:'reduce'});await page.waitForTimeout(350);
 await page.locator('.wz-tile').nth(0).scrollIntoViewIfNeeded();await page.waitForTimeout(350);
 const reduced=await page.locator(root).evaluate(el=>({words:[...el.querySelectorAll('.wz-word')].every(word=>+getComputedStyle(word).opacity===1),tiles:[...el.querySelectorAll('.wz-tile')].every(tile=>+getComputedStyle(tile).opacity===1),paths:[...el.querySelectorAll('.wz-tile .d')].every(path=>Math.abs(parseFloat(getComputedStyle(path).strokeDashoffset))<0.1)}));
 if(!reduced.words||!reduced.tiles||!reduced.paths)failures.push('Reduced motion content is hidden');
 await first.click();await page.waitForTimeout(200);await checkPopup(0,'reduced motion');await close();results.push({reducedMotion:reduced});

 await page.addStyleTag({content:'html {font-size:200% !important}'});
 for(const [width,height]of [[1440,900],[320,568]]){
  await page.setViewportSize({width,height});await page.waitForTimeout(400);await page.locator('[data-reason-button]').nth(5).click();await page.waitForTimeout(350);await checkPopup(5,`enlarged text at ${width}`);await close();
  const enlarged=await page.locator(root).evaluate(el=>({width:innerWidth,sectionWidth:el.clientWidth,contentWidth:el.scrollWidth,documentWidth:document.documentElement.scrollWidth,tiles:[...el.querySelectorAll('.wz-tile')].map(t=>({width:t.clientWidth,contentWidth:t.scrollWidth,height:t.clientHeight,contentHeight:t.scrollHeight}))}));
  if(enlarged.sectionWidth>width||enlarged.contentWidth>enlarged.sectionWidth+1||enlarged.tiles.some(t=>t.contentWidth>t.width+1||t.contentHeight>t.height+1))failures.push(`${width}: enlarged text overflow`);
  results.push({enlargedText:enlarged});
 }
 fs.writeFileSync('output/why-zylo-validation.json',JSON.stringify({results,failures},null,2));
 console.log(JSON.stringify({viewports:14,benefitPopups:12,keyboard:true,reducedMotion:true,enlargedText:true,failures},null,2));
 await browser.close();if(failures.length)process.exitCode=1;
})().catch(error=>{console.error(error);process.exit(1)});
