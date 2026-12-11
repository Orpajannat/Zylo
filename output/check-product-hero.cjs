const {chromium}=require('C:/Users/Tcl/AppData/Local/npm-cache/_npx/e41f203b7505f1fb/node_modules/playwright');
const assert=require('assert/strict');
const fs=require('fs');

(async()=>{
 const browser=await chromium.launch({executablePath:'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',headless:true});
 const page=await browser.newPage({viewport:{width:1440,height:1000}});
 page.setDefaultTimeout(10000);page.setDefaultNavigationTimeout(30000);
 const errors=[];page.on('pageerror',e=>errors.push(e.stack||e.message));
 const hero=page.locator('#product-hero');
 const wait=ms=>page.waitForTimeout(ms);
 const top=async()=>{await page.evaluate(()=>window.scrollTo({top:0,behavior:'instant'}));await wait(1200);};
 const report={layouts:[],checks:[],errors};
 try{
  await page.goto('http://localhost:3000/product',{waitUntil:'networkidle'});await hero.waitFor();await wait(1600);
  assert.equal(await page.getByRole('heading',{level:1}).count(),1);
  assert.equal(await hero.locator('li').count(),4);
  assert.ok(await hero.locator('img').evaluate(el=>el.complete&&el.naturalWidth>0));
  assert.equal(await hero.locator('.ph-actions').evaluate(el=>Number(getComputedStyle(el).opacity)),1);
  for(const [width,height] of [[320,568],[360,640],[375,667],[390,844],[430,932],[568,320],[844,390],[768,1024],[1024,768],[1280,600],[1280,720],[1440,900],[1920,1080],[2560,1440]]){
   await page.setViewportSize({width,height});await top();
   const data=await hero.evaluate(el=>({width:innerWidth,height:innerHeight,scroll:el.scrollWidth,pageWidth:document.documentElement.scrollWidth,
     clipped:[...el.querySelectorAll('h1,h2,p,a,figcaption')].filter(n=>n.scrollWidth>n.clientWidth+1).map(n=>({tag:n.tagName,text:n.textContent.trim(),width:n.clientWidth,scroll:n.scrollWidth})),
     controls:[...el.querySelectorAll('a')].map(n=>({height:n.getBoundingClientRect().height,opacity:Number(getComputedStyle(n).opacity)})),
     imageLoaded:el.querySelector('img').complete&&el.querySelector('img').naturalWidth>0,
     heroTop:el.getBoundingClientRect().top,headerHeight:document.querySelector('body > header').getBoundingClientRect().height}));
   assert.ok(data.scroll<=width+1,`Hero overflows ${width}`);assert.ok(data.pageWidth<=width+1,`Page overflows ${width}`);
   assert.deepEqual(data.clipped,[],`Hero content clips at ${width}`);
   assert.ok(data.controls.every(c=>c.height>=47&&c.opacity===1));assert.ok(data.imageLoaded);
   assert.ok(data.heroTop>=data.headerHeight-1,'Header must not overlap the hero');
   report.layouts.push(data);
  }
  console.log('14 responsive product hero layouts passed');

  for(const width of [1440,320]){
   await page.setViewportSize({width,height:900});await top();
   await hero.getByRole('link',{name:'Explore solutions',exact:true}).click();
   await page.waitForFunction(()=>document.activeElement===document.getElementById('product-solutions'),null,{timeout:6000});
   assert.ok(await page.locator('#product-solutions').evaluate(el=>{const header=document.querySelector('body > header').getBoundingClientRect().height;return el.getBoundingClientRect().top>=header-1&&el.getBoundingClientRect().top<innerHeight;}));
   await top();
   await hero.getByRole('link',{name:'Talk to an expert',exact:true}).click();
   await page.waitForFunction(()=>document.activeElement===document.querySelector('section[aria-labelledby="footer-contact-heading"] a'),null,{timeout:6000});
   assert.ok(await page.locator('#footer-contact-heading').evaluate(el=>el.getBoundingClientRect().top<innerHeight&&el.getBoundingClientRect().top>=0));
  }
  report.checks.push('Both hero actions scroll to existing sections and move keyboard focus on desktop and phone');

  await page.setViewportSize({width:1440,height:1000});await top();
  const art=hero.locator('.ph-art-float');
  const moving=await art.getAttribute('style');await wait(450);assert.notEqual(await art.getAttribute('style'),moving);
  const parallax=await hero.locator('.ph-art-parallax').getAttribute('style');
  await page.evaluate(()=>window.scrollBy({top:260,behavior:'instant'}));await wait(1300);
  assert.notEqual(await hero.locator('.ph-art-parallax').getAttribute('style'),parallax);
  await page.locator('#site-footer').evaluate(el=>el.scrollIntoView({block:'end',behavior:'instant'}));await wait(300);
  const paused=await art.getAttribute('style');await wait(400);assert.equal(await art.getAttribute('style'),paused);
  report.checks.push('Artwork floats onscreen, pauses offscreen, and responds to ScrollTrigger parallax');

  await page.emulateMedia({reducedMotion:'reduce'});await top();
  const still=await art.getAttribute('style');await wait(400);assert.equal(await art.getAttribute('style'),still);
  assert.ok(await hero.locator('.ph-line,.ph-copy,.ph-actions').evaluateAll(nodes=>nodes.every(el=>Number(getComputedStyle(el).opacity)===1)));
  await hero.getByRole('link',{name:'Explore solutions',exact:true}).focus();await page.keyboard.press('Enter');await wait(100);
  assert.equal(await page.locator('#product-solutions').evaluate(el=>el===document.activeElement),true);
  report.checks.push('Reduced motion shows all content, stops ambient animation and makes keyboard scrolling immediate');

  await page.addStyleTag({content:'html{font-size:200% !important}'});
  for(const width of [320,768,1440]){
   await page.setViewportSize({width,height:900});await top();
   const zoom=await hero.evaluate(el=>({width:innerWidth,scroll:el.scrollWidth,clipped:[...el.querySelectorAll('h1,h2,p,a,figcaption')].filter(n=>n.scrollWidth>n.clientWidth+1).map(n=>({tag:n.tagName,text:n.textContent.trim(),width:n.clientWidth,scroll:n.scrollWidth}))}));
   assert.ok(zoom.scroll<=width+1,`Enlarged hero overflows ${width}`);assert.deepEqual(zoom.clipped,[],`Enlarged text clips ${width}`);
  }
  report.checks.push('No clipped hero text or controls at 200% text on phone, tablet or desktop');

  await page.reload({waitUntil:'networkidle'});
  for(const [width,height,name] of [[1440,1000,'desktop'],[390,844,'mobile']]){
   await page.setViewportSize({width,height});await top();
   await hero.screenshot({path:`output/product-hero-${name}.png`,style:'body > header, nextjs-portal{visibility:hidden!important;}'});
  }
  assert.deepEqual(errors,[]);
  fs.writeFileSync('output/product-hero-checks.json',JSON.stringify(report,null,2));
  console.log(JSON.stringify({layouts:report.layouts.length,checks:report.checks,errors}));
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exit(1)});
