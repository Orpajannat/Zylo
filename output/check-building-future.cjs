const { chromium } = require('C:/Users/Tcl/AppData/Local/npm-cache/_npx/e41f203b7505f1fb/node_modules/playwright');
const fs = require('node:fs');

(async () => {
  const browser = await chromium.launch({ executablePath: 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', headless: true });
  const results = [];
  const failures = [];
  const sizes = [[320,568],[360,640],[375,667],[390,844],[430,932],[568,320],[844,390],[768,1024],[1024,768],[1280,720],[1440,900],[1920,1080],[2560,1440]];
  const page = await browser.newPage();
  page.on('pageerror', error => failures.push(error.message));
  await page.goto('http://localhost:3000', { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);

  for (const [width,height] of sizes) {
    await page.evaluate(() => window.scrollTo(0,0));
    await page.setViewportSize({width,height});
    await page.waitForTimeout(350);
    const result = await page.locator('section[aria-labelledby="bf-heading"]').evaluate(root => {
      const header = document.querySelector('body > header').getBoundingClientRect();
      const grids = [...root.querySelectorAll('article > div:last-child')];
      return {
        viewport: [innerWidth,innerHeight], layout:root.dataset.layout,
        height:root.clientHeight, documentWidth:document.documentElement.scrollWidth,
        headerHeight:header.height,
        panels:grids.map(grid => {
          const rect=grid.getBoundingClientRect();
          const elements=[...grid.querySelectorAll('h3,p,svg')];
          return {
            height:grid.clientHeight, scrollHeight:grid.scrollHeight,
            clipped:elements.some(el=>{const b=el.getBoundingClientRect();return b.top<rect.top-1||b.bottom>rect.bottom+1||b.left<rect.left-1||b.right>rect.right+1}),
            color:getComputedStyle(grid).color,
          };
        }),
      };
    });
    if(result.documentWidth>width) failures.push(`${width}x${height}: horizontal page overflow`);
    if(result.panels.some(p=>p.clipped||p.color==='rgba(0, 0, 0, 0)')) failures.push(`${width}x${height}: clipped or invisible content`);
    if(result.layout==='sliding'&&Math.abs(result.height+result.headerHeight-height)>2) failures.push(`${width}x${height}: pin height mismatch`);
    results.push(result);
    if ([320,390,768,1440].includes(width)) {
      await page.evaluate(()=>{const el=document.querySelector('section[aria-labelledby=bf-heading]');window.scrollTo(0,el.getBoundingClientRect().top+scrollY-document.querySelector('body>header').offsetHeight)});
      await page.waitForTimeout(1100);
      await page.screenshot({path:`output/building-future-${width}.png`});
    }
  }

  await page.setViewportSize({width:1440,height:900});
  await page.evaluate(()=>window.scrollTo(0,0));
  await page.waitForTimeout(400);
  const start=await page.locator('section[aria-labelledby=bf-heading]').evaluate(el=>el.getBoundingClientRect().top+scrollY-document.querySelector('body>header').offsetHeight);
  const sectionHeight=await page.locator('section[aria-labelledby=bf-heading]').evaluate(el=>el.clientHeight);
  for (const [stage,progress] of [['integration',0],['prediction',0.54],['scaling',0.99],['reverse',0]]) {
    await page.evaluate(y=>window.scrollTo(0,y),start+sectionHeight*4*progress);
    await page.waitForTimeout(1400);
    const state=await page.locator('section[aria-labelledby=bf-heading]').evaluate(el=>({
      color:getComputedStyle(el).color, top:el.getBoundingClientRect().top,
      backgrounds:[...el.querySelectorAll('.bf-background')].map(bg=>({opacity:+getComputedStyle(bg).opacity,loaded:bg.querySelector('img').naturalWidth>0})),
      panels:[...el.querySelectorAll('.bf-panel')].map(p=>({left:p.getBoundingClientRect().left,color:getComputedStyle(p).color})),
    }));
    if(state.color==='rgba(0, 0, 0, 0)') failures.push(`${stage}: invisible text`);
    const activeIndex=stage==='prediction'?1:stage==='scaling'?2:0;
    if(Math.abs(state.panels[activeIndex].left)>2) failures.push(`${stage}: slide did not align`);
    if(!state.backgrounds[activeIndex].loaded||state.backgrounds[activeIndex].opacity<0.99) failures.push(`${stage}: background missing`);
    results.push({stage,...state});
    await page.screenshot({path:`output/building-future-${stage}.png`});
  }

  await page.emulateMedia({reducedMotion:'reduce'});
  await page.waitForTimeout(400);
  const reduced=await page.locator('section[aria-labelledby=bf-heading]').evaluate(el=>({layout:el.dataset.layout,panels:[...el.querySelectorAll('.bf-panel')].map(p=>({top:p.offsetTop,color:getComputedStyle(p).color}))}));
  if(reduced.layout!=='stacked'||reduced.panels[1].top<=reduced.panels[0].top) failures.push('Reduced motion stages are not stacked');
  results.push({reducedMotion:reduced});
  await page.emulateMedia({reducedMotion:'no-preference'});
  await page.waitForTimeout(400);
  await page.setViewportSize({width:320,height:568});
  await page.addStyleTag({content:'html {font-size: 200% !important}'});
  await page.setViewportSize({width:321,height:568});
  await page.waitForTimeout(400);
  const zoom=await page.locator('section[aria-labelledby=bf-heading]').evaluate(el=>({layout:el.dataset.layout,width:el.clientWidth,contentWidth:el.scrollWidth,panels:[...el.querySelectorAll('article>div:last-child')].map(p=>({height:p.clientHeight,contentHeight:p.scrollHeight}))}));
  if(zoom.layout!=='stacked'||zoom.contentWidth>zoom.width) failures.push('Enlarged text layout overflow');
  results.push({enlargedText:zoom});
  fs.writeFileSync('output/building-future-validation.json',JSON.stringify({results,failures},null,2));
  console.log(JSON.stringify({sizes:results.filter(r=>r.viewport).map(r=>({viewport:r.viewport,layout:r.layout})),failures},null,2));
  await browser.close();
  if(failures.length) process.exitCode=1;
})().catch(error=>{console.error(error);process.exit(1)});
