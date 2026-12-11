const {chromium}=require('C:/Users/Tcl/AppData/Local/npm-cache/_npx/e41f203b7505f1fb/node_modules/playwright');
const assert=require('assert/strict');
const fs=require('fs');

(async()=>{
 const browser=await chromium.launch({executablePath:'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',headless:true});
 const page=await browser.newPage({viewport:{width:1440,height:1000}});
 page.setDefaultTimeout(10000);page.setDefaultNavigationTimeout(30000);
 const errors=[];page.on('pageerror',e=>errors.push(e.stack||e.message));
 const footer=page.locator('#site-footer');
 const wait=ms=>page.waitForTimeout(ms);
 const reveal=async()=>{await footer.evaluate(el=>el.scrollIntoView({block:'end',behavior:'instant'}));await wait(1300);};
 const report={layouts:[],checks:[],errors};
 try{
  await page.goto('http://localhost:3000',{waitUntil:'networkidle'});
  await footer.waitFor();
  assert.equal(await page.getByRole('contentinfo').count(),1);
  assert.equal(await footer.getByRole('navigation',{name:'Quick Links'}).getByRole('link').count(),5);
  assert.equal(await footer.getByRole('navigation',{name:'Our Services'}).getByRole('link').count(),6);
  for(const [width,height] of [[320,568],[360,640],[375,667],[390,844],[430,932],[568,320],[844,390],[768,1024],[1024,768],[1280,600],[1280,720],[1440,900],[1920,1080],[2560,1440]]){
   await page.setViewportSize({width,height});await reveal();
   const data=await footer.evaluate(el=>({width:innerWidth,height:innerHeight,scroll:el.scrollWidth,pageWidth:document.documentElement.scrollWidth,
    clipped:[...el.querySelectorAll('nav,a,address,p,h2,h3')].filter(n=>n.scrollWidth>n.clientWidth+1).map(n=>({tag:n.tagName,text:n.textContent.trim().slice(0,80),width:n.clientWidth,scroll:n.scrollWidth})),
    interactive:[...el.querySelectorAll('a,button')].map(n=>({height:n.getBoundingClientRect().height,visible:getComputedStyle(n).display!=='none'}))}));
   assert.ok(data.scroll<=width+1,`Footer overflows ${width}`);
   assert.ok(data.pageWidth<=width+1,`Page overflows ${width}`);
   assert.deepEqual(data.clipped,[],`Footer content clips at ${width}`);
   assert.ok(data.interactive.every(n=>n.visible&&n.height>=39),'Footer controls must remain visible with usable target height');
   report.layouts.push(data);
  }
  console.log('14 footer layouts passed');
  const links=await footer.getByRole('link').evaluateAll(nodes=>nodes.map(n=>({label:n.textContent.trim()||n.getAttribute('aria-label'),href:n.getAttribute('href')})));
  assert.ok(links.every(l=>l.href&&l.href!=='#'&&!l.href.startsWith('javascript:')));
  assert.equal(links.filter(l=>l.href.startsWith('mailto:')).length,2);
  assert.ok(links.filter(l=>l.href.startsWith('mailto:')).every(l=>l.href==='mailto:info@zylo-lab.com'));
  assert.ok(links.some(l=>l.href==='tel:+8801799920150'));
  assert.equal(await footer.getByRole('link',{name:/View on map/}).getAttribute('rel'),'noopener noreferrer');
  report.checks.push('Supplied contact details, valid destinations, correct email and telephone URI, and accessible map link');

  await page.setViewportSize({width:1440,height:1000});await reveal();
  await footer.getByRole('button',{name:'Back to top'}).click();await wait(1600);
  assert.ok(await page.evaluate(()=>scrollY<2));
  assert.equal(await page.locator('body > header a[aria-label="ZYLO home"]').evaluate(el=>el===document.activeElement),true);
  report.checks.push('Back to top scrolls smoothly and restores focus to the header');

  await reveal();
  await footer.getByRole('link',{name:'Let’s talk',exact:true}).click();await wait(1700);
  assert.equal(await page.locator('#contact-form input').first().evaluate(el=>el===document.activeElement),true);
  report.checks.push('Consultation action scrolls to and focuses the existing contact form');

  await page.goto('http://localhost:3000/product',{waitUntil:'networkidle'});await reveal();
  await footer.getByRole('button',{name:'Back to top'}).focus();
  assert.ok(await footer.getByRole('button',{name:'Back to top'}).evaluate(el=>el===document.activeElement));
  await page.keyboard.press('Enter');await wait(1600);
  assert.equal(new URL(page.url()).pathname,'/product');assert.ok(await page.evaluate(()=>scrollY<2));
  await reveal();
  await footer.getByRole('link',{name:'Let’s talk',exact:true}).click();
  await page.waitForURL(url=>url.pathname==='/'&&url.hash==='#contact-form');
  await page.waitForFunction(()=>document.activeElement===document.querySelector('#contact-form input'),null,{timeout:10000});
  assert.ok(await page.locator('#contact-form').evaluate(el=>el.getBoundingClientRect().top<innerHeight&&el.getBoundingClientRect().bottom>0));
  report.checks.push('Shared footer and keyboard controls work on the product route; consultation navigates home to the form');

  await page.emulateMedia({reducedMotion:'reduce'});await reveal();
  assert.ok(await footer.locator('.footer-block').evaluateAll(nodes=>nodes.every(el=>Number(getComputedStyle(el).opacity)===1)));
  await footer.getByRole('button',{name:'Back to top'}).click();await wait(100);
  assert.ok(await page.evaluate(()=>scrollY<2));
  report.checks.push('Reduced motion keeps all content visible and makes scrolling immediate');

  await page.addStyleTag({content:'html{font-size:200% !important}'});
  for(const width of [320,768,1440]){
   await page.setViewportSize({width,height:900});await reveal();
   const data=await footer.evaluate(el=>({width:innerWidth,scroll:el.scrollWidth,clipped:[...el.querySelectorAll('nav,a,address,p,h2,h3')].filter(n=>n.scrollWidth>n.clientWidth+1).map(n=>({tag:n.tagName,text:n.textContent.trim().slice(0,50),width:n.clientWidth,scroll:n.scrollWidth}))}));
   assert.ok(data.scroll<=width+1,`Footer overflows at 200% text ${width}`);
   assert.deepEqual(data.clipped,[],`Footer clips enlarged content ${width}`);
  }
  report.checks.push('No clipped footer content at 200% text on phones, tablets, or desktop');

  await page.reload({waitUntil:'networkidle'});
  for(const [width,height,name] of [[1440,1000,'desktop'],[390,844,'mobile']]){
   await page.setViewportSize({width,height});await reveal();
   await footer.locator('img').evaluateAll(nodes=>Promise.all(nodes.map(el=>el.complete?Promise.resolve():new Promise(resolve=>{el.addEventListener('load',resolve,{once:true});el.addEventListener('error',resolve,{once:true});}))));
   assert.ok(await footer.locator('img').evaluateAll(nodes=>nodes.every(el=>el.naturalWidth>0)));
   await footer.screenshot({path:`output/footer-${name}.png`});
  }
  assert.deepEqual(errors,[]);
  fs.writeFileSync('output/footer-checks.json',JSON.stringify(report,null,2));
  console.log(JSON.stringify({layouts:report.layouts.length,checks:report.checks,errors}));
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exit(1)});
