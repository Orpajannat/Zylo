const { chromium } = require('C:/Users/Tcl/AppData/Local/npm-cache/_npx/e41f203b7505f1fb/node_modules/playwright');
const fs = require('fs');
const assert = require('assert/strict');

(async () => {
  const browser = await chromium.launch({ executablePath: 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', headless: true });
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  const report = { layouts: [], accordion: [], checks: [], errors };
  const faq = page.locator('#faq');
  const buttons = faq.locator('[data-faq-question]');
  const settle = ms => page.waitForTimeout(ms);
  const reveal = async locator => {
    await locator.evaluate(el => el.scrollIntoView({ block: 'center', behavior: 'instant' }));
    await settle(850);
  };
  const answers = () => faq.locator('.faq-answer').evaluateAll(nodes => nodes.map(el => ({
    expanded: el.getAttribute('aria-hidden') === 'false', inert: el.inert,
    height: el.offsetHeight, inner: el.firstElementChild.offsetHeight,
    opacity: Number(getComputedStyle(el).opacity)
  })));
  try {
    await page.goto('http://localhost:3000', { waitUntil: 'networkidle' });
    await faq.waitFor();
    assert.equal(await buttons.count(), 7);
    for (const [width, height] of [[320,568],[360,640],[375,667],[390,844],[430,932],[568,320],[844,390],[768,1024],[1024,768],[1280,600],[1280,720],[1440,900],[1920,1080],[2560,1440]]) {
      await page.setViewportSize({ width, height });
      await reveal(faq.locator('h2'));
      const result = await faq.evaluate(el => {
        const aside = el.querySelector('aside');
        const list = el.querySelector('.faq-list');
        const support = [...el.querySelectorAll('.faq-support')].find(n => getComputedStyle(n).display !== 'none');
        const box = el.getBoundingClientRect();
        const rect = n => ({ top: n.getBoundingClientRect().top, bottom: n.getBoundingClientRect().bottom });
        return {
          viewport: [innerWidth, innerHeight], width: box.width, scrollWidth: el.scrollWidth,
          pageWidth: document.documentElement.scrollWidth,
          sticky: aside.dataset.sticky, position: getComputedStyle(aside).position,
          top: getComputedStyle(aside).top, asideHeight: aside.offsetHeight,
          heading: rect(el.querySelector('.faq-intro')), list: rect(list), support: rect(support),
          visibleSupports: [...el.querySelectorAll('.faq-support')].filter(n => getComputedStyle(n).display !== 'none').length
        };
      });
      assert.ok(result.scrollWidth <= width + 1, `FAQ overflow at ${width}: ${JSON.stringify(result)}`);
      assert.ok(result.pageWidth <= width + 1, `Page overflow at ${width}`);
      assert.equal(result.visibleSupports, 1);
      if (width < 1024) {
        assert.ok(result.heading.bottom <= result.list.top + 1, 'Mobile heading order');
        assert.ok(result.support.top >= result.list.bottom - 1, 'Mobile help order');
      }
      if (result.sticky === 'false') {
        assert.equal(result.position, 'relative');
        assert.ok(result.top === 'auto' || parseFloat(result.top) === 0, 'Non-sticky aside must have no top offset');
      } else assert.ok(result.asideHeight + parseFloat(result.top) + 16 <= height + 1);
      report.layouts.push(result);
    }
    for (const width of [1440, 320]) {
      await page.setViewportSize({ width, height: width === 320 ? 568 : 900 });
      for (let i = 0; i < 7; i++) {
        await reveal(buttons.nth(i));
        if (await buttons.nth(i).getAttribute('aria-expanded') !== 'true') await buttons.nth(i).click();
        await settle(650);
        const state = await answers();
        assert.equal(state.filter(p => p.expanded).length, 1);
        state.forEach((p, index) => {
          assert.equal(p.inert, index !== i);
          if (index === i) {
            assert.ok(p.height >= p.inner - 1, `Clipped answer ${i} at ${width}`);
            assert.equal(p.opacity, 1);
          } else assert.equal(p.height, 0);
        });
        report.accordion.push({ width, question: i + 1, passed: true });
      }
      await buttons.nth(6).click();
      await settle(650);
      assert.ok((await answers()).every(p => !p.expanded && p.height === 0));
    }
    await page.setViewportSize({ width: 1440, height: 900 });
    await reveal(buttons.first());
    await buttons.first().focus();
    await page.keyboard.press('ArrowDown');
    assert.equal(await buttons.nth(1).evaluate(el => el === document.activeElement), true);
    await page.keyboard.press('End');
    assert.equal(await buttons.nth(6).evaluate(el => el === document.activeElement), true);
    await page.keyboard.press('ArrowDown');
    assert.equal(await buttons.first().evaluate(el => el === document.activeElement), true);
    await page.keyboard.press('ArrowUp');
    assert.equal(await buttons.nth(6).evaluate(el => el === document.activeElement), true);
    await page.keyboard.press('Home');
    await page.keyboard.press('Enter');
    await settle(650);
    assert.equal(await buttons.first().getAttribute('aria-expanded'), 'true');
    report.checks.push('Accordion keyboard: arrows, wrapping, Home, End, Enter');

    await buttons.evaluateAll(nodes => { nodes[2].click(); nodes[4].click(); nodes[1].click(); });
    await settle(700);
    assert.equal((await answers()).filter(p => p.expanded).length, 1);
    assert.equal(await buttons.nth(1).getAttribute('aria-expanded'), 'true');
    report.checks.push('Rapid switching settles to one answer');

    await reveal(faq.locator('h2'));
    const ring = faq.locator('.faq-support').filter({ visible: true }).locator('.faq-ring');
    const before = await ring.getAttribute('transform');
    await settle(400);
    assert.notEqual(await ring.getAttribute('transform'), before);
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
    await settle(250);
    const paused = await ring.getAttribute('transform');
    await settle(400);
    assert.equal(await ring.getAttribute('transform'), paused);
    report.checks.push('Ambient SVG motion runs onscreen and pauses offscreen');

    await reveal(faq.locator('h2'));
    await faq.getByRole('link', { name: 'Contact us', exact: true }).filter({ visible: true }).click();
    await settle(1600);
    assert.equal(await page.locator('#contact-form input').first().evaluate(el => el === document.activeElement), true);
    report.checks.push('Contact link smoothly scrolls to and focuses existing form');

    await page.emulateMedia({ reducedMotion: 'reduce' });
    await reveal(buttons.nth(3));
    await buttons.nth(3).click();
    await settle(80);
    const reduced = await answers();
    assert.ok(reduced[3].height >= reduced[3].inner - 1);
    assert.equal(reduced[3].opacity, 1);
    await reveal(faq.locator('h2'));
    const still = await ring.getAttribute('transform');
    await settle(350);
    assert.equal(await ring.getAttribute('transform'), still);
    report.checks.push('Reduced motion displays answers immediately and stops ambient animation');

    await page.addStyleTag({ content: 'html { font-size: 200% !important; }' });
    for (const width of [320,1440]) {
      await page.setViewportSize({ width, height: 900 });
      await reveal(buttons.nth(3));
      const zoom = await faq.evaluate(el => ({ width: el.clientWidth, scroll: el.scrollWidth, panels: [...el.querySelectorAll('.faq-answer')].filter(n => n.getAttribute('aria-hidden') === 'false').map(n => ({ height: n.offsetHeight, inner: n.firstElementChild.offsetHeight })) }));
      assert.ok(zoom.scroll <= zoom.width + 1, `FAQ overflows at 200% text ${width}: ${JSON.stringify(zoom)}`);
      assert.ok(zoom.panels.every(n => n.height >= n.inner - 1));
    }
    report.checks.push('FAQ stays within viewport and answers remain unclipped at 200% text');

    await page.reload({ waitUntil: 'networkidle' });
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    for (const [width,height,name] of [[1440,1000,'desktop'],[390,844,'mobile']]) {
      await page.setViewportSize({ width,height });
      await reveal(faq.locator('h2'));
      await faq.screenshot({ path: `output/faq-${name}.png`, animations: 'disabled' });
    }
    assert.deepEqual(errors, []);
    fs.writeFileSync('output/faq-checks.json', JSON.stringify(report, null, 2));
    console.log(JSON.stringify({ layouts: report.layouts.length, accordion: report.accordion.length, checks: report.checks, errors }));
  } finally { await browser.close(); }
})().catch(error => { console.error(error); process.exit(1); });
