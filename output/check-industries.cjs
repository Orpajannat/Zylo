const { chromium } = require('C:/Users/Tcl/AppData/Local/npm-cache/_npx/e41f203b7505f1fb/node_modules/playwright');
const fs = require('fs');
const assert = require('assert/strict');

(async () => {
  const browser = await chromium.launch({ executablePath: 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', headless: true });
  const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
  page.setDefaultTimeout(10000);
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  const report = { layouts: [], industries: [], checks: [], errors };
  const section = page.locator('#industries');
  const tabs = section.getByRole('tab');
  const wait = ms => page.waitForTimeout(ms);
  const reveal = async locator => {
    await locator.evaluate(el => el.scrollIntoView({ block: 'center', behavior: 'instant' }));
    await wait(1000);
  };
  const checkPanel = async index => {
    const data = await section.evaluate(el => {
      const selected = el.querySelector('[aria-selected=true]');
      const panels = [...el.querySelectorAll('[role=tabpanel]')].filter(n => !n.hidden);
      const panel = panels[0];
      return {
        selected: selected.id, controls: selected.getAttribute('aria-controls'), visiblePanels: panels.length,
        panel: panel.id, label: panel.getAttribute('aria-labelledby'),
        title: panel.querySelector('h3').textContent, benefits: panel.querySelectorAll('li').length,
        opacity: Number(getComputedStyle(panel.querySelector('.ib-content')).opacity),
        tabbableTabs: [...el.querySelectorAll('[role=tab]')].filter(n => n.tabIndex === 0).length
      };
    });
    assert.equal(data.visiblePanels, 1);
    assert.equal(data.selected, `industry-tab-${index}`);
    assert.equal(data.panel, data.controls);
    assert.equal(data.selected, data.label);
    assert.equal(data.benefits, 5);
    assert.equal(data.opacity, 1);
    assert.equal(data.tabbableTabs, 1);
    return data;
  };
  try {
    await page.goto('http://localhost:3000', { waitUntil: 'networkidle' });
    await section.waitFor();
    assert.equal(await tabs.count(), 10);
    await reveal(section);
    await checkPanel(2);
    for (const [width,height] of [[320,568],[360,640],[375,667],[390,844],[430,932],[568,320],[844,390],[768,1024],[1024,768],[1280,600],[1280,720],[1440,900],[1920,1080],[2560,1440]]) {
      await page.setViewportSize({ width,height });
      await reveal(section.locator('.ib-workspace'));
      const layout = await section.evaluate(el => {
        const tab = el.querySelector('[aria-selected=true]');
        const rail = el.querySelector('[role=tablist]');
        const panel = el.querySelector('[role=tabpanel]:not([hidden])');
        const workspace = el.querySelector('.ib-workspace');
        const rect = n => ({ left: n.getBoundingClientRect().left, right: n.getBoundingClientRect().right });
        return { width: innerWidth, height: innerHeight, sectionWidth: el.scrollWidth,
          pageWidth: document.documentElement.scrollWidth, rail: rect(rail), tab: rect(tab),
          panel: rect(panel), workspace: rect(workspace), orientation: rail.getAttribute('aria-orientation'),
          imageLoaded: el.querySelector('img').complete && el.querySelector('img').naturalWidth > 0 };
      });
      assert.ok(layout.sectionWidth <= width + 1, `Section overflow ${width}`);
      assert.ok(layout.pageWidth <= width + 1, `Page overflow ${width}`);
      assert.ok(layout.panel.left >= layout.workspace.left - 1 && layout.panel.right <= layout.workspace.right + 1);
      assert.equal(layout.orientation, width >= 1024 ? 'vertical' : 'horizontal');
      if (width < 1024) assert.ok(layout.tab.left >= layout.rail.left - 1 && layout.tab.right <= layout.rail.right + 1, `Selected tab outside rail at ${width}`);
      assert.ok(layout.imageLoaded);
      report.layouts.push(layout);
    }
    console.log('14 responsive layouts passed');

    for (const width of [1440,320]) {
      await page.setViewportSize({ width, height: 900 });
      await reveal(section.getByRole('tablist'));
      for (let i=0;i<10;i++) {
        await tabs.nth(i).click();
        await wait(850);
        const state = await checkPanel(i);
        report.industries.push({ width, ...state });
        const overflow = await section.evaluate(el => ({ width: innerWidth, scroll: el.scrollWidth }));
        assert.ok(overflow.scroll <= overflow.width + 1, `Topic overflow ${i} ${width}`);
      }
    }
    console.log('20 industry selections passed');

    await tabs.nth(9).focus();
    await page.keyboard.press('ArrowRight');
    await wait(850);
    await checkPanel(0);
    assert.equal(await tabs.first().evaluate(el => el === document.activeElement), true);
    await page.keyboard.press('End');
    await wait(850);
    await checkPanel(9);
    await page.keyboard.press('Home');
    await wait(850);
    await checkPanel(0);
    await page.keyboard.press('ArrowUp');
    await wait(850);
    await checkPanel(9);
    report.checks.push('Keyboard arrows, wrapping, Home/End, roving focus and ARIA associations');

    await tabs.evaluateAll(nodes => { nodes[0].click(); nodes[7].click(); nodes[5].click(); });
    await wait(900);
    await checkPanel(5);
    report.checks.push('Rapid selection finishes with one complete panel');

    await page.setViewportSize({ width:1440,height:1000 });
    await reveal(section.locator('.ib-scene'));
    const orbit = section.locator('.ib-orbit');
    const before = await orbit.getAttribute('transform');
    await wait(400);
    assert.notEqual(await orbit.getAttribute('transform'), before);
    const parallax = await section.locator('.ib-panorama').getAttribute('style');
    await page.evaluate(() => window.scrollBy({ top: 180, behavior:'instant' }));
    await wait(1300);
    assert.notEqual(await section.locator('.ib-panorama').getAttribute('style'), parallax);
    await page.evaluate(() => window.scrollTo({ top:0,behavior:'instant' }));
    await wait(250);
    const paused = await orbit.getAttribute('transform');
    await wait(400);
    assert.equal(await orbit.getAttribute('transform'), paused);
    report.checks.push('Ambient motion pauses offscreen; ScrollTrigger parallax follows scrolling');

    await reveal(section.locator('.ib-content'));
    await section.getByRole('link', { name: 'Discuss your industry' }).click();
    await wait(1600);
    assert.equal(await page.locator('#contact-form input').first().evaluate(el => el === document.activeElement), true);
    report.checks.push('Contact action smoothly scrolls to and focuses the existing form');

    await page.emulateMedia({ reducedMotion:'reduce' });
    await reveal(section.getByRole('tablist'));
    await tabs.nth(2).click();
    await wait(100);
    await checkPanel(2);
    const staticOrbit = await orbit.getAttribute('transform');
    await wait(350);
    assert.equal(await orbit.getAttribute('transform'), staticOrbit);
    report.checks.push('Reduced motion renders complete content with no ambient loops');

    await page.addStyleTag({ content:'html {font-size:200% !important;}' });
    for (const width of [320,1440]) {
      await page.setViewportSize({ width,height:900 });
      await reveal(section.locator('.ib-content'));
      const zoom = await section.evaluate(el => {
        const panel = el.querySelector('.ib-content');
        return { width:el.clientWidth, scroll:el.scrollWidth, panel:panel.getBoundingClientRect().width, panelScroll:panel.scrollWidth };
      });
      assert.ok(zoom.scroll <= zoom.width + 1, `Section overflows 200% text at ${width}`);
      assert.ok(zoom.panelScroll <= zoom.panel + 1, `Content overflows 200% text at ${width}`);
    }
    report.checks.push('320px and desktop layouts remain contained at 200% text');

    await page.reload({ waitUntil:'networkidle' });
    await page.emulateMedia({ reducedMotion:'no-preference' });
    for (const [width,height,name] of [[1440,1100,'desktop'],[390,844,'mobile']]) {
      await page.setViewportSize({ width,height });
      await reveal(section);
      await section.screenshot({ path:`output/industries-${name}.png` });
    }
    assert.deepEqual(errors, []);
    fs.writeFileSync('output/industries-checks.json', JSON.stringify(report,null,2));
    console.log(JSON.stringify({ layouts:report.layouts.length,selections:report.industries.length,checks:report.checks,errors }));
  } finally { await browser.close(); }
})().catch(error => { console.error(error);process.exit(1); });
