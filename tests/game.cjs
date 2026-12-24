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
    const poses = await page.evaluate(() => {
      const seen = new Set();
      const pose = props => {
        const [index] = lyraPose({...player,...props});
        seen.add(index);
        return index;
      };
      pose({});
      const runs = [-1,0,1].map(strideDir => [0,1,2,3].map(i =>
        pose({walking:true,strideDir,phase:TAU*(i+.1)/4})));
      for (const art of Object.keys(arts)) {
        for(let i=1;i<=100;i++)pose({attack:i/100,attackTime:1,art});
      }
      const events = [{guard:.2},{spellT:.2},{superT:10},{superT:4},{hit:.1},{dash:.1},{healT:.2}].map(pose);
      for (const index of seen) {
        const sprite=lyraSprite(index,0,12);
        const pixels=sprite.getContext('2d').getImageData(0,0,sprite.width,sprite.height).data;
        if(!pixels.some((v,i)=>i%4===3&&v>128))throw Error('Empty pose '+index);
      }
      return {runs,events,count:seen.size};
    });
    assert.deepEqual(poses,{runs:[[16,17,18,19],[4,5,6,7],[20,21,22,23]],events:[14,15,29,28,30,31,13],count:32});
    await page.keyboard.press('i');
    const preview=page.locator('.demo');
    await preview.click();
    assert.equal(await preview.getAttribute('aria-pressed'),'true');
    await preview.click();
    assert.equal(await preview.getAttribute('aria-pressed'),'false');
    await page.keyboard.press('i');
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
    console.log('All 32 poses, preview, three chapters, rewards, travel, load and sword combos passed.');
  }finally{await browser.close()}
})().catch(err=>{console.error(err);process.exitCode=1});
