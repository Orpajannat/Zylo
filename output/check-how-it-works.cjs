const {chromium}=require('C:/Users/Tcl/AppData/Local/npm-cache/_npx/e41f203b7505f1fb/node_modules/playwright');
const fs=require('node:fs');

(async()=>{
 const browser=await chromium.launch({executablePath:'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',headless:true});
 const page=await browser.newPage();
 const selector='section[aria-labelledby=hw-heading]';
 const failures=[];const results=[];
 page.on('pageerror',e=>failures.push(e.message));
 await page.goto('http://localhost:3000',{waitUntil:'networkidle'});
 await page.evaluate(()=>document.fonts.ready);
 for(const [width,height]of [[320,568],[360,640],[375,667],[390,844],[430,932],[568,320],[844,390],[768,1024],[1024,768],[1280,600],[1280,720],[1440,900],[1920,1080],[2560,1440]]){
  await page.evaluate(()=>window.scrollTo(0,0));
  await page.setViewportSize({width,height});await page.waitForTimeout(450);
  const state=await page.locator(selector).evaluate(root=>{
   const r=root.getBoundingClientRect();const pop=root.querySelector('.hw-pop').getBoundingClientRect();
   const labels=[...root.querySelectorAll('.hw-label')].map(el=>{const b=el.getBoundingClientRect();return {left:b.left,right:b.right}});
   const buttons=[...root.querySelectorAll('button')].map(el=>{const b=el.getBoundingClientRect();return {left:b.left,right:b.right,width:b.width,height:b.height}});
   return {viewport:[innerWidth,innerHeight],documentWidth:document.documentElement.scrollWidth,height:root.offsetHeight,pinned:root.parentElement.classList.contains('pin-spacer'),scrollDistance:root.parentElement.classList.contains('pin-spacer')?root.parentElement.offsetHeight-root.offsetHeight:0,popupClipped:pop.left<r.left-1||pop.right>r.right+1||pop.bottom>r.bottom+1,labelsOverlap:labels.some((b,i)=>i&&b.left<labels[i-1].right),buttonsFit:buttons.every(b=>b.width>=44&&b.height>=44&&b.left>=0&&b.right<=innerWidth)};
  });
  if(state.documentWidth>width)failures.push(`${width}x${height}: horizontal page overflow`);
  if(state.popupClipped||state.labelsOverlap||!state.buttonsFit)failures.push(`${width}x${height}: clipped or overlapping content`);
  if(state.scrollDistance>state.height+2)failures.push(`${width}x${height}: excessive pinned scroll distance`);
  results.push(state);
 }

 for(const [width,height]of [[1440,900],[320,568]]){
  await page.evaluate(()=>window.scrollTo(0,0));await page.setViewportSize({width,height});await page.waitForTimeout(500);
  for(const index of [0,1,2,3,4,0]){
   await page.locator(selector).locator('button').nth(index).click();await page.waitForTimeout(1500);
   const state=await page.locator(selector).evaluate(root=>{
    const pop=root.querySelector('.hw-pop').getBoundingClientRect();const rect=root.getBoundingClientRect();
    return {pressed:[...root.querySelectorAll('button')].findIndex(b=>b.getAttribute('aria-pressed')==='true'),visible:[...root.querySelectorAll('.hw-item')].map((el,i)=>({i,visibility:getComputedStyle(el).visibility,opacity:+getComputedStyle(el).opacity})).filter(el=>el.visibility!=='hidden'&&el.opacity>0.99).map(el=>el.i),popupClipped:pop.left<rect.left-1||pop.right>rect.right+1||pop.bottom>rect.bottom+1};
   });
   if(state.pressed!==index||state.visible.length!==1||state.visible[0]!==index||state.popupClipped)failures.push(`${width}x${height}: stage button ${index} failed`);
   results.push({button:index,viewport:[width,height],...state});
  }
  await page.screenshot({path:`output/how-it-works-${width}.png`});
 }

 await page.emulateMedia({reducedMotion:'reduce'});await page.waitForTimeout(450);
 for(const [width,height]of [[320,568],[1440,900]]){
  await page.setViewportSize({width,height});await page.waitForTimeout(400);
  const state=await page.locator(selector).evaluate(root=>{
   const r=root.getBoundingClientRect();return {pinned:root.parentElement.classList.contains('pin-spacer'),items:[...root.querySelectorAll('.hw-item')].map(el=>{const b=el.getBoundingClientRect();return {visible:getComputedStyle(el).visibility!=='hidden'&&+getComputedStyle(el).opacity>0.99,clipped:b.left<r.left-1||b.right>r.right+1||b.bottom>r.bottom+1}})};
  });
  if(state.pinned||state.items.some(i=>!i.visible||i.clipped))failures.push(`${width}: reduced motion content missing`);
  results.push({reducedMotion:true,viewport:[width,height],...state});
 }

 await page.emulateMedia({reducedMotion:'no-preference'});await page.setViewportSize({width:1440,height:900});await page.waitForTimeout(400);
 await page.addStyleTag({content:'html {font-size:200% !important}'});await page.waitForTimeout(500);
 const enlarged=await page.locator(selector).evaluate(root=>{const pop=root.querySelector('.hw-pop').getBoundingClientRect();const r=root.getBoundingClientRect();return {pinned:root.parentElement.classList.contains('pin-spacer'),height:root.offsetHeight,clipped:pop.left<r.left-1||pop.right>r.right+1||pop.bottom>r.bottom+1}});
 if(enlarged.pinned||enlarged.clipped)failures.push('Enlarged text layout is clipped');
 results.push({enlargedText:enlarged});
 fs.writeFileSync('output/how-it-works-validation.json',JSON.stringify({results,failures},null,2));
 console.log(JSON.stringify({viewports:14,buttons:12,reducedMotion:2,failures},null,2));
 await browser.close();if(failures.length)process.exitCode=1;
})().catch(error=>{console.error(error);process.exit(1)});
