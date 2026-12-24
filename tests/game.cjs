// Run in an isolated browser context with no writes to real player saves.
const {chromium} = require('playwright');
const assert = require('node:assert/strict');
const path = require('node:path');
(async () => {
  const browser = await chromium.launch({executablePath:process.env.CHROMIUM_PATH});
  try {
    const page = await browser.newPage();
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    await page.route('https://game.test/**', route => {
      const file = new URL(route.request().url()).pathname.slice(1) || 'index.html';
      return route.fulfill({path:path.resolve(__dirname, '..', file)});
    });
    await page.goto('https://game.test/');
    await page.waitForFunction('!!player');
    const result = await page.evaluate(() => {
      const report = [];
      for (let stage=1; stage<=3; stage++) {
        if (stage>1) switchWorld(stage);
        for (const point of [...sigils,...chests,well,gate]) {
          const end=pathTo(point)[0];
          if (!valid(point.x,point.y)||distance(end,point)>42) throw Error('Unreachable landmark in '+stage);
        }
        flags=[0,1,2];
        enterArena();
        for (let n=1;n<=4;n++) {
          active=true;
          keys.add('Space');
          for (let i=0;i<7000&&!menu;i++) {
            if (!(i%24)) target=nearest();
            if (player.charge>=100) awaken();
            if (!player.cd[1]&&player.mp>=25) cast(1);
            if (player.hp<85&&player.pots) cast(3);
            if (player.chain==='LL'&&player.cd[0]<.05) bladeInput('X');
            update(.016);
          }
          if(n<4) {
            if(menu!=='upgrade') throw Error('Wave did not clear '+stage+' / '+n);
            panel.querySelector('.option').click();
          }
        }
        report.push([chapter,menu,player.slots[0]]);
      }
      return report;
    });
    assert.deepEqual(result,[[1,'win',11],[2,'win',19],[3,'win',26]]);
    await page.evaluate(()=>{returnWorld(well.x,well.y);write(1);reset(true);restore(read(1))});
    assert.equal(await page.evaluate('chapter===3 && won && player.slots[0]===26'),true);
    for(const move of ['LX','LLL','LLX','EL','EX','VL']){
      const art=await page.evaluate(sequence=>{
        initArts(player);
        player.cd.fill(0);
        for(const key of sequence){
          if(key==='V'){parry();take(50)}
          else if(key==='E')cast(2);
          else bladeInput(key);
          for(let n=0;n<21;n++)update(.016);
        }
        return player.art;
      },move);
      assert.equal(art,move);
    }
    assert.deepEqual(errors,[]);
    console.log('All three chapters, rewards, travel, load and sword combos passed.');
  }finally{await browser.close()}
})().catch(err=>{console.error(err);process.exitCode=1});
