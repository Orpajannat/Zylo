const { chromium } = require('C:/Users/Tcl/AppData/Local/npm-cache/_npx/e41f203b7505f1fb/node_modules/playwright');
const fs = require('node:fs');
(async () => {
 const browser=await chromium.launch({executablePath:'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',headless:true});
 const page=await browser.newPage();
 const results=[]; const failures=[];
 const selector='section[aria-labelledby=sv-heading]';
 page.on('pageerror',e=>failures.push(e.message));
 await page.goto('http://localhost:3000',{waitUntil:'networkidle'});
 await page.evaluate(()=>document.fonts.ready);
 for(const [width,height] of [[320,568],[360,640],[375,667],[390,844],[430,932],[568,320],[844,390],[768,1024],[1024,768],[1280,600],[1280,720],[1440,900],[1920,1080],[2560,1440]]) {
  await page.evaluate(()=>window.scrollTo(0,0));
  await page.setViewportSize({width,height}); await page.waitForTimeout(350);
  await page.locator('.sv-row').nth(2).evaluate(row=>window.scrollTo(0,row.getBoundingClientRect().top+scrollY+row.offsetHeight/2-innerHeight*.6));
  await page.waitForTimeout(650);
  const state=await page.locator(selector).evaluate(root=>{
   const column=root.querySelector('.sv-list').parentElement; const r=column.getBoundingClientRect();
   const bg=root.querySelector('.sv-background'); const b=bg.getBoundingClientRect();
   const bounds=bg.parentElement.parentElement.getBoundingClientRect(); const section=root.getBoundingClientRect();
   const left=root.firstElementChild.firstElementChild.getBoundingClientRect();
   return {viewport:[innerWidth,innerHeight],documentWidth:document.documentElement.scrollWidth,topic:+root.dataset.backgroundTopic,column:{left:r.left,right:r.right,top:r.top,bottom:r.bottom},background:{left:b.left,right:b.right,top:b.top,bottom:b.bottom,height:b.height},bounds:{top:bounds.top,bottom:bounds.bottom},section:{top:section.top,bottom:section.bottom},leftRight:left.right};
  });
  if(state.documentWidth>width)failures.push(`${width}x${height}: horizontal page overflow`);
  if(state.topic!==2)failures.push(`${width}x${height}: background topic mismatch`);
  if(Math.abs(state.background.right-width)>1||Math.abs(state.background.left-(width>=1024?state.column.left:0))>1)failures.push(`${width}x${height}: background does not reach screen edge`);
  if(Math.abs(state.bounds.bottom-state.section.bottom)>1||(width>=1024&&Math.abs(state.bounds.top-state.section.top)>1))failures.push(`${width}x${height}: background leaves section padding uncovered`);
  if(state.background.top>Math.max(0,state.bounds.top)+1||state.background.bottom<Math.min(height,state.bounds.bottom)-1)failures.push(`${width}x${height}: visible right area not covered`);
  if(width>=1024&&state.background.left<state.leftRight)failures.push(`${width}x${height}: background overlaps left side`);
  results.push(state);
  if([320,390,768,1440].includes(width))await page.screenshot({path:`output/our-services-${width}.png`});
 }
 await page.evaluate(()=>window.scrollTo(0,0)); await page.setViewportSize({width:1440,height:900}); await page.waitForTimeout(400);
 for(const index of [0,1,2,3,4,5,2,0]) {
  await page.locator('.sv-row').nth(index).evaluate(row=>window.scrollTo(0,row.getBoundingClientRect().top+scrollY+row.offsetHeight/2-innerHeight*.6));
  await page.waitForTimeout(1500);
  const state=await page.locator(selector).evaluate(root=>({topic:+root.dataset.backgroundTopic,arts:[...root.querySelectorAll('.ill-desk')].map(el=>+getComputedStyle(el).opacity),rows:[...root.querySelectorAll('.sv-row')].map(el=>+getComputedStyle(el).opacity),images:[...root.querySelectorAll('.sv-background')].map(el=>({opacity:+getComputedStyle(el).opacity,loaded:el.querySelector('img').naturalWidth>0,fit:getComputedStyle(el.querySelector('img')).objectFit}))}));
  if(state.topic!==index||state.images[index].opacity<0.99||!state.images[index].loaded||state.images[index].fit!=='cover')failures.push(`Topic ${index}: background failed`);
  if(state.arts[index]<0.99||state.rows[index]<0.99)failures.push(`Topic ${index}: original animation out of sync`);
  results.push({requestedTopic:index,...state});
  if(index===3||index===5)await page.screenshot({path:`output/our-services-topic-${index}.png`});
 }
 await page.emulateMedia({reducedMotion:'reduce'}); await page.waitForTimeout(350);
 await page.locator('.sv-row').nth(4).evaluate(row=>window.scrollTo(0,row.getBoundingClientRect().top+scrollY+row.offsetHeight/2-innerHeight*.6)); await page.waitForTimeout(350);
 const reduced=await page.locator(selector).evaluate(root=>({topic:+root.dataset.backgroundTopic,transition:getComputedStyle(root.querySelector('.sv-background')).transitionDuration,transitionProperty:getComputedStyle(root.querySelector('.sv-background')).transitionProperty}));
 if(reduced.topic!==4||(reduced.transition!=='0s'&&reduced.transitionProperty!=='none'))failures.push('Reduced motion background failed');
 results.push({reducedMotion:reduced});
 fs.writeFileSync('output/our-services-validation.json',JSON.stringify({results,failures},null,2));
 console.log(JSON.stringify({viewports:results.filter(r=>r.viewport).length,topics:results.filter(r=>r.requestedTopic!==undefined).map(r=>r.requestedTopic),failures},null,2));
 await browser.close();if(failures.length)process.exitCode=1;
})().catch(e=>{console.error(e);process.exit(1)});
