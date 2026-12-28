
(async()=>{const root=document.getElementById("sudachi"),screen=root.querySelector('canvas'),g=screen.getContext('2d');function crisp(a,w){let b=a.slice(),s=w*4;for(let i=s+4;i<a.length-s-4;i+=4){if(!a[i+3]||i%s<4||i%s>=s-4)continue;for(let j=0;j<3;j++){let k=i+j,v=b[k],d=0;for(let m of [-s,s,-4,4])if(b[i+m+3])d+=v-b[k+m];a[k]=v+Math.max(-21,Math.min(21,d*.15))}}}function surface(w,h){let c=document.createElement('canvas');c.width=w;c.height=h;return c}
const paths=["backgrounds/nest.png","backgrounds/title.png","backgrounds/tree.png","backgrounds/grass.png","backgrounds/log.png","backgrounds/flowers.png","backgrounds/branch1.png","backgrounds/branch2.png","backgrounds/branch3.png","birds/chick1.png","birds/chick2.png","birds/chick3.png","birds/chick4.png","birds/cuckoo.png","insects/sprites.png"];
const assets=await Promise.all(paths.map(path=>new Promise((resolve,reject)=>{
 const img=new Image();
 img.onload=()=>{const c=surface(img.width,img.height);c.getContext('2d').drawImage(img,0,0);resolve(c)};
 img.onerror=()=>reject(Error(path));
 img.src=path
})));
const images=assets.slice(0,5).concat(assets.slice(9,13));images[49]=assets[5];
document.getElementById('load').hidden=true;
const low=surface(208,156),p=low.getContext('2d');g.imageSmoothingEnabled=false;const types=[
['クロアリ',12,1,7],['アオムシ',25,1,2],['ナナホシテントウ',15,1,5],['ショウリョウバッタ',31,2,14],['コクワガタ',42,3,3],['モンシロチョウ',23,2,11],['ゴマダラカミキリ',37,2,6],['ヤマトタマムシ',34,4,8],['ナナフシ',32,3,1],['オオムラサキ',45,4,15],['コノハムシ',38,3,0],['ムラサキシャチホコ',24,3,0],["カブトムシ",49,4,3],["ノコギリクワガタ",43,3,4],["アオハナムグリ",24,2,7],["アブラゼミ",39,2,2],["トラカミキリ",25,3,8],["ナミアゲハ",38,3,16],["クロアゲハ",42,4,17],["キタキチョウ",21,2,13],["ヤマトシジミ",15,2,18],["ツマグロヒョウモン",32,3,15],["ミツバチ",16,2,17],["ホソヒラタアブ",14,2,21],["イエバエ",10,1,24],["アキアカネ",28,3,22],["オオカマキリ",44,3,4],["エンマコオロギ",26,2,13],["ツユムシ",23,2,10],["アオクサカメムシ",19,1,6],["ホシカメムシ",15,2,9],["ハンミョウ",22,4,23],["ハナカマキリ",39,4,0.23],["コノハチョウ",34,4,0.35],["カレハカマキリ",40,4,0.28],["クツワムシ",34,3,0.55],["キノカワガ",26,3,0.12],["エゾシロチョウ",27,3,12],["モンキチョウ",22,2,15],["アカタテハ",30,3,17],["アオスジアゲハ",33,4,22],["イチモンジセセリ",17,2,24],["マルハナバチ",24,2,15],["クマバチ",31,3,19],["アシナガバチ",22,3,16],["キンバエ",11,2,25],["シオカラトンボ",29,3,23],["ルリハムシ",12,2,6],["ベニカミキリ",21,3,9],["ジュウシホシテントウ",11,2,7],["ハサミムシ",18,2,11],["キアゲハの幼虫",32,3,2],["トビズムカデ",43,3,15],["アオズムカデ",38,3,14],["アカズムカデ",35,3,12],["アカムカデ",30,2,13],["アオムカデ",42,4,17],["イシムカデ",16,1,11],["オオイシムカデ",22,2,13],["ジムカデ",20,2,6],["ツチムカデ",22,2,8],["ゲジ",24,3,27],["ジョロウグモ",23,2,3],["アカオニグモ",19,3,4],["オニグモ",23,2,4],["ワキグロサツマノミダマシ",14,3,5],["コガネグモ",26,3,5],["アシダカグモ",34,3,25],["ウヅキコモリグモ",12,2,16],["アダンソンハエトリ",10,2,15],["ネコハエトリ",14,2,17],["ワカバグモ",15,3,8],["アズチグモ",12,3,3],["ハナグモ",11,2,4],["トゲグモ",13,4,4],["シロカネグモ",15,3,7],["キシノウエトタテグモ",18,4,9],["コガネムシ",23,2,6],["ドウガネブイブイ",24,2,5],["マメコガネ",15,1,7],["クロオサムシ",27,2,12],["マイマイカブリ",34,3,11],["ルリボシカミキリ",27,4,8],["ベニボシカミキリ",25,4,7],["オオゾウムシ",24,2,4],["コフキゾウムシ",9,2,5],["フタホシテントウ",9,2,9],["キタテハ",28,2,14],["スジグロシロチョウ",25,2,13],["ジャノメチョウ",26,3,16],["コミスジ",26,3,15],["ミドリシジミ",21,4,17],["アオモンイトトンボ",20,2,18],["ナツアカネ",26,3,22],["オニヤンマ",46,4,25],["クサカゲロウ",18,2,10],["コカマキリ",33,2,4],["トノサマバッタ",29,2,16],["オンブバッタ",20,1,11],["ツヅレサセコオロギ",18,2,13],["クサギカメムシ",17,1,6],["アカヤマアリ",9,1,10]];types.push(['ヤママユガ',53,5,9],['ヘラクレスオオカブト',60,5,3],['ジンメンカメムシ',24,5,5]);types.push(['トビモンオオエダシャク',27,4,0],['ミノムシ',18,2,0],['シャクトリムシ',20,2,1],['クワエダシャク（幼虫）',23,3,0]);for(const k of [2,4,6,7,12,13,14,16,29,30,31,47,48,49,52,53,54,55,56,57,58,59,60,77,78,79,80,81,82,83,84,85,86,100,103,104])types[k][1]=Math.round(types[k][1]*.75);
for(const k of [1,51,105,106,107,108])types[k][1]=Math.round(types[k][1]*1.5);
const pools={6:[105,106,107,108,8,33,11,10],2:[0,0,1,1,2,4,6,6,7,8,12,13,14,15,15,16,22,24,29,30,33,36,36,47,48,49,51],3:[0,1,1,2,3,3,5,5,9,10,10,10,10,11,14,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,33,34,35,38,41,44,45,46,49,51],4:[0,0,1,4,4,6,6,7,8,11,12,13,14,16,23,24,27,30,31,33,34,34,36,45,47,48,50,50],5:[5,5,9,17,18,19,20,21,22,22,22,22,23,25,32,32,32,32,32,37,38,39,40,41,42,43,44,46,49,51]};
for(let n of [2,3,4,5])pools[n]=pools[n].filter(k=>k!==33);
pools[2].push(52,53,61,62,63,64,65,66,67,69,70,75,77,78,79,80,81,82,83,84,85,86,95,100,101);
pools[3].push(52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,80,81,85,86,89,92,93,94,95,96,97,98,99,100,101,10,10,10);
pools[4].push(52,52,53,53,54,55,56,57,58,59,60,61,61,64,67,68,69,70,76,77,78,79,80,81,82,83,84,99,101);
pools[5].push(65,69,70,71,72,72,73,73,74,75,77,79,82,83,85,86,87,88,89,90,91,92,93,94,95,96,97,98,101,32,32,22,22);
const activeBugs=types.map((_,i)=>i).filter(i=>i<71||i>74);
for(const key of Object.keys(pools))pools[key]=pools[key].filter(i=>activeBugs.includes(i));
const bookPages=Math.ceil(activeBugs.length/12);
const rand=Math.random,choose=a=>a[Math.floor(rand()*a.length)],clamp=(v,a,b)=>Math.min(b,Math.max(a,v));const serif='"Yu Mincho","Hiragino Mincho ProN","Noto Serif JP",serif',sans='"Yu Gothic","Hiragino Kaku Gothic ProN",sans-serif';let book={},record={};try{book=JSON.parse(localStorage.getItem('summerNestBook2')||'{}')||{}}catch{}let skins=[],scene='home',pause=false,t=0,clock=150,hunger=100,food=0,score=0,bag=[],sel=0,nest=[],bugs=[],raid=0,note='',life=0,ending='',zones=[],mx=-9,my=-9,prev=0;const need=60;let ac,step=0,next=0,vol=[30,60],mix=null;
try{let a=JSON.parse(localStorage.getItem('nest-volume'));if(Array.isArray(a)&&a.length===2&&a.every(v=>Number.isFinite(v)&&v>=0&&v<=100))vol=a}catch{}
function unlock(){try{if(!ac){ac=new window.AudioContext();master=ac.createGain();master.connect(ac.destination)}if(ac.state==='suspended')ac.resume().catch(()=>{})}catch{}}
function tone(n,start,d,ch,power){
if(!ac||document.hidden)return;
let level=(draft&&mix?mix:vol)[ch]/100;if(!level)return;
let o=ac.createOscillator(),v=ac.createGain(),a=start+ac.currentTime;
o.frequency.value=440*2**((n-69)/12);o.type=ch?'sine':'triangle';
v.gain.setValueAtTime(0,a);v.gain.linearRampToValueAtTime(level*power,a+.018);v.gain.exponentialRampToValueAtTime(.0001,a+d);
o.connect(v);v.connect(master);o.start(a);o.stop(a+d+.02)
}
function se(...notes){notes.forEach((n,i)=>tone(n,i*.085,.26,1,.16))}
let outdoors=null,lastLevel=-1,birdAt=0;
let evening=false,sunset=0,frogAt=0,dayBugs=null;
const duskSources=new Set();
function resetEvening(){
 stopField();fieldTime=0;evening=false;sunset=0;
 for(let src of duskSources){try{src.stop()}catch{}}
 duskSources.clear();
 if(dayBugs)dayBugs.gain.setTargetAtTime(1,ac.currentTime,.3)
}
function eveningStep(dt){
 if(typeof scene!=='number'||pause||draft)return;
 if(!evening&&clock<=60&&clock>0){
 evening=true;frogAt=t+3+rand()*3;

 }
 if(evening){fieldTime+=dt;sunset=Math.min(1,sunset+dt/15)}
}
function eveningLight(){
 if(!sunset||typeof scene!=='number')return;
 let k=(2/3)*sunset*sunset*(3-2*sunset);
 g.save();
 let glow=g.createLinearGradient(145,0,450,624);
 glow.addColorStop(0,'rgba(255,155,56,.30)');glow.addColorStop(.54,'rgba(248,108,60,.16)');glow.addColorStop(1,'rgba(83,48,118,.20)');
 g.globalAlpha=k;g.fillStyle=glow;g.fillRect(0,0,832,624);
 g.globalCompositeOperation='soft-light';g.fillStyle='#ff985b';g.globalAlpha=.38*k;g.fillRect(0,0,832,624);g.restore()
}
let fieldTime=0,fieldBus=null,fieldBuffers=null,fieldPlaying=[],fieldLoading=false;
function loadField(){
 if(fieldBuffers||fieldLoading||!ac)return;
 fieldLoading=true;
 window.prepareEveningAudio(ac).then(buffers=>{fieldBuffers=buffers}).catch(e=>{console.warn(e);fieldLoading=false})
}
function stopField(){
 for(const src of fieldPlaying){try{src.stop()}catch{}}
 fieldPlaying=[];
 if(fieldBus)fieldBus.disconnect();
 fieldBus=null
}
function playField(level){
 if(!level||pause||draft||document.hidden){stopField();return}
 if(!fieldBuffers)return;
 if(!fieldBus){
  fieldBus=ac.createGain();fieldBus.gain.value=0;fieldBus.connect(outdoors);
  fieldBuffers.forEach((buf,i)=>{
   let src=ac.createBufferSource(),gain=ac.createGain();
   src.buffer=buf;src.loop=true;gain.gain.value=i?.44:.56;
   src.connect(gain);gain.connect(fieldBus);src.start(0,fieldTime%buf.duration);
   fieldPlaying.push(src)
  })
 }
 const x=Math.min(1,fieldTime/20);
 fieldBus.gain.setTargetAtTime(x*x*(3-2*x),ac.currentTime,.045)
}
function raidStep(dt){
 let own=nest.filter(b=>b&&!b.special&&b.egg>0);
 if(!own.length)return dt;
 let eligible=Math.min(dt,Math.max(...own.map(b=>b.egg)));
 return dt+.5*eligible
}
function duskCall(frog){
 
 const rate=24000,pi=2*Math.PI,n=frog?1+Math.floor(rand()*3):9+Math.floor(rand()*4);
 let pitch=frog?270+rand()*100:2830+rand()*310;
 let buf=ac.createBuffer(1,rate*5,rate),d=buf.getChannelData(0),at=0;
 for(let j=0;j<n;j++){
 let f=j/n,len=frog?.24+rand()*.13:.19+.065*f,phase=0;
 for(let i=0;i<rate*len;i++){
 let x=i/rate,u=x/len,noise=rand()*2-1;
 if(frog){
 phase+=pi*pitch*(.82+.4*Math.sin(Math.PI*u)-.18*u+.035*noise)/rate;
 let pulse=.35+.65*(.5+.5*Math.sin(215*x))**2;
 d[at+i]+=.035*Math.sin(Math.PI*u)*pulse*(.67*Math.sin(phase)+.48*Math.sin(2*phase)+.25*Math.sin(3*phase)+.12*noise)
 }else{
 let buzz=.58+.42*Math.sin(2*Math.PI*(104*x+1.5*x*x));
 phase+=pi*pitch*(1.02+.075*Math.sin(Math.PI*Math.sqrt(u))-.12*u-.105*f+.015*noise)/rate;
 let env=Math.min(1,u*13)*(1-u)**1.35*(.55+.45*Math.sin(Math.PI*f));
 d[at+i]+=.098*env*buzz*(Math.sin(phase)+.36*Math.sin(phase*1.26)+.15*noise)
 }
 }
 at+=Math.floor(rate*(frog?len+.09+rand()*.12:.215+.125*f*f))
 }
 let src=ac.createBufferSource();src.buffer=buf;src.connect(outdoors);duskSources.add(src);
 src.onended=()=>{duskSources.delete(src);src.disconnect()};src.start()
}
function duskSounds(level){
 if(typeof scene==="number"&&!fieldBuffers&&!fieldLoading)loadField();
 if(!evening||typeof scene!=='number'){if(evening||duskSources.size)resetEvening();return}
 if(dayBugs&&dayBugs.gain.value>.36)dayBugs.gain.setTargetAtTime(.34,ac.currentTime,.65);
 playField(level);
 if(!level||pause||draft)return;
 if(t>=frogAt){duskCall(true);frogAt=t+8+rand()*9}
}
function soundscape(){
if(!ac||ac.state!=='running')return;
let level=document.hidden||pause&&!draft?0:(draft&&mix?mix:vol)[0]/100;
if(!outdoors&&level){
outdoors=ac.createGain();outdoors.gain.value=0;outdoors.connect(master);
let rate=22050,pi=Math.PI*2;
for(let layer=0;layer<2;layer++){
let dur=layer?11:7,buf=ac.createBuffer(2,dur*rate,rate);
for(let ch=0;ch<2;ch++){
let d=buf.getChannelData(ch),low=0,slow=0,phase=0;
for(let i=0;i<d.length;i++){
let u=i/rate,z=rand()*2-1;
low+=.29*(z-low);slow+=.055*(low-slow);
if(layer){
let x=u-.65*ch,env=Math.max(0,Math.sin(pi*u/dur))**2;
let pulse=(.5+.5*Math.sin(2.95*x+Math.sin(1.7*x)))**2;
phase+=pi*(3620+ch*487+135*pulse+48*Math.sin(18*x)+260*z)/rate;
let rasp=(.5+.5*Math.sin(590*x+3*Math.sin(12*x)))**3;
d[i]=env*(.25+.75*pulse)*(.2+.8*rasp)*(.044*Math.sin(phase)+.019*Math.sin(phase*1.85)+.026*z)
}else d[i]=(.19*low+.13*slow+.014*z)*(.86+.09*Math.sin(pi*u*3/dur)+.05*Math.sin(pi*u*11/dur+ch))
}
if(!layer)for(let j=0;j<660;j++){
let start=Math.floor(rand()*d.length),hz=330+rand()**2*1650,power=.009+.029*rand();
for(let i=0;i<1500;i++){
let t=i/rate;d[(start+i)%d.length]+=power*Math.sin(pi*hz*t*(1+1.25*t))*Math.min(1,i/56)*Math.exp(-68*t)
}}
}
let src=ac.createBufferSource();src.buffer=buf;src.loop=true;let gain=ac.createGain();gain.gain.value=layer?1:.53;if(layer)dayBugs=gain;src.connect(gain);gain.connect(outdoors);src.start()
}
birdAt=ac.currentTime+1.4
}
if(!outdoors)return;
if(level!==lastLevel){outdoors.gain.setTargetAtTime(level,ac.currentTime,.055);lastLevel=level}
duskSounds(level);if(!level||ac.currentTime<birdAt)return;
let at=ac.currentTime,f=1580+rand()*590,count=2+Math.floor(rand()*3);
for(let i=0;i<count;i++){
let o=ac.createOscillator(),a=ac.createGain(),len=.105+rand()*.125,k=f*(.9+rand()*.24);
o.frequency.setValueAtTime(k,at);
o.frequency.exponentialRampToValueAtTime(k*(i%2?.86:1.31),at+len*.56);
o.frequency.exponentialRampToValueAtTime(k*(i%2?1.23:.82),at+len);
a.gain.setValueAtTime(0,at);a.gain.linearRampToValueAtTime(.027,at+.028);a.gain.exponentialRampToValueAtTime(.0001,at+len);
o.connect(a);a.connect(outdoors);o.start(at);o.stop(at+len+.01);
at+=len+.04+rand()*.09
}
birdAt=at+4+rand()*6
}
function smallButterfly(k){return [5,19,20,41,88,89,90,91].includes(k)}
function speciesSpeed(k){
 const c=group(k);
 return (types[k][3]||.12)*(smallButterfly(k)?2.31:c===1||c===2?4.62:c===4?2:1)
}
function music(){soundscape();
if(!ac||document.hidden||ac.state!=='running'||pause&&!draft||ac.currentTime<next)return;
let chords=[[50,57,64,66],[47,54,62,66],[43,50,59,62],[45,52,59,64],[42,49,57,64],[47,54,62,69],[43,50,59,66],[45,52,61,64]];
let j=step%8,c=chords[Math.floor(step/8)%8];
tone(c[[0,1,2,3,1,2,3,2][j]],0,1.35,0,j===0?.16:.085);
let n=[74,0,78,81,0,76,0,0,0,73,74,0,78,0,0,0,71,0,74,0,81,0,78,76,0,0,73,0,69,0,0,0][step%32];
if(n)tone(n+(step%128>=64?-12:0),.02,1.6,0,.095);
step++;next=ac.currentTime+.37
}
function volume(i,label,y){
tx(label,210,y,21,'#fff6db',serif);
for(let sign of [-1,1])btn(sign===1?'＋':'−',sign===1?684:421,y-20,62,40,()=>{mix[i]=clamp(mix[i]+10*sign,0,100);if(i)se(79);else next=0});
tx(mix[i]+'％',584,y,22,'#ffe0a0')
}function notify(s,sec=2){note=s;life=sec}try{let log=null;if(log)for(let i=0;i<types.length;i++)book[i]=Math.max(book[i]||0,Number(log[i])||0)}catch{}for(let i in record)book[i]=Math.max(book[i]||0,record[i]);let draft=null;function persist(){}
function roll(late,r){
 if(late)return r<.10?0:r<.80?1:2;
 return r<.34?0:r<.90?1:2
}
let welcome=true,hard=false,selectedHard=false,boardHard=false;
try{hard=localStorage.getItem('nest-mode')==='hard'}catch{}
function modeName(v){return v?'ハード':'ノーマル'}
function options(){selectedHard=hard;mix=vol.slice();draft=true;life=0}
function settings(){
 wash('#0b160e99');
 box(48,39,736,546,'#112b23fa','#cfcca293',12);
 tx('設定',416,82,30,'#ffeec8',serif);
 tx('難易度',210,141,22,'#fff6db',serif);
 if(typeof scene==='number')tx(modeName(hard)+'（プレイ中は固定）',535,141,20);
 else{
 btn('ノーマル',340,117,188,48,()=>selectedHard=false,!selectedHard);
 btn('ハード',545,117,188,48,()=>selectedHard=true,selectedHard)
 }
 if(selectedHard)tx('托卵の確率が2倍になり、羽音が聞こえなくなります',416,192,18,'#ffdf9a');
 volume(0,'BGM・環境音',259);volume(1,'効果音・鳴き声',353);
 for(let i=0;i<2;i++){box(90,293+94*i,654,6,'#405847');if(mix[i])box(90,293+94*i,6.54*mix[i],6,'#f5cf80')}
 btn('キャンセル',93,470,286,59,()=>draft=null);
 btn('設定を保存',440,470,298,59,()=>{vol=mix.slice();if(typeof scene!=='number')hard=selectedHard;try{localStorage.setItem('nest-mode',hard?'hard':'normal')}catch{}try{localStorage.setItem('nest-volume',JSON.stringify(vol))}catch{}draft=null;persist()},true)
}
let camo=0,catches=0,wrong=0,missTrips=0,extra=0,seeRanks=false;
let pts=0,page=0,miss=0,flash=0,route=2;
const styles=['擬態','飛翔','ホバリング','跳躍','歩行'];
function group(k){if(k>=105)return 0;if(k===102)return 1;
if(k>=52){
if([71,72,73,74].includes(k))return 0;
if(k>=87&&k<=91||k===95)return 1;
if(k>=92&&k<=94)return 2;
if([69,70,97,98,99].includes(k))return 3;
return 4
}
if([8,10,11,32,33,34,35,36].includes(k))return 0;
if([5,9,17,18,19,20,21,37,38,39,40,41].includes(k))return 1;
if([22,23,24,25,42,43,44,45,46].includes(k))return 2;
if([3,27,28].includes(k))return 3;
return 4
}
function total(){return pts+camo+score*500-miss}
const catchPoints=[0,10,20,30,50,100];
function value(b){return catchPoints[types[b.k][2]]+(group(b.k)===0?30:0)}
let combo=0,emptyHits=0,dest=0,rank=0,ranks=[];
const boardURL="https://script.google.com/macros/s/AKfycbzyldgpoIRPG_7euAwAmDPArW9Y9b-X8ho3sfguwO76HfTHJxMMHG3hikttHd9TUXg/exec",shared=!!boardURL;
let boardMsg='',seq=0,lastRun=null;
function topRows(rows,k){return rows.slice().sort((a,b)=>b[k]-a[k]||b[1-k]-a[1-k]).slice(0,10)}
function keepBoth(rows){
 const ids=new Set(topRows(rows,0).concat(topRows(rows,1)).map(x=>x[2]));
 return rows.filter(x=>ids.has(x[2]))
}
let boardMode=0;
function qualifies(rows,run,k){return topRows(rows.concat([run]),k).some(x=>x[2]===run[2])}
try{for(const key of ['nest-local10','nest-top5'])localStorage.removeItem(key)}catch{}
function localRows(){try{return JSON.parse(localStorage.getItem((boardHard?'nest-fixed1-hard':'nest-fixed1'))||'[]')}catch{return []}}
async function board(row){
 if(!shared){
 let a=localRows();
 if(row&&!a.some(x=>x[2]===row[2])){a.push(row);a=keepBoth(a);localStorage.setItem((boardHard?'nest-fixed1-hard':'nest-fixed1'),JSON.stringify(a))}
 return a
 }
 const ctrl=new AbortController(),timer=setTimeout(()=>ctrl.abort(),25000);
 try{
 const res=await fetch(boardURL+'?dual=1&rules=fixed1&mode='+(boardHard?'hard':'normal'),{cache:'no-store',signal:ctrl.signal,...(row?{method:'POST',body:JSON.stringify(row)}:{})});
 if(!res.ok)throw Error();
 const payload=await res.json();
 if(payload?.rules!=='fixed1'||payload.mode!==(boardHard?'hard':'normal'))throw Error('old');
 const a=payload.records;
 if(!Array.isArray(a)||!a.every(x=>Array.isArray(x)&&Number.isSafeInteger(x[0])&&typeof x[3]==='string'))throw Error();
 return a.slice(0,20)
 }finally{clearTimeout(timer)}
}
let pendingName=null, saving=false;
const waiting=new Map();
function waitKey(){return 'nest-wait-v1-'+(shared?'online':'local')+(boardHard?'-hard':'-normal')}
function pendingRows(){
 const key=waitKey();
 if(!waiting.has(key)){
 let rows=[];
 try{rows=JSON.parse(localStorage.getItem(key)||'[]').filter(r=>Array.isArray(r)&&Number.isSafeInteger(r[0])&&Number.isSafeInteger(r[1])&&typeof r[2]==='string')}catch{}
 waiting.set(key,rows)
 }
 return waiting.get(key)
}
function savePending(rows){
 const key=waitKey();waiting.set(key,rows);
 try{localStorage.setItem(key,JSON.stringify(rows))}catch{}
}
function deferRun(run){
 savePending([...pendingRows().filter(r=>r[2]!==run[2]),run.slice(0,3)])
}
function reconcile(rows){
 const a=pendingRows(),b=a.filter(r=>!rows.some(x=>x[2]===r[2])&&(qualifies(rows,r,0)||qualifies(rows,r,1)));
 if(a.length!==b.length)savePending(b)
}
function askName(run,choices=null){
 if(pendingName)return;
 const form=document.createElement('form');
 form.style.cssText='position:fixed;z-index:2147483647;top:50%;left:50%;transform:translate(-50%,-50%);width:min(88vw,360px);max-height:88dvh;overflow:auto;box-sizing:border-box;padding:20px;text-align:center;color:#fff4d6;background:#12372e;border:2px solid #f7d48b;border-radius:15px;font:16px/1.6 sans-serif;box-shadow:0 0 0 150vmax #061610a8';
 form.innerHTML='<strong style="font-size:21px;color:#ffdc80">トップ10入り！　'+run[0]+' 点</strong><br><label>'+(shared?'全員に公開する':'この端末で使う')+'ニックネーム<input autocomplete="off" placeholder="10文字まで" style="display:block;width:100%;box-sizing:border-box;padding:10px;margin:12px 0;font:18px sans-serif;border-radius:6px"></label><div style="margin-bottom:12px">空欄の場合は匿名になります。</div><button type="submit" style="padding:10px 24px;background:#ffdc80;font-size:16px">登録する</button>';
 const field=form.querySelector('input');
 field.value=run[3]||'';
 if(choices){
 form.querySelector('strong').textContent=modeName(boardHard)+'・未登録の記録';
 const select=document.createElement('select');
 select.style.cssText='width:100%;padding:8px;margin:10px 0;font-size:16px';
 choices.forEach((r,i)=>select.add(new Option((i+1)+'　'+r[0]+' 点　'+r[1]+' 羽',i)));
 select.onchange=()=>{run=choices[select.selectedIndex]};
 form.insertBefore(select,form.querySelector('label'))
 }
 function close(){form.remove();pendingName=null}
 form.onsubmit=e=>{
 e.preventDefault();
 run[3]=Array.from(field.value.replace(/[\x00-\x1f\u202a-\u202e\u2066-\u2069]/g,'').trim()).slice(0,10).join('')||'匿名さん';
 close();refreshBoard(run)
 };
 pendingName=form;root.appendChild(form);field.focus()
}
async function refreshBoard(run){
 const token=++seq;rank=0;boardMsg='集計中…';ranks=[];
 try{
 const rows=await board();
 if(seq!==token)return;
 ranks=rows;boardMsg='';reconcile(rows);
 if(!run)return;
 if(!rows.some(x=>x[2]===run[2])){
 if(!qualifies(rows,run,0)&&!qualifies(rows,run,1)){if(run[3])boardMsg='現在はトップ10圏外です';return}
 boardMode=qualifies(rows,run,0)?0:1;
 if(!run[3]){boardMsg='名前入力待ち';askName(run);return}
 boardMsg='登録中…';saving=true;
 const updated=await board(run);if(seq!==token)return;
 ranks=updated;reconcile(updated);boardMsg=''
 }
 rank=ranks.findIndex(x=>x[2]===run[2])+1;
 if(!rank)boardMsg='登録結果を確認できません';
 else if(!topRows(ranks,boardMode).some(x=>x[2]===run[2]))boardMode=1-boardMode
 }catch(err){if(seq===token)boardMsg=err.message==='old'?'Apps Script の更新が必要です':saving?'登録に失敗':'ランキング取得に失敗'}
 finally{if(seq===token)saving=false}
}
function showBoard(end){
 let y=end?238:116,step=end?23:33;
 tx(end?modeName(hard)+' 上位10位':shared?'みんなの上位10位':'端末の上位10位',222,y,18,'#ffdf9a',serif);
 btn('合計ポイント',320,y-18,177,36,()=>boardMode=0,boardMode===0);
 btn('巣立ち羽数',509,y-18,174,36,()=>boardMode=1,boardMode===1);
 if(end&&boardMsg==='名前入力待ち'){btn('名前を入力',292,326,248,66,()=>askName(lastRun),true);return}
 if(boardMsg.includes('失敗')||boardMsg.includes('確認できません'))btn('再試行',345,y+step*5+23,142,40,()=>refreshBoard(end?lastRun:null));
 if(!ranks.length||boardMsg)tx(boardMsg||'まだ記録がありません',416,y+step*5,18);
 if(!boardMsg)topRows(ranks,boardMode).forEach(([points,count,id,name],j)=>{
 let yy=y+32+j*step,hi=end&&lastRun&&lastRun[2]===id,c=hi?'#1b3024':'#fff4d6';
 box(130,yy-step/2,572,step-2,hi?'#f4d58e':j%2?'#203c31':'#284638');
 tx(j+1+'位',174,yy,17,c);tx(name,335,yy,17,c);tx(boardMode?count+' 羽':points+' 点',517,yy,18,hi?c:'#ffdf9a');tx(boardMode?points+' 点':count+' 羽',640,yy,15,c)
 })
}
function finish(){stopField();
if(scene==='end')return;
ending=hunger<=0?'親鳥が力尽きました':'日が暮れました';se(69,64,62);scene='end';life=0;flash=0;
boardHard=hard;boardMode=0;lastRun=[total(),score,Date.now().toString(36)+'-'+Math.random().toString(36).slice(2)+'0000'];refreshBoard(lastRun);persist()
}
function results(){
wash('#10221ace');box(60,42,712,540,'#10281ff7','#e2cd9a99',14);
tx(ending,416,88,24,'#fff4d6',serif);
tx(total()+' 点',416,148,49,'#ffdc80',serif);
if(seeRanks)showBoard(true);
else{
 const lines=[
 ['巣立ち　'+score+' 羽','＋'+score*500+' 点'],
 ['捕食ポイント　'+catches+' 匹','＋'+pts+' 点'],
 ['擬態発見ボーナス　'+camo/30+' 匹','＋'+camo+' 点'],
 ['見逃し　'+miss/50+' 匹','−'+miss+' 点　−'+missTrips*3+' 秒'],
 ['お手付き　3連続 × '+wrong+' 回','−'+wrong*3+' 秒'],
 ['コンボボーナス　'+extra+' 回','＋'+extra+' 秒']
 ];
 lines.forEach(([label,v],i)=>{let y=212+40*i;
 box(109,y-18,614,36,i%2?'#203c31':'#284638');
 tx(label,275,y,19);tx(v,590,y,20,i===3||i===4?'#ffb49d':'#ffdf91')});
 if(boardMsg==='名前入力待ち')btn('名前を入力',306,437,220,46,()=>askName(lastRun),true);
 else if(boardMsg.includes('失敗')||boardMsg.includes('確認できません'))btn('登録状況を再確認',285,437,262,46,()=>refreshBoard(lastRun));
 else tx(boardMsg||(rank?'ランキングに入賞しました':''),416,460,18,'#ffdf91')
}
if(saving||pendingName)return;
btn('タイトルへ',92,502,202,54,()=>go('home'));btn(seeRanks?'得点内訳':'ランキング',306,502,220,54,()=>seeRanks=!seeRanks);btn('もう一度',538,502,202,54,start,true)
}
function stock(){
let pages=Math.max(1,Math.ceil(bag.length/3)),idx=Math.floor(sel/3);
function jump(d){sel=((idx+d+pages)%pages)*3}
if(pages>1){btn('‹',9,548,38,57,()=>jump(-1));btn('›',246,548,38,57,()=>jump(1))}
for(let j=0;j<3;j++){
let i=idx*3+j,x=51+65*j;
box(x,546,61,60,'#14281fe8',sel===i&&bag.length?'#ffdc7d':'#fff3ca77');
if(i<bag.length){box(x+3,549,55,54,sel===i?'#f6dfa2':'#c4c3a1');icon(skins[i]??bag[i],x+30,576);zone(x,546,61,60,()=>sel=i)}
}
shade('餌 '+bag.length+' 匹'+(bag.length?'　'+types[bag[sel]][0]+' ＋'+types[bag[sel]][1]:''),148,522,15);
if(pages>1)shade((idx+1)+' / '+pages,145,615,12)
}
function leave(n){
if(flash)return;
if(!bugs.length){go(n);return}
missTrips++;miss+=50*bugs.length;combo=0;dest=n;clock=Math.max(0,clock-3);flash=1;life=0;se(57,52)
}
function onward(){leave(route)}
function emptyClick(){combo=0;
if(++emptyHits<3)return;
wrong++;emptyHits=0;clock=Math.max(0,clock-3);se(57,52);
let msg='空振り３回　−３秒';
if(!clock){finish()}else notify(msg,1.5)
}
let biggest={};
function mergeSizes(m){
if(!m)return;
types.forEach((v,k)=>{if(Number.isFinite(m[k])&&m[k]>0&&m[k]<500)biggest[k]=Math.max(biggest[k]||0,m[k])})
}
try{mergeSizes(JSON.parse(localStorage.getItem('nest-mm')))}catch{}

const lengthMM=[10,28,7,56,32,48,31,34,85,91,73,25,65,53,17,44,17,80,105,40,27,65,14,10,7,66,82,29,33,14,9,20,65,49,64,52,41,68,47,60,78,36,16,22,19,11,86,6,15,5,15,48,115,90,85,55,105,24,38,42,56,33,22,15,21,10,23,27,8,7,10,12,8,7,9,10,14,21,22,11,26,42,24,20,22,5,5,54,52,52,49,37,33,62,125,19,53,51,35,19,16,7];
const coverage=[.67,.93,.72,.77,.9,.97,.85,.75,.71,.98,.82,.82,.9,.94,.73,.86,.81,.99,.98,.92,.80,1,.72,.75,.78,.98,.78,.72,.75,.73,.76,.66,.54,.67,.62,.62,.53,.60,.56,.53,.63,.52,.49,.55,.57,.50,.89,.56,.66,.42,.64,.72];
coverage.push(0.78,0.78,0.8,0.8,0.78,0.76,0.78,0.76,0.75,0.61,0.58,0.55,0.6,0.55,0.55,0.42,0.56,0.53,0.5,0.51,0.45,0.45,0.54,0.45,0.56,0.82,0.77,0.76,0.75,0.72,0.63,0.62,0.68,0.7,0.7,0.96,0.93,0.91,0.94,0.91,0.9,0.93,0.9,0.65,0.77,0.72,0.71,0.68,0.75,0.7);lengthMM.push(130,150,17);coverage.push(.96,.96,.77);function sizeFactor(r){return .91+.18*r}
function measureMM(base,f){return Math.round(base*f*10)/10}
function sizeLabel(i){
 const v=biggest[i];
 if(!v)return '未計測';
 const max=measureMM(lengthMM[i],sizeFactor(1-Number.EPSILON/2));
 return v.toFixed(1)+' mm'+(v===max?'　MAX':'')
}
function specimen(k,n){
let f=sizeFactor(rand()),mm=measureMM(k===32&&rand()<.23?35:lengthMM[k],f);
let span=coverage[k],width=n===3||n===5?mm*208/540:sizes[k]*span*f;
return {mm,size:Math.min(75,Math.max(3.5,width)/span)}
}
function ranking(){
wash('#10221ab8');box(100,24,632,544,'#112a22f7','#f7ecc491',14);
for(let i=0;i<2;i++)btn(modeName(!!i),220+i*202,36,190,45,()=>{if(boardHard!==!!i){boardHard=!!i;refreshBoard()}},boardHard===!!i);
showBoard(false);
const later=pendingRows();
if(later.length){
 btn('タイトルへ',130,480,210,58,()=>go('home'));
 btn('名前を入力（'+later.length+'件）',352,480,350,58,()=>{if(!saving&&boardMsg!=='集計中…')askName(later[0],later)},true)
}else btn('タイトルへ',295,480,242,58,()=>go('home'))
}
function reveal(){
if(!flash)return;
let on=Math.floor((1-flash)*6)%2===0;
for(let b of bugs){
g.beginPath();g.arc(b.x*4,b.y*4,Math.max(25,b.size*depth(b)*bugZoom(b)*2*(scene===3||scene===5?coverage[b.k]:1)+9),0,Math.PI*2);
g.lineWidth=7;g.strokeStyle='#20180ccc';g.stroke();g.lineWidth=4;g.strokeStyle=on?'#ffcf47':'#fffbe755';g.stroke()
}
box(218,84,396,42,'#28190cee');tx('見逃し '+bugs.length+' 匹　−'+50*bugs.length+' 点　−３秒',416,105,21,'#ffe1a5')
}
function wings(){
if(!ac||!vol[1]||document.hidden)return;
let rate=ac.sampleRate,buf=ac.createBuffer(1,Math.floor(rate*1.42),rate),d=buf.getChannelData(0),low=0,slow=0;
for(let i=0;i<d.length;i++){
let t=i/rate,z=rand()*2-1;low+=(z-low)*.18;slow+=(low-slow)*.027;
let a=6.3*t-1.15*t*t,beat=Math.max(0,Math.sin(6.283*a)),back=Math.max(0,-Math.sin(6.283*a));
let swell=Math.sin(t*2.21);
d[i]=swell*((low*.35+slow*3+z*.032)*(beat*beat+.36*back**3)+.082*Math.sin(6.283*(100*t-20*t*t))*beat**3)
}
let src=ac.createBufferSource(),amp=ac.createGain();amp.gain.value=vol[1]/100;src.buffer=buf;src.connect(amp);amp.connect(master);src.start()
}
let flipX=false;
function patch(points){
let [x,y]=choose(points);
return [(flipX?208-x:x)+rand()*4-2,y+rand()*4-2]
}
const blooms=[[31,46],[69,38],[142,33],[101,68],[79,81],[122,81],[169,67],[183,80],[29,99],[159,107]];function evade(b,c,dt){
if(!c)return false;
let dx=b.x-mx/4,dy=b.y-my/4,d=Math.hypot(dx,dy);
let radius=[0,18,17,15,12][c]+b.size*coverage[b.k]*depth(b)*bugZoom(b)*.5;
let near=mx>=0&&my>=0&&my<520&&d<radius;
if(mx<0||my<0||my>=520||d>=radius+1)b.checked=false;
if(near&&!b.checked&&!(t<b.ready)){
b.checked=true;
if(rand()>=.1)return false;
b.until=t+[0,.42,.38,.46,.58][c]*(.7+.6*rand());
b.ready=b.until+.72+.6*rand();
b.away=d>.1?Math.atan2(dy,dx):b.dir
}
if(!(t<b.until))return false;
if(near&&d>.6)b.away=Math.atan2(dy,dx);
let edge=Math.max(21,b.size*scaleOf(b.k)*.46),top=Math.max(34,edge+12),bottom=Math.min(111,133-edge);
let x=Math.cos(b.away),y=Math.sin(b.away);
if((b.x<edge+2&&x<0)||(b.x>206-edge&&x>0)){
x=b.x<104?.28:-.28;y=Math.abs(y)<.2?(b.y<73?1:-1):Math.sign(y)
}
if((b.y<top+2&&y<0)||(b.y>bottom-2&&y>0)){
y=b.y<73?.28:-.28;x=Math.abs(x)<.2?(b.x<104?1:-1):Math.sign(x)
}
b.dir=b.away=Math.atan2(y,x);b.a=b.dir+(c===1?Math.PI/2:0);
let speed=Math.max(smallButterfly(b.k)?26:[0,52,58,48,21][c],b.speed*(c===4?1.6:1.35));
let step=Math.min(.06,dt)*speed*depth(b);
b.x=clamp(b.x+Math.cos(b.dir)*step,edge,208-edge);
b.y=clamp(b.y+Math.sin(b.dir)*step*squash(b),top,bottom);
if(c===2)b.wait=0;
return true
}
function move(b,dt){if(scene===6&&sideViews[b.k])return;if(evade(b,group(b.k),dt))return;
let c=group(b.k),u=t+b.f,v=b.speed,m=1;
if(!c){m=Math.max(0,Math.sin(u*1.7))**10;b.a+=Math.sin(u*3)*m*dt*v*.35}
if(c===1){b.dir+=dt*(1.8*Math.sin(u*2.8)+.42);m=.92+.32*Math.sin(5*u);b.a=b.dir+Math.PI/2}
if(c===2){
b.wait-=dt;
if(b.wait<=0){let [x,y]=scene===5?patch(blooms):[21+rand()*166,34+rand()*77];b.target=[x,y];b.wait=1.7+rand()*2.3}
let dx=b.target[0]-b.x,dy=b.target[1]-b.y,dist=Math.hypot(dx,dy);
b.dir=Math.atan2(dy,dx);m=b.wait<.42?.06:Math.min(2,dist*.19);b.a=b.dir
}
if(c===3){let z=u%2.3;m=z<.5?4*Math.sin(z*6.283):0;if(z<dt)b.dir+=rand()*2-1;b.a=b.dir}
if(c===4){m=Math.max(0,.55+.68*Math.cos(u*2.4));b.dir+=dt*(Math.sin(3*u)+.65*Math.sin(u*7));b.a=b.dir}
let step=dt*v*m*depth(b);if(c===2)step=Math.min(step,Math.hypot(b.target[0]-b.x,b.target[1]-b.y));b.x+=Math.cos(b.dir)*step;b.y+=Math.sin(b.dir)*step*squash(b);
let edge=Math.max(21,b.size*scaleOf(b.k)*.46),top=Math.max(34,edge+12),bottom=Math.min(111,133-edge);if(b.x<edge||b.x>208-edge)b.dir=Math.PI-b.dir;if(b.y<top||b.y>bottom)b.dir=-b.dir;
b.x=clamp(b.x,edge,208-edge);b.y=clamp(b.y,top,bottom)
}
let positions=[0,1,2,3],callIn=.45;
function places(){
let ids=positions.filter(j=>nest[j]);
if(ids.length===4){
 for(let back=0;back<2;back++){
  if(!(nest[ids[back]].egg>0))continue;
  const front=[back+2,3-back].find(i=>!nest[ids[i]].egg);
  if(front!==undefined)[ids[front],ids[back]]=[ids[back],ids[front]];
 }
 positions=ids;
}
let layout=[[],[[104,96,436]],[[84,94,411],[124,94,411]],[[69,90,401],[139,90,401],[104,99,434]],[[82,77,134],[126,77,134],[80,110,464],[128,110,464]]][ids.length];
const slots=ids.map((j,i)=>[j,...layout[i]]);
if(slots.length===4){
 for(const slot of slots)if(nest[slot[0]].egg>0&&slot[2]===110)slot[2]=100;

}
return slots
}
function peep(b,delay=0){
if(!ac||ac.state!=='running'||document.hidden||!vol[1]||pause||draft||scene!==0)return;
let base=2750+rand()*720-b.g*4,at=ac.currentTime+delay;
for(let k=0;k<2;k++){
let f=base*(.94+rand()*.14),d=.083+.047*rand();
for(let harmonic of [1,2]){
let o=ac.createOscillator(),a=ac.createGain(),v=.049*vol[1]/100/(harmonic===1?1:6);
o.frequency.setValueAtTime(f*harmonic*.78,at);
o.frequency.exponentialRampToValueAtTime(f*harmonic*1.12,at+d*.35);
o.frequency.exponentialRampToValueAtTime(f*harmonic*.96,at+d*.8);
o.frequency.exponentialRampToValueAtTime(f*harmonic*.71,at+d);
a.gain.setValueAtTime(0,at);a.gain.linearRampToValueAtTime(v,at+.012);a.gain.exponentialRampToValueAtTime(.00001,at+d);
o.connect(a);a.connect(master);o.start(at);o.stop(at+d+.005)
}
at+=d+.045+rand()*.07
}
b.call=.32
}
function begging(dt){
if(scene!==0)return;
let birds=nest.filter(b=>b&&!b.egg);
if(!birds.length)return;
for(let b of birds)b.call=Math.max(0,(b.call||0)-dt);
callIn-=dt;if(callIn>0)return;
let hungry=birds.filter(b=>b.h<35);
peep(choose(hungry.length?hungry:birds));
callIn=(hungry.length?1.6:3.5)+rand()*1.9
}
function chick(){return {h:82,g:0,special:false,egg:0,bite:0,laidAt:t}}function start(){resetEvening();loadField();combo=emptyHits=rank=0;miss=flash=camo=catches=wrong=missTrips=extra=0;seeRanks=false;route=2;positions=[0,1,2,3];clock=150;hunger=100;food=score=sel=pts=0;pause=false;bag=[];skins=[];raid=25+rand()*22;nest=[{...chick(),egg:10},{...chick(),egg:10},null];go(0);notify('卵は10秒で孵ります。餌探しへ！')}function go(n){helpIndex=0;seq++;if(n==="ranks"){boardHard=hard;refreshBoard()}flipX=(n===3||n===5)&&rand()<.5;flash=0;scene=n;if(n===0)callIn=.4;life=0;bugs=[];if(!pools[n])return;route=n===6?2:n+1;spawn(n,roll(evening||clock<=60,rand()))}
function spawn(n,count){if(n===6)return forestSpawn(count);count=Math.min(count,2-bugs.length);for(let i=0;i<count;i++){let k=i===0&&n!==5&&rand()*66<1?({2:102,3:104,4:103})[n]:choose(pools[n]),x,y;for(let j=0;j<24;j++){x=21+rand()*166;y=34+rand()*77;if(n===5&&(k===32||group(k)===2))[x,y]=patch(blooms);if(k===10){[x,y]=patch([[40,44],[76,65],[124,36],[68,107],[50,83],[45,103],[107,46],[86,73]]);if(flipX)x=208-x};if(!bugs.some(b=>Math.hypot(b.x-x,b.y-y)<37))break
}let {size,mm}=specimen(k,n),edge=Math.max(21,size*scaleOf(k)*.46);x=clamp(x,edge,208-edge);y=clamp(y,Math.max(34,edge+12),Math.min(111,133-edge));let speed=speciesSpeed(k);bugs.push({x,y,k,size,mm,speed,wait:0,a:rand()*6.28,f:rand()*8,dir:rand()*6.28})
}}function lay(){let j=nest.slice(0,3).indexOf(null);if(food<need||j<0)return false;se(69,76);food-=need;nest[j]={...chick(),egg:10};return true
}function spend(){skins.splice(sel,1);let k=bag.splice(sel,1)[0];sel=Math.max(0,Math.min(sel,bag.length-1));return k}function eat(){if(food>=need)return notify("栄養が最大です");if(!bag.length)return notify('餌を持っていません');se(72);let k=spend(),v=types[k][1];hunger=Math.min(100,hunger+v);food=Math.min(need,food+v);notify(lay()?'産卵しました':food===need?'栄養が貯まりました。巣が空くと産卵します':types[k][0]+'を食べた　栄養 ＋'+v)
}let rush=null,master=null;
const birdSheet=assets[13];

function cuckooSquawk(){
 if(!ac||ac.state!=='running'||document.hidden||!vol[1])return;
 let rate=ac.sampleRate,buf=ac.createBuffer(1,Math.ceil(rate*.49),rate),d=buf.getChannelData(0),phase=0,seed=19;
 for(let i=0;i<d.length;i++){
  let u=i/rate,open=clamp((u-.075)/.14,0,1);
  seed=(Math.imul(seed,1664525)+1013904223)>>>0;
  let noise=seed/2147483648-1;
  let pitch=395+635*Math.exp(-(((u-.144)/.084)**2))+190*open-290*Math.max(0,(u-.29)/.2);
  phase+=6.283185*pitch*(1+.055*Math.sin(270*u)+.024*noise)/rate;
  let env=Math.min(1,u/.025)*Math.min(1,(.49-u)/.155)**2*(.83+.17*Math.sin(208*u));
  let voice=.40*Math.sin(phase)+.27*Math.sin(phase*2)+(.08+.12*open)*Math.sin(phase*3)+.09*Math.sin(phase*.5)+.06*noise;
  d[i]=env*voice
 }
 let source=ac.createBufferSource(),gain=ac.createGain();source.buffer=buf;gain.gain.value=.051*vol[1]/100;source.connect(gain);gain.connect(master);source.start(ac.currentTime+.055)
}
const departure=surface(208,156);
function revealCuckoo(i){
 let [,x,y]=places().find(v=>v[0]===i);
 rush={slot:i,age:0,x,y};life=0;zones=[];cuckooSquawk()
}
function drawDeparture(){
 let a=departure.getContext('2d'),u=clamp((rush.age-.12)/1.12,0,1),lift=clamp(u*6,0,1),phase=u*20.42;
 let progress=u*(1.35-.35*u),z=.36-.21*progress;
 let alpha=clamp((u-.46)/.54,0,1);
 a.clearRect(0,0,208,156);a.save();
 a.beginPath();a.rect(0,0,208,rush.y+5+50*lift);a.clip();
 a.translate(rush.x+78*progress,rush.y-36-71*progress-1.4*lift*Math.sin(phase));
 a.rotate(.6*lift);a.scale(z,z);
 for(let dir of [-1,1]){
 a.save();a.scale(dir,1);a.translate(33,0);
 a.rotate(1.42*(1-lift)+lift*(-.23-.84*Math.sin(phase)));
 a.scale(.41+.44*lift,.62+.22*lift);
 a.drawImage(birdSheet,0,256,57,128,-6,-44,118,116);
 a.translate(108,0);a.rotate(.34*Math.cos(phase)*lift);
 a.drawImage(birdSheet,56,256,72,128,-4,-44,146,116);a.restore()
 }
 a.drawImage(birdSheet,0,0,116,256,-58,-61,116,256);a.restore();
 p.save();p.globalAlpha=1-alpha*alpha*(3-2*alpha);p.drawImage(departure,0,0);p.restore()
}
function stepFlight(dt){
 rush.age+=dt;
 if(rush.age>=1.24){nest[rush.slot]=null;rush=null}
 render()
}
function fledglingCall(){
 if(!ac||ac.state!=='running'||document.hidden||!vol[1])return;
 let at=ac.currentTime+.025;
 for(let h of [1,2]){
  let o=ac.createOscillator(),a=ac.createGain(),v=.047*vol[1]/100*(h===1?1:.073);
  o.frequency.setValueAtTime(1530*h,at);
  for(let [sec,hz] of [[.028,2140],[.071,2530],[.145,2460],[.235,2500],[.32,2430],[.395,2450],[.47,2280],[.535,1810],[.59,1580]])o.frequency.exponentialRampToValueAtTime(hz*h,at+sec);
  a.gain.setValueAtTime(0,at);a.gain.linearRampToValueAtTime(v,at+.032);
  for(let [sec,level] of [[.11,.84],[.20,.93],[.35,.7],[.45,.43],[.54,.055],[.6,.0001]])a.gain.exponentialRampToValueAtTime(v*level,at+sec);
  o.connect(a);a.connect(master);o.start(at);o.stop(at+.61)
 }
}
function act(i){let b=nest[i];if(!b)return;if(b.egg>0){if(t-b.laidAt<.5)return;nest[i]=null;let laid=lay();notify((b.special?'托卵を取り除いた':'自分の卵を落としてしまった')+(laid?'　新しい卵を産みました':''));return}if(!bag.length)return notify('餌を持っていません');let k=spend(),v=types[k][1];b.h=Math.min(100,b.h+v);b.g+=v;if(b.special&&b.g>=100){revealCuckoo(i);return}if(b.g<100)se(76,79);b.bite=.55;if(b.g>=100){nest[i]=null;score++;fledglingCall();notify('巣立ち ＋500点'+(lay()?'　新しい卵を産みました':''))
}else{notify(types[k][0]+'を与えた',1.1);peep(b,.17);callIn=2.6}
}function catchAt(x,y){if(flash)return;let front=layers().reverse().find(b=>{let zoom=bugZoom(b),dx=(x-b.x)/zoom,dy=(y-b.y)/zoom/squash(b),l=Math.cos(b.a)*dx+Math.sin(b.a)*dy,h=-Math.sin(b.a)*dx+Math.cos(b.a)*dy;let r=b.size*depth(b)*(scene===3||scene===5?coverage[b.k]:1)/2;let pad=(.5+1.25*clamp((16-2*r*zoom)/8,0,1))/zoom;if(scene===3||scene===5){
let wing=group(b.k)===1,ax=wing ? .71+.29*Math.cos(t*9+b.f):1;
let rx=Math.max(3.7,r*(wing?ax:1)+1.2),ry=Math.max(3.7,r*(wing?.78:b.k>=52&&b.k<=60?.31:[8,10,32,34,35,51].includes(b.k)?.55:.85)+1);
return (l/(rx+pad))**2+(h/(ry+pad))**2<=1.1**2
}
return (l/(Math.max(5.5,r+1)+pad))**2+(h/(Math.max(5.5,r*(b.k>=52&&b.k<=60?.3:b.k===8?.35:b.k===10?.61:.9))+pad))**2<=1.1**2
});let i=bugs.indexOf(front);if(i<0)return emptyClick();emptyHits=0;combo++;let bonus=combo%5===0;if(bonus){clock++;extra++}let caught=bugs.splice(i,1)[0],k=caught.k;let gain=value(caught);catches++;pts+=catchPoints[types[k][2]];if(group(k)===0)camo+=30;se(81,88);skins.push(appearance(caught));bag.push(k);book[k]=(book[k]||0)+1;
let best=caught.mm>(biggest[k]||0);if(best){biggest[k]=caught.mm;try{localStorage.setItem('nest-mm',JSON.stringify(biggest))}catch{}}
try{localStorage.setItem('summerNestBook2',JSON.stringify(book))}catch{}persist();notify((book[k]===1?'初発見　':'')+types[k][0]+' '+caught.mm+'mm'+(best&&book[k]>1?' 最大！':'')+'　＋'+gain+' 点'+(bonus?'　＋１秒！':''),1.4)
}function tick(dt){if(pause||draft)return;if(flash){eveningStep(dt);flash-=dt;if(flash<.00001){if(clock<=0){finish()}else go(dest)}return}t+=dt;life-=dt;if(typeof scene!=='number')return;clock-=dt;eveningStep(dt);hunger-=dt*.84;if(clock<=0||hunger<=0){finish();return}if(scene!==0&&!nest[3]&&(raid-=raidStep(dt)*(hard?2:1))<=0){positions=[0,1,2];positions.splice(Math.floor(rand()*4),0,3);nest[3]={...chick(),egg:17,special:true,attack:4};if(!hard)wings();raid=35+rand()*25}nest.forEach((b,i)=>{if(!b)return;if(b.egg>0){b.egg=Math.max(0,b.egg-dt);if(!b.egg)se(79,83,86);if(!b.egg&&scene===0){notify('雛が孵りました');callIn=.3};return}b.bite=Math.max(0,b.bite-dt);b.h-=dt*(b.special?3.6:1.05);if(b.h<=0){se(62,55);nest[i]=null;if(scene===0)notify(b.special?'カッコウが力尽きました':'雛が力尽きました');return}if(b.special&&(b.attack-=dt)<=0){let j=nest.findIndex(a=>a&&!a.special);if(j>=0){nest[j]=null;if(scene===0)notify('カッコウが巣から落とした！')}b.attack=7
}});begging(dt);if(lay()&&scene===0)notify('新しい卵を産みました');for(let b of bugs)walkStep(b,dt)}function oval(x,y,w,h,c,a=0){p.fillStyle=c;p.beginPath();p.ellipse(x,y,w,h,a,0,6.284);p.fill()}const sprites=[[50,50],[50,50],[50,50],[50,50],[50,50],[50,50],[50,50],[50,50],[50,50],[50,50],[50,50],[50,50],[50,50],[36,36],[36,36],[36,36],[36,36],[36,36],[36,36],[36,36],[36,36],[36,36],[36,36],[36,36],[36,36],[36,36],[36,36],[36,36],[36,36],[36,36],[36,36],[36,36],[36,36],[32,32],[32,32],[32,32],[32,32],[32,32],[32,32],[32,32],[32,32],[32,32],[32,32],[32,32],[32,32],[32,32],[32,32],[32,32],[32,32],[32,32],[32,32],[32,32],[32,32],[26,26],[26,26],[26,26],[26,26],[26,26],[26,26],[26,26],[26,26],[26,26],[26,26],[26,26],[26,26],[26,26],[26,26],[26,26],[26,26],[26,26],[26,26],[26,26],[26,26],[26,26],[26,26],[26,26],[26,26],[26,26],[26,26],[26,26],[26,26],[26,26],[26,26],[26,26],[26,26],[26,26],[26,26],[26,26],[26,26],[26,26],[26,26],[26,26],[26,26],[26,26],[26,26],[26,26],[26,26],[26,26],[26,26],[26,26],[26,26],[26,26],[26,26]].map(([w,h],i)=>{const c=surface(w,h);c.getContext('2d').drawImage(assets[14],i%13*50,Math.floor(i/13)*50,w,h,0,0,w,h);return c});

// Atlas cells contain clipped wings. Repair once before the first frame.
function repairWingSprites(){
 const butterfly=sprites[21].getContext('2d');
 butterfly.clearRect(32,0,4,36);butterfly.clearRect(0,0,36,5);
 const cicada=surface(42,42),a=cicada.getContext('2d');
 a.drawImage(sprites[16],0,0,30,36,5,0,30,36);
 for(const sign of [-1,1]){
  a.save();a.translate(21,0);a.scale(sign,1);
  a.beginPath();a.moveTo(.3,33);a.lineTo(5.8,33);
  a.bezierCurveTo(5.7,36.4,3.6,40,1.8,39.8);a.quadraticCurveTo(.4,39,.3,33);
  a.fillStyle='#754c39';a.fill();a.strokeStyle='#392821';a.lineWidth=.7;a.stroke();
  a.strokeStyle='#c69a72';a.lineWidth=.55;a.beginPath();a.moveTo(4.7,30);a.lineTo(3.4,36);a.lineTo(1.8,39);a.moveTo(1.5,33);a.lineTo(3.4,36);a.stroke();a.restore()
 }
 sprites[16]=cicada;
 for(const id of [26,93,94,95]){
  const blue=id===93,red=id===26||id===94,S=96,c=surface(S,S),q=c.getContext('2d');
  q.translate(48,0);
  for(const side of [-1,1]){
   q.save();q.scale(side,1);
   for(const hind of [true,false]){
    q.save();q.translate(0,blue?(hind?27:21):(hind?31:23));
    q.rotate(blue?(hind?.36:-.18):(hind?.16:-.33));
    q.scale(blue?.89:1,blue?.61:hind?1.07:.86);
    q.beginPath();q.moveTo(1,0);q.bezierCurveTo(14,-2.5,36,-5,44,-2);
    q.bezierCurveTo(48,0,41,4,31,5);q.bezierCurveTo(18,6,12,hind?10:5,1,1);
    q.closePath();
    let grad=q.createLinearGradient(0,0,44,0);
    grad.addColorStop(0,blue?'#7bc6d2aa':red?'#d68b30cf':'#cb99489c');
    grad.addColorStop(.35,'#e4ebda99');grad.addColorStop(.8,'#c0d5e080');grad.addColorStop(1,'#f6f1d896');
    q.fillStyle=grad;q.fill();q.lineWidth=1.15;q.strokeStyle='#493a2bd9';q.stroke();q.clip();
    q.strokeStyle='#504c42aa';q.lineWidth=.66;q.beginPath();
    for(let y of [-2,1,3.7,6]){q.moveTo(1,.2);q.quadraticCurveTo(20,y,45,y-1)}
    for(let x=7;x<44;x+=3.7){q.moveTo(x,-4);q.lineTo(x+3,9)}
    q.stroke();q.fillStyle='#fff9dcbc';q.fillRect(7,-1.6,33,.8);
    q.fillStyle=red?'#802c18':'#312c26';q.fillRect(35,-3.7,5,2.3);q.restore()
   }
   q.restore()
  }
  const [x,y,w,h,dy,dh]=({26:[15,3,4,29,6,80],93:[12,0,5,24,7,83],94:[11,1,6,21,7,78],95:[10,0,7,23,5,85]})[id];
  const bodyW=id===26?11:blue?15:id===94?19:22;
  q.imageSmoothingEnabled=false;
  q.drawImage(sprites[id],x,y,w,h,-bodyW/2,dy,bodyW,dh);
  sprites[id]=c
 }
}
repairWingSprites();
const sizes=[6,12,4,22,14,26,19,15,35,33,33.35,13.8,30,27,11,23,17,34,35,24,14,31,9,8,6,32,32,14,18,10,8,11,25,30,30,28,22,28,23,29,31,18,14,16,14,8,32,6,15,6,13,23,56,50,48,31,56,13,21,24,31,18,12,8,12,6,13,15,4,4,6,7,4,4,5,6,8,12,12,6,15,24,13,11,12,3,3,30,29,29,27,21,18,35,56,11,30,29,20,11,9,4],field=surface(112,112),fp=field.getContext('2d',{willReadFrequently:true});fp.imageSmoothingQuality='medium';function rareArt(k){
const c=surface(52,52),a=c.getContext('2d'),dark='#231d1a';
function path(d,col,w){let p=new Path2D(d);if(w){a.strokeStyle=col;a.lineWidth=w;a.stroke(p)}else{a.fillStyle=col;a.fill(p)}}
function dot(x,y,r,h,col){a.fillStyle=col;a.beginPath();a.ellipse(x,y,r,h,0,0,Math.PI*2);a.fill()}
function shine(x,y,r,col,mid,end){let g=a.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col);g.addColorStop(.6,mid);g.addColorStop(1,end);return g}
a.translate(26,0);a.lineJoin='round';
for(let side of [-1,1]){a.save();a.scale(side,1);
if(k===102){
path('M1 17Q6 6 11 8L5 10Z','#694329');
for(let h of [1,0]){
let d=h?'M0 24Q19 15 18 32Q16 47 5 40L0 34Z':'M0 20Q14 7 25 10Q25 23 20 29L1 32Z';
path(d,shine(9,24,19,'#ffdf81','#d49843','#80492e'));path(d,'#643b27',.8);
let line=h?'M2 34Q9 41 18 32':'M11 14L20 28';
path(line,'#883f29',2);path(line,'#fce6a3',.7);
let x=h?8:11,y=h?32:22;
for(let [r,col] of [[3.7,'#643421'],[3,'#f8dc8b'],[2.3,'#302535'],[1.5,'#a2afa2']])dot(x,y,r,r*.86,col);
dot(x-.6,y-.6,.8,.6,'#fffde5')
}
}else{
let b=k===103;
if(!b)path('M2 10L7 4L14 1',dark,1);
for(let j=0;j<3;j++){let y=(b?26:17)+j*6,t=y+(j-1)*8,x=b?16:21;
let d='M4 '+y+' L'+(x-5)+' '+t+' L'+x+' '+(t+j*3-3)+' l2 1';
path(d,dark,2);path(d,'#986037',.6)}
}
a.restore()}
if(k===102){dot(0,27,2.4,11,'#85512d');dot(0,20,3,5,'#c28039');dot(0,19,1.5,3,'#f6ce7d')}
if(k===103){
dot(0,37,10,14,shine(-3,32,18,'#f6e09a','#b8ac58','#4d4324'));
path('M0 29V50',dark,.9);
for(let [x,y,r] of [[6,35,1],[-5,41,1.7],[3,45,1],[-7,34,1],[5,38,1.4],[-3,32,.7],[7,42,.7]])dot(x,y,r,r*1.2,dark);
dot(0,25,9,8,shine(-4,22,10,'#818084','#252527','#0c0b0c'));
path('M-4 23L-2 8L0 1L1 9L4 6L2 13L2 22Z',dark);path('M-2 21L0 5','#877659',.8)}
if(k===104){
dot(0,11,5,5,dark);dot(0,28,15,19,shine(-5,18,30,'#ffd787','#ec792c','#8c2819'));
path('M-17 19L-10 10L10 10L17 19L10 23H-10Z','#f79b43');
path('M-14 17Q-8 6 0 11Q9 6 14 17L10 23L8 16Q0 20 -8 16L-10 23Z',dark);
dot(0,10,5,3,dark);
for(let s of [-1,1]){
 a.save();a.scale(s,1);
 path('M2 23Q7 19 12 20L10 22L3 25Z',dark);
 path('M4 26L10 24Q9 28 4 26Z',dark);
 dot(9,30,3,1.8,'#bb492c');
 path('M1 31L3 28L4 31Z','#73321c');a.restore()
}
path('M-7 37Q0 31 7 37Q0 36 -7 37',dark);
dot(0,39,4,1,'#92341d');dot(0,43,6,1.3,'#692617')}
let im=a.getImageData(0,0,52,52),d=im.data;
for(let i=0;i<d.length;i+=4){let v=Math.sin(i*71.7)*13;for(let j=0;j<3;j++)d[i+j]+=v}
a.putImageData(im,0,0);return c}
sprites.push(rareArt(102),rareArt(103),rareArt(104));sizes.push(59,68,12);function twigInsect(k){
 let c=surface(50,50),ctx=c.getContext('2d'),pic=ctx.createImageData(50,50),d=pic.data,base=sprites[12].getContext('2d').getImageData(0,0,50,50).data;
 for(let y=0;y<50;y++)for(let x=0;x<50;x++){
 let i=(y*50+x)*4,u=y/49,X=x-24.5,r=Math.abs(X),q=Math.sin(i*45.3)*.5+.5;
 let n=q*29-15,rgb;
 if(k===11){
 let t=(y-2)/45;if(t<0||t>1)continue;
 let mid=2.6*Math.sin(t*6)-3*t+1,w=1+Math.sin(t*3.14)**.72*(X<mid?10:14)+1.7*Math.sin(t*18);
 let z=(X-mid)/w;if(Math.abs(z)>1||x>30&&y>29&&y<34&&z>.58)continue;
 let j=4*(50*y+Math.round(25+z*5)),f=base[j+3]?base[j]:132;
 let a=f*.66+23+n+(Math.abs(z)<.1?42:0)+13*Math.sin(24*t+Math.abs(z)*4)+(z>.68?23:0);
 rgb=[a+13,a*.69,a*.43]
 }else if(k===106){
 let w=1+9*Math.sin(u*3.14)**.76+Math.sin(y*1.55);
 if(r>w+q*1.5)continue;
 let a=93+n+26*Math.sin(Math.floor((x+Math.sin(y*.29+x)*2)/2)*39+Math.floor(y/13))+22*Math.sin(x*17+y*.33)-2*X;
 rgb=[a+15,a*.83,a*.53]
 }else if(k===108){
 let dx=X-2.3*Math.sin(u*4.9)-1.1*Math.sin(u*8.7);
 let width=2.1+u*.9+.38*Math.cos(y*1.36);
 if(dx<0&&(y===13||y===14||y===31))width+=2;
 if(Math.abs(dx)>width)continue;
 let a=106+n-dx*16+14*Math.sin(1.36*y)+12*Math.cos(dx*3+y*.16);
 if(y<4||y>45)a*=.64;
 rgb=[a+13,a*.91,a*.69]
 }else{
 let green=k===107,dx=X-(green?6*Math.sin(u*3.14)-3:Math.sin(y*.12)*1.5);
 if(Math.abs(dx)>3.1+.46*Math.sin(y*1.46)+(y%11===0?1:0))continue;
 let a=98+n-dx*13+12*Math.sin(y*1.45)+(Math.abs(dx+1)<.6?25:0);
 if(y<4||y>46)a*=.64;
 rgb=green?[a*.89,a*1.18,a*.42]:[a+10,a*.83,a*.61]
 }
 d.set([...rgb,255],i)
 }
 ctx.putImageData(pic,0,0);return c
}
let foldedLeaf=twigInsect(11);sprites[12]=foldedLeaf;
sprites.push(twigInsect(105),twigInsect(106),twigInsect(107),twigInsect(108));
sizes.push(28,20,22,25);lengthMM.push(60,37,42,48);coverage.push(.95,.98,.98,.98);
function forestScene(id){let c=assets[6+id];
let sticks=[[[76,84,.4],[90,97,1.3],[106,78,1.46],[120,92,-.47],[143,81,-.44],[164,69,-.44],[167,55,-1.1],[185,60,-.44]],
[[32,37,.71],[53,56,.52],[79,65,.36],[102,75,.44],[125,89,.54],[149,76,1.16],[161,55,-1.2],[139,98,.65]],
[[26,68,.88],[43,96,-.12],[62,75,-.87],[74,49,1.52],[93,94,0],[106,44,-.49],[119,89,-.94],[139,95,-.19],[171,88,.04]]][id].map(([x,y,a])=>({x,y,a}));
let leaves=[[[124,78,.91,1],[57,78,-.6],[64,93,-1],[77,67,-.4],[98,62,-.75],[122,61,.89],[134,44,.29]],
[[135,67,-.53,1],[177,54,-1,1],[156,34,.86,1],[53,111,.8,1],[40,73,-1.3],[56,91,1.54],[79,84,.83],[122,51,-.65],[169,75,.87]],
[[37,72,.85,1],[48,83,-.84,1],[33,47,1.26],[52,33,.82],[97,41,1.25],[109,66,.45],[134,55,.26],[169,58,-.77],[181,60,-1.36]]][id].map(([x,y,a,dry])=>({x,y,a,dry:!!dry}));
return {c,leaves,sticks}
}
const forestCache=[];let forest=null,prevForest=-1;
function forestSpawn(count){
 let id=prevForest<0?Math.floor(rand()*3):(prevForest+1+Math.floor(2*rand()))%3;
 prevForest=id;forest=forestCache[id]||(forestCache[id]=forestScene(id));
 for(let i=0;i<count;i++){
 let k=choose(pools[6].filter(k=>!bugs.some(b=>b.k===k))),{size,mm}=specimen(k,6);
 let pts=forest.sticks.map(v=>({...v}));
 if(k===10){
 let candidates=forest.leaves.filter(v=>v.dry===(k!==10));
 pts=(candidates.length?candidates:forest.leaves).concat(pts);
 }else if(k===106||k===105||k===107||k===108){
 for(let v of pts){let sign=v.y>78?-1:1;v.a=k===106?Math.PI/2:sign*1.2;let offset=size*coverage[k]*.45;v.x+=Math.cos(v.a)*offset;v.y+=Math.sin(v.a)*offset}
 }
 let ok=v=>v.x>20&&v.x<188&&v.y>=33&&v.y<=112&&bugs.every(b=>Math.hypot(v.x-b.x,v.y-b.y)>39);
 let avail=pts.filter(ok),preferred=avail.filter(v=>v.dry!==undefined);
 let v=choose(preferred.length?preferred:avail.length?avail:forest.sticks.filter(ok));
 bugs.push({x:v.x,y:v.y,a:v.a,dir:v.a,k,size,mm,speed:speciesSpeed(k),f:rand()*8,wait:0})
 }
}
const faces=[],gapes=new Map();
function separateBill(img,stage){
 let c=surface(68,112),ctx=c.getContext('2d'),body=img.getContext('2d').getImageData(0,0,68,112),src=body.data.slice(),cols=[];
 const [cx,w,top,base,hinge]=[[34,10,11,34,24],[33.6,10,12,36,24],[34,9.4,12,36,24],[34.4,9,12,37,24]][stage];
 for(let x=Math.ceil(cx-w);x<=cx+w;x++){
  let u=(x-cx)/w,h=Math.sqrt(Math.max(0,1-u*u)),span=.56*h+.44*(1-Math.abs(u));
  let a=Math.round(hinge-(hinge-top)*span),b=Math.round(hinge+(base-hinge)*span);
  cols.push({x,a,b,hinge});
 }
 let field=new Float32Array(src),mask=[];
 for(let y=8;y<=40;y++)for(let x=20;x<=48;x++){
  let u=(x-cx)/(w+1.6),v=(y-hinge)/(y<hinge?hinge-top+2.5:base-hinge+2.5);
  let dist=Math.abs(u)**1.6+Math.abs(v)**1.6;
  if(dist<1)mask.push([4*(68*y+x),x,y,Math.min(1,(1-dist)*7)])
 }
 for(let pass=0;pass<120;pass++)for(let [i] of mask)for(let j=i;j<i+3;j++)field[j]=(field[j-4]+field[j+4]+field[j-272]+field[j+272])*.25;
 for(let [i,x,y,f] of mask){
 let grain=5*Math.sin(x*34+y*16)+4*Math.sin(1.85*x+.59*y)+3*Math.cos(x*.84-y*.92);
 for(let j=i;j<i+3;j++)body.data[j]=src[j]*(1-f)+(field[j]+grain)*f
 }
 return {body,src,cols}
}
function beg(img,stage,b,i){
 let phase=(t*(b.h<35?2.25:1.47)+i*.357+stage*.13)%1;
 let v=b.bite>0?.03:b.call?.64+.36*Math.abs(Math.sin(b.call*20)):Math.max(0,Math.sin(phase*5.18))**.77;
 let k=Math.round(v*12),key=stage*13+k;
 
 if(gapes.has(key))return gapes.get(key);
 let {body,src,cols}=faces[stage]||(faces[stage]=separateBill(img,stage));
 let c=surface(68,112),ctx=c.getContext('2d'),out=ctx.createImageData(68,112);
 out.data.set(body.data);
 for(let {x,a,b,hinge} of cols){
  let up=Math.round(hinge-(hinge-a)*(.46+.54*k/12)),down=Math.round(hinge+(b-hinge)*(.25+.75*k/12));
  for(let y=up;y<=down;y++){
   let sy=y<hinge?a+Math.round((y-up)*(hinge-a)/(hinge-up)):y>hinge?b-Math.round((down-y)*(b-hinge)/(down-hinge)):hinge;
   let j=4*(68*sy+x),o=4*(68*y+x);
   out.data.set(src.subarray(j,j+4),o);
   if(k<5){
    let blend=.87*(1-k/5),shade=(x-34)*3+(y-up)*6+9*Math.sin(x*41+y*23);
    let tint=y===hinge?[89,36,14]:y<hinge?[254-shade,185-shade,71-shade*.5]:[245-shade,165-shade,69-shade*.5];
    for(let z=0;z<3;z++)out.data[o+z]=out.data[o+z]*(1-blend)+blend*tint[z]
   }
  }
 }
 ctx.putImageData(out,0,0);gapes.set(key,c);return c
}

function depth({x,y}){return scene===3?.77+.004*y:scene===5?1:scene===4?1+.0016*(y-73+.2*(x-104)):1+.00045*(y-73)}function scaleOf(k){return lengthMM[k]>=90?.8:1}function bugZoom(b){return Math.max((scene===4?1.1*2/3:1)*scaleOf(b.k),3.5/(b.size*depth(b)*coverage[b.k]))*(scene===2?1.15:scene===4?1.25:1)}function squash(b){return scene===3?.88:scene===4?.98+.2*(depth(b)-1):1}function appearance(b){return b.k===11?12:b.k>=12?b.k+1:b.k}
// Outer limb masks in percent of sprite width: lateral start, top, leg divisions, maximum reach.
const legMasks={
0:[9,27,44,59],4:[16,15,25,47],6:[14,32,53,60,31],7:[12,11,30,54],
12:[21,20,54,84],13:[17,27,60,85],
26:[9,45,61],31:[17,26,51,68],
77:[25,23,46,66],
80:[20,22,46,64],81:[20,21,44,68],82:[17,38,53,68],84:[18,25,49,65],
96:[10,45,60],100:[24,39,52,65],101:[12,25,46,60],103:[20,23,53,65],104:[28,18,39,54]
};
for(let k of [62,64,65,66,67,68,76])legMasks[k]=[k===67?14:18,0,k===67?24:31,k===67?41:46,k===67?53:58];
const limbCache=new Map();
function limbRig(k,img){
 if(limbCache.has(k))return limbCache.get(k);
 let n=img.width,body=surface(n,n),ctx=body.getContext('2d'),base=img.getContext('2d').getImageData(0,0,n,n);
 let spider=k>=62&&k<=76,mask=legMasks[k],legs=[];
 for(let side of [-1,1])for(let j=0;j<(spider?4:mask.length===3?2:3);j++){
  let layer=surface(n,n),lc=layer.getContext('2d'),pic=lc.createImageData(n,n),inner=Infinity,px,py;
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){
   let i=4*(n*y+x),u=side*((x+.5-({12:1,13:1,26:-1.5,4:.5,6:-.5}[k]||0))/n-.5)*100,v=(y+.5)*100/n;
   if(!base.data[i+3]||u<(k===12&&v>83?19:mask[0])||v<mask[1]||(!spider&&u>(mask[4]||50)))continue;
   if(k===82&&v<42&&u>32)continue;
   if(k===6&&u>32-Math.abs(v-64)*.15)continue;
   if(k===13&&v<43&&u<21)continue;
   let segment=k===26?(v<40+.97*u?0:1):k===67?(v<40-.42*u?0:v<43+.03*u?1:v<34+.57*u?2:3):v<mask[2]?0:mask.length===3||v<mask[3]?1:!spider||v<mask[4]?2:3;
   if(segment!==j)continue;
   pic.data.set(base.data.subarray(i,i+4),i);base.data[i+3]=0;
   let cost=u+Math.abs(v-(spider?32+j*9:mask.length===3?51+j*10:mask[2]+(j-.5)*12))*.19;
   if(cost<inner){inner=cost;px=x+.5;py=y+.5}
  }
  if(inner===Infinity)continue;
  lc.putImageData(pic,0,0);legs.push({layer,px,py,side,j});
 }
 ctx.putImageData(base,0,0);
 let rig={body,legs,n,spider};limbCache.set(k,rig);return rig
}
function strideImage(b,img){
 let {body,legs,n,spider}=limbRig(b.k,img);
 fp.save();fp.translate(-25,-25);fp.scale(50/n,50/n);
 for(let {layer,px,py,side,j} of legs){
  let angle=b.stride+Math.PI*(j+(side<0?1:0))+(spider?.21*j:0);
  fp.save();fp.translate(px,py);fp.rotate(side*Math.sin(angle)*(spider?.235:.32));
  fp.scale(1-.12*Math.max(0,Math.cos(angle)),1);fp.drawImage(layer,-px,-py);fp.restore()
 }
 fp.drawImage(body,0,0);fp.restore()
}
function walkStep(b,dt){
 let x=b.x,y=b.y;move(b,dt);
 if(!legMasks[b.k])return;
 let d=Math.hypot(b.x-x,b.y-y);
 if(d>0)b.stride=((b.stride||0)+Math.min(38*dt,Math.PI*2*d/Math.max(2,b.size*depth(b)*bugZoom(b)*.23)))%(Math.PI*2)
}
function perched(k){
 let c=surface(64,64),a=c.getContext('2d');
 a.lineJoin='round';a.lineCap='round';
 function ink(d,color,width){let path=new Path2D(d);if(width){a.strokeStyle=color;a.lineWidth=width;a.stroke(path)}else{a.fillStyle=color;a.fill(path)}}
 function limb(d,col){ink(d,'#382b17',2.05);ink(d,col,1.05)}
 if(k===8){
 for(let d of ['M33 26L17 18L9 32L5 33','M39 26L32 21L29 32L24 32','M47 25L54 19L60 32','M34 26L23 31L13 34','M43 26L48 33L52 33'])limb(d,'#af974d');
 ink('M3 26L29 24L45 25L52 23L53 27L32 28L4 29Z','#50371a');
 ink('M5 26L30 25L50 25','#beaf65',1.65);
 for(let x=9;x<32;x+=5)ink('M'+x+' 25l1 3','#6a512e',.9);
 ink('M51 24L62 17M52 25L63 22','#584122',.95)
 }else if(k===10){
 for(let d of ['M31 26L17 19L10 32','M39 25L30 30L26 33','M47 25L55 19L59 32'])limb(d,'#9eaf48');
 ink('M4 26Q12 13 24 16L30 14L40 21L49 22L54 26L47 29L32 28L20 31Z','#46581b');
 ink('M5 25Q17 13 29 17L42 24L25 25L17 28Z','#8caa39');
 ink('M6 25Q26 21 45 25M16 24L24 17M23 23L33 20M28 24L21 29','#d3ca61',1);
 ink('M52 24L62 18M51 24L62 22','#606329',.8);
 limb('M33 26L22 23L15 33L11 33','#adbd4b');
 ink('M50 24l1 1','#261e12',2)
 }else{
 ink('M9 32L22 27M43 27L46 34M48 27L56 32','#432411',1.8);
 ink('M4 28L12 19L19 20Q32 9 43 16L50 22L57 23L55 30L43 32L24 28L17 31Z','#553123');
 ink('M6 27L13 20L20 23Q38 10 45 18Q36 17 35 25L20 27Z','#bb8951');
 ink('M15 28Q36 27 39 18Q48 13 52 24L44 22L42 29Z','#865036');
 ink('M9 27L29 23L36 16M24 24L20 20M35 24Q43 13 49 21','#e0b376',1.6);
 ink('M41 24Q46 19 50 26L45 29Z','#39201b')
 }
 let pic=a.getImageData(0,0,64,64),d=pic.data;
 for(let i=0;i<d.length;i+=4)for(let j=0;j<3;j++)d[i+j]+=14*Math.sin(i*37.1);
 a.putImageData(pic,0,0);return c
}
const sideViews={8:perched(8),10:perched(10),11:perched(11)};
function leafProfile(){
 let c=surface(64,64),a=c.getContext('2d');
 function line(d,col,w){a.strokeStyle=col;a.lineWidth=w;a.stroke(new Path2D(d))}
 a.lineCap='round';
 let wing=new Path2D('M5 34Q10 29 9 24Q8 14 19 10Q32 4 58 2Q52 13 48 18Q46 25 40 27L19 30L5 35Z');
 a.save();a.clip(wing);a.fillStyle='#85502a';a.fillRect(0,0,64,38);a.drawImage(sprites[34],-25,-11,98,60);
 for(let i=0;i<460;i++){a.fillStyle=i%2?'#ffd88940':'#36220f52';a.fillRect((i*31.4)%59,(i*13.77)%34,1.4,1.3)}
 line('M6 34Q28 17 58 2','#59341d',2.5);line('M6 33Q28 16 58 1','#d5ae69',1);
 line('M18 24L18 11M26 19L32 7M33 16L43 16M21 24L32 26','#653921',1.2);
 a.restore();line('M17 30L43 26L49 23','#402415',3);
 line('M29 28L25 34L19 35M36 28L39 34L34 35M42 26L48 32L53 32M48 23Q56 17 63 19M48 24L61 24','#311c10',1.4);
 return c
}
sideViews[33]=leafProfile();
function bug(b){let {x,y,k,a,f}=b,z=b.size*depth(b)*bugZoom(b),im=sprites[appearance(b)],wing=group(k)===1;let phase=t*9+f,motion=Math.max(0,Math.sin(t*1.65+f))**8;fp.clearRect(0,0,112,112);fp.save();fp.translate(56,56);fp.scale(1,squash(b));let side=scene===6&&sideViews[k];fp.rotate(side?a:a+(wing?0:Math.PI/2)+(k===10?.058*motion:0));if(wing)fp.scale(.71+.29*Math.cos(phase),1);if(k===1||k===51)fp.scale(1,1+.052*Math.sin(phase*.6));fp.shadowColor='rgba(15,11,3,.49)';fp.shadowOffsetY=wing?2:1;fp.shadowOffsetX=.5;fp.shadowBlur=wing?1.6:.55;fp.scale(z/50,z/50);if(side){fp.drawImage(side,-25,-25,50,50)}else if(k>=52&&k<=60){
for(let j=0;j<26;j++){let sway=2.1*Math.sin(t*10+f-j*.33)*Math.sin(j*.125);fp.drawImage(im,0,j,26,1,-25+sway,j*50/26-25,50,2.2)}
}else if(k===10){let d=motion*2;fp.drawImage(im,0,0,50,14,-25-d,-25-d,50+2*d,14+d);fp.drawImage(im,0,14,50,36,-25,-11,50,36)
}else if(legMasks[k]&&b.stride!==undefined)strideImage(b,im);else fp.drawImage(im,-25,-25,50,50);fp.restore();let X=Math.round(x)-56,Y=Math.round(y)-56;let pic=p.getImageData(X,Y,112,112),bg=pic.data,src=fp.getImageData(0,0,112,112).data;crisp(src,112);let r=0,g=0,bv=0,n=0;for(let j=48;j<=64;j+=2)for(let i=48;i<=64;i+=2){let q=4*(j*112+i);r+=bg[q];g+=bg[q+1];bv+=bg[q+2];n++
}let tint=[r/n,g/n,bv/n],light=clamp(.57+(r+2*g+bv)/(n*810),.69,1.14);for(let i=0;i<src.length;i+=4){if(!src[i+3])continue;let alpha=src[i+3]/255,shade=light;if(!group(k))shade*=clamp(.84+(bg[i]+bg[i+1])*.0008,.85,1.15);for(let j=0;j<3;j++){let val=src[i+j]*shade,mix=!group(k)?.22:.09;bg[i+j]+=alpha*((1-mix)*val+tint[j]*mix-bg[i+j])
}}p.putImageData(pic,X,Y)
}function layers(){return bugs.slice().sort((a,b)=>Number([1,2].includes(group(a.k)))-Number([1,2].includes(group(b.k))))}
function wildlife(){layers().forEach(bug)}function nestArt(){p.save();p.beginPath();p.moveTo(43,0);p.lineTo(165,0);p.lineTo(165,83);p.bezierCurveTo(144,125,64,125,43,83);p.closePath();p.clip();for(let [i,x,y] of places()){let b=nest[i];if(rush&&rush.slot===i)continue;if(b.egg>0){let r=p.createRadialGradient(x-4,y-8,1,x,y-4,15);r.addColorStop(0,b.special?'#f2e9cf':'#fff2d1');r.addColorStop(1,b.special?'#968264':'#a08360');oval(x,y-5,b.special?9.6:9,b.special?12.7:12,r,.17);for(let j=1;j<(b.special?24:17);j++)oval(x+Math.sin(7*j)*6,y-5+Math.cos(11*j)*8,.65,.5,b.special?'#886342':'#a67c53');}else{let s=(50+Math.round(b.g*.11))*(b.special?1.06:1);let bob=Math.round(Math.sin(t*3+i*2)*(b.h<35?3:1.3)+b.bite*8-(b.call?2*Math.abs(Math.sin(b.call*19)):0));p.save();p.translate(x,y+bob);p.rotate(Math.sin(t*1.2+i*3)*.045+(i===2?-.12:i===0?.12:0));if(b.special)p.filter='saturate(96%) brightness(99%)';let stage=b.g<17?0:b.g<44?1:b.g<75?2:3,img=beg(images[5+stage],stage,b,i);
if(i===2)p.scale(-1,1);
s*=b.g<17?.78:b.g<44?.86:.92;
p.shadowColor='#1a0d0677';p.shadowBlur=2;
p.drawImage(img,-s/2,-s,s,s*2.02);
p.restore()
}}let shadow=p.createLinearGradient(0,87,0,118);shadow.addColorStop(0,'#22130900');shadow.addColorStop(1,'#201306ba');p.fillStyle=shadow;p.fillRect(42,87,125,36);p.restore()
}function stamp(){g.drawImage(low,0,0,832,624)}function tx(s,x,y,size,color='#fff8e2',family=sans,weight=600){g.font=weight+' '+size+'px '+family;g.textAlign='center';g.textBaseline='middle';g.fillStyle=color;g.fillText(s,x,y)
}function shade(s,x,y,n,col,f){g.save();g.shadowColor='#061208';g.shadowBlur=8;g.shadowOffsetY=2;tx(s,x,y,n,col,f);g.restore()
}function box(x,y,w,h,c='#101f1cef',border='',r=6){g.beginPath();g.roundRect(x,y,w,h,r);g.fillStyle=c;g.fill();if(border){g.strokeStyle=border;g.lineWidth=1.4;g.stroke()}}function hit(x,y,w,h){return mx>=x&&mx<=x+w&&my>=y&&my<=y+h}function zone(x,y,w,h,fn){zones.push({x,y,w,h,fn})}function btn(s,x,y,w,h,fn,lit=false){let hi=hit(x,y,w,h)||lit;box(x,y,w,h,hi?'#fff2ca':'#13261fe8','#fff6d19c',5);tx(s,x+w/2,y+h/2+1,21,hi?'#203225':'#fff9ed',serif);zone(x,y,w,h,fn)
}function wash(c='#0a1913a6'){g.fillStyle=c;g.fillRect(0,0,832,624)}function bar(x,y,w,v,col){box(x,y,w,8,'#ffffff36','',3);if(v>0)box(x,y,w*clamp(v/100,0,1),8,col,'',3)}function icon(k,x,y){let sz=scene==="book"?60:50;g.drawImage(sprites[k],x-sz/2,y-sz/2,sz,sz)}function fullscreen(){if(document.fullscreenElement){document.exitFullscreen();return}if(!root.requestFullscreen){notify('この表示では全画面にできません',3);return}try{root.requestFullscreen().catch(()=>notify('この表示では全画面にできません',3))}catch{notify('この表示では全画面にできません',3)}}function fsBtn(){box(759,14,57,52,'#0c201edb','#fcf5ce87');g.strokeStyle='#fff9dd';g.lineWidth=2.8;for(let i of [-1,1])for(let j of [-1,1]){let x=787+i*13,y=40+j*11;g.beginPath();g.moveTo(x-i*9,y);g.lineTo(x,y);g.lineTo(x,y-j*8);g.stroke()
}zone(759,14,57,52,fullscreen)
}function home(){let grad=g.createLinearGradient(0,0,0,624);grad.addColorStop(0,'#101f240c');grad.addColorStop(.55,'#101f2400');grad.addColorStop(1,'#04100ee0');wash(grad);g.save();g.shadowBlur=18;g.shadowColor='#0c2114';g.shadowOffsetY=4;for(let i=0;i<3;i++)tx('巣立ち'[i],535,139+i*93,90,'#fffceb',serif,600);g.restore();box(24,454,148,41,'#102820da');tx(modeName(hard),98,475,20,hard?'#ffa680':'#fff6db');btn('はじめる',24,514,148,62,start,true);btn('昆虫図鑑',181,514,148,62,()=>go('book'));btn('ランキング',338,514,168,62,()=>go('ranks'));btn('遊び方',515,514,148,62,()=>go('help'));btn('設定',672,514,136,62,options);fsBtn()
}function status(){box(15,14,285,64,'#0a201de8');tx('満腹',55,32,17);tx('栄養',55,59,17);bar(90,28,139,hunger,hunger<28?'#ff8666':'#b2da65');bar(90,55,139,food/need*100,'#88d9f0');tx(Math.ceil(hunger),263,32,16);tx(food+'/'+need,263,59,16);let s=Math.max(0,Math.ceil(clock));box(318,14,151,52,'#0a201de8');tx(Math.floor(s/60)+':'+String(s%60).padStart(2,'0'),393,41,27,s<30?'#ff9b78':'#fff7dc');box(486,14,179,52,'#0a201de8');tx(total()+' 点',575,30,20,'#ffdf87');tx('巣立ち '+score+' 羽',575,54,15);{let hi=hit(672,14,70,52);box(672,14,70,52,hi?'#fff2ca':'#13261fe8','#fff6d19c',5);g.save();g.fillStyle=hi?'#203225':'#fff9ed';g.fillRect(696,27,8,26);g.fillRect(710,27,8,26);g.restore();zone(672,14,70,52,()=>{helpIndex=0;pause=true})}fsBtn();if(scene===0){for(let [i,X,Y,yy] of places()){
let b=nest[i],x=X*4,y=Y*4;
if(b.egg)zone(x-43,y-74,86,104,()=>act(i));
else{
box(x-54,yy,108,32,'#091411db');bar(x-46,yy+5,92,b.h,b.h<25?'#f47551':'#bdeb67');bar(x-46,yy+19,92,b.g,'#f8c759');
zone(x-64,y-(Y===110?140:185),128,Y===110?178:223,()=>act(i));zone(x-54,yy,108,32,()=>act(i))
}}if(!nest.some(Boolean))shade('親鳥が餌を食べると、産卵のための栄養が貯まります',416,350,21)
}if(pools[scene])shade(['','','木の幹','草むら','倒木','花畑','木の枝'][scene],76,104,21,'#fff9de',serif);let grad=g.createLinearGradient(0,499,0,624);grad.addColorStop(0,'#07151300');grad.addColorStop(1,'#071513ed');wash(grad);stock();box(644,488,172,38,'#0c201edf');tx(combo+' コンボ',730,508,19,combo?'#ffdd85':'#fff9de');btn('自分で食べる',295,544,206,64,eat);btn(scene===0?'餌探し':'次へ',514,544,135,64,onward,true);btn('巣へ戻る',662,544,154,64,()=>{if(scene!==0)leave(0)},scene!==0)
}let helpIndex=0;
const guide=[[["制限時間内に多くのヒナを巣立たせましょう"],["「餌探し」のボタンを押して、ヒナに食べさせる虫を","捕まえに行きましょう"],["虫を捕まえたら巣に戻りましょう。","ヒナをクリックすると給餌することができます"],["ヒナには空腹度と成長度があり、空腹度が0になると","死亡します。成長度がMAXになると巣立ちます"],["親鳥（プレイヤー）は、虫を食べることで","新たな卵を産む事が出来ます"]],[["画面内の虫がいなくなったら次の画面に行きましょう"],["画面内に虫がまだいるのに次の画面に移動した場合","ペナルティがあります。見落とさないようにしましょう"],["擬態している虫がいるかもしれません。","注意深く観察しましょう"]],[["羽音が聞こえたら、カッコウが托卵した合図です"],["すぐに自分の巣に戻って、","カッコウの卵を巣から落としましょう"],["間違えて自分の卵を落とさないように気を付けてください"]]];
function info(){wash('#061511ad');box(45,30,742,564,'#102820f5','#fff7cf88');tx(pause?'ルール':'遊び方',416,83,32,'#ffedbd',serif);zones=[];
let rows=guide[helpIndex];let y=helpIndex===0?126:161;
g.save();g.font='600 21px '+sans;g.textAlign='left';g.textBaseline='middle';
for(let lines of rows){
 g.fillStyle='#ffda88';g.fillText('●',88,y);
 g.fillStyle='#fff6df';
 for(let line of lines){g.fillText(line,121,y,623);y+=30}
 y+=helpIndex===0?8:30
}
g.restore();
if(helpIndex>0)btn('‹ 前のページ',93,434,207,54,()=>helpIndex--);
tx((helpIndex+1)+' / 3',416,461,23,'#ffdf99');
if(helpIndex<2)btn('次のページ ›',532,434,207,54,()=>helpIndex++);
btn('タイトルへ',93,510,207,55,()=>{pause=false;go('home')});btn('設定',313,510,206,55,options);btn(pause?'つづける':'はじめる',532,510,207,55,()=>{if(pause)pause=false;else start()},true)
}function library(){wash('#1a251ba6');box(28,23,776,578,'#f8f0d7');tx('昆虫図鑑',416,66,33,'#303d27',serif);tx(activeBugs.filter(i=>book[i]).length+' ／ '+activeBugs.length+' 種',689,66,18,'#486041');activeBugs.forEach((i,pos)=>{if(Math.floor(pos/12)!==page)return;let v=types[i],x=52+369*(pos%2),y=94+Math.floor(pos%12/2)*70;box(x,y,355,68,'#e7dcba');if(book[i]){icon(i>=11?i+1:i,x+47,y+34);tx(v[0]+'  〔'+styles[group(i)]+'〕',x+212,y+15,v[0].length>10?13:15,'#362f20');tx('★'.repeat(v[2])+'　＋'+v[1]+'　捕獲 '+book[i]+' 匹',x+213,y+35,14,'#7e5a26');const label=sizeLabel(i),maxed=label.endsWith('　MAX');
tx('捕獲最大サイズ　'+label.replace('　MAX',''),x+(maxed?188:213),y+54,14,'#395848');
if(maxed)tx('MAX',x+307,y+54,17,'#bf1717',sans,900)
}else tx('未発見',x+177,y+34,19,'#827558')
});btn('前へ',60,522,145,50,()=>page=(page+bookPages-1)%bookPages);tx((page+1)+' / '+bookPages,250,548,19,'#303d27');btn('次へ',627,522,145,50,()=>page=(page+1)%bookPages);btn('タイトルへ',296,522,240,50,()=>go('home'))
}function render(){zones=[];p.save();if(scene===3||scene===5){p.translate(flipX?208:0,0);p.scale(flipX?-1:1,1)}p.drawImage(scene===6?forest.c:images[typeof scene==='number'?(scene===5?49:scene):scene==='book'?3:scene==='end'?0:1],0,0);p.restore();if(scene===0){nestArt();if(rush)drawDeparture()}if(pools[scene])wildlife();stamp();eveningLight();if(draft)settings();else if(pause||scene==='help')info();else if(scene==='home')home();else if(scene==='book')library();else if(scene==='ranks')ranking();else if(scene==='end')results();else{status();reveal()}if(life>0&&!pause){let w=Math.min(804,note.length*20+50);box(416-w/2,85,w,42,'#081e18eb');tx(note,416,106,19)}if(welcome){
 zones=[];wash('#061511b0');box(68,205,696,214,'#102820fa','#e6dcae',14);
 tx('小さな虫を探すゲームです。',416,245,25,'#fff6db');tx('大きな画面とマウスでのプレイをおすすめします。',416,286,24,'#fff6db');
 btn('OK',314,323,204,58,()=>{welcome=false},true)
}screen.style.cursor=zones.some(z=>hit(z.x,z.y,z.w,z.h))?'pointer':pools[scene]&&!pause?'crosshair':'default'
}function coords(e){let r=screen.getBoundingClientRect();mx=(e.clientX-r.left)*832/r.width;my=(e.clientY-r.top)*624/r.height}screen.addEventListener('pointermove',coords);screen.addEventListener('pointerleave',()=>{mx=my=-9});screen.addEventListener('click',e=>{if(pendingName||saving||rush)return;unlock();if(flash)return;coords(e);let z=zones.slice().reverse().find(z=>hit(z.x,z.y,z.w,z.h));if(z)z.fn();else if(!draft&&!pause&&pools[scene])catchAt(mx/4,my/4);if(e.pointerType==='touch'||!pools[scene])mx=my=-9;render()
});screen.addEventListener('keydown',e=>{if(welcome||rush||flash)return;if(e.key==='Escape'&&draft){draft=null;return}if(e.key==='Escape'&&typeof scene==='number'&&!document.fullscreenElement){helpIndex=0;pause=!pause};if(e.key.toLowerCase()==='f'&&!e.repeat)fullscreen()
});document.addEventListener('visibilitychange',()=>{soundscape();if(document.hidden&&typeof scene==='number'&&!pause){helpIndex=0;pause=true}});function loop(now){let dt=prev?Math.min(.25,(now-prev)/1000):0;prev=now;music();if(rush)stepFlight(Math.min(.05,dt));else{tick(dt);render()}requestAnimationFrame(loop)}render();requestAnimationFrame(loop)
})().catch(err=>{let msg=document.getElementById('load');msg.hidden=false;msg.textContent='読み込みに失敗しました。GitHub Pages またはローカルサーバーで開いてください。 '+err.message;console.error(err)})