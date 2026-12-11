const { chromium } = require('C:/Users/Tcl/AppData/Local/npm-cache/_npx/e41f203b7505f1fb/node_modules/playwright');
const assert=require('assert/strict');
const fs=require('fs');

(async()=>{
  const browser=await chromium.launch({executablePath:'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',headless:true});
  const page=await browser.newPage({viewport:{width:1440,height:900},reducedMotion:'no-preference'});
  page.setDefaultTimeout(10000);
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  const section=page.locator('#latest-insights');
  const items=section.locator('.li-collection-item');
  const cover=section.locator('.li-cover-scroll');
  const float=section.locator('.li-cover-float');
  const wait=ms=>page.waitForTimeout(ms);
  const state=locator=>locator.evaluate(el=>({opacity:Number(getComputedStyle(el).opacity),transform:getComputedStyle(el).transform}));
  const place=async(locator,fraction)=>{
    for(let i=0;i<2;i++){
      await locator.evaluate((el,f)=>window.scrollTo({top:window.scrollY+el.getBoundingClientRect().top-innerHeight*f,behavior:'instant'}),fraction);
      await wait(30);
    }
  };
  const sampleEntry=(locator,fraction)=>locator.evaluate((el,f)=>new Promise(resolve=>{
    const samples=[];
    const start=performance.now();
    window.scrollTo({top:scrollY+el.getBoundingClientRect().top-innerHeight*f,behavior:'instant'});
    const sample=()=>{
      samples.push({ms:Math.round(performance.now()-start),opacity:Number(getComputedStyle(el).opacity),transform:getComputedStyle(el).transform});
      if(performance.now()-start<1400)requestAnimationFrame(sample);else resolve(samples);
    };
    requestAnimationFrame(sample);
  }),fraction);
  const report={checks:[],errors};
  try{
    await page.goto('http://localhost:3000',{waitUntil:'networkidle'});
    await section.waitFor();await wait(1100);
    assert.equal((await state(items.first())).opacity,0);
    assert.equal((await state(cover)).opacity,0);
    report.checks.push('Article and cover reveals wait below the viewport instead of finishing on page load');

    const storyFrames=await sampleEntry(items.first(),0.88);
    assert.ok(storyFrames.some(frame=>frame.opacity>0&&frame.opacity<1),'First story must visibly animate during entry');
    report.storyFrames=storyFrames;
    assert.equal((await state(items.last())).opacity,0,'Lower stories wait for their own scroll position');
    await wait(1050);
    assert.equal((await state(items.first())).opacity,1);
    await place(items.last(),0.85);await wait(1200);
    assert.equal((await state(items.last())).opacity,1);
    report.checks.push('Each desktop story reveals at its own ScrollTrigger entry position');

    await page.evaluate(()=>window.scrollTo({top:0,behavior:'instant'}));await wait(1800);
    assert.equal((await state(cover)).opacity,0);
    assert.equal((await state(items.first())).opacity,0);
    const coverFrames=await sampleEntry(cover,0.84);
    assert.ok(coverFrames.some(frame=>frame.opacity>0&&frame.opacity<1),'Cover must reveal again after returning');
    report.coverFrames=coverFrames;
    assert.equal((await state(cover)).opacity,1);
    await page.screenshot({path:'output/insights-motion-revealed.png'});
    report.checks.push('Cover perspective reveal and story entrances replay when scrolling back');

    const moving=await float.getAttribute('style');await wait(550);
    assert.notEqual(await float.getAttribute('style'),moving);
    await page.evaluate(()=>window.scrollTo({top:0,behavior:'instant'}));await wait(300);
    const paused=await float.getAttribute('style');await wait(450);
    assert.equal(await float.getAttribute('style'),paused);
    report.checks.push('Continuous cover float animates onscreen and pauses offscreen');

    await place(items.first(),0.45);await wait(1400);
    const button=section.locator('[data-story]').first();
    await page.mouse.move(0,0);await wait(500);
    const base=await state(button);
    await button.hover();await wait(450);
    assert.notEqual((await state(button)).transform,base.transform);
    await page.mouse.move(0,0);await wait(550);
    const reset=await button.evaluate(el=>{
      const matrix=new DOMMatrix(getComputedStyle(el).transform);return {x:matrix.m41,y:matrix.m42,scale:matrix.m11};
    });
    assert.ok(Math.abs(reset.x)<0.1&&Math.abs(reset.y)<0.1&&Math.abs(reset.scale-1)<0.001);
    report.checks.push('GSAP hover lift animates and returns the card to its original position');

    await page.setViewportSize({width:320,height:568});
    await place(section.locator('ol'),0.4);await wait(1600);
    for(const opacity of await items.evaluateAll(nodes=>nodes.map(n=>Number(getComputedStyle(n).opacity))))assert.equal(opacity,1);
    assert.equal(await section.evaluate(el=>el.scrollWidth<=innerWidth),true);
    await section.locator('[data-story]').nth(4).click();await wait(1000);
    assert.equal(await section.locator('[data-story][aria-pressed=true]').getAttribute('data-story'),'data-analytics-decisions');
    assert.equal(await section.locator('.li-preview-copy').evaluate(el=>Number(getComputedStyle(el).opacity)),1);
    report.checks.push('Mobile swipe collection reveals all selectable cards and story switching stays functional');

    await page.emulateMedia({reducedMotion:'reduce'});await wait(150);
    for(const target of [cover,section.locator('.li-copy-scroll'),items.first()])assert.equal((await state(target)).opacity,1);
    const still=await float.getAttribute('style');await wait(450);
    assert.equal(await float.getAttribute('style'),still);
    assert.deepEqual(errors,[]);
    report.checks.push('Reduced motion restores fully visible static content and removes all ambient motion');
    fs.writeFileSync('output/insights-motion-checks.json',JSON.stringify(report,null,2));
    console.log(JSON.stringify({checks:report.checks,storyFrames:report.storyFrames.length,coverFrames:report.coverFrames.length,errors}));
  }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exit(1);});
