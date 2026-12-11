const {chromium}=require('C:/Users/Tcl/AppData/Local/npm-cache/_npx/e41f203b7505f1fb/node_modules/playwright');
const assert=require('assert/strict');const fs=require('fs');
(async()=>{
 const browser=await chromium.launch({executablePath:'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',headless:true});
 const page=await browser.newPage({viewport:{width:1440,height:1000},reducedMotion:'reduce'});
 page.setDefaultTimeout(10000);page.setDefaultNavigationTimeout(30000);
 const errors=[];page.on('pageerror',e=>errors.push(e.stack||e.message));
 const report={layouts:[],checks:[],errors};const main=page.locator('#contact-page');
 const wait=ms=>page.waitForTimeout(ms);
 try{
  await page.goto('http://localhost:3000/contact',{waitUntil:'domcontentloaded'});
  await main.waitFor();await page.locator('#contact-name').waitFor();await wait(900);
  assert.equal(await main.locator('section').count(),6);assert.equal(await main.locator('h1').count(),1);
  assert.equal(await page.locator('#contact-interest option').count(),8);
  assert.equal(await page.locator('#contact-phone').getAttribute('required'),null);
  assert.equal(await page.locator('#contact-company').getAttribute('required'),null);
  assert.equal(await page.locator('#contact-office-map').getAttribute('loading'),'eager');
  assert.ok((await page.locator('#contact-office-map').getAttribute('src')).startsWith('https://maps.google.com/maps?'));
  assert.equal(await page.getByRole('button',{name:'Load interactive map'}).count(),0);
  report.checks.push('Six separate sections, source contact information, seven service choices, and an always-present real Google map');
  for(const [width,height] of [[320,568],[360,640],[375,667],[390,844],[430,932],[568,320],[844,390],[768,1024],[1024,768],[1280,600],[1280,720],[1440,900],[1920,1080],[2560,1440]]){
   await page.setViewportSize({width,height});await wait(120);
   const data=await main.evaluate(el=>({width:innerWidth,height:innerHeight,scroll:el.scrollWidth,page:document.documentElement.scrollWidth,
    clipped:[...el.querySelectorAll('h1,h2,h3,p,label,a,dt,dd')].filter(n=>n.offsetParent!==null&&n.scrollWidth>n.clientWidth+1).map(n=>({tag:n.tagName,text:n.textContent.trim().slice(0,80),width:n.clientWidth,scroll:n.scrollWidth}))}));
   assert.ok(data.scroll<=width+1,`Contact overflow ${width}`);assert.ok(data.page<=width+1,`Page overflow ${width}`);
   assert.deepEqual(data.clipped,[],`Clipped content ${width}`);report.layouts.push(data);
  }
  console.log('14 contact layouts passed');
  await page.setViewportSize({width:1440,height:1000});await page.evaluate(()=>scrollTo({top:0,behavior:'instant'}));
  await main.getByRole('link',{name:'Start a conversation',exact:true}).click();
  await page.waitForFunction(()=>document.activeElement===document.getElementById('contact-name'));
  const submit=main.getByRole('button',{name:'Prepare message',exact:true});await submit.click();
  assert.equal(await page.locator('#contact-name').evaluate(el=>el===document.activeElement),true);
  await page.locator('#contact-name').fill('Preview User');await page.locator('#contact-email').fill('invalid');await submit.click();
  assert.equal(await page.locator('#contact-email').evaluate(el=>el.validity.valid),false);
  await page.locator('#contact-email').fill('preview@example.test');await page.locator('#contact-phone').fill('+880 1799-920150');
  await page.locator('#contact-company').fill('Preview & Data');await page.locator('#contact-interest').selectOption('Business Intelligence');
  await page.locator('#contact-message').fill('We would like to discuss an analytics project.');await submit.click();
  const draft=main.getByRole('link',{name:/Open email draft/});await draft.waitFor();
  const url=new URL(await draft.getAttribute('href'));
  assert.equal(url.protocol,'mailto:');assert.equal(url.pathname,'hello@zylo-lab.com');
  assert.ok(url.searchParams.get('subject').includes('Preview & Data'));
  assert.ok(url.searchParams.get('body').includes('preview@example.test'));
  assert.equal(await page.locator('#contact-name').inputValue(),'Preview User');
  await page.locator('#contact-message').fill('Updated brief.');assert.equal(await main.getByRole('link',{name:/Open email draft/}).count(),0);
  report.checks.push('Native validation, original optional fields, correct email-draft encoding, retained form values, and no false delivery confirmation');
  await page.locator('#site-footer').getByRole('link',{name:'Let’s talk',exact:true}).click();
  assert.equal(new URL(page.url()).pathname,'/contact');await page.waitForFunction(()=>document.activeElement===document.getElementById('contact-name'));
  report.checks.push('Hero and footer actions focus the local contact form');
  await page.addStyleTag({content:'html{font-size:200%!important}'});
  for(const width of [320,768,1440]){
   await page.setViewportSize({width,height:900});await wait(100);
   const data=await main.evaluate(el=>({width:innerWidth,scroll:el.scrollWidth,clipped:[...el.querySelectorAll('h1,h2,h3,p,label,a,dt,dd')].filter(n=>n.offsetParent!==null&&n.scrollWidth>n.clientWidth+1).map(n=>({tag:n.tagName,text:n.textContent.trim().slice(0,60),width:n.clientWidth,scroll:n.scrollWidth}))}));
   assert.ok(data.scroll<=width+1,`Enlarged contact overflow ${width}`);assert.deepEqual(data.clipped,[],`Enlarged content clips ${width}`);
  }
  report.checks.push('Phone, tablet and desktop remain contained at 200% text');
  await page.reload({waitUntil:'domcontentloaded'});await main.waitFor();await page.setViewportSize({width:1440,height:1000});
  await page.emulateMedia({reducedMotion:'no-preference'});await page.evaluate(()=>scrollTo({top:0,behavior:'instant'}));await wait(1200);
  const spin=main.locator('#contact-introduction [data-contact-spin]');const before=await spin.getAttribute('transform');await wait(400);assert.notEqual(await spin.getAttribute('transform'),before);
  const office=main.locator('#contact-office [data-contact-reveal]').first();assert.equal(await office.evaluate(el=>Number(getComputedStyle(el).opacity)),0);
  const frames=await office.evaluate(el=>new Promise(resolve=>{const values=[];const start=performance.now();scrollTo({top:scrollY+el.getBoundingClientRect().top-innerHeight*.8,behavior:'instant'});const frame=()=>{values.push(Number(getComputedStyle(el).opacity));if(performance.now()-start<1200)requestAnimationFrame(frame);else resolve(values)};requestAnimationFrame(frame)}));
  assert.ok(frames.some(n=>n>0&&n<1));assert.equal(frames.at(-1),1);
  await page.evaluate(()=>scrollTo({top:0,behavior:'instant'}));await wait(1200);assert.equal(await office.evaluate(el=>Number(getComputedStyle(el).opacity)),0);
  report.checks.push('Live SVG motion and ScrollTrigger entry/replay verified in rendered animation frames');
  await page.emulateMedia({reducedMotion:'reduce'});await wait(100);assert.equal(await office.evaluate(el=>Number(getComputedStyle(el).opacity)),1);
  for(const [width,height,name]of [[1440,1000,'desktop'],[390,844,'mobile']]){await page.setViewportSize({width,height});await main.screenshot({path:`output/contact-${name}.png`,style:'body > header,nextjs-portal{visibility:hidden!important;}' });}
  assert.deepEqual(errors,[]);fs.writeFileSync('output/contact-checks.json',JSON.stringify(report,null,2));console.log(JSON.stringify({layouts:report.layouts.length,checks:report.checks,errors}));
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exit(1)});
