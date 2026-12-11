const { chromium } = require('C:/Users/Tcl/AppData/Local/npm-cache/_npx/e41f203b7505f1fb/node_modules/playwright');
const fs = require('fs');
const assert = require('assert/strict');

const STORIES = [
  ['ai-and-automation','What is the Difference Between AI And Automation?','https://zylo-lab.com/difference-between-ai-and-automation/'],
  ['workflow-automation','What Are The Top Benefits Of Workflow Automation','https://zylo-lab.com/benefits-of-workflow-automation/'],
  ['ai-business-operations','How to Use AI in Business Operations: A Practical Guide','https://zylo-lab.com/how-to-use-ai-in-business-operations/'],
  ['data-driven-decisions','The Importance of Data-Driven Decision-Making in Business','https://zylo-lab.com/importance-of-data-driven-decision-making-in-business/'],
  ['data-analytics-decisions','How Does Data Analytics Help in Making Business Decisions','https://zylo-lab.com/how-does-data-analytics-help-in-making-business-decisions/'],
  ['ai-marketing-cost','AI Marketing Automation Cost for Small Businesses in 2026','https://zylo-lab.com/ai-marketing-automation-cost-for-small-businesses/'],
];

(async () => {
  const browser = await chromium.launch({ executablePath:'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',headless:true });
  const page = await browser.newPage({ viewport:{ width:1440,height:1000 } });
  page.setDefaultTimeout(10000);
  page.setDefaultNavigationTimeout(30000);
  const errors = [];
  page.on('pageerror',e => errors.push(e.message));
  const report = { layouts:[],previews:[],checks:[],errors };
  const section = page.locator('#latest-insights');
  const wait = ms => page.waitForTimeout(ms);
  const reveal = async locator => { await locator.evaluate(el => el.scrollIntoView({block:'center',behavior:'instant'}));await wait(1000); };
  const storyButtons = section.locator('[data-story]');
  const checkPreview = async index => {
    const [id,title,href] = STORIES[index];
    const selected = section.locator('[data-story][aria-pressed=true]');
    assert.equal(await selected.count(),1);
    assert.equal(await selected.getAttribute('data-story'),id);
    assert.equal(await section.locator('article h3').innerText(),title);
    const link = section.getByRole('link',{ name:'Read the full article',exact:false });
    assert.equal(await link.getAttribute('href'),href);
    assert.equal(await link.getAttribute('target'),'_blank');
    assert.ok((await link.getAttribute('rel')).includes('noopener'));
    assert.equal(await section.locator('.li-preview-copy').evaluate(el => Number(getComputedStyle(el).opacity)),1);
    assert.ok((await section.locator('.li-preview-copy p').innerText()).length > 150);
    await section.locator('article img').evaluate(el => el.complete ? Promise.resolve() : new Promise(resolve => {el.addEventListener('load',resolve,{once:true});el.addEventListener('error',resolve,{once:true});}));
    assert.ok(await section.locator('article img').evaluate(el => el.naturalWidth > 0));
  };
  try {
    await page.goto('http://localhost:3000',{waitUntil:'networkidle'});
    await section.waitFor();
    await reveal(section);
    assert.equal(await storyButtons.count(),6);
    for (const [width,height] of [[320,568],[360,640],[375,667],[390,844],[430,932],[568,320],[844,390],[768,1024],[1024,768],[1280,600],[1280,720],[1440,900],[1920,1080],[2560,1440]]) {
      await page.setViewportSize({width,height});
      await reveal(section.locator('.li-workspace'));
      const data = await section.evaluate(el => {
        const preview=el.querySelector('article');
        const list=el.querySelector('ol');
        const selected=el.querySelector('[data-story][aria-pressed=true]');
        const rect=n=>({left:n.getBoundingClientRect().left,right:n.getBoundingClientRect().right,top:n.getBoundingClientRect().top,bottom:n.getBoundingClientRect().bottom});
        return {width:innerWidth,height:innerHeight,scrollWidth:el.scrollWidth,pageWidth:document.documentElement.scrollWidth,
          preview:rect(preview),list:rect(list),selected:rect(selected),previewHeight:preview.offsetHeight,
          sticky:preview.dataset.sticky,position:getComputedStyle(preview).position,top:getComputedStyle(preview).top,
          background:getComputedStyle(el).backgroundColor};
      });
      assert.ok(data.scrollWidth <= width+1,`Section overflow at ${width}`);
      assert.ok(data.pageWidth <= width+1,`Page overflow at ${width}`);
      assert.equal(data.background,'rgb(250, 252, 255)');
      if(width<1024) {
        assert.ok(data.preview.top >= data.list.bottom-1,'Mobile collection must precede preview');
        assert.ok(data.selected.left>=data.list.left-1 && data.selected.right<=data.list.right+1,'Selected story must be visible in rail');
      }
      if(data.sticky==='true') assert.ok(data.previewHeight+parseFloat(data.top)+16<=height+1);
      else {assert.equal(data.position,'relative');assert.ok(data.top==='auto'||parseFloat(data.top)===0);}
      report.layouts.push(data);
    }
    console.log('14 responsive layouts passed');

    for(const width of [1440,320]) {
      await page.setViewportSize({width,height:900});
      await reveal(section.locator('ol'));
      for(let i=0;i<6;i++) {
        await storyButtons.nth(i).click();
        await wait(800);
        await checkPreview(i);
        report.previews.push({width,story:STORIES[i][0],passed:true});
      }
    }
    console.log('12 article previews and links passed');

    const filters = section.getByRole('group',{name:'Filter insights by topic'});
    for(const [label,count] of [['Data & analytics',2],['AI & automation',4],['All insights',6]]) {
      await reveal(filters);
      await filters.getByRole('button',{name:label,exact:true}).click();
      await wait(850);
      assert.equal(await storyButtons.count(),count);
      assert.equal(await filters.locator('[aria-pressed=true]').count(),1);
      assert.equal(await filters.getByRole('button',{name:label,exact:true}).getAttribute('aria-pressed'),'true');
      assert.equal(await section.locator('[data-story][aria-pressed=true]').count(),1);
      const selectedId=await section.locator('[data-story][aria-pressed=true]').getAttribute('data-story');
      await checkPreview(STORIES.findIndex(s=>s[0]===selectedId));
    }
    report.checks.push('All topic filters return the correct stories and maintain a valid selection');

    await reveal(section.locator('ol'));
    await storyButtons.first().focus();
    await page.keyboard.press('Home');
    await wait(800);
    await checkPreview(0);
    await page.keyboard.press('ArrowLeft');
    await wait(800);
    await checkPreview(5);
    assert.equal(await storyButtons.last().evaluate(el=>el===document.activeElement),true);
    await page.keyboard.press('ArrowRight');
    await wait(800);
    await checkPreview(0);
    await page.keyboard.press('End');
    await wait(800);
    await checkPreview(5);
    report.checks.push('Arrow keys, wrapping, Home/End, and focus navigation');

    await storyButtons.evaluateAll(nodes=>{nodes[0].click();nodes[4].click();nodes[1].click();});
    await wait(850);
    await checkPreview(1);
    report.checks.push('Rapid story selection settles on the final complete preview');

    await page.setViewportSize({width:1440,height:1000});
    await reveal(section.locator('header'));
    const orbit=section.locator('.li-orbit');
    const moving=await orbit.getAttribute('transform');
    await wait(350);
    assert.notEqual(await orbit.getAttribute('transform'),moving);
    const progress=await section.locator('.li-reading-progress').getAttribute('style');
    await page.evaluate(()=>window.scrollBy({top:220,behavior:'instant'}));
    await wait(1200);
    assert.notEqual(await section.locator('.li-reading-progress').getAttribute('style'),progress);
    await page.evaluate(()=>window.scrollTo({top:0,behavior:'instant'}));
    await wait(250);
    const paused=await orbit.getAttribute('transform');
    await wait(350);
    assert.equal(await orbit.getAttribute('transform'),paused);
    report.checks.push('Continuous motion runs onscreen and pauses offscreen; ScrollTrigger progress follows scroll');

    await page.emulateMedia({reducedMotion:'reduce'});
    await reveal(section.locator('ol'));
    await storyButtons.nth(3).click();
    await wait(100);
    await checkPreview(3);
    const still=await orbit.getAttribute('transform');
    await wait(350);
    assert.equal(await orbit.getAttribute('transform'),still);
    report.checks.push('Reduced motion shows complete previews immediately and stops ambient animation');

    await page.addStyleTag({content:'html { font-size:200% !important; }'});
    for(const width of [320,1440]) {
      await page.setViewportSize({width,height:900});
      await reveal(section.locator('article'));
      const zoom=await section.evaluate(el=>({width:el.clientWidth,scroll:el.scrollWidth,
        clipped:[...el.querySelectorAll('[data-story],.li-preview-copy,header')].filter(n=>n.scrollWidth>n.clientWidth+1).map(n=>({className:n.className,scroll:n.scrollWidth,width:n.clientWidth}))}));
      assert.ok(zoom.scroll<=zoom.width+1,`Section overflows with enlarged text at ${width}`);
      assert.deepEqual(zoom.clipped,[],`Content clipping with enlarged text at ${width}`);
    }
    report.checks.push('320px and desktop remain contained with 200% text');

    await page.reload({waitUntil:'networkidle'});
    await page.emulateMedia({reducedMotion:'no-preference'});
    for(const [width,height,name] of [[1440,1100,'desktop'],[390,844,'mobile']]) {
      await page.setViewportSize({width,height});
      await reveal(section);
      await section.screenshot({path:`output/insights-${name}.png`});
    }
    assert.deepEqual(errors,[]);
    fs.writeFileSync('output/insights-checks.json',JSON.stringify(report,null,2));
    console.log(JSON.stringify({layouts:report.layouts.length,previews:report.previews.length,checks:report.checks,errors}));
  } finally {await browser.close();}
})().catch(e=>{console.error(e);process.exit(1);});
