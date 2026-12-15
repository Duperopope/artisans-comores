const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const fs = require('node:fs/promises');
const path = require('node:path');
const { createServer } = require('../scripts/serve-static.cjs');
const prefix = process.env.TEST_BASE_PATH ?? '/artisans-comores';
const server = createServer(path.resolve(process.env.SITE_DIR || path.join(__dirname, '../out')), prefix);
(async () => {
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  const base = process.env.BASE_URL || 'http://127.0.0.1:' + server.address().port + prefix;
  const origin = new URL(base).origin;
  const browser = await chromium.launch();
  try {
    for (const width of [320,390,1440]) {
      const page = await browser.newPage({ viewport: { width, height: 900 }, reducedMotion: 'reduce' });
      const blocked = [], errors = [];
      page.on('pageerror', e => errors.push(e.message));
      await page.route('**/*', route => {
        if (new URL(route.request().url()).origin === origin && ['GET','HEAD'].includes(route.request().method())) return route.continue();
        blocked.push(route.request().url()); return route.abort();
      });
      await page.goto(base + '/#demo');
      await page.getByRole('heading', { name: 'Un projet prêt à essayer.' }).waitFor();
      await page.waitForFunction(()=>{ const box=document.querySelector('.guided-card h3')?.getBoundingClientRect(); return box && box.top>=64 && box.bottom<innerHeight; });
      assert.equal(await page.inputValue('#name'), 'Maison exemple');
      await page.addScriptTag({path:require.resolve('axe-core/axe.min.js')});
      assert.deepEqual(await page.evaluate(async () => (await axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21aa']}})).violations.map(v=>v.id)), []);
      if (process.env.CAPTURE_DIR) { await fs.mkdir(process.env.CAPTURE_DIR,{recursive:true}); await page.screenshot({path:path.join(process.env.CAPTURE_DIR,'guide-start-'+width+'.png')}); }

      await page.locator('#specialty').focus();
      await page.keyboard.press('e'); await page.keyboard.press('Tab');
      await page.selectOption('#specialty', 'electricite');
      await page.getByRole('button', { name: 'Préparer mon brouillon' }).focus();
      await page.keyboard.press('Enter');
      await page.getByRole('heading', { name: 'Votre brouillon est prêt' }).waitFor();
      assert((await page.locator('pre').textContent()).includes('Électricité'));
      const downloading = page.waitForEvent('download');
      await page.getByRole('button', { name: 'Télécharger le brouillon (.txt)', exact: true }).click();
      assert((await fs.readFile(await (await downloading).path(), 'utf8')).includes('Électricité'));
      assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
      await page.addScriptTag({path:require.resolve('axe-core/axe.min.js')});
      assert.deepEqual(await page.evaluate(async () => (await axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21aa']}})).violations.map(v=>({id:v.id,nodes:v.nodes.map(n=>n.target)}))), []);
      if (process.env.CAPTURE_DIR) { await fs.mkdir(process.env.CAPTURE_DIR,{recursive:true}); await page.locator('.guided-card').scrollIntoViewIfNeeded(); await page.screenshot({path:path.join(process.env.CAPTURE_DIR,'guide-'+width+'.png')}); }
      await page.getByRole('button', { name: 'Rejouer l’essai' }).click();
      assert.equal(await page.inputValue('#specialty'), '');
      await page.waitForFunction(()=>document.activeElement?.textContent==='Un projet prêt à essayer.');
      await page.keyboard.press('Escape');
      await page.getByRole('button', {name:'Essai guidé'}).waitFor();
      assert.equal(await page.inputValue('#name'), '');
      await page.fill('#name','Saisie à conserver'); await page.fill('#email','personne@example.invalid');
      await page.selectOption('#specialty','finition'); await page.fill('#message','Mon projet personnel');
      await page.getByRole('button', {name:'Préparer mon brouillon'}).click();
      const before = await page.locator('pre').textContent();
      if (width < 768) await page.getByRole('button',{name:'Ouvrir le menu'}).click();
      await page.getByRole('link', {name:'Essai guidé',exact:true}).click();
      await page.getByRole('heading', {name:'Un projet prêt à essayer.'}).waitFor();
      await page.selectOption('#specialty','gros-oeuvre');
      await page.getByRole('button', {name:'Quitter l’essai'}).click();
      assert.equal(await page.inputValue('#name'),'Saisie à conserver');
      assert.equal(await page.locator('pre').textContent(),before);
      await page.waitForFunction(()=>document.activeElement?.classList.contains('guided-entry'));
      assert.deepEqual(blocked,[]); assert.deepEqual(errors,[]);
      await page.close(); console.log('PASS essai guidé, conservation, clavier, accessibilité et aucun envoi',width);
    }
  } finally { await browser.close(); await new Promise(resolve=>server.close(resolve)); }
})().catch(error=>{console.error(error);server.close();process.exitCode=1;});
