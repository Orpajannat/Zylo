const {chromium}=require('C:/Users/Tcl/AppData/Local/npm-cache/_npx/e41f203b7505f1fb/node_modules/playwright');
const fs=require('node:fs');
(async()=>{
 const browser=await chromium.launch({executablePath:'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',headless:true});
 const page=await browser.newPage({viewport:{width:1440,height:900}});const failures=[];const results=[];
 page.on('pageerror',e=>failures.push(e.message));
 await page.goto('http://localhost:3000',{waitUntil:'networkidle'});await page.evaluate(()=>document.fonts.ready);
 const range=await page.locator('.rs-scene').evaluate(el=>({start:el.parentElement.getBoundingClientRect().top+scrollY-Math.max(Math.ceil(document.querySelector('body>header').getBoundingClientRect().height)+16,innerHeight-el.offsetHeight-16),distance:Math.round(el.offsetHeight*1.35)}));
 const arc=async()=>page.locator('.rs-progress-circle').evaluate(el=>parseFloat(getComputedStyle(el).strokeDashoffset));
 const state=async()=>page.locator('#resolving').evaluate(root=>({active:[...root.querySelectorAll('.rs-orbit [data-rs-choice]')].findIndex(el=>el.getAttribute('aria-pressed')==='true'),visible:[...root.querySelectorAll('.rs-copy-panel')].map((el,i)=>({i,v:getComputedStyle(el).visibility!=='hidden'&&+getComputedStyle(el).opacity>0.99})).filter(x=>x.v).map(x=>x.i),layout:root.dataset.layout,sceneHeight:root.querySelector('.rs-scene').offsetHeight,documentWidth:document.documentElement.scrollWidth,width:innerWidth}));
 await page.evaluate(y=>window.scrollTo(0,y),range.start+range.distance*0.05);await page.waitForTimeout(1700);
 await page.locator('.rs-scene').evaluate(el=>{window.rsInitialSpacer=el.parentElement});
 const initialArc=await arc();
 await page.evaluate(y=>window.scrollTo(0,y),range.start+range.distance*0.85);
 const samples=[];for(let i=0;i<12;i++){await page.waitForTimeout(60);samples.push(await arc())}
 await page.waitForTimeout(1100);const finalArc=await arc();const forward=await state();
 if(forward.active!==4||forward.visible.join(',')!=='4')failures.push('Forward scroll did not settle on challenge 5');
 if(new Set(samples.map(v=>Math.round(v))).size<6||Math.abs(samples[0]-finalArc)<5||samples.some((v,i)=>i&&v>samples[i-1]+2))failures.push('Scroll progress is not smoothly interpolated');
 results.push({smoothProgress:{initialArc,samples,finalArc},forward});
 await page.evaluate(y=>window.scrollTo(0,y),range.start+range.distance*0.25);await page.waitForTimeout(1800);const reverse=await state();
 if(reverse.active!==1||reverse.visible.join(',')!=='1')failures.push('Reverse scroll did not settle on challenge 2');
 results.push({reverse});
 const stable=await page.locator('.rs-scene').evaluate(el=>el.parentElement===window.rsInitialSpacer);
 if(!stable)failures.push('Pin was recreated during scroll');results.push({pinStable:stable});
 for(let i=0;i<6;i++){await page.mouse.wheel(0,i<3?45:-45);await page.waitForTimeout(90)}await page.waitForTimeout(1700);
 if(!await page.locator('.rs-scene').evaluate(el=>el.parentElement===window.rsInitialSpacer))failures.push('Wheel input recreated the pin');
 await page.locator('.rs-orbit [data-rs-choice]').nth(0).click();await page.waitForTimeout(1100);
 const manualArc=await arc();if(Math.abs(manualArc-2*Math.PI*168*0.8)>2)failures.push('Manual progress transition failed');
 await page.getByRole('button',{name:'Follow scroll',exact:true}).click();await page.waitForTimeout(1700);
 const resumed=await state();if(resumed.active!==1||Math.abs((await arc())-manualArc)<5)failures.push('Follow scroll did not resume progress');results.push({manualArc,resumed});
 for(const index of [4,2,0]){await page.locator('.rs-orbit [data-rs-choice]').nth(index).click();await page.waitForTimeout(1000);const s=await state();if(s.active!==index||s.visible.join(',')!==String(index))failures.push('Manual selection failed: '+index)}
 await page.getByRole('button',{name:'Explore the solution',exact:true}).click();await page.waitForTimeout(450);
 if(!await page.locator('#rs-solution-popup').evaluate(el=>el.open&&el.contains(document.activeElement)))failures.push('Popup focus regressed');await page.keyboard.press('Escape');await page.waitForTimeout(300);
 for(const [width,height]of [[320,568],[768,1024],[844,390],[1280,600],[1440,900]]){
  await page.setViewportSize({width,height});await page.waitForTimeout(550);
  await page.locator('.rs-orbit').evaluate(el=>el.scrollIntoView({block:'center'}));await page.waitForTimeout(250);
  await page.locator('.rs-orbit [data-rs-choice]').nth(3).click();await page.waitForTimeout(1100);
  const s=await state();if(s.active!==3||s.visible.join(',')!=='3'||s.documentWidth>width)failures.push(width+'x'+height+': responsive selection failed');results.push({viewport:[width,height],...s});
 }
 await page.emulateMedia({reducedMotion:'reduce'});await page.waitForTimeout(350);
 const reduced=await state();const reducedArc=await arc();if(reduced.layout==='pinned'||Math.abs(reducedArc-2*Math.PI*168*0.2)>2)failures.push('Reduced motion progress failed');results.push({reduced,reducedArc});
 await page.emulateMedia({reducedMotion:'no-preference'});await page.waitForTimeout(550);if(Math.abs((await arc())-2*Math.PI*168*0.2)>2)failures.push('Motion preference toggle lost manual progress');
 fs.writeFileSync('output/resolving-scroll-validation.json',JSON.stringify({results,failures},null,2));console.log(JSON.stringify({smoothProgress:true,forwardAndReverse:true,pinStable:stable,responsiveLayouts:5,reducedMotion:true,failures},null,2));
 await browser.close();if(failures.length)process.exitCode=1;
})().catch(e=>{console.error(e);process.exit(1)});
