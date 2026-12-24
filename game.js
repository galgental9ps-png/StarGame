"use strict";

document.getElementById('actions').insertAdjacentHTML('afterbegin','<button class="round" id="gear" title="Ausrüstung (I)" aria-label="Ausrüstung"><span>I</span></button>');
document.getElementById('hud').insertAdjacentHTML('beforeend','<button id="mini" aria-label="Weltkarte" title="Weltkarte (M)"><canvas width="324" height="216"></canvas><span>M</span></button><div id="waymark" hidden></div>');
document.getElementById('skills').insertAdjacentHTML('beforeend','<button class="skill" id="boost" aria-label="Supermodus (F)"><span id="charge">0%</span><kbd>F</kbd></button>');


document.title="Schattenhain // Himmelskrone";
const pauseButton=document.getElementById("pause");
pauseButton.textContent="Menü";
pauseButton.title="Menü · Speichern und Laden (Esc)";
pauseButton.setAttribute("aria-label","Menü");

const atlas="assets/atlas.png";
const regionImage="assets/regionImage.png";
const sectorImage="assets/sectorImage.png";
const coreImage="assets/coreImage.png";
"use strict";
const $=s=>document.querySelector(s), game=$('#game'), ctx=game.getContext('2d'), bg=new Image();
const TAU=Math.PI*2, sin=Math.sin,cos=Math.cos, hypot=Math.hypot, clamp=(a,b,c)=>Math.min(c,Math.max(b,a)), rand=(a,b)=>a+Math.random()*(b-a);
const pal={k:'#100f1b',i:'#26253b',d:'#39435a',s:'#62748b',a:'#99b0c2',l:'#d4e4e6',w:'#fffde5',b:'#593229',o:'#ae682c',g:'#efad36',y:'#ffeb8c',r:'#6c152b',m:'#b11e32',v:'#f03b37',p:'#ff8361',t:'#01a9ce',c:'#6afaff',f:'#17608b',n:'#392164',u:'#783db0',h:'#bc72f0',z:'#edb6ff',j:'#8d7561',e:'#d2bc93',x:'#f8e6bf'};
function pixel(c,pattern,x,y){
 pattern.trim().split('\n').forEach((line,j)=>{for(let i=0;i<line.length;i++){let col=pal[line[i]];if(col){c.fillStyle=col;c.fillRect(x+i,y+j,1,1)}}});
}
function box(c,x,y,w,h,col){c.fillStyle=pal[col]||col;c.fillRect(x,y,w,h)}
function sprite(w,h,pattern){let a=document.createElement('canvas');a.width=w;a.height=h;pixel(a.getContext('2d'),pattern,0,0);return a}
const armor=sprite(29,20,`
........kkkiiiiikkkk
.....kkkmmvvvmrrrmrrkk
...kkgolaggovvvvggyygok
..kgylwwaygkmmroylwwagok
.kgwllaaasgkrrkgwllaasgbk
.kgaassssdgdddkgaasssdgok
.koggggggobasakoggggggobk
..kbiiiibksalgakkbiiibkk
..kallaskdsayladkalsadk
..kasssdkksagladkasasdkk
..kiiiibkbbbggbbkiiibkasdk
.kdaasskogggyyggokasdkaalk
.kaassdkbbboggobkkdsdkkk
.kdssdkdlaskvvvkkkddk
..kkkkslaakmvvvmkakkk
.....kagggkvmvvvkgok
.....kbobkrmmvvmkbok
......kkkrrmmvmrkki
.........kkkrmrkk
............kk`);
const skull=sprite(19,17,`
.....kkkkkkkk
...kkexxxxxxekk
..kexwwwwxxxxejk
.kexwwxxxxxexeejk
.kexwxxxxxeeeeejk
.kexxxxxeeeeeeejk
.kexexeeeeeeeejjk
.kejkkkkeeekkkkkk
.kjekkkkkejkkkvkk
..kjkvpvkjjkpvmkk
..keemmkekkerrjk
...kjxeejkkjeek
....kkexeeexekk
.....kjekekejk
.....kjjekejjk
......kkkkkkk`);
const bones=sprite(23,18,`
.....kkkuunnnnkk
....knhhhuuununnkk
..kkkeunhhhuuukkjjkk
.kexejknuuhhukkexejk
.kxejkkknuunkikejjk
..kkkjexxexexekkkk
.kjekkkiiekeikkkejk
.kxjkkexeeexejkkxjk
.kxjkkkiiekikkkkxjk
.kxjkkjexeeejkkkxjk
..kkkkiijjjiikkkejk
.kxejkbbgggbbkkkxejk
.kjjkkuuoogunikkjjk
..kkkhuhnununukkikk
....knuknuknukkk
....kuk.knkkuk
....kk..kk..kk`);
const blade=sprite(11,28,`
.....k
....kwk
...kwlsk
...kwlsk
...kwlsk
...kwlsk
...kwlsk
...kwlsk
...kwlsk
...kwlsk
...kwlsk
...kwlsk
...kwlsk
...kwlsk
...kwlsk
.k.kwlsk.k
kykkwlskkyk
kgygggggygk
.kbogcgobk
...kogo
....kbk
....kok
....kbk
....kok
....kbk
...kgygk
....kok
.....k`);
const axe=sprite(16,26,`
......k
.....kak...kk
.kk..kskkkksk
.kakkkgasssak
.kalsagdslllak
.kasaagkkasllk
ksdkkkok.kaslk
kkk..kbk..kslk
.....kok...kak
.....kok....kk
.....kbk
.....kok
.....kok
.....kok
.....kbk
.....kok
.....kok
.....kbk
.....kok
.....kok
.....kbk
.....kok
.....kok
.....kbk
.....kok
......k`);
const crown=sprite(23,14,`
...........y
..........ygy
.y........ygok.......y
kgy....y.kgygk.y....ygk
.kygk.kgykgsokygk.kgyk
.kgygkygoyhhzgygkygygk
..koggoogyzzhgooggogk
..kogygyykhhkyygygyok
..kooubogguuggobuook
..kggyggggyyggggyggk
...kbooooooggoooobk
....kkkkkkkkkkkkkk`);
const wand=sprite(13,34,`
......h
.....hzh
.k..uhwhu..k
kgk.uzwzu.kgk
kok.uhzhu.kok
.kgykhuukygk
..kogkkkgok
...kogy gok
....kgygk
.....kgk
.....kok
.....kbk
.....kok
.....kgk
.....kok
.....kbk
.....kok
.....kok
.....kbk
.....kok
.....kok
.....kbk
.....kok
.....kok
.....kbk
.....kok
.....kok
.....kbk
.....kok
.....kok
.....kgk
.....kok
......k`);
const potion=sprite(19,23,`
......kkkkkkk
......kgyggok
.....kkobbbokk
....klwwwwwaask
....kassllsssdk
.....kkalladkk
......kalldk
.....klalladk
....kwllaaasdk
...kwllaaasassk
..kwlvvppvvvmmdk
.kllvwwvvvmmvmmdk
.kavwwvvvmmvvvrsk
.kapwpvvmvvvmmrdk
.kavvvvmvvvmmrrdk
.kavvvvmmmvmrrrdk
.kavvmmmvvmmrrrdk
..kammmvvmmrrrdk
..ksvrmmmrrrrrsk
...kasrrrrrrdsk
....kssaaasssk
.....kkkkkkkk`);
const fire=sprite(24,24,`
......................v
..................v..vv
.................v..vpv
...............vm..vvv
............v..v..vgv..v
...........v..vv.vggv.v
..........mvvvvgvggv.v
........mvvgvvgpgygvvv
........vpgvgpgyygvvgv
......mvgggpygyygvggv
...m.vvgggyyyyyggggvv
....vvggyywwyyggygvv
...vggyywwwwygggygv
..mvgbywwwwwyyyygv
..vgywwwwwwwyyggv
.mvgwwwwwwwyygggv
.vgywwwwwwyyyggv
.vgywwwwwyyggvv
.vgyywwwyyyggv
.mvgbyyyyggvv
..mvgggggvvm
...mvvvvvm
.....mm`.replaceAll('gb','gy'));
const dash=sprite(26,24,`
.....................c
..................t.cc
...............t.ttcc
...............ttccw
............fttccww
..........ftccwwwc
.........ftcwwwcc......t
......ffttcwwcc....ttcc
.....fttcwwwc....tcccw
....ftccwwc.....tcww
..fftccwwwwwwwwwwwwwwwc
....fttccccwwwccccccct
.......ffffcwccttt
.......fttccwc...ttt
......ftccwwc....tc
.....ftcwwwc....tc
....ftcwwc...ttcc
...ttcwwc...ttc
..ttcwc....tc
.ttccc....t
.tc.....t
.c`);
function coin(c,x,y){pixel(c,`
....bbbbbb
..bbgyyyygbb
.bgywwwwyygob
.bgwggoogyggb
bgwyoogyboyggb
bgygogyggogogb
bgygogyggogogb
bgygogyggogogb
bgygogyggogogb
boggooggbooogb
.boggbooogogb
.booggoggogob
..bboogooobb
....bbbbbb`,x,y)}
coin($('#gold canvas').getContext('2d'),0,0);
const exoHead=sprite(27,25,`
.k......................k
.kk........kkkkk.......kk
.kck.....kklaallkk....kck
.kctk..kkslwccwlask..ktck
.kftckklalswccwslalkkctfk
.kaftkwlssawttwalaalktfak
..kafdlassalttlaassldfak
..kwadsssdsattasdsaslawk
..kasdsddidsttsdiddsssak
..kdfaddikkffffkkiddafdk
..kctdskkttkkkkttkksdtck
..kcfdskcwwccccwwcksd fck
..kafddkktcwwwwctkkddfak
...kadfskkttccttkkssdak
...kssadskikttkiksdaask
....kdssdawkiikwadssdk
.....ktsddalddlad dstk
.....kdftdskffksdtfdk
......kkcaskffksackk
........kdadkkdadk
.........kdsccsdk
..........kssss k
...........kkkk`.replaceAll(' ','i'));
const exoBody=sprite(39,26,`
...kkk........kk......kk........kkk
..kalkk....kkkddkkkkkkddkkk....kkak
.klwlas kkkksaskffffffksasskkkkaslwl k
klwllaalslaasidkctt ckdisaalslaallwlk
kalasdslwaaadiskwccwkiddaaalwsdsalak
kssdddaalsasaslskcckslsasaslaadddssk
kdfttkssdsdalsalkttklaslad sdsskttfdk
kcttckddiiddaslskwwkslsadd iiddkcttck
kfftfkkkaaaidskccwwccksdi aaakkkftffk
.kkkkaslaalkiakdtcctdkak ialsaakkkk
...klddsaskddsdkfttfkd sddksasddlk
...ksftdskksddas kffksaddskksdtfsk
...kdfcskk.kasddkffkddsak.kkscfdk
..kwladsk..kddsskkkkssddk..ksdalwk
..kasdsdk..kfsdacs s cadsfk..kdsdsak
..kdiftdk.kkfsddkcckddsfkk.kdtfidk
..kdtctdkkskdffdkttkdffds kkdtctdk
..kifffkklalddsskkkkssddlal kkfffik
..ksssdkasasdkkdffffdkkdsasa k dsssk
...kkkkdaldsk..kkkkkk..ksdladkkkk
.......kdsdk............kdsdk
........kkk..............kkk`.replaceAll(' ','i'));
const fin=sprite(21,34,`
k
kck
kwck
klctk
kacttk
.katfdk
.kactfsk
..kdctfak
..kddctfak
...kdsctflk
...kdasctflk
k...kdalctfsk
ktk.kdsalctfsk
kctkksssalctfdk
.kccfkddsalctfdk
..kccfkdsalctfdk
..kdccfkdsalctfdk
...kdcckdasalctfdk
....kdddkdssalctfdk
.....kddskdssaktfdk
......kdddkdsakkfdk
......ktkttkak.kkk
.....ktckttsk
.....kctktsk
....kctktsk
....kctktk
...ktfkck
...kfkkk
..kfk
..kk
..k`);
const saber=sprite(13,36,`
......c
.....cwc
.....cwc
....tcwct
....tcwct
....tcwct
....tcwct
....tcwct
....tcwct
....tcwct
....tcwct
....tcwct
....tcwct
....tcwct
....tcwct
....tcwct
....tcwct
....tcwct
....tcwct
...ktcwctk
.k.kscw csk.k
.klkacw c aklk
.kaaklwlkaak
..kssctcssk
...kkdcdkk
.....ksk
.....kdk
.....ktk
.....kdk
.....ktk
.....kdk
.....ksk
.....kck
......k`.replaceAll(' ','c'));
// Each pose has a hand-aligned crop, foot pivot and two points along the blade.
// The sheets have irregular spacing around lunges and extended weapons.
const lyraSheets=[new Image(),new Image()];
const lyraFrames=[
 // left, top, right, bottom, foot x/y, guard x/y, blade tip x/y
 [6,0,260,319,165,307,102,181,32,285],
 [335,8,580,317,476,307,527,157,552,21],
 [648,0,911,318,790,307,789,41,694,3],
 [944,37,1254,317,1110,307,1140,241,1242,305],
 [1,334,312,613,179,602,115,465,11,518],
 [313,340,603,611,479,602,423,461,325,504],
 [639,334,964,586,816,584,739,458,645,505],
 [966,330,1249,611,1127,602,1061,457,971,507],
 [3,621,284,907,164,894,124,654,14,716],
 [299,630,634,910,459,896,520,731,625,731],
 [611,652,975,904,769,890,871,752,967,752],
 [956,614,1245,909,1091,896,1157,682,1233,628],
 [10,922,284,1217,175,1200,141,955,27,1001],
 [333,973,580,1248,463,1234,534,1109,534,1236],
 [620,938,923,1249,789,1235,773,1058,895,1004],
 [925,925,1248,1247,1092,1236,1016,1104,952,1189],
 // Back and front runs, spin sequence, idle, super, stagger and dash
 [46,12,263,311,166,303,125,166,62,240],
 [352,11,596,312,478,303,558,168,580,215],
 [663,10,904,311,789,303,865,160,893,200],
 [978,10,1215,310,1106,303,1176,158,1200,207],
 [43,324,268,620,166,610,127,463,74,534],
 [358,324,586,620,486,610,444,464,395,540],
 [668,323,893,620,799,610,755,463,704,534],
 [988,321,1214,620,1110,610,1065,459,1015,530],
 [0,635,288,920,161,910,114,676,3,703],
 [312,632,626,918,461,910,506,741,617,749],
 [634,631,944,919,789,910,857,733,935,736],
 [942,648,1254,916,1086,897,1132,836,1246,856],
 [29,934,278,1254,168,1244,120,1124,46,1224],
 [341,923,574,1254,462,1244,454,976,563,936],
 [623,965,910,1245,785,1231,719,1117,646,1204],
 [945,987,1254,1249,1116,1229,1062,1092,954,1108]
];
const bladeClips={
 L:[1,8,25,9,14], LL:[3,27,11,1,14], LLL:[24,25,26,27,8,25,26,3,14],
 X:[8,2,2,3,27,13,14], LX:[8,3,27,11,25,14],
 LLX:[1,2,12,12,3,13,13,14], EL:[31,9,10,10,9,14],
 EX:[31,27,11,12,3,13,14], VL:[14,24,11,26,25,10,1,14]
};
function strikePose(id,t){
 const clip=bladeClips[id],frame=clip[Math.min(clip.length-1,Math.floor(t*clip.length))];
 const lift=id==='LLX'?66*sin(Math.PI*clamp((t-.1)/.56,0,1)):id==='EX'?35*sin(Math.PI*clamp((t-.2)/.54,0,1)):0;
 return [frame,Math.round(lift)]
}
function lyraPose(p){
 if(p.dash>0)return [31,5];
 if(p.guard>0)return [14,0];
 if(p.attack>0)return strikePose(p.art,clamp(1-p.attack/p.attackTime,0,1));
 if(p.spellT>0)return [p.spellT>.29?1:15,0];
 if(p.superT>9.56)return [29,16*sin((10-p.superT)*7)];
 if(p.hit>0)return [30,0];
 if(p.healT>0)return [13,0];
 if(p.walking){
 const base=p.strideDir<-.86?16:p.strideDir>.86?20:4;
 const step=Math.floor(p.phase*4/TAU)%4;
 return [base+step,Math.abs(sin(p.phase))*4]
 }
 if(p.counter>0||p.chainT>0)return [1,0];
 return [p.superT>0?28:0,1.5+1.5*sin(clock*3)]
}
const bladeColors={1:'#83baff',2:'#ff6529',10:'#c476ff',11:'#ffb641',13:'#ab68ff',16:'#ff53ba',19:'#ff87e8',20:'#ffc349',25:'#9199ff',26:'#ffdb5b'};
const suitColors={3:'#6382b7',4:'#df426c',5:'#5677f5',14:'#0cbacc',17:'#dc52ff',21:'#ebb361',24:'#ff89e6'};
// Cache only the current loadout. Tint the metal and energy, preserving skin, hair and gold trim.
const poseCache=new Map();
let cachedSuit='';
function lyraSprite(frame,weapon,skin){
 const key=weapon+'/'+skin;
 if(key!==cachedSuit){poseCache.clear();cachedSuit=key}
 if(poseCache.has(frame))return poseCache.get(frame);
 const [x,y,r,b]=lyraFrames[frame];
 const a=document.createElement('canvas');a.width=r-x;a.height=b-y;
 const c=a.getContext('2d');
 c.drawImage(lyraSheets[frame>>4],x,y,a.width,a.height,0,0,a.width,a.height);
 // Adjacent sword tips overlap the bounding boxes of two other poses.
 if(frame===9)c.clearRect(310,181,30,100);
 if(frame===10){c.clearRect(0,0,27,150);c.clearRect(344,0,25,78)}
 if(frame===11)c.clearRect(0,120,18,42);
 const blade=bladeColors[weapon],suit=suitColors[skin];
 if(blade||suit){
 const rgb=h=>h&&h.slice(1).match(/../g).map(s=>parseInt(s,16));
 const edge=rgb(blade),plate=rgb(suit);
 const data=c.getImageData(0,0,a.width,a.height),p=data.data;
 for(let i=0;i<p.length;i+=4){
 if(!p[i+3])continue;
 const r=p[i],g=p[i+1],b=p[i+2];
 const tint=edge&&g-r>34&&b-r>34?edge:plate&&b-g>16&&b-r>9&&r>g-6&&g<123?plate:null;
 if(!tint)continue;
 const low=Math.min(r,g,b),depth=(b-low)/255;
 for(let j=0;j<3;j++)p[i+j]=low+depth*tint[j]
 }
 c.putImageData(data,0,0)
 }
 poseCache.set(frame,a);return a
}
function drawAxeHead(c,frame,color){
 const [,,,,fx,fy,gx,gy,tx,ty]=lyraFrames[frame];
 c.save();c.translate(tx-fx,ty-fy);c.rotate(Math.atan2(ty-gy,tx-gx));c.translate(-22,0);
 for(const d of [1,-1]){
 c.beginPath();c.moveTo(-14,0);c.lineTo(-27,d*26);c.quadraticCurveTo(-3,d*46,21,d*39);
 c.lineTo(7,d*14);c.lineTo(15,0);c.closePath();
 c.fillStyle=color;c.strokeStyle='#251947';c.lineWidth=4;c.stroke();c.fill();
 c.strokeStyle='#e7fcff';c.lineWidth=3;c.beginPath();c.moveTo(-27,d*26);c.quadraticCurveTo(-3,d*46,21,d*39);c.stroke()
 }
 c.restore()
}
function paintLyra(c,p,pose,t,scale,preview=false){
 const [frame,lift]=pose,[x,y,,,fx,fy,,,tx,ty]=lyraFrames[frame];
 const [weapon,skin,amulet]=p.slots,img=lyraSprite(frame,weapon,skin);
 const striking=p.attack>0&&p.dash<=0&&Math.abs(cos(p.swing))>.05;
 const face=preview?1:striking?Math.sign(cos(p.swing)):p.face;
 c.save();c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';
 if(!preview&&p.dash>0){
 for(let i=3;i>0;i--){
 c.save();c.globalAlpha=.35/i;c.translate(-cos(p.dir)*32*i,-sin(p.dir)*32*i*iso-lift);
 c.scale(face*scale,scale);c.drawImage(img,x-fx,y-fy);c.restore()
 }
 }
 c.translate(0,-lift);c.scale(face*scale,scale);
 c.save();
 if(!preview&&p.hit>0)c.filter='brightness(165%)';
 if(preview||p.superT>0){c.shadowColor=p.superT>0?'#ffcc42':'#91caff';c.shadowBlur=12}
 c.drawImage(img,x-fx,y-fy);c.restore();
 const glowColor=bladeColors[weapon]||'#6dffff';
 if(gear[weapon][3]===axe)drawAxeHead(c,frame,glowColor);
 c.save();c.translate(tx-fx,ty-fy);c.rotate(t*2);
 c.shadowBlur=9;c.shadowColor=glowColor;c.fillStyle='#fff';
 const glint=4+9*Math.pow(.5+.5*sin(t*5),5);
 c.fillRect(-glint,-1,2*glint,2);c.fillRect(-1,-glint,2,2*glint);c.restore();
 if(amulet!==null){
 c.save();c.translate(-131+sin(t*2)*9,-165+sin(t*3)*13);c.filter=filters[amulet];c.shadowColor='#69ffff';c.shadowBlur=10;
 c.drawImage(gear[amulet][3],-19,-19,38,38);c.restore()
 }
 c.restore()
}
function portraitDraw(){
 portrait.imageSmoothingEnabled=true;
 portrait.drawImage(lyraSheets[0],110,1,111,111,0,0,160,160);
 const a=$('#gear canvas');a.getContext('2d').clearRect(0,0,30,30);a.getContext('2d').drawImage(exoBody,0,6,31,21)
}
function bot(e,boss,mag){
 const bright=mag?'#ff53eb':'#fc493c';
 ctx.save();ctx.translate(0,-2+sin(clock*4+e.phase));ctx.save();ctx.scale(.8,.76);boots(ctx,e.walking?sin(e.phase):0);ctx.restore();
 for(let d of [-1,1]){
 ctx.save();ctx.scale(d,1);
 box(ctx,5,-21,10,14,'k');box(ctx,6,-20,8,11,'d');box(ctx,7,-20,7,5,'s');
 box(ctx,8,-20,5,1,'l');box(ctx,8,-15,6,2,bright);box(ctx,7,-8,6,4,'f');box(ctx,8,-7,4,4,'c');
 if(boss){ctx.rotate(-.25);ctx.drawImage(fin,-20,-34,17,30)}
 ctx.restore()
 }
 ctx.filter=mag?'hue-rotate(110deg)':'hue-rotate(160deg)';
 ctx.drawImage(exoBody,-11,-21,24,19);ctx.drawImage(exoHead,-9,-33,20,20);
 if(boss)ctx.drawImage(crown,-11,-41);
 ctx.filter='none';glow(2,-23,10,mag?'#fd31ffcc':'#ff3434bd');box(ctx,-3,-24,11,2,bright);box(ctx,0,-24,6,1,'w');
 ctx.restore()
}
function hologram(x,y,r,accent){
 ctx.save();ctx.translate(x,y);ctx.scale(1,.58);
 ctx.strokeStyle=accent;ctx.shadowColor=accent;ctx.shadowBlur=6;
 ctx.lineWidth=1.6;
 for(let n=0;n<3;n++){
 ctx.save();ctx.rotate((n===1?-1:1)*clock*.11);
 const count=[12,60,8][n];
 for(let j=0;j<count;j++){
 ctx.rotate(TAU/count);ctx.beginPath();ctx.arc(0,0,r*(1-n*.058),0,TAU/count*(n===1?.2:.8));ctx.stroke();
 if(n===0&&j%3===0){ctx.strokeRect(r-6,-6,12,12);ctx.fillStyle=accent;ctx.fillRect(r-2,-2,4,4)}
 }
 ctx.restore()
 }
 ctx.restore()
}
// Sample the terrain once per sector. Interpolate at twice the map resolution
// and increase local contrast for thin edges at the game's camera scale.
function detailTile(src,x,y,w,h){
 const raw=document.createElement('canvas'),out=document.createElement('canvas');raw.width=w+4;raw.height=h+4;
 const q=raw.getContext('2d');q.drawImage(src,2-x,2-y);
 out.width=w*2;out.height=h*2;
 const g=out.getContext('2d'),d=q.getImageData(0,0,w+4,h+4).data,p=g.createImageData(2*w,2*h),buf=p.data,st=(w+4)*4;
 const v=new Uint8ClampedArray(d.length);
 for(let j=st+4;j<d.length-st-4;j+=4){
 for(let k=j;k<j+3;k++){
 const sharp=d[k]-(d[k-4]+d[k+4]+d[k-st]+d[k+st])*.25;
 v[k]=d[k]+clamp(sharp*1.12,-36,36)
 }}
 for(let b=0;b<h*2;b++)for(let a=0;a<w*2;a++){
 const i=((b>>1)+2)*st+((a>>1)+2)*4,dx=a%2?4:-4,dy=b%2?st:-st,z=4*(b*2*w+a);
 for(let k=0;k<3;k++){
 let n=i+k;
 buf[z+k]=(v[n]*19+2*v[n+dx]+2*v[n+dy]+v[n+dx+dy])/24
 }
 buf[z+3]=255
 }
 g.putImageData(p,0,0);surfaceTexture(g,buf,w,h,x,y);return out
}
function details(){
 if(chapter===1){
 const home=spot(759,436);
 if(seen(home,600)){
 hologram(home.x,home.y,342,'#74faffad');
 hologram(home.x,home.y,151,'#41fcffc4')
 }
 }else{
 for(let o of [well,...sigils,gate])if(seen(o,180))hologram(o.x,o.y,116,o===gate?'#ff66df':'#38efff');
 if(chapter===2&&seen(spot(768,474),580))hologram(768*K,474*K,411,'#55eaff')
 }
}
const greave=sprite(12,13,`
..kkkkkkk
.klwwlask
.kaalssdk
.ksttctdk
.kddasddk
.klasssdk
.klasdddk
.kssddsskk
.kdaaalsask
.kssddssddk
.kftcccctfk
.kkkkkkkkkk`);
function boots(c,step){
 for(let side of [-1,1]){
 const x=side*5+Math.round(step*side*3),y=-10-Math.max(0,Math.round(step*side*3));
 c.drawImage(greave,x-5,y)
 }
}
function surfaceTexture(g,p,w,h,x0,y0){
 // Fine details anchored to the ground so they stay fixed as the camera moves.
 let seed=807+x0*1209+y0*473;
 function random(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
 if(chapter===1){
 for(let j=0;j<w*h/22;j++){
 const x=(random()*2*w)|0,y=(random()*2*h)|0;
 const i=(y*2*w+x)*4,r=p[i],b=p[i+2],a=p[i+1];
 if(a>75&&a>b+26&&a>r*.98){
 const light=a>146;
 g.fillStyle=light?'#344d1870':'#0c252f99';g.fillRect(x-2,y,6,1);
 for(let k=0;k<3;k++){
 const len=2+Math.floor(random()*4);
 g.fillStyle=k===0?'#142e2078':light?'#efff8885':'#b0e65884';
 g.fillRect(x-2+k*2,y-len+1,1,len-1);g.fillRect(x-3+k*3,y-len,1,1)
 }
 if(random()<.03){g.fillStyle=random()<.6?'#fff39f':'#a0faff';g.fillRect(x,y-4,2,2)}
 }else if(a>100&&b>64&&r>b&&random()<.45){
 g.fillStyle='#fffdcd80';g.fillRect(x,y,3,1);g.fillStyle='#11193360';g.fillRect(x+1,y+1,3,1)
 }
 }
 }else{
 for(let j=0;j<420;j++){
 let x=Math.floor(random()*w*2),y=Math.floor(random()*h*2);
 let i=(y*w*2+x)*4;if(p[i+2]<65||p[i+2]>130||p[i+1]>80)continue;
 g.fillStyle='#70bfff66';g.fillRect(x,y,2,1);g.fillStyle='#050525b0';g.fillRect(x,y+1,2,1)
 }
 }
}

const portrait=$('#face canvas').getContext('2d');

function icon(i){
 const el=document.createElement('canvas');el.width=el.height=28;let c=el.getContext('2d');
 if(i===0){c.translate(14,14);c.rotate(Math.PI/4);c.scale(1.2,1.2);c.drawImage(blade,-5,-14)}
 else if(i===1)c.drawImage(fire,2,2);
 else if(i===2)c.drawImage(dash,1,3);
 else c.drawImage(potion,5,3);
 return el
}
const skills=[
 ['Schwertfolge','Leertaste','Halten für Dreierkombo · K für Techniken.','#527398'],
 ['Feuerball','Q','Explodiert am Ziel. Kostet 25 Mana.','#903520'],
 ['Ausweichen','E','Kurzer Sprint mit Schutz vor Schaden.','#12608a'],
 ['Heiltrank','R','Heilt 55 Lebenspunkte.','#8c2443']
];
const buttons=skills.map(([name,key,description,color],i)=>{
 const b=document.createElement('button');b.className='skill';b.style.setProperty('--tint',color);b.setAttribute('aria-label',name+' ('+key+')');
 b.append(icon(i));b.insertAdjacentHTML('beforeend','<div class="shade"></div><div class="timer"></div><kbd>'+key+'</kbd>'+(i===3?'<span id="count"></span>':''));
 b.onmouseenter=()=>{$('#tip').textContent=name+' · '+description;$('#tip').hidden=false};
 b.onmouseleave=()=>$('#tip').hidden=true;
 b.onpointerdown=e=>{e.preventDefault();if(!menu){active=true;if(i===0)bladeInput('L');else cast(i);if(!i)attackId=e.pointerId}};
 b.onclick=e=>{if(!e.detail&&!menu){active=true;cast(i)}};
 $('#skills').append(b);return b
});
const iso=.58;
let packs,packWait,W,H,S,CX,CY,px,clock=0,shake=0,menu='',active=false,player,enemies,shots,items,fx,wave,kills,transition,attackId=null,walkId=null,destination=null,target=null,joy=null,aim=null,notice=0;
const keys=new Set(),defs=[
 {hp:60,speed:94,hit:10,range:68,size:2.1},
 {hp:58,speed:83,hit:13,range:420,size:2.3},
 {hp:940,speed:97,hit:21,range:112,size:3.85}
];
let followX=0,followY=0;
function camera(){
 const x=player.x-followX,y=player.y-followY;
 if(outside){
 CX=clamp(x-W/S/2,0,1536*K-W/S);CY=clamp(y-H/S*.55,0,1024*K-H/S);return
 }
 let w=1536-W/S,h=1024-H/S;
 CX=clamp(w/2+(x-768)*.92,0,w);
 CY=clamp(y-H/S*.553,0,h);
}
function resize(){
 followX=followY=0;
 W=innerWidth;H=innerHeight;px=Math.min(devicePixelRatio||1,2);
 game.width=Math.round(W*px);game.height=Math.round(H*px);
 S=Math.max(W/1536,H/1024,Math.min(W/1330,H/840),Math.min(H/662,W/735));if(outside)S*=zoom*(W<660?.74:.60);camera()
 
}
function world(e){return {x:CX+e.clientX/S,y:CY+e.clientY/S}}
function distance(a,b){return hypot(a.x-b.x,(a.y-b.y)/iso)}
function angle(a,b){return Math.atan2((b.y-a.y)/iso,b.x-a.x)}
function move(a,ang,v){
 let dx=cos(ang)*v,dy=sin(ang)*iso*v;
 if(!outside||a!==player&&a.type===undefined){a.x+=dx;a.y+=dy;return}
 if(valid(a.x+dx,a.y+dy)){a.x+=dx;a.y+=dy;return}
 if(valid(a.x+dx,a.y))a.x+=dx;
 else if(valid(a.x,a.y+dy))a.y+=dy
}
function limit(a){
 if(outside)return;
 if(chapter===3){
 a.y=clamp(a.y,314,806);const edge=768-669*Math.sqrt(1-((a.y-550)/290)**2);a.x=clamp(a.x,edge,1536-edge);return
 }
 if(chapter===2){
 a.y=clamp(a.y,247,774);let edge=Math.max(110,415-(a.y-240)*2.5,165+(a.y-560)*1.57);a.x=clamp(a.x,edge,1536-edge);return
 }
 a.y=clamp(a.y,277,a===player?850:899);
 a.x=clamp(a.x,Math.max(112,400-(a.y-267)*2.6,176+(a.y-675)*.63,438+(a.y-810)*2.15),Math.min(1420,1040+(a.y-258)*2.65,1370-(a.y-680)*.75,1220-(a.y-780)*2.5))
}
function nearest(a=player){let d=outside?810:1e5,m=null;for(let e of enemies){let r=distance(a,e);if(e.hp>0&&r<d){m=e;d=r}}return m}
function spawn(type,x,y){
 let d=defs[type],hp=d.hp+(wave-1)*(type===2?0:10);
 if(chapter===3&&!outside)hp=type===2?12800:hp*9;
 if(chapter===2&&!outside)hp=type===2?3900:hp*4;
 enemies.push({type,x,y,hp,max:hp,face:x<player.x?1:-1,wind:0,cd:.5,hit:0,phase:rand(0,6),walking:false,spell:2,stun:0})
}
function startWave(){
 packs=[[],[[0,0,1,0]],[[1,0,0,0,1],[0,1,0,1,0,0]],[]][wave-1];
 packWait=0;
 transition=0;shots=[];destination=target=null;
 const positions=[[440,455],[1070,431],[1135,693],[386,685],[800,294],[760,838],[1285,536],[180,551]];
 if(wave===1 && innerWidth/innerHeight<.96){
 const offset=Math.min(245,innerWidth/innerHeight*335);
 positions.splice(0,4,[764-offset,392],[764+offset,392],[764+offset,703],[764-offset,703])
 }
 const set=[[0,0,0,0],[1,0,1,0,0,0],[1,1,0,0,0,0,1,0],[2,1,1]][wave-1];
 set.forEach((type,i)=>{
 let [x,y]=wave===4?[[1030,374],[320,490],[1180,720]][i]:positions[i];
 if(wave!==1&&distance(player,{x,y})<275){x=1536-x;y=1100-y}
 spawn(type,x,y);if(wave!==1)burst(x,y-20,'#cf88ff',22)
 });
 $('#wave').textContent=wave===4?'Der Runenkönig':'Welle '+wave+' / 4';
 $('#level').textContent=wave
}
function reset(fresh=false){
 player={x:764,y:542,face:1,hp:120,max:120,mp:80,pots:3,gold:0,damage:27,magic:63,cd:[0,0,0,0],dash:0,inv:0,hit:0,phase:0,attack:0,walking:false,regen:7};
 enemies=[];shots=[];items=[];fx=[];wave=1;kills=0;shake=0;active=false;transition=0;notice=0;clearInput();closeMenu();loadWorld(fresh)
}
function toast(str){notice=1.6;$('#toast').textContent=str;$('#toast').hidden=false}
function float(x,y,txt,color){fx.push({x,y,txt,color,t:.82,life:.82,kind:'text'})}
function burst(x,y,color,n=12){
 for(let j=0;j<n;j++){let t=rand(.2,.52);fx.push({x,y,vx:rand(-117,117),vy:rand(-135,10),size:rand(2,6),color,t,life:t,kind:'spark'})}
}
function ring(x,y,r,color,t=.32){fx.push({x,y,r,color,t,life:t,kind:'ring'})}
function hurt(e,d,a,push){
 if(e.hp<=0)return;
 if(player.superT>0)d*=2;charge(5);e.hp-=d;e.hit=.12;
 if(e.type!==2){move(e,a,push);limit(e);e.stun=.12}
 burst(e.x,e.y-35,'#ffd583',7);float(e.x,e.y-80,''+d,'#fff2bb');
 if(e.hp>0)return;
 charge(7);if(outside){cleared.push(e.id);worldKills++}
 if(e.type===2){won=true;cleared=[];storedWave=4;const prize=[0,11,19,26][chapter];gain(prize);equip(prize);toast(gear[prize][0]+' erhalten!');notice=3;save()}
 kills++;burst(e.x,e.y-38,'#d7adff',25);player.mp=Math.min(80,player.mp+7);
 items.push({x:e.x,y:e.y,gold:e.type===2?100:Math.floor(rand(6,16)),potion:kills%12===0,age:0});
 if(target===e){target=null;destination=null}
}
function take(d){
 let p=player;if(p.hp<=0)return;
 if(p.guard>0){p.guard=0;p.counter=1;p.inv=.4;p.cd[0]=0;charge(18);burst(p.x,p.y-48,'#fff78a',26);return}
 if(p.inv>0)return;
 d=Math.max(1,Math.round(d*(chapter===3?2.45:chapter===2?1.55:1)*(1-protection()/100)*(p.superT>0?.5:1)));p.hp=Math.max(0,p.hp-d);p.hit=.19;p.inv=.43;shake=5;
 burst(p.x,p.y-45,'#ff5531');float(p.x,p.y-104,'−'+d,'#ff837b');
 if(!p.hp)dialog('loss')
}
function input(){
 let x=+keys.has('KeyD')-keys.has('KeyA')+keys.has('ArrowRight')-keys.has('ArrowLeft')+(joy?.dx||0);
 let y=+keys.has('KeyS')-keys.has('KeyW')+keys.has('ArrowDown')-keys.has('ArrowUp')+(joy?.dy||0);
 return x||y?Math.atan2(y/iso,x):null
}
// Combos use elapsed simulation time, so pausing does not consume an input window.
const arts={
 L:['Lichtschnitt',1,137,.29,'#57efff'],
 LL:['Rückhand',1.18,150,.30,'#aeabff'],
 LLL:['Klingenwirbel',1.65,188,.49,'#5fffee'],
 X:['Sternspalter',1.76,166,.62,'#ffb451'],
 LX:['Kreuzschnitt',2.08,177,.55,'#ff8ad7'],
 LLX:['Himmelssturz',2.52,227,.74,'#ffe971'],
 EL:['Blitzstich',1.85,260,.40,'#59f7ff'],
 EX:['Kometenstoß',2.15,227,.52,'#ea90ff'],
 VL:['Sonnenkonter',3.3,247,.47,'#ffe45b']
};
// Distance in world units and point of contact in the animation.
const steps={
 L:[69,.44],LL:[76,.39],LLL:[88,.32],X:[104,.48],LX:[94,.42],
 LLX:[147,.61],EL:[143,.38],EX:[160,.57],VL:[122,.43]
};
function advanceBlade(p,amount){
 const dx=cos(p.swing),dy=sin(p.swing);
 // Keep a gap to enemies in the path, including a wider one for bosses.
 for(const m of enemies){
 if(m.hp<=0)continue;
 const x=m.x-p.x,y=(m.y-p.y)/iso,along=x*dx+y*dy,side=x*dy-y*dx;
 const gap=m.type===2?70:48;
 if(along>0&&Math.abs(side)<gap)amount=Math.min(amount,along-Math.sqrt(gap*gap-side*side))
 }
 // Sample below the navigation cell size. A blocked thrust ends at the wall.
 while(amount>0){
 const d=Math.min(6,amount),x=p.x+d*dx,y=p.y+d*dy*iso;
 if(outside&&!valid(x,y))break;
 p.x=x;p.y=y;limit(p);amount-=d;
 if(p.art==='EL'||p.art==='EX')burst(p.x,p.y-27,arts[p.art][4],2)
 }
}
function tickBlade(p,dt){
 // Let the camera catch up after the step so Lyra moves across the screen.
 const decay=Math.exp(-7*dt);
 followX*=decay;followY*=decay;
 if(p.attack<=0)return;
 const [stride,contact]=steps[p.art];
 const before=1-p.attack/p.attackTime;
 p.attack=Math.max(0,p.attack-dt);
 const after=1-p.attack/p.attackTime;
 const travel=t=>.5-.5*cos(Math.PI*clamp(t/(contact+.19),0,1));
 const delta=travel(after)-travel(before);
 if(delta>0){
 const x=p.x,y=p.y;
 advanceBlade(p,stride*delta);
 followX+=p.x-x;followY+=p.y-y
 }
 if(before<contact&&after>=contact)bladeImpact(p)
}
function initArts(p){
 p.spellT=p.healT=p.strideDir=0;
 p.chain='';p.chainT=p.bufferT=p.guard=p.counter=p.guardCd=p.attack=0;
 p.buffer='';p.art='L';p.attackTime=.26;p.streak=p.streakT=0
}
function parry(){
 if(menu||player.guardCd>0)return;
 active=true;player.attack=0;player.guard=.38;player.guardCd=2.2;player.dash=0;player.buffer='';
 ring(player.x,player.y,96,'#78faff',.38)
}
function bladeInput(key,queue=true){
 let p=player;if(menu||!p||p.hp<=0)return;active=true;
 if(p.guard>0||p.cd[0]>.001){
 if(queue){p.buffer=key;p.bufferT=.34}
 return
 }
 const id=p.counter>0?'VL':(arts[p.chain+key]?p.chain+key:key);
 const [,,reach,cd]=arts[id],e=target&&target.hp>0?target:nearest();
 const nearby=e&&(e===target||distance(p,e)<=reach+steps[id][0]+30);
 const a=nearby?angle(p,e):input()??(destination?angle(p,destination):aim?angle(p,aim):e?angle(p,e):p.face===1?0:Math.PI);
 if(Math.abs(cos(a))>.05)p.face=Math.sign(cos(a));
 p.chain=['L','LL'].includes(id)?id:'';p.chainT=.95;p.art=id;p.buffer='';p.counter=0;
 p.swing=a;p.attackTime=p.attack=Math.min(.46,cd-.025);p.cd[0]=cd;
 if(id==='EL'||id==='EX'){p.dash=0;p.inv=Math.max(p.inv,.22)}
 if(id==='LLX'||id==='VL')p.inv=Math.max(.24,p.inv);
}
function bladeImpact(p){
 const id=p.art,a=p.swing,[,power,reach,,col]=arts[id];
 let n=0;
 for(const m of enemies){
 if(m.hp<=0||distance(m,p)>reach+(m.type===2?30:0))continue;
 const dir=angle(p,m),dot=cos(dir-a);
 if((id==='EL'&&dot<.72)||(id==='X'&&dot<-.04)||(id==='LX'&&dot<-.35))continue;
 hurt(m,Math.round(hitPower()*power),dir,power>1.6?32:9);n++
 }
 if(n){p.streak=p.streakT>0?p.streak+1:1;p.streakT=1.42}
 if(['LLL','LLX','VL','EX'].includes(id)){
 ring(p.x,p.y,reach,col,p.attackTime);burst(p.x,p.y-22,col,23);if(n)shake=5
 }
}
function tickArts(p,dt){
 for(const prop of ['spellT','healT','guard','guardCd','chainT','counter','streakT','bufferT'])p[prop]=Math.max(0,p[prop]-dt);
 if(!p.chainT)p.chain='';
 if(p.bufferT>0&&p.buffer)bladeInput(p.buffer,false)
}
function trail(p,hand,phase,range,col){
 for(let i=0;i<32;i++){
 const a=p.swing+hand*((phase-.43)*(p.art==='LLL'?8:4.7)-i*.075);
 ctx.beginPath();ctx.arc(0,0,range-i*.46,a-.09,a+.04);
 ctx.strokeStyle=i<3?'#fff':col;ctx.lineWidth=(1-i/32)*20;ctx.globalAlpha=(1-i/32)*(1-phase*.65);ctx.stroke()
 }
}
function slash(){
 const p=player;if(p.guard>0){
 glow(p.x,p.y-50,102,'#31f9ffe6');ellipse(p.x,p.y-52,72,76,'#58caff30','#b8ffff',4)
 }
 if(p.attack<=0)return;
 const t=1-p.attack/p.attackTime,id=p.art,[,,r,,col]=arts[id];
 ctx.save();ctx.translate(p.x,p.y-24);ctx.scale(1,iso);
 ctx.shadowColor=col;ctx.shadowBlur=6;
 if(id==='EL'||id==='EX'||id==='LLX'){
 ctx.rotate(p.swing);let len=id==='LLX'?175:r;
 for(let dir of id==='EL'?[0]:[-.5,0,.5]){
 ctx.save();ctx.rotate(dir);ctx.globalAlpha=1-t;ctx.fillStyle=col;
 ctx.beginPath();ctx.moveTo(-44,0);ctx.lineTo(22,-29);ctx.lineTo(len*(.7+t),0);ctx.lineTo(22,29);ctx.closePath();ctx.fill();ctx.fillStyle='#fff';ctx.fillRect(-20,-4,len*(.7+t),8);ctx.restore()
 }
 ctx.rotate(-p.swing)
 }
 if(id!=='EL')trail(p,id==='LL'?-1:1,t,r,col);
 if(['LX','LLL','VL'].includes(id))trail(p,-1,t,r*.88,'#fff5a3');
 ctx.restore()
}
const newBtns=[];
function setupMoves(){
 const root=$('#skills');
 for(const [key,name,img,action] of [['X','Schwerer Hieb',saber,()=>bladeInput('X')],['V','Parade',exoBody,parry]]){
 const b=document.createElement('button');b.className='skill technique';b.setAttribute('aria-label',name+' ('+key+')');
 b.title=name+' ('+key+')';b.innerHTML='<canvas width="42" height="42"></canvas><div class="shade"></div><div class="timer"></div><kbd>'+key+'</kbd>';
 const c=b.querySelector('canvas').getContext('2d');c.translate(21,21);
 if(key==='X'){
 for(const d of [1,-1]){c.save();c.rotate(.74*d);c.filter='sepia(1) saturate(6)';c.drawImage(saber,-7,-19);c.restore()}
 }else{c.drawImage(exoBody,-18,-11);c.strokeStyle='#7bfaff';c.lineWidth=2;c.beginPath();c.arc(0,0,19,0,TAU);c.stroke()}
 b.onpointerdown=e=>{e.preventDefault();action()};b.onclick=e=>{if(!e.detail)action()};
 root.insertBefore(b,buttons[1]);newBtns.push(b)
 }
 $('#hud').insertAdjacentHTML('beforeend','<div id="chain" hidden></div>')
}
function movesHud(p){
 const line=$('#chain');line.hidden=!!menu||!(p.attack>0||p.streakT>0||p.counter>0||p.guard>0);
 if(!line.hidden){
 line.textContent=p.counter>0?'Perfekte Parade · Jetzt angreifen':p.guard>0?'Parade':(p.streakT>0?p.streak+'×  ·  ':'')+arts[p.art][0];
 line.style.color=p.counter>0?'#ffe075':arts[p.art][4]
 }
 const t=p.guardCd;
 newBtns[1].querySelector('.shade').style.height=t/2.2*94+'%';newBtns[1].querySelector('.timer').textContent=t>.05?t.toFixed(1):'';
 newBtns[0].classList.toggle('primed',p.chain.length>0||p.counter>0)
}
function dojo(add,btn){
 add('<p>Halte die Leertaste für die Dreierfolge. Für andere Abschlüsse tippst du die Tasten nacheinander. Für einen leichten Hieb drückst du L oder die Leertaste.</p>');
 for(const [name,keys] of [['Leichter Hieb','L oder Leertaste'],['Sternspalter','X'],['Klingenwirbel','L · L · L'],['Kreuzschnitt','L · X'],['Himmelssturz','L · L · X'],['Blitzstich','E · L'],['Kometenstoß','E · X'],['Parade und Konter','V · Treffer abfangen · L']])
 add('<div class="row"><span>'+name+'</span><kbd>'+keys+'</kbd></div>');
 add('<p>Drücke V kurz vor dem Treffer. Nach der Parade hast du eine Sekunde für den Konter. Auf dem Handy nutzt du Schwert, gekreuzte Klingen, Blitz und Schild.</p>');btn('Zurück',()=>dialog('pause'));btn('Weiterspielen',closeMenu)
}

const duration=[.39,1.35,1.3,1];
function cast(i,at){
 let p=player;if(menu||p.hp<=0)return;if(i===0){bladeInput('L',false);return}if(p.cd[i]>0)return;
 let e=target||nearest(),a=e?angle(p,e):p.face===1?0:Math.PI;
 if(i===1){
 if(p.mp<25){toast('Zu wenig Mana');return}
 if(!at)at=e||aim;
 if(at)a=angle(p,at);
 p.spellT=.34;p.mp-=25;p.face=cos(a)>0?1:-1;
 shots.push({x:p.x,y:p.y,a,speed:680,left:at?clamp(distance(p,at),40,845):750,fire:true})
 }else if(i===2){
 p.dir=input()??(destination?angle(p,destination):aim?angle(p,aim):p.face===1?0:Math.PI);
 if(outside){route=[];waypoint=null;destination=target=null}
 if(Math.abs(cos(p.dir))>.05)p.face=Math.sign(cos(p.dir));
 p.attack=0;p.dash=.18;p.inv=.36;p.chain='E';p.chainT=.57;p.cd[0]=0;ring(p.x,p.y,75,'#7cebff')
 }else{
 if(!p.pots){toast('Keine Heiltränke mehr');return}
 if(p.hp===p.max){toast('Leben ist bereits voll');return}
 let amount=Math.min(55,p.max-p.hp);p.healT=.32;p.hp+=amount;p.pots--;burst(p.x,p.y-34,'#7cffa9',28);float(p.x,p.y-95,'+'+amount,'#7cffbc')
 }
 p.cd[i]=duration[i]
}
function foeShot(e,a){shots.push({x:e.x,y:e.y,a,speed:wave===4?300:245,left:1050,fire:false})}
function enemyTick(e,dt){
 let p=player,d=distance(e,p),a=angle(e,p),def=defs[e.type];
 if(outside&&d>510){e.walking=false;e.wind=0;e.stun=0;e.hit=0;return}
 e.hit-=dt;e.cd-=dt;e.stun-=dt;e.spell-=dt;e.walking=false;
 if(e.wind>0){
 e.wind-=dt;
 if(e.wind<=0){
 if(e.nova){for(let i=0,n=chapter===3?20:chapter===2?16:12;i<n;i++)foeShot(e,a+i*TAU/n);ring(e.x,e.y,210,'#c572ff');e.spell=chapter===3?2.1:chapter===2?2.45:3.8}
 else if(e.type===1){foeShot(e,e.aim);if(chapter>=2){foeShot(e,e.aim-.29);foeShot(e,e.aim+.29)}}
 else{ring(e.x,e.y,def.range+22,'#ff684f',.2);if(d<def.range+22)take(def.hit)}
 e.cd=e.type===1?1.95:.94;e.nova=false
 }
 }else if(e.stun<=0){
 e.face=p.x>e.x?1:-1;
 if(e.type===2&&e.spell<=0){e.nova=true;e.wind=.95}
 else if(d<def.range&&e.cd<=0){e.wind=e.type===1?.7:.47;e.aim=a}
 else if(d>def.range*.84){move(e,a,dt*def.speed);e.walking=true;e.phase+=dt*10}
 }
 for(let m of enemies)if(m!==e&&m.hp>0){
 let r=distance(m,e),gap=(def.size+defs[m.type].size)*13;
 if(r<gap)move(e,angle(m,e),Math.min(1,dt*6)*(gap-r))
 }
 if(d<49)move(e,a,-dt*120);
 limit(e)
}
function update(dt){
 clock+=dt;notice-=dt;shake=Math.max(0,shake-32*dt);
 let p=player;
 for(let f of fx){f.t-=dt;if(f.kind==='spark'){f.x+=f.vx*dt;f.y+=f.vy*dt;f.vy+=346*dt}}
 fx=fx.filter(f=>f.t>0);
 if(!active){if(outside&&p.superT<=0)charge(dt*2.7);return}
 p.superT=Math.max(0,p.superT-dt);charge(dt*2.7);
 p.cd=p.cd.map(v=>Math.max(0,v-dt));p.hit-=dt;p.inv-=dt;p.dash-=dt;
 tickBlade(p,dt);
 tickArts(p,dt);p.mp=Math.min(80,p.mp+dt*p.regen);
 let a=input();p.walking=false;
 if(a!==null){target=destination=waypoint=null;route=[]}
 if(target&&target.hp<=0)target=null;
 if(target)destination=target;
 let melee=target&&distance(p,target)<113;
 if(destination&&!melee){
 if(distance(p,destination)<3)destination=null;
 else a=angle(p,destination)
 }
 if(p.dash>0){
 move(p,p.dir,dt*1060);burst(p.x,p.y-22,'#83ecff',3)
 }else if(a!==null&&!(p.attack>0&&cos(a-p.swing)>.65&&1-p.attack/p.attackTime<steps[p.art][1]+.19)){
 move(p,a,Math.min(dt*(outside?335:262)*speed()*(p.superT>0?1.32:1),destination?distance(p,destination):Infinity));p.walking=true;p.strideDir=sin(a);p.phase+=dt*16*Math.sqrt(speed())*(p.superT>0?1.18:1);
 if(Math.abs(cos(a))>.05)p.face=cos(a)>0?1:-1
 }
 limit(p);
 if(melee||keys.has('Space')||attackId!==null)cast(0);
 for(let e of enemies)if(e.hp>0&&!menu)enemyTick(e,dt);
 if(menu)return;
 for(let b of shots){
 move(b,b.a,b.speed*dt);b.left-=b.speed*dt;
 if(b.fire){
 if(b.left<=0||enemies.some(e=>e.hp>0&&distance(e,b)<38)){
 b.left=0;ring(b.x,b.y,167,'#ffaf33');burst(b.x,b.y-26,'#ff923f',38);shake=4;
 for(let e of enemies)if(distance(e,b)<168)hurt(e,firePower(),angle(b,e),36)
 }
 }else if(distance(b,p)<34){take(13);b.left=0}
 }
 shots=shots.filter(b=>b.left>0);
 enemies=enemies.filter(e=>e.hp>0);
 for(let o of items){
 o.age+=dt;
 if(o.age>.32&&(distance(o,p)<224||!enemies.length||o.age>3))move(o,angle(o,p),dt*820);
 if(distance(o,p)<28){p.gold+=o.gold;float(p.x,p.y-67,'+'+o.gold+' Gold','#ffda62');if(o.potion){p.pots++;toast('+1 Heiltrank')}o.used=true}
 }
 items=items.filter(o=>!o.used);
 if(menu)return;
 if(outside){worldUpdate(dt);camera();return}
 fields(dt);if(menu)return;
 if((saveTime+=dt)>4){saveTime=0;save()}
 if(wave===4&&enemies.some(e=>e.type===2&&e.hp<e.max/2&&!e.summoned)){
 enemies.find(e=>e.type===2).summoned=true;
 packs.push([0,0,0,0]);packWait=.01
 }
 if(packs.length&&(enemies.length<=1||packWait>0)){
 if(!packWait)packWait=1.2;
 packWait-=dt;
 if(packWait<=0){
 packWait=0;
 const spots=[[1230,374],[252,391],[1120,778],[362,752],[768,282],[1410,514],[166,547],[770,830]];
 spots.sort((a,b)=>distance(player,{x:b[0],y:b[1]})-distance(player,{x:a[0],y:a[1]}));
 packs.shift().forEach((type,i)=>{let [x,y]=spots[i];let pos={x,y};limit(pos);spawn(type,pos.x,pos.y);ring(x,y,81,'#d383ff',.6);burst(x,y-34,'#ca56ff',23)});
 toast(wave===4?(chapter===3?'Aureon ruft seine Flügelwache!':chapter===2?'Vektor-Null ruft seine Drohnen!':'Der König ruft seine Wache!'):'Verstärkung aus dem Portal!')
 }
 }else if(!enemies.length&&!menu){shots=[];transition+=dt;if(transition>1.2&&!items.length)dialog(wave===4?'win':'upgrade')}
 camera()
}
function hud(){
 worldHud();movesHud(player);
 const p=player;
 $('#hp').style.width=100*p.hp/p.max+'%';$('#mp').style.width=100*p.mp/80+'%';
 $('#health').textContent=p.hp+' / '+p.max;$('#mana').textContent=Math.floor(p.mp)+' / 80';
 $('#coins').textContent=p.gold;$('#count').textContent=p.pots;$('#toast').hidden=notice<=0;
 buttons.forEach((b,i)=>{
 let t=p.cd[i];b.querySelector('.shade').style.height=((i===1&&p.mp<25||i===3&&!p.pots)?.94:t/duration[i]*.94)*100+'%';
 b.querySelector('.timer').textContent=t>.05&&i?t.toFixed(1):''
 })
}
function ellipse(x,y,w,h,fill,line,lw=2){
 ctx.beginPath();ctx.ellipse(x,y,w,h,0,0,TAU);if(fill){ctx.fillStyle=fill;ctx.fill()}if(line){ctx.lineWidth=lw;ctx.strokeStyle=line;ctx.stroke()}
}
function glow(x,y,r,col){
 let g=ctx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col);g.addColorStop(1,col.slice(0,7)+'00');ctx.fillStyle=g;ctx.fillRect(x-r,y-r,r*2,r*2)
}
function label(t,x,y,size,color){
 ctx.font='bold '+size+'px Georgia';ctx.textAlign='center';ctx.lineWidth=4;ctx.strokeStyle='#120e14';ctx.strokeText(t,x,y);ctx.fillStyle=color;ctx.fillText(t,x,y)
}
function legs(hero,phase){
 for(let side of [-1,1]){
 let x=side*5+Math.round(phase*side*3),y=-8-Math.max(0,Math.round(phase*side*3));
 box(ctx,x-3,y,6,8,'k');box(ctx,x-2,y,4,6,hero?'d':'j');box(ctx,x-1,y,2,5,hero?'a':'x');
 box(ctx,x-3,y+5,8,4,'k');box(ctx,x-2,y+5,6,2,'e');box(ctx,x-2,y+5,3,1,'x');
 if(hero){box(ctx,x-3,y,6,2,'o');box(ctx,x-2,y,3,1,'y')}
 }
}
function drawActor(e){
 let hero=e===player,boss=e.type===2,mag=e.type===1||boss,k=hero?(outside?3.04:2.69):defs[e.type].size*(outside?1.11:1);
 const step=e.walking?sin(e.phase):0, bob=Math.round((e.walking?Math.abs(step)*1.8:sin(clock*3+(e.phase||0))*.65)+(e.wind>0?-1:0));
 ctx.save();ctx.translate(Math.round(e.x),Math.round(e.y));
 ellipse(0,0,k*16,k*6,'#08132055');ellipse(0,0,k*11,k*4,'#080d19a8');
 if(hero){
 ellipse(0,0,53,53*iso,'#00eaff18','#5ffaffdd',2);ellipse(0,0,48,48*iso,null,'#90faff90',1);
 if(e.superT>0){glow(0,-53,120,'#ffb416a0');ellipse(0,0,65,35,null,'#ffec82',4);
 for(let i=0;i<14;i++){let z=(clock+i*.21)%1;box(ctx,sin(i*12+clock)*51,-z*148,4,8,'y')}}
 if(e.inv>0)glow(0,-39,76,'#68e1fc88');
 glow(0,-64,93,'#28dcff59');
 paintLyra(ctx,e,lyraPose(e),clock,outside?.54:.49);
 ctx.restore();return
 }else{
 if(target===e)ellipse(0,0,36,21,null,'#ffd56d');
 if(e.wind>0){
 if(e.type!==1){
 let r=e.nova?190:defs[e.type].range+22;
 ellipse(0,0,r,r*iso,'#ee1c2b36',e.nova?'#cd75ff':'#ff6557',2);
 ellipse(0,0,r*(1-e.wind/(e.nova?.95:.47)),r*iso*(1-e.wind/(e.nova?.95:.47)),e.nova?'#ad33ef60':'#f22e2955')
 }else{ctx.save();ctx.setLineDash([6,8]);ctx.strokeStyle='#f9adf8';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(0,-26);ctx.lineTo(cos(e.aim)*500,sin(e.aim)*iso*500-26);ctx.stroke();ctx.restore()}
 }
 }
 ctx.save();ctx.scale(e.face*k,k);
 if(e.hit>0)ctx.filter='brightness(210%) saturate(40%)';
 if(chapter===1)legs(false,step);ctx.translate(0,-bob);
 if(chapter===3){celestial(e,boss,mag)}else if(chapter===2){bot(e,boss,mag)}else{
 if(mag){
 for(let j=0;j<20;j++){
 let n=Math.round(5+j*.35);
 box(ctx,-n,j-21,n*2,1,'k');box(ctx,-n+1,j-21,n*2-2,1,'n');box(ctx,-n+2,j-21,2,1,'u');box(ctx,n-3,j-21,1,1,'h');box(ctx,-1,j-21,2,1,boss?'g':'u')
 }}
 ctx.drawImage(bones,-11,-20);
 if(mag){box(ctx,-10,-31,20,13,'k');box(ctx,-8,-34,16,19,'n');box(ctx,-6,-35,12,2,'u');box(ctx,-9,-31,3,12,'h')}
 ctx.drawImage(skull,-8,-33);
 if(boss)ctx.drawImage(crown,-11,-41)
 }
 ctx.save();ctx.translate(10,-10);
 if(mag){
 ctx.rotate(.18);if(chapter>=2){ctx.filter='hue-rotate(110deg)';ctx.drawImage(saber,-6,-27);ctx.filter='none'}else ctx.drawImage(wand,-6,-25);
 glow(0,-22,e.wind>0?14:7,'#c744ffb0');box(ctx,-1,-23,2,2,'w')
 }else{ctx.rotate(e.wind>0?-.42:.48+step*.12);
 if(chapter>=2){ctx.filter='hue-rotate(165deg)';ctx.drawImage(saber,-5,-19,10,26)}else ctx.drawImage(axe,-6,-17)}
 box(ctx,-2,-1,5,4,'k');box(ctx,-1,-1,3,3,'e');box(ctx,-1,-1,2,1,'x');ctx.restore();ctx.restore();
 let w=boss?146:54,h=boss?9:6,y=-(boss?45:mag?39:37)*k;
 box(ctx,-w/2-2,y-2,w+4,h+4,'#1b1116');box(ctx,-w/2,y,w,h,'#4e1b25');
 box(ctx,-w/2,y,w*e.hp/e.max,h,boss?'#b758f1':'#df3738');box(ctx,-w/2,y,w*e.hp/e.max,1.5,boss?'#ebb1ff':'#ff8372');
 if(boss&&e.y+y-CY>105/S)label(chapter===3?'Aureon':chapter===2?'Vektor-Null':'Runenkönig',0,y-10,20,'#ffeaa1')
 ctx.restore()
}
const motes=Array.from({length:105},()=>[rand(40,1500),rand(35,990),rand(0,6),rand(1,3)]);
function scenery(){
 let t=clock;
 for(let [x,y] of [[80,550],[165,254],[320,191],[1464,454],[1295,763]]){
 glow(x,y,78+sin(t*12+x)*9,'#ff981855');
 for(let i=0;i<9;i++){
 let h=(i*17+t*(20+i*3))%76;
 box(ctx,x+cos(t*3+i*8)*11,y-h,2,3,'#ffdf67')
 }}
 glow(1317,164,119+sin(t*2)*10,'#01fff44a');
 for(let j=0;j<26;j++){let a=t*1.3+j*2.4,r=65*(1-(j*.161+t*.3)%1);box(ctx,1317+cos(a)*r,164+sin(a)*r,3,3,'#dafff9bd')}
 for(let [x,y,p,r] of motes){
 let z=sin(t*1.4+p*4);if(z<0)continue;
 let a=x+cos(t*.6+p)*21,b=y+sin(t*.72+p)*16;
 ctx.globalAlpha=z*.9;glow(a,b,10,'#ffe6658c');box(ctx,a,b,r,r,'#fff597')
 }
 ctx.globalAlpha=1
}
function indicators(){
 for(let m of enemies){
 let x=m.x-CX,y=m.y-CY-30,w=W/S,h=H/S;
 if(x>12&&x<w-12&&y>16&&y<h-15)continue;
 let a=Math.atan2(y-h/2,x-w/2),r=Math.min((w/2-24)/Math.abs(cos(a)),(h/2-56)/Math.abs(sin(a)));
 ctx.save();ctx.translate(CX+w/2+r*cos(a),CY+h/2+r*sin(a));ctx.rotate(a);
 ctx.beginPath();ctx.moveTo(12,0);ctx.lineTo(-8,-10);ctx.lineTo(-4,0);ctx.lineTo(-8,10);ctx.closePath();
 ctx.lineWidth=3;ctx.strokeStyle='#270f13';ctx.stroke();ctx.fillStyle='#ff7651';ctx.fill();ctx.restore()
 }
}
function draw(){
 ctx.setTransform(px*S,0,0,px*S,(-CX+rand(-shake,shake))*px*S,(-CY+rand(-shake,shake))*px*S);
 if(outside)drawField();else{ctx.imageSmoothingEnabled=true;ctx.drawImage(chapter===3?throne:chapter===2?core:bg,0,0,1536,1024);ctx.imageSmoothingEnabled=false;
 if(chapter===3)paradise();else if(chapter===2)coreScene();else scenery()}
 if(destination&&!target)ellipse(destination.x,destination.y,19,10,null,'#fff3ab');
 for(let o of items){
 let y=o.y-12+sin(clock*6)*4;
 glow(o.x,y,33,'#ffcf29a8');ctx.save();ctx.translate(o.x,y);ctx.scale(1.6,1.6);
 if(o.potion)ctx.drawImage(potion,-9,-14);else coin(ctx,-7,-7);ctx.restore()
 }
 for(let e of [...enemies.filter(m=>m.hp>0&&seen(m,245)),player].sort((a,b)=>a.y-b.y))drawActor(e);
 slash();if(!outside)indicators();
 for(let b of shots){
 let y=b.y-26;
 ellipse(b.x,b.y,10,5,'#12141755');
 glow(b.x,y,45,b.fire?'#ff8a15ef':'#e148ffd0');
 for(let i=8;i>=0;i--){
 let x=b.x-i*5*cos(b.a),v=y-i*5*sin(b.a)*iso;
 ellipse(x,v,12-i,12-i,b.fire?i<2?'#ffdf45':'#ff592dc9':i<2?'#f899ff':'#ae39edb5')
 }
 ellipse(b.x,y,7,7,'#ffffcb')
 }
 for(let f of fx){
 let u=f.t/f.life;ctx.globalAlpha=Math.min(1,u*2);
 if(f.kind==='spark')box(ctx,f.x,f.y,f.size,f.size,f.color);
 else if(f.kind==='text')label(f.txt,f.x,f.y-(1-u)*44,22,f.color);
 else{let r=f.r*(1-u);ellipse(f.x,f.y,r,r*iso,f.color+'25',f.color,5*u)}
 }
 ctx.globalAlpha=1;
 if(player.hit>0){ctx.setTransform(1,0,0,1,0,0);ctx.fillStyle='#ff112217';ctx.fillRect(0,0,game.width,game.height)}
}
function clearInput(){route=[];waypoint=null;keys.clear();aim=target=destination=walkId=attackId=joy=null;$('#stick').hidden=true;$('#tip').hidden=true}
function closeMenu(){
 document.body.classList.remove('intro');
 menu='';panel.dataset.type='';$('#veil').hidden=true;clearInput()
}
function showStart(){
 menu='start';
 $('#veil').hidden=true;
 const home=$('#titleScreen'),resume=$('#resumeGame'),auto=read(0);
 const ready=checkFile(auto);
 let legacy=false;
 if(!auto)try{legacy=JSON.parse(localStorage.getItem('schattenhain.openworld.1'))?.slots?.length===3}catch{}
 resume.hidden=!ready&&!legacy;
 resume.querySelector('small').textContent=ready?'Level '+auto.chapter+' · '+['','Schattenhain','Neon Nexus','Himmelskrone'][auto.chapter]:'Früherer Spielstand';
 resume.onclick=()=>reset();
 resume.classList.toggle('primary',!resume.hidden);
 $('#newGame').classList.toggle('primary',resume.hidden);
 $('#newGame').onclick=()=>dialog('new');
 $('#loadGame').onclick=()=>dialog('load');
 home.inert=false;home.hidden=false
}
function backToMenu(){if(player)dialog('pause');else showStart()}
const panel=$('#panel');
function dialog(which){
 if(!player)$('#titleScreen').inert=true;
 clearInput();menu=which;panel.dataset.type=which;panel.scrollTop=0;$('#veil').hidden=false;
 const title={dojo:'Schwerttechniken',store:'Speichern',load:'Laden',replace:'Spielstand ersetzen',gear:'Ausrüstung',map:'Weltkarte',gate:chapter===3?'Tor der Morgenröte':chapter===2?'Sternentor':'Glutfeste',new:'Neues Spiel',win:chapter===3?'Himmelskrone erobert':chapter===2?'Nexus befreit':'Runenkönig besiegt',loss:'Gefallen',pause:'Spielmenü',help:'Spielhilfe',upgrade:'Stufenaufstieg'}[menu];
 panel.innerHTML='<h2>'+title+'</h2><div class="rule">◆</div>';
 function add(s){panel.insertAdjacentHTML('beforeend',s)}
 function btn(s,fn){let b=document.createElement('button');b.innerHTML=s;b.onclick=fn;panel.append(b);return b}
 if(which==='dojo'){dojo(add,btn);return}
 if(['pause','store','load','new','replace'].includes(which)){manage(which,add,btn);return}
 if(['gear','map','loss','win','gate'].includes(which)){extraMenu(which,add,btn);return}
 if(which==='upgrade'){
 add('<p>Welle '+wave+' überstanden. Wähle eine Rune für Stufe '+(wave+1)+'.</p>');
 const opts=[['Klingenmeisterin','+12 Schaden pro Schwerthieb',0,()=>player.damage+=12],['Flammenherz','+32 Feuerschaden und +3 Mana pro Sekunde',1,()=>{player.magic+=32;player.regen+=3}],['Lebenskraft','+40 maximales Leben und volle Heilung',3,()=>{player.max+=40;player.hp=player.max}]];
 for(let [name,desc,i,apply] of opts){
 let b=btn('<span>'+name+'<small>'+desc+'</small></span>',()=>{apply();player.hp=Math.min(player.max,player.hp+30);player.mp=80;player.inv=1;player.cd.fill(0);wave++;storedWave=wave;closeMenu();openArena();save()});
 b.className='option';b.prepend(icon(i))
 }
 add('<div style="margin-top:14px;color:#e5cc98">Nach jeder Welle erhältst du bis zu 30 Leben und volles Mana.</div>')
 const buy=btn('',()=>{if(player.gold>=40){player.gold-=40;player.pots++;hud();refresh()}});
 const refresh=()=>{buy.textContent='Heiltrank kaufen · 40 Gold ('+player.gold+' übrig)';buy.disabled=player.gold<40;buy.style.opacity=buy.disabled?.6:1};refresh();
 }else if(which==='help'){
 add(chapter===3?'<p>Sammle drei Lichtsplitter. Durch das Tor im Norden erreichst du Aureon. Weiche seinen Lichtstrahlen aus.</p>':chapter===2?'<p>Aktiviere drei Energieknoten und öffne das Sternentor im Norden. Weiche in der Arena den pinken Kreisen aus.</p>':'<p>Finde die drei türkisen Siegel und betrete die Festung im Nordosten. Truhen öffnen sich in deiner Nähe. Die Weltkarte führt dich zum gewählten Ziel.</p>');
 for(let [a,b] of [['Schwerttechniken','K'],['Weltkarte · Ausrüstung','M · I'],['Supermodus','F'],['Laufen','WASD · Pfeiltasten'],['Laufen oder Gegner angreifen','Linksklick'],['Schwerthieb halten','Leertaste'],['Feuerball','Q · Rechtsklick'],['Ausweichen','E · Umschalt'],['Heiltrank','R'],['Kartenzoom','Mausrad · + / −'],['Menü · Speichern · Laden','Esc']])add('<div class="row"><span>'+a+'</span><kbd>'+b+'</kbd></div>');
 add('<p>Der Blitz lädt sich mit der Zeit und bei Treffern auf. Der Supermodus verdoppelt 10 Sekunden lang deinen Schaden und halbiert erlittenen Schaden. Am Touchscreen ziehst du zum Laufen und tippst zum Angreifen auf einen Gegner oder ein Symbol. Q zielt automatisch. Beute sammelst du von selbst auf.</p>');
 btn('Zurück zum Spiel',closeMenu)
 }
}
$('#pause').onclick=()=>dialog('pause');$('#help').onclick=()=>dialog('help');
window.addEventListener('keydown',e=>{
 const k=e.code;
 if(!player){
 if(k==='Escape'&&(menu==='new'||menu==='load'))showStart();
 return
 }
 if(['Space','ArrowLeft','ArrowUp','ArrowDown','ArrowRight'].includes(k))e.preventDefault();
 if(e.repeat)return;
 if(k==='KeyK'){if(menu==='dojo')closeMenu();else if(!menu)dialog('dojo');return}
 if(!menu&&k==='KeyL'){bladeInput('L');return}
 if(!menu&&k==='KeyX'){bladeInput('X');return}
 if(!menu&&k==='KeyV'){parry();return}
 if((k==='Escape'||k==='KeyP')&&['store','load','replace','new'].includes(menu)){dialog('pause');return}
 if(!menu&&['Equal','NumpadAdd','BracketRight','Minus','NumpadSubtract','Slash'].includes(k)){zoomBy(['Minus','NumpadSubtract','Slash'].includes(k)?-.1:.1);return}
 if(k==='KeyI'||k==='KeyM'){
 let tab=k==='KeyI'?'gear':'map';if(menu===tab)closeMenu();else if((!menu||menu==='gear'||menu==='map')&&(outside||tab!=='map'))dialog(tab);return
 }
 if(k==='KeyF'&&!menu){awaken();return}
 if(['Escape','KeyP','KeyH'].includes(k)){
 if(['dojo','help','pause','gear','map','gate','new'].includes(menu))closeMenu();else if(!menu)dialog(k==='KeyH'?'help':'pause');return
 }
 if(menu)return;
 if(!['KeyW','KeyS','KeyA','KeyD','ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Space','KeyQ','KeyR','KeyE','ShiftLeft','ShiftRight'].includes(k))return;
 active=true;keys.add(k);
 let i={Space:0,KeyQ:1,KeyE:2,ShiftLeft:2,ShiftRight:2,KeyR:3}[k];if(i===0)bladeInput('L');else if(i!==undefined)cast(i)
});
window.addEventListener('keyup',e=>keys.delete(e.code));
game.oncontextmenu=e=>e.preventDefault();
game.onpointerdown=e=>{
 if(menu)return;
 active=true;aim=world(e);
 if(e.button===2){cast(1,aim);return}
 let hit=enemies.filter(m=>Math.abs(aim.x-m.x)<defs[m.type].size*18&&aim.y<m.y+16&&aim.y>m.y-defs[m.type].size*43).sort((a,b)=>b.y-a.y)[0];
 if(hit){waypoint=null;route=[];target=hit;destination=target;return}
 target=null;travel(aim);game.setPointerCapture(e.pointerId);walkId=e.pointerId;
 if(e.pointerType==='touch')joy={id:e.pointerId,x:e.clientX,y:e.clientY,dx:0,dy:0}
};
game.onpointermove=e=>{
 if(menu)return;
 aim=world(e);
 if(walkId!==e.pointerId)return;
 if(joy){
 let dx=e.clientX-joy.x,dy=e.clientY-joy.y,r=hypot(dx,dy);
 if(r>9||joy.used){
 joy.used=true;waypoint=destination=null;route=[];joy.dx=dx/Math.max(r,1);joy.dy=dy/Math.max(r,1);
 let s=$('#stick');s.hidden=false;s.style.left=joy.x-52+'px';s.style.top=joy.y-52+'px';
 s.firstChild.style.transform='translate('+joy.dx*34+'px,'+joy.dy*34+'px)'
 }
 }else{waypoint=null;route=[];destination=aim}
};
function release(e){
 if(e.pointerId===attackId)attackId=null;
 if(e.pointerId===walkId){walkId=null;joy=null;$('#stick').hidden=true}
}
window.addEventListener('pointerup',release);window.addEventListener('pointercancel',release);
window.addEventListener('blur',()=>{if(!menu&&active)dialog('pause');else clearInput()});
window.addEventListener('resize',()=>{if(player){resize();draw()}});
let last=0;
function frame(now){
 let dt=Math.min(.09,(now-last)/1000);last=now;
 if(menu==='gear'||menu==='pause')drawModel(now);
 if(!menu){
 while(dt>.016){update(.016);dt-=.016;if(menu)break}
 if(!menu)update(dt);draw();hud()
 }
 requestAnimationFrame(frame)
}
let field=new Image();const K=4.2,tiles=[],cols=384,rows=256,nav=new Uint8Array(cols*rows),step=K*4;
let saved=false,outside=true,route=[],waypoint=null,gearTab=0,found=[],flags=[],cleared=[],won=false,gateLock=false,saveTime=0,reroll=0,storedWave=1,worldKills=0;

let zones=['Frosttal','Mondwald','Glutfeste','Spiegelsee','Schattenhain','Goldforst','Bernsteinküste','Lindenruh','Nebelmoor'];
const spot=(x,y)=>({x:x*K,y:y*K});
function zone(){if(chapter===3)return outside?skyZone():'Sonnenthron';let x=player.x/K,y=player.y/K;if(chapter===2)return outside?zones[(y<320?0:y<634?3:6)+(x<514?0:x<1023?1:2)]:'Reaktorkern';return outside?zones[(y<264?0:y<631?3:6)+(x<507?0:x<1040?1:2)]:'Runenarena'}
let gate=spot(1342,157),well=spot(809,830);
let sigils=[spot(318,183),spot(830,153),spot(1317,795)];
let chests=[[689,478,3],[841,406,6],[373,473,1],[263,769,4],[777,802,7],[1395,468,2],[365,157,8],[795,181,5],[1253,840,9],[1190,198,10]].map(([x,y,item])=>({...spot(x,y),item}));
let mobs=[[702,414,0],[863,474,0],[595,441,0],[469,486,1],[351,509,0],[374,543,0],[297,727,0],[265,805,1],[398,778,0],[474,181,0],[293,187,1],[358,202,0],[325,153,0],[734,323,0],[806,160,1],[851,174,0],[874,143,0],[999,464,1],[1126,427,0],[1339,494,0],[1393,442,1],[1312,429,0],[1160,598,1],[1285,768,1],[1314,831,0],[1360,779,0],[1261,815,0],[1074,795,0],[1240,248,0],[1265,196,1],[1310,164,0],[1157,200,0],[1199,163,1]];
const heaven=new Image(),throne=new Image();
const skyPoints=[[768,420],[249,253],[1288,254],[247,626],[1291,625],[767,791],[768,155]];
const skyWorld={
 field:heaven,
 zones:['Himmelskrone','Goldene Hallen','Blütenhain','Wolkengarten','Saphirklippen','Sonnenhafen','Tor der Morgenröte'],
 gate:spot(767,132),well:spot(766,835),
 sigils:[spot(202,249),spot(1322,263),spot(1303,635)],
 chests:[[873,468,20],[308,224,21],[1281,208,22],[227,623,23],[1192,606,24],[620,789,25]],
 mobs:[[658,407,0],[876,392,0],[582,448,1],[359,271,0],[241,238,0],[184,270,1],[265,289,0],[125,250,1],[1126,252,0],[1226,242,1],[1394,254,1],[1281,276,0],[352,622,0],[262,669,1],[151,614,0],[194,574,1],[1158,626,1],[1231,659,0],[1353,616,1],[1394,646,0],[628,831,0],[689,774,1],[814,756,0],[926,791,1],[588,418,0],[938,448,1],[706,174,0],[624,157,1],[886,156,0],[782,184,1],[831,141,0]],
};
skyWorld.chests=skyWorld.chests.map(([x,y,item])=>({...spot(x,y),item}));
function skyNav(c){
 c.clearRect(0,0,1536,1024);c.fillStyle=c.strokeStyle='#fff';
 const radii=[[244,118],[167,63],[163,61],[166,78],[170,78],[226,98],[170,46]];
 skyPoints.forEach(([x,y],i)=>{c.beginPath();c.ellipse(x,y,...radii[i],0,0,TAU);c.fill()});
 c.lineWidth=28;c.lineJoin=c.lineCap='round';
 for(const path of [[768,140,768,808],[240,232,572,370,770,420,968,372,1286,227],[239,644,555,495,770,420,982,497,1300,628],[288,237,434,177,518,159,677,159],[852,158,1033,172,1118,191,1269,259],[234,291,151,391,125,454,142,505,224,622],[1270,291,1371,395,1396,454,1387,516,1322,611],[242,649,329,741,392,778,480,807,745,815,1000,807,1133,777,1215,715,1297,630]]){
 c.beginPath();for(let i=0;i<path.length;i+=2)c.lineTo(path[i],path[i+1]);c.stroke()
 }
}
function skyZone(){
 let near=0,d=Infinity;
 skyPoints.forEach(([x,y],i)=>{const r=distance(player,spot(x,y));if(r<d){d=r;near=i}});
 return zones[near]
}
function skyWave(){
 transition=packWait=0;shots=[];hazards=[];laser=2.3;
 const parties=[
 [[301,460,0],[1214,595,0],[1089,381,1],[450,659,1]],
 [[621,359,1],[348,577,0],[1134,563,0],[741,719,0],[1002,397,1]],
 [[442,436,1],[630,684,0],[1163,412,0],[1199,600,1],[892,345,0]],
 [[935,429,2],[374,511,1],[1183,638,1]]
 ];
 packs=[[[1,0,0]],[[1,0,0,1]],[[0,0,1],[1,1,0,0]],[]][wave-1];
 for(let [x,y,t] of parties[wave-1]){
 if(distance(player,{x,y})<185){x=1536-x;y=1080-y}
 spawn(t,x,y)
 }
 $('#wave').textContent=wave===4?'Aureon · Sonnenrichter':'Welle '+wave+' / 4'
}
function judgment(dt){
 laser-=dt;
 if(laser<=0&&enemies.length){
 const enraged=enemies.some(e=>e.type===2&&e.hp<e.max*.5);
 laser=enraged?1.95:wave===4?2.45:3.1;
 const a=clock*1.27;
 for(let j=-2;j<=2;j++){
 let ray={x:player.x,y:player.y,t:1.04+Math.abs(j)*.11};
 move(ray,a,j*171);hazards.push(ray)
 }
 if(enraged)for(let j of [-2,-1,1,2]){
 let ray={x:player.x,y:player.y,t:1.38};move(ray,a+Math.PI/2,j*171);hazards.push(ray)
 }
 }
 for(const ray of hazards){
 ray.t-=dt;
 if(ray.t<=0&&!ray.struck){
 ray.struck=true;burst(ray.x,ray.y,'#ffec72',18);ring(ray.x,ray.y,105,'#ff683d');
 if(distance(player,ray)<105)take(24)
 }
 }
 hazards=hazards.filter(r=>r.t>-.21)
}
function paradise(){
 glow(770,146,180,'#ffe7729a');
 for(const [x,y,t] of motes){
 let z=(clock*.25+t)%1;
 ctx.globalAlpha=Math.sin(z*Math.PI);box(ctx,x+cos(t+clock)*14,y-z*64,3,5,'w')
 }
 ctx.globalAlpha=1;
 for(const r of hazards){
 if(r.t>0){
 ellipse(r.x,r.y,105,61,'#aa125960','#bc124a',4);
 ellipse(r.x,r.y,105*Math.min(1,r.t),61*Math.min(1,r.t),null,'#fff89d',5)
 }else{
 ctx.save();ctx.globalAlpha=Math.max(0,1+r.t/.21);
 glow(r.x,r.y,135,'#fff187ee');box(ctx,r.x-26,r.y-1024,52,1024,'#ffae00a8');box(ctx,r.x-10,r.y-1024,20,1024,'w');ctx.restore()
 }
 }
}
function wings(c,x,y,span,color){
 c.save();c.translate(x,y);
 for(let d of [-1,1]){
 c.save();c.scale(d,1);
 for(let j=6;j>=0;j--){
 let w=span-j*2.35,h=-span*.81+j*5.7;
 c.beginPath();c.moveTo(0,1);c.quadraticCurveTo(w*.57,-2+j*1.35,w,h);
 c.quadraticCurveTo(w*.73,h+11,3,8);c.closePath();
 c.lineWidth=1.1;c.strokeStyle='#502c81';c.stroke();c.fillStyle=j%2?color:'#fff8eb';c.fill();
 c.strokeStyle='#ffc15f';c.lineWidth=.6;c.stroke()
 }
 c.restore()
 }
 c.restore()
}
function celestial(e,boss,mag){
 const tint=mag?'#ff8fd8':'#69efff';
 wings(ctx,0,-18,(boss?34:24)+2*sin(clock*4),tint);
 ellipse(0,-37,11,3,null,'#633586',2.4);ellipse(0,-37,11,3,null,'#ffea76',1.25);
 ctx.save();ctx.filter=mag?'sepia(.7) saturate(3) hue-rotate(275deg)':'sepia(.85) saturate(2)';
 boots(ctx,e.walking?sin(e.phase):0);ctx.drawImage(exoBody,-14,-21,31,18);ctx.drawImage(exoHead,-10,-34,22,18);
 ctx.restore();box(ctx,-3,-26,10,2,tint);if(boss)ctx.drawImage(crown,-11,-42)
}

let chapter=1,progress={},loading=false,zoom=1,laser=0,hazards=[];
const baseWorld={zones,gate,well,sigils,chests,mobs,field};
const future=new Image(),core=new Image();
const nexus={
 zones:['Ionenspitzen','Sternentor','Plasmaturm','Nachttempel','Neon Nexus','Sakuragarten','Hafen 09','Datenarchiv','Kristallkai'],
 gate:spot(767,133),well:spot(770,840),
 sigils:[spot(216,166),spot(1348,180),spot(1265,844)],
 chests:[[672,525,13],[351,218,14],[1363,515,15],[235,794,16],[1197,772,17],[904,208,18]].map(([x,y,item])=>({...spot(x,y),item})),
 mobs:[[653,440,0],[867,516,0],[328,465,1],[190,506,0],[238,391,0],[130,174,1],[325,142,0],[204,232,0],[292,203,1],[716,161,0],[822,195,1],[904,174,0],[627,196,0],[1194,172,1],[1305,214,0],[1380,161,1],[1258,153,0],[1266,445,0],[1387,482,1],[1193,495,0],[1264,526,0],[295,764,1],[361,819,0],[229,845,0],[157,789,1],[602,795,0],[902,779,0],[759,734,1],[1203,795,0],[1274,857,1],[1381,781,0],[1325,821,0],[1188,839,1]],field:future
};
function neonNav(c,poly){
 c.clearRect(0,0,1536,1024);c.fillStyle='#fff';
 for(let x of [259,768,1272])c.fillRect(x-14,171,29,644);
 for(let y of [180,475,795])c.fillRect(252,y-11,1030,24);
 for(let x of [259,768,1272])for(let y of [180,475,795]){
 let top=y===180?114:y===475?383:704,bottom=y===180?255:y===475?571:888;
 if(x===768&&y===795)bottom=848;
 if(x===768&&y===180)top=122;
 let l=x-161,r=x+161;
 poly([x-62,top,x+56,top,r,y-34,r,y+36,x+54,bottom,x-54,bottom,l,y+32,l,y-25])
 }
}
function selectWorld(stage){
 chapter=stage;({zones,gate,well,sigils,chests,mobs,field}=stage===3?skyWorld:stage===2?nexus:baseWorld);
 tiles.length=0;terrain();lastMap=-2;hazards=[];laser=2.6
}
function remember(){
 progress[chapter]={flags,cleared,won,storedWave,x:outside?player.x:gate.x,y:outside?player.y:gate.y+K*54}
}
function switchWorld(stage,direct=false){
 remember();selectWorld(stage);
 const prev=progress[stage];
 flags=prev?.flags||[];cleared=prev?.cleared||[];storedWave=prev?.storedWave||1;won=prev?.won||false;
 if(direct){
 player.damage=51;player.pots=5;player.max=160;player.magic=95;player.gold=120;
 found=[0,12,11,3,6];player.slots=[11,3,6];progress[1]={flags:[0,1,2],cleared:[],storedWave:4,won:true,...spot(759,444)}
 }
 if(direct&&stage===3){
 player.damage=87;player.max=210;player.pots=7;player.magic=170;player.gold=200;
 found.push(19,17,15);player.slots=[19,17,15];
 progress[2]={flags:[0,1,2],cleared:[],storedWave:4,won:true,...spot(768,474)}
 }
 let start=prev||(stage===3?spot(768,428):spot(768,474));
 player.superT=0;player.cd.fill(0);player.charge=Math.max(50,player.charge);
 returnWorld(start.x,start.y);equip(player.slots[0]);toast('Level '+chapter+' · '+zone())
}
function openArena(){
 if(chapter===3){skyWave();return}
 if(chapter===1){startWave();return}
 transition=0;packWait=0;shots=[];hazards=[];laser=2.5;
 const formations=[[[288,400,0],[1141,497,0],[819,300,1],[520,657,0]],[[300,409,1],[1183,555,1],[873,356,0],[639,680,0],[966,656,0]],[[325,462,0],[1078,380,0],[1091,636,1],[420,667,1],[770,293,0]],[[840,354,2],[344,515,1],[1180,484,1]]];
 packs=[[[0,0,1]],[[0,1,1,0]],[[1,0,1,0],[0,0,1]],[]][wave-1];
 for(let [x,y,t] of formations[wave-1])spawn(t,x,y);
 $('#wave').textContent=wave===4?'Vektor-Null':'Welle '+wave+' / 4'
}
function fields(dt){
 if(outside||menu)return;if(chapter===3){judgment(dt);return}if(chapter!==2)return;
 laser-=dt;
 if(laser<=0&&enemies.length){
 laser=wave===4?2.45:3.3;
 hazards.push({x:player.x,y:player.y,t:1.15});
 if(wave===4)for(let i of [-1,1])hazards.push({x:player.x+182*i,y:player.y,t:1.15})
 }
 for(let h of hazards){
 h.t-=dt;
 if(h.t<=0){ring(h.x,h.y,134,'#ff278d');burst(h.x,h.y,'#ff33ce',20);if(distance(h,player)<126)take(25)}
 }
 hazards=hazards.filter(h=>h.t>0)
}
function coreScene(){
 glow(766,118,180+15*sin(clock*4),'#ff1cdf75');hologram(768,451,207,'#38dfff');
 for(let h of hazards){
 ellipse(h.x,h.y,126,126*iso,'#fb005341','#ff45a9',3);let r=126*h.t/1.15;
 ellipse(h.x,h.y,r,r*iso,null,'#ff9bdf',4)
 }
}
function zoomBy(n){
 if(!outside||menu||!player)return;
 zoom=clamp(zoom+n,.65,1.42);resize();toast('Zoom · '+Math.round(zoom*100)+' %')
}
game.addEventListener('wheel',e=>{e.preventDefault();zoomBy(e.deltaY<0?.1:-.1)},{passive:false});

function terrain(){
 const mask=document.createElement('canvas');mask.width=1536;mask.height=1024;
 const c=mask.getContext('2d',{willReadFrequently:true});
 const poly=(a)=>{c.beginPath();for(let i=0;i<a.length;i+=2)c.lineTo(a[i],a[i+1]);c.closePath();c.fill()};
 c.fillStyle='#fff';
 poly([174,146,295,119,389,129,527,65,620,130,770,105,899,97,935,159,1027,192,1090,212,1146,152,1323,147,1380,108,1408,128,1435,194,1336,223,1295,258,1232,297,1380,375,1480,428,1500,497,1360,570,1432,660,1490,837,1390,910,1150,932,1057,1010,751,1020,571,958,427,1009,291,885,174,810,90,754,108,692,210,617,35,553,237,514,312,460,316,300,322,263,259,214,178,213]);
 c.fillStyle='#000';
 const rocks=[[412,181,21,26],[267,232,44,31],[352,376,85,41],[431,364,42,30],[302,346,26,34],[542,255,109,66],[461,244,51,35],[544,354,33,19],[670,357,16,19],[608,411,12,12],[625,504,19,21],[897,390,19,21],[894,517,20,19],[846,521,22,12],[549,573,82,52],[310,591,26,16],[385,681,41,33],[440,721,59,46],[180,648,43,23],[246,671,24,16],[405,856,69,38],[481,917,39,19],[545,968,68,31],[665,980,94,53],[574,784,81,48],[676,714,67,48],[858,713,45,33],[821,803,27,17],[948,784,53,47],[679,878,53,38],[928,875,56,22],[918,622,80,40],[1021,578,69,57],[987,964,101,43],[1138,870,82,37],[1198,697,89,44],[1088,720,51,31],[1400,704,83,56],[1460,865,74,31],[1413,564,39,43],[1205,542,73,55],[1173,454,32,31],[1073,417,56,38],[1106,318,57,38],[1003,316,71,55],[872,286,54,30],[705,259,37,22],[650,146,68,35],[560,171,67,44],[970,167,47,26],[1261,366,62,38],[1457,403,48,29],[1340,237,45,19],[1134,245,65,28]];
 for(let [x,y,a,b] of rocks){c.beginPath();c.ellipse(x,y,a,b,0,0,TAU);c.fill()}
 
 c.strokeStyle='#fff';c.lineJoin='round';c.lineCap='round';c.lineWidth=21;
 for(let a of [[314,178,361,220,393,259,336,291,455,329,501,356,485,398,526,442,759,438,955,466,1057,479,1114,456,1174,430,1322,407,1387,475],[784,433,749,328,777,283,860,226,817,154],[397,258,375,233,449,197,440,169,496,144],[759,443,760,520,801,559,736,617,752,672,783,713,788,781,778,852,803,912,853,966],[519,443,454,481,486,539,461,558,366,595,347,643,309,674,304,739,390,778,491,826,546,855,691,790,797,776,889,827,1010,859,1083,827,1038,777,966,700,1095,635,1197,617,1121,548,1054,479],[1113,459,1153,387,1121,352,1180,301,1269,251,1231,220,1271,192,1347,156,1377,121],[1326,789,1278,825,1240,820,1222,777,1085,796],[285,426,236,429],[769,501,692,479],[500,387,568,421]]){
 c.beginPath();for(let i=0;i<a.length;i+=2)c.lineTo(a[i],a[i+1]);c.stroke()
 }
 if(chapter===2)neonNav(c,poly);if(chapter===3)skyNav(c);
 const data=c.getImageData(0,0,1536,1024).data;
 for(let i=0;i<nav.length;i++)nav[i]=data[4*((Math.floor(i/cols)*4+2)*1536+(i%cols)*4+2)]>120?1:0;
 for(let y=0;y<3;y++)for(let x=0;x<3;x++){
 const v=Math.floor(1024*y/3),a=detailTile(field,x*512,v,512,Math.floor(1024*(y+1)/3)-v);
 tiles.push({a,x:x*512*K,y:v*K})
 }
}
const cell=(x,y)=>Math.floor(x/step)+Math.floor(y/step)*cols;
const center=i=>({x:(i%cols+.5)*step,y:(Math.floor(i/cols)+.5)*step});
function valid(x,y){return x>=0&&y>=0&&x<1536*K&&y<1024*K&&nav[cell(x,y)]===1}
function pathTo(end){
 let from=cell(player.x,player.y),to=cell(end.x,end.y),best=from,min=Infinity;
 const queue=new Int32Array(nav.length),prev=new Int32Array(nav.length);prev.fill(-1);prev[from]=from;queue[0]=from;
 let head=0,tail=1;
 while(head<tail){
 let i=queue[head++],d=(i%cols-to%cols)**2+(Math.floor(i/cols)-Math.floor(to/cols))**2;
 if(d<min){min=d;best=i}
 if(!d)break;
 for(let k of [-1,1,-cols,cols,-cols+1,cols-1,cols+1,-cols-1]){
 let n=i+k;if(!nav[n]||prev[n]!==-1)continue;
 if(Math.abs(k)>1&&Math.abs(k)!==cols&&(!nav[i+(k>0?cols:-cols)]||!nav[i+(k>0?k-cols:k+cols)]))continue;
 prev[n]=i;queue[tail++]=n
 }
 }
 let out=[],last=0;
 for(let n=best;n!==from;n=prev[n]){
 if(n-prev[n]!==last)out.push(center(n));
 last=n-prev[n]
 }
 out.push(center(from));return out
}
function travel(end){
 if(!outside){destination=end;return}
 route=pathTo(end);waypoint=route[0];destination=route.pop();target=null;active=true
}
function charge(n){if(player.superT<=0)player.charge=Math.min(100,player.charge+n)}
function awaken(){
 if(menu||player.superT>0)return;
 if(player.charge<100){toast('Supermodus lädt · '+Math.floor(player.charge)+' %');return}
 active=true;player.superT=10;player.charge=0;player.inv=.75;
 burst(player.x,player.y-52,'#fff399',45);ring(player.x,player.y,244,'#ffc436');toast('Supermodus · Doppelter Schaden!')
}
const gear=[
 ['Pulsklinge',0,27,saber],
 ['Frostbeil',0,40,axe],
 ['Glutklinge',0,53,saber],
 ['Titanpanzer',1,12,exoBody],
 ['Korallen-Exosuit',1,23,exoBody],
 ['Lunar-Exosuit',1,34,exoBody],
 ['Windfeder',2,14,dash],
 ['Feueropal',2,30,fire],
 ['Eiskristall',2,22,dash],
 ['Moorherz',2,50,fire],
 ['Obsidianbeil',0,64,axe],
 ['Königsbrecher',0,108,saber],
 ['Pulsrüstung',1,0,exoBody],
 ['Phasenklinge',0,136,saber],['Ionenpanzer',1,41,exoBody],['Nova-Kern',2,96,fire],
 ['Quantenspalter',0,163,saber],['Rift-Panzer',1,48,exoBody],['Hyperantrieb',2,32,dash],
 ['Sternenbruch',0,225,saber],
 ['Morgenstern',0,261,saber],['Lichtpanzer',1,53,exoBody],['Sonnenherz',2,170,fire],
 ['Sternenwind',2,42,dash],['Seraphenpanzer',1,59,exoBody],['Zenitklinge',0,315,saber],
 ['Himmelskrone',0,450,saber]
];
const names=['Waffen','Rüstungen','Amulette'];
const effects=i=>gear[i][1]===0?gear[i][2]+' Grundschaden':gear[i][1]===1?gear[i][2]+' % Schutz':(i===6||i===8||i===18||i===23?'+'+gear[i][2]+' % Tempo':'+'+gear[i][2]+' Feuerschaden');
const hitPower=()=>player.damage-27+gear[player.slots[0]][2];
const firePower=()=>player.magic+([7,9,15,22].includes(player.slots[2])?gear[player.slots[2]][2]:0);
const speed=()=>[6,8,18,23].includes(player.slots[2])?1+gear[player.slots[2]][2]/100:1;
const protection=()=>gear[player.slots[1]][2];
const filters=['none','hue-rotate(15deg) saturate(2)','sepia(1) saturate(5) hue-rotate(320deg)','none','hue-rotate(135deg)','hue-rotate(55deg) saturate(2)','none','none','hue-rotate(32deg)','hue-rotate(110deg)','hue-rotate(74deg) saturate(3)','sepia(1) saturate(6)','none','hue-rotate(70deg)','hue-rotate(112deg)','hue-rotate(190deg)','hue-rotate(120deg)','hue-rotate(145deg)','hue-rotate(180deg)','hue-rotate(98deg) saturate(2)',
 'sepia(1) saturate(4)','sepia(.7) saturate(1.7)','hue-rotate(330deg)','hue-rotate(60deg)','hue-rotate(108deg) brightness(1.3)','hue-rotate(110deg) brightness(1.2)','sepia(1) saturate(5) brightness(1.4)'];
function gearIcon(i){
 const a=document.createElement('canvas');a.width=a.height=36;const c=a.getContext('2d'),img=gear[i][3];
 c.translate(18,18);c.filter=filters[i];if(!gear[i][1])c.rotate(Math.PI/4);c.drawImage(img,-Math.floor(img.width/2),-Math.floor(img.height/2));return a
}
function equip(i){
 if(!found.includes(i))return;
 player.slots[gear[i][1]]=i;
 buttons[0].querySelector('canvas').replaceWith(gearIcon(player.slots[0]));save()
}
function gain(i){
 if(found.includes(i))return;
 found.push(i);let slot=gear[i][1],was=player.slots[slot];
 if(was===null||gear[i][2]>gear[was][2])equip(i);
 save()
}
const memory={},slotKey=i=>'schattenhain.neon.3.'+i;
let choice=1,serialMessage='';
function snapshot(){
 remember();
 return {version:3,stamp:Date.now(),chapter,progress,found,kills,worldKills,player,outside,wave,items,enemies,shots,packs,transition,packWait,hazards,laser,zoom,flags,cleared,won,storedWave,gateLock}
}
function write(i){
 const s=JSON.stringify(snapshot());
 memory[i]=s;
 try{localStorage.setItem(slotKey(i),s);return true}catch{return false}
}
function read(i){
 try{return JSON.parse(memory[i]||localStorage.getItem(slotKey(i))||'null')}catch{return null}
}
function save(){
 if(loading||!player||!player.slots||player.hp<=0||menu==='loss'||menu==='upgrade'||menu==='win'||!enemies.length&&!outside)return;
 saved=write(0)
}
function restore(o){
 loading=true;
 selectWorld(o.chapter);
 ({progress,found,kills,worldKills,player,outside,wave,items,enemies,shots,packs,transition,packWait,hazards,laser,zoom,flags,cleared,won,storedWave,gateLock}=o);
 active=false;if(!arts[player.art])initArts(player);player.walking=false;player.dash=player.attack=player.spellT=player.healT=0;
 player.inv=Math.max(.6,player.inv);player.hit=0;
 fx=[];notice=0;shake=0;closeMenu();resize();
 equip(player.slots[0]);
 if(!outside)$('#wave').textContent=wave===4?(chapter===3?'Aureon':chapter===2?'Vektor-Null':'Runenkönig'):'Welle '+wave+' / 4';
 hud();loading=false;save();toast('Spiel geladen · Zum Weiterspielen bewegen')
}
function loadWorld(fresh=false){
 const auto=read(0);
 if(!fresh&&auto?.version===3){restore(auto);return}
 loading=true;selectWorld(1);progress={};zoom=1;
 found=[0,12];flags=[];cleared=[];won=false;worldKills=0;storedWave=1;gearTab=0;
 Object.assign(player,spot(759,444),{slots:[0,12,null],charge:0,superT:0});
 if(!fresh)try{
 const old=JSON.parse(localStorage.getItem('schattenhain.openworld.1'));
 if(old&&old.slots&&old.slots.length===3){
 ({found,flags,cleared,won,kills,worldKills,storedWave}=old);
 for(let k of ['slots','gold','pots','damage','max','magic','regen','charge','x','y'])player[k]=old[k]
 }
 }catch{}
 returnWorld(player.x,player.y);equip(player.slots[0]);loading=false;save()
}
function saveSlot(i){
 const ok=write(i);serialMessage=ok?'Platz '+i+' gespeichert.':'Platz '+i+' bleibt nur bis zum Schließen dieser Seite erhalten. Bitte exportieren.';
 dialog('store')
}
function exportFile(){
 const file=new Blob([JSON.stringify(snapshot())],{type:'application/json'});
 const a=document.createElement('a');a.href=URL.createObjectURL(file);a.download='Schattenhain-Level-'+chapter+'-'+Date.now()+'.json';
 a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2500)
}
function checkFile(d){
 const num=Number.isFinite,ints=(a,max)=>Array.isArray(a)&&a.every(x=>Number.isInteger(x)&&x>=0&&x<max);
 const validStage=s=>s&&ints(s.flags,3)&&ints(s.cleared,33)&&typeof s.won==='boolean'&&[1,2,3,4].includes(s.storedWave);
 const points=a=>Array.isArray(a)&&a.length<=200&&a.every(x=>x&&num(x.x)&&num(x.y)&&Object.values(x).every(v=>v===null||typeof v==='boolean'||num(v)||typeof v==='object'&&v&&num(v.x)&&num(v.y)));
 if(!d||d.version!==3||![1,2,3].includes(d.chapter)||!validStage(d)||!d.progress||!Object.values(d.progress).every(validStage)||!ints(d.found,gear.length)||!num(d.kills)||!num(d.worldKills)||typeof d.outside!=='boolean'||![1,2,3,4].includes(d.wave)||!num(d.zoom)||d.zoom<.6||d.zoom>1.5)return false;
 const p=d.player;
 if(!p||!['x','y','hp','max','mp','damage','magic','regen','charge','superT','gold','pots','face','inv','phase'].every(k=>num(p[k]))||!Array.isArray(p.cd)||p.cd.length!==4||!p.cd.every(num)||!Array.isArray(p.slots)||p.slots.length!==3||!p.slots.every((v,i)=>i===2&&v===null||d.found.includes(v)&&gear[v]?.[1]===i))return false;
 return [d.shots,d.items,d.enemies,d.hazards].every(points)&&d.enemies.every(e=>[0,1,2].includes(e.type)&&num(e.hp)&&num(e.max))&&(d.outside||Array.isArray(d.packs)&&d.packs.every(p=>ints(p,3))&&num(d.packWait)&&num(d.transition))
}
function importFile(){
 let f=document.createElement('input');f.type='file';f.accept='.json,application/json';
 f.onchange=async()=>{
 if(!f.files.length)return;
 try{
 if(f.files[0].size>500000)throw Error();
 const data=JSON.parse(await f.files[0].text());if(!checkFile(data))throw Error();
 restore(data)
 }catch{serialMessage='Diese Datei ist kein gültiger Neon-Spielstand.';dialog('load')}
 };f.click()
}
function manage(which,add,btn){
 if(which==='pause'){
 add('<p>Level '+chapter+' · '+zone()+' · '+player.gold+' Gold</p>');
 save();btn('Weiterspielen',closeMenu).className='wide primary';
 btn('Speichern',()=>dialog('store')).className='wide';
 btn('Laden',()=>dialog('load')).className='wide';
 btn('Neues Spiel',()=>dialog('new')).className='wide';
 btn('Ausrüstung',()=>dialog('gear')).className='wide';
 btn('Schwerttechniken',()=>dialog('dojo')).className='wide';
 stageLinks(btn);
 if(!outside)btn('Arena verlassen',()=>returnWorld(gate.x,gate.y+K*54)).className='wide';
 btn('Spielhilfe',()=>dialog('help'));
 add('<div class="notes">'+(saved?'Automatisch im Browser gespeichert':'Lokaler Speicher nicht verfügbar. Exportiere deinen Spielstand.')+'</div>')
 splitMenu();
 }else if(which==='new'){
 add('<p>'+(read(0)?'Nur der automatische Spielstand wird ersetzt. Die drei manuellen Plätze bleiben erhalten.':'Wähle dein Startlevel.')+'</p>');
 btn('Level 1 · Schattenhain<small>Beginne die Reise mit der Pulsrüstung.</small>',()=>reset(true)).className='wide primary';
 btn('Level 2 · Neon Nexus<small>Direktstart mit Königsbrecher und verstärkter Rüstung.</small>',()=>{reset(true);switchWorld(2,true)}).className='wide';
 btn('Level 3 · Himmelskrone<small>Mit Sternenbruch in die sieben Himmelsinseln.</small>',()=>{reset(true);switchWorld(3,true)}).className='wide';
 btn('Abbrechen',backToMenu)
 }else if(which==='replace'){
 add('<p>Den bisherigen Spielstand auf Platz '+choice+' überschreiben?</p>');
 btn('Abbrechen',()=>dialog('store'));btn('Überschreiben',()=>saveSlot(choice)).className='danger'
 }else{
 const storing=which==='store';
 for(let i=storing?1:0;i<4;i++){
 let data=read(i),row=document.createElement('div');row.className='saveRow';panel.append(row);
 let t=document.createElement('span');t.textContent=i?'Platz '+i:'Automatisch';row.append(t);
 const readable=checkFile(data);
 let small=document.createElement('small');small.textContent=readable?'Level '+data.chapter+' · '+(data.outside?'Welt':'Welle '+data.wave)+' · '+new Date(data.stamp).toLocaleString('de-DE',{dateStyle:'short',timeStyle:'short'}):data?'Ungültiger Spielstand':'Leer';t.append(small);
 let b=btn(storing?'Speichern':'Laden',()=>{if(!storing){restore(data);return}if(data){choice=i;dialog('replace')}else saveSlot(i)});
 b.disabled=!readable&&!storing;row.append(b)
 }
 if(serialMessage){add('<div class="message">'+serialMessage+'</div>');serialMessage=''}
 add('<div class="notes">Die Plätze gehören zu diesem Browser. Mit einer Datei kannst du deinen Stand auf ein anderes Gerät mitnehmen.</div>');
 btn(storing?'Datei exportieren':'Datei laden',storing?exportFile:importFile);btn('Zurück',backToMenu)
 }
}

function returnWorld(x,y){
 initArts(player);
 outside=true;player.x=x;player.y=y;wave=storedWave;gateLock=false;
 player.hp=player.max;player.mp=80;player.inv=1;player.dash=player.attack=player.hit=0;
 enemies=[];items=[];shots=[];fx=[];active=false;closeMenu();notice=0;
 mobs.forEach(([u,v,type],id)=>{
 if(cleared.includes(id))return;
 spawn(type,u*K,v*K);const m=enemies.at(-1);m.id=id;m.home=spot(u,v);m.hp=m.max=chapter===3?(won?1190:810):chapter===2?(won?485:340)+(type?12:0):(won?170:0)+(u>1050||v<265?102:62)+(type?10:0)
 });
 resize();hud();save()
}
function enterArena(){
 save();initArts(player);outside=false;wave=storedWave;player.x=764;player.y=542;player.hp=player.max;player.mp=80;player.inv=1;
 enemies=[];items=[];shots=[];fx=[];notice=0;active=false;closeMenu();openArena();resize();hud();save()
}
function worldUpdate(dt){
 let p=player;
 if(waypoint&&!destination){destination=route.pop();if(!destination)waypoint=null}
 for(let o of chests)if(!found.includes(o.item)&&distance(o,p)<95){
 gain(o.item);burst(o.x,o.y-30,'#ffe074',30);
 toast(gear[o.item][0]+(p.slots.includes(o.item)?' angelegt':' gefunden')+' · '+effects(o.item));notice=2.7
 }
 sigils.forEach((s,i)=>{if(!flags.includes(i)&&distance(p,s)<87){
 flags.push(i);charge(35);burst(s.x,s.y,'#95fffd',38);save();
 toast(chapter===3?(flags.length===3?'Das Tor der Morgenröte ist offen!':'Lichtsplitter '+flags.length+' / 3'):chapter===2?(flags.length===3?'Sternentor geöffnet!':'Energieknoten '+flags.length+' / 3'):flags.length===3?'Alle Siegel vereint! Reise zur Glutfeste.':'Siegel gefunden · '+flags.length+' / 3');notice=3
 }});
 if(distance(well,p)<84&&p.hp<p.max){p.hp=p.max;toast(chapter>=2?'Regeneration abgeschlossen':'Der Dorfbrunnen heilt dich.')}
 if(distance(p,gate)>145)gateLock=false;
 if(distance(p,gate)<95&&!gateLock){gateLock=true;if(flags.length<3)toast(chapter===3?'Finde die drei Lichtsplitter.':chapter===2?'Aktiviere die drei Energieknoten.':'Finde die drei Siegel auf der Weltkarte (M).');else dialog('gate')}
 if((saveTime+=dt)>3){saveTime=0;save()}
 if(won&&cleared.length>mobs.length-5){
 for(let id of [...cleared]){let [x,y,t]=mobs[id];if(distance(p,spot(x,y))<1150)continue;
 cleared=cleared.filter(i=>i!==id);spawn(t,x*K,y*K);let m=enemies.at(-1);m.id=id;m.hp=m.max=chapter===3?1190:chapter===2?485:280;m.home=spot(x,y)}
 }
}
const chest=sprite(23,17,`
...kkkkkkkkkkkkkkkkk
..kgoyggggyggggggyggk
.kgooyvoooyoovoooyggok
.kgobgobbbgbbbbbbgogok
.kgbbgobbbgbbbbbbgogok
.kyggyyyggyygggggygggk
.kbbbogggyyyyyggggbbbk
.kkkkbbbbgyyygbbbbkkkk
.kgbbogggygkgyggggobgk
.kgobgobbggkggbbbgobgk
.kgobgobbbooogbbbgobgk
.kgobgobbbooogbbbgobgk
.kgbbgobbbbbbbbbbgobgk
.kgygygggggggggggygygk
.koobbbbbbbbbbbbbbbook
..kkkkkkkkkkkkkkkkkkk`);
const stone=sprite(17,24,`
........w
.......wcw
......wcctw
.....wcccttw
....wccwcttfw
...wccwwccttfw
..wccwttttcttfw
.wccwtcffttcttfw
wccwttfkkfttcttfw
wccwtcfkkfttcttfw
.cctcttffttctttw
..cttcttttcttfw
...cttccccctfw
....cttccctfw
.....cttctfw
......cttfw
.......ctw
........c`);
const power=sprite(24,24,`
............y
...........yw
..........ywy
.........ywwy
........ywwy
.......ywwwy
......ywwwy
.....ywwwwy
....ywwwwwgggggggggggy
...ywwwwwwwwwwwwwwwyg
..ywwwwwwwwwwwwwwygg
.yyyyyyyyywwwwwyygg
..........ywwwyg
.........ywwwyg
.........ywwyg
........ywwyg
.......ywwyg
.......ywy
......ywy
.....ywy
.....yy
....y`);
function addArt(sel,img){
 let a=document.createElement('canvas');a.width=a.height=30;a.getContext('2d').drawImage(img,Math.floor((30-img.width)/2),Math.floor((30-img.height)/2));$(sel).prepend(a)
}
addArt('#gear',armor);addArt('#boost',power);
$('#skills').append($('#boost'));
function seen(o,r=130){return o.x>=CX-r&&o.x<CX+W/S+r&&o.y>=CY-r&&o.y<CY+H/S+r}
function drawField(){
 ctx.imageSmoothingEnabled=true;
 for(let {a,x,y} of tiles){
 if(x>CX+W/S+10||y>CY+H/S+10||x+a.width*K/2<CX-10||y+a.height*K/2<CY-10)continue;
 ctx.drawImage(a,x,y,a.width*K/2+.2,a.height*K/2+.2)
 }
 ctx.imageSmoothingEnabled=false;ctx.fillStyle=chapter===3?'#390f5844':chapter===2?'#07182c17':'#081e3b40';ctx.fillRect(CX,CY,W/S,H/S);
 for(let [x,y,t,r] of motes){
 let v=sin(t*3+clock*1.6);if(v<=0)continue;
 let a=CX+(x+sin(clock*.52+t)*13-CX*.3+1536)%1536,b=CY+(y+cos(clock*.82+t)*14-CY*.2+1024)%1024;
 ctx.globalAlpha=v;glow(a,b,13,'#ffe58288');box(ctx,a,b,r,r,'#fff2a1')
 }
 ctx.globalAlpha=1;
 details();if(waypoint){
 ctx.save();ctx.beginPath();ctx.moveTo(player.x,player.y);if(destination)ctx.lineTo(destination.x,destination.y);
 for(let o of [...route].reverse())ctx.lineTo(o.x,o.y);
 ctx.strokeStyle='#ffeb99bb';ctx.lineWidth=4;ctx.lineCap='round';ctx.setLineDash([2,14]);ctx.stroke();ctx.restore()
 }
 for(let o of chests){
 if(!seen(o)||found.includes(o.item))continue;
 const x=o.x,y=o.y;
 ellipse(x,y,36,13,'#070d1d99');glow(x,y-20,68,'#ffb70bc9');
 ctx.drawImage(chest,x-36,y-48,72,52);
 for(let j=0;j<4;j++){
 let t=(j*.33+clock*.45)%1;ctx.globalAlpha=sin(t*Math.PI);
 let q=x+sin(j*4+clock)*28,b=y-37-t*52;box(ctx,q-5,b,12,2,'y');box(ctx,q,b-5,2,12,'w')
 }
 ctx.globalAlpha=1;
 }
 sigils.forEach((s,i)=>{
 if(!seen(s)||flags.includes(i))return;
 let y=s.y-70+sin(clock*3)*7;
 glow(s.x,s.y-36,105,'#10ffffcb');ellipse(s.x,s.y,39,20,'#03cce35a','#86ffff',3);
 ctx.drawImage(stone,s.x-26,y,52,76);label(chapter===3?'Lichtsplitter':chapter===2?'Energieknoten':'Siegel',s.x,y-14,21,'#adffff')
 });
 if(seen(gate)){
 let c=flags.length===3?'#ffc135':'#e05539';
 glow(gate.x,gate.y-24,112,c+'8b');ellipse(gate.x,gate.y,66,34,c+'56',c,4);
 label(flags.length===3?(chapter===3?'Zum Sonnenthron':chapter===2?'Zum Reaktorkern':'Zur Runenarena'):(chapter===3?'Splitter ':chapter===2?'Knoten ':'Siegel ')+flags.length+' / 3',gate.x,gate.y-69,24,'#ffe19f')
 }
 if(seen(well)){ellipse(well.x,well.y,43,21,'#1cfbd854','#8afff8',2);label(chapter===3?'Lichtquelle':chapter===2?'Regenerator':'Heilbrunnen',well.x,well.y-94,21,'#a9fff5')}
}
function mapView(c,big){
 let w=c.canvas.width,h=c.canvas.height;c.save();c.scale(w/1536,h/1024);
 c.drawImage(field,0,0,1536,1024);c.fillStyle='#00132066';c.fillRect(0,0,1536,1024);
 function pin(o,color,shape,r=16){
 c.save();c.translate(o.x/K,o.y/K);c.beginPath();
 if(shape==='square')c.rect(-r,-r,r*2,r*2);
 else if(shape==='gem'){c.moveTo(0,-r*1.5);c.lineTo(r,0);c.lineTo(0,r*1.5);c.lineTo(-r,0);c.closePath()}
 else c.arc(0,0,r,0,TAU);
 c.strokeStyle='#101319';c.lineWidth=big?6:14;c.stroke();c.fillStyle=color;c.fill();c.restore()
 }
 if(big){
 c.font='bold 30px Georgia';c.textAlign='center';c.lineWidth=7;c.strokeStyle='#11151c';c.fillStyle='#ffe3a2';
 (chapter===3?skyPoints.map(([x,y])=>[x,y-64]):chapter===2?[[254,112],[770,87],[1266,115],[269,402],[768,403],[1278,402],[260,717],[774,740],[1253,731]]:[[324,102],[813,72],[1320,68],[297,371],[755,362],[1316,370],[278,687],[761,695],[1318,692]]).forEach(([x,y],i)=>{c.strokeText(zones[i],x,y);c.fillText(zones[i],x,y)})
 }
 for(let o of chests)if(!found.includes(o.item))pin(o,'#ffbe35','square',big?10:17);
 sigils.forEach((o,i)=>{if(!flags.includes(i))pin(o,'#44ffff','gem',big?16:26)});
 pin(gate,'#ff5b50','gem',big?18:28);pin(well,'#59ff90','circle',big?11:16);
 if(outside){
 c.strokeStyle='#fff9';c.lineWidth=big?3:9;c.strokeRect(CX/K,CY/K,W/S/K,H/S/K);
 pin(player,'#fff','circle',big?14:24)
 }
 c.restore()
}
let lastMap=-2;
function worldHud(){
 const p=player,t=p.superT>0;
 $('#boost').style.setProperty('--fill',(t?p.superT*10:p.charge)+'%');$('#boost').classList.toggle('ready',t||p.charge>=100);
 $('#charge').textContent=t?Math.ceil(p.superT)+' s':p.charge>=100?'Bereit':Math.floor(p.charge)+'%';
 $('h1').textContent=zone();$('#level').textContent='L'+chapter;
 $('#mini').hidden=!outside;
 if(outside){
 $('#wave').textContent=chapter===3?(won?'Aureon besiegt':flags.length===3?'Zum Nordtor':'Lichtsplitter '+flags.length+' / 3'):chapter===2?(won?'Nexus befreit':flags.length===3?'Zum Sternentor ↑':'Energieknoten '+flags.length+' / 3'):won?'Runenkönig besiegt':flags.length===3?'Zur Glutfeste ↗':'Siegel '+flags.length+' / 3';
 if(clock-lastMap>.12){mapView($('#mini canvas').getContext('2d'),false);lastMap=clock}
 }
 $('#waymark').hidden=!waypoint||notice>0||!!menu;
 if(waypoint)$('#waymark').textContent='Ziel · '+Math.ceil(distance(p,waypoint)/30)+' m';
}
function champion(){
 const place=document.createElement('section');place.className='champion';
 const [w,a,r]=player.slots;
 place.innerHTML='<header><b>LYRA · LV. 0'+chapter+'</b><span>'+zone()+'</span></header><div class="showcase"><canvas id="model" width="600" height="490" aria-label="Lyra mit angelegter Ausrüstung"></canvas><button type="button" class="demo" aria-pressed="false">▶︎ Aktionen</button></div><div class="loadout"></div><footer><div><b>'+hitPower()+'</b>Hieb</div><div><b>'+firePower()+'</b>Feuer</div><div><b>'+protection()+' %</b>Schutz</div></footer>';
 const demo=place.querySelector('.demo'),canvas=place.querySelector('#model');
 demo.onclick=()=>{
 canvas.demoStart=canvas.demoStart?0:performance.now();
 demo.setAttribute('aria-pressed',String(!!canvas.demoStart));
 demo.textContent=canvas.demoStart?'■︎ Stopp':'▶︎ Aktionen'
 };
 player.slots.forEach((v,i)=>{
 const b=document.createElement('button');b.innerHTML='<span><small>'+['Waffe','Rüstung','Amulett'][i]+'</small>'+(v===null?'Leer':gear[v][0])+'</span>';
 b.onclick=()=>{gearTab=i;dialog('gear')};if(v!==null)b.prepend(gearIcon(v));place.querySelector('.loadout').append(b)
 });
 return place
}
function splitMenu(){
 const front=document.createElement('div');front.className='controls';
 while(panel.firstChild)front.append(panel.firstChild);
 panel.append(champion(),front);drawModel(performance.now())
}
function drawModel(now){
 const a=$('#model');if(!a)return;
 const t=now*.001,c=a.getContext('2d');
 c.clearRect(0,0,600,490);c.save();c.translate(292,245);c.imageSmoothingEnabled=false;
 const hue=chapter===3?'#ffc766':'#67edff';
 c.strokeStyle=hue;c.shadowColor=hue;c.lineWidth=2;c.shadowBlur=9;
 for(let j=0;j<3;j++){
 c.save();c.globalAlpha=.38;c.rotate(t*.18*(j===1?-1:1));
 for(let k=0;k<12;k++){c.rotate(TAU/12);c.beginPath();c.arc(0,0,173+j*13,0,j===2?.045:.44);c.stroke()}
 c.restore()
 }
 for(let i=0;i<34;i++){
 c.globalAlpha=.45+.35*sin(t+i);c.fillStyle=i%3?hue:'#ff9fef';c.fillRect(262*sin(i*67),226-(t*30+i*29)%431,3,5)
 }
 c.globalAlpha=.8;
 for(let j=0;j<3;j++){c.beginPath();c.ellipse(0,176,154-j*22,34-j*5,0,0,TAU);c.stroke()}
 c.globalAlpha=1;c.shadowBlur=0;
 let pose=[0,5+sin(t*2.7)*5];
 if(a.demoStart){
 const elapsed=Math.max(0,(now-a.demoStart)*.001),beat=elapsed/1.65;
 const id=['L','LL','LLL','X','LX','LLX','EL','EX','VL','run'][Math.floor(beat)%10];
 const phase=beat%1;
 if(id==='run')pose=[4+Math.floor(elapsed*10)%4,4];
 else if(phase<.82)pose=strikePose(id,phase/.82);
 c.fillStyle='#fff4c4';c.font='bold 22px Arial';c.textAlign='center';
 c.fillText(id==='run'?'Sprint':arts[id][0],0,224)
 }
 c.translate(0,166);paintLyra(c,player,pose,t,a.demoStart?1.12:1.22,true);c.restore()
}
function equipment(add,btn){
 const p=player,tabs=document.createElement('div');tabs.className='tabs';panel.append(tabs);
 names.forEach((name,i)=>{let b=btn(name,()=>{gearTab=i;dialog('gear')});if(i===gearTab)b.className='chosen';tabs.append(b)});
 let list=document.createElement('div');list.className='kitList';panel.append(list);
 const choices=found.filter(i=>gear[i][1]===gearTab).sort((a,b)=>gear[b][2]-gear[a][2]);
 if(!choices.length)list.innerHTML='<p>Öffne goldene Truhen, um Ausrüstung zu finden.</p>';
 for(let id of choices){
 const on=p.slots.includes(id);
 const b=btn('<span>'+gear[id][0]+'<small>'+effects(id)+'</small></span><em>'+(on?'Aktiv':'Anlegen')+'</em>',()=>{equip(id);dialog('gear')});
 b.className='option'+(on?' equipped':'');b.disabled=on;b.prepend(gearIcon(id));list.append(b)
 }
 add('<div class="notes">'+p.gold+' Gold · '+p.pots+' Heiltränke · '+chests.filter(o=>found.includes(o.item)).length+' / '+chests.length+' Truhen</div>');
 const buy=btn('Trank · 40 Gold',()=>{if(p.gold>=40){p.pots++;p.gold-=40;save();dialog('gear')}});buy.disabled=p.gold<40;
 btn('Menü',()=>dialog('pause'));btn('Weiter',closeMenu).className='primary';splitMenu()
}
function stageLinks(btn){
 for(let n=1;n<=3;n++){
 if(n===chapter||!outside)continue;
 if(n<chapter||progress[n]||won&&n===chapter+1)
 btn('Level '+n+' · '+['','Schattenhain','Neon Nexus','Himmelskrone'][n],()=>switchWorld(n)).className='wide'
 }
}

function extraMenu(which,add,btn){
 let p=player;
 if(which==='gear'){equipment(add,btn); }else if(which==='map'){
 add('<div class="notes">Wähle ein Ziel auf der Karte. Lyra läuft dorthin. Mit WASD oder dem Stick übernimmst du wieder.</div><canvas id="bigMap" width="1536" height="1024"></canvas>');
 let a=$('#bigMap');mapView(a.getContext('2d'),true);
 a.onclick=e=>{let r=a.getBoundingClientRect(),to=spot(1536*(e.clientX-r.left)/r.width,1024*(e.clientY-r.top)/r.height);
 let pick=[...sigils,gate,...chests,well].filter(o=>distance(o,to)<150).sort((a,b)=>distance(a,to)-distance(b,to))[0];
 closeMenu();travel(pick||to)};
 add('<div class="notes"><b style="color:#fff">● Du</b> &nbsp; <b style="color:#65ffff">◆ '+(chapter===3?'Splitter':chapter===2?'Knoten':'Siegel')+' '+flags.length+'/3</b> &nbsp; <b style="color:#ffbf40">■ Truhe</b> &nbsp; <b style="color:#ff8268">◆ '+(chapter===3?'Nordtor':chapter===2?'Sternentor':'Festung')+'</b> &nbsp; <b style="color:#84ffa0">● '+(chapter===3?'Lichtquelle':chapter===2?'Regenerator':'Heilbrunnen')+'</b></div>');
 btn('Zurück',closeMenu)
 }else if(which==='gate'){
 add(chapter===3?'<p>Drei Lichtsplitter öffnen den Sonnenthron. Weiche den roten Kreisen aus und bezwinge Aureon in der vierten Welle.</p>':chapter===2?'<p>Vektor-Null bewacht den Reaktorkern. Überstehe vier Wellen und weiche den pinken Laserfeldern aus.</p>':'<p>Die drei Siegel öffnen die Runenarena. Besiege den Runenkönig in Welle 4 und erhalte die Klinge Königsbrecher.</p>');
 btn('Welle '+storedWave+' starten',enterArena);btn('Hierbleiben',closeMenu)
 }else if(which==='loss'){
 add('<p>Deine Ausrüstung, Siegel und Fortschritte bleiben erhalten.</p>');
 if(!outside)btn('Welle wiederholen',enterArena);
 btn(chapter===3?'Zur Lichtquelle':chapter===2?'Zum Regenerator':'Zurück ins Dorf',()=>returnWorld(well.x,well.y))
 }else if(which==='win'){
 const id=[0,11,19,26][chapter];
 add(chapter===3?'<p>Aureon hat sich verneigt. Die sieben Inseln sind frei und seine Klinge gehört dir.</p>':chapter===2?'<p>Vektor-Null wurde abgeschaltet. Die neun Plattformen sind wieder frei.</p>':'<p>Die Festung ist gefallen. Nimm deine Ausrüstung mit in den Neon Nexus.</p>');
 const b=btn('<span>'+gear[id][0]+'<small>'+gear[id][2]+' Grundschaden · Angelegt</small></span>',()=>{});b.disabled=true;b.className='option equipped';b.prepend(gearIcon(id));
 if(chapter===1)btn('Level 2 starten',()=>switchWorld(2)).className='wide primary';
 else if(chapter===2)btn('Level 3 starten',()=>switchWorld(3)).className='wide primary';else btn('Zurück zu Level 2',()=>switchWorld(2));
 btn('Welt weiter erkunden',()=>returnWorld(gate.x,gate.y+K*54))
 }
}
$('#mini').onclick=()=>dialog('map');$('#gear').onclick=()=>dialog('gear');$('#boost').onclick=awaken;
$('#boost').onmouseenter=()=>{$('#tip').textContent='Supermodus · 10 Sekunden doppelter Schaden und halber erlittener Schaden';$('#tip').hidden=false};
$('#boost').onmouseleave=()=>$('#tip').hidden=true;
window.addEventListener('pagehide',save);

setupMoves();
const loadingPanel=document.createElement('div');
loadingPanel.id='opening';loadingPanel.innerHTML='<b>HIMMELSKRONE</b><span>SCHATTENHAIN · III</span><progress max="9" value="0"></progress>';
document.body.append(loadingPanel);
const files=[[field,regionImage],[bg,atlas],[future,sectorImage],[core,coreImage],[heaven,"assets/aether.png"],[throne,"assets/throne.png"],[lyraSheets[0],"assets/lyra.png"],[lyraSheets[1],"assets/lyra-motion.png"]];
files.push([$('#titleArt'),"assets/title.png"]);
Promise.all(files.map(async ([img,url])=>{img.src=url;await img.decode();loadingPanel.querySelector('progress').value++})).then(()=>{portraitDraw();showStart();loadingPanel.remove();requestAnimationFrame(frame)}).catch(err=>{
 console.error(err);loadingPanel.innerHTML='<span>Spieldaten konnten nicht geladen werden.</span><button>Erneut versuchen</button>';loadingPanel.querySelector('button').onclick=()=>location.reload()
});
