const {chromium}=require('C:/Users/Tcl/AppData/Local/npm-cache/_npx/e41f203b7505f1fb/node_modules/playwright');
const fs=require('node:fs');

(async()=>{
 const browser=await chromium.launch({executablePath:'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',headless:true});
 const page=await browser.newPage();const results=[];const failures=[];
 page.on('pageerror',error=>failures.push(error.message));
 await page.goto('http://localhost:3000',{waitUntil:'networkidle'});await page.evaluate(()=>document.fonts.ready);
 const selected=async()=>page.locator('#resolving').evaluate(root=>({
  active:[...root.querySelectorAll('.rs-orbit [data-rs-choice]')].findIndex(el=>el.getAttribute('aria-pressed')==='true'),
  panels:[...root.querySelectorAll('.rs-copy-panel')].map((el,i)=>({i,visible:getComputedStyle(el).visibility!=='hidden'&&+getComputedStyle(el).opacity>0.99,hidden:el.getAttribute('aria-hidden')})).filter(el=>el.visible),
  images:[...root.querySelectorAll('.rs-image-layer')].map((el,i)=>({i,opacity:+getComputedStyle(el).opacity,loaded:el.querySelector('img').naturalWidth>0})),
 }));
 const choose=async(index)=>{
  await page.locator('.rs-orbit').evaluate(el=>el.scrollIntoView({block:'center',behavior:'instant'}));
  await page.waitForFunction(()=>{const el=document.querySelector('.rs-orbit');return getComputedStyle(el).visibility!=='hidden'&&+getComputedStyle(el).opacity>0.99});
  await page.locator('.rs-orbit [data-rs-choice]').nth(index).click();await page.waitForTimeout(1000);
  const state=await selected();
  if(state.active!==index||state.panels.length!==1||state.panels[0].i!==index||state.panels[0].hidden!=='false'||state.images[index].opacity<0.99||!state.images[index].loaded)failures.push(`Challenge ${index}: selection/image failed`);
  return state;
 };
 const checkDialog=async(label)=>{
  const state=await page.locator('#rs-solution-popup').evaluate(el=>{const r=el.getBoundingClientRect();return {open:el.open,title:el.querySelector('h3').textContent,focus:el.contains(document.activeElement),width:el.clientWidth,contentWidth:el.scrollWidth,bounds:{left:r.left,right:r.right,top:r.top,bottom:r.bottom},viewport:[innerWidth,innerHeight],steps:el.querySelectorAll('li').length}});
  if(!state.open||!state.focus||state.steps!==3||state.contentWidth>state.width+1||state.bounds.left<15||state.bounds.right>state.viewport[0]-15||state.bounds.top<15||state.bounds.bottom>state.viewport[1]-15)failures.push(`${label}: dialog overflow/focus failed`);
  results.push({dialog:label,...state});
 };

 for(const [width,height]of [[320,568],[360,640],[375,667],[390,844],[430,932],[568,320],[844,390],[768,1024],[1024,768],[1280,600],[1280,720],[1440,900],[1920,1080],[2560,1440]]){
  await page.evaluate(()=>window.scrollTo(0,0));await page.setViewportSize({width,height});await page.waitForTimeout(450);
  await choose(0);
  const state=await page.locator('#resolving').evaluate(root=>{
   const r=root.getBoundingClientRect();const scene=root.querySelector('.rs-scene');const orbit=root.querySelector('.rs-orbit').getBoundingClientRect();const panel=root.querySelector('.rs-copy-panel:not([aria-hidden=true])').getBoundingClientRect();
   return {viewport:[innerWidth,innerHeight],layout:root.dataset.layout,width:root.clientWidth,contentWidth:root.scrollWidth,documentWidth:document.documentElement.scrollWidth,sceneHeight:scene.offsetHeight,pinDistance:scene.parentElement.classList.contains('pin-spacer')?scene.parentElement.offsetHeight-scene.offsetHeight:0,buttons:[...root.querySelectorAll('.rs-orbit [data-rs-choice]')].map(el=>{const b=el.getBoundingClientRect();return {width:b.width,height:b.height,left:b.left,right:b.right}}),panelClipped:panel.left<r.left-1||panel.right>r.right+1||panel.bottom>r.bottom+1,orbitWidth:orbit.width};
  });
  if(state.documentWidth>width||state.contentWidth>state.width+1||state.panelClipped||state.buttons.some(b=>b.width<44||b.height<44||b.left<0||b.right>width))failures.push(`${width}x${height}: section overflow/control clipping`);
  if(state.layout==='pinned'&&state.pinDistance>state.sceneHeight*1.35+3)failures.push(`${width}x${height}: excessive pin distance`);
  results.push(state);
  await page.getByRole('button',{name:'Explore the solution',exact:true}).click();await page.waitForTimeout(450);await checkDialog(`${width}x${height}`);
  await page.keyboard.press('Escape');await page.waitForTimeout(300);
  if(await page.locator('#rs-solution-popup').evaluate(el=>el.open))failures.push(`${width}: Escape did not close dialog`);
 }

 for(const [width,height]of [[1440,900],[320,568]]){
  await page.setViewportSize({width,height});await page.waitForTimeout(400);
  for(let i=0;i<5;i++){
   const state=await choose(i);results.push({choice:i,viewport:[width,height],...state});
   await page.getByRole('button',{name:'Explore the solution',exact:true}).click();await page.waitForTimeout(450);await checkDialog(`topic ${i} at ${width}`);
   if(i===0||i===4)await page.screenshot({path:`output/resolving-${width}-popup-${i}.png`});
   await page.getByRole('button',{name:'Back to explorer',exact:true}).click();await page.waitForTimeout(300);
   if(!await page.getByRole('button',{name:'Explore the solution',exact:true}).evaluate(el=>el===document.activeElement))failures.push(`${width}: popup focus was not restored`);
  }
  await page.getByRole('button',{name:'Next challenge',exact:true}).click();await page.waitForTimeout(800);
  if((await selected()).active!==0)failures.push(`${width}: next challenge did not wrap`);
  await page.getByRole('button',{name:'Previous challenge',exact:true}).click();await page.waitForTimeout(800);
  if((await selected()).active!==4)failures.push(`${width}: previous challenge did not wrap`);
  await page.locator('.rs-orbit [data-rs-choice]').nth(4).focus();await page.keyboard.press('Home');await page.waitForTimeout(800);
  if((await selected()).active!==0)failures.push(`${width}: keyboard Home failed`);
  await page.keyboard.press('ArrowRight');await page.waitForTimeout(800);
  if((await selected()).active!==1)failures.push(`${width}: keyboard arrow failed`);
  await page.screenshot({path:`output/resolving-${width}.png`});
 }

 await page.setViewportSize({width:1440,height:900});await page.waitForTimeout(400);
 const follow=page.getByRole('button',{name:'Follow scroll',exact:true});
 if(await follow.getAttribute('aria-pressed')==='false')await follow.click();
 const range=await page.locator('.rs-scene').evaluate(scene=>({start:scene.parentElement.getBoundingClientRect().top+scrollY-Math.max(document.querySelector('body>header').offsetHeight+16,innerHeight-scene.offsetHeight-16),distance:Math.round(scene.offsetHeight*1.35)}));
 for(let i=0;i<5;i++){
  await page.evaluate(y=>window.scrollTo(0,y),range.start+range.distance*(i*0.2+0.05));await page.waitForTimeout(950);
  const state=await selected();if(state.active!==i)failures.push(`ScrollTrigger did not select challenge ${i}`);results.push({scrollStep:i,...state});
 }
 await choose(1);await page.getByRole('button',{name:'Explore the solution',exact:true}).click();await page.waitForTimeout(400);
 for(let i=0;i<3;i++){await page.keyboard.press('Tab');if(!await page.locator('#rs-solution-popup').evaluate(el=>el.contains(document.activeElement)))failures.push('Dialog keyboard focus escaped');}
 await page.mouse.click(4,4);await page.waitForTimeout(300);if(await page.locator('#rs-solution-popup').evaluate(el=>el.open))failures.push('Backdrop did not close dialog');

 await page.locator('.rs-orbit').scrollIntoViewIfNeeded();await page.waitForTimeout(300);
 const spin=page.locator('.rs-spin-slow');const a=await spin.getAttribute('transform');await page.waitForTimeout(350);const b=await spin.getAttribute('transform');if(a===b)failures.push('Circle is not live');
 await page.evaluate(()=>window.scrollTo(0,0));await page.waitForTimeout(300);const pausedA=await spin.getAttribute('transform');await page.waitForTimeout(350);const pausedB=await spin.getAttribute('transform');if(pausedA!==pausedB)failures.push('Offscreen circle did not pause');
 results.push({motion:{live:a!==b,pausedOffscreen:pausedA===pausedB}});

 await page.emulateMedia({reducedMotion:'reduce'});await page.waitForTimeout(400);await choose(3);
 const reduced=await page.locator('#resolving').evaluate(root=>({pinned:root.querySelector('.rs-scene').parentElement.classList.contains('pin-spacer'),followVisible:getComputedStyle([...root.querySelectorAll('button')].find(b=>b.textContent.includes('Follow scroll'))).display!=='none'}));
 if(reduced.pinned||reduced.followVisible)failures.push('Reduced motion layout is incorrect');results.push({reducedMotion:reduced});

 await page.addStyleTag({content:'html {font-size:200% !important}'});
 for(const [width,height]of [[1440,900],[320,568]]){
  await page.setViewportSize({width,height});await page.waitForTimeout(450);await choose(4);
  const zoom=await page.locator('#resolving').evaluate(root=>({width:root.clientWidth,contentWidth:root.scrollWidth,panelWidth:root.querySelector('.rs-panels').clientWidth,panelContentWidth:root.querySelector('.rs-panels').scrollWidth}));
  if(zoom.contentWidth>zoom.width+1||zoom.panelContentWidth>zoom.panelWidth+1)failures.push(`${width}: enlarged section text overflow`);results.push({enlargedText:zoom});
  await page.getByRole('button',{name:'Explore the solution',exact:true}).click();await page.waitForTimeout(250);await checkDialog(`enlarged text at ${width}`);await page.keyboard.press('Escape');await page.waitForTimeout(250);
 }
 fs.writeFileSync('output/resolving-validation.json',JSON.stringify({results,failures},null,2));
 console.log(JSON.stringify({viewports:14,challengeSelections:10,scrollSteps:5,popups:26,reducedMotion:true,enlargedText:true,failures},null,2));
 await browser.close();if(failures.length)process.exitCode=1;
})().catch(error=>{console.error(error);process.exit(1)});
