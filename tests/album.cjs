const {chromium} = require('playwright');
const assert = require('node:assert/strict');
const url = process.argv[2] || require('node:url').pathToFileURL(process.cwd()+'/index.html').href;
const dir = process.argv[3];
(async () => {
  const browser = await chromium.launch({executablePath:process.env.CHROME_BIN});
  try {
    await Promise.all([[1440,960],[768,1024],[390,844],[320,568],[844,390],[1024,600]].map(async ([width,height]) => {
      const touch = width < 1000;
      const p = await browser.newPage({viewport:{width,height},isMobile:touch,hasTouch:touch});
      p.setDefaultTimeout(8000);
      const errors = [];
      p.on('pageerror',e=>errors.push(e.message));
      p.on('response',r=>{if(r.status()>=400) errors.push(r.url())});
      const click = selector => touch ? p.tap(selector) : p.click(selector);
      const snap = async name => {
        if(dir && [1440,390,768].includes(width)) await p.screenshot({path:dir+'/'+width+'-'+name+'.png',fullPage:name==='home'||name==='done'});
      };
      const settled = () => p.waitForSelector('.paper',{state:'detached'});
      const key = k => p.keyboard.press(k);
      await p.goto(url);
      await p.waitForSelector('[data-project=release]');
      await p.mouse.move(0,0);
      assert(!await p.evaluate(()=>performance.getEntriesByType('resource').some(e=>e.name.endsWith('.gif'))));
      assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth),width);
      await snap('home');
      const ids = await p.locator('[data-project]').evaluateAll(xs=>xs.map(x=>x.dataset.project));
      assert.equal(ids.length,8);
      let count=0;
      for(const id of ids){
        await click('[data-project='+id+']');
        const n=await p.locator('nav button').count();
        if(id==='pch'){
          await key('ArrowRight');
          await p.waitForSelector('.paper');
          assert(await p.locator('.paper').evaluateAll(xs=>xs.every(x=>x.querySelector('header h1')&&x.querySelector('.count')&&x.querySelector('footer'))));
          await key('ArrowRight'); await key('ArrowLeft'); await key('ArrowLeft'); await settled();
          await key('Escape'); await click('[data-project=pch]');
        }
        await p.emulateMedia({reducedMotion:'reduce'});
        for(let i=0;i<=n;i++){
          if(i===n && id==='pch') await p.emulateMedia({reducedMotion:'no-preference'});
          if(i) await click('#next');
          if(id==='pch' && i===n) await p.waitForSelector('.paper');
          await settled();
          await p.evaluate(()=>Promise.all([...document.images].map(x=>x.decode())));
          const issues = await p.evaluate(()=>{
            const result=[];
            for(const el of document.querySelectorAll('#spread img')){
              if(!el.naturalWidth||!el.height||getComputedStyle(el).objectFit!=='contain') result.push('image');
            }
            if(document.documentElement.scrollWidth>innerWidth) result.push('document');
            for(const x of document.querySelectorAll('dialog,#book,.pages,.case-header,footer,#spread, .copy,.placeholder')){
              if(x.scrollWidth>x.clientWidth+2) result.push(x.className+' width');
              if(x.scrollHeight>x.clientHeight+2&&!['auto','scroll'].includes(getComputedStyle(x).overflowY)) result.push(x.className+' height');
            }
            return result;
          });
          if(issues.length) errors.push([id,i,issues]);
          await snap(id+i);
          if(width===390 && dir && await p.locator('#spread').evaluate(x=>x.scrollHeight>x.clientHeight)){
            await p.locator('#spread').evaluate(x=>x.scrollTop=x.scrollHeight);
            await snap(id+i+'-end');
          }
          count++;
        }
        assert(await p.isVisible('#spread.finish'));
        await click('#next');
        assert(await p.isHidden('[data-project='+id+']'));
      }
      assert.equal(count,35);
      await p.reload();
      await p.waitForSelector('#complete');
      assert.equal(await p.locator('.filled').count(),8);
      await snap('done');
      await click('[data-photo=pch]');
      await key('Escape');
      if(await p.locator('#browse').count()){
        await click('#browse'); await click('[data-jump=signage]');
        assert.match(await p.innerText('#case-title'),/Space4M/);
      }
      console.log(width,count,errors.slice(0,4),errors.length);
      assert.equal(errors.length,0);
    }));
  } finally {await browser.close()}
})();
