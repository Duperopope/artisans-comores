const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const fs = require('node:fs/promises');
const path = require('node:path');
const {createServer} = require('../scripts/serve-static.cjs');
const root = path.resolve(process.env.SITE_DIR || path.join(__dirname, '../out'));
const prefix = process.env.TEST_BASE_PATH ?? '/artisans-comores';
const server = createServer(root,prefix);
(async () => {
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  const origin = 'http://127.0.0.1:' + server.address().port;
  const base = origin + prefix;
  const browser = await chromium.launch();
  try {
    for (const width of [390,1440]) {
      const context = await browser.newContext({viewport:{width,height:900}, reducedMotion:'reduce'});
      const unexpected = [], errors = [];
      await context.route('**/*', route => {
        if (route.request().url().startsWith(origin) && ['GET','HEAD'].includes(route.request().method())) return route.continue();
        unexpected.push(route.request().url()); return route.abort();
      });
      const page = await context.newPage(); page.setDefaultTimeout(10000); page.on('pageerror', e => errors.push(e.message));
      await page.goto(base + '/');
      await page.getByRole('link', {name:'En savoir plus sur Plomberie',exact:true}).click();
      await page.waitForURL(/\/artisans\/plombier\/?$/);
      await page.waitForLoadState('networkidle');
      assert.equal(new URL(page.url()).pathname.replace(/\/?$/, '/'), prefix + '/artisans/plombier/');
      await page.goto(base + '/galerie/');
      await page.waitForFunction(count => document.querySelectorAll('article').length===count,12);
      await page.getByRole('button',{name:'Électricité',exact:true}).focus(); await page.keyboard.press('Enter');
      await page.waitForFunction(count => document.querySelectorAll('article').length===count,3);
      await page.getByLabel('Rechercher un exemple ou un lieu').fill('moroni');
      await page.waitForFunction(count => document.querySelectorAll('article').length===count,2);
      await page.getByLabel('Rechercher un exemple ou un lieu').fill('introuvable');
      await page.waitForFunction(count => document.querySelectorAll('article').length===count,0);
      await page.getByRole('button',{name:'Réinitialiser la recherche'}).click();
      await page.waitForFunction(count => document.querySelectorAll('article').length===count,12);
      await page.locator('article a').first().click();
      await page.waitForURL(/\/artisans\/plombier\/?$/);
      await page.waitForLoadState('networkidle');
      assert.equal(new URL(page.url()).pathname.replace(/\/?$/, '/'),prefix+'/artisans/plombier/');
      assert.equal(await page.locator('a[href*="wa.me"]').count(),0);
      await page.goto(base+'/contact/');
      await page.fill('#name','Personne Test'); await page.fill('#email','test@example.invalid');
      await page.selectOption('#specialty','plomberie'); await page.fill('#message','Brouillon de test local');
      await page.getByRole('button',{name:'Préparer mon brouillon'}).click();
      const pending=page.waitForEvent('download'); await page.getByRole('button',{name:'Télécharger le brouillon (.txt)',exact:true}).click();
      const download=await pending; assert.equal(download.suggestedFilename(),'brouillon-travaux.txt');
      const text=await fs.readFile(await download.path(),'utf8'); assert(text.includes('NON TRANSMIS')&&text.includes('Brouillon de test local'));
      await page.fill('#message','Nouvelle version');assert.equal(await page.getByRole('status').count(),0);
      if(width===390){await page.getByRole('button',{name:'Ouvrir le menu'}).click();await page.keyboard.press('Escape');assert.equal(await page.getByRole('button',{name:'Ouvrir le menu'}).getAttribute('aria-expanded'),'false');}
      assert(await page.evaluate(()=>document.documentElement.scrollWidth <= innerWidth));
      assert.deepEqual(errors,[]); assert.deepEqual(unexpected,[]);
      if(process.env.CAPTURE_DIR){await fs.mkdir(process.env.CAPTURE_DIR,{recursive:true});await page.goto(base+'/galerie/');await page.screenshot({path:path.join(process.env.CAPTURE_DIR,'gallery-'+width+'.png')});}
      for (const route of ['/', '/galerie/', '/contact/', '/artisans/plombier/']) {
        await page.goto(base + route);
        await page.evaluate(() => document.fonts.ready);
        assert.equal(await page.locator('main').count(), 1);
        assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
        if (process.env.AXE_SOURCE) {
          await page.addScriptTag({path:process.env.AXE_SOURCE});
          const violations = await page.evaluate(async () => (await axe.run(document, {runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21aa']}})).violations.map(v=>({id:v.id, nodes:v.nodes.map(n=>n.target)})));
          assert.deepEqual(violations, [], 'Accessibility ' + route);
        }
        if (process.env.CAPTURE_DIR) await page.screenshot({path:path.join(process.env.CAPTURE_DIR, route.replaceAll('/','-')+'-'+width+'.png')});
      }
      await context.close();console.log('PASS parcours',width);
    }
    const page=await browser.newPage({javaScriptEnabled:false});await page.goto(base+'/contact/');assert(await page.locator('form').isHidden());assert.equal(await page.locator('a[href*="wa.me"]').count(),0); console.log('PASS sans JavaScript');
  } finally {await browser.close(); await new Promise(resolve=>server.close(resolve));}
})().catch(error=>{console.error(error);server.close();process.exitCode=1;});
