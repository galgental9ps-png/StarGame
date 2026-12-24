"use strict";

document.getElementById('actions').insertAdjacentHTML('afterbegin','<button class="round" id="gear" title="Ausrüstung (I)" aria-label="Ausrüstung"><span>I</span></button>');
document.getElementById('hud').insertAdjacentHTML('beforeend','<button id="mini" aria-label="Weltkarte" title="Weltkarte (M)"><canvas width="324" height="216"></canvas><span>M</span></button><div id="waymark" hidden></div>');
document.getElementById('skills').insertAdjacentHTML('beforeend','<button class="skill" id="boost" aria-label="Supermodus (F)"><span id="charge">0%</span><kbd>F</kbd></button>');


document.title="Schattenhain // Neon Nexus";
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
const helm=sprite(24,25,`
.....kkkkkkkk
...kkmvppvvvmkk
..kmvvmrrmmvvvmk
.kmvmrkkkrrmvvvmk
.kvmrk...kkrmvvmk
kmrk......kkogggbk
krk.....kksayyygokkk
kk....kksalwgylgallsk
.....ksalwwagylgaslask
....kdslwlaagyagaaaask
....kdslaasagyagssassk
....kdbgggyyygyyyggggok
....kogygggoooggoooogbk
....ksdbikkkkkkkkkkkkk
....kasdkktccctkkccctk
....kdsakkkffgllgffkkk
....kdsasdsaglllagadsk
.....ksaskasglalagaksk
.....kdsdkasglslsgaikk
......kddkasgssasgsik
......kikkdsgaassgdk
.......kkkddogagobk
..........kkdbgbkk
............kkk`);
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
const cape=sprite(28,22,`
............kkrrrrmmkk
..........kkmvvvvvmmrk
.........kmvppvvmrrrmk
........kmvvmrmvvmrrrk
........kmvmrkmvvvmrmk
.......kmvmrrkmvvvmrmk
......kmvmrrkmvvvmrrmk
.....kmvmrrkmvvvmrrmmk
.....kmvrrkmvvmmrrmvmk
....kmvmrrmvvmmrrmvvk
...kmvvrmmvvmrrmmvvmk
..kmvvmmvvmmrrmmvvmrk
.kmvvmmvvmmrrmmvvvmk
kmvmrmvvmmrrmmvvmrmk
kkrrmvvmmrrmmvvmrrmk
..kmvvmmrrmmvvmrrmk
.kmvvmmrrmmvvmmrmk
.kmrrkrmmvvmmrrmk
kkk..kmvvmrkrmmk
....kmvmrk.krmk
....kmrk...kkk
....kk`);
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
function suit(c,e,step){
 const skin=e.slots[1],tint={3:'hue-rotate(15deg)',4:'hue-rotate(85deg)',5:'hue-rotate(55deg)',14:'hue-rotate(112deg) saturate(1.7)',17:'hue-rotate(145deg) saturate(1.7)'}[skin];
 c.save();if(tint)c.filter=tint;
 for(let dir of [-1,1]){
 c.save();c.scale(dir,1);c.translate(-4,-21);
 c.rotate(.04*sin(clock*3)+(e.walking?.26:0));
 c.drawImage(fin,-22,-21,18,30);c.restore();
 }
 boots(c,step);
 c.drawImage(exoBody,-17,-28,37,24);
 c.drawImage(exoHead,-11,-44,24,23);
 c.restore();
}
function portraitDraw(){
 portrait.clearRect(0,0,30,30);portrait.imageSmoothingEnabled=false;
 portrait.drawImage(exoBody,-4,20);portrait.drawImage(exoHead,1,1);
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
 if(seen(spot(768,474),580))hologram(768*K,474*K,411,'#55eaff')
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
portrait.drawImage(cape,-4,12);portrait.drawImage(armor,1,22);portrait.drawImage(helm,2,1);
function icon(i){
 const el=document.createElement('canvas');el.width=el.height=28;let c=el.getContext('2d');
 if(i===0){c.translate(14,14);c.rotate(Math.PI/4);c.scale(1.2,1.2);c.drawImage(blade,-5,-14)}
 else if(i===1)c.drawImage(fire,2,2);
 else if(i===2)c.drawImage(dash,1,3);
 else c.drawImage(potion,5,3);
 return el
}
const skills=[
 ['Schwerthieb','Leertaste','Trifft alle Gegner in Reichweite.','#527398'],
 ['Feuerball','Q','Explodiert am Ziel. Kostet 25 Mana.','#903520'],
 ['Ausweichen','E','Kurzer Sprint mit Schutz vor Schaden.','#12608a'],
 ['Heiltrank','R','Heilt 55 Lebenspunkte.','#8c2443']
];
const buttons=skills.map(([name,key,description,color],i)=>{
 const b=document.createElement('button');b.className='skill';b.style.setProperty('--tint',color);b.setAttribute('aria-label',name+' ('+key+')');
 b.append(icon(i));b.insertAdjacentHTML('beforeend','<div class="shade"></div><div class="timer"></div><kbd>'+key+'</kbd>'+(i===3?'<span id="count"></span>':''));
 b.onmouseenter=()=>{$('#tip').textContent=name+' · '+description;$('#tip').hidden=false};
 b.onmouseleave=()=>$('#tip').hidden=true;
 b.onpointerdown=e=>{e.preventDefault();if(!menu){active=true;cast(i);if(!i)attackId=e.pointerId}};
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
function camera(){
 if(outside){
 CX=clamp(player.x-W/S/2,0,1536*K-W/S);CY=clamp(player.y-H/S*.55,0,1024*K-H/S);return
 }
 let w=1536-W/S,h=1024-H/S;
 CX=clamp(w/2+(player.x-768)*.92,0,w);
 CY=clamp(player.y-H/S*.553,0,h);
}
function resize(){
 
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
 if(chapter===2){
 a.y=clamp(a.y,247,774);let edge=Math.max(110,415-(a.y-240)*2.5,165+(a.y-560)*1.57);a.x=clamp(a.x,edge,1536-edge);return
 }
 a.y=clamp(a.y,277,a===player?850:899);
 a.x=clamp(a.x,Math.max(112,400-(a.y-267)*2.6,176+(a.y-675)*.63,438+(a.y-810)*2.15),Math.min(1420,1040+(a.y-258)*2.65,1370-(a.y-680)*.75,1220-(a.y-780)*2.5))
}
function nearest(a=player){let d=outside?810:1e5,m=null;for(let e of enemies){let r=distance(a,e);if(e.hp>0&&r<d){m=e;d=r}}return m}
function spawn(type,x,y){
 let d=defs[type],hp=d.hp+(wave-1)*(type===2?0:10);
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
 if(e.type===2){won=true;cleared=[];storedWave=4;const prize=chapter===1?11:19;gain(prize);equip(prize);toast(gear[prize][0]+' erhalten!');notice=3;save()}
 kills++;burst(e.x,e.y-38,'#d7adff',25);player.mp=Math.min(80,player.mp+7);
 items.push({x:e.x,y:e.y,gold:e.type===2?100:Math.floor(rand(6,16)),potion:kills%12===0,age:0});
 if(target===e){target=null;destination=null}
}
function take(d){
 let p=player;if(p.inv>0||p.hp<=0)return;
 d=Math.max(1,Math.round(d*(chapter===2?1.55:1)*(1-protection()/100)*(p.superT>0?.5:1)));p.hp=Math.max(0,p.hp-d);p.hit=.19;p.inv=.43;shake=5;
 burst(p.x,p.y-45,'#ff5531');float(p.x,p.y-104,'−'+d,'#ff837b');
 if(!p.hp)dialog('loss')
}
function input(){
 let x=+keys.has('KeyD')-keys.has('KeyA')+keys.has('ArrowRight')-keys.has('ArrowLeft')+(joy?.dx||0);
 let y=+keys.has('KeyS')-keys.has('KeyW')+keys.has('ArrowDown')-keys.has('ArrowUp')+(joy?.dy||0);
 return x||y?Math.atan2(y/iso,x):null
}
const duration=[.39,1.35,1.3,1];
function cast(i,at){
 let p=player;if(menu||p.cd[i]>0||p.hp<=0)return;
 let e=target||nearest(),a=e?angle(p,e):p.face===1?0:Math.PI;
 if(i===0){
 p.attack=.28;p.swing=a;if(e)p.face=e.x>p.x?1:-1;
 for(let m of enemies)if(distance(p,m)<130+(m.type===2?30:0))hurt(m,hitPower(),angle(p,m),16)
 }else if(i===1){
 if(p.mp<25){toast('Zu wenig Mana');return}
 if(!at)at=e||aim;
 if(at)a=angle(p,at);
 p.mp-=25;p.face=cos(a)>0?1:-1;
 shots.push({x:p.x,y:p.y,a,speed:680,left:at?clamp(distance(p,at),40,845):750,fire:true})
 }else if(i===2){
 p.dir=input()??(destination?angle(p,destination):aim?angle(p,aim):p.face===1?0:Math.PI);
 if(outside){route=[];waypoint=null;destination=target=null}p.dash=.18;p.inv=.36;ring(p.x,p.y,75,'#7cebff')
 }else{
 if(!p.pots){toast('Keine Heiltränke mehr');return}
 if(p.hp===p.max){toast('Leben ist bereits voll');return}
 let amount=Math.min(55,p.max-p.hp);p.hp+=amount;p.pots--;burst(p.x,p.y-34,'#7cffa9',28);float(p.x,p.y-95,'+'+amount,'#7cffbc')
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
 if(e.nova){for(let i=0,n=chapter===2?16:12;i<n;i++)foeShot(e,a+i*TAU/n);ring(e.x,e.y,210,'#c572ff');e.spell=chapter===2?2.45:3.8}
 else if(e.type===1){foeShot(e,e.aim);if(chapter===2){foeShot(e,e.aim-.29);foeShot(e,e.aim+.29)}}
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
 p.cd=p.cd.map(v=>Math.max(0,v-dt));p.hit-=dt;p.inv-=dt;p.attack-=dt;p.dash-=dt;
 p.mp=Math.min(80,p.mp+dt*p.regen);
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
 }else if(a!==null){
 move(p,a,Math.min(dt*(outside?335:262)*speed()*(p.superT>0?1.32:1),destination?distance(p,destination):Infinity));p.walking=true;p.phase+=dt*14;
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
 toast(wave===4?(chapter===2?'Vektor-Null ruft seine Drohnen!':'Der König ruft seine Wache!'):'Verstärkung aus dem Portal!')
 }
 }else if(!enemies.length&&!menu){shots=[];transition+=dt;if(transition>1.2&&!items.length)dialog(wave===4?'win':'upgrade')}
 camera()
}
function hud(){
 worldHud();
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
 box(ctx,x-3,y+5,8,4,'k');box(ctx,x-2,y+5,6,2,hero?'s':'e');box(ctx,x-2,y+5,3,1,hero?'l':'x');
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
 if(e.inv>0)glow(0,-39,76,'#68e1fc88')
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
 if(!hero&&chapter===1)legs(false,step);ctx.translate(0,-bob);
 if(hero){
 glow(0,-23,34,'#28dcff59');suit(ctx,e,step)
 }else if(chapter===2){bot(e,boss,mag)}else{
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
 ctx.save();ctx.translate(hero?12:10,hero?-14:-10);
 if(hero){
 let s=e.attack>0?1-e.attack/.28:0;
 ctx.rotate(e.attack>0?-.8+s*3.8:.64+sin(clock*3)*.035);let id=e.slots[0],weapon=gear[id][3];ctx.save();ctx.filter=filters[id];
 if(id===11||id===19){glow(0,-15,14,'#ffd53dba');ctx.scale(1.38,1.3)}
 if(weapon===saber){glow(0,-19,17,'#0ffaff8c');ctx.drawImage(saber,-6,-28)}
 else ctx.drawImage(weapon,weapon===axe?-6:-5,-22);ctx.restore()
 }else if(mag){
 ctx.rotate(.18);if(chapter===2){ctx.filter='hue-rotate(110deg)';ctx.drawImage(saber,-6,-27);ctx.filter='none'}else ctx.drawImage(wand,-6,-25);
 glow(0,-22,e.wind>0?14:7,'#c744ffb0');box(ctx,-1,-23,2,2,'w')
 }else{ctx.rotate(e.wind>0?-.42:.48+step*.12);
 if(chapter===2){ctx.filter='hue-rotate(165deg)';ctx.drawImage(saber,-5,-19,10,26)}else ctx.drawImage(axe,-6,-17)}
 box(ctx,-2,-1,5,4,'k');box(ctx,-1,-1,3,3,hero?'s':'e');box(ctx,-1,-1,2,1,hero?'l':'x');ctx.restore();ctx.restore();
 if(!hero){
 let w=boss?146:54,h=boss?9:6,y=-(boss?45:mag?39:37)*k;
 box(ctx,-w/2-2,y-2,w+4,h+4,'#1b1116');box(ctx,-w/2,y,w,h,'#4e1b25');
 box(ctx,-w/2,y,w*e.hp/e.max,h,boss?'#b758f1':'#df3738');box(ctx,-w/2,y,w*e.hp/e.max,1.5,boss?'#ebb1ff':'#ff8372');
 if(boss&&e.y+y-CY>105/S)label(chapter===2?'Vektor-Null':'Runenkönig',0,y-10,20,'#ffeaa1')
 }
 ctx.restore()
}
function slash(){
 let p=player,t=1-p.attack/.28;if(t>=1)return;
 ctx.save();ctx.translate(p.x,p.y-22);ctx.scale(1,iso);
 for(let i=0;i<26;i++){
 const a=p.swing-2+t*5-i*.1;
 ctx.beginPath();ctx.arc(0,0,120-i*.4,a-.11,a+.02);ctx.strokeStyle=i<3?'#ffffff':'#32edff';ctx.globalAlpha=(1-i/26)*(1-t*.65);ctx.lineWidth=15-i*.52;ctx.stroke()
 }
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
 if(outside)drawField();else{ctx.imageSmoothingEnabled=true;ctx.drawImage(chapter===2?core:bg,0,0,1536,1024);ctx.imageSmoothingEnabled=false;
 if(chapter===2)coreScene();else scenery()}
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
function closeMenu(){menu='';panel.dataset.type='';$('#veil').hidden=true;clearInput()}
const panel=$('#panel');
function dialog(which){
 clearInput();menu=which;panel.dataset.type=which;panel.scrollTop=0;$('#veil').hidden=false;
 const title={store:'Speichern',load:'Laden',replace:'Spielstand ersetzen',gear:'Ausrüstung',map:'Weltkarte',gate:chapter===2?'Sternentor':'Glutfeste',new:'Neues Spiel',win:chapter===2?'Nexus befreit':'Runenkönig besiegt',loss:'Gefallen',pause:'Spielmenü',help:'Spielhilfe',upgrade:'Stufenaufstieg'}[menu];
 panel.innerHTML='<h2>'+title+'</h2><div class="rule">◆</div>';
 function add(s){panel.insertAdjacentHTML('beforeend',s)}
 function btn(s,fn){let b=document.createElement('button');b.innerHTML=s;b.onclick=fn;panel.append(b);return b}
 if(['pause','store','load','new','replace'].includes(which)){manage(which,add,btn);return}
 if(['gear','map','loss','win','gate'].includes(which)){extraMenu(which,add,btn);return}
 if(which==='upgrade'){
 add('<p>Welle '+wave+' überstanden. Wähle eine Rune für Stufe '+(wave+1)+'.</p>');
 const opts=[['Klingenmeister','+12 Schaden pro Schwerthieb',0,()=>player.damage+=12],['Flammenherz','+32 Feuerschaden und +3 Mana pro Sekunde',1,()=>{player.magic+=32;player.regen+=3}],['Lebenskraft','+40 maximales Leben und volle Heilung',3,()=>{player.max+=40;player.hp=player.max}]];
 for(let [name,desc,i,apply] of opts){
 let b=btn('<span>'+name+'<small>'+desc+'</small></span>',()=>{apply();player.hp=Math.min(player.max,player.hp+30);player.mp=80;player.inv=1;player.cd.fill(0);wave++;storedWave=wave;closeMenu();openArena();save()});
 b.className='option';b.prepend(icon(i))
 }
 add('<div style="margin-top:14px;color:#e5cc98">Nach jeder Welle erhältst du bis zu 30 Leben und volles Mana.</div>')
 const buy=btn('',()=>{if(player.gold>=40){player.gold-=40;player.pots++;hud();refresh()}});
 const refresh=()=>{buy.textContent='Heiltrank kaufen · 40 Gold ('+player.gold+' übrig)';buy.disabled=player.gold<40;buy.style.opacity=buy.disabled?.6:1};refresh();
 }else if(which==='help'){
 add(chapter===2?'<p>Aktiviere drei Energieknoten und öffne das Sternentor im Norden. Weiche in der Arena den pinken Kreisen aus.</p>':'<p>Finde die drei türkisen Siegel und betrete die Festung im Nordosten. Truhen öffnen sich in deiner Nähe. Die Weltkarte führt dich zum gewählten Ziel.</p>');
 for(let [a,b] of [['Weltkarte · Ausrüstung','M · I'],['Supermodus','F'],['Laufen','WASD · Pfeiltasten'],['Laufen oder Gegner angreifen','Linksklick'],['Schwerthieb halten','Leertaste'],['Feuerball','Q · Rechtsklick'],['Ausweichen','E · Umschalt'],['Heiltrank','R'],['Kartenzoom','Mausrad · + / −'],['Menü · Speichern · Laden','Esc']])add('<div class="row"><span>'+a+'</span><kbd>'+b+'</kbd></div>');
 add('<p>Der Blitz lädt sich mit der Zeit und bei Treffern auf. Der Supermodus verdoppelt 10 Sekunden lang deinen Schaden und halbiert erlittenen Schaden. Am Touchscreen ziehst du zum Laufen und tippst zum Angreifen auf einen Gegner oder ein Symbol. Q zielt automatisch. Beute sammelst du von selbst auf.</p>');
 btn('Zurück zum Spiel',closeMenu)
 }
}
$('#pause').onclick=()=>dialog('pause');$('#help').onclick=()=>dialog('help');
window.addEventListener('keydown',e=>{
 const k=e.code;
 if(['Space','ArrowLeft','ArrowUp','ArrowDown','ArrowRight'].includes(k))e.preventDefault();
 if(e.repeat)return;
 if((k==='Escape'||k==='KeyP')&&['store','load','replace','new'].includes(menu)){dialog('pause');return}
 if(!menu&&['Equal','NumpadAdd','BracketRight','Minus','NumpadSubtract','Slash'].includes(k)){zoomBy(['Minus','NumpadSubtract','Slash'].includes(k)?-.1:.1);return}
 if(k==='KeyI'||k==='KeyM'){
 let tab=k==='KeyI'?'gear':'map';if(menu===tab)closeMenu();else if((!menu||menu==='gear'||menu==='map')&&(outside||tab!=='map'))dialog(tab);return
 }
 if(k==='KeyF'&&!menu){awaken();return}
 if(['Escape','KeyP','KeyH'].includes(k)){
 if(['help','pause','gear','map','gate','new'].includes(menu))closeMenu();else if(!menu)dialog(k==='KeyH'?'help':'pause');return
 }
 if(menu)return;
 if(!['KeyW','KeyS','KeyA','KeyD','ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Space','KeyQ','KeyR','KeyE','ShiftLeft','ShiftRight'].includes(k))return;
 active=true;keys.add(k);
 let i={Space:0,KeyQ:1,KeyE:2,ShiftLeft:2,ShiftRight:2,KeyR:3}[k];if(i!==undefined)cast(i)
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
function zone(){let x=player.x/K,y=player.y/K;if(chapter===2)return outside?zones[(y<320?0:y<634?3:6)+(x<514?0:x<1023?1:2)]:'Reaktorkern';return outside?zones[(y<264?0:y<631?3:6)+(x<507?0:x<1040?1:2)]:'Runenarena'}
let gate=spot(1342,157),well=spot(809,830);
let sigils=[spot(318,183),spot(830,153),spot(1317,795)];
let chests=[[689,478,3],[841,406,6],[373,473,1],[263,769,4],[777,802,7],[1395,468,2],[365,157,8],[795,181,5],[1253,840,9],[1190,198,10]].map(([x,y,item])=>({...spot(x,y),item}));
let mobs=[[702,414,0],[863,474,0],[595,441,0],[469,486,1],[351,509,0],[374,543,0],[297,727,0],[265,805,1],[398,778,0],[474,181,0],[293,187,1],[358,202,0],[325,153,0],[734,323,0],[806,160,1],[851,174,0],[874,143,0],[999,464,1],[1126,427,0],[1339,494,0],[1393,442,1],[1312,429,0],[1160,598,1],[1285,768,1],[1314,831,0],[1360,779,0],[1261,815,0],[1074,795,0],[1240,248,0],[1265,196,1],[1310,164,0],[1157,200,0],[1199,163,1]];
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
 chapter=stage;({zones,gate,well,sigils,chests,mobs,field}=stage===2?nexus:baseWorld);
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
 let start=prev||spot(768,474);
 player.superT=0;player.cd.fill(0);player.charge=Math.max(50,player.charge);
 returnWorld(start.x,start.y);equip(player.slots[0]);toast('Level '+chapter+' · '+zone())
}
function openArena(){
 if(chapter===1){startWave();return}
 transition=0;packWait=0;shots=[];hazards=[];laser=2.5;
 const formations=[[[288,400,0],[1141,497,0],[819,300,1],[520,657,0]],[[300,409,1],[1183,555,1],[873,356,0],[639,680,0],[966,656,0]],[[325,462,0],[1078,380,0],[1091,636,1],[420,667,1],[770,293,0]],[[840,354,2],[344,515,1],[1180,484,1]]];
 packs=[[[0,0,1]],[[0,1,1,0]],[[1,0,1,0],[0,0,1]],[]][wave-1];
 for(let [x,y,t] of formations[wave-1])spawn(t,x,y);
 $('#wave').textContent=wave===4?'Vektor-Null':'Welle '+wave+' / 4'
}
function fields(dt){
 if(chapter!==2||outside||menu)return;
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
 if(chapter===2)neonNav(c,poly);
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
 ['Sternenbruch',0,225,saber]
];
const names=['Waffen','Rüstungen','Amulette'];
const effects=i=>gear[i][1]===0?gear[i][2]+' Grundschaden':gear[i][1]===1?gear[i][2]+' % Schutz':(i===6||i===8||i===18?'+'+gear[i][2]+' % Tempo':'+'+gear[i][2]+' Feuerschaden');
const hitPower=()=>player.damage-27+gear[player.slots[0]][2];
const firePower=()=>player.magic+([7,9,15].includes(player.slots[2])?gear[player.slots[2]][2]:0);
const speed=()=>[6,8,18].includes(player.slots[2])?1+gear[player.slots[2]][2]/100:1;
const protection=()=>gear[player.slots[1]][2];
const filters=['none','hue-rotate(15deg) saturate(2)','sepia(1) saturate(5) hue-rotate(320deg)','none','hue-rotate(135deg)','hue-rotate(55deg) saturate(2)','none','none','hue-rotate(32deg)','hue-rotate(110deg)','hue-rotate(74deg) saturate(3)','sepia(1) saturate(6)','none','hue-rotate(70deg)','hue-rotate(112deg)','hue-rotate(190deg)','hue-rotate(120deg)','hue-rotate(145deg)','hue-rotate(180deg)','hue-rotate(98deg) saturate(2)'];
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
 active=false;player.walking=false;player.dash=player.attack=0;
 player.inv=Math.max(.6,player.inv);player.hit=0;
 fx=[];notice=0;shake=0;closeMenu();resize();
 equip(player.slots[0]);
 if(!outside)$('#wave').textContent=wave===4?(chapter===2?'Vektor-Null':'Runenkönig'):'Welle '+wave+' / 4';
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
 if(!d||d.version!==3||![1,2].includes(d.chapter)||!validStage(d)||!d.progress||!Object.values(d.progress).every(validStage)||!ints(d.found,gear.length)||!num(d.kills)||!num(d.worldKills)||typeof d.outside!=='boolean'||![1,2,3,4].includes(d.wave)||!num(d.zoom)||d.zoom<.6||d.zoom>1.5)return false;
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
 if(outside&&(chapter===2||won))btn(chapter===1?'Level 2 · Neon Nexus':'Zurück zu Level 1',()=>switchWorld(chapter===1?2:1)).className='wide primary';
 if(!outside)btn('Arena verlassen',()=>returnWorld(gate.x,gate.y+K*54)).className='wide';
 btn('Spielhilfe',()=>dialog('help'));
 add('<div class="notes">'+(saved?'Automatisch im Browser gespeichert':'Lokaler Speicher nicht verfügbar. Exportiere deinen Spielstand.')+'</div>')
 }else if(which==='new'){
 add('<p>Wähle deinen Einstieg. Nur der automatische Speicherstand wird ersetzt. Die drei manuellen Plätze bleiben erhalten.</p>');
 btn('Level 1 · Schattenhain<small>Beginne die Reise mit der Pulsrüstung.</small>',()=>reset(true)).className='wide primary';
 btn('Level 2 · Neon Nexus<small>Direktstart mit Königsbrecher und verstärkter Rüstung.</small>',()=>{reset(true);switchWorld(2,true)}).className='wide';
 btn('Abbrechen',()=>dialog('pause'))
 }else if(which==='replace'){
 add('<p>Den bisherigen Spielstand auf Platz '+choice+' überschreiben?</p>');
 btn('Abbrechen',()=>dialog('store'));btn('Überschreiben',()=>saveSlot(choice)).className='danger'
 }else{
 const storing=which==='store';
 for(let i=storing?1:0;i<4;i++){
 let data=read(i),row=document.createElement('div');row.className='saveRow';panel.append(row);
 let t=document.createElement('span');t.textContent=i?'Platz '+i:'Automatisch';row.append(t);
 let small=document.createElement('small');small.textContent=data?'Level '+data.chapter+' · '+(data.outside?'Welt':'Welle '+data.wave)+' · '+new Date(data.stamp).toLocaleString('de-DE',{dateStyle:'short',timeStyle:'short'}):'Leer';t.append(small);
 let b=btn(storing?'Speichern':'Laden',()=>{if(!storing){restore(data);return}if(data){choice=i;dialog('replace')}else saveSlot(i)});
 b.disabled=!data&&!storing;row.append(b)
 }
 if(serialMessage){add('<div class="message">'+serialMessage+'</div>');serialMessage=''}
 add('<div class="notes">Die Plätze gehören zu diesem Browser. Mit einer Datei kannst du deinen Stand auf ein anderes Gerät mitnehmen.</div>');
 btn(storing?'Datei exportieren':'Datei laden',storing?exportFile:importFile);btn('Zurück',()=>dialog('pause'))
 }
}

function returnWorld(x,y){
 outside=true;player.x=x;player.y=y;wave=storedWave;gateLock=false;
 player.hp=player.max;player.mp=80;player.inv=1;player.dash=player.attack=player.hit=0;
 enemies=[];items=[];shots=[];fx=[];active=false;closeMenu();notice=0;
 mobs.forEach(([u,v,type],id)=>{
 if(cleared.includes(id))return;
 spawn(type,u*K,v*K);const m=enemies.at(-1);m.id=id;m.home=spot(u,v);m.hp=m.max=chapter===2?(won?485:340)+(type?12:0):(won?170:0)+(u>1050||v<265?102:62)+(type?10:0)
 });
 resize();hud();save()
}
function enterArena(){
 save();outside=false;wave=storedWave;player.x=764;player.y=542;player.hp=player.max;player.mp=80;player.inv=1;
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
 toast(chapter===2?(flags.length===3?'Sternentor geöffnet!':'Energieknoten '+flags.length+' / 3'):flags.length===3?'Alle Siegel vereint! Reise zur Glutfeste.':'Siegel gefunden · '+flags.length+' / 3');notice=3
 }});
 if(distance(well,p)<84&&p.hp<p.max){p.hp=p.max;toast(chapter===2?'Regeneration abgeschlossen':'Der Dorfbrunnen heilt dich.')}
 if(distance(p,gate)>145)gateLock=false;
 if(distance(p,gate)<95&&!gateLock){gateLock=true;if(flags.length<3)toast(chapter===2?'Aktiviere die drei Energieknoten.':'Finde die drei Siegel auf der Weltkarte (M).');else dialog('gate')}
 if((saveTime+=dt)>3){saveTime=0;save()}
 if(won&&cleared.length>mobs.length-5){
 for(let id of [...cleared]){let [x,y,t]=mobs[id];if(distance(p,spot(x,y))<1150)continue;
 cleared=cleared.filter(i=>i!==id);spawn(t,x*K,y*K);let m=enemies.at(-1);m.id=id;m.hp=m.max=chapter===2?485:280;m.home=spot(x,y)}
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
 ctx.imageSmoothingEnabled=false;ctx.fillStyle=chapter===2?'#07182c17':'#081e3b40';ctx.fillRect(CX,CY,W/S,H/S);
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
 ctx.drawImage(stone,s.x-26,y,52,76);label(chapter===2?'Energieknoten':'Siegel',s.x,y-14,21,'#adffff')
 });
 if(seen(gate)){
 let c=flags.length===3?'#ffc135':'#e05539';
 glow(gate.x,gate.y-24,112,c+'8b');ellipse(gate.x,gate.y,66,34,c+'56',c,4);
 label(flags.length===3?(chapter===2?'Zum Reaktorkern':'Zur Runenarena'):(chapter===2?'Knoten ':'Siegel ')+flags.length+' / 3',gate.x,gate.y-69,24,'#ffe19f')
 }
 if(seen(well)){ellipse(well.x,well.y,43,21,'#1cfbd854','#8afff8',2);label(chapter===2?'Regenerator':'Heilbrunnen',well.x,well.y-94,21,'#a9fff5')}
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
 (chapter===2?[[254,112],[770,87],[1266,115],[269,402],[768,403],[1278,402],[260,717],[774,740],[1253,731]]:[[324,102],[813,72],[1320,68],[297,371],[755,362],[1316,370],[278,687],[761,695],[1318,692]]).forEach(([x,y],i)=>{c.strokeText(zones[i],x,y);c.fillText(zones[i],x,y)})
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
 $('#wave').textContent=chapter===2?(won?'Nexus befreit':flags.length===3?'Zum Sternentor ↑':'Energieknoten '+flags.length+' / 3'):won?'Runenkönig besiegt':flags.length===3?'Zur Glutfeste ↗':'Siegel '+flags.length+' / 3';
 if(clock-lastMap>.12){mapView($('#mini canvas').getContext('2d'),false);lastMap=clock}
 }
 $('#waymark').hidden=!waypoint||notice>0||!!menu;
 if(waypoint)$('#waymark').textContent='Ziel · '+Math.ceil(distance(p,waypoint)/30)+' m';
}
function extraMenu(which,add,btn){
 let p=player;
 if(which==='gear'){
 add('<div class="stats">Hieb '+hitPower()+' &nbsp; ◆ &nbsp; Feuer '+firePower()+' &nbsp; ◆ &nbsp; Schutz '+protection()+' %</div>');
 add('<div class="notes">'+p.slots.map((v,i)=>v===null?'Kein Amulett':gear[v][0]).join(' · ')+'</div>');
 let tabs=document.createElement('div');tabs.className='tabs';panel.append(tabs);
 names.forEach((n,i)=>{const b=btn(n,()=>{gearTab=i;dialog("gear")});if(i===gearTab)b.className='chosen';tabs.append(b)});
 let choices=found.filter(i=>gear[i][1]===gearTab);
 if(!choices.length)add('<p>Öffne goldene Truhen, um Ausrüstung zu finden.</p>');
 for(let i of choices){
 const on=p.slots.includes(i),b=btn('<span>'+gear[i][0]+'<small>'+effects(i)+'</small></span><em>'+(on?'Angelegt':'Anlegen')+'</em>',()=>{equip(i);dialog('gear')});
 b.className='option'+(on?' equipped':'');b.disabled=on;b.prepend(gearIcon(i))
 }
 add('<div class="notes">'+p.gold+' Gold · '+p.pots+' Heiltränke · '+chests.filter(o=>found.includes(o.item)).length+' / '+chests.length+' Truhen</div>');
 let buy=btn('Trank kaufen · 40 Gold',()=>{if(p.gold>=40){p.pots++;p.gold-=40;save();dialog('gear')}});buy.disabled=p.gold<40;buy.style.opacity=buy.disabled?.52:1;
 btn('Weiter',closeMenu)
 }else if(which==='map'){
 add('<div class="notes">Wähle ein Ziel auf der Karte. Dein Ritter läuft dorthin. Mit WASD oder dem Stick übernimmst du wieder.</div><canvas id="bigMap" width="1536" height="1024"></canvas>');
 let a=$('#bigMap');mapView(a.getContext('2d'),true);
 a.onclick=e=>{let r=a.getBoundingClientRect(),to=spot(1536*(e.clientX-r.left)/r.width,1024*(e.clientY-r.top)/r.height);
 let pick=[...sigils,gate,...chests,well].filter(o=>distance(o,to)<150).sort((a,b)=>distance(a,to)-distance(b,to))[0];
 closeMenu();travel(pick||to)};
 add('<div class="notes"><b style="color:#fff">● Du</b> &nbsp; <b style="color:#65ffff">◆ '+(chapter===2?'Knoten':'Siegel')+' '+flags.length+'/3</b> &nbsp; <b style="color:#ffbf40">■ Truhe</b> &nbsp; <b style="color:#ff8268">◆ '+(chapter===2?'Sternentor':'Festung')+'</b> &nbsp; <b style="color:#84ffa0">● '+(chapter===2?'Regenerator':'Heilbrunnen')+'</b></div>');
 btn('Zurück',closeMenu)
 }else if(which==='gate'){
 add(chapter===2?'<p>Vektor-Null bewacht den Reaktorkern. Überstehe vier Wellen und weiche den pinken Laserfeldern aus.</p>':'<p>Die drei Siegel öffnen die Runenarena. Besiege den Runenkönig in Welle 4 und erhalte die Klinge Königsbrecher.</p>');
 btn('Welle '+storedWave+' starten',enterArena);btn('Hierbleiben',closeMenu)
 }else if(which==='loss'){
 add('<p>Deine Ausrüstung, Siegel und Fortschritte bleiben erhalten.</p>');
 if(!outside)btn('Welle wiederholen',enterArena);
 btn(chapter===2?'Zum Regenerator':'Zurück ins Dorf',()=>returnWorld(well.x,well.y))
 }else if(which==='win'){
 const id=chapter===2?19:11;
 add(chapter===2?'<p>Vektor-Null wurde abgeschaltet. Die neun Plattformen sind wieder frei.</p>':'<p>Die Festung ist gefallen. Nimm deine Ausrüstung mit in den Neon Nexus.</p>');
 const b=btn('<span>'+gear[id][0]+'<small>'+gear[id][2]+' Grundschaden · Angelegt</small></span>',()=>{});b.disabled=true;b.className='option equipped';b.prepend(gearIcon(id));
 if(chapter===1)btn('Level 2 starten',()=>switchWorld(2)).className='wide primary';
 else btn('Zurück zu Level 1',()=>switchWorld(1));
 btn('Welt weiter erkunden',()=>returnWorld(gate.x,gate.y+K*54))
 }
}
$('#mini').onclick=()=>dialog('map');$('#gear').onclick=()=>dialog('gear');$('#boost').onclick=awaken;
$('#boost').onmouseenter=()=>{$('#tip').textContent='Supermodus · 10 Sekunden doppelter Schaden und halber erlittener Schaden';$('#tip').hidden=false};
$('#boost').onmouseleave=()=>$('#tip').hidden=true;
window.addEventListener('pagehide',save);

portraitDraw();future.src=sectorImage;core.src=coreImage;field.src=regionImage;bg.src=atlas;
Promise.all([field.decode(),bg.decode(),future.decode(),core.decode()]).then(()=>{reset();requestAnimationFrame(frame)});
