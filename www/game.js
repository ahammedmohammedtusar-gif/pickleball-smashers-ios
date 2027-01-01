{
const D=window.DATA;
const G=32,NET=3,REACH=2.4,HW=10,HL=22,KIT=7;let LIFT=.75;
const $=id=>document.getElementById(id);
const rand=(a,b)=>a+Math.random()*(b-a),clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),pickR=a=>a[Math.random()*a.length|0];
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
function circ(c,x,y,r){c.beginPath();c.arc(x,y,Math.max(.1,r),0,7);c.fill()}
function ell(c,x,y,rx,ry){c.beginPath();c.ellipse(x,y,Math.max(.1,rx),Math.max(.1,ry),0,0,7);c.fill()}
if(!CanvasRenderingContext2D.prototype.roundRect)CanvasRenderingContext2D.prototype.roundRect=function(x,y,w,h){this.rect(x,y,w,h)};
const localDay=(o=0)=>{const d=new Date(Date.now()+o*864e5);return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()};

/* ---------- loading ---------- */
let toLoad=0,loaded=0,booted=false;
function img(src){const i=new Image();toLoad++;i.onload=i.onerror=()=>{loaded++;tick()};i.src=src;return i}
function tick(){if(booted)return;$('pfill').style.width=Math.round(loaded/Math.max(1,toLoad)*100)+'%';if(loaded>=toLoad)boot()}

/* ---------- characters ---------- */
const frames=list=>list.map(f=>({img:img(f.u),ax:f.ax,h:f.h,hx:f.hx,hy:f.hy,ha:f.ha,bk:f.bk,mir:f.mir}));
function mkB(n,acc,key){const s=D.SPR[key],c={n,acc,key,ifr:img(s.front),ib:img(s.back),ifc:img(s.face)};
  if(D.POSES[key])c.poses={front:frames(D.POSES[key].front),back:frames(D.POSES[key].back)};return c}
function mkP(key,n,acc,price,tag){const m=D.META[key];
  return {n,acc,key,price,tag,prem:true,face:m.face,ifr:img(m.front[0].u),ib:img(m.back[0].u),ifc:img(m.face),poses:{front:frames(m.front),back:frames(m.back)}}}
const BASE=[mkB('Sakura','#ff4f9a','Sakura'),mkB('Kai','#38bdf8','Kai'),mkB('Mika','#8b5cf6','Mika'),mkB('Ren','#ff8c42','Ren'),mkB('Amira','#14b8a6','Amira')];
const BOSS=mkB('Captain Yuki','#e11d48','Yuki');
const PREM=[mkP('faris','Prince Faris','#d4a017',5000,'Legendary'),mkP('asad','Asad','#b91c1c',2500,'Epic'),mkP('layla','Layla','#c9a227',2500,'Epic'),
  mkP('noor','Noor','#b8860b',2500,'Epic'),mkP('omar','Omar','#a16207',1500,'Rare'),mkP('rayan','Rayan','#2563eb',1500,'Rare'),
  mkP('yusuf','Yusuf','#eab308',1500,'Rare'),mkP('zain','Zain','#78716c',1500,'Rare'),mkP('bilal','Bilal','#ca8a04',1500,'Rare')];
{const m={"front": [{"u": "img/gio_f0.webp", "ax": 0.5, "h": 1.0, "hx": 0.32, "hy": 0.45, "ha": -0.5, "bk": 0}, {"u": "img/gio_f1.webp", "ax": 0.51, "h": 1.06, "hx": 0.07, "hy": 0.39, "ha": 2.9, "bk": 0}, {"u": "img/gio_f1.webp", "ax": 0.51, "h": 1.06, "hx": 0.07, "hy": 0.39, "ha": 2.9, "bk": 0}, {"u": "img/gio_f3.webp", "ax": 0.5, "h": 1.0, "hx": 0.77, "hy": 0.2, "ha": 1.25, "bk": 0}, {"u": "img/gio_f4.webp", "ax": 0.5, "h": 1.0, "hx": 0.85, "hy": 0.24, "ha": 1.1, "bk": 0}], "back": [{"u": "img/gio_b0.webp", "ax": 0.5, "h": 1.0, "hx": 0.89, "hy": 0.41, "ha": 0.4, "bk": 0}, {"u": "img/gio_b1.webp", "ax": 0.49, "h": 1.06, "hx": 0.93, "hy": 0.43, "ha": 3.0, "bk": 0}, {"u": "img/gio_b2.webp", "ax": 0.5, "h": 1.06, "hx": 0.9, "hy": 0.42, "ha": 3.0, "bk": 0}, {"u": "img/gio_b0.webp", "ax": 0.5, "h": 1.0, "hx": 0.89, "hy": 0.41, "ha": 0.4, "bk": 0}, {"u": "img/gio_b0.webp", "ax": 0.5, "h": 1.0, "hx": 0.89, "hy": 0.41, "ha": 0.4, "bk": 0}]};PREM.unshift({n:'Giovanni',acc:'#7c3aed',key:'gio',price:0,gp:200,tag:'Real Player',prem:true,face:'img/gio_face.webp',big:'img/gio_menu.webp',ifr:img(m.front[0].u),ib:img(m.back[0].u),ifc:img('img/gio_face.webp'),poses:{front:frames(m.front),back:frames(m.back)}})}

{const DEF={f0:[.5,1,.32,.45,-.5],f1:[.51,1.06,.07,.39,2.9],f3:[.5,1,.77,.2,1.25],f4:[.5,1,.85,.24,1.1],b0:[.5,1,.89,.41,.4],b1:[.49,1.06,.93,.43,3]};const F=(k,p)=>{const o=DEF[p];return {u:'img/'+k+'_'+p+'.webp',ax:o[0],h:o[1],hx:o[2],hy:o[3],ha:o[4],bk:0}};
{const m={front:[F('crown','f0'),F('crown','f1'),F('crown','f1'),F('crown','f3'),F('crown','f4')],back:[F('crown','b0'),F('crown','b1'),F('crown','b1'),F('crown','b0'),F('crown','b0')]};PREM.push({n:'Crown King',acc:'#eab308',key:'crown',price:2500,tag:'Epic',prem:true,face:'img/crown_face.webp',big:'img/crown_menu.webp',ifr:img(m.front[0].u),ib:img(m.back[0].u),ifc:img('img/crown_face.webp'),poses:{front:frames(m.front),back:frames(m.back)}})}
{const m={front:[F('nightace','f0'),F('nightace','f1'),F('nightace','f1'),F('nightace','f3'),F('nightace','f4')],back:[F('nightace','b0'),F('nightace','b1'),F('nightace','b1'),F('nightace','b0'),F('nightace','b0')]};PREM.push({n:'Night Ace',acc:'#7c3aed',key:'nightace',price:5000,tag:'Legendary',prem:true,face:'img/nightace_face.webp',big:'img/nightace_menu.webp',ifr:img(m.front[0].u),ib:img(m.back[0].u),ifc:img('img/nightace_face.webp'),poses:{front:frames(m.front),back:frames(m.back)}})}}
const CP=window.CPOSE||[],CPK=CP.map(m=>m.k);
const COUNTRY=CP.map(m=>({n:m.n,acc:'#1e3a8a',key:'c_'+m.k,price:1500,tag:'Country',prem:true,country:true,face:m.face,big:m.front[0].u,ifr:img(m.front[0].u),ib:img(m.back[0].u),ifc:img(m.face),poses:{front:frames(m.front),back:frames(m.back)}}))
  .concat(((window.UPG||{}).skins||[]).filter(c=>!CPK.includes(c.k)).map(c=>({n:c.n,acc:'#1e3a8a',key:'c_'+c.k,price:1500,tag:'Country',prem:true,country:true,face:'img/skinface_'+c.k+'.webp',big:'img/skin_'+c.k+'.webp',ifr:img('img/skin_'+c.k+'.webp'),ib:img('img/skin_'+c.k+'.webp'),ifc:img('img/skinface_'+c.k+'.webp'),soon:!['canada','uk','japan'].includes(c.k)})));
const hasHand=c=>!!(c.poses&&c.poses.front[0]&&c.poses.front[0].hx!=null);
PREM.forEach(c=>{if(!hasHand(c))c.soon=true});COUNTRY.forEach(c=>{if(!hasHand(c))c.soon=true});
PREM.push(...COUNTRY.filter(c=>!c.soon));
/* hand fix: snap the paddle onto the real hand and hold it head-up */
function handFix(f,idx){try{if(!f||f.hx==null||f._hf)return;const im=f.img;if(!im||!im.complete||!im.naturalWidth)return;f._hf=1;
  const H=200,W=Math.max(1,Math.round(im.naturalWidth*H/im.naturalHeight)),c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(im,0,0,W,H);
  const d=x.getImageData(0,0,W,H).data,m=new Uint8Array(W*H),y0=Math.floor(H*.28),y1=Math.floor(H*.78);
  for(let y=y0;y<y1;y++)for(let i=0;i<W;i++){const k=(y*W+i)*4,r=d[k],gg=d[k+1],b=d[k+2],a=d[k+3],mx=Math.max(r,gg,b),mn=Math.min(r,gg,b);if(a>200&&r>70&&r>gg&&gg>b*.9&&r-b>18&&mx-mn>18&&r<252)m[y*W+i]=1}
  const cx0=f.hx*W,cy0=f.hy*H;let best=null;const st=[];
  for(let q=0;q<W*H;q++){if(m[q]!==1)continue;let n=0,sx=0,sy=0;st.push(q);m[q]=2;while(st.length){const v=st.pop(),vx=v%W,vy=(v-vx)/W;n++;sx+=vx;sy+=vy;
      if(vx>0&&m[v-1]===1){m[v-1]=2;st.push(v-1)}if(vx<W-1&&m[v+1]===1){m[v+1]=2;st.push(v+1)}if(vy>0&&m[v-W]===1){m[v-W]=2;st.push(v-W)}if(vy<H-1&&m[v+W]===1){m[v+W]=2;st.push(v+W)}}
    if(n<6)continue;const bx=sx/n,by=sy/n,dd=Math.hypot(bx-cx0,by-cy0);if(!best||dd<best[0])best=[dd,bx,by]}
  if(best){const xi=Math.min(W-1,Math.max(0,Math.round(cx0))),yi=Math.min(H-1,Math.max(0,Math.round(cy0)));let near=false;
    for(let yy=Math.max(0,yi-5);yy<=Math.min(H-1,yi+5)&&!near;yy++)for(let xx=Math.max(0,xi-5);xx<=Math.min(W-1,xi+5);xx++)if(d[(yy*W+xx)*4+3]>60){near=true;break}
    const sw=idx===3||idx===4,ok=sw?(!near&&best[0]<W*.45):(best[0]>W*.06&&best[0]<W*.45);if(ok){f.hx=best[1]/W;f.hy=best[2]/H}}
  if(idx<3){let ha=f.ha||0;while(ha>Math.PI)ha-=2*Math.PI;while(ha<-Math.PI)ha+=2*Math.PI;if(Math.abs(ha)>1.2)ha=.75*(f.hx>=f.ax?1:-1);f.ha=ha}}catch(e){}}
function handFixAll(){[...BASE,...PREM].forEach(c=>{if(!c||!c.poses||c.cu)return;['front','back'].forEach(sd=>(c.poses[sd]||[]).forEach((f,i)=>{if(!f||f.hx==null)return;if(f.img.complete&&f.img.naturalWidth)handFix(f,i);else f.img.addEventListener('load',()=>handFix(f,i),{once:true})}))})}
try{handFixAll()}catch(e){}
const ALLC=PREM.filter(c=>!c.soon).concat([BOSS]);
const PADS=[{k:'gold',n:'Gold Hex',price:1000,reach:.35,pow:0,perk:'Bigger sweet spot'},{k:'red',n:'Red Blade',price:1500,reach:0,pow:4,perk:'Harder drives and smashes'},
  {k:'bolt',n:'Gold Bolt',price:1500,reach:.25,pow:3,perk:'Reach and power'},{k:'royal',n:'Royal Flame',price:3000,reach:.45,pow:5,perk:'Best reach and power'}];
PADS.forEach(p=>{p.orig=true;p.img='img/paddle_'+p.k+'.webp';p.r=p.k==='royal'?'legendary':p.k==='gold'?'rare':'epic';p.t=p.pow&&p.reach?'balanced':p.pow?'power':'control'});
{const U=window.UPG||{pads:[],skins:[]},PR={common:500,rare:1000,legendary:3000},M={common:.5,rare:1,legendary:1.6},TN={power:'Power',control:'Control',spin:'Spin',balanced:'Balanced'};
 U.pads.forEach(p=>{const m=M[p.r];let pow=0,reach=0;if(p.t==='power')pow=3*m;else if(p.t==='control')reach=.3*m;else if(p.t==='spin'){pow=1.5*m;reach=.15*m}else{pow=2*m;reach=.2*m}
   PADS.push({k:p.k,n:p.n,price:PR[p.r],reach:+reach.toFixed(2),pow:+pow.toFixed(1),r:p.r,t:p.t,img:'img/pad_'+p.k+'.webp',perk:TN[p.t]+(pow?' +'+pow.toFixed(1)+' power':'')+(reach?' +'+Math.round(reach*100)/100+' reach':'')})})}
const COURTS=D.COURTS;COURTS.unshift(...[{"k": "skyroof", "n": "Sunset Sky Rooftop", "price": 2000, "img": "img/court_skyroof.webp?v=2", "th": "img/courtthumb_skyroof.webp?v=2", "w": 941, "h": 1672, "rows": [737, 857, 951, 1045, 1279], "fx": [283, 653], "nx": [112, 826]}, {"k": "garden", "n": "Garden Lounge", "price": 1500, "img": "img/court_garden.webp?v=2", "th": "img/courtthumb_garden.webp?v=2", "w": 941, "h": 1671, "rows": [736, 856, 950, 1044, 1277], "fx": [283, 653], "nx": [112, 827]}, {"k": "club", "n": "Pickleball Club", "price": 2000, "img": "img/court_club.webp?v=2", "th": "img/courtthumb_club.webp?v=2", "w": 941, "h": 1671, "rows": [735, 855, 949, 1043, 1277], "fx": [283, 654], "nx": [111, 828]}, {"k": "lakeside", "n": "Lakeside Royal", "price": 2500, "img": "img/court_lakeside.webp?v=2", "th": "img/courtthumb_lakeside.webp?v=2", "w": 941, "h": 1670, "rows": [736, 855, 948, 1042, 1276], "fx": [280, 655], "nx": [109, 829]}, {"k": "palace", "n": "Desert Palace", "price": 3000, "img": "img/court_palace.webp?v=2", "th": "img/courtthumb_palace.webp?v=2", "w": 941, "h": 1671, "rows": [704, 825, 919, 1013, 1250], "fx": [281, 656], "nx": [105, 832]}]);COURTS.push(...[{"k": "home_og", "n": "SWS Home Court Classic", "price": 0, "img": "img/court_home_og.webp", "th": "img/courtthumb_home_og.webp", "w": 720, "h": 1279, "rows": [420, 583, 693, 804, 1124], "fx": [187, 527], "nx": [37, 687], "og": "classic"}, {"k": "skyroof_og", "n": "Sunset Sky Rooftop Classic", "price": 2000, "img": "img/court_skyroof_og.webp", "th": "img/courtthumb_skyroof_og.webp", "w": 720, "h": 1279, "rows": [401, 557, 649, 734, 1008], "fx": [181, 541], "nx": [14, 703], "og": "skyroof"}, {"k": "garden_og", "n": "Garden Lounge Classic", "price": 1500, "img": "img/court_garden_og.webp", "th": "img/courtthumb_garden_og.webp", "w": 720, "h": 1279, "rows": [461, 562, 636, 705, 941], "fx": [198, 526], "nx": [6, 714], "og": "garden"}, {"k": "club_og", "n": "Pickleball Club Classic", "price": 2000, "img": "img/court_club_og.webp", "th": "img/courtthumb_club_og.webp", "w": 720, "h": 1278, "rows": [483, 558, 631, 699, 917], "fx": [213, 516], "nx": [6, 714], "og": "club"}, {"k": "lakeside_og", "n": "Lakeside Royal Classic", "price": 2500, "img": "img/court_lakeside_og.webp", "th": "img/courtthumb_lakeside_og.webp", "w": 720, "h": 1279, "rows": [461, 562, 634, 701, 944], "fx": [192, 524], "nx": [6, 714], "og": "lakeside"}, {"k": "palace_og", "n": "Desert Palace Classic", "price": 3000, "img": "img/court_palace_og.webp", "th": "img/courtthumb_palace_og.webp", "w": 720, "h": 1279, "rows": [428, 525, 602, 673, 919], "fx": [200, 520], "nx": [6, 714], "og": "palace"}, {"k": "tropical_og", "n": "Tropical Club Classic", "price": 300, "img": "img/court_tropical_og.webp", "th": "img/courtthumb_tropical_og.webp", "w": 720, "h": 1278, "rows": [364, 567, 673, 769, 1107], "fx": [193, 533], "nx": [29, 693], "og": "tropical"}, {"k": "city_og", "n": "City Lights Stadium Classic", "price": 300, "img": "img/court_city_og.webp", "th": "img/courtthumb_city_og.webp", "w": 720, "h": 1279, "rows": [420, 583, 693, 804, 1124], "fx": [187, 527], "nx": [37, 687], "og": "city"}, {"k": "island_og", "n": "Island Resort Classic", "price": 300, "img": "img/court_island_og.webp", "th": "img/courtthumb_island_og.webp", "w": 720, "h": 1279, "rows": [337, 551, 671, 769, 1133], "fx": [160, 560], "nx": [51, 673], "og": "island"}, {"k": "rooftop_og", "n": "Rooftop Lounge Classic", "price": 400, "img": "img/court_rooftop_og.webp", "th": "img/courtthumb_rooftop_og.webp", "w": 720, "h": 1279, "rows": [351, 560, 680, 776, 1103], "fx": [173, 547], "nx": [51, 673], "og": "rooftop"}, {"k": "sunset_og", "n": "Sunset Rooftop Classic", "price": 400, "img": "img/court_sunset_og.webp", "th": "img/courtthumb_sunset_og.webp", "w": 720, "h": 1279, "rows": [391, 576, 680, 764, 1093], "fx": [181, 544], "nx": [20, 697], "og": "sunset"}]);COURTS.forEach(c=>c.price={300:1000,400:1500,500:2000,800:3000}[c.price]||c.price);
const CLASSIC=[['Blue','#2a63c4','#4c8fe0'],['Green','#2f7d52','#4fa874'],['Purple','#5a3db0','#7f63d6'],['Clay','#b0503a','#d27458'],['Pink','#c8457f','#e978aa']];
const ST=[{sp:12,err:.16,pw:26,wob:1.6},{sp:14,err:.12,pw:28,wob:1.3},{sp:16.5,err:.085,pw:31,wob:1},{sp:19,err:.06,pw:34,wob:.7},{sp:21.5,err:.04,pw:37,wob:.45}];
const MATE={sp:17,err:.07,pw:31,wob:.8};
const DIVS=[{n:'3.0 Beginner',fee:100,cur:'c',win:[250,3],ru:[120,0],semi:20,lv:1,st:[0,1,1]},{n:'3.5 Intermediate',fee:200,cur:'c',win:[450,5],ru:[200,0],semi:30,lv:5,st:[1,2,2]},
  {n:'4.0 Advanced',fee:10,cur:'g',win:[200,25],ru:[0,12],semi:40,lv:10,st:[2,3,3]},{n:'5.0 Pro',fee:20,cur:'g',win:[0,55],ru:[0,25],semi:50,lv:20,st:[3,4,4]}];
const feeTxt=d=>'free',przTxt=p=>[p[0]?p[0]+' coins':'',p[1]?p[1]+' gems':''].filter(Boolean).join(' + ');
const MIS=[{k:'win',n:'Win 1 match',goal:1,c:100,g:0},{k:'smash',n:'Hit 5 smashes',goal:5,c:60,g:0},{k:'pts',n:'Win 15 points',goal:15,c:60,g:2}];
const DAYS=[{c:100},{c:150},{c:200},{c:250},{c:300},{c:400},{c:500,g:10,o:1}];
const SAY=['Nice shot!','GG!','Rematch?','Salaam!','Oops!','SMASH!!','Lucky!',"Let's go!"],CPUSAY=['Nice!','Hmph!','Again!','Too easy!','Lucky shot!','Not bad!'];

window.addEventListener('error',()=>{if(!window.__errSent){window.__errSent=1;try{window.CLOUD&&window.CLOUD.stat('err')}catch(e){}}});
/* ---------- wallet ---------- */
let WAL={diff:1,stats:{w:0,l:0,streak:0,best:0,smash:0,aces:0,pts:0,by:{}},wk:{key:'',win:0,smash:0,tour:0,cl:[]},lantern:false,big:false,lefty:false,cb:false,tut:false,chat:[],snd:true,mv:.25,sv:.8,welcome:false,vip:{until:0,day:'',week:''},coins:500,gems:50,own:[],pads:[],pad:'',courts:[],court:'classic',freeCourt:false,ccol:0,xp:0,name:'',team:'',logo:'',trophies:[],daily:{last:'',streak:0},mis:{d:'',win:0,smash:0,pts:0,cl:[]},pick:0};
try{const o=JSON.parse(localStorage.getItem('psWallet2')||'null');if(o)Object.assign(WAL,o)}catch(e){}
WAL.vip=WAL.vip||{until:0,day:'',week:''};WAL.stats=WAL.stats||{w:0,l:0,streak:0,best:0,smash:0,aces:0,pts:0,by:{}};WAL.wk=WAL.wk||{key:'',win:0,smash:0,tour:0,cl:[]};WAL.skin=WAL.skin||'';
function saveW(){if(typeof IS_ADMIN!=='undefined'&&IS_ADMIN){WAL.coins=Math.max(WAL.coins,999999999);WAL.gems=Math.max(WAL.gems,999999999)}WAL.updated=Date.now();try{localStorage.setItem('psWallet2',JSON.stringify(WAL))}catch(e){}cloudSave()}
const CH=[];function syncCH(){CH.length=0;PREM.forEach(c=>{if(!c.soon&&WAL.own.includes(c.key))CH.push(c)});if(!CH.length)CH.push(PREM.find(c=>c.key==='bilal'));if(WAL.pick>=CH.length)WAL.pick=0}
syncCH();
const me=()=>CH[WAL.pick];
PADS.push(...[['signature','SWS Signature','legendary','balanced',3000,.45,5],['stormwolf','Storm Wolf','epic','power',2000,.15,4.5],['firedragon','Fire Dragon','epic','power',2000,.1,5],['galaxy','Galaxy Spin','rare','spin',1200,.2,2],['nature','Nature Breeze','rare','control',1200,.35,1],['icepeak','Ice Peak','rare','control',1200,.35,1.5],['madinah','Madinah Gold','legendary','balanced',3000,.4,5],['neoncity','Neon City','epic','spin',2000,.25,3.5],['usaelite','USA Elite','legendary','balanced',3000,.4,5],['sakura','Sakura Blossom','rare','spin',1200,.2,2]].map(([k,n,r,t,price,reach,pow])=>({k:'x_'+k,n,price,reach,pow,r,t,img:'img/pad_x_'+k+'.webp',perk:{power:'Power',control:'Control',spin:'Spin',balanced:'Balanced'}[t]+' +'+pow+' power +'+reach+' reach',premium:1})));
PADS.push({k:'sws_gold',n:'SWS Pro Gold',price:3000,reach:.4,pow:5,r:'legendary',t:'balanced',img:'img/paddle_sws_gold.webp',perk:'Big reach and power'},{k:'sws_navy',n:'SWS Elite Pro',price:1500,reach:.15,pow:4,r:'epic',t:'power',img:'img/paddle_sws_navy.webp',perk:'Power +4'},{k:'sws_green',n:'SWS Emerald',price:1500,reach:.35,pow:1,r:'epic',t:'control',img:'img/paddle_sws_green.webp',perk:'Control, bigger sweet spot'});
[['playbasic','SWS Play Basic','common',.1,1,'control'],['carbon','SWS Carbon Pro','rare',.2,3,'power'],['pearl','SWS Pearl Elite','rare',.35,1,'control'],['nebula','SWS Nebula','epic',.3,4,'balanced'],['aurora','SWS Aurora X','epic',.4,3,'spin'],['royalpro','SWS Royal Pro','legendary',.5,6,'balanced']].forEach(([k,n,r,reach,pow,t])=>PADS.push({k:'ch_'+k,n,r,reach,pow,t,price:0,chest:true,img:'img/pad_fc_'+k+'.webp',perk:'Chest only · '+({power:'Power',control:'Control',spin:'Spin',balanced:'Balanced'}[t])}));
const LOOT={common:60,rare:28,epic:10,legendary:2},NOLOOT=['f5','f33','f34','f36','f40'];
const inLoot=p=>!NOLOOT.includes(p.k);
const DUPE={common:[150,0],rare:[300,0],epic:[600,0],legendary:[0,10]},RC={common:'#9ca3af',rare:'#3b82f6',epic:'#a855f7',legendary:'#f5b301'},RORD=['common','rare','epic','legendary'];
function rollR(o){let x=Math.random()*100;for(const [k,v] of Object.entries(o)){if(x<v)return k;x-=v}return 'common'}
const PVAL={common:500,rare:1000,epic:1500,legendary:3000},sellV=p=>Math.round(PVAL[p.r]*.4),dupC=p=>Math.round(PVAL[p.r]*.8),dupG=p=>Math.round(PVAL[p.r]*.8/50);
function lootRoll(){WAL.pity=(WAL.pity||0)+1;let r=rollR(LOOT);if(r!=='epic'&&r!=='legendary'&&WAL.pity>=(GCFG.pity==null?10:(+GCFG.pity||1e9)))r=Math.random()<.17?'legendary':'epic';if(r==='epic'||r==='legendary')WAL.pity=0;
  const p=pickR(PADS.filter(q=>q.r===r&&inLoot(q))),dup=WAL.pads.includes(p.k)||LOOTRES.some(x=>x&&x.p===p);if(!dup)WAL.pads.push(p.k);return {p,dup,done:!dup,re:false,rw:dup?'':'NEW!'}}
let LOOTRES=[];
/* ---- 4 fixed chests: each gives one paddle of its rarity that you don't own yet; you see every possible paddle first ---- */
const CHP=()=>Object.assign({common:40,rare:80,epic:150,legendary:300},GCFG.ch||{});
const RNM={common:'Common',rare:'Rare',epic:'Epic',legendary:'Legendary'};
const chestLeft=r=>PADS.filter(p=>p.r===r&&inLoot(p)&&!WAL.pads.includes(p.k));
const hasFreeCh=()=>(WAL.freeOpen||0)>0||(vipOn()&&WAL.vipOpen!==localDay());
function chestPick(){if(GCFG.offLoot&&!IS_ADMIN)return shMsg('Chests are paused for a moment. Please try again later.');sheet('Pick a chest',()=>{const P=CHP();
  $('shB').innerHTML='<p style="margin:0 0 6px">Each chest always gives <b>one paddle of that rarity you don\'t have yet</b>. Tap a chest to see everything inside before you open it.</p><div class="list">'+RORD.map(r=>{const n=chestLeft(r).length;return '<button class="div chrow" data-cr="'+r+'" style="--rc:'+RC[r]+'"'+(n?'':' disabled')+'><i class="chic">🎁</i><div style="flex:1"><b>'+RNM[r]+' chest</b><small>'+(n?n+' paddle'+(n>1?'s':'')+' you can still get':'✓ You own them all')+'</small></div><span class="chpr"><i class="gem"></i>'+P[r]+'</span></button>'}).join('')+'</div>'+(hasFreeCh()?'<div class="row"><button class="btn gold" id="chFree">🎁 Use your FREE Common chest</button></div>':'');
  $('shB').querySelectorAll('[data-cr]').forEach(b=>b.onclick=()=>chestView(b.dataset.cr));if($('chFree'))$('chFree').onclick=()=>chestView('common',true)})}
function chestView(r,free){if(GCFG.offLoot&&!IS_ADMIN)return shMsg('Chests are paused for a moment. Please try again later.');const L=chestLeft(r),cost=free?0:CHP()[r];
  sheet(RNM[r]+' chest',()=>{if(!L.length){$('shB').innerHTML='<p>🎉 You already own every '+r+' paddle!</p><div class="row"><button class="btn" id="chBk">Other chests</button></div>';$('chBk').onclick=chestPick;return}
    $('shB').innerHTML='<p style="margin:0 0 6px">You will get <b>1 of these '+L.length+' '+r+' paddle'+(L.length>1?'s':'')+'</b> (each '+Math.round(100/L.length)+'% chance). You never get one you already own.</p><div class="chgrid">'+L.map(p=>'<div style="--rc:'+RC[r]+'"><img src="'+p.img+'" alt=""><b>'+H$(p.n.replace('SWS ',''))+'</b><small>'+H$(p.perk)+'</small></div>').join('')+'</div>'+
    '<div class="row"><button class="btn gold" id="chGo">'+(free?'🎁 Open FREE':'Open for <i class="gem" style="width:14px;height:14px;display:inline-block;vertical-align:-2px"></i> '+cost)+'</button><button class="btn dark" id="chBk">Other chests</button></div><p style="font-size:12px;color:var(--soft);margin:2px 0">You have '+WAL.gems.toLocaleString()+' gems.</p>';
    $('chBk').onclick=chestPick;$('chGo').onclick=()=>chestOpen(r,free)})}
function chestOpen(r,free){const L=chestLeft(r),cost=free?0:CHP()[r];if(!L.length)return chestView(r);if(free&&!hasFreeCh())return toast('NO FREE CHEST LEFT');
  if(!IS_ADMIN&&WAL.gems<cost)return sheet('Not enough gems',()=>{$('shB').innerHTML='<p>The '+RNM[r]+' chest costs '+cost+' gems. You have '+WAL.gems+'.</p><div class="row"><button class="btn gold" id="toGems">Get gems</button><button class="btn dark" id="chBk">Back</button></div>';$('toGems').onclick=()=>{$('lootS').hidden=true;shop('gems')};$('chBk').onclick=()=>chestView(r)});
  if(free){if(WAL.freeOpen>0)WAL.freeOpen--;else WAL.vipOpen=localDay()}
  if(!IS_ADMIN)WAL.gems-=cost;cstat('chests',1);qAdd('open');if(cost)cstat('gemsOut',cost);const p=pickR(L);WAL.pads.push(p.k);LOOTRES=[{p,dup:false,done:true,re:false,rw:'NEW!'}];saveW();homeHud();lootHud();$('sheet').hidden=true;showLoot()}
function chestWide(){const h=document.querySelector('#lootS>.hfit');if(!h||$('lPick'))return;const P=CHP(),cards={lCc:'common',lCr:'rare',lCe:'epic',lCl:'legendary'};
  h.insertAdjacentHTML('beforeend','<button class="lpick" id="lPick" style="left:29.187%;top:74.389%;width:40.669%;height:13.177%">🎁 PICK A CHEST</button>'+Object.entries(cards).map(([id,r])=>{const e=$(id);return '<span class="lcpr" data-lr="'+r+'" style="left:'+e.style.left+';top:calc('+e.style.top+' + '+e.style.height+' - 6%);width:'+e.style.width+';height:5%"><i class="gem"></i>'+P[r]+'</span>'}).join(''));
  $('lPick').onclick=e=>{e.stopPropagation();chestPick()};const pt=document.querySelector('#lootS .lpity');if(pt)pt.style.display='none';h.insertAdjacentHTML('beforeend','<div class="lcover" style="left:20.2%;top:90.2%;width:58.8%;height:6.6%">✅ You always see what\'s inside before you open · no repeats</div>')}
function lootOpen(n,free){if(GCFG.offLoot&&!IS_ADMIN)return shMsg('The Loot Box is paused for a moment. Please try again later.');const cost=free?0:n===1?(GCFG.lb1!=null?+GCFG.lb1:100):(GCFG.lb6!=null?+GCFG.lb6:500);if(WAL.gems<cost)return sheet('Not enough gems',()=>{$('shB').innerHTML='<p>You need '+cost+' gems and have '+WAL.gems+'.</p><div class="row"><button class="btn gold" id="toGems">Get gems</button></div>';$('toGems').onclick=()=>{$('lootS').hidden=true;shop('gems')}});
  if(free){if(WAL.freeOpen>0)WAL.freeOpen--;else WAL.vipOpen=localDay()}
  WAL.gems-=cost;cstat('chests',n);qAdd('open');if(cost)cstat('gemsOut',cost);LOOTRES=[];for(let i=0;i<n;i++)LOOTRES.push(lootRoll());saveW();homeHud();lootHud();showLoot()}
function dupBtns(r,i){return r.done?'<em>'+r.rw+'</em>':'<span class="dup">Already owned</span><div class="dbt"><button data-dc="'+i+'">'+dupC(r.p)+' coins</button><button data-dg="'+i+'">'+dupG(r.p)+' gems</button>'+(r.re?'':'<button data-dr="'+i+'">Open again</button>')+'</div>'}
function lootCard(r,i){return '<div style="--rc:'+RC[r.p.r]+'"><img src="'+r.p.img+'" alt=""><b>'+H$(r.p.n.replace('SWS ',''))+'</b>'+dupBtns(r,i)+'</div>'}
function showLoot(){const res=LOOTRES,best=res.reduce((a,b)=>RORD.indexOf(b.p.r)>RORD.indexOf(a.p.r)?b:a),cc=RC[best.p.r];
  const ov=document.createElement('div');ov.id='chov';
  const body=()=>{if(res.length===1){const r=res[0],p=r.p;return '<div class="rays" style="--rc:'+RC[p.r]+'"></div><img src="'+p.img+'" alt=""><span class="rt" style="background:'+RC[p.r]+'">'+p.r.toUpperCase()+'</span><b>'+H$(p.n)+'</b><small>'+H$(p.perk)+'</small>'+(r.dup&&!r.done?dupBtns(r,0):'<em>'+(r.dup?r.rw:'NEW PADDLE!')+'</em>')+'<div class="row">'+(r.dup?'':'<button class="btn gold" id="chEq">Equip</button>')+'<button class="btn dark" id="chOk">OK</button></div>'}
    return '<div class="rays" style="--rc:'+cc+'"></div><b>'+res.length+' PADDLES!</b><div class="l10 l6">'+res.map(lootCard).join('')+'</div><div class="row"><button class="btn gold" id="chOk">OK</button></div>'};
  ov.innerHTML='<div class="chbox" style="--cc:'+cc+'"><i></i></div><div class="chres" hidden>'+body()+'</div>';document.body.appendChild(ov);SFX.beep();
  const redraw=()=>{ov.querySelector('.chres').innerHTML=body();lootHud();homeHud()};
  setTimeout(()=>{ov.querySelector('.chbox').classList.add('open');SFX.cheer()},1300);setTimeout(()=>{ov.querySelector('.chbox').style.visibility='hidden';ov.querySelector('.chres').hidden=false;SFX.go()},1800);
  ov.addEventListener('click',e=>{const t=e.target,d=t.dataset;
    if(d.dc!=null){const r=res[+d.dc];earn(dupC(r.p));r.done=true;r.rw='+'+dupC(r.p)+' coins';SFX.coin();redraw()}
    if(d.dg!=null){const r=res[+d.dg];earn(0,dupG(r.p));r.done=true;r.rw='+'+dupG(r.p)+' gems';SFX.coin();redraw()}
    if(d.dr!=null){const i=+d.dr;res[i]=null;const n=lootRoll();n.re=true;res[i]=n;saveW();SFX.go();redraw()}
    if(t.id==='chOk'){res.forEach(r=>{if(r&&!r.done){earn(dupC(r.p));r.done=true}});saveW();ov.remove();lootHud();homeHud()}
    if(t.id==='chEq'){WAL.pad=res[0].p.k;saveW();ov.remove();toast('EQUIPPED!')}})}
function lootHud(){const l=lvlOf(WAL.xp);$('lName').textContent=WAL.name||'Player';$('lLv').textContent=l;$('lCoins').textContent=IS_ADMIN?'∞':WAL.coins.toLocaleString();$('lGems').textContent=IS_ADMIN?'∞':WAL.gems.toLocaleString();
  const fr=hasFreeCh();$('lFree').hidden=!fr;$('lFree').textContent=(WAL.freeOpen>0?'FREE CHEST x'+WAL.freeOpen:'VIP FREE CHEST');chestWide();portrait($('lAv'),me());setTimeout(tallSync,0)}
function lootScreen(){$('sheet').hidden=true;$('lootS').hidden=false;lootHud()}
function lootList(r){sheet((r?r[0].toUpperCase()+r.slice(1)+' paddles':'What is inside'),()=>{const L=PADS.filter(p=>!r||p.r===r).sort((a,b)=>RORD.indexOf(b.r)-RORD.indexOf(a.r));
  $('shB').innerHTML='<p>'+(r?'Chance to get a '+r+' paddle: <b>'+LOOT[r]+'%</b>.':'Odds: Common 60% · Rare 28% · Epic 10% · Legendary 2%. Supporter Club members get one free open every day.')+' Guaranteed Epic or better within 10 opens. Already own it? Take coins or gems (80% of its value), or open again once.</p>'+padCards(L)})}
{const i=PADS.findIndex(p=>p.k==='f5');if(i>=0)PADS.splice(i,1);if(WAL.pad==='f5')WAL.pad=''}
const LANGS={en:'English',ar:'العربية',ur:'اردو',hi:'हिन्दी',bn:'বাংলা',es:'Español'};
const TR={
ar:{'Aim in the glowing box':'صوّب داخل المربع المضيء','AUTO SERVE SOON':'إرسال تلقائي قريبًا',Auto:'تلقائي',Dink:'دينك',Drive:'درايف',Smash:'سماش',Lob:'لوب',Chat:'دردشة','◀ Back':'◀ رجوع',SERVE:'إرسال',READY:'جاهز','I got it':'لي!','You go':'لك!',"LET'S PLAY!":'لنلعب!','AIM & SERVE':'صوّب وأرسل','NET!':'شبكة!','OUT!':'خارج!','FAULT!':'خطأ!','SIDE OUT':'تبديل الإرسال','POINT!':'نقطة!','ACE!':'آس!','AUTO SERVE':'إرسال تلقائي','Quick rules':'قواعد سريعة',Ready:'جاهز',
 r1:'أرسل من خلف خط القاعدة إلى المربع القطري المقابل. اسحب للتصويب ثم اضغط إرسال. إذا تأخرت مرتين، ترسل اللعبة عنك.',r2:'يجب أن ترتد الكرة بعد الإرسال وبعد الرد (قاعدة الارتدادين).',r3:'ممنوع ضرب الكرة في الهواء داخل منطقة المطبخ.',r4:'الجهة المُرسِلة فقط تسجّل النقاط. أول من يصل إلى {n} بفارق نقطتين.',r5a:'الزوجي: اضغط «لي!» أو «لك!» لتحديد من يضرب.',r5b:'لكل جهة 3 أوقات مستقطعة حتى 3 دقائق لكل منها.'},
ur:{'Aim in the glowing box':'چمکتے خانے میں نشانہ لیں','AUTO SERVE SOON':'جلد خودکار سروس',Auto:'آٹو',Dink:'ڈنک',Drive:'ڈرائیو',Smash:'اسمیش',Lob:'لاب',Chat:'چیٹ','◀ Back':'◀ واپس',SERVE:'سروس',READY:'تیار','I got it':'میرا!','You go':'آپ کا!',"LET'S PLAY!":'آئیں کھیلیں!','AIM & SERVE':'نشانہ لیں، سروس کریں','NET!':'نیٹ!','OUT!':'آؤٹ!','FAULT!':'فالٹ!','SIDE OUT':'سائیڈ آؤٹ','POINT!':'پوائنٹ!','ACE!':'ایس!','AUTO SERVE':'خودکار سروس','Quick rules':'مختصر قواعد',Ready:'تیار',
 r1:'بیس لائن کے پیچھے سے ترچھے خانے میں سروس کریں۔ نشانہ لینے کے لیے گھسیٹیں، پھر سروس دبائیں۔ دو بار دیر کرنے پر گیم خود سروس کر دے گی۔',r2:'سروس اور واپسی دونوں میں گیند کا پہلے ٹپا کھانا ضروری ہے (دو ٹپّے کا اصول)۔',r3:'کچن کے اندر ہوا میں گیند مارنا منع ہے۔',r4:'صرف سروس کرنے والی ٹیم پوائنٹ بناتی ہے۔ پہلے {n} تک، دو پوائنٹ کے فرق سے جیت۔',r5a:'ڈبلز: «میرا!» یا «آپ کا!» دبا کر گیند کا فیصلہ کریں۔',r5b:'ہر ٹیم کے پاس 3 ٹائم آؤٹ ہیں، ہر ایک زیادہ سے زیادہ 3 منٹ۔'},
hi:{'Aim in the glowing box':'चमकते बॉक्स में निशाना लगाएँ','AUTO SERVE SOON':'जल्द ऑटो सर्व',Auto:'ऑटो',Dink:'डिंक',Drive:'ड्राइव',Smash:'स्मैश',Lob:'लॉब',Chat:'चैट','◀ Back':'◀ वापस',SERVE:'सर्व',READY:'तैयार','I got it':'मेरा!','You go':'तुम्हारा!',"LET'S PLAY!":'चलो खेलें!','AIM & SERVE':'निशाना लगाओ, सर्व करो','NET!':'नेट!','OUT!':'आउट!','FAULT!':'फ़ॉल्ट!','SIDE OUT':'साइड आउट','POINT!':'पॉइंट!','ACE!':'ऐस!','AUTO SERVE':'ऑटो सर्व','Quick rules':'मुख्य नियम',Ready:'तैयार',
 r1:'बेसलाइन के पीछे से तिरछे बॉक्स में सर्व करें। निशाना लगाने के लिए खींचें, फिर सर्व दबाएँ। दो बार देर करने पर गेम अपने आप सर्व कर देगा।',r2:'सर्व और रिटर्न दोनों में गेंद को पहले टप्पा खाना ज़रूरी है (दो-टप्पा नियम)।',r3:'किचन के अंदर वॉली करना मना है।',r4:'सिर्फ़ सर्व करने वाली टीम पॉइंट बनाती है। पहले {n} तक, 2 पॉइंट के अंतर से जीत।',r5a:'डबल्स: गेंद के लिए «मेरा!» या «तुम्हारा!» दबाएँ।',r5b:'हर टीम के पास 3 टाइमआउट हैं, हर एक 3 मिनट तक।'},
bn:{'Aim in the glowing box':'জ্বলজ্বলে ঘরে লক্ষ্য করো','AUTO SERVE SOON':'শিগগিরই অটো সার্ভ',Auto:'অটো',Dink:'ডিংক',Drive:'ড্রাইভ',Smash:'স্ম্যাশ',Lob:'লব',Chat:'চ্যাট','◀ Back':'◀ ফিরে যাও',SERVE:'সার্ভ',READY:'প্রস্তুত','I got it':'আমার!','You go':'তোমার!',"LET'S PLAY!":'চলো খেলি!','AIM & SERVE':'লক্ষ্য করো, সার্ভ করো','NET!':'নেট!','OUT!':'আউট!','FAULT!':'ফল্ট!','SIDE OUT':'সাইড আউট','POINT!':'পয়েন্ট!','ACE!':'এস!','AUTO SERVE':'অটো সার্ভ','Quick rules':'মূল নিয়ম',Ready:'প্রস্তুত',
 r1:'বেসলাইনের পেছন থেকে কোণাকুণি ঘরে সার্ভ করো। লক্ষ্য ঠিক করতে টেনে আনো, তারপর সার্ভ চাপো। দুবার দেরি করলে গেম নিজেই সার্ভ করবে।',r2:'সার্ভ আর রিটার্ন দুটোতেই বল আগে মাটিতে পড়তে হবে (দুই-বাউন্স নিয়ম)।',r3:'কিচেনের ভেতরে ভলি করা যাবে না।',r4:'শুধু সার্ভ করা দলই পয়েন্ট পায়। প্রথমে {n}, ২ পয়েন্টের ব্যবধানে জয়।',r5a:'ডাবলস: বলের জন্য «আমার!» বা «তোমার!» চাপো।',r5b:'প্রতি দলের ৩টি টাইমআউট, প্রতিটি সর্বোচ্চ ৩ মিনিট।'},
es:{'Aim in the glowing box':'Apunta al cuadro brillante','AUTO SERVE SOON':'SAQUE AUTOMÁTICO PRONTO',Auto:'Auto',Dink:'Dink',Drive:'Drive',Smash:'Remate',Lob:'Globo',Chat:'Chat','◀ Back':'◀ Atrás',SERVE:'SACAR',READY:'LISTO','I got it':'¡Mía!','You go':'¡Tuya!',"LET'S PLAY!":'¡A JUGAR!','AIM & SERVE':'APUNTA Y SACA','NET!':'¡RED!','OUT!':'¡FUERA!','FAULT!':'¡FALTA!','SIDE OUT':'CAMBIO DE SAQUE','POINT!':'¡PUNTO!','ACE!':'¡ACE!','AUTO SERVE':'SAQUE AUTOMÁTICO','Quick rules':'Reglas rápidas',Ready:'Listo',
 r1:'Saca desde detrás de la línea de fondo, en diagonal al cuadro contrario. Arrastra para apuntar y toca SACAR. Si tardas demasiado dos veces, el juego saca por ti.',r2:'El saque y la devolución deben botar primero (regla de los dos botes).',r3:'No se puede volear dentro de la cocina.',r4:'Solo puntúa el equipo que saca. Gana quien llegue primero a {n} con 2 de ventaja.',r5a:'Dobles: toca «¡Mía!» o «¡Tuya!» para pedir la bola.',r5b:'Cada lado tiene 3 tiempos muertos de hasta 3 minutos.'}};
const REN={r1:'Serve from behind the baseline, cross-court into the diagonal box. Drag to aim, then tap SERVE. If you wait too long twice, the game serves for you.',r2:'The serve and the return must bounce first (two-bounce rule).',r3:'No volleys inside the kitchen.',r4:'Only the serving side scores. First to {n}, win by 2.',r5a:'Doubles: tap “I got it” or “You go” to call the ball.',r5b:'Each side has 3 timeouts of up to 3 minutes.'};
const T=s=>{const L=TR[WAL.lang];return (L&&L[s])||REN[s]||s};
function applyLang(){const l=WAL.lang||'en';document.documentElement.lang=l;
  document.querySelectorAll('#shots [data-s],#shots2 [data-s]').forEach(b=>{b.dataset.en=b.dataset.en||b.textContent;b.textContent=T(b.dataset.en)});
  [['chatB','Chat'],['mBack','◀ Back']].forEach(([id,k])=>{const e=$(id);if(e)e.textContent=T(k)});
  document.querySelectorAll('#callbar [data-c]').forEach(b=>{b.dataset.en=b.dataset.en||b.textContent;b.textContent=T(b.dataset.en)});
  const q=$('qRules');if(q)q.textContent=T('Quick rules');const r=$('rules');if(r)r.dir=(l==='ar'||l==='ur')?'rtl':'ltr'}
/* ---------- safety: name filter ---------- */
const BAD=['fuck','shit','bitch','bastard','asshole','dick','pussy','cunt','slut','whore','nigger','nigga','faggot','retard','porn','sex','nazi','hitler','rape','chutiya','madarchod','bhenchod','harami','kutta','randi','gandu','khanki'];
function cleanTxt(s){let o=s;for(const w of BAD){o=o.replace(new RegExp('(^|[^a-z])('+w.split('').join('[^a-z\\s]?')+')(?=[^a-z]|$)','gi'),(m,p,x)=>p+'*'.repeat(x.length))}return o}
/* ---------- age check ---------- */
/* Age group from Apple or Google, asked only where the law requires it (for example Texas). Kept in memory only, never saved or sent. */
const AGE={band:'unknown',required:false};
AGE.ready=(async()=>{const C=window.Capacitor,P=C&&C.Plugins&&C.Plugins.AgeCheck;if(!P||!C.isNativePlatform||!C.isNativePlatform())return;
 try{const r=await P.get();if(r){AGE.band=r.band||'unknown';AGE.required=!!r.required}}catch(e){}})();
const ageWait=()=>Promise.race([AGE.ready,new Promise(r=>setTimeout(r,20000))]);
const ageChild=()=>AGE.band==='0',ageMinor=()=>AGE.band!=='18'&&(AGE.band!=='unknown'||AGE.required);
AGE.ready.then(()=>{try{applyKid()}catch(e){}});
const isKid=()=>ageChild()?true:WAL.byr?new Date().getFullYear()-WAL.byr<=13:!!WAL.kid;
function kidBlock(){if(!isKid())return false;shMsg('Purchases are turned off for players under 13.');return true}
function ageCheck(next){sheet('Welcome!',()=>{const y=new Date().getFullYear();
  $('shB').innerHTML='<p>What year were you born?</p><div class="fld"><select id="byr" style="width:100%;font:800 18px Nunito;padding:10px;border-radius:12px;border:2px solid var(--gold);background:#0d0620;color:#fff" aria-label="Year you were born"><option value="" selected disabled>Choose your birth year</option>'+Array.from({length:100},(_,i)=>y-i).map(v=>'<option>'+v+'</option>').join('')+'</select></div><div class="row"><button class="btn gold" id="byOk">Continue</button></div>';
  $('byOk').onclick=()=>{if(!$('byr').value)return shMsg('Please choose your birth year.');const age=y-+$('byr').value;WAL.age=true;WAL.byr=+$('byr').value;WAL.kid=age<=13;saveW();$('sheet').hidden=true;applyKid();try{tallSet();if($('homeT'))buildHomeT()}catch(e){}next()}});$('shX').hidden=true}
function applyKid(){const c=$('chatB');if(c)c.hidden=isKid()}
/* ---------- invite friends ---------- */
function myCode(){if(!WAL.code){const A='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';WAL.code='PS'+Array.from({length:6},()=>A[Math.floor(Math.random()*A.length)]).join('');saveW()}return WAL.code}
function inviteSheet(){sheet('Invite friends',()=>{const c=myCode(),played=(WAL.stats.w+WAL.stats.l)||0;
  $('shB').innerHTML='<p>Share your code. When a friend joins with it and plays 3 matches, you both get <b>20 gems</b>.</p><div class="li" style="justify-content:space-between"><b style="font:28px Bangers,sans-serif;letter-spacing:3px;color:var(--gold)">'+c+'</b><button id="shareC">Share</button></div>'+
   (WAL.refBy?'<p>You joined with code <b>'+H$(WAL.refBy)+'</b>. '+(WAL.refPaid?'Your 20 gems were added.':'Play '+Math.max(0,3-played)+' more match'+(3-played===1?'':'es')+' to get 20 gems.')+'</p>':'<div class="fld"><label>Have a friend\'s code?</label><input id="refIn" maxlength="8" placeholder="PS......" style="text-transform:uppercase"></div><div class="row"><button class="btn gold" id="refGo">Use code</button></div>')+
   '<p style="font-size:12px;color:var(--soft)">Codes are checked online in the store app. Each player can use one code.</p>';
  $('shareC').onclick=()=>{const t='Play Pickleball Smashers with me! Use my code '+c+' to get 20 free gems.';if(navigator.share)navigator.share({text:t}).catch(()=>{});else{try{navigator.clipboard.writeText(t);shMsg('Copied! Paste it to your friends.')}catch(_){shMsg(t)}}};
  if(!WAL.refBy)$('refGo').onclick=()=>{const v=$('refIn').value.trim().toUpperCase();if(!/^PS[A-Z2-9]{6}$/.test(v))return shMsg('That code does not look right.');if(v===c)return shMsg('You cannot use your own code.');WAL.refBy=v;saveW();refCheck();shRender();shMsg('Code added!')}})}
function refCheck(){if(WAL.refBy&&!WAL.refPaid&&(WAL.stats.w+WAL.stats.l)>=3){WAL.refPaid=true;earn(0,20);saveW();toast('+20 GEMS!')}}
/* ---------- rewarded ads (test mode) ---------- */
const AD_MAX=5;
function adsLeft(){if(WAL.adDay!==localDay()){WAL.adDay=localDay();WAL.ads=0}return AD_MAX-(WAL.ads||0)}
function watchAd(reward,done){if(isKid())return shMsg('Ads are off for players under 13.');if(adsLeft()<=0)return shMsg('No more ads today. Come back tomorrow!');
  const ov=document.createElement('div');ov.id='adov';let n=5;ov.innerHTML='<div><b>Ad</b><p>A short video ad plays here in the store app.</p><span id="adN">5</span></div>';document.body.appendChild(ov);
  const it=setInterval(()=>{n--;$('adN').textContent=n;if(n<=0){clearInterval(it);ov.remove();WAL.ads=(WAL.ads||0)+1;reward();saveW();homeHud();SFX.coin();done&&done()}},1000)}

/* ---------- cloud accounts ---------- */
window.psName=()=>WAL.name||'Player';
var cloudT=0;function cloudSave(now){const C=window.CLOUD;if(!C||!C.user)return;clearTimeout(cloudT);if(now===true){C.saveWal(WAL).catch(()=>{});return}cloudT=setTimeout(()=>C.saveWal(WAL).catch(()=>{}),2500)}
const walSum=w=>'Level '+lvlOf(w.xp||0)+' · '+(w.coins||0).toLocaleString()+' coins · '+(w.gems||0)+' gems · '+((w.own||[]).length)+' players';
function useWal(w){Object.keys(WAL).forEach(k=>delete WAL[k]);Object.assign(WAL,w);saveW();syncCH();applyLang();applyKid();homeHud()}
async function cloudRestore(){const C=window.CLOUD;try{const u=await C.restore();if(u){const r=await C.loadWal();if(r&&r.updated>(WAL.updated||0))useWal(r.wal)}}catch(e){}cloudExtras()}
window.onCloudReady=cloudRestore;
const PROVN={google:'Google',apple:'Apple',facebook:'Facebook',email:'email'};
function authMsg(e,prov){const m=String((e&&(e.code||e.message))||e);
  if(/operation-not-allowed|configuration-not-found|invalid-provider/.test(m))return (PROVN[prov]||'This')+' sign-in is not available right now. Please use Google.';
  if(/popup-closed|cancelled-popup|user-cancel/.test(m))return 'Sign-in was closed. Tap the button to try again.';
  if(/popup-blocked/.test(m))return 'Your browser blocked the sign-in window. Allow pop-ups and try again.';
  if(/account-exists-with-different-credential/.test(m))return 'This email already has an account with another sign-in. Use Google (or the one you used first).';
  if(/invalid-email/.test(m))return 'That email does not look right.';
  if(/weak-password/.test(m))return 'Password must be at least 6 characters.';
  if(/email-already-in-use/.test(m))return 'This email already has an account. Tap SIGN IN instead.';
  if(/invalid-credential|wrong-password|user-not-found|invalid-login/.test(m))return 'Email or password is not right. Try again or tap Forgot password.';
  if(/too-many-requests/.test(m))return 'Too many tries. Please wait a few minutes.';
  if(/network/.test(m))return 'No internet connection. Please try again.';
  return 'Sign-in did not finish: '+(e&&e.message||m)}
function emailSheet(){sheet('Email sign-in',()=>{$('shB').innerHTML='<div class="fld"><label for="emE">Email</label><input type="email" id="emE" autocomplete="email" placeholder="you@email.com"></div><div class="fld"><label for="emP">Password (6+ characters)</label><input type="password" id="emP" autocomplete="current-password" placeholder="Password"></div><div class="row"><button class="btn gold" id="emIn">Sign in</button><button class="btn" id="emNew">Create account</button></div><div class="row"><button class="btn dark" id="emFg">Forgot password</button></div>';
  const v=()=>[$('emE').value.trim(),$('emP').value];const C=window.CLOUD;
  $('emIn').onclick=()=>{const [e,p]=v();doSignIn('email',()=>C.signInEmail(e,p,false))};$('emNew').onclick=()=>{const [e,p]=v();doSignIn('email',()=>C.signInEmail(e,p,true))};
  $('emFg').onclick=async()=>{const [e]=v();if(!e)return shMsg('Type your email first, then tap Forgot password.');try{await C.resetPass(e);shMsg('Check your email for a link to reset your password.')}catch(er){shMsg(authMsg(er,'email'))}}})}
async function doSignIn(prov,fn){const C=window.CLOUD;await ageWait();if(isKid())return shMsg('Sign-in is for players 13 and older. You can still play, and your progress is saved on this device.');if(prov==='email'&&!fn)return emailSheet();try{shMsg('Signing in…');await (fn?fn():C.signIn(prov));const r=await C.loadWal();
    if(r&&r.wal&&JSON.stringify(r.wal)!==JSON.stringify(WAL)){return sheet('Choose your save',()=>{$('shB').innerHTML='<p>This account already has saved progress. Which one do you want to keep?</p><div class="list"><button class="div" id="useC"><div><b>Cloud save</b><small>'+walSum(r.wal)+'</small></div></button><button class="div" id="useD"><div><b>This device</b><small>'+walSum(WAL)+'</small></div></button></div><p style="font-size:12px;color:var(--soft)">The one you don\'t pick is replaced.</p>';
      $('useC').onclick=()=>{useWal(r.wal);accountSheet();shMsg('Cloud save loaded!')};$('useD').onclick=()=>{C.saveWal(WAL);accountSheet();shMsg('This device is now saved to your account.')}})}
    await C.saveWal(WAL);cloudExtras();shRender();shMsg('Signed in! Your progress is saved to your account.')}catch(e){shMsg(authMsg(e,prov))}}
function helpSheet(){sheet('Help / Contact us',()=>{$('shB').innerHTML='<p style="font-size:13px"><a href="terms.html" target="_blank" style="color:var(--gold)">Terms of Service</a> · <a href="privacy.html" target="_blank" style="color:var(--gold)">Privacy Policy</a> · © SSS Global Supply LLC</p><p>Tell us what happened. We reply inside the game. Phone support: <a href="tel:+17372756542" style="color:var(--gold)">(737) 275-6542</a></p><p style="font-size:11px;color:var(--soft)">Music from Pixabay: Keyframe Audio, Monume, ArpMedia, Vaitsez, JuniorSoundays.</p><div class="fld"><label>Topic</label><select id="hCat" style="width:100%;font:800 16px Nunito;padding:8px;border-radius:10px;border:2px solid var(--gold);background:#0d0620;color:#fff"><option>Payment</option><option>Bug</option><option>Account</option><option>Report</option><option selected>Other</option></select></div><div class="fld"><label>Subject</label><input id="hSub" maxlength="60" placeholder="Short title"></div><div class="fld"><label>Message</label><textarea id="hMsg" maxlength="600" rows="5" style="width:100%;font:700 15px Nunito;border-radius:10px;padding:8px" placeholder="What happened?"></textarea></div><div class="row"><button class="btn gold" id="hGo">Send</button></div>';$('hGo').onclick=async()=>{const sub=cleanTxt($('hSub').value.trim()),m=cleanTxt($('hMsg').value.trim());if(!sub||!m)return shMsg('Add a subject and a message.');$('hGo').disabled=true;try{await window.CLOUD.ticket(sub,$('hCat').value,m);shMsg('Sent! We will reply inside the game.');$('hSub').value='';$('hMsg').value=''}catch(e){shMsg(e.message||String(e))}$('hGo').disabled=false}})}
function accountSheet(){sheet('Account',()=>{const C=window.CLOUD,u=C.user,demo=C.mode==='demo';
  if(!u){$('shB').innerHTML='<p>Sign in to save your progress online. Your coins, gems, players, paddles, rating and club follow you to any phone, iPhone or the website.</p><div class="list">'+['google','apple','facebook','email'].filter(p=>signOn(p)&&(p==='google'||(window.SIGNIN||[]).includes(p))).map(p=>{const on=signOn(p);return '<button class="div sgn'+(on?'':' soon')+'" data-sg="'+p+'"><div><b>'+(p==='email'?'✉️ Continue with email':'Continue with '+(PROVN[p]||'Google'))+'</b>'+(on?'':'<small>Not available</small>')+'</div></button>'}).join('')+'</div>'+(demo?'<p style="font-size:12px;color:var(--soft)">Demo mode: accounts are kept on this device until the game server is connected.</p>':'');
    $('shB').querySelectorAll('[data-sg]').forEach(x=>x.onclick=()=>{const p=x.dataset.sg;if(!signOn(p))return shMsg((p==='email'?'Email':PROVN[p]||'This')+' sign-in is not available right now. Please use another option.');doSignIn(p)});return}
  const d=u.dupr;
  $('shB').innerHTML='<div class="li" style="justify-content:space-between"><div class="t"><small>Your player ID</small><b style="font:28px Bangers,sans-serif;letter-spacing:3px;color:var(--gold)">'+u.pid+'</b><small>Friends find you with this ID.</small></div><button id="cpId">Copy</button></div>'+
   '<p>Signed in with '+(u.provider||'your account')+'. '+(demo?'Saved on this device (demo mode).':'Progress saves to the cloud automatically.')+'</p>'+
   '<div class="fld"><label>Pickleball rating</label>'+(d?'<div class="li"><div class="t"><b>Rating '+H$(String(d.rating||'—'))+'</b><small>Self-reported</small></div><button id="dEdit">Edit</button></div>':'<button class="btn gold" id="dEdit" style="width:100%">Add my rating</button>')+'</div>'+
   '<div class="row"><button class="btn gold" id="frOpen">👥 Friends & requests</button><button class="btn" id="shCard">📤 Share my card</button></div>'+
   '<div class="row"><button class="btn dark" id="soB">Sign out</button></div><div class="fld" style="margin-top:14px"><label>Danger zone</label><button class="btn dark" id="delAcc" style="width:100%;color:#fca5a5">Delete my account</button><small style="display:block;margin-top:4px;color:var(--soft)">Deletes your online account, progress, friends and group membership. Purchases are not refunded.</small></div><p style="font-size:12px;text-align:center"><a href="terms.html" target="_blank" style="color:var(--gold)">Terms</a> · <a href="privacy.html" target="_blank" style="color:var(--gold)">Privacy</a> · © SSS Global Supply LLC</p>';
  $('cpId').onclick=()=>{try{navigator.clipboard.writeText(u.pid);shMsg('Copied!')}catch(_){shMsg(u.pid)}};
  $('dEdit').onclick=duprSheet;$('soB').onclick=async()=>{await C.signOut();IS_ADMIN=false;adminBtn();shRender();shMsg('Signed out. Progress stays on this device.')};
  $('frOpen').onclick=()=>{$('sheet').hidden=true;friendsScr('friends')};$('shCard').onclick=shareCard;
  $('delAcc').onclick=async()=>{const b=$('delAcc');const st=+(b.dataset.s||0);if(st===0){b.dataset.s=1;b.textContent='Are you sure? Tap again';return}if(st===1){b.dataset.s=2;b.textContent='LAST CHANCE: tap to delete forever';return}
    b.disabled=true;b.textContent='Deleting…';try{await C.deleteAccount();try{localStorage.clear()}catch(_){}toast('ACCOUNT DELETED');setTimeout(()=>location.reload(),900)}catch(e){b.disabled=false;b.dataset.s=0;b.textContent='Delete my account';shMsg('Could not delete: '+(e.message||e))}}})}
function duprSheet(){const C=window.CLOUD,d=(C.user&&C.user.dupr)||{};sheet('My rating',()=>{
  $('shB').innerHTML='<p>Add your real-life pickleball rating so friends and clubs can see your level.</p><div class="fld"><label for="dRt">Your rating (2.0 to 8.0)</label><input id="dRt" inputmode="decimal" maxlength="5" value="'+H$(String(d.rating||''))+'" placeholder="e.g. 3.75"></div><div class="row"><button class="btn gold" id="dSave">Save</button></div><p style="font-size:12px;color:var(--soft)">You type this yourself, so it shows as self-reported.</p>';
  $('dSave').onclick=async()=>{const rt=parseFloat(String($('dRt').value).replace(',','.'));if(!(rt>=2&&rt<=8))return shMsg('Ratings are between 2.0 and 8.0.');
    await C.setDupr({id:'',rating:rt.toFixed(2)});accountSheet();shMsg('Rating saved!')}})}

/* ---------- clubs ---------- */
const BADGES=['👑','🦁','🔥','⚡','🌙','⭐','🏆','🎯','🦅','🐯','💎','🌴'];
let clubTab='members',chatOff=null;const BLK=()=>WAL.block||(WAL.block=[]);
function blockP(uid,name){if(!uid)return;const L=BLK();if(!L.includes(uid))L.push(uid);(WAL.blockN=WAL.blockN||{})[uid]=name||WAL.blockN[uid]||'Player';saveW()}
function unblockP(uid){WAL.block=BLK().filter(x=>x!==uid);if(WAL.blockN)delete WAL.blockN[uid];saveW()}
const isBlk=u=>!!u&&BLK().some(b=>b===u||String(u).split('-')[0]===b);
function blockedSheet(){sheet('🚫 Blocked players',()=>{const L=BLK(),N=WAL.blockN||{};$('shB').innerHTML='<p style="font-size:13px;color:var(--soft)">Blocked players can\'t send you messages, invites, challenges or cheers, and you won\'t see their chat.</p>'+(L.length?'<div class="list">'+L.map(u=>'<div class="li"><div class="t"><b>'+H$(N[u]||'Player')+'</b><small>'+H$(String(u).slice(0,10))+'</small></div><button data-ub="'+H$(u)+'">Unblock</button></div>').join('')+'</div>':'<p>You have not blocked anyone.</p>');
  $('shB').querySelectorAll('[data-ub]').forEach(b=>b.onclick=()=>{unblockP(b.dataset.ub);toast('UNBLOCKED');blockedSheet()})})}
function onlFriendBtn(o){const C=window.CLOUD;if(!C||!C.user)return[];const L=(o.opp||[]).filter(Boolean).map(u=>({u,p:(o.pids||{})[u]})).filter(x=>x.p&&x.p!==C.user.pid);if(!L.length)return[];
  return [['➕ Add friend',async()=>{$('ov').hidden=false;let ok=0;for(const x of L){try{const r=await C.friendReq(x.p);ok++;toast(r==='ok'?'ALREADY FRIENDS':'FRIEND REQUEST SENT')}catch(e){toast(String(e.message||e).toUpperCase())}}const b=[...$('ovR').querySelectorAll('button')].find(b=>/Add friend/.test(b.textContent));if(b&&ok){b.textContent='✓ Request sent';b.disabled=true}},'']]}
function oppActions(o){const ids=(o.opp||[]).filter(Boolean),N=o.names||{},sl=o.slots||{};const nm=u=>{const k=Object.keys(sl).find(x=>sl[x]===u);return (k&&N[k])||'Player'};
  sheet('Report or block',()=>{$('shB').innerHTML='<div class="list">'+ids.map((u,i)=>'<div class="li"><div class="t"><b>'+H$(nm(u))+'</b></div><button data-orp="'+i+'">🚩 Report</button><button data-obk="'+i+'">'+(isBlk(u)?'Blocked':'🚫 Block')+'</button></div>').join('')+'</div>';
    $('shB').querySelectorAll('[data-orp]').forEach(b=>b.onclick=()=>{const u=ids[+b.dataset.orp];reportSheet({uid:u,name:nm(u),pid:'',text:'(online match '+(o.code||'')+')'})});
    $('shB').querySelectorAll('[data-obk]').forEach(b=>b.onclick=()=>{const u=ids[+b.dataset.obk];blockP(String(u).split('-')[0],nm(u));toast('BLOCKED');oppActions(o)})})}
function needSign(t){sheet(t,()=>{$('shB').innerHTML='<p>Sign in first so your club, chat and stars are saved to your account.</p><div class="row"><button class="btn gold" id="toAcc">Sign in</button></div>';$('toAcc').onclick=accountSheet})}
async function clubSheet(tab){if(tab)clubTab=tab;const C=window.CLOUD;if(chatOff){chatOff();chatOff=null}if(!C.user)return needSign('Clubs');const club=await C.myClub();if(!club)return clubFind();
  sheet(club.badge+' '+club.name,()=>{if(chatOff){chatOff();chatOff=null}const b=$('shB');
    CLUBC={name:club.name,tag:club.tag};const gl=glvOf(club.xp);
    b.innerHTML='<div class="gban" style="background-image:url(img/soc/banner_'+(club.banner||0)+'.webp)"><div class="gbadge"><img class="gfr" src="img/soc/frame_'+gl+'.webp" alt="">'+(club.bimg!=null?'<img class="gbi" src="img/soc/badge_'+club.bimg+'.webp" alt="">':'<span class="gbe">'+H$(club.badge||'🛡️')+'</span>')+'</div><div class="gbt"><b>'+H$(club.name)+'</b><small>Group level '+gl+(gl<5?' · '+((GLV[gl]||0)-(club.xp||0))+' stars to level '+(gl+1):' · MAX')+'</small><small>#'+H$(club.code||club.id)+' · '+CTI[club.type||'open']+(club.minLv>1?' · Lv '+club.minLv+'+':'')+'</small><small>Your role: '+H$(club.myRole||'Member')+'</small></div></div><div class="row" style="margin:6px 0">'+(OFF(club.myRole)?'<button class="btn dark" id="gSty">⚙️ Settings</button>':'')+'<button class="btn dark" id="gShr">📤 Invite</button><button class="btn dark" id="gGc">💬 Global chat</button></div>'+'<p style="margin:0">['+H$(club.tag)+'] · '+club.count+'/'+(25+5*gl)+' members · ⭐ '+((club.week&&club.week.stars)||0)+' stars this week</p>'+(club.desc?'<p style="margin:4px 0 0;font-size:13px">'+H$(club.desc)+'</p>':'')+
     '<div class="tabs">'+[['members','Members'],['chat','Chat'],['polls','Polls'],['clash','Clash']].concat(OFFE(club.myRole)?[['reqs','Requests']]:[]).map(([k,l])=>'<button data-ct="'+k+'" class="'+(clubTab===k?'on':'')+'">'+l+'</button>').join('')+'</div><div id="cBody"><small>Loading…</small></div>';
    b.querySelectorAll('[data-ct]').forEach(x=>x.onclick=()=>{clubTab=x.dataset.ct;shRender()});if($('gSty'))$('gSty').onclick=()=>clanSettings(club);$('gShr').onclick=()=>clanInvite(club);$('gGc').onclick=()=>{$('sheet').hidden=true;globalChat('global')};
    const cb=$('cBody');
    if(clubTab==='members')C.members(club.id).then(L=>{const RO=r=>ROLES.indexOf(r||'Member');L.sort((a,b)=>RO(a.role)-RO(b.role)||(b.stars||0)-(a.stars||0));const top=L.slice().sort((a,b)=>(b.stars||0)-(a.stars||0))[0];cb.innerHTML=(top&&top.stars?'<p style="margin:4px 0">🏅 Player of the week: <b>'+H$(top.name)+'</b> · ⭐ '+top.stars+'</p>':'')+'<div class="list">'+L.map((m,i)=>'<button class="li gm" data-gm="'+i+'"><img class="grole" src="'+roleImg(m.role)+'" alt=""><div class="t"><b>'+H$(m.name)+(m.uid===C.user.uid?' (you)':'')+'</b><small>'+(m.role||'Member')+'</small></div><b style="color:var(--gold)">⭐ '+(m.stars||0)+'</b></button>').join('')+'</div><div class="row"><button class="btn dark" id="lvC">Leave club</button></div>';
      cb.querySelectorAll('[data-gm]').forEach(x=>x.onclick=()=>memberMenu(club,L[+x.dataset.gm],club.myRole||'Member'));
      $('lvC').onclick=()=>{if($('lvC').dataset.s!=='1'){$('lvC').dataset.s='1';$('lvC').textContent='Tap again to leave';return}C.leaveClub().then(()=>{$('sheet').hidden=true;toast('LEFT CLUB')})}});
    if(clubTab==='chat'){if(GCFG.offChat&&!IS_ADMIN){cb.innerHTML='<p>Chat is paused for a moment.</p>';return}if(window.CLOUD.user&&window.CLOUD.user.muted){cb.innerHTML='<p>You are muted and cannot use chat right now.</p>';return}if(isKid()){cb.innerHTML='<p>Chat is turned off for players under 13.</p>';return}
      cb.innerHTML=(club.pin&&club.pin.text?'<div class="cpin"><span>📌 <b>'+H$(club.pin.name||'')+'</b> '+chatTxt(club.pin.text)+'</span>'+(OFF(club.myRole)?'<button id="cUnpin">✕ Unpin</button>':'')+'</div>':'')+'<div id="cMsgs" class="cmsgs"></div><div class="row" style="margin-top:6px"><input id="cIn" maxlength="120" placeholder="Say something nice…" style="flex:1"><button class="btn gold" id="cSend">Send</button></div><p style="font-size:11px;color:var(--soft)">Be kind. Hold a message to react ❤️ · tap it to report or block.</p>';
      if($('cUnpin'))$('cUnpin').onclick=async()=>{try{await C.clubSettings(club.id,{pin:null});toast('UNPINNED');clubSheet('chat')}catch(e){toast('COULD NOT UNPIN')}};
      chatOff=C.listenChat(club.id,M=>{const e=$('cMsgs');if(!e)return;const MV=M.filter(m=>!BLK().includes(m.uid));e.innerHTML=MV.map((m,i)=>'<div class="cm'+(m.uid===C.user.uid?' me':'')+'" data-mi="'+i+'"><b>'+H$(m.name)+'</b> '+chatTxt(m.text)+rxHtml(m)+'</div>').join('')||'<small>No messages yet. Say salaam!</small>';e.scrollTop=e.scrollHeight;
        e.querySelectorAll('[data-mi]').forEach(x=>{const m=MV[+x.dataset.mi];rxBind(x,m);x.onclick=()=>{if(m.uid===C.user.uid&&!OFF(club.myRole))return;msgMenu(club,m)}})});
      const send=()=>{const v=$('cIn').value.trim();if(!v)return;$('cIn').value='';C.sendChat(club.id,cleanTxt(v).slice(0,120))};$('cSend').onclick=send;$('cIn').onkeydown=e=>{if(e.key==='Enter')send()}}
    if(clubTab==='polls')clanPolls(club,cb);if(clubTab==='reqs')clanReqs(club,cb);
    if(clubTab==='clash')C.topClubs().then(L=>{const me=L.findIndex(c=>c.id===club.id);
      setTimeout(()=>{const bx=$('btBox');if(bx)btBox(club,bx)},0);cb.innerHTML='<div id="btBox"><small>Loading clan battles…</small></div><hr style="border-color:#ffffff22"><p><b>Club Clash</b> runs every week. Every match you play adds stars to your club: <b>win ⭐3</b>, loss ⭐1. Top clubs win gems for every member.</p><div class="list" style="margin-bottom:8px"><div class="li"><div class="t"><b>Weekly rewards</b><small>#1: 100 gems · #2–3: 60 gems · #4–10: 30 gems · 50+ stars: 10 gems</small></div></div></div>'+
       '<div class="list">'+L.map((c,i)=>'<div class="li"'+(c.id===club.id?' style="border-color:var(--gold)"':'')+'><div class="t"><b>'+(i+1)+'. '+c.badge+' '+H$(c.name)+'</b><small>['+H$(c.tag)+'] · '+c.count+' members</small></div><b style="color:var(--gold)">⭐ '+((c.week&&c.week.stars)||0)+'</b></div>').join('')+'</div>'+(me<0?'<p>Your club is not in the top 20 yet. Keep playing!</p>':'');
      WAL.clash=WAL.clash||{};WAL.clash.cur={key:weekKey(),rank:me<0?99:me+1,stars:(club.week&&club.week.stars)||0};saveW()})})}
function msgMenu(club,m){const C=window.CLOUD;sheet('Message from '+m.name,()=>{setTimeout(()=>{if($('vwP'))$('vwP').onclick=()=>{$('sheet').hidden=true;playerCard(m.pid,m.name)}},0);$('shB').innerHTML='<div class="li"><div class="t">'+chatTxt(m.text)+'</div></div><div class="list" style="margin-top:8px">'+(m.pid?'<button class="div" id="vwP"><div><b>👤 View player card</b></div></button>':'')+(OFF(club.myRole)?'<button class="div" id="pinM"><div><b>📌 Pin to top of chat</b><small>Stays until you unpin it</small></div></button>':'')+(m.uid===C.user.uid?'':'<button class="div" data-rp="bad"><div><b>Report: bad language</b></div></button><button class="div" data-rp="bully"><div><b>Report: bullying or hate</b></div></button><button class="div" data-rp="spam"><div><b>Report: spam or scam</b></div></button><button class="div" id="blk"><div><b>Block '+H$(m.name)+'</b><small>Hide their messages</small></div></button>')+'</div><div class="row"><button class="btn dark" id="bkC">Back to chat</button></div>';
  $('shB').querySelectorAll('[data-rp]').forEach(x=>x.onclick=()=>{C.report(club.id,m,x.dataset.rp);shMsg('Thanks. Our team will review it.')});
  if($('pinM'))$('pinM').onclick=async()=>{try{await C.clubSettings(club.id,{pin:{text:String(m.text||'').slice(0,200),name:m.name||'',t:Date.now()}});toast('PINNED');clubSheet('chat')}catch(e){toast('COULD NOT PIN')}};if($('blk'))$('blk').onclick=()=>{blockP(m.uid,m.name);toast('BLOCKED');clubSheet('chat')};$('bkC').onclick=()=>clubSheet('chat')})}
function clashReward(){const c=WAL.clash&&WAL.clash.cur;if(!c||c.key===weekKey()||c.paid)return;c.paid=true;const g=c.rank===1?100:c.rank<=3?60:c.rank<=10?30:c.stars>=50?10:0;saveW();if(g){earn(0,g);toast('CLUB CLASH +'+g+' GEMS')}}
function clubFind(q){const C=window.CLOUD;reqCheck();sheet('Clubs',()=>{const b=$('shB');b.innerHTML='<p>Join a club to chat, play Club Clash every week and win gems together.</p><div class="row"><input id="clQ" placeholder="Club name or #ID" value="'+H$(q||'')+'" style="flex:1"><button class="btn gold" id="clGo">Search</button></div><div id="clL"><small>Loading…</small></div><div class="row"><button class="btn gold" id="clNew">Create a club · 500 coins</button></div>';
  C.searchClubs(q).then(L=>{const e=$('clL');if(!e)return;e.innerHTML=L.length?'<div class="list">'+L.map(c=>{const cap=25+5*glvOf(c.xp),full=c.count>=cap,ty=c.type||'open';return '<div class="li"><div class="t"><b>'+c.badge+' '+H$(c.name)+'</b><small>#'+H$(c.code||c.id)+' · ['+H$(c.tag)+'] · '+c.count+'/'+cap+' · '+CTI[ty]+(c.minLv>1?' · Lv '+c.minLv+'+':'')+' · ⭐ '+((c.week&&c.week.stars)||0)+'</small></div><button data-jc="'+c.id+'"'+(full||ty==='closed'?' disabled':'')+'>'+(full?'Full':ty==='closed'?'Closed':ty==='invite'?'Request':'Join')+'</button></div>'}).join('')+'</div>':'<p>No clubs found. Try another name or a #ID.</p>';
    e.querySelectorAll('[data-jc]').forEach(x=>x.onclick=()=>{const c=L.find(z=>z.id===x.dataset.jc);clubJoin(c)})});
  $('clGo').onclick=()=>clubFind($('clQ').value.trim());$('clNew').onclick=clubCreate})}
function clubCreate(){const C=window.CLOUD;let badge=BADGES[0];sheet('Create a club',()=>{$('shB').innerHTML='<div class="fld"><label>Club name</label><input id="cnN" maxlength="20" placeholder="e.g. Austin Smashers"></div><div class="fld"><label>Tag (2–4 letters)</label><input id="cnT" maxlength="4" style="text-transform:uppercase" placeholder="ASM"></div><div class="fld"><label>Badge</label><div class="bdg">'+BADGES.map(x=>'<button data-bg="'+x+'" class="'+(x===badge?'on':'')+'">'+x+'</button>').join('')+'</div></div><div class="fld"><label>Description</label><input id="cnD" maxlength="120" placeholder="Friendly club, play daily"></div><div class="fld"><label>Who can join</label><div class="seg" id="cnTy">'+CTYPES.map(([k,l],i)=>'<button data-ty="'+k+'" class="'+(i?'':'on')+'">'+l+'</button>').join('')+'</div></div><div class="fld"><label>Minimum level to join</label><select id="cnL">'+[1,3,5,10,15,20].map(v=>'<option value="'+v+'">Level '+v+'+</option>').join('')+'</select></div><p style="font-size:12px;color:var(--soft)">Club names are unique. Your club gets its own ID (like #K7Q2XP8) so friends can find it.</p><div class="row"><button class="btn gold" id="cnGo">Create · 500 coins</button></div>';
  let ty='open';$('cnTy').querySelectorAll('[data-ty]').forEach(x=>x.onclick=()=>{ty=x.dataset.ty;$('cnTy').querySelectorAll('button').forEach(y=>y.classList.toggle('on',y===x))});
  $('shB').querySelectorAll('[data-bg]').forEach(x=>x.onclick=()=>{badge=x.dataset.bg;$('shB').querySelectorAll('[data-bg]').forEach(y=>y.classList.toggle('on',y===x))});
  $('cnGo').onclick=async()=>{const n=cleanTxt($('cnN').value.trim()),t=$('cnT').value.trim().toUpperCase().replace(/[^A-Z0-9]/g,''),d=cleanTxt($('cnD').value.trim());if(n.length<3)return shMsg('Club name needs at least 3 letters.');if(n.includes('*'))return shMsg('Please pick a friendly name.');if(t.length<2)return shMsg('Tag needs 2–4 letters.');if(WAL.coins<500)return needCoins(500-WAL.coins);
    $('cnGo').disabled=true;try{await C.createClub({name:n,tag:t,badge,desc:d,type:ty,minLv:+$('cnL').value});WAL.coins-=500;saveW();homeHud();toast('CLUB CREATED!');clubSheet('members')}catch(e){$('cnGo').disabled=false;if(/taken/i.test(e.message)){const inp=$('cnN');nameSuggest('clan',n,inp?inp.maxLength>0?inp.maxLength:20:20,v=>{if(inp)inp.value=v})}else shMsg(e.message)}}})}


/* ---------- admin, config, gifts, presence ---------- */
const GAMEVER='1.0.0';let IS_ADMIN=false,GCFG={};const CM=()=>Math.max(1,+GCFG.coinMult||1);const GVER='1.1.0';const FRZ=()=>!!GCFG.freeze&&!IS_ADMIN;
const RW=()=>Object.assign({xW:50,xL:25,cW:50,cL:0,cO:50,gW:0,st:[[3,0,5],[5,0,10],[10,0,25],[15,0,40]]},GCFG.rw||{});
const cmpV=(a,b)=>{const x=String(a).split('.').map(Number),y=String(b).split('.').map(Number);for(let i=0;i<3;i++){if((x[i]||0)!==(y[i]||0))return (x[i]||0)-(y[i]||0)}return 0};
const CCODE=(()=>{try{const r=(Intl.DateTimeFormat().resolvedOptions().locale||navigator.language||'').split('-').pop().toUpperCase();return r.length===2?new Intl.DisplayNames(['en'],{type:'region'}).of(r):''}catch(e){return ''}})();
const hbState=()=>({x:{tr:WAL.tr||0,l:(WAL.stats&&WAL.stats.l)||0,av:(me()&&me().face)||'',club:(CLUBC&&CLUBC.name)||'',dupr:(window.CLOUD.user&&window.CLOUD.user.dupr&&window.CLOUD.user.dupr.rating)||''},ver:GVER,cc:CCODE,st:['serve','rally','point','pre'].includes(state)?'match':'menu',lv:lvlOf(WAL.xp),wins:(WAL.stats&&WAL.stats.w)||0});
function cstat(k,n){try{window.CLOUD.stat(k,n)}catch(e){}}const canTestBuy=()=>IS_ADMIN||!!GCFG.testBuy||(!!window.CLOUD&&window.CLOUD.mode!=='firebase'&&!/pickleballsmashers/.test(location.host));const payReady=()=>window.CLOUD&&window.CLOUD.mode==='firebase'&&(window.IAP&&IS_APP_?!GCFG.iapOff:!!GCFG.payOn);var IS_IOS_=!!(window.Capacitor&&window.Capacitor.getPlatform&&window.Capacitor.getPlatform()==='ios');var IS_APP_=!!(window.Capacitor&&window.Capacitor.isNativePlatform&&window.Capacitor.isNativePlatform());
const signOn=p=>p==='google'?!GCFG.signGoogleOff:p==='email'?!GCFG.signEmailOff:p==='apple'?(!!GCFG.signApple||(window.Capacitor&&window.Capacitor.getPlatform&&window.Capacitor.getPlatform()==='ios')):p==='facebook'?(!!GCFG.signFb||(window.Capacitor&&window.Capacitor.getPlatform&&window.Capacitor.getPlatform()==='ios')):true;
const IS_APP=!!(window.Capacitor&&window.Capacitor.isNativePlatform&&window.Capacitor.isNativePlatform());
async function realBuy(item,btn){if(IS_APP&&!window.IAP){return shMsg('Purchases in the app are coming very soon. Your coins, gems and items stay on your account.')}if(IS_APP&&window.IAP){return window.IAP.buy(item,btn)}if(!window.CLOUD.user){shMsg('Sign in first so your purchase goes to your account.');return accountSheet()}if(btn){btn.disabled=true;btn.textContent='Opening…'}try{const r=await window.CLOUD.pay('checkout',{item});sessionStorage.setItem('psPaid',item);location.href=r.url}catch(e){shMsg(e.message);if(btn){btn.disabled=false;btn.textContent='Buy'}}}
function buyGate(){if(canTestBuy())return false;if(payReady())return false;shMsg('Purchases are not available right now. Earn free coins and gems from matches, missions, daily rewards and ads.');return true}

/* ---- what's new + app update flyer ---- */
const WHATSNEW={id:'2.7',ver:'2.7',items:['📱 Looks great on iPad and tablets','📣 Update news and app update alerts','🏆 Tournaments with friends (bots fill spots)','📤 Share codes on WhatsApp, Instagram & more','📱 Game links open right in the app','⚡ Less lag + connection signal badge','👥 Your team always on the left']};
const STORE_A='https://play.google.com/store/apps/details?id=com.sssglobalsupply.pickleballsmashers';
function flyer(title,body,acts){const old=$('flyer');if(old)old.remove();const d=document.createElement('div');d.id='flyer';
  d.innerHTML='<div class="fw"><button class="fx" aria-label="Close"></button><div class="fc"><div class="ft">'+title+'</div>'+body+'</div><div class="fa"></div></div>';
  document.body.appendChild(d);const close=()=>{d.classList.add('out');setTimeout(()=>d.remove(),250)};d.querySelector('.fx').onclick=close;d.onclick=e=>{if(e.target===d)close()};
  const fa=d.querySelector('.fa');(acts||[]).forEach(([t,fn,cls])=>{const b=document.createElement('button');b.className='btn '+(cls||'');b.textContent=t;b.onclick=()=>{close();fn&&fn()};fa.appendChild(b)});try{SFX.go()}catch(e){}return d}
function newsShow(force){if(!force&&(WAL.seenNews===WHATSNEW.id))return false;WAL.seenNews=WHATSNEW.id;saveW();
  flyer('What\'s new<small>Version '+WHATSNEW.ver+'</small>','<ul>'+WHATSNEW.items.map(x=>'<li>'+x+'</li>').join('')+'</ul>',[['OK',null,'gold']]);return true}
function openStore(){try{const w=window.open(STORE_A,'_blank');if(!w)location.href=STORE_A}catch(e){location.href=STORE_A}}
let APPB=0;async function appBuild(){if(APPB)return APPB;try{const AP=window.Capacitor&&window.Capacitor.Plugins&&window.Capacitor.Plugins.App;if(AP&&AP.getInfo){const i=await AP.getInfo();APPB=+i.build||0}}catch(e){}return APPB}
async function appUpd(){if(!IS_APP_||!/Android/i.test(navigator.userAgent))return null;const need=+GCFG.appAndroid||0;if(!need)return null;const b=await appBuild();return b&&need>b?{name:GCFG.appAndroidName||'',b}:null}
function updPill(on){let p=$('updPill');if(!on){if(p)p.remove();return}if(!p){p=document.createElement('button');p.id='updPill';p.innerHTML='⬆ <b>Update</b> available';p.onclick=openStore;document.body.appendChild(p)}}
let FLYT=0;async function flyTick(){if(state!=='menu'){updPill(false);return}if(FLYT>2)return;if(state!=='menu'||!$('sheet').hidden||$('flyer')||$('ntop')||$('lobPill')||$('ptPill')||LOBU||($('home')&&$('home').hidden)){flyTick.ok=0;return}if((flyTick.ok=(flyTick.ok||0)+1)<2)return;
  const u=await appUpd();updPill(!!u);if(u&&!sessionStorage.getItem('psUpdAsk')){sessionStorage.setItem('psUpdAsk','1');FLYT++;flyer('Update ready!<small>'+(u.name?'Version '+H$(u.name):'New version')+'</small>','<p>A new version of Pickleball Smashers is ready on '+(IS_IOS_?'the App Store':'Google Play')+' with new features and fixes.</p>',[['⬆ Update',openStore,'gold'],['Later',null,'dark']]);return}
  if(!u&&WAL.welcome&&newsShow())FLYT++}
setInterval(()=>{try{flyTick()}catch(e){}},2500);
function applyCfg(){try{
  if(GCFG.vibDef==='off'&&WAL.vib==null)WAL.vib=false;
  if(Array.isArray(GCFG.daily)&&GCFG.daily.length===7)DAYS.splice(0,7,...GCFG.daily.map(d=>({c:+d.c||0,g:+d.g||0,o:d.o})));
  if(GCFG.odds)Object.assign(LOOT,GCFG.odds);
  (GCFG.words||[]).forEach(w=>{w=String(w).toLowerCase().trim();if(w&&!BAD.includes(w))BAD.push(w)});
  const P=GCFG.price||{},SA=GCFG.sale||{},ap=(o,k)=>{if(o.base==null)o.base=o.price;let p=P[k]!=null?+P[k]:o.base;if(SA[k])p=Math.round(p*(100-SA[k])/100);o.price=p;o.sale=SA[k]||0};
  PREM.forEach(c=>ap(c,c.key));PADS.forEach(p=>{if(!p.chest)ap(p,p.k)});COURTS.forEach(c=>ap(c,c.k));CHATPK.forEach(c=>ap(c,c.k));
  if(typeof EMO!=='undefined')EMO.forEach(e=>ap(e,e.k));
}catch(e){console.warn(e)}}
function cfgWatch(){const C=window.CLOUD;if(cfgWatch.on)return;cfgWatch.on=1;localStorage.setItem('psCache',GCFG.cacheId||'');
  setInterval(async()=>{try{const n=await C.config()||{};if(n.cacheId&&n.cacheId!==localStorage.getItem('psCache')){localStorage.setItem('psCache',n.cacheId);safeReload();return}
    if(n.maint&&!GCFG.maint&&!IS_ADMIN){safeReload();return}if(n.force&&n.minVer&&cmpV(GVER,n.minVer)<0&&!IS_ADMIN){safeReload();return}GCFG=n;applyCfg()}catch(e){}},90000)}
/* never interrupt a match: reload only when the player is back on the home screen */
const inMatchNow=()=>!!ONL||($('home').hidden&&$('load').hidden&&state!=='menu');
function saveNow(){try{saveW()}catch(e){}try{cloudSave(true)}catch(e){}}
function safeReload(){if(!inMatchNow()){saveNow();return setTimeout(()=>location.reload(),1500)}safeReload.p=1}
function pendReload(){if(safeReload.p&&!inMatchNow()){safeReload.p=0;saveNow();toast('UPDATING THE GAME…');setTimeout(()=>location.reload(),1500)}}
/* scheduled update window */
const MW=()=>{const m=GCFG.mw||{};return m.from&&m.to?m:null};
const mwT=t=>new Date(t).toLocaleTimeString([],{hour:'numeric',minute:'2-digit'});
const mwDay=t=>{const d=new Date(t),n=new Date();return d.toDateString()===n.toDateString()?'today':new Date(n.getTime()+864e5).toDateString()===d.toDateString()?'tomorrow':d.toLocaleDateString([],{weekday:'long',month:'short',day:'numeric'})};
function mwBlock(){const m=MW();if(!m||IS_ADMIN)return false;const n=Date.now();return n>=m.from-5*60000&&n<m.to}
function mwBar(){const m=MW(),n=Date.now();let b=$('mwBar');const show=m&&n<m.to&&n>m.from-36*3600000&&!inMatchNow();
  if(!show){if(b)b.remove();return}if(!b){b=document.createElement('div');b.id='mwBar';b.onclick=()=>mwInfo();document.body.appendChild(b)}
  b.innerHTML=n<m.from?'🛠 Game update '+mwDay(m.from)+' '+mwT(m.from)+'–'+mwT(m.to)+'. Please don\'t start matches then. <u>More</u>':'🛠 Updating now until '+mwT(m.to)+'. New matches open after. <u>More</u>'}
function mwInfo(){const m=MW();if(!m)return;sheet('🛠 Game update',()=>{$('shB').innerHTML='<p style="font-size:16px">We are updating the game <b>'+mwDay(m.from)+' from '+mwT(m.from)+' to '+mwT(m.to)+'</b> (your time).</p>'+(m.msg?'<p>'+H$(m.msg)+'</p>':'')+'<p>New matches can\'t start during the update. If you are in a match, you can finish it. Your coins, gems and progress are safe.</p><div class="row"><button class="btn gold" id="mwOk">OK</button></div>';$('mwOk').onclick=()=>{$('sheet').hidden=true}})}
setInterval(()=>{try{mwBar();pendReload()}catch(e){}},5000);
function blockScr(h){document.body.innerHTML='<div style="position:fixed;inset:0;display:grid;place-items:center;background:#0d0620;color:#fff;font:800 18px Nunito;text-align:center;padding:30px"><div>'+h+'</div></div>'}
async function cloudExtras(){const C=window.CLOUD;try{GCFG=await C.config()||{}}catch(e){}applyCfg();
  if(GCFG.resetId&&localStorage.getItem('psReset')!==GCFG.resetId){const had=!!WAL.welcome||!!WAL.age;localStorage.setItem('psReset',GCFG.resetId);if(had){try{await C.signOut()}catch(e){}['psWallet2','psCloudDemo'].forEach(k=>localStorage.removeItem(k));location.reload();return}}
  if(GCFG.msg&&GCFG.msgId&&WAL.seenMsg!==GCFG.msgId&&Date.now()-(+GCFG.msgId)<864e5){WAL.seenMsg=GCFG.msgId;saveW();setTimeout(()=>{try{ntop({ic:'📢',h:H$(GCFG.msg),ok:'Open',leave:false,onOk:bellSheet});bellSync()}catch(e){}},1500)}
  if(!C.user)return;if(C.user.banned){document.body.innerHTML='<div style="position:fixed;inset:0;display:grid;place-items:center;background:#0d0620;color:#fff;font:800 18px Nunito;text-align:center;padding:30px">This account has been suspended for breaking the game rules.<br><br>Contact support if you think this is a mistake.</div>';return}
  window.pullGifts=async(quiet)=>{try{const G=await C.gifts();G.forEach(g=>{if(g.pass){spCheck().paid=true}if(g.c)WAL.coins+=g.c;if(g.g)WAL.gems+=g.g;if(g.pad&&!WAL.pads.includes(g.pad))WAL.pads.push(g.pad);if(g.ch&&!WAL.own.includes(g.ch))WAL.own.push(g.ch);if(g.ticket)WAL.cticket=(WAL.cticket||0)+1;if(g.cuReady)loadMyChar()});
    if(G.length){syncCH();saveW();homeHud();try{SFX.coin()}catch(e){}const t=G.map(g=>[g.c?g.c+' coins':'',g.g?g.g+' gems':'',g.pad?'a paddle':'',g.ch?'a player':''].filter(Boolean).join(', ')).join(' + ');setTimeout(()=>sheet(t?'Gift received!':'Message from SWS',()=>{$('shB').innerHTML=(t?'<p style="font-size:18px">🎁 You got '+t+'!</p>':'')+(G[0].note?'<p>'+H$(G[0].note)+'</p>':'')}),quiet?100:1400)}return G.length}catch(e){return 0}};await window.pullGifts();
  try{const v=C.vip&&await C.vip();if(v){WAL.vip.until=v.until;WAL.vip.cancel=v.cancel;WAL.vip.stripe=v.stripe;saveW();homeHud()}}catch(e){}
  {const pq=new URLSearchParams(location.search).get('paid');if(pq){history.replaceState(null,'',location.pathname);if(pq==='cancel')setTimeout(()=>toast('PAYMENT CANCELLED'),800);else if(pq!=='portal'){setTimeout(()=>note('💳 Payment received! Your items are on the way…',4000),900);let n=0;const poll=async()=>{n++;try{const G=await C.gifts();const v=await C.vip();if(G.length||(pq==='vip'&&v)){G.forEach(g=>{if(g.c)WAL.coins+=g.c;if(g.g)WAL.gems+=g.g});if(v){WAL.vip.until=v.until;WAL.vip.cancel=v.cancel;WAL.vip.stripe=v.stripe}saveW();homeHud();SFX.coin();const t=G.map(g=>[g.c?g.c+' coins':'',g.g?g.g+' gems':''].filter(Boolean).join(' + ')).filter(Boolean).join(' + ');sheet('Thank you! 💛',()=>{$('shB').innerHTML='<p style="font-size:18px">'+(t?'🎁 You got '+t+'!':'👑 Welcome to the Supporter Club!')+'</p>'});return}}catch(e){}if(n<10)setTimeout(poll,3000)};setTimeout(poll,2500)}}}
  IS_ADMIN=await C.checkAdmin();adminBtn();if(IS_ADMIN){saveW();homeHud();if(!IS_APP_&&!/[?&]play/.test(location.search)&&!sessionStorage.getItem('psPlay')){location.href='admin.html';return}sessionStorage.setItem('psPlay','1')}
  if(GCFG.maint&&!IS_ADMIN){document.body.innerHTML='<div style="position:fixed;inset:0;display:grid;place-items:center;background:#0d0620;color:#fff;font:800 18px Nunito;text-align:center;padding:30px"><div><div style="font:44px Bangers,sans-serif;color:#f5c518">MAINTENANCE</div><p>'+H$(GCFG.maintMsg||'We are improving the game. Please come back soon!')+'</p></div></div>';return}
  if(GCFG.force&&GCFG.minVer&&cmpV(GVER,GCFG.minVer)<0&&!IS_ADMIN){blockScr('<div style="font:40px Bangers,sans-serif;color:#f5c518">UPDATE NEEDED</div><p>A new version of the game is ready. Please update to keep playing.</p><button onclick="location.reload(true)" style="font:900 18px Nunito;padding:12px 24px;border-radius:14px;border:3px solid #000;background:#f5c518">Update now</button>');return}
  const RL=GCFG.rel||[];if(RL[0]&&WAL.seenRel!==RL[0].v){const first=!WAL.seenRel;WAL.seenRel=RL[0].v;saveW();if(!first)setTimeout(()=>sheet("What's new · v"+H$(RL[0].v),()=>{$('shB').innerHTML='<p style="white-space:pre-wrap">'+H$(RL[0].notes||'')+'</p>'}),2200)}
  cfgWatch();C.heartbeat(hbState());setInterval(()=>{C.heartbeat(hbState());if(['serve','rally','point','pre'].includes(state))cstat('mins')},60000)}
function adminBtn(){let b=$('admB');if(!IS_ADMIN){if(b)b.remove();return}if(b)return;b=document.createElement('button');b.id='admB';b.textContent='👑 DASHBOARD';b.onclick=()=>{if(IS_APP_){try{window.open('https://pickleballsmashers.club/admin.html','_system')}catch(e){}return}location.href='admin.html'};document.body.appendChild(b)}
let admTab='dash';const ago=t=>{if(!t)return '—';const m=Math.round((Date.now()-t)/60000);return m<2?'online now':m<60?m+' min ago':m<1440?Math.round(m/60)+' h ago':Math.round(m/1440)+' d ago'};
function adminSheet(tab){if(tab)admTab=tab;const A=window.CLOUD.A;sheet('Admin',()=>{const b=$('shB');
  b.innerHTML='<div class="tabs">'+[['dash','Stats'],['players','Players'],['clubs','Clubs'],['reports','Reports'],['settings','Setup']].map(([k,l])=>'<button data-at="'+k+'" class="'+(admTab===k?'on':'')+'">'+l+'</button>').join('')+'</div><div id="aB"><small>Loading…</small></div>';
  b.querySelectorAll('[data-at]').forEach(x=>x.onclick=()=>{admTab=x.dataset.at;shRender()});const err=e=>{($('aB')||{}).innerHTML='<p>Could not load: '+H$(e.message||String(e))+'</p><p style="font-size:12px">Check the admin rules are published in Firebase.</p>'};
  if(admTab==='dash')A.stats().then(S=>{const box=(n,l)=>'<div class="ast"><b>'+n.toLocaleString()+'</b><small>'+l+'</small></div>';
    ($('aB')||{}).innerHTML='<div class="asg">'+box(S.online,'Online now')+box(S.today,'Played today')+box(S.players,'Total players')+box(S.clubs,'Clubs')+box(S.reports,'Open reports')+'</div><div class="row"><button class="btn gold" id="aOn">See who is online</button></div><p style="font-size:12px;color:var(--soft)">Online = played in the last 2–3 minutes. Covers web, Android and iPhone.</p>';
    $('aOn').onclick=()=>{admTab='players';admPl='online';shRender()}}).catch(err);
  if(admTab==='players'){($('aB')||{}).innerHTML='<div class="row"><input id="aQ" placeholder="Player ID" style="flex:1"><button class="btn gold" id="aGo">Open</button></div><div class="tabs"><button data-pm="all" class="'+(admPl==='all'?'on':'')+'">Recent</button><button data-pm="online" class="'+(admPl==='online'?'on':'')+'">Online</button></div><div id="aL"><small>Loading…</small></div>';
    $('aB').querySelectorAll('[data-pm]').forEach(x=>x.onclick=()=>{admPl=x.dataset.pm;shRender()});$('aGo').onclick=()=>admPlayer($('aQ').value.trim().toUpperCase());
    A.players(admPl).then(L=>{$('aL').innerHTML='<p style="margin:4px 0">'+L.length+' players</p><div class="list">'+L.map(p=>'<button class="div" data-ap="'+p.pid+'"><div><b>'+(p.banned?'🚫 ':'')+H$(p.name||'Player')+'</b><small>'+p.pid+' · '+(p.plat||'—')+' · '+ago(p.lastSeen)+'</small></div></button>').join('')+'</div>';
      $('aL').querySelectorAll('[data-ap]').forEach(x=>x.onclick=()=>admPlayer(x.dataset.ap))}).catch(err)}
  if(admTab==='clubs')A.clubs().then(L=>{($('aB')||{}).innerHTML='<p>'+L.length+' clubs</p><div class="list">'+L.map(c=>'<button class="div" data-ac="'+c.id+'"><div><b>'+c.badge+' '+H$(c.name)+'</b><small>['+H$(c.tag)+'] · '+c.count+' members · ⭐ '+((c.week&&c.week.stars)||0)+' this week</small></div></button>').join('')+'</div>';
    $('aB').querySelectorAll('[data-ac]').forEach(x=>x.onclick=()=>admClub(L.find(c=>c.id===x.dataset.ac)))}).catch(err);
  if(admTab==='reports')A.reports().then(L=>{($('aB')||{}).innerHTML=L.length?'<div class="list">'+L.map(r=>'<div class="li"><div class="t"><b>'+H$(r.why||'')+': '+H$((r.msg&&r.msg.name)||'')+'</b><small>"'+H$((r.msg&&r.msg.text)||'')+'" · '+ago(r.t)+'</small></div><button data-rd="'+r.id+'">Done</button></div>').join('')+'</div>':'<p>No reports. 🎉</p>';
    $('aB').querySelectorAll('[data-rd]').forEach(x=>x.onclick=()=>A.delReport(x.dataset.rd).then(shRender))}).catch(err);
  if(admTab==='settings'){($('aB')||{}).innerHTML='<div class="li"><div class="t"><b>Test purchases for everyone</b><small>Off = Buy buttons are off for players (you can still test). Turn on only for testers.</small></div><button id="aTB">'+(GCFG.testBuy?'On':'Off')+'</button></div>'+
    '<div class="fld" style="margin-top:10px"><label>Message to all players (shows once when they open the game)</label><input id="aMsg" maxlength="160" value="'+H$(GCFG.msg||'')+'" placeholder="Eid Mubarak! Enjoy 50 free gems in missions"></div><div class="row"><button class="btn gold" id="aMS">Send message</button><button class="btn dark" id="aMC">Clear</button></div>';
    $('aTB').onclick=()=>{GCFG.testBuy=!GCFG.testBuy;A.setConfig({testBuy:GCFG.testBuy}).then(()=>{shRender();shMsg('Saved.')}).catch(err)};
    $('aMS').onclick=()=>{const m=$('aMsg').value.trim();if(!m)return;GCFG.msg=m;GCFG.msgId=String(Date.now());A.setConfig({msg:m,msgId:GCFG.msgId}).then(()=>shMsg('Sent! Players see it next time they open the game.')).catch(err)};
    $('aMC').onclick=()=>A.setConfig({msg:'',msgId:''}).then(()=>{GCFG.msg='';shRender();shMsg('Cleared.')})}})}
let admPl='all';
function admPlayer(pid){if(!pid)return;const A=window.CLOUD.A;sheet('Player '+pid,()=>{$('shB').innerHTML='<small>Loading…</small>';A.player(pid).then(p=>{if(!p)return $('shB').innerHTML='<p>No player with that ID.</p>';const w=p.wal||{};
  $('shB').innerHTML='<div class="list"><div class="li"><div class="t"><b>'+H$(p.name||'Player')+(p.banned?' · 🚫 BANNED':'')+'</b><small>'+p.pid+' · '+(p.plat||'—')+' · last seen '+ago(p.lastSeen)+'</small></div></div>'+
   '<div class="li"><div class="t"><b>Level '+lvlOf(w.xp||0)+' · '+(w.coins||0).toLocaleString()+' coins · '+(w.gems||0)+' gems</b><small>'+((w.own||[]).length)+' players · '+((w.pads||[]).length)+' paddles · '+((w.stats&&w.stats.w)||0)+' wins / '+((w.stats&&w.stats.l)||0)+' losses · '+p.friends+' friends'+(p.dupr?' · Rating '+H$(String(p.dupr.rating)):'')+(w.vip&&w.vip.until>Date.now()?' · Supporter':'')+'</small></div></div></div>'+
   '<div class="fld"><label>Send a gift</label><div class="row" style="margin:0"><input id="gC" inputmode="numeric" placeholder="Coins" style="flex:1"><input id="gG" inputmode="numeric" placeholder="Gems" style="flex:1"></div><select id="gP" style="width:100%;margin-top:6px;font:700 14px Nunito;padding:8px;border-radius:10px;background:#0d0620;color:#fff;border:2px solid #fff3"><option value="">No paddle</option>'+PADS.map(q=>'<option value="'+q.k+'">'+H$(q.n)+' ('+q.r+')</option>').join('')+'</select><select id="gH" style="width:100%;margin-top:6px;font:700 14px Nunito;padding:8px;border-radius:10px;background:#0d0620;color:#fff;border:2px solid #fff3"><option value="">No player</option>'+PREM.filter(c=>!c.soon).map(c=>'<option value="'+c.key+'">'+H$(c.n)+'</option>').join('')+'</select><input id="gN" maxlength="80" placeholder="Note (optional), e.g. Tournament prize" style="width:100%;margin-top:6px"></div>'+
   '<div class="row"><button class="btn gold" id="gGo">Send gift</button><button class="btn dark" id="aBan">'+(p.banned?'Unban':'Ban')+'</button></div><p style="font-size:12px;color:var(--soft)">Gifts arrive the next time they open the game.</p>';
  $('gGo').onclick=()=>{const g={c:+$('gC').value||0,g:+$('gG').value||0,pad:$('gP').value||'',ch:$('gH').value||'',note:$('gN').value.trim()};if(!g.c&&!g.g&&!g.pad&&!g.ch)return shMsg('Add something to send.');A.gift(pid,g).then(()=>shMsg('Gift sent!')).catch(e=>shMsg(e.message))};
  $('aBan').onclick=()=>{if($('aBan').dataset.s!=='1'){$('aBan').dataset.s='1';$('aBan').textContent='Tap again to confirm';return}A.ban(pid,!p.banned).then(()=>{shRender();shMsg(p.banned?'Unbanned.':'Banned.')})}}).catch(e=>$('shB').innerHTML='<p>'+H$(e.message)+'</p>')})}
function admClub(c){const A=window.CLOUD.A;sheet(c.badge+' '+c.name,()=>{$('shB').innerHTML='<small>Loading…</small>';Promise.all([A.members(c.id),A.chat(c.id)]).then(([M,Ch])=>{
  $('shB').innerHTML='<p>['+H$(c.tag)+'] · '+c.count+' members · ⭐ '+((c.week&&c.week.stars)||0)+'</p><div class="fld"><label>Members</label><div class="list">'+M.map(m=>'<div class="li"><div class="t"><b>'+H$(m.name)+'</b><small>'+m.role+(m.pid?' · '+m.pid:'')+'</small></div><b style="color:var(--gold)">⭐ '+(m.stars||0)+'</b></div>').join('')+'</div></div>'+
   '<div class="fld"><label>Recent chat (tap Delete to remove)</label><div class="list">'+(Ch.map(m=>'<div class="li"><div class="t"><b>'+H$(m.name)+'</b><small>'+H$(m.text)+'</small></div><button data-dm="'+m.id+'">Delete</button></div>').join('')||'<small>No messages.</small>')+'</div></div><div class="row"><button class="btn dark" id="dClub">Delete club</button></div>';
  $('shB').querySelectorAll('[data-dm]').forEach(x=>x.onclick=()=>A.delMsg(c.id,x.dataset.dm).then(shRender));
  $('dClub').onclick=()=>{if($('dClub').dataset.s!=='1'){$('dClub').dataset.s='1';$('dClub').textContent='Tap again to delete';return}A.delClub(c.id).then(()=>adminSheet('clubs'))}})})}

let trialPad='',trialCourt='';
const PJ={common:[3,120,5],rare:[3.5,90,8],epic:[4,60,10],legendary:[4,30,12]};
const pjOf=p=>PJ[p.r]||PJ.common;
function juice(p){WAL.juice=WAL.juice||{};const J=WAL.juice[p.k],full=pjOf(p)[0]*3600*(1+((WAL.plv&&WAL.plv[p.k])||1)*.1-.1);if(!J)return{sec:full,full,ch:false};
  if(J.at){if(Date.now()>=J.at){delete WAL.juice[p.k];return{sec:full,full,ch:false}}return{sec:0,full,ch:true,left:J.at-Date.now()}}return{sec:Math.max(0,J.e),full,ch:false}}
const hm=ms=>{const m=Math.ceil(ms/60000);return m>=60?Math.floor(m/60)+'h '+(m%60)+'m':m+'m'};
let hudT=0;
function drainPad(dt){if((hudT+=dt)>5){hudT=0;hud()}if(trialPad||!WAL.pad||!['serve','rally','point'].includes(state))return;const p=PADS.find(q=>q.k===WAL.pad);if(!p)return;const j=juice(p);if(j.ch)return;
  WAL.juice[p.k]={e:j.sec-dt};padSave=(padSave||0)+dt;if(padSave>10){padSave=0;saveW()}
  if(j.sec-dt<=0){WAL.juice[p.k]={at:Date.now()+pjOf(p)[1]*60000};saveW();note(p.n+' is out of juice! Recharging. Playing with your character\'s own paddle.',3500);hud()}}
let padSave=0;
function rechargePad(k){const p=PADS.find(q=>q.k===k),g2=pjOf(p)[2];if(WAL.gems<g2)return shMsg('You need '+g2+' gems to recharge now.');WAL.gems-=g2;delete WAL.juice[k];saveW();SFX.coin();homeHud();shRender();shMsg(p.n+' fully recharged!')}
document.addEventListener('click',e=>{const x=e.target.closest('[data-rc]');if(x){e.stopPropagation();rechargePad(x.dataset.rc)}},true);
const padNow=()=>{const p=PADS.find(q=>q.k===(trialPad||WAL.pad));return p&&!trialPad&&juice(p).ch?null:p},padLv=k=>(WAL.plv&&WAL.plv[k])||1,padReach=()=>padNow()?padNow().reach+(padLv(padNow().k)-1)*.04:0,padPow=()=>padNow()?padNow().pow+(padLv(padNow().k)-1)*.6:0;
const lvlOf=xp=>1+Math.floor(Math.sqrt(xp/60)),lvlXp=l=>60*(l-1)*(l-1);
function misDay(){if(WAL.mis.d!==localDay()){WAL.mis={d:localDay(),win:0,smash:0,pts:0,play:0,open:0,chat:0,cl:[]}}}
function misAdd(k,n){misDay();WAL.mis[k]+=n;saveW()}
const vipOn=()=>WAL.vip&&WAL.vip.until>Date.now();
const AU={ctx:null,mg:null,sg:null};
function au(){if(AU.ctx)return AU.ctx;try{const C=new (window.AudioContext||window.webkitAudioContext)();AU.ctx=C;AU.mg=C.createGain();AU.sg=C.createGain();AU.mg.connect(C.destination);AU.sg.connect(C.destination);applyVol();startMusic()}catch(e){}return AU.ctx}
function applyVol(){if(!AU.ctx)return;const on=WAL.snd!==false;AU.mg.gain.value=musOn()?(WAL.mv2??.55)*(document.body.classList.contains('inmatch')?(+GCFG.matchMus||.4):1):0;AU.sg.gain.value=on?(WAL.sv??.8):0}
function tone(f,d,type,vol,slide){const C=AU.ctx;if(!C||WAL.snd===false)return;const o=C.createOscillator(),gn=C.createGain(),t=C.currentTime;o.type=type||'sine';o.frequency.setValueAtTime(f,t);if(slide)o.frequency.exponentialRampToValueAtTime(slide,t+d);gn.gain.setValueAtTime(vol||.3,t);gn.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(gn);gn.connect(AU.sg);o.start(t);o.stop(t+d+.02)}
function noise(d,vol,fq,q){const C=AU.ctx;if(!C||WAL.snd===false)return;const n=Math.floor(C.sampleRate*d),b=C.createBuffer(1,n,C.sampleRate),a=b.getChannelData(0);for(let i=0;i<n;i++)a[i]=Math.random()*2-1;const sr=C.createBufferSource();sr.buffer=b;const f=C.createBiquadFilter();f.type='bandpass';f.frequency.value=fq||1000;f.Q.value=q||1;const gn=C.createGain(),t=C.currentTime;gn.gain.setValueAtTime(vol,t);gn.gain.exponentialRampToValueAtTime(.001,t+d);sr.connect(f);f.connect(gn);gn.connect(AU.sg);sr.start(t)}
/* ---- sound effects (synthesised) ---- */
function nbuf(d){const C=AU.ctx,n=Math.max(1,Math.floor(C.sampleRate*d)),b=C.createBuffer(1,n,C.sampleRate),a=b.getChannelData(0);for(let i=0;i<n;i++)a[i]=Math.random()*2-1;return b}
let NB=null;const nB=()=>NB||(NB=nbuf(2));
function nz(t,d,vol,type,fq,q,att,dest){const C=AU.ctx;const sr=C.createBufferSource();sr.buffer=nB();const f=C.createBiquadFilter();f.type=type||'bandpass';f.frequency.value=fq||1000;f.Q.value=q||1;const gn=C.createGain();gn.gain.setValueAtTime(.0001,t);gn.gain.linearRampToValueAtTime(vol,t+(att||.002));gn.gain.exponentialRampToValueAtTime(.0001,t+d);sr.connect(f);f.connect(gn);gn.connect(dest||AU.sg);sr.start(t,Math.random()*1.5);sr.stop(t+d+.05);return f}
function tn(t,f,d,type,vol,slide,dest,att){const C=AU.ctx,o=C.createOscillator(),gn=C.createGain();o.type=type||'sine';o.frequency.setValueAtTime(f,t);if(slide)o.frequency.exponentialRampToValueAtTime(slide,t+d);gn.gain.setValueAtTime(.0001,t);gn.gain.linearRampToValueAtTime(vol,t+(att||.003));gn.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(gn);gn.connect(dest||AU.sg);o.start(t);o.stop(t+d+.05)}
const sOK=()=>AU.ctx&&WAL.snd!==false;
function pop(v,hi){if(!sOK())return;const t=AU.ctx.currentTime,k=hi||1;/* hollow plastic ball on a composite paddle */
  nz(t,.012,.9*v,'highpass',2600*k,.7,.0008);nz(t,.05,.55*v,'bandpass',1350*k,6,.001);tn(t,1180*k,.045,'triangle',.32*v,760*k);tn(t,520*k,.07,'sine',.28*v,330*k)}
function crowd(len,big){if(!sOK())return;const C=AU.ctx,t=C.currentTime,out=C.createGain();out.gain.value=big?1:.75;out.connect(AU.sg);
  const r=C.createBufferSource();r.buffer=nB();r.loop=true;const f=C.createBiquadFilter();f.type='bandpass';f.frequency.value=650;f.Q.value=.6;const gr=C.createGain();gr.gain.setValueAtTime(.0001,t);gr.gain.linearRampToValueAtTime(.16,t+.25);gr.gain.setValueAtTime(.16,t+len*.55);gr.gain.exponentialRampToValueAtTime(.0001,t+len);r.connect(f);f.connect(gr);gr.connect(out);r.start(t);r.stop(t+len+.1);
  const n=Math.round(len*(big?70:45));for(let i=0;i<n;i++){const tt=t+.05+Math.random()*len*.85,fade=1-(tt-t)/len;nz(tt,.025+Math.random()*.02,(.05+Math.random()*.07)*fade,'bandpass',1200+Math.random()*1800,1.2,.001,out)}
  const w=big?6:3;for(let i=0;i<w;i++){const tt=t+.1+Math.random()*len*.5,f0=380+Math.random()*260;tn(tt,f0,.5+Math.random()*.4,'sawtooth',.012,f0*1.5,out,.08)}
  if(big)for(let i=0;i<3;i++){const tt=t+.3+i*.7;tn(tt,2300,.18,'sine',.06,2600,out);tn(tt+.2,2300,.25,'sine',.05,1900,out)}}
function coinFx(n){if(!sOK())return;const t=AU.ctx.currentTime;for(let i=0;i<(n||3);i++){const tt=t+i*.075;tn(tt,1976,.07,'square',.07);tn(tt+.06,2637,.22,'square',.06);tn(tt+.06,5274,.12,'sine',.03)}nz(t,.25,.05,'highpass',7000,.5)}
function gemFx(){if(!sOK())return;const t=AU.ctx.currentTime;[1568,2093,2637,3136,4186].forEach((f,i)=>{tn(t+i*.06,f,.9,'sine',.09,0,null,.004);tn(t+i*.06,f*2.01,.5,'sine',.025)});nz(t,.6,.04,'highpass',9000,.4,.05)}
let LASTG={c:0,g:0,t:0};
const buzz=ms=>{try{if(WAL.vib!==false&&navigator.vibrate)navigator.vibrate(ms)}catch(e){}};const SFX={hit:()=>{pop(1);buzz(18)},dink:()=>pop(.55,1.12),smash:()=>{buzz([30,30,40]);pop(1.35,.85);if(sOK())nz(AU.ctx.currentTime,.12,.35,'lowpass',900,.7,.001)},
  bounce:(v=1)=>{if(!sOK())return;const t=AU.ctx.currentTime;tn(t,260,.05,'triangle',.28*v,150);nz(t,.025,.3*v,'bandpass',1800,3,.0005);nz(t,.04,.12*v,'lowpass',500,1,.001)},
  net:()=>{if(!sOK())return;const t=AU.ctx.currentTime;nz(t,.22,.35,'lowpass',420,.8,.003);nz(t,.08,.15,'bandpass',1500,1,.001)},
  cheer:()=>crowd(1.8,false),bigCheer:()=>crowd(4,true),groan:()=>{if(!sOK())return;const t=AU.ctx.currentTime;nz(t,.9,.08,'bandpass',420,.8,.15);tn(t,260,.7,'sawtooth',.03,170,null,.12)},
  beep:()=>tone(880,.12,'square',.13),go:()=>tone(1320,.3,'square',.13),
  coin:()=>{const r=Date.now()-LASTG.t<400?LASTG:null;if(r&&r.g>0)gemFx();if(!r||r.c>0||!r.g)coinFx(r&&r.c>=200?5:3)},gem:()=>gemFx(),
  tap:()=>tone(620,.03,'sine',.1),whistle:()=>tone(2600,.3,'sine',.14,2300)};
/* ---- music: playlist (Pixabay tracks), Sky Room first, then shuffled ---- */
const MUSL=[['music/m1.mp3','Sky Room · Keyframe Audio'],['music/m2.mp3','Energetic · Monume'],['music/m3.mp3','Energetic · ArpMedia'],['music/m4.mp3','Energetic · Vaitsez'],['music/m5.mp3','Blank Sky · Keyframe Audio'],['music/m6.mp3','50 · JuniorSoundays']];
let musT=0;const MUS={el:null,ord:[],i:-1};
function musOrder(){const r=MUSL.slice(1).map((x,i)=>i+1).sort(()=>Math.random()-.5);return MUS.i<0?[0].concat(r):r}
function startMusic(){const C=AU.ctx;if(!C||MUS.el)return;try{const el=new Audio();el.preload='auto';el.playsInline=true;const src=C.createMediaElementSource(el);src.connect(AU.mg);MUS.el=el;el.onended=()=>musNext(false);el.onerror=()=>setTimeout(()=>musNext(false),1500);musT=1;musNext(false)}catch(e){}}
function musNext(show){if(!MUS.el)return;if(!MUS.ord.length)MUS.ord=musOrder();const k=MUS.ord.shift();MUS.i=k;MUS.el.src=MUSL[k][0];if(musOn())MUS.el.play().catch(()=>{});if(show)note('🎵 '+MUSL[k][1],1800)}
function musSync(){if(!MUS.el)return;if(musOn()){if(MUS.el.paused)MUS.el.play().catch(()=>{})}else MUS.el.pause()}
function auWake(){au();const C=AU.ctx;if(C&&C.state!=='running'){try{C.resume().then(()=>{applyVol();musSync()}).catch(()=>{})}catch(e){}}}['pointerdown','touchend','click','keydown'].forEach(ev=>document.addEventListener(ev,auWake,true));
document.addEventListener('click',e=>{if(e.target.closest('button'))SFX.tap()});
const EMO=[{k:'emo_funny',n:'Funny Emoji Pack',price:1500,list:['f_laugh', 'f_rofl', 'f_tongue', 'f_crazy', 'f_cool', 'f_love', 'f_giggle', 'f_party']},{k:'emo_angry',n:'Angry Emoji Pack',price:1500,list:['a_grit', 'a_shout', 'a_fire', 'a_mad', 'a_steam', 'a_side', 'a_facepalm', 'a_rage']}];const EMOI={};const emoImg=k=>EMOI[k]||(EMOI[k]=Object.assign(new Image(),{src:'img/emo_'+k+'.webp'}));
const CHATPK=[{k:'funny',n:'Funny pack',price:300,lines:['Too easy!','My grandma hits harder!','Oops, my bad!','Did you see that?!','Hehe!']},
  {k:'angry',n:'Angry pack',price:300,lines:['Not again!','Argh!!','Are you serious?!','Unbelievable!','Grrr!']},
  {k:'desi',n:'Desi pack',price:400,lines:['In hai yaar!','Out hai yaar!','Kya shot hai!','Arre bhai!','Shabash!','Chalo chalo!']}];
const WKM=[{k:'win',n:'Win 5 matches',goal:5,g:10},{k:'smash',n:'Hit 20 smashes',goal:20,g:8},{k:'tour',n:'Win 3 tournament matches',goal:3,g:12}];
const weekK=()=>{const d=new Date(),j=new Date(d.getFullYear(),0,1);return d.getFullYear()+'-w'+Math.floor(((d-j)/864e5+j.getDay())/7)};
function wkDay(){if(WAL.wk.key!==weekK())WAL.wk={key:weekK(),win:0,smash:0,tour:0,play:0,soc:0,cl:[]}}
function wkAdd(k,n){wkDay();WAL.wk[k]+=n;saveW()}
let earned=0;function earn(c,gm){WAL.coins+=c;if(gm)WAL.gems+=gm;earned+=c;LASTG={c:c||0,g:gm||0,t:Date.now()};saveW()}

/* ---------- canvas + projection ---------- */
const cv=$('court'),g=cv.getContext('2d'),wrap=$('wrap');
let W=1,H=1,S=1,OX=0,OY=0,dpr=1,CI=null,SC=1;
function size(){const r=wrap.getBoundingClientRect(),ph=innerWidth<820||innerHeight<520,m=ph?2:12;let rv=0;try{const wc=$('wch');if(wc&&!wc.hidden&&innerHeight>innerWidth)rv=wc.offsetHeight+6}catch(e){}const avH=Math.max(100,r.height-m-rv),avW=Math.min(r.width-m,ph?720:560*(parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--uiz'))||1));
  const asp=CI?CI.w/CI.h:27/62,land=innerWidth>innerHeight&&innerHeight<600,zf=land?1.32:1;let h=avH*zf,w=h*asp;if(w>avW){w=avW;h=w/asp}cv.style.marginTop=land&&h>avH?(-(h-avH)*.55)+'px':'';cv.style.marginBottom=land&&h>avH?(-(h-avH)*.45)+'px':rv?rv+'px':'';
  dpr=Math.min(window.devicePixelRatio||1,GCFG.dprMax?+GCFG.dprMax:2,gfxSmooth()?1.5:3);cv.style.width=w+'px';cv.style.height=h+'px';cv.width=Math.round(w*dpr);cv.height=Math.round(h*dpr);
  W=w;H=h;S=w/27;OX=w/2;OY=S*34;SC=CI?w/CI.w:1;padPos(r,w)}
function padPos(r,w){const L=$('jpL');if(!L)return;const land=innerWidth>innerHeight&&innerHeight<600,sp=(r.width-w)/2,d=Math.min(112,sp-14),lefty=!!WAL.lefty,pv=false;
  const padX=lefty?r.width-sp+(sp-d)/2:(sp-d)/2,otherL=lefty?0:r.width-sp,cx=(sp)/2;L.style.display=pv?'block':'none';L.style.width=L.style.height=d+'px';L.style.left=padX+'px';
  const tb=$('tallB'),sw=$('swapB'),cb=$('chatB'),cp=$('chatpal'),inW=cb&&cb.parentNode===$('wrap');tb.hidden=!(land&&('ontouchstart' in window));const sb2=$('sideB');if(sb2)sb2.hidden=land||!('ontouchstart' in window)||innerWidth>700;sw.hidden=!land;
  tb.style.left=(otherL+8)+'px';tb.style.right='auto';const mb=$('mBack');if(land){mb.style.left=lefty?'auto':'8px';mb.style.right=lefty?'8px':'auto'}else{mb.style.left=mb.style.right=''}sw.style.left=(otherL+sp-48)+'px';
  if(land&&sp>=90){if(!inW){$('wrap').appendChild(cb);$('wrap').appendChild(cp)}cb.classList.add('gapc');cp.classList.add('gapp');cb.style.left=(otherL+(sp-Math.max(84,cb.offsetWidth))/2)+'px';cp.style.left=lefty?'8px':'auto';cp.style.right=lefty?'auto':'8px'}
  else if(inW){cb.classList.remove('gapc');cp.classList.remove('gapp');cb.style.left='';cp.style.left=cp.style.right='';$('shots').appendChild(cb);$('shots').appendChild(cp)}}
new ResizeObserver(size).observe(wrap);
const KS=[-22,-7,0,7,22];

/* ---- 3D behind-the-player view (test: ?v3d=1) ---- */
let V3D=0;try{if(/[?&]v3d=1/.test(location.search))localStorage.setItem('psV3D','1');if(/[?&]v3d=0/.test(location.search))localStorage.removeItem('psV3D');V3D=localStorage.getItem('psV3D')==='1'?1:0;if(localStorage.getItem('psV3D')===null&&localStorage.getItem('psV3Dset')===null)window.__v3dAuto=1}catch(e){}
const CAM={x:0,back:26,z:14,hy:.2,f:1.2};
function cam3Tick(dt){let tx=0;try{const me=(typeof ME==='function'?ME():'p');const P=act[me]||act.p;if(P)tx=(VF<0?-P.x:P.x)*.62}catch(e){}CAM.x+=(tx-CAM.x)*Math.min(1,dt*4)}
function p3(x,y,z){if(VF<0){x=-x;y=-y}const d=Math.max(1.2,HL+CAM.back-y),f=CAM.f*H,s=f/d;return {x:W/2+(x-CAM.x)*s,y:H*CAM.hy+(CAM.z-(z||0))*s,s,d}}
function unp3(px,py){const f=CAM.f*H,dy=py-H*CAM.hy;const d=dy>2?f*CAM.z/dy:f*CAM.z/2,x=CAM.x+(px-W/2)*d/f,y=HL+CAM.back-d;return VF<0?{x:-x,y:-y}:{x,y}}
let C3COL=null;function c3col(){if(C3COL&&C3COL.k===(CI&&CI.img))return C3COL;let c={k:CI&&CI.img,court:'#2f8f5b',kit:'#37a56a',out:'#1e5a3f',sky:['#120a2e','#3b1c6e']};
  try{if(CI&&CI.im&&CI.im.complete){const cv2=document.createElement('canvas');cv2.width=64;cv2.height=64;const x2=cv2.getContext('2d');x2.drawImage(CI.im,0,0,64,64);
    const px=(u,v)=>{const d=x2.getImageData(Math.round(u*63),Math.round(v*63),1,1).data;return [d[0],d[1],d[2]]},mix=a=>'rgb('+a.map(v=>Math.round(v)).join(',')+')';
    const rw=CI.rows,ry=r=>r/CI.h,cxm=((CI.nx[0]+CI.nx[1])/2)/CI.w;
    const cA=px(cxm-.12,ry((rw[3]+rw[4])/2)),cB=px(cxm-.12,ry((rw[2]+rw[3])/2)+.004),cO=px(.04,ry(rw[4])-.02),cS=px(.5,.05);
    c={k:CI.img,court:mix(cA),kit:mix(cB),out:mix(cO.map(v=>v*.8)),sky:[mix(cS.map(v=>v*.55)),mix(cS)]};C3COL=c}}catch(e){}return c}
function q3(pts,fill){g.beginPath();pts.forEach((p,i)=>i?g.lineTo(p.x,p.y):g.moveTo(p.x,p.y));g.closePath();g.fillStyle=fill;g.fill()}
function l3(a,b,w){const A=p3(a[0],a[1],0),B=p3(b[0],b[1],0);g.lineWidth=Math.max(1,w*(A.s+B.s)/2);g.beginPath();g.moveTo(A.x,A.y);g.lineTo(B.x,B.y);g.stroke()}
function drawCourt3D(){const C=c3col(),hy=H*CAM.hy;
  if(CI&&CI.im&&CI.im.complete){const top=CI.rows[0]*0.95,sw=CI.w,sh=top,dh=p3(0,-70,0).y+3,dw=dh*sw/sh;g.drawImage(CI.im,0,0,sw,sh,W/2-Math.max(W,dw)/2-CAM.x*2,0,Math.max(W,dw),dh)}
  else{const gr=g.createLinearGradient(0,0,0,hy);gr.addColorStop(0,C.sky[0]);gr.addColorStop(1,C.sky[1]);g.fillStyle=gr;g.fillRect(0,0,W,hy+2)}
  q3([p3(-60,-70),p3(60,-70),p3(60,HL+CAM.back-1.3),p3(-60,HL+CAM.back-1.3)],C.out);
  const fog=g.createLinearGradient(0,hy,0,hy+H*.12);fog.addColorStop(0,'rgba(10,4,30,.55)');fog.addColorStop(1,'rgba(10,4,30,0)');
  q3([p3(-HW-2,-HL-3),p3(HW+2,-HL-3),p3(HW+2,HL+3),p3(-HW-2,HL+3)],'rgba(0,0,0,.16)');
  q3([p3(-HW,-HL),p3(HW,-HL),p3(HW,HL),p3(-HW,HL)],C.court);
  q3([p3(-HW,-KIT),p3(HW,-KIT),p3(HW,0),p3(-HW,0)],warnSide('a')?(WAL.cb?'#ffd600':'#f0607a'):C.kit);
  q3([p3(-HW,0),p3(HW,0),p3(HW,KIT),p3(-HW,KIT)],warnSide('p')?(WAL.cb?'#ffd600':'#f0607a'):C.kit);
  g.fillStyle=fog;g.fillRect(0,hy,W,H*.12);
  g.strokeStyle='rgba(255,255,255,.95)';g.lineCap='round';const lw=.16;
  [[[-HW,-HL],[HW,-HL]],[[HW,-HL],[HW,HL]],[[HW,HL],[-HW,HL]],[[-HW,HL],[-HW,-HL]],[[-HW,-KIT],[HW,-KIT]],[[-HW,KIT],[HW,KIT]],[[0,-KIT],[0,-HL]],[[0,KIT],[0,HL]]].forEach(([a,b])=>l3(a,b,lw));
  const vg=g.createRadialGradient(W/2,H*.62,H*.25,W/2,H*.62,H*.85);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.35)');g.fillStyle=vg;g.fillRect(0,0,W,H)}
function drawNet3D(){const a=p3(-11,0,0),b=p3(11,0,0),c=p3(11,0,NET),d=p3(-11,0,NET);
  q3([a,b,{x:b.x,y:b.y+a.s*.3},{x:a.x,y:a.y+a.s*.3}],'rgba(0,0,0,.25)');
  q3([a,b,c,d],'rgba(20,14,40,.62)');g.strokeStyle='rgba(255,255,255,.22)';g.lineWidth=1;g.beginPath();
  for(let i=-11;i<=11;i+=.7){const u=p3(i,0,0),v=p3(i,0,NET);g.moveTo(u.x,u.y);g.lineTo(v.x,v.y)}for(let z=.5;z<NET;z+=.5){const u=p3(-11,0,z),v=p3(11,0,z);g.moveTo(u.x,u.y);g.lineTo(v.x,v.y)}g.stroke();
  g.strokeStyle='#fff';g.lineWidth=Math.max(2,a.s*.28);g.beginPath();g.moveTo(d.x,d.y);g.lineTo(c.x,c.y);g.stroke();
  g.fillStyle='#ffcf3f';[[-11.3],[11.3]].forEach(([x])=>{const u=p3(x,0,0),v=p3(x,0,NET+.3);g.fillRect(u.x-u.s*.25,v.y,u.s*.5,u.y-v.y)})}
let V3T=0;try{if(/[?&]v3d=/.test(location.search))localStorage.setItem('psV3T','1');V3T=1}catch(e){V3T=1}
setInterval(()=>{try{let b=$('v3B');const show=(V3T||GCFG.v3dOn)&&state!=='menu'&&$('home')&&$('home').hidden;if(!show){if(b)b.remove();return}
  if(!b){b=document.createElement('button');b.id='v3B';b.onclick=e=>{e.stopPropagation();v3Toggle(!V3D)};$('wrap').appendChild(b)}const t=V3D?'🎥 3D':'🗺️ Top';if(b.textContent!==t)b.textContent=t}catch(e){}},500);
function v3Toggle(on){V3D=on?1:0;try{localStorage.removeItem('psV3D')}catch(e){}LIFT=V3D?1:(CI?1.15:.75);toast(V3D?'3D VIEW ON':'CLASSIC VIEW')}
function proj(x,y){if(V3D)return p3(x,y,0);if(VF<0){x=-x;y=-y}if(!CI)return {x:OX+x*S,y:OY+y*S,s:S};
  const R=CI.rows;let i=0;if(y>KS[1])i=1;if(y>KS[2])i=2;if(y>KS[3])i=3;const sy=R[i]+(y-KS[i])/(KS[i+1]-KS[i])*(R[i+1]-R[i]);
  const t=(sy-R[0])/(R[4]-R[0]),L=CI.fx[0]+t*(CI.nx[0]-CI.fx[0]),Rr=CI.fx[1]+t*(CI.nx[1]-CI.fx[1]);
  return {x:(L+(x+10)/20*(Rr-L))*SC,y:sy*SC,s:(Rr-L)/20*SC}}
function unproj(px,py){if(V3D)return unp3(px,py);const u=unproj0(px,py);return VF<0?{x:-u.x,y:-u.y}:u}
function unproj0(px,py){if(!CI)return {x:(px-OX)/S,y:(py-OY)/S};
  const sy=py/SC,R=CI.rows;let i=0;while(i<3&&sy>R[i+1])i++;const y=KS[i]+(sy-R[i])/(R[i+1]-R[i])*(KS[i+1]-KS[i]);
  const t=(sy-R[0])/(R[4]-R[0]),L=CI.fx[0]+t*(CI.nx[0]-CI.fx[0]),Rr=CI.fx[1]+t*(CI.nx[1]-CI.fx[1]);return {x:(px/SC-L)/(Rr-L)*20-10,y}}
const HOMEC={k:'classic',n:'SWS Home Court',img:'img/court_home.webp?v=3',th:'img/courtthumb_home.webp?v=3',w:941,h:1672,rows:[738,858,952,1047,1280],fx:[282,657],nx:[119,823]};function setCourt(){CI=null;setTimeout(()=>{LIFT=V3D?1:(CI?1.15:.75)},0);const ck=trialCourt||WAL.court;const c=ck==='classic'?HOMEC:COURTS.find(x=>x.k===ck);if(c){if(!c.im){c.im=new Image();c.im.src=c.img}CI=c}size()}

/* ---------- game state ---------- */
let srvX=1,shotNo=0,srvMiss=0,srvClock=0,srvT=null,cd=0,callMine='',TO={p:3,a:3},preT=0,readyMap={},prevSrv=false,toInt=0,shotSel2='auto';
let srvPh=0,rcvId='a',srvNum=1,tPos={p:{R:'p',L:'p2'},a:{R:'a',L:'a2'}};const PARTNER={p:'p2',p2:'p',a:'a2',a2:'a'};
let mode='story',ACT=['p','a'],dbl=false,matchTo=11,lvl=0,career=[],sc={p:0,a:0},server='p',srvId='p',state='menu',prevState='',timer=0,label='';
const act={};['p','p2','a','a2'].forEach(id=>act[id]={id,x:0,y:0,tx:0,ty:0,vx:0,vy:0,sw:0,ch:BASE[0],st:ST[1],err:0,spd:0,dist:0,px:null,py:null,say:null,shotR:true});
const team=o=>o[0],side=o=>o[0]==='p'?1:-1,other=t=>t==='p'?'a':'p';
const human=o=>o==='p'||(o==='a'&&mode==='2p')||(o==='p2'&&mode==='dbl2')||(mode==='online'&&ONL&&ONL.role==='host'&&!!ONL.slots[o]);
const earning=()=>!['2p','trial','tut','drill','online'].includes(mode);
const ball={x:0,y:0,z:0,vx:0,vy:0,vz:0};
let HN=0,PEND=null,HITN={},ACKT={},GRTT={};const remoteO=o=>mode==='online'&&ONL&&ONL.role==='host'&&!!ONL.slots[o]&&o!==ONL.me;
let last='p',bounces=0,crossed=false,keys={},fx=[],trail=[],shake=0,cheer=0,clock=0,refCall=null,shotSel='auto';
const petals=Array.from({length:14},()=>({x:Math.random(),y:Math.random(),s:.6+Math.random()*.6,r:Math.random()*6,v:.02+Math.random()*.03}));

/* ---------- portraits ---------- */
function portrait(cnv,ch){const c=cnv.getContext('2d'),w=cnv.width;c.clearRect(0,0,w,w);c.save();c.beginPath();c.arc(w/2,w/2,w/2,0,7);c.clip();
  c.fillStyle=ch.acc;c.fillRect(0,0,w,w);if(ch.ifc.complete&&ch.ifc.naturalWidth)c.drawImage(ch.ifc,0,0,w,w);c.restore()}

/* ---------- drawing: characters, ball, fx ---------- */
const CHK=()=>CI?7:8.2;
const BASIC={k:'basic',n:'Basic Blue',img:'img/paddle_basic.webp'};
function padFor(o){const pd=(o==='p'&&padNow())||BASIC;pd.el=pd.el||Object.assign(new Image(),{src:pd.img});return pd}
function drawHeld(o,f,w,h){const P=act[o];if(f.hx==null||(P.noPad||0)>clock)return;const pd=padFor(o),im=pd.el;if(!im.complete||!im.naturalWidth)return;
  const L=h*.37,X=-w*f.ax+f.hx*w,Y=-h+f.hy*h,sw=P.sw>0?Math.sin(P.sw*Math.PI)*.5:0;g.save();g.translate(X,Y);g.rotate(f.ha+sw);
  if(pd.img.indexOf('pad_f')>=0){const hl=L*.72,hw=hl*im.naturalWidth/im.naturalHeight;g.fillStyle='#111';g.strokeStyle='#d9b44a';g.lineWidth=Math.max(1,L*.02);g.beginPath();g.roundRect(-L*.05,-L*.24,L*.1,L*.36,L*.03);g.fill();g.stroke();g.drawImage(im,-hw/2,-L*.24-hl,hw,hl)}
  else{const pw=L*im.naturalWidth/im.naturalHeight;g.drawImage(im,-pw/2,-L*.84,pw,L)}g.restore()}
function drawChar(o){
  const P=act[o],ch=P.ch,back=side(o)*VF>0,p=proj(P.x,P.y),s=p.s;try{fxAura(o,p)}catch(e){}
  g.fillStyle='#0004';ell(g,p.x,p.y+s*.2,s*1.8,s*.6);
  let im=back?ch.ib:ch.ifr,ax=.5,hm=1,flip=false;const fr=ch.poses&&ch.poses[back?'back':'front'];
  let curI=-1;if(fr){let i=0;if(P.sw>0){i=P.shotR?3:4;flip=!P.shotR}else if((P.spd||0)>4)i=1+(Math.floor((P.dist||0)/2.6)%2);
    const f=fr[i];if(f&&f.img.complete&&f.img.naturalWidth){im=f.img;ax=f.ax;hm=f.h;curI=i;if(f.mir)flip=!flip}}
  const h=s*CHK()*hm;const bob=(ch.cu&&(curI===1||curI===2))?-Math.abs(Math.sin((P.dist||0)/2.6*Math.PI))*s*.35:0;
  if(im.complete&&im.naturalWidth){const w=h*im.naturalWidth/im.naturalHeight;
    g.save();g.translate(p.x,p.y+s*.35+bob);if(flip)g.scale(-1,1);if(P.sw>0&&!fr)g.rotate(Math.sin(P.sw*Math.PI)*.16);
    const fh=fr&&fr[curI];if(fh&&fh.bk)drawHeld(o,fh,w,h);
    g.drawImage(im,-w*ax,-h,w,h);
    if(fh&&!fh.bk)drawHeld(o,fh,w,h);
    if(P.sw>.35){const a=(P.sw-.35)*1.2;g.strokeStyle='rgba(255,255,255,'+a+')';g.lineWidth=s*.45;g.lineCap='round';g.beginPath();g.arc(w*.1,-h*.55,h*.4,-1.2,.5);g.stroke();
      g.strokeStyle='rgba(255,207,63,'+a+')';g.lineWidth=s*.18;g.beginPath();g.arc(w*.1,-h*.55,h*.46,-1.1,.4);g.stroke()}
    g.restore()}
  if(P.say&&P.say.t>0&&P.say.e){const im=emoImg(P.say.e),sz=Math.max(46,s*4.2),bx=p.x-sz/2,by=p.y-h-sz*1.25,k=Math.min(1,P.say.t/.3),bob=Math.sin(clock*8)*3;g.save();g.globalAlpha=k;g.fillStyle='#fff';g.strokeStyle='#111';g.lineWidth=2.5;g.beginPath();g.arc(p.x,by+sz/2+bob,sz*.58,0,6.29);g.fill();g.stroke();if(im.complete&&im.naturalWidth)g.drawImage(im,bx,by+bob,sz,sz);g.restore()}
  else if(P.say&&P.say.t>0){const fs=Math.max(13,s*1.05);g.save();g.font=fs+'px Bangers, sans-serif';const tw=g.measureText(P.say.s).width+fs*.9,bx=p.x-tw/2,by=p.y-h-fs*1.9;
    g.globalAlpha=Math.min(1,P.say.t/.3);g.fillStyle='#fff';g.strokeStyle='#111';g.lineWidth=2.5;g.beginPath();g.roundRect(bx,by,tw,fs*1.35,fs*.45);g.fill();g.stroke();
    g.beginPath();g.moveTo(p.x-fs*.3,by+fs*1.35);g.lineTo(p.x,by+fs*1.9);g.lineTo(p.x+fs*.3,by+fs*1.35);g.fill();g.stroke();
    g.fillStyle='#111';g.textAlign='center';g.textBaseline='middle';g.fillText(P.say.s,p.x,by+fs*.7);g.restore()}}
function drawLand(){if(state!=='rally'||ball.z<.4)return;const z=ball.z,vz=ball.vz,t=(vz+Math.sqrt(Math.max(0,vz*vz+2*G*z)))/G;if(!(t>0&&t<3))return;const lx=ball.x+ball.vx*t,ly=ball.y+ball.vy*t;if(Math.abs(lx)>16||Math.abs(ly)>26)return;
  const q=proj(lx,ly),pu=.8+.2*Math.sin(performance.now()/90),inC=Math.abs(lx)<=HW&&Math.abs(ly)<=HL;g.save();g.strokeStyle=inC?'rgba(253,224,71,.95)':'rgba(248,113,113,.9)';g.lineWidth=Math.max(2,q.s*.12);g.beginPath();g.ellipse(q.x,q.y,q.s*.9*pu,q.s*.45*pu,0,0,6.29);g.stroke();g.fillStyle=inC?'rgba(253,224,71,.25)':'rgba(248,113,113,.2)';g.fill();g.restore()}
let NROLL=0,NETS=null;
function drawNetShake(){if(!NETS)return;NETS.t-=1/60;if(NETS.t<=0){NETS=null;return}const a=NETS.t/.6;g.save();g.strokeStyle='rgba(255,255,255,'+(.85*a)+')';g.lineWidth=2;g.beginPath();
  for(let k=0;k<=24;k++){const x=NETS.x-3+k*.25,q=proj(x,0),w=Math.sin(k/24*Math.PI)*Math.sin(clock*55)*.35*a,y=q.y-(NET+w)*q.s*LIFT;k?g.lineTo(q.x,y):g.moveTo(q.x,y)}g.stroke();g.restore()}
function netVeil(x0,y0,x1,y1,shape){g.save();g.beginPath();const X=[];for(let x=-11;x<=11;x+=1)X.push(x);
  X.forEach((x,i)=>{const q=proj(x,0),t=q.y-NET*q.s*LIFT;i?g.lineTo(q.x,t):g.moveTo(q.x,t)});X.slice().reverse().forEach(x=>{const q=proj(x,0);g.lineTo(q.x,q.y)});g.closePath();g.clip();
  shape();g.clip();const q=proj(0,0),sp=Math.max(2.5,q.s*.32);g.fillStyle='rgba(20,10,45,.4)';g.fillRect(x0,y0,x1-x0,y1-y0);
  g.strokeStyle='rgba(15,8,35,.7)';g.lineWidth=1;g.beginPath();for(let x=Math.floor(x0/sp)*sp;x<=x1;x+=sp){g.moveTo(x,y0);g.lineTo(x,y1)}for(let y=Math.floor(y0/sp)*sp;y<=y1;y+=sp){g.moveTo(x0,y);g.lineTo(x1,y)}g.stroke();
  g.restore();g.save();shape();g.clip();g.strokeStyle='#f4f4f4';g.lineWidth=Math.max(1.5,q.s*.14);g.beginPath();for(let x=-11;x<=11;x+=1){const p=proj(x,0),t=p.y-NET*p.s*LIFT;x>-11?g.lineTo(p.x,t):g.moveTo(p.x,t)}g.stroke();g.restore()}
let BMK=[];function bMark(x,y,iv){BMK.push({x,y,t:1});if(BMK.length>4)BMK.shift();ball.sq=1;if(iv>1.2){try{SFX.bounce(Math.min(1,iv/14))}catch(e){}}}
function drawMarks(dt){for(const m of BMK){m.t-=dt*.55;if(m.t<=0)continue;const q=proj(m.x,m.y),a=m.t;g.save();g.fillStyle='rgba(40,20,60,'+(a*.35)+')';ell(g,q.x,q.y,q.s*.42,q.s*.2);
  if(a>.75){const k=(1-a)/.25;g.strokeStyle='rgba(255,255,255,'+((1-k)*.7)+')';g.lineWidth=Math.max(1,q.s*.06);g.beginPath();g.ellipse(q.x,q.y,q.s*(.45+k*.9),q.s*(.22+k*.45),0,0,6.29);g.stroke()}g.restore()}BMK=BMK.filter(m=>m.t>0)}
function drawBall(){drawLand();try{drawMarks(1/60)}catch(e){}const p=proj(ball.x,ball.y),r=p.s*(.5+ball.z*.02),by=p.y-ball.z*p.s*LIFT;let fxT=null;try{fxT=fxTrail(p.x,by,r)}catch(e){}
  {const hz=Math.min(1,ball.z/6),sa=.5-hz*.32,sr=1-hz*.45;g.fillStyle='rgba(0,0,0,'+sa.toFixed(2)+')';ell(g,p.x,p.y,p.s*.5*sr,p.s*.25*sr)}
  const hs=Math.hypot(ball.vx,ball.vy);
  if(!fxT)for(let i=1;i<trail.length;i++){g.strokeStyle=hs>30?'rgba(255,79,154,'+(i/trail.length)+')':'rgba(255,255,255,'+(i/trail.length*.6)+')';
    g.lineWidth=r*2*(i/trail.length);g.lineCap='round';g.beginPath();g.moveTo(trail[i-1].x,trail[i-1].y);g.lineTo(trail[i].x,trail[i].y);g.stroke()}
  if(hs>30){g.strokeStyle='#ffffffaa';g.lineWidth=1.5;const a=Math.atan2(trail.length>1?trail[trail.length-1].y-trail[0].y:1,trail.length>1?trail[trail.length-1].x-trail[0].x:0);
    for(let i=-2;i<=2;i++){const ox=Math.cos(a+Math.PI/2)*i*r*.7,oy=Math.sin(a+Math.PI/2)*i*r*.7;g.beginPath();
      g.moveTo(p.x+ox-Math.cos(a)*r*1.5,by+oy-Math.sin(a)*r*1.5);g.lineTo(p.x+ox-Math.cos(a)*r*(4+Math.abs(i)),by+oy-Math.sin(a)*r*(4+Math.abs(i)));g.stroke()}}
  const sq=ball.sq||0;if(sq>0)ball.sq=Math.max(0,sq-.12);g.save();if(sq>0){g.translate(p.x,by+r*.25*sq);g.scale(1+sq*.35,1-sq*.3);g.translate(-p.x,-by)}g.fillStyle='#d7f542';circ(g,p.x,by,r);g.strokeStyle='#7f9a12';g.lineWidth=1.2;g.stroke();
  g.fillStyle='#9db62a';for(const[a,b]of[[-.3,-.2],[.25,.1],[-.05,.35],[.1,-.35]])circ(g,p.x+a*r,by+b*r,r*.13);
  g.fillStyle='#ffffffb0';circ(g,p.x-r*.35,by-r*.35,r*.2);g.restore();if(ball.y*VF<-.05)netVeil(p.x-r*3,Math.min(by,p.y)-r*2,p.x+r*3,Math.max(by,p.y)+r*2,()=>{g.beginPath();g.arc(p.x,by,r*1.08,0,6.29);g.moveTo(p.x+p.s*.52,p.y);g.ellipse(p.x,p.y,p.s*.52,p.s*.27,0,0,6.29)})}
function addFx(k,s){const p=proj(ball.x,ball.y);fx.push({k,s,x:p.x,y:p.y-ball.z*p.s*LIFT,sc:p.s,t:0,life:k==='txt'?.85:.35})}
function drawFx(dt){fx=fx.filter(f=>(f.t+=dt)<f.life);
  for(const f of fx){const p=f.t/f.life,k=f.sc;
    if(f.k==='conf'){f.x+=f.vx*dt;f.y+=f.vy*dt;f.rot+=dt*6;g.save();g.translate(f.x,f.y);g.rotate(f.rot);g.fillStyle=f.c;g.fillRect(-4,-2,8,4);g.restore();continue}
    if(f.k==='pad'){f.vy+=k*32*dt;f.x+=f.vx*dt;f.y+=f.vy*dt;f.rot+=dt*14;g.save();g.translate(f.x,f.y);g.rotate(f.rot);g.globalAlpha=p>.8?(1-p)/.2:1;
      if(f.im&&f.im.complete&&f.im.naturalWidth){const h=k*3,w=h*f.im.naturalWidth/f.im.naturalHeight;g.drawImage(f.im,-w/2,-h/2,w,h)}
      else{g.fillStyle='#2b2b3a';g.fillRect(-k*.12,0,k*.24,k*1);g.fillStyle=f.c;g.beginPath();g.roundRect(-k*.6,-k*1.5,k*1.2,k*1.6,k*.5);g.fill();g.strokeStyle='#fff';g.lineWidth=2;g.stroke()}
      g.restore();continue}
    if(f.k==='ring'){g.strokeStyle='rgba(255,207,63,'+(1-p)+')';g.lineWidth=k*.3*(1-p)+1;g.beginPath();g.arc(f.x,f.y,k*(.6+p*2.4),0,7);g.stroke()}
    if(f.k==='burst'){g.strokeStyle='rgba(255,255,255,'+(1-p)+')';g.lineWidth=2;for(let i=0;i<12;i++){const a=i/12*Math.PI*2,r1=k*(1+p*2),r2=k*(2.2+p*3);
      g.beginPath();g.moveTo(f.x+Math.cos(a)*r1,f.y+Math.sin(a)*r1);g.lineTo(f.x+Math.cos(a)*r2,f.y+Math.sin(a)*r2);g.stroke()}}
    if(f.k==='txt'){const sz=Math.max(18,k*(f.s.length>5?1.9:1.6))*(p<.15?p/.15*1.2:1);g.save();g.translate(f.x,f.y-k*2-p*k*2);g.rotate(-.12);
      g.globalAlpha=p>.7?(1-p)/.3:1;g.font=sz+'px Bangers, sans-serif';g.textAlign='center';g.lineJoin='round';g.lineWidth=sz*.22;g.strokeStyle='#111';g.strokeText(f.s,0,0);
      g.fillStyle=f.s==='dink~'?'#9ef0ff':'#ffcf3f';g.fillText(f.s,0,0);g.restore()}}}
function drawLanterns(){const n=5;for(let i=0;i<n;i++){const x=W*(i+.5)/n,sw=Math.sin(clock*1.5+i)*4,y=18+(i%2)*14,k=Math.max(10,S*.9);
  g.strokeStyle='#d9b44a';g.lineWidth=1.2;g.beginPath();g.moveTo(x,0);g.lineTo(x+sw,y);g.stroke();
  const gl=g.createRadialGradient(x+sw,y+k,1,x+sw,y+k,k*2.2);gl.addColorStop(0,'rgba(255,200,80,.55)');gl.addColorStop(1,'rgba(255,200,80,0)');g.fillStyle=gl;g.beginPath();g.arc(x+sw,y+k,k*2.2,0,7);g.fill();
  g.fillStyle='#b8860b';g.fillRect(x+sw-k*.45,y,k*.9,k*.25);g.fillStyle='#ffcf3f';g.beginPath();g.ellipse(x+sw,y+k*1.05,k*.55,k*.8,0,0,7);g.fill();g.strokeStyle='#8a5a00';g.stroke();g.fillStyle='#b8860b';g.fillRect(x+sw-k*.35,y+k*1.8,k*.7,k*.22)}}
function drawPetals(dt){if(WAL.lantern)return drawLanterns();for(const p of petals){p.y+=p.v*dt;p.x+=Math.sin(p.r+p.y*6)*.0015;p.r+=dt;if(p.y>1.05){p.y=-.05;p.x=Math.random()}
  g.save();g.translate(p.x*W,p.y*H);g.rotate(p.r);g.fillStyle='#ffc1dacc';ell(g,0,0,S*.35*p.s,S*.2*p.s);g.restore()}}

/* ---------- court, crowd, referee, logo ---------- */
const X=x=>OX+x*S,Y=y=>OY+y*S;
const SHIRT=['#ff4f9a','#38bdf8','#ffcf3f','#8b5cf6','#ff8c42','#22c55e','#ffffff','#14b8a6','#ef4444'],HAIR=['#2b1d14','#4a2f1d','#111','#7a4a24','#d9a441','#5b5b6b'],SKIN=['#ffe0c7','#f1c09a','#d9a277','#a8714a','#7a4e30'],HIJ=['#14b8a6','#8b5cf6','#ff4f9a','#1e3a8a','#f5f5f4'];
const fans=[];for(const sd of[-1,1])for(const cx of[11.5,12.9])for(let y=-27;y<=25.5;y+=1.55){if(sd>0&&Math.abs(y)<3.6)continue;
  fans.push({x:sd*cx,y:y+(cx>12?.7:0),sh:pickR(SHIRT),hr:pickR(HAIR),sk:pickR(SKIN),hj:Math.random()<.22?pickR(HIJ):null,ph:Math.random()*6})}
function warnSide(t){if(state!=='rally'||last===t||bounces!==0)return false;return ACT.some(o=>team(o)===t&&human(o)&&Math.abs(act[o].y)<KIT)}
function poly(pts,col){g.fillStyle=col;g.beginPath();pts.forEach((p,i)=>i?g.lineTo(p.x,p.y):g.moveTo(p.x,p.y));g.closePath();g.fill()}

/* running lights around the court lines */
const CRP=(()=>{const P=[[-HW,-HL],[HW,-HL],[HW,HL],[-HW,HL],[-HW,-HL]],L=[];let tot=0;for(let i=0;i<4;i++){const d=Math.hypot(P[i+1][0]-P[i][0],P[i+1][1]-P[i][1]);L.push(d);tot+=d}return {P,L,tot}})();
function crAt(u){const R=CRP;u=((u%R.tot)+R.tot)%R.tot;for(let i=0;i<4;i++){if(u<=R.L[i]){const f=u/R.L[i];return proj(R.P[i][0]+(R.P[i+1][0]-R.P[i][0])*f,R.P[i][1]+(R.P[i+1][1]-R.P[i][1])*f)}u-=R.L[i]}return proj(R.P[0][0],R.P[0][1])}
const CLCOL=[['#b45cff','Purple'],['#f5c518','Gold'],['#ff3b3b','Red'],['#ff8a1a','Orange'],['#2ee66b','Green'],['#22d3ee','Aqua'],['#3b82ff','Blue'],['#ff5fb4','Pink'],['#ffffff','White'],['rainbow','Rainbow']];const CLPRICE=()=>+GCFG.clPrice||120;
const clCol=()=>(WAL.clOwn&&WAL.clc)||'#b45cff';const hexRGB=h=>{h=h.replace('#','');return [0,2,4].map(i=>parseInt(h.substr(i,2),16))};
function courtRun(){if(GCFG.offLights||WAL.lowfx)return;const cc=clCol(),rb=cc==='rainbow',R=CRP,sp=R.tot/(+GCFG.clLap||10),N=4,tail=16,seg=32;g.save();g.lineCap='butt';
  for(let k=0;k<N;k++){const head=clock*sp+k*R.tot/N;let c3;if(rb){const hh=((clock*60+k*90)%360)/60,X_=1-Math.abs(hh%2-1),T=[[1,X_,0],[X_,1,0],[0,1,X_],[0,X_,1],[X_,0,1],[1,0,X_]][Math.floor(hh)%6];c3=T.map(v=>Math.round(v*255))}else c3=hexRGB(cc);
    const glow=c3.join(','),core=c3.map(v=>Math.round(v+(255-v)*.7)).join(',');let prev=crAt(head);
    for(let j=1;j<=seg;j++){const q=crAt(head-j*tail/seg),a=1-j/seg,w=(prev.s||S)*.17;
      g.globalCompositeOperation='lighter';g.strokeStyle='rgba('+glow+','+(a*.55)+')';g.lineWidth=w*3.2;g.beginPath();g.moveTo(prev.x,prev.y);g.lineTo(q.x,q.y);g.stroke();
      g.globalCompositeOperation='source-over';g.strokeStyle='rgba('+(j<3?core:glow)+','+Math.min(1,a*1.3)+')';g.lineWidth=w*1.15;g.beginPath();g.moveTo(prev.x,prev.y);g.lineTo(q.x,q.y);g.stroke();prev=q}
    const h=crAt(head),r=(h.s||S)*.7,gr=g.createRadialGradient(h.x,h.y,0,h.x,h.y,r);gr.addColorStop(0,'rgba(255,255,255,.95)');gr.addColorStop(.35,'rgba('+glow+',.65)');gr.addColorStop(1,'rgba('+glow+',0)');g.globalCompositeOperation='lighter';g.fillStyle=gr;g.beginPath();g.arc(h.x,h.y,r,0,7);g.fill()}
  g.restore()}
function drawCourt(){try{if(typeof fxCourtPending!=='undefined')fxCourtPending=1}catch(e){}if(V3D)return drawCourt3D();
  if(CI){if(CI.im&&CI.im.complete)g.drawImage(CI.im,0,0,W,H);else{g.fillStyle='#1d1238';g.fillRect(0,0,W,H)}
    if(warnSide('p'))poly([proj(-10,0),proj(10,0),proj(10,KIT),proj(-10,KIT)],WAL.cb?'rgba(255,214,0,.5)':'rgba(240,70,100,.45)');
    if(warnSide('a'))poly([proj(-10,-KIT),proj(10,-KIT),proj(10,0),proj(-10,0)],WAL.cb?'rgba(255,214,0,.5)':'rgba(240,70,100,.45)');
    drawLogo();return}
  const gr=g.createLinearGradient(0,0,W,H);gr.addColorStop(0,'#3b2a7a');gr.addColorStop(1,'#1d4f7a');g.fillStyle=gr;g.fillRect(0,0,W,H);
  const CC=CLASSIC[WAL.ccol]||CLASSIC[0];g.fillStyle=CC[1];g.fillRect(X(-HW),Y(-HL),HW*2*S,HL*2*S);
  g.fillStyle=warnSide('a')?(WAL.cb?'#ffd600':'#f0607a'):CC[2];g.fillRect(X(-HW),Y(-KIT),HW*2*S,KIT*S);
  g.fillStyle=warnSide('p')?(WAL.cb?'#ffd600':'#f0607a'):CC[2];g.fillRect(X(-HW),Y(0),HW*2*S,KIT*S);
  drawLogo();
  g.strokeStyle='#fff';g.lineWidth=Math.max(1.5,S*.18);g.strokeRect(X(-HW),Y(-HL),HW*2*S,HL*2*S);
  g.beginPath();g.moveTo(X(-HW),Y(-KIT));g.lineTo(X(HW),Y(-KIT));g.moveTo(X(-HW),Y(KIT));g.lineTo(X(HW),Y(KIT));
  g.moveTo(X(0),Y(-KIT));g.lineTo(X(0),Y(-HL));g.moveTo(X(0),Y(KIT));g.lineTo(X(0),Y(HL));g.stroke();
  g.fillStyle='#ffffff38';g.fillRect(0,0,X(-10.7),H);g.fillRect(X(10.7),0,W-X(10.7),H);
  for(const f of fans){const x=X(f.x),bob=cheer>0?Math.abs(Math.sin(clock*11+f.ph))*S*.7*cheer:Math.sin(clock*2+f.ph)*S*.06,y=Y(f.y)-bob;
    g.fillStyle=f.sh;g.beginPath();g.roundRect(x-S*.42,y-S*.25,S*.84,S*.85,S*.3);g.fill();
    if(cheer>.2){g.strokeStyle=f.sk;g.lineWidth=S*.18;g.lineCap='round';g.beginPath();g.moveTo(x-S*.35,y-S*.1);g.lineTo(x-S*.55,y-S*.8);g.moveTo(x+S*.35,y-S*.1);g.lineTo(x+S*.55,y-S*.8);g.stroke()}
    if(f.hj){g.fillStyle=f.hj;circ(g,x,y-S*.55,S*.44);g.fillStyle=f.sk;circ(g,x,y-S*.5,S*.24)}else{g.fillStyle=f.sk;circ(g,x,y-S*.6,S*.34);g.fillStyle=f.hr;g.beginPath();g.arc(x,y-S*.66,S*.35,Math.PI,0);g.fill()}}}
function drawNet(){if(V3D)return drawNet3D();const nh=NET*S*LIFT;g.fillStyle='#0003';g.fillRect(X(-11),Y(0),22*S,S*.35);g.fillStyle='#1c1430cc';g.fillRect(X(-11),Y(0)-nh,22*S,nh);
  g.strokeStyle='#ffffff30';g.lineWidth=1;g.beginPath();for(let i=-11;i<=11;i+=.8){g.moveTo(X(i),Y(0)-nh);g.lineTo(X(i),Y(0))}g.stroke();
  g.fillStyle='#fff';g.fillRect(X(-11),Y(0)-nh-S*.15,22*S,S*.3);g.fillStyle='#ffcf3f';g.fillRect(X(-11.3),Y(0)-nh-S*.3,S*.5,nh+S*.4);g.fillRect(X(10.8),Y(0)-nh-S*.3,S*.5,nh+S*.4)}
let logoC=null,logoKey='';
const LGC={};
function logoCanvas(o){o=o||{t:WAL.team||'',l:WAL.logo||''};const key=(o.l?'L'+o.l.length+o.l.slice(-24):'')+'|'+(o.t||'');if(key in LGC)return LGC[key];LGC[key]=null;
  if(o.l){const im=new Image();im.onload=()=>{const c=document.createElement('canvas'),m=256,r=Math.min(m/im.width,m/im.height);c.width=Math.round(im.width*r);c.height=Math.round(im.height*r);
    c.getContext('2d').drawImage(im,0,0,c.width,c.height);c.isImg=true;LGC[key]=c};im.src=o.l;return null}
  if(!o.t)return null;const c=document.createElement('canvas'),x=c.getContext('2d'),T=String(o.t).toUpperCase().slice(0,16);x.font='120px Bangers, sans-serif';const tw=x.measureText(T).width;
  c.width=Math.ceil(tw+60);c.height=160;x.font='120px Bangers, sans-serif';x.textAlign='center';x.textBaseline='middle';x.lineJoin='round';x.lineWidth=16;x.strokeStyle='#00000088';
  x.strokeText(T,c.width/2,84);x.fillStyle='#fff';x.fillText(T,c.width/2,84);LGC[key]=c;return c}
let MYLG=null;function myLogo(){if(MYLG&&MYLG.k===(WAL.logo||'').length+'|'+WAL.team)return MYLG.v;let l='';
  try{if(WAL.logo){const im=LGC[Object.keys(LGC).find(k=>k.startsWith('L'+WAL.logo.length))];if(im&&im.isImg){const c=document.createElement('canvas'),r=Math.min(1,96/Math.max(im.width,im.height));c.width=Math.round(im.width*r);c.height=Math.round(im.height*r);c.getContext('2d').drawImage(im,0,0,c.width,c.height);l=c.toDataURL('image/webp',.7);if(l.length>24000)l=''}}}catch(e){}
  const v={t:(WAL.team||'').slice(0,16),l};MYLG={k:(WAL.logo||'').length+'|'+WAL.team,v};return v}
function drawLogoAt(lc,cy){if(!lc)return;let w=lc.isImg?7:Math.min(15,lc.width/lc.height*3.2),h=w*lc.height/lc.width;if(lc.isImg&&h>7){h=7;w=h*lc.width/lc.height}const sg=VF<0?-1:1;
  const P0=proj(-w/2*sg,cy-h/2*sg),P1=proj(w/2*sg,cy-h/2*sg),P2=proj(-w/2*sg,cy+h/2*sg);
  g.save();g.globalAlpha=lc.isImg?.32:.3;g.setTransform(dpr*(P1.x-P0.x)/lc.width,dpr*(P1.y-P0.y)/lc.width,dpr*(P2.x-P0.x)/lc.height,dpr*(P2.y-P0.y)/lc.height,dpr*P0.x,dpr*P0.y);
  g.drawImage(lc,0,0);g.restore()}
function drawLogo(){if(mode==='online'&&ONL){const L=ONL.lg||{};if(L.p)drawLogoAt(logoCanvas(L.p),14.5);if(L.a)drawLogoAt(logoCanvas(L.a),-14.5);return}drawLogoAt(logoCanvas(),14.5)}
function drawRef(){const b=proj(CI?11.6:12.25,0),k=b.s,x=b.x,gy=b.y,seat=gy-k*2.4;
  g.strokeStyle='#3a3a48';g.lineWidth=k*.18;g.beginPath();g.moveTo(x-k*.6,gy+k*.3);g.lineTo(x-k*.45,seat);g.moveTo(x+k*.6,gy+k*.3);g.lineTo(x+k*.45,seat);g.moveTo(x-k*.55,gy-k*.9);g.lineTo(x+k*.55,gy-k*.9);g.stroke();
  g.fillStyle='#3a3a48';g.fillRect(x-k*.7,seat-k*.1,k*1.4,k*.25);g.fillStyle='#0004';ell(g,x,gy+k*.35,k*.9,k*.3);
  g.save();g.beginPath();g.roundRect(x-k*.5,seat-k*1.1,k,k*1.05,k*.25);g.clip();g.fillStyle='#fff';g.fillRect(x-k*.5,seat-k*1.1,k,k*1.1);g.fillStyle='#111';for(let i=0;i<5;i++)g.fillRect(x-k*.5+i*k*.22,seat-k*1.1,k*.11,k*1.1);g.restore();
  const call=refCall&&refCall.t>0;g.strokeStyle='#f1c09a';g.lineWidth=k*.2;g.lineCap='round';g.beginPath();g.moveTo(x-k*.45,seat-k*.9);if(call)g.lineTo(x-k*1.3,seat-k*2);else g.lineTo(x-k*.6,seat-k*.2);g.stroke();
  g.fillStyle='#f1c09a';circ(g,x,seat-k*1.5,k*.38);g.fillStyle='#111';g.beginPath();g.arc(x,seat-k*1.58,k*.4,Math.PI,0);g.fill();g.fillRect(x-k*.75,seat-k*1.62,k*.5,k*.12);
  if(call){const a=Math.min(1,refCall.t/.3),fs=Math.max(15,k*1.1);g.save();g.globalAlpha=a;g.font=fs+'px Bangers, sans-serif';const tw=g.measureText(refCall.s).width+k*1.2,bx=x-k*1.4-tw,by=seat-k*3.6;
    g.fillStyle='#fff';g.strokeStyle='#111';g.lineWidth=2.5;g.beginPath();g.roundRect(bx,by,tw,fs*1.35,fs*.4);g.fill();g.stroke();
    g.beginPath();g.moveTo(bx+tw-k*.5,by+fs*1.35);g.lineTo(x-k*1.2,seat-k*1.9);g.lineTo(bx+tw-k*1.3,by+fs*1.35);g.fill();g.stroke();
    g.fillStyle='#111';g.textAlign='center';g.textBaseline='middle';g.fillText(refCall.s,bx+tw/2,by+fs*.72);g.restore()}}

/* ---------- rules + AI ---------- */
let tt;function toast(s){const t=$('toast');t.textContent=T(s);t.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('on'),950)}
function shoot(o,tx,ty,sp,miss){const dx=tx-ball.x,dy=ty-ball.y,d=Math.hypot(dx,dy);let T=Math.max(.35,d/sp),z0=Math.max(ball.z,1.2),vz=0;
  for(let k=0;k<14;k++){vz=(.5*G*T*T-z0)/T;if(miss==='net')break;const f=ball.y/(ball.y-ty),tn=f*T,zn=z0+vz*tn-.5*G*tn*tn;if(zn>=NET+(sp<=14?1.1:1.6))break;T*=1.08}
  if(miss==='net')vz*=.55;shotNo++;if(callMine&&team(callMine)===team(o))callMine='';ball.z=z0;ball.vx=dx/T;ball.vy=dy/T;ball.vz=vz;ball.spin=sp>=25?1:sp<=14?-1:0;HN++;last=team(o);LASTO=o;bounces=0;try{fxHit(o)}catch(e){}crossed=false;act[o].shotR=ball.x>=act[o].x;act[o].sw=1}
function hitFx(sp,lob){if(sp>=32)SFX.smash();else if(sp<=13)SFX.dink();else SFX.hit();addFx('ring');if(sp>=32){addFx('burst');addFx('txt','SMASH!!');shake=7}else if(sp<=13)addFx('txt','dink~');else if(lob)addFx('txt','LOB!')}
function humanHit(o){const P=act[o],s=side(o);
  if(bounces===0&&Math.abs(P.y)<KIT)return point(other(team(o)),'KITCHEN FAULT!');
  const rel=(ball.x-P.x)/REACH,fwd=-s*P.vy,near=Math.abs(P.y)<10;let tx=clamp(P.vx*.22+rel*4+rand(-1,1),-13,13),ty,sp,lob=false;
  let m=o==='p'?shotSel:(mode==='online'&&RSH[o])?RSH[o]:human(o)?shotSel2:'auto';if(m==='auto')m=(ball.z>4.2&&!near)?'smash':near?'dink':fwd>12?'smash':'drive';
  if(m==='dink'){ty=-s*rand(3,6.5);sp=12;tx=clamp(tx,-9,9)}else if(m==='drive'){ty=-s*rand(11,19.5);sp=fwd>12?31:27}else if(m==='smash'){ty=-s*rand(13,21);sp=near?34:38}else{ty=-s*rand(17,21.5);sp=17;lob=true}
  if(o==='p'&&(m==='drive'||m==='smash'))sp+=padPow();
  shoot(o,tx,ty,sp);hitFx(sp,lob);if(o==='p'&&sp>=32&&earning()){misAdd('smash',1);WAL.stats.smash++;wkAdd('smash',1)}}
function aiHit(o){if(mode==='drill'&&o==='a'){const s=side(o),k=act.a.drill;const t={dink:[rand(-6,6),-s*rand(2.5,6),11],drive:[rand(-8,8),-s*rand(15,20),28],lob:[rand(-7,7),-s*rand(15,19),17]}[k];shoot(o,t[0],t[1],t[2]);hitFx(t[2],k==='lob');return}
  const P=act[o],s=side(o),st=P.st,opps=ACT.filter(x=>team(x)!==team(o)),oppNear=opps.some(x=>Math.abs(act[x].y)<10),r=Math.random();let tx,ty,sp,miss=null,lob=false;
  if(oppNear&&r<.3){tx=rand(-8,8);ty=-s*rand(17,21);sp=21;lob=true}else if(r<.38){tx=rand(-8,8);ty=-s*rand(2.5,6.5);sp=11}
  else{if(dbl)tx=Math.random()<.5?rand(-1.5,1.5):pickR([-1,1])*rand(6,9);else{const ox=act[opps[0]].x;tx=ox>0?rand(-9,-1.5):rand(1.5,9)}ty=-s*rand(11,20);sp=st.pw+rand(-3,3)}
  if(Math.random()<st.err){if(Math.random()<.5)miss='net';else{tx=Math.sign(tx||1)*rand(10.6,13);if(Math.random()<.5)ty=-s*rand(22.5,25)}}
  shoot(o,tx,ty,sp,miss);hitFx(sp,lob);P.err=rand(-1,1)*st.wob}
function aiMove(o,dt){const P=act[o],s=side(o),tm=team(o);let lo=-14,hi=14;
  if(dbl){const left=o==='a'?true:o==='a2'?false:act.p.x>0;lo=left?-14:-1;hi=left?1:14}
  if(callMine===o){lo=-14;hi=14}
  const held=callMine&&callMine!==o&&team(callMine)===tm;
  let gx,gy;
  if(last!==tm&&!held){if(bounces===0){const t=(ball.vz+Math.sqrt(ball.vz*ball.vz+2*G*Math.max(0,ball.z)))/G;gx=ball.x+ball.vx*t+P.err;gy=ball.y+ball.vy*t+s*3}
    else{gx=ball.x+ball.vx*.15+P.err*.5;gy=ball.y+s*1.2}
    if(dbl&&(gx<lo-.5||gx>hi+.5)){gx=(lo+hi)/2;gy=s*13}}
  else{gx=dbl?(lo+hi)/2*.8:ball.x*.4;gy=s*15}
  gx=clamp(gx,lo,hi);gy=s>0?clamp(gy,1,24):clamp(gy,-24,-1);
  const ax=gx-P.x,ay=gy-P.y,ad=Math.hypot(ax,ay),am=P.st.sp*dt;if(ad>.05){const f=ad>am?am/ad:1;P.x+=ax*f;P.y+=ay*f}}
function setupServe(){const even=sc[server]%2===0;
  if(!dbl){const px=even?4:-4,sx=server==='p'?px:-px;act[server].x=act[server].tx=sx;act[other(server)].x=act[other(server)].tx=-sx;
    srvId=server;rcvId=other(server);act[srvId].y=act[srvId].ty=side(srvId)*23.3;act[rcvId].y=act[rcvId].ty=side(rcvId)*21.6}
  else{for(const t of['p','a']){const q=tPos[t],k=t==='p'?1:-1;act[q.R].x=act[q.R].tx=k*5;act[q.L].x=act[q.L].tx=-k*5}
    const st=team(srvId),rt=other(st);rcvId=tPos[st].R===srvId?tPos[rt].R:tPos[rt].L;
    for(const o of ACT){const P=act[o];P.y=P.ty=o===srvId?side(o)*23.3:team(o)===team(srvId)?side(o)*21.6:o===rcvId?side(o)*21.6:side(o)*8.5}}
  ACT.forEach(o=>{const P=act[o];P.vx=P.vy=0;P.px=P.x;P.py=P.y;P.spd=0});
  const P=act[srvId];ball.x=P.x;ball.y=P.y-side(srvId)*.8;ball.z=2.5;ball.vx=ball.vy=ball.vz=0;trail=[];PEND=null;state='serve';srvPh=0;timer=.7;srvMiss=0;srvT=null;callMine='';srvBtn('');hud()}
function scoreCall(){const a=sc[team(srvId)],b=sc[other(team(srvId))];return a+' - '+b+(dbl?' - '+srvNum:'')}
function srvBtn(t){const b=$('srvB');b.hidden=!t;b.textContent=T(t);clearTimeout(srvBtn.at);if(t){setTimeout(()=>{try{b.focus({preventScroll:true})}catch(_){}},0);const k=b.textContent,w=+GCFG.autoSec||5;srvBtn.at=setTimeout(()=>{if(!b.hidden&&b.textContent===k&&['serve','pre','point'].includes(state)){note('⏱️ Auto',900);srvPress()}},w*1000)}}
const GSV={k:'',sent:0,n:0};
function srvPress(){const t=$('srvB').textContent;if($('srvB').hidden)return;srvBtn('');
  if(mode==='online'&&ONL&&ONL.role==='guest'){if(GSV.sent)return;GSV.sent=1;srvPh=0;const tg=srvT||{x:0,y:0},sv={x:+tg.x.toFixed(2),y:+tg.y.toFixed(2),n:++GSV.n+Date.now()%100000};fastSend({k:'H',o:ONL.me,h:{sv}});netRT().then(R=>R.set('rooms/'+ONL.code+'/inp/'+ONL.me+'/sv',sv)).catch(()=>{});srvT=null;return}
  if(t==='READY'){act[rcvId].say={s:'Ready!',t:1.3};srvPh=2;cd=3;timer=.5}else{serve()}}
function serve(){srvBtn('');const P=act[srvId],s=side(srvId);srvX=Math.sign(P.x||1);ball.x=P.x;ball.y=P.y-s*.8;ball.z=2.5;shotNo=0;
  act[srvId].hold=1;act[srvId].tx=act[srvId].x;act[srvId].ty=act[srvId].y;
  if(human(srvId)&&srvT){shoot(srvId,srvT.x+rand(-.5,.5),srvT.y+rand(-.5,.5),24);srvT=null;SFX.hit();addFx('ring');state='rally';return}
  SFX.hit();shoot(srvId,-Math.sign(P.x||1)*rand(2,8),-s*rand(10,19),24,(!human(srvId)&&Math.random()<act[srvId].st.err*.5)?'net':null);addFx('ring');state='rally'}
function point(w,msg){if(state!=='rally')return;try{if(w!=='p'&&last!=='p'&&!['2p','dbl2','online','drill'].includes(mode)){const c=CTRL();if(c!=='classic'&&MH.inR&&(msg==='WIN'||msg==='OUT!'))modeHint(c==='pro'?'🕹️ You picked PRO: move with the joystick, then SWIPE UP to hit. No swipe = no hit!':'🤖 You picked EASY: your player runs by itself. Just SWIPE UP to hit!');else if(c==='classic'&&msg==='WIN'&&MH.mv<4)modeHint('✋ You picked CLASSIC: drag your finger to move. Your player hits automatically.')}MH.inR=0;MH.mv=0}catch(e){}state='point';timer=1.6;const st=server;let call='';
  if(w===st){sc[w]++;if(dbl){const q=tPos[st];[q.R,q.L]=[q.L,q.R]}}
  else if(dbl&&srvNum===1){srvNum=2;srvId=PARTNER[srvId];call='SECOND SERVER'}
  else{server=other(st);srvNum=1;srvId=dbl?tPos[server].R:server;call='SIDE OUT!'}
  refCall={s:msg==='WIN'?(call?'SIDE OUT':'POINT!'):msg==='KITCHEN FAULT!'?'FAULT!':msg,t:1.5};cheer=w==='p'?1:.5;
  if(refCall.s==='SIDE OUT'&&call==='SECOND SERVER')refCall.s='2ND SERVER';refCall.s=T(refCall.s);
  if(w==='p'&&!call&&earning()){earn(5*CM());misAdd('pts',1);WAL.stats.pts++;if(shotNo===1&&human(srvId)&&team(srvId)==='p'){WAL.stats.aces++;toast('ACE!')}}
  try{whyFault(w,msg)}catch(e){}
  
  const tn=w==='p'?(dbl?'YOUR TEAM':mode==='2p'?'P1':'YOU'):(mode==='2p'?'P2':act.a.ch.n.split(' ').pop().toUpperCase());
  if(call)toast(msg==='WIN'?call:msg+' · '+call);else toast(msg==='WIN'?(w==='p'&&mode!=='2p'?'WINNER!!':'POINT '+tn+'!'):msg+' · POINT '+tn);
  SFX.whistle();if(ACT.some(o=>team(o)===w&&human(o)))SFX.cheer();else SFX.groan();
  {const hs=ACT.filter(o=>team(o)!==w&&human(o));if(hs.length&&Math.random()<.7)throwPad(hs[0])}
  if(!human('a')&&Math.random()<.28){const o=pickR(ACT.filter(x=>team(x)==='a'));act[o].say={s:pickR(CPUSAY),t:1.8}}hud()}
function throwPad(o){if(o==='p'&&NOLOOT.includes(WAL.pad)){act[o].say={s:'Noooo!',t:1.2};return}const P=act[o],p=proj(P.x,P.y),k=p.s,hand=P.ch.poses&&P.ch.poses.front[0].hx!=null,pd=hand?padFor(o):o==='p'?padNow():null;if(hand)P.noPad=clock+1.6;let im=null;if(pd){pd.el=pd.el||Object.assign(new Image(),{src:pd.img});im=pd.el}
  if(hand)fx.push({k:'pad',x:p.x+k,y:p.y-k*4,vx:(Math.random()<.5?-1:1)*k*rand(5,9),vy:-k*15,rot:0,t:0,life:1.4,sc:k,c:P.ch.acc,im});P.say={s:pickR(['Argh!!','Noooo!','Seriously?!','Yaar!!']),t:1.4}}
let nt;function note(m,ms){const n=$('note');n.textContent=m;n.hidden=false;clearTimeout(nt);nt=setTimeout(()=>n.hidden=true,ms||1800)}
function nmOf(o){return o==='p'?(WAL.name||'Player 1'):(o==='a'?'Player 2':o==='p2'?'Player 2':act[o].ch.n)}
function nm(o){if(mode==='bot'&&o!=='p'&&BOT)return '🤖 '+BOT.name;if(mode==='online'&&ONL){const N=ONL.names||{};return ONL.d?(o==='p'?(N.p||'')+' & '+(N.p2||''):(N.a||'')+' & '+(N.a2||'')):(N[o]||'Player')}if(o==='p'){if(dbl)return WAL.team||'Your team';return mode==='2p'?'P1 '+act.p.ch.n.split(' ').pop():(WAL.name||'You')}
  if(dbl)return act.a.ch.n.split(' ').pop()+' & '+act.a2.ch.n.split(' ').pop();return (mode==='2p'?'P2 ':'')+act.a.ch.n}
function hud(){{const p=mode==='2p'?null:padNow(),c=$('pdC');if(c){c.hidden=!p;if(p){$('pdI').src=p.img;const j=trialPad?{sec:1,full:1}:juice(p);$('pdJ').style.width=(j.sec/j.full*100)+'%'}}}
  try{$('sb').classList.toggle('fl',mode==='online'&&!!(ONL&&ONL.me)&&String(ME())[0]==='a')}catch(e){}$('scP').textContent=sc.p;$('scA').textContent=sc.a;$('nP').firstChild.textContent=nm('p');$('nA').lastChild.textContent=nm('a');
  $('toN').textContent=matchTo;if(!(mode==='online'&&ONL))$('lvl').textContent=label;else sigTick();$('sP').classList.toggle('on',server==='p');$('sA').classList.toggle('on',server==='a');
  portrait($('fP'),act.p.ch);portrait($('fA'),act.a.ch)}

/* ---------- match flow ---------- */
/* ---- rules panel for new players + "why" on faults ---- */
const rulesOn=()=>!WAL.rulesOff&&!(ONL&&ONL.role==='spec');
function rulesBuild(){let r=$('rulesP');if(r)return r;r=document.createElement('div');r.id='rulesP';
  r.innerHTML='<div class="rpH"><b>📘 Rules</b><button id="rpX" aria-label="Hide rules">✕ Hide</button></div><div class="rpL" id="rp_srv">🎾 Serve <b>diagonal</b>, underhand</div><div class="rpL" id="rp_bnc">⬇️⬇️ The ball must <b>bounce once</b> on each side first</div><div class="rpL" id="rp_kit">🚫 <b>No volley</b> in the kitchen (zone by the net)</div><div class="rpL" id="rp_scr">🏆 Only the <b>serving side</b> scores · first to '+(matchTo||11)+', win by 2</div>'+(SWP()?'<div class="rpH" style="margin-top:6px"><b>👆 Swipe to hit</b></div><div class="rpL" id="rp_sw1">🐢 Slow short = <b>Dink</b> · slow long = <b>Lob</b></div><div class="rpL" id="rp_sw2">⚡ Medium = <b>Drive</b> · fast = <b>Smash</b></div><div class="rpL" id="rp_sw3">↗️ Angle your swipe to aim · longer = deeper</div><div class="rpL" id="rp_sw4">🟢 Swipe when you see <b>SWIPE!</b> · no swipe = no hit</div>'+(PRO()?'<div class="rpL" id="rp_sw5">🕹️ Push a little = walk · more = jog · all the way = run</div>':''):'')+'';
  r.dataset.sw=SWP()?(PRO()?'p':'e'):'';document.body.appendChild(r);r.querySelector('.rpH').onclick=e=>{e.stopPropagation();WAL.rulesOff=true;saveW();r.remove();toast('RULES HIDDEN · TURN BACK ON IN SETTINGS')};return r}
function rulesFlash(k){const e=$('rp_'+k);if(!e)return;e.classList.add('on');clearTimeout(e._t);e._t=setTimeout(()=>e.classList.remove('on'),1400)}
function rulesTick(){const m=inMatchNow()&&rulesOn()&&state!=='menu';let r=$('rulesP');if(r&&r.dataset.sw!==(SWP()?(PRO()?'p':'e'):'')){r.remove();r=null}if(!m){if(r)r.remove();return}r=rulesBuild();
  const sc_=r.querySelector('#rp_scr');if(sc_&&!sc_._to){sc_._to=1;sc_.innerHTML='🏆 Only the <b>serving side</b> scores · first to '+(matchTo||11)+', win by 2'}
  if(state==='serve'&&human(srvId)&&team(srvId)==='p')rulesFlash('srv');const P=act.p;if(P&&state==='rally'&&bounces===0&&Math.abs(P.y)<KIT&&last!=='p')rulesFlash('kit')}
setInterval(()=>{try{rulesTick()}catch(e){}},250);
/* live tutorial coach: explains what to do right now */
const TC={k:'',t:0};function tcSay(k,html){let c=$('tcoach');if(!c){c=document.createElement('div');c.id='tcoach';document.body.appendChild(c)}if(TC.k===k)return;TC.k=k;TC.t=Date.now();c.innerHTML=html;c.hidden=false;c.classList.remove('pop');void c.offsetWidth;c.classList.add('pop')}
function tutCoach(){const c=$('tcoach');if(mode!=='tut'||!$('home').hidden||state==='over'||state==='pre'){if(c)c.hidden=true;TC.k='';return}
  const P=act.p,sw=SWP(),pro=PRO(),mine=last!=='p';
  if(state==='serve'){if(srvId==='p')return tcSay('srv',sw?'🎾 <b>Your serve!</b> Drag the target into the <b>glowing box</b> (diagonal), then tap <b>SERVE</b>.':'🎾 <b>Your serve!</b> Drag inside the <b>glowing box</b> diagonal from you, then tap <b>SERVE</b>.');return tcSay('rcv','👀 <b>They serve.</b> Get ready. The serve must <b>bounce</b> before you hit it.')}
  if(state==='point')return tcSay('pt','✅ Point over. Watch the <b>WHY</b> message to learn what happened.');
  if(state!=='rally')return;
  if(!mine)return tcSay('wait'+(pro?'p':''),pro?'🕹️ Good! Now use the <b>joystick</b> to get back to the middle. Push a little = walk, more = run.':'👍 Nice shot! Get ready for their return.');
  const mustB=shotNo<=2&&bounces===0,R=REACH+padReach(),hx=ball.x-P.x,hy=ball.y-P.y,inR=hx*hx+hy*hy<R*R*1.4&&ball.z<5.5;
  if(mustB)return tcSay('bnc','⬇️ <b>Wait for the bounce!</b> The serve and the return must bounce once (two-bounce rule).');
  if(bounces===0&&Math.abs(P.y)<KIT)return tcSay('kit','🚫 You are in the <b>kitchen</b>. Let it bounce first, or step back before you volley.');
  if(!inR)return tcSay('go'+(pro?'p':''),pro?'🕹️ <b>Move to the ball</b> with the joystick. Follow the yellow ring where it lands.':sw?'🏃 Your player runs to the ball. Get your thumb ready…':'🏃 <b>Drag your finger</b> to move to the ball (yellow ring = where it lands).');
  const near=Math.abs(P.y)<10;
  if(sw){if(ball.z>3.5&&!near)return tcSay('sm','💥 <b>High ball! SWIPE FAST</b> upward for a <b>Smash</b>!');if(near)return tcSay('dk','🐢 <b>SWIPE SLOW and short</b> for a soft <b>Dink</b> into their kitchen.');return tcSay('dr','⚡ <b>SWIPE NOW!</b> Medium speed = <b>Drive</b>. Angle your swipe to aim left or right.')}
  return tcSay('hit','🎯 The ball is in reach. Your player hits <b>automatically</b>. Pick Dink / Drive / Smash / Lob below.')}
setInterval(()=>{try{tutCoach()}catch(e){}},150);
const WHY={'OUT!':'the ball landed outside the lines','NET!':'the ball did not get over the net','KITCHEN FAULT!':'hit the ball in the air while standing in the kitchen (zone by the net)','SERVE IN KITCHEN':'the serve landed in the kitchen. Serves must go past it','WRONG BOX! SERVE CROSS-COURT':'the serve must go diagonal, into the box across from you','WIN':'the ball bounced twice before it was hit back'};
function whyFault(w,msg){if(!rulesOn()&&mode!=='tut')return;const why=WHY[msg];if(!why)return;const lost=other(w),meT=(mode==='online'&&ONL)?team(ONL.me):'p';if(mode==='2p')return note('Fault: '+why,2600);
  rulesFlash(msg==='KITCHEN FAULT!'?'kit':msg==='WIN'?'bnc':msg.includes('SERVE')?'srv':'scr');setTimeout(()=>{note((lost===meT?'❌ Fault: ':'👍 Their fault: ')+why,2800);const n=$('note');n.classList.add('why');clearTimeout(whyFault.t);whyFault.t=setTimeout(()=>n.classList.remove('why'),2900)},700)}
function wakeOn(){try{if(!('wakeLock' in navigator)||wakeOn.l||document.hidden)return;navigator.wakeLock.request('screen').then(l=>{wakeOn.l=l;l.addEventListener('release',()=>{wakeOn.l=null})}).catch(()=>{})}catch(e){}}
function wakeOff(){try{wakeOn.l&&wakeOn.l.release()}catch(e){}wakeOn.l=null}
document.addEventListener('visibilitychange',()=>{if(document.hidden)return;if(inMatchNow())wakeOn();if(ONL){NBUF=[];if(ONL.role==='host'){netSend.l=0;netRT().then(R=>netSend(R,ONL.code)).catch(()=>{})}}});
function startMatch(c){wakeOn();if(!startMatch.rj)V3D=0;if(mwBlock()&&c.mode!=='tut'&&!(ONL&&ONL.role==='spec')&&!startMatch.rj){const m=MW();sheet('🛠 Updating the game',()=>{$('shB').innerHTML='<p>We are updating the game until <b>'+mwT(m.to)+'</b>. New matches open right after. Thanks for waiting! 💛</p><div class="row"><button class="btn gold" id="mwOk2">OK</button></div>';$('mwOk2').onclick=()=>{$('sheet').hidden=true}});return}
  if(GCFG.offPlay&&!IS_ADMIN&&c.mode!=='tut'){sheet('Matches paused',()=>{$('shB').innerHTML='<p>New matches are paused for a few minutes while we fix something. Please try again soon!</p>'});return}mode=c.mode;dbl=!!c.dbl;ACT=dbl?['p','p2','a','a2']:['p','a'];matchTo=c.to||11;if(GCFG.pts&&!c.to&&mode!=='story')matchTo=+GCFG.pts;label=c.label||'';
  act.p.ch=c.p;act.a.ch=c.a;act.a.st=c.st;if(dbl){act.p2.ch=c.p2;act.p2.st=MATE;act.a2.ch=c.a2;act.a2.st=c.st}
  ACT.forEach(o=>{const P=act[o];P.sw=0;P.say=null;P.err=0;P.dist=0});
  sc={p:0,a:0};earned=0;server='p';srvNum=dbl?2:1;tPos={p:{R:'p',L:'p2'},a:{R:'a',L:'a2'}};srvId='p';fx=[];shake=0;cheer=0;refCall=null;['home','sheet','ov','load'].forEach(i=>$(i).hidden=true);
  TO={p:3,a:3};shotNo=0;callMine='';
  $('shots2').hidden=!(mode==='2p'||mode==='dbl2');$('shots2').classList.toggle('flip',mode==='2p');
  if(mode==='dbl2')$('shots').after($('shots2'));else $('wrap').before($('shots2'));
  $('callbar').hidden=!dbl;buildChat();
  setCourt();setupServe();preMatch()}
const ptsPick=()=>WAL.pts===7?7:11;
const PTSM=['story','quick','2p','dbl2','bot'];
function ptsRow(){if(!PTSM.includes(mode))return '';return '<div class="ptsrow"><span>Points to win</span><div class="seg" id="rPts">'+[7,11].map(v=>'<button data-pt="'+v+'" class="'+(matchTo===v?'on':'')+'">'+v+(v===7?' · fast':' · normal')+'</button>').join('')+'</div>'+(matchTo<11&&earning()?'<small>7-point games give 70% of match coins &amp; XP</small>':'')+'</div>'}
function preMatch(){state='pre';preT=Math.max(3,+GCFG.autoSec||5);readyMap={};votes={};srvBtn('');const hs=ACT.filter(human);
  applyLang();$('rules').innerHTML=[T('r1'),T('r2'),T('r3'),T('r4').replace('{n}',matchTo),dbl?T('r5a'):T('r5b')].map(t=>'<div class="li" style="padding:8px 10px"><div class="t">'+t+'</div></div>').join('');
  const myCourts=[['classic','SWS Home Court']].concat(COURTS.filter(c=>WAL.courts.includes(c.k)).map(c=>[c.k,c.n]));
  $('rBtns').innerHTML=hs.map(o=>(hs.length>1&&myCourts.length>1?'<label style="display:flex;flex-direction:column;gap:4px;font:800 12px Nunito;color:var(--soft);text-align:left">'+H$(nmOf(o))+' votes for court<select data-v="'+o+'" style="font:800 15px Nunito;padding:8px;border-radius:10px;border:2px solid var(--gold);background:#0d0620;color:var(--ink)">'+myCourts.map(([k,n])=>'<option value="'+k+'"'+(k===WAL.court?' selected':'')+'>'+H$(n)+'</option>').join('')+'</select></label>':'')+'<button class="btn gold" data-r="'+o+'">'+H$(nmOf(o))+': '+T('Ready')+'</button>').join('')+(REC.hold&&mode==='tour'?'<div class="recsw">🔴 Recording the whole tournament</div>':recOK()&&mode!=='tut'?'<label class="recsw"><input type="checkbox" id="recChk"'+(WAL.recOn?' checked':'')+'> 🔴 Record full match <small>(saved on your phone)</small></label>':'');
  $('rBtns').insertAdjacentHTML('afterbegin',ptsRow());if($('rPts'))$('rPts').querySelectorAll('[data-pt]').forEach(b=>b.onclick=()=>{if(Object.keys(readyMap).length)return;preT=Math.max(preT,4);matchTo=+b.dataset.pt;WAL.pts=matchTo;saveW();try{SFX.tap()}catch(e){}hud();const rr=$('rules').children[3];if(rr)rr.querySelector('.t').textContent=T('r4').replace('{n}',matchTo);$('rPts').querySelectorAll('button').forEach(y=>y.classList.toggle('on',y===b));const sm=$('rBtns').querySelector('.ptsrow small');if(sm)sm.hidden=matchTo>=11;else if(matchTo<11&&earning())$('rBtns').querySelector('.ptsrow').insertAdjacentHTML('beforeend','<small>7-point games give 70% of match coins &amp; XP</small>')});
  $('rBtns').querySelectorAll('[data-r]').forEach(b=>b.onclick=()=>{readyMap[b.dataset.r]=true;b.disabled=true;b.textContent='Ready!';if(hs.every(o=>readyMap[o]))goMatch()});
  $('ready').hidden=false}
let votes={};
function goMatch(){const vs=[...$('rBtns').querySelectorAll('select')].map(x=>x.value);if(vs.length>1){const cnt={};vs.forEach(v=>cnt[v]=(cnt[v]||0)+1);const mx=Math.max(...Object.values(cnt)),top=Object.keys(cnt).filter(k=>cnt[k]===mx),pick=pickR(top);
    trialCourt=pick;setCourt();const nmC=pick==='classic'?'SWS Home Court':COURTS.find(c=>c.k===pick).n;note('Court vote: '+nmC+(top.length>1?' (tie, picked at random)':''),2500)}
  $('ready').hidden=true;if(recOK()&&mode!=='tut'){if(REC.hold&&mode==='tour'&&REC.mr){REC.hold=false;try{REC.mr.resume()}catch(e){}}else{if(REC.hold){REC.hold=false;recStop().then(()=>{const c=recClip();if(c&&c.size)vidKeep(c,'sws-tournament-'+Date.now(),true,'Tournament (left early)')})}const rc=$('recChk');WAL.recOn=!!(rc&&rc.checked);saveW();setTimeout(()=>recStart(WAL.recOn),REC.mr?400:0)}}coinToss(()=>{state='serve';srvPh=0;timer=.5;toast("LET'S PLAY!");SFX.go()})}
/* ---------- coin toss: decides who serves first ---------- */
function tossSet(w){if(mode==='online'&&ONL&&ONL.role!=='host')return;server=w;srvNum=dbl?2:1;srvId=dbl?tPos[w].R:w;try{setupServe()}catch(e){}try{hud()}catch(e){}}
function coinToss(done){const on=mode==='online'&&ONL;if(['tut','drill'].includes(mode)||GCFG.noToss||(on&&(ONL.role==='spec'||sc.p+sc.a>0))||sc.p+sc.a>0)return done();
  state='pause';let el=$('toss');if(el)el.remove();el=document.createElement('div');el.id='toss';
  const nmT=t=>on?(team(ONL.me)===t?'You':(ONL.d?'They':(ONL.names[t]||'Opponent'))):(t==='p'?(mode==='2p'?'Player 1':'You'):(mode==='2p'?'Player 2':(act.a.ch.n||'Opponent')));
  const pickable=!on&&mode!=='2p';
  el.innerHTML='<div class="tsBox"><b class="tsT">🪙 COIN TOSS</b><small class="tsS">'+(pickable?'Pick heads or tails. Winner serves first!':'Winner serves first!')+'</small><div class="tsW"><div class="coin" id="tsC"><div class="cf ch"><i>👑</i><span>HEADS</span></div><div class="cf ct"><i>🏓</i><span>TAILS</span></div></div></div>'+(pickable?'<div class="tsBtns"><button data-ts="h">HEADS</button><button data-ts="t">TAILS</button></div>':'')+'<p class="tsR" id="tsR"></p></div>';document.body.appendChild(el);
  let gone=false;const fin=()=>{if(gone)return;gone=true;el.classList.add('out');setTimeout(()=>el.remove(),300);done()};
  const flip=pick=>{el.querySelectorAll('[data-ts]').forEach(b=>{b.disabled=true;b.classList.toggle('on',b.dataset.ts===pick)});let res,w;
    if(on){let h=0;for(const c of String(ONL.code||''))h=(h*31+c.charCodeAt(0))>>>0;res=h%2?'h':'t';w=(h>>1)%2?'p':'a'}else{res=Math.random()<.5?'h':'t';w=pickable?(pick===res?'p':'a'):(Math.random()<.5?'p':'a')}
    try{SFX.coin()}catch(e){}const c=$('tsC');c.style.transform='rotateY('+(360*6+(res==='t'?180:0))+'deg)';c.parentNode.classList.add('up');
    setTimeout(()=>{const r=$('tsR');if(!r)return;r.innerHTML=(res==='h'?'👑 HEADS':'🏓 TAILS')+'<br><b>'+H$(nmT(w))+' '+(nmT(w)==='You'?'serve':'serves')+' first!</b>';r.classList.add('on');tossSet(w);try{(team(ME())===w||(!on&&w==='p')?SFX.go:SFX.dink)()}catch(e){}setTimeout(fin,1500)},1900)};
  if(pickable){el.querySelectorAll('[data-ts]').forEach(b=>b.onclick=e=>{e.stopPropagation();flip(b.dataset.ts)});setTimeout(()=>{if(!el.querySelector('[data-ts][disabled]')&&!gone)flip(Math.random()<.5?'h':'t')},8000)}else setTimeout(()=>flip(''),500)}
function buildChat(){const E=EMO.filter(c=>(WAL.emo||[]).includes(c.k)).flatMap(c=>c.list);$('chatpal').innerHTML='<button class="frmsg" data-fm="1">✉️ Message a friend</button>'+(E.length?'<div class="emorow">'+E.map(k=>'<button data-emo="'+k+'"><img src="img/emo_'+k+'.webp" alt=""></button>').join('')+'</div>':'')+SAY.concat(...CHATPK.filter(c=>WAL.chat.includes(c.k)).map(c=>c.lines)).map(x=>'<button>'+H$(x)+'</button>').join('')}
function others(ex){return ALLC.filter(c=>!ex.includes(c)&&hasHand(c))}
function storyMatch(){career=PREM.filter(c=>!c.soon&&c!==me()).slice(0,4).concat([BOSS]);
  startMatch({mode:'story',p:me(),a:career[lvl],st:ST[lvl],to:ptsPick(),label:'Story '+(lvl+1)+'/5'})}
function endCheck(){const a=sc.p,b=sc.a;if(!((a>=matchTo||b>=matchTo)&&Math.abs(a-b)>=2))return false;if(mode==='online'){if(ONL&&ONL.role==='host')netEnd(a>b?'p':'a');return true}
  state='over';const won=a>b;
  cstat('matches');let capMsg='';if(earning()){const RR=RW(),SH=matchTo<11?.7:1;let wc=0;const DW=dwDay(),cap=+GCFG.capCpu||15;
    if(won){if(DW.cpu<cap){DW.cpu++;wc=Math.round(RR.cW*(['quick'].includes(mode)?DIFFM():1)*CM()*SH)}else capMsg=' You reached today\'s '+cap+' coin wins. Keep playing for fun, more coins tomorrow!'}else wc=Math.round((+RR.cL||0)*CM()*SH);if(!FRZ()){earn(wc,won?(+RR.gW||0):0);cstat('coinsIn',wc)}WAL.xp+=Math.round((won?RR.xW:RR.xL)*SH);WAL.sp=WAL.sp||{xp:0,f:[],p:[],paid:false};WAL.sp.xp+=Math.round((20+3*a+(won?20:0))*SH);const S=WAL.stats,cn=act.p.ch.n;S.by[cn]=(S.by[cn]||0)+1;
    setTimeout(refCheck,0);try{window.CLOUD.addStars(won)}catch(e){}qAdd('play');if(won){misAdd('win',1);wkAdd('win',1);if(mode==='tour')wkAdd('tour',1);S.w++;S.streak++;S.best=Math.max(S.best,S.streak);{const hit=(RW().st||[]).find(x=>x[0]===S.streak);if(hit&&!FRZ()&&(hit[1]||hit[2])){earn(+hit[1]||0,+hit[2]||0);setTimeout(()=>note('🔥 '+S.streak+' win streak! +'+[hit[1]?hit[1]+' coins':'',hit[2]?hit[2]+' gems':''].filter(Boolean).join(' + '),3000),1500)}}}else{S.l++;S.streak=0}saveW()}
  let stkMsg=capMsg;QST=0;
  if(['story','quick','tour','bot'].includes(mode)&&!FRZ()){const T_=TRC(),b4=WAL.tr||0;trAdd(won?+T_.cpuW:-T_.cpuL);const dd=(WAL.tr||0)-b4;if(mode==='bot'&&won&&BOT&&BOT.boss&&!capMsg){earn(25);stkMsg+=' Boss bonus +25 coins!'}stkMsg+=trTxt(dd);if(mode==='story'||mode==='tour')setTimeout(()=>note('🏆 '+(dd>0?'+':'')+dd+' trophies',2200),900)}
  celeb=(won&&mode!=='2p')||mode==='2p'?(won?'p':'a'):null;if(!won&&mode!=='2p')celeb=null;
  const fin=' Final '+a+' to '+b+'.',cm=earning()?' +'+earned+' coins.':'';
  if(mode==='tour')return tourResult(won,fin),true;
  if(mode==='trial'){const t=trialItem;showEnd('PRACTICE OVER',fin.trim()+' Free try, no coins or XP. Like it?',[['See item',()=>{showHome();preview(t[0],t[1])},'gold']]);return true}
  if(mode==='story'){if(won){earn(100+lvl*25);const cm2=' +'+earned+' coins.';
      if(lvl===4)showEnd('CHAMPION!!','You defeated Captain Yuki!'+fin+cm2,[['Play again',()=>{lvl=0;storyMatch()},'gold']]);
      else showEnd('YOU WIN!','You beat '+act.a.ch.n+'.'+fin+cm2+' Next rival: '+career[lvl+1].n+'.',[['Next match',()=>{lvl++;storyMatch()},'gold']])}
    else showEnd(act.a.ch.n.toUpperCase()+' WINS',fin.trim()+cm+' Tip: stay behind the kitchen until the ball bounces.',[['Rematch',storyMatch,'gold']])}
  else{const cm2=earning()?' +'+earned+' coins.':'';const again=lastQuick;
    const tt2=mode==='2p'?(won?'PLAYER 1 WINS!':'PLAYER 2 WINS!'):won?(dbl?'YOUR TEAM WINS!':'YOU WIN!'):(dbl?'THEY WIN':(mode==='bot'&&BOT?'🤖 '+BOT.name:act.a.ch.n).toUpperCase()+' WINS');
    showEnd(tt2,fin.trim()+cm2+stkMsg,[['Rematch',()=>again&&again(),'gold']])}
  return true}
let celeb=null;
function showEnd(t,p,btns){try{fxWin(t)}catch(e){}const hold=REC.on&&REC.full&&mode==='tour'&&t==='YOU ADVANCE!';if(hold){try{REC.mr.pause()}catch(e){}REC.hold=true;setTimeout(()=>note('🔴 Recording continues next round',2500),900)}const hadRec=REC.on&&!hold;$('ovT').textContent=t;$('ovP').textContent=p;
  if(celeb){const c=act[celeb].ch,src=c.poses?c.poses.front[0].img.src:c.ifr.src;$('ovP').insertAdjacentHTML('afterbegin','<span style="display:block;margin:0 auto 8px"><img src="'+src+'" alt="" style="height:min(30vh,220px);filter:drop-shadow(0 6px 10px #000a);animation:pop .6s"><br><b style="font:20px Bangers,sans-serif;letter-spacing:1px;color:var(--gold)">PLAYER OF THE MATCH: '+H$(celeb==='p'&&!dbl?(WAL.name||c.n):c.n)+'</b></span>');
    for(let i=0;i<40;i++)fx.push({k:'conf',x:Math.random()*W,y:-Math.random()*H*.5,vx:rand(-30,30),vy:rand(60,160),c:pickR(['#ffcf3f','#ff4f9a','#38bdf8','#22c55e','#fff']),t:0,life:3,sc:S,rot:Math.random()*6});SFX.bigCheer();celeb=null}const r=$('ovR');r.innerHTML='';
  btns.concat([['Home',showHome,'dark']]).forEach(([l,fn,cls])=>{const b=document.createElement('button');b.className='btn '+(cls||'');b.textContent=l;b.onclick=()=>{$('ov').hidden=true;fn()};r.appendChild(b)});
  $('ov').hidden=false;r.firstChild.focus();
  if(state==='over'&&!['PAUSED','TIMEOUT','NOT ENOUGH COINS'].includes(t)&&/WIN!|CHAMPION|ADVANCE/.test(t)&&!/WINS/.test(t)){const L=Math.max(0,+(GCFG.endLock??10));if(L){const bs=[];document.querySelectorAll('.endlock').forEach(e=>e.remove());const cd=document.createElement('div');cd.className='endlock';r.parentNode.insertBefore(cd,r);let n=L;const tk=()=>{cd.textContent='🎉 Celebration… '+n;if(n--<=0){cd.remove();bs.forEach(b=>{b.disabled=false;b.style.opacity=''})}else showEnd.lt=setTimeout(tk,1000)};clearTimeout(showEnd.lt);tk()}}
  if(hadRec)recStop().then(()=>{const clip=recClip();if(!clip||!clip.size)return;const full=REC.full,mk=(l,fn,cls)=>{const b=document.createElement('button');b.className='btn '+(cls||'');b.textContent=l;b.onclick=fn;r.insertBefore(b,r.firstChild);return b};
    const tv=mode==='tour'&&full;const nm=(tv?'sws-tournament-':full?'sws-match-':'sws-highlight-')+new Date().toISOString().slice(0,16).replace(/[:T]/g,'-');vidKeep(clip,nm,full,(tv?t+' · ':'')+sc.p+'–'+sc.a).then(ok=>ok&&note('🎬 Saved to My Videos',2200));const del=mk('🗑 Delete video',()=>{REC.segs=[];[sh,del].forEach(x=>x&&x.remove());toast('DELETED')},'dark');const sh=mk(tv?'🎬 Watch / save tournament video':full?'🎬 Watch / save match video':'🎬 Watch / share highlight',()=>recView(clip,nm,full),'gold')})}
$('srvB').onclick=srvPress;$('swapB').onclick=()=>{WAL.lefty=!WAL.lefty;saveW();document.body.classList.toggle('lefty',!!WAL.lefty);setTimeout(size,30);toast(WAL.lefty?'CONTROLS ON RIGHT':'CONTROLS ON LEFT')};$('sidK').onclick=()=>{WAL.side=1;saveW();sidHide()};$('tallB').onclick=async()=>{WAL.orient='tall';saveW();if(!await tryLock('portrait'))note('Turn your phone tall 📱 for a bigger court')};$('sideB').onclick=async()=>{WAL.orient='side';saveW();if(!await tryLock('landscape'))note('Turn your phone sideways 🔄')};$('mBack').onclick=()=>$('pause').onclick();
$('pause').onclick=()=>{if(!['serve','rally','point'].includes(state))return;prevState=state;state='pause';prevSrv=!$('srvB').hidden;$('srvB').hidden=true;toCard()};
function resumeM(){clearInterval(toInt);$('ov').hidden=true;state=prevState;if(prevSrv)$('srvB').hidden=false}
function toCard(){const sides=mode==='2p'?['p','a']:['p'];
  const btns=sides.map(sd=>{const lb=sides.length>1?(sd==='p'?'P1 ':'P2 '):'';return TO[sd]>0?[lb+'Timeout ('+TO[sd]+' left)',()=>startTO(sd),'gold']:[lb+'Buy timeout · 100 coins',()=>buyTO(sd),'gold']});
  const msg=()=>'Score '+sc.p+' to '+sc.a+'. Match resumes in 0:'+String(Math.max(0,Math.ceil((end-Date.now())/1000))).padStart(2,'0')+'. Need longer? Take a timeout (3 per side, up to 3 minutes each; extra ones cost 100 coins). Home ends the match.';
  const end=Date.now()+60000;showEnd('PAUSED',msg(),btns.concat([['Keep playing',resumeM,'dark']]).concat(ONL&&ONL.role!=='spec'?[['🚪 Leave match (1 min to come back)',()=>showHome(),'dark']]:[]));
  clearInterval(toInt);toInt=setInterval(()=>{if(end-Date.now()<=0)return resumeM();if($('ovT').textContent==='PAUSED')$('ovP').textContent=msg()},500)}
function startTO(sd){TO[sd]--;const end=Date.now()+180000;state='pause';
  showEnd('TIMEOUT',(sd==='p'?'':'P2 ')+'Timeout. Match resumes in 3:00.',[['Resume now',resumeM,'gold']]);
  clearInterval(toInt);toInt=setInterval(()=>{const r=end-Date.now();if(r<=0)return resumeM();$('ovP').textContent='Match resumes in '+Math.floor(r/60000)+':'+String(Math.floor(r/1000)%60).padStart(2,'0')+'. Timeouts left: '+TO[sd]+'.'},500)}
function buyTO(sd){if(WAL.coins<100)return clearInterval(toInt),showEnd('NOT ENOUGH COINS','An extra timeout costs 100 coins. You have '+WAL.coins+'.',[['Keep playing',resumeM,'gold']]);
  WAL.coins-=100;saveW();SFX.coin();TO[sd]++;startTO(sd)}

/* ---------- quick match ---------- */
let lastQuick=null;
function quick(kind){const pool=shuffle(others([me()]));
  const cfg={p:me(),a:pool[0],st:ST[[0,2,4][WAL.diff??1]],to:ptsPick()};
  if(kind==='single')Object.assign(cfg,{mode:'quick',label:'Quick match'});
  if(kind==='2p')Object.assign(cfg,{mode:'2p',label:'2 players'});
  if(kind==='dbl'||kind==='dbl2')Object.assign(cfg,{mode:kind==='dbl'?'quick':'dbl2',dbl:true,p2:pool[1],a:pool[2],a2:pool[3],label:kind==='dbl'?'Doubles':'2 friends vs CPU'});
  QST=0;
  lastQuick=()=>quick(kind);startMatch(cfg)}
const STAKES=[50,100,250,500];let QST=0;
const curStake=()=>{let v=STAKES.includes(WAL.stake)?WAL.stake:100;if(!IS_ADMIN)while(v>STAKES[0]&&WAL.coins<v)v=STAKES[STAKES.indexOf(v)-1];return WAL.coins>=v||IS_ADMIN?v:0};
const PROT={common:.30,rare:.35,epic:.45,legendary:.50};
const protOf=()=>{const p=PADS.find(q=>q.k===WAL.pad);return p?(PROT[p.r]||.30):.30};
/* daily coin limits (stop farming) · admin can change GCFG.capCpu / capOnl / capSame / onlLv */
function dwDay(){const d=localDay();if(!WAL.dw||WAL.dw.d!==d)WAL.dw={d,cpu:0,onl:0,op:{}};return WAL.dw}
const DIFFM=()=>[.7,1,1.5][WAL.diff??1];
function lowBonus(){if(IS_ADMIN||WAL.coins>=100||WAL.lowB===localDay())return;WAL.lowB=localDay();earn(200);earned=0;homeHud();setTimeout(()=>{SFX.coin();note('🎁 Low on coins? Here are 200 free coins. Come back tomorrow for more!',3500)},300)}

/* ---------- tournament ---------- */
let TOUR=null;const RN=['Quarterfinal','Semifinal','Final'];
function startTour(di,fmt){const d=DIVS[di];if(GCFG.offTour&&!IS_ADMIN)return shMsg('Tournaments are paused for a moment. Please try again later.');if(lvlOf(WAL.xp)<d.lv)return shMsg('Reach level '+d.lv+' to unlock '+d.n+'.');
  saveW();cstat('tours');const mine=[me()];let pool=shuffle(others(mine));if(di===3){pool=pool.filter(c=>c!==BOSS);pool.unshift(BOSS)}
  const ents=[{n:fmt==='doubles'?(WAL.team||'Your team'):(WAL.name||'You'),chs:fmt==='doubles'?[me(),pool.pop()]:[me()],you:true}];
  for(let i=0;i<7;i++){if(fmt==='doubles'){const a=pool.shift()||pickR(ALLC),b=pool.shift()||pickR(ALLC);ents.push({n:a.n.split(' ').pop()+' & '+b.n.split(' ').pop(),chs:[a,b]})}
    else{const a=pool.shift()||pickR(ALLC);ents.push({n:a.n,chs:[a]})}}
  const order=[0].concat(shuffle([1,2,3,4,5,6,7]));
  TOUR={di,fmt,ents,rounds:[order],round:0,out:false,to:WAL.tPts===11?11:7};showBracket()}
function simRound(){const L=TOUR.rounds[TOUR.round],nx=[];for(let i=0;i<L.length;i+=2){if(L[i]===0)nx.push(TOUR.youWon?0:L[i+1]);else nx.push(Math.random()<.5?L[i]:L[i+1])}TOUR.rounds.push(nx);TOUR.round++}
function tourMatch(){const L=TOUR.rounds[TOUR.round],opp=TOUR.ents[L[1]],d=DIVS[TOUR.di],st=ST[d.st[TOUR.round]],you=TOUR.ents[0];
  const cfg={mode:'tour',p:me(),a:opp.chs[0],st,to:TOUR.to||7,label:d.n.split(' ')[0]+' · '+RN[TOUR.round]};
  if(TOUR.fmt==='doubles')Object.assign(cfg,{dbl:true,p2:you.chs[1],a2:opp.chs[1]});startMatch(cfg)}
function tourResult(won,fin){const d=DIVS[TOUR.di];TOUR.youWon=won;
  if(won&&TOUR.round===2){earn(d.win[0],d.win[1]);WAL.trophies.unshift({d:d.n,f:TOUR.fmt,date:new Date().toLocaleDateString()});saveW();simRound();
    showEnd('CHAMPION!!','You won the '+d.n+' '+TOUR.fmt+' tournament!'+fin+' +'+przTxt(d.win)+' and a trophy.',[['See bracket',()=>{showHome();showBracket()},'gold']]);return}
  if(won){simRound();showEnd('YOU ADVANCE!','On to the '+RN[TOUR.round]+'.'+fin,[['Next round',()=>{showHome();showBracket()},'gold']]);return}
  TOUR.out=true;if(TOUR.round===2){TOUR.rounds.push([TOUR.rounds[2][1]]);earn(d.ru[0],d.ru[1]);showEnd('RUNNER-UP','So close in the final!'+fin+' +'+przTxt(d.ru)+'.',[['Bracket',()=>{showHome();showBracket()},'gold']])}
  else{const sc2=TOUR.round===1?d.semi:0;if(sc2)earn(sc2);showEnd('KNOCKED OUT','Out in the '+RN[TOUR.round]+'.'+fin+(sc2?' +'+sc2+' coins for reaching the semifinal.':'')+' Try again!',[['Bracket',()=>{showHome();showBracket()},'gold']])}}

/* ---------- home + sheets ---------- */
function showHome(){clearInterval(toInt);wakeOff();if(ONL){if(ONL.role!=='spec'&&state!=='over'&&ONL.code){WAL.rejoin={code:ONL.code,t:Date.now()};saveW()}netStop()}setTimeout(()=>{try{lowBonus()}catch(e){}},1500);setTimeout(()=>{try{if($('sheet').hidden)tourStart()}catch(e){}},2600);if(REC.on&&!REC.hold){const fl=REC.full,tv=mode==='tour';recStop().then(()=>{const c=recClip();REC.segs=[];if(c&&c.size>2e4)vidKeep(c,(tv?'sws-tournament-':fl?'sws-match-':'sws-highlight-')+Date.now(),fl,'left early · '+sc.p+'–'+sc.a).then(ok=>ok&&toast('SAVED TO MY VIDEOS'))})}state='menu';trialPad='';trialCourt='';srvBtn('');['sheet','ov','load','lootS'].forEach(i=>$(i).hidden=true);$('home').hidden=false;homeHud()}
function homeHud(){misDay();try{let ch=0;COURTS.forEach(c=>{if(c.og&&!WAL.courts.includes(c.k)&&(c.og==='classic'||WAL.courts.includes(c.og))){WAL.courts.push(c.k);ch=1}});if(ch)saveW()}catch(e){}setTimeout(()=>{try{if($('sheet').hidden&&$('home')&&!$('home').hidden){const w=(WAL.stats&&WAL.stats.w)||0,lv=lvlOf(WAL.xp);if(w>=1&&saveNag('win1','🏆 Nice, your first win! Save your progress so you never lose it.'));else if(lv>=3&&saveNag('lv'+Math.floor(lv/3)*3,'⭐ Level '+lv+'! Save your progress so your levels and rewards are safe.'));}}catch(e){}},1400);setTimeout(tallSync,0);setTimeout(()=>{try{lvCheck()}catch(e){}},600);const l=lvlOf(WAL.xp);$('hName').innerHTML=H$(WAL.name||'Player')+(vipOn()?'<i class="vip">VIP</i>':'');$('hName').parentNode.title=WAL.name||'Player';$('hLv').textContent=l;
  $('hXp').style.width=Math.min(100,(WAL.xp-lvlXp(l))/(lvlXp(l+1)-lvlXp(l))*100)+'%';$('hCoins').textContent=IS_ADMIN?'∞':WAL.coins.toLocaleString();if($('hTr'))$('hTr').textContent=(WAL.tr||0).toLocaleString();$('hGems').textContent=IS_ADMIN?'∞':WAL.gems;
  portrait($('hAv'),me());$('dDaily').hidden=WAL.daily.last===localDay()||GCFG.dailyOn===false;$('dMis').hidden=!MIS.some(m=>WAL.mis[m.k]>=m.goal&&!WAL.mis.cl.includes(m.k));
  $('storyInfo').textContent='';$('pname').textContent=me().n;
  const fsrc=c=>(c.poses?c.poses.front[0].img:c.ifr).src,rest=CH.filter(c=>c!==me());
  const pool=rest.length>=4?rest:rest.concat(PREM.filter(c=>!c.soon&&c!==me()&&!rest.includes(c)));const sel=[pool[0],pool[1],pool[2],pool[3]].filter(Boolean);
  const order=[[sel[2],'c2'],[sel[0],'c1'],[me(),'c0'],[sel[1],'c1'],[sel[3],'c2']].filter(x=>x[0]);
  $('lineup').innerHTML=order.map(([c,k])=>'<img class="'+k+'" src="'+fsrc(c)+'" alt="'+H$(c.n)+'">').join('')}
let shRender=null;
function applyAx(){document.body.classList.toggle('big',!!WAL.big);document.body.classList.toggle('lefty',!!WAL.lefty);document.body.classList.toggle('cb',!!WAL.cb)}
let MUSON=false;const musOn=()=>MUSON&&WAL.snd!==false;
function toggleSnd(){WAL.snd=WAL.snd===false;saveW();au();applyVol();sndIcon();musSync()}
function toggleMus(){MUSON=!musOn();if(MUSON&&WAL.snd===false){WAL.snd=true;saveW()}auWake();startMusic();applyVol();sndIcon();musSync();if(MUSON&&MUS.el&&MUS.i!=null)note('🎵 '+MUSL[MUS.i][1],1600)}
const musHtml=()=>icoMus(musOn());
const GOLDC='#f5c518',REDC='#ef4444';
const icoSnd=on=>{const c=on?GOLDC:REDC;return '<svg viewBox="0 0 24 24" fill="none" stroke="'+c+'" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9h4l5-4v14l-5-4H4z" fill="'+c+'"/>'+(on?'<path d="M16 9a4 4 0 010 6M18.5 6.5a8 8 0 010 11"/>':'<path d="M16 9l6 6M22 9l-6 6" stroke-width="2.8"/>')+'</svg>'};
const icoMus=on=>{const c=on?GOLDC:REDC;return '<svg viewBox="0 0 24 24" fill="none" stroke="'+c+'" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 17V5l11-2v12"/><circle cx="6.5" cy="17.5" r="2.6" fill="'+c+'"/><circle cx="17.5" cy="15.5" r="2.6" fill="'+c+'"/>'+(on?'':'<path d="M3 3l18 18" stroke-width="2.8"/>')+'</svg>'};
const icoNext='<svg viewBox="0 0 24 24" fill="'+GOLDC+'"><path d="M3 6l8 6-8 6zM11 6l8 6-8 6z"/><rect x="19.2" y="6" width="2.4" height="12" rx="1"/></svg>';
function sndIcon(){const so=WAL.snd!==false,mo=musOn();
  ['sndB','t_snd','mSnd'].forEach(id=>{const x=$(id);if(x){x.innerHTML=icoSnd(so);x.classList.toggle('off',!so);x.setAttribute('aria-label',so?'Sound effects on, tap to mute':'Sound effects off, tap to turn on')}});
  ['musB','t_mus','mMus'].forEach(id=>{const x=$(id);if(x){x.innerHTML=icoMus(mo);x.classList.toggle('off',!mo);x.setAttribute('aria-label',mo?'Music on, tap to turn off':'Music off, tap to play music')}});
  ['nxB','t_nx','mNext'].forEach(id=>{const x=$(id);if(x&&!x.querySelector('svg'))x.innerHTML=icoNext})}
function sheet(t,fn){clearInterval(pvTimer);window.__shBack=null;$('shX').hidden=false;$('shT').textContent=t;$('shM').textContent='';shRender=fn;fn();$('sheet').hidden=false}
function shMsg(m){$('shM').textContent=m}
$('shX').onclick=()=>{clearInterval(pvTimer);if(window.__shBack){const f=window.__shBack;window.__shBack=null;f();return}if($('shT').textContent==='⚔️ Challenge sent!'&&$('chX')){$('chX').click();return}if(LOBU&&lobby.cur&&/^(Match |Invite friends|Fill this spot)/.test($('shT').textContent)){lobMin(lobby.cur);$('sheet').hidden=true;homeHud();return}if(window.__ovBack){window.__ovBack=0;$('ov').hidden=false;$('sheet').hidden=true;return}if(chatOff){chatOff();chatOff=null}if(!WAL.welcome||!hasFree())return;$('sheet').hidden=true;backTo=null;need=0;pend=null;homeHud()};
const NOREF='All purchases are final and non-refundable, including one-time purchases and subscriptions. You can unsubscribe any time and keep your benefits until the end of the month you paid for. Any refund request is handled by Apple or Google under their own rules.';
const PACKS=[{c:500,p:'$0.99'},{c:1200,p:'$1.99',tag:'+20% bonus'},{c:3000,p:'$4.99',tag:'Most popular'},{c:7000,p:'$9.99',tag:'Best value'}];
const GPACKS=[{g:50,p:'$0.99'},{g:150,p:'$2.99',tag:'Bonus'},{g:400,p:'$6.99',tag:'Best value'}];PACKS.forEach((p,i)=>p.id='c'+i);GPACKS.forEach((p,i)=>p.id='g'+i);
const payNote=()=>canTestBuy()?'Test mode: no payment is taken.':payReady()?(IS_APP_?(IS_IOS_?'Secure payment by Apple.':'Secure payment by Google Play.'):'Secure checkout by Stripe (card, Apple Pay, Google Pay).'):'Purchases are not available right now.';
let backTo=null,need=0,pend=null;
function needCoins(n){need=n;backTo=shRender;const t=$('shT').textContent;backTo.title=t;
  sheet('Not enough coins',()=>{$('shB').innerHTML='<div style="font-size:56px;line-height:1">'+'<i class="coin" style="display:inline-block;width:56px;height:56px;border-width:4px"></i></div><p>You need <b style="color:var(--gold)">'+n.toLocaleString()+' more coins</b>.</p><p>Win matches, claim your daily reward, or buy a coin pack.</p><div class="row"><button class="btn gold" id="goBuy">Buy coins</button><button class="btn dark" id="goPlay">Earn by playing</button></div>';
    $('goBuy').onclick=()=>store('coins');$('goPlay').onclick=()=>{$('sheet').hidden=true;homeHud()}})}
let stTab='coins';
function store(tab){if(tab)stTab=tab;sheet('Get Coins',()=>{const b=$('shB');
  const tabs='<div class="tabs"><button data-st="coins" class="'+(stTab==='coins'?'on':'')+'">Coins</button><button data-st="gems" class="'+(stTab==='gems'?'on':'')+'">Gems</button></div>';
  const bal='<p style="margin:0 0 8px"><span class="pill" style="display:inline-flex"><i class="coin"></i>'+(IS_ADMIN?'∞':WAL.coins.toLocaleString())+'</span> <span class="pill" style="display:inline-flex"><i class="gem"></i>'+(IS_ADMIN?'∞':WAL.gems)+'</span></p>';
  const L=stTab==='coins'?PACKS:GPACKS;
  const body='<div class="grid">'+L.map((k,i)=>'<div class="it'+(k.tag==='Most popular'?' on':'')+'">'+(k.tag?'<span class="tag">'+k.tag+'</span>':'<span class="tag" style="visibility:hidden">.</span>')+
    '<div style="height:60px;display:grid;place-items:center">'+(k.c?'<i class="coin" style="width:44px;height:44px;border-width:3px"></i>':'<i class="gem" style="width:38px;height:38px;border-width:3px"></i>')+'</div><b>'+(k.c||k.g).toLocaleString()+' '+(k.c?'coins':'gems')+'</b><button data-buy="'+i+'">'+k.p+'</button></div>').join('')+'</div>';
  const conf=pend?'<div class="li" style="margin-top:10px;border-color:var(--gold)"><div class="t"><b>Confirm: '+(pend.c||pend.g).toLocaleString()+' '+(pend.c?'coins':'gems')+' for '+pend.p+'</b><small>'+(canTestBuy()?'Test purchase: free, no real money is charged.':payReady()?(IS_APP_?(IS_IOS_?'Apple will open to pay. Items arrive in your account right after.':'Google Play will open to pay. Items arrive in your account right after.'):'You will go to a secure Stripe page to pay. Items arrive in your account right after.'):'Purchases are not available right now.')+'</small></div><button id="cfm">Buy</button></div>':'';
  const adRow=isKid()?'':'<div class="li" style="margin-top:10px"><div class="t"><b>Watch an ad · +50 coins</b><small>'+adsLeft()+' of '+AD_MAX+' left today</small></div><button id="adB"'+(adsLeft()>0?'':' disabled')+'>Watch</button></div>';
  b.innerHTML=tabs+bal+adRow+(need&&stTab==='coins'?'<p>You need '+need.toLocaleString()+' more coins.</p>':'')+body+conf+'<p style="font-size:12px;color:var(--soft);margin-top:10px">'+NOREF+' '+payNote()+'</p>'+(backTo?'<div class="row"><button class="btn dark" id="stBack">Back to '+H$(backTo.title||'shop')+'</button></div>':'');
  if($('adB'))$('adB').onclick=()=>watchAd(()=>earn(50),()=>{shRender();shMsg('+50 coins!')});
  b.querySelectorAll('[data-st]').forEach(x=>x.onclick=()=>{stTab=x.dataset.st;pend=null;shRender()});
  b.querySelectorAll('[data-buy]').forEach(x=>x.onclick=()=>{pend=L[+x.dataset.buy];shRender();$('cfm').focus()});
  if(pend)$('cfm').onclick=()=>{if(kidBlock())return;if(!canTestBuy()&&payReady())return realBuy(pend.id,$('cfm'));if(buyGate())return;if(pend.c)WAL.coins+=pend.c;else WAL.gems+=pend.g;cstat('buys');const got=pend;pend=null;saveW();need=Math.max(0,need-(got.c||0));
    if(backTo&&!need){const fn=backTo,t=backTo.title;backTo=null;sheet(t,fn);shMsg('+'+(got.c||got.g).toLocaleString()+' '+(got.c?'coins':'gems')+' added! Now you can buy it.');return}
    shRender();shMsg('+'+(got.c||got.g).toLocaleString()+' '+(got.c?'coins':'gems')+' added!')};
  if(backTo)$('stBack').onclick=()=>{const fn=backTo,t=backTo.title;backTo=null;need=0;sheet(t,fn)}})}
const H$=s=>s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

function chars(){sheet('Characters',()=>{$('shB').innerHTML=charCards(ALLPLAY())})}
let shopTab='players';
function shop(tab){if(tab)shopTab=tab;sheet('Shop',()=>{const b=$('shB');
  const tabs='<div class="tabs">'+[['players','Players'],['paddles','Paddles'],['chests','Chests'],['courts','Courts'],['chat','Chat'],['gems','Gems']].map(([k,l])=>'<button data-t="'+k+'" class="'+(shopTab===k?'on':'')+'">'+l+'</button>').join('')+'</div>';
  const bal='<p style="margin:0 0 8px"><span class="pill" style="display:inline-flex"><i class="coin"></i>'+(IS_ADMIN?'∞':WAL.coins.toLocaleString())+'</span> <span class="pill" style="display:inline-flex"><i class="gem"></i>'+(IS_ADMIN?'∞':WAL.gems)+'</span></p>';
  let body='';
  if(shopTab==='players')body=(!cuOn()?'':'<button class="btn gold cubtn" id="cuOpen">✨ Get my character · your face in the game</button>')+charCards(ALLPLAY());
  if(shopTab==='paddles')body=padCards(PADS);
  if(shopTab==='courts')body=courtCards();
  if(shopTab==='chat')body='<p>Emoji and chat packs show up in your in-match Chat button.</p><div class="list">'+EMO.map(c=>{const o=(WAL.emo||[]).includes(c.k);return '<div class="li"><div class="t"><b>'+c.n+'</b><small class="emoprev">'+c.list.map(k=>'<img src="img/emo_'+k+'.webp" alt="">').join('')+'</small></div><button data-ep="'+c.k+'"'+(o?' disabled':'')+'>'+(o?'Owned':c.price+' coins')+'</button></div>'}).join('')+CHATPK.map(c=>{const o=WAL.chat.includes(c.k);return '<div class="li"><div class="t"><b>'+c.n+'</b><small>'+c.lines.map(H$).join(' · ')+'</small></div><button data-cp="'+c.k+'"'+(o?' disabled':'')+'>'+(o?'Owned':c.price+' coins')+'</button></div>'}).join('')+'</div>';
  if(shopTab==='gems')body='<div class="list"><div class="li"><i class="gem"></i><div class="t"><b>10 gems → 500 coins</b><small>Swap gems for coins</small></div><button data-x="10">Swap</button></div><div class="li"><i class="gem"></i><div class="t"><b>25 gems → 1,500 coins</b><small>Best deal</small></div><button data-x="25">Swap</button></div></div><p>Earn gems from daily rewards, missions and tournaments. Tap the + next to your coins or gems for more ways to get them.</p>';
  b.innerHTML=tabs+bal+body;
  if($('cuOpen'))$('cuOpen').onclick=()=>myCharSheet();
  b.querySelectorAll('.tabs button').forEach(x=>x.onclick=()=>{if(x.dataset.t==='chests')return lootScreen();shopTab=x.dataset.t;shMsg('');shRender()});
  b.querySelectorAll('[data-ep]').forEach(x=>x.onclick=()=>{const c=EMO.find(q=>q.k===x.dataset.ep);if(WAL.coins<c.price)return needCoins(c.price-WAL.coins);WAL.coins-=c.price;WAL.emo=(WAL.emo||[]).concat([c.k]);saveW();SFX.coin();buildChat();shRender();shMsg(c.n+' unlocked! Tap Chat in a match to use it.')});
  b.querySelectorAll('[data-cp]').forEach(x=>x.onclick=()=>{const c=CHATPK.find(q=>q.k===x.dataset.cp);if(WAL.coins<c.price)return needCoins(c.price-WAL.coins);WAL.coins-=c.price;WAL.chat.push(c.k);saveW();SFX.coin();shRender();shMsg(c.n+' unlocked!')});
  b.querySelectorAll('button[data-k]').forEach(x=>x.onclick=()=>{const c=PREM.find(q=>q.key===x.dataset.k);if(WAL.own.includes(c.key))return;
    if(c.gp){if(!IS_ADMIN&&WAL.gems<c.gp)return shMsg('You need '+c.gp+' gems.');if(!IS_ADMIN)WAL.gems-=c.gp}else{if(WAL.coins<c.price)return needCoins(c.price-WAL.coins);
    WAL.coins-=c.price}WAL.own.push(c.key);syncCH();WAL.pick=CH.indexOf(c);saveW();shRender();shMsg(c.n+' unlocked and selected!')});
  b.querySelectorAll('button[data-p]').forEach(x=>x.onclick=()=>{const p=PADS.find(q=>q.k===x.dataset.p);
    if(!WAL.pads.includes(p.k)){if(WAL.coins<p.price)return needCoins(p.price-WAL.coins);WAL.coins-=p.price;WAL.pads.push(p.k)}
    WAL.pad=WAL.pad===p.k?'':p.k;saveW();shRender();shMsg(WAL.pad?p.n+' equipped!':'Paddle unequipped.')});
  b.querySelectorAll('button[data-c]').forEach(x=>x.onclick=()=>{const k=x.dataset.c;if(k==='classic'){WAL.court='classic';saveW();shRender();return shMsg('SWS Home Court in use.')}
    const c=COURTS.find(q=>q.k===k);if(!WAL.courts.includes(k)){if(WAL.freeCourt){WAL.freeCourt=false}else{if(WAL.coins<c.price)return needCoins(c.price-WAL.coins);WAL.coins-=c.price}WAL.courts.push(k)}
    WAL.court=k;saveW();shRender();shMsg(c.n+' is your court now!')});
  b.querySelectorAll('button[data-x]').forEach(x=>x.onclick=()=>{const n=+x.dataset.x;if(WAL.gems<n)return shMsg('Not enough gems yet.');WAL.gems-=n;WAL.coins+=n===10?500:1500;saveW();shRender();shMsg('Swapped!')})})}
function gfxSmooth(){return WAL.gfx?WAL.gfx==='smooth':(GCFG.gfxDef==='smooth')}
function teamSheet(){sheet('Team',()=>{const b=$('shB');
  b.innerHTML='<div class="fld"><label>Sound</label><div class="row" style="margin:0;justify-content:flex-start"><button class="btn '+(musOn()?'gold':'dark')+'" id="fMus">'+(musOn()?'🎵 Music: ON':'🎵 Music: OFF')+'</button><button class="btn '+(WAL.snd===false?'dark':'gold')+'" id="fSnd">'+(WAL.snd===false?'🔊 Effects: OFF':'🔊 Effects: ON')+'</button></div><label for="fMv">Music volume</label><input type="range" id="fMv" min="0" max="1" step=".05" value="'+(WAL.mv??.25)+'"><label for="fSv">Effects volume</label><input type="range" id="fSv" min="0" max="1" step=".05" value="'+(WAL.sv??.8)+'"></div><div class="fld"><label>Help</label><div class="row" style="margin:0;justify-content:flex-start"><button class="btn '+(WAL.rulesOff?'dark':'gold')+'" id="fRules">'+(WAL.rulesOff?'📘 Rules panel: OFF':'📘 Rules panel: ON')+'</button></div></div><div class="fld"><label>Safety</label><div class="row" style="margin:0;justify-content:flex-start"><button class="btn dark" id="fBlk">🚫 Blocked players ('+BLK().length+')</button></div></div><div class="fld"><label>Controls</label><div class="row" style="margin:0;justify-content:flex-start"><div class="seg" id="fCtl"><button data-c="easy"'+(CTRL()==='easy'?' class="on"':'')+'>Easy</button><button data-c="pro"'+(CTRL()==='pro'?' class="on"':'')+'>Pro</button><button data-c="classic"'+(CTRL()==='classic'?' class="on"':'')+'>Classic</button></div><button class="btn '+(WAL.lefty?'gold':'dark')+'" id="fLefty" style="margin-left:6px">'+(WAL.lefty?'✋ Left-handed: ON':'✋ Left-handed: OFF')+'</button></div><small style="color:var(--soft)">'+({easy:'Easy: your player runs by itself. Swipe up to hit.',pro:'Pro: one thumb moves (push far = run, a little = walk), the other thumb swipes to hit.',classic:'Classic: your player follows your finger, shot buttons pick the shot.'}[CTRL()])+' Swipe: slow = dink, long slow = lob, medium = drive, fast = smash.</small></div><div class="fld"><label for="fName">Your name <small style="color:var(--soft)">'+((WAL.nameCh||0)>=1?'(change: '+NAMEG()+' 💎)':'(1 free change)')+'</small></label><input type="text" id="fName" maxlength="12" placeholder="Type your name" value="'+H$(WAL.name)+'"></div>'+
  '<div class="fld"><label for="fTeam">Team name (painted on your side of the court)</label><input type="text" id="fTeam" maxlength="14" placeholder="e.g. Royal Smash" value="'+H$(WAL.team)+'"></div>'+
  '<div class="fld"><label>Or upload your own logo</label><div class="row" style="margin:0;justify-content:flex-start"><label class="btn gold" style="display:inline-grid;place-items:center">Upload logo<input type="file" id="fLogo" accept="image/*" hidden></label><button class="btn dark" id="fNoLogo">Remove logo</button></div></div>'+
  '<div class="logoprev"><canvas id="lp" width="300" height="84"></canvas></div>'+
  '<div class="fld" style="display:none"><label>Classic court color</label><div class="sw" id="fCol">'+CLASSIC.map((c,i)=>'<button aria-label="'+c[0]+'" style="background:'+c[1]+'" class="'+(i===WAL.ccol?'on':'')+'" data-i="'+i+'"></button>').join('')+'</div></div>';
  const prev=()=>{const c=$('lp'),x=c.getContext('2d');x.clearRect(0,0,c.width,c.height);const lc=logoCanvas();if(!lc){x.fillStyle='#ffffffaa';x.font='800 15px Nunito';x.textAlign='center';x.fillText('Your logo shows here',150,47);if(WAL.logo)setTimeout(prev,120);return}
    const r=Math.min(c.width/lc.width,c.height/lc.height);x.drawImage(lc,(c.width-lc.width*r)/2,(c.height-lc.height*r)/2,lc.width*r,lc.height*r)};prev();
  b.insertAdjacentHTML('afterbegin','<div class="fld"><label>Accessibility</label><div class="list">'+[['big','Bigger buttons'],['lefty','Left-handed layout'],['cb','Colorblind-friendly colors']].map(([k,l])=>'<div class="li"><div class="t"><b>'+l+'</b></div><button data-ax="'+k+'">'+(WAL[k]?'On':'Off')+'</button></div>').join('')+'</div></div>');
  b.querySelectorAll('[data-ax]').forEach(x=>x.onclick=()=>{const k=x.dataset.ax;WAL[k]=!WAL[k];saveW();applyAx();shRender()});
  b.insertAdjacentHTML('afterbegin','<div class="fld"><label>Language</label><select id="fLang" style="width:100%;font:800 16px Nunito;padding:8px;border-radius:10px;border:2px solid var(--gold);background:#0d0620;color:#fff">'+Object.entries(LANGS).map(([k,n])=>'<option value="'+k+'"'+((WAL.lang||'en')===k?' selected':'')+'>'+n+'</option>').join('')+'</select><small style="color:var(--soft)">Changes match buttons, calls and rules. More screens coming.</small></div><div class="row"><button class="btn gold" id="fAcc">Account &amp; cloud save</button></div><div class="row"><button class="btn gold" id="fInv">Invite friends · get 20 gems</button></div><div class="row"><button class="btn" id="fHelp">🎧 Help / Contact us</button></div>');
  b.insertAdjacentHTML('afterbegin','<div class="fld"><label>Screen look</label><div class="seg" id="fTheme"><button data-th="pink" class="'+(HT()==='pink'?'on':'')+'">🌸 Pink</button><button data-th="purple" class="'+(HT()==='purple'?'on':'')+'">💜 Purple</button><button data-th="light" class="'+(HT()==='light'?'on':'')+'">☀️ White</button></div></div><div class="fld"><label>🔅 Brightness 🔆 <b id="fBriV">'+(WAL.bri||100)+'%</b></label><input type="range" id="fBri" min="60" max="140" step="5" value="'+(WAL.bri||100)+'" style="width:100%"></div>');
  b.insertAdjacentHTML('afterbegin','<div class="fld"><label>⚡ Graphics</label><div class="seg" id="fGfx"><button data-g="smooth" class="'+(gfxSmooth()?'on':'')+'">Smooth · best for older phones</button><button data-g="high" class="'+(gfxSmooth()?'':'on')+'">High quality</button></div></div><div class="fld"><label>📳 Vibration on hits</label><div class="seg" id="fVib"><button data-b="1" class="'+(WAL.vib!==false?'on':'')+'">On</button><button data-b="0" class="'+(WAL.vib===false?'on':'')+'">Off</button></div></div>');
  $('fGfx').querySelectorAll('[data-g]').forEach(x=>x.onclick=()=>{WAL.gfx=x.dataset.g;WAL.lowfx=WAL.gfx==='smooth';saveW();try{size()}catch(e){}shRender()});
  $('fVib').querySelectorAll('[data-b]').forEach(x=>x.onclick=()=>{WAL.vib=x.dataset.b==='1';saveW();buzz(30);shRender()});
  $('fBri').oninput=e=>{WAL.bri=+e.target.value;$('fBriV').textContent=WAL.bri+'%';applyBri()};$('fBri').onchange=()=>saveW();
  $('fTheme').querySelectorAll('[data-th]').forEach(x=>x.onclick=()=>{WAL.theme=x.dataset.th;saveW();applyTheme();shRender()});$('fAcc').onclick=accountSheet;$('fLang').onchange=e=>{WAL.lang=e.target.value;saveW();applyLang();shMsg('Language saved.')};$('fInv').onclick=inviteSheet;$('fHelp').onclick=helpSheet;
  $('fSnd').onclick=()=>{toggleSnd();shRender()};$('fMus').onclick=()=>{toggleMus();shRender()};$('fRules').onclick=()=>{WAL.rulesOff=!WAL.rulesOff;saveW();shRender()};$('fBlk').onclick=blockedSheet;document.querySelectorAll('#fCtl button').forEach(b=>b.onclick=()=>{WAL.ctrl=b.dataset.c;saveW();shRender()});$('fLefty').onclick=()=>{WAL.lefty=!WAL.lefty;saveW();shRender()};$('fMv').oninput=e=>{WAL.mv=+e.target.value;saveW();applyVol()};$('fSv').oninput=e=>{WAL.sv=+e.target.value;saveW();applyVol();SFX.hit()};
  $('fName').onchange=e=>{const c=cleanTxt(e.target.value.trim().slice(0,12));if(c!==e.target.value.trim().slice(0,12)){e.target.value=c;shMsg('Please keep names friendly.')}setName(c,e.target)};
  $('fTeam').onchange=e=>{const c=cleanTxt(e.target.value.trim().slice(0,14));if(c!==e.target.value.trim().slice(0,14)){e.target.value=c;shMsg('Please keep names friendly.')}WAL.team=c;saveW();prev()};
  $('fLogo').onchange=e=>{const f=e.target.files[0];if(!f)return;const rd=new FileReader();rd.onload=()=>{const im=new Image();im.onload=()=>{const c=document.createElement('canvas'),r=Math.min(1,256/Math.max(im.width,im.height));
    c.width=Math.round(im.width*r);c.height=Math.round(im.height*r);c.getContext('2d').drawImage(im,0,0,c.width,c.height);WAL.logo=c.toDataURL('image/png');saveW();prev();shMsg('Logo added! It shows on your side of the court.')};im.src=rd.result};rd.readAsDataURL(f)};
  $('fNoLogo').onclick=()=>{WAL.logo='';saveW();prev();shMsg('Logo removed. Your team name is used instead.')};
  $('fCol').querySelectorAll('button').forEach(x=>x.onclick=()=>{WAL.ccol=+x.dataset.i;saveW();$('fCol').querySelectorAll('button').forEach(y=>y.classList.toggle('on',y===x))})})}
function dailySheet(){sheet('Daily reward',()=>{const d=WAL.daily,can=d.last!==localDay(),cont=d.last===localDay(-1),next=can?(cont?d.streak%7+1:1):d.streak;
  $('shB').innerHTML='<p>Log in every day. Day 7 gives gems and a free Common chest!</p><div class="days">'+DAYS.map((x,i)=>{const n=i+1,done=can?n<next:n<=next;return '<div class="day'+(done?' done':'')+(can&&n===next?' now':'')+'">Day '+n+'<span class="pill" style="font-size:13px;padding:0 6px"><i class="coin" style="width:11px;height:11px"></i>'+x.c+'</span>'+(x.g?'<span class="pill" style="font-size:13px;padding:0 6px"><i class="gem" style="width:10px;height:10px"></i>'+x.g+'</span>':'')+'</div>'}).join('')+'</div>'+
  '<div class="row"><button class="btn gold" id="claimD"'+(can?'':' disabled')+'>'+(can?'Claim day '+next:'Come back tomorrow')+'</button></div>';
  $('shB').insertAdjacentHTML('beforeend','<div class="li" style="margin-top:14px;border-color:var(--gold)"><div class="t"><b>Ramadan Nights theme</b><small>Lanterns over the court and Ramadan and Eid greetings. Full events with gifts arrive each Ramadan and Eid.</small></div><button id="lantB">'+(WAL.lantern?'On':'Off')+'</button></div>');$('lantB').onclick=()=>{WAL.lantern=!WAL.lantern;saveW();shRender();if(WAL.lantern)shMsg('Ramadan Mubarak!')};
  if(can)$('claimD').onclick=()=>{const r=DAYS[next-1];WAL.daily={last:localDay(),streak:next};if(r.o)WAL.freeOpen=(WAL.freeOpen||0)+r.o;earn(r.c,r.g||0);shRender();shMsg('+'+r.c+' coins'+(r.g?' and +'+r.g+' gems':'')+(r.o?' and a free Common chest':'')+'!')}})}
function misSheet(){sheet('Missions',()=>{misDay();const M=WAL.mis;
  $('shB').innerHTML='<p>New missions every day.</p><div class="list">'+MIS.map(m=>{const v=Math.min(m.goal,M[m.k]),done=v>=m.goal,cl=M.cl.includes(m.k);
    return '<div class="li"><div class="t"><b>'+m.n+'</b><small>'+v+' / '+m.goal+' · reward '+m.c+' coins'+(m.g?' + '+m.g+' gems':'')+'</small><div class="bar"><i style="width:'+v/m.goal*100+'%"></i></div></div><button data-m="'+m.k+'"'+(done&&!cl?'':' disabled')+'>'+(cl?'Done':'Claim')+'</button></div>'}).join('')+'</div>';
  wkDay();const K=WAL.wk;$('shB').insertAdjacentHTML('beforeend','<p style="margin-top:14px">Weekly challenges (reset every week)</p><div class="list">'+WKM.map(m=>{const v=Math.min(m.goal,K[m.k]),done=v>=m.goal,cl=K.cl.includes(m.k);
    return '<div class="li"><div class="t"><b>'+m.n+'</b><small>'+v+' / '+m.goal+' · reward '+m.g+' gems</small><div class="bar"><i style="width:'+v/m.goal*100+'%"></i></div></div><button data-wk="'+m.k+'"'+(done&&!cl?'':' disabled')+'>'+(cl?'Done':'Claim')+'</button></div>'}).join('')+'</div>');
  $('shB').querySelectorAll('button[data-wk]').forEach(x=>x.onclick=()=>{const m=WKM.find(q=>q.k===x.dataset.wk);WAL.wk.cl.push(m.k);earn(0,m.g);SFX.coin();shRender();shMsg('+'+m.g+' gems!')});
  $('shB').querySelectorAll('button[data-m]').forEach(x=>x.onclick=()=>{const m=MIS.find(q=>q.k===x.dataset.m);WAL.mis.cl.push(m.k);earn(m.c,m.g);shRender();shMsg('+'+m.c+' coins'+(m.g?' and +'+m.g+' gems':'')+'!')})})}
const CUP='<svg viewBox="0 0 24 24" fill="#ffcf3f" stroke="#000" stroke-width="1"><path d="M7 3h10v6a5 5 0 01-10 0z"/><path d="M7 5H4a3 3 0 003 5M17 5h3a3 3 0 01-3 5" fill="none" stroke="#ffcf3f" stroke-width="2"/><path d="M11 14h2v4h-2zM8 20h8v2H8z"/></svg>';
function trophies(){sheet('Trophies',()=>{const T=WAL.trophies;
  $('shB').innerHTML=T.length?'<div class="list">'+T.map(t=>'<div class="li trophy">'+CUP+'<div class="t"><b>'+t.d+' champion</b><small>'+(t.f==='doubles'?'Doubles':'Singles')+' · '+t.date+'</small></div></div>').join('')+'</div>':'<p>No trophies yet. Win a tournament to earn your first one!</p><div class="row"><button class="btn gold" id="goT">Enter a tournament</button></div>';
  if(!T.length)$('goT').onclick=tourSheet})}
function quickSheet(){try{playMark('quick')}catch(e){}sheet('Quick Match',()=>{const D=['Easy','Normal','Hard'];
  $('shB').innerHTML='<p style="margin:0 0 4px">Difficulty</p><div class="seg">'+D.map((d,i)=>'<button data-df="'+i+'" class="'+(WAL.diff===i?'on':'')+'">'+d+'</button>').join('')+'</div>'+
  '<p style="margin:8px 0 4px;font-size:13px">✅ <b>Free to play</b> · win vs CPU = <b><i class="coin" style="width:12px;height:12px;display:inline-block;vertical-align:-1px"></i> '+Math.round(RW().cW*DIFFM())+'</b> coins'+'<small style="display:block;color:var(--soft)">'+Math.max(0,(+GCFG.capCpu||15)-dwDay().cpu)+' coin wins left today · harder = more coins</small></p><div class="list">'+
  [['single','Singles vs CPU','1 vs 1, random rival'],['dbl','Doubles vs CPU','You + a CPU partner vs 2 CPU'],['2p','2 Players','Same phone: top and bottom halves'],['dbl2','2 Friends vs CPU','Same phone: left and right of the bottom half'],['tut','Tutorial','Learn serving, dinks, the kitchen and the two-bounce rule'],['drill','Practice drills','Rally with Coach Yuki: dinks, drives or lobs']].map(([k,t,sb])=>
  '<button class="div" data-q="'+k+'"><div><b>'+t+'</b><small>'+sb+'</small></div></button>').join('')+'</div>';
  $('shB').querySelectorAll('[data-df]').forEach(x=>x.onclick=()=>{WAL.diff=+x.dataset.df;saveW();shRender()});
  $('shB').querySelectorAll('[data-q]').forEach(x=>x.onclick=()=>x.dataset.q==='tut'?tutorial():x.dataset.q==='drill'?drillSheet():x.dataset.q==='dbl2'?dbl2Pick():quick(x.dataset.q))})}
function dbl2Pick(){sheet('2 Friends vs CPU',()=>{$('shB').innerHTML='<div class="list"><button class="div" id="d2P"><div><b>📱 Same phone</b><small>You and a friend on this phone: left and right of the bottom half</small></div></button><button class="div" id="d2O"><div><b>🌐 Invite a friend online</b><small>You + your friend on one team vs 2 bots. Each on your own phone.</small></div></button></div>';
  $('d2P').onclick=()=>quick('dbl2');$('d2O').onclick=()=>dbl2Online()})}
async function dbl2Online(){const C=window.CLOUD;if(!C.user)return needSign('Online matches');if(isKid())return toast('ONLINE IS FOR 13+');try{const R=await netRT(),code=rcode(),id=myId(),pl={[id]:{n:WAL.name||'Player',pid:C.user.pid||'',ch:chKey(),slot:'p',rdy:1,club:(CLUBC&&CLUBC.tag)||'',fx:myFx(),lg:myLogo(),pv:3}},rm0={pl};const a=botPick(rm0);rm0.bots={a};const b=botPick(rm0);
  await R.set('rooms/'+code,{host:id,d:true,s:0,to:ptsPick(),st:'lobby',t:Date.now(),court:WAL.court||'classic',pl,bots:{a,a2:b},bl:WAL.diff??1});R.onDis('rooms/'+code+'/pl/'+id,null);inviteFriends(code,{host:id,d:true,s:0,pl,bots:{a,a2:b}},'p2')}catch(e){shMsg(e.message||'Could not create a match.')}}
function drillSheet(){sheet('Practice drills',()=>{$('shB').innerHTML='<p>Coach Yuki feeds the same shot every time so you can practise. No coins or XP.</p><div class="list">'+[['dink','Dink drill','Soft drops near the kitchen'],['drive','Drive drill','Fast low balls to the baseline'],['lob','Lob drill','High balls: practise your smash']].map(([k,t,sb])=>'<button class="div" data-dr="'+k+'"><div><b>'+t+'</b><small>'+sb+'</small></div></button>').join('')+'</div>';
  $('shB').querySelectorAll('[data-dr]').forEach(x=>x.onclick=()=>{const k=x.dataset.dr;lastQuick=()=>{startMatch({mode:'drill',p:me(),a:BOSS,st:{sp:30,err:0,pw:22,wob:0},to:11,label:'Drill: '+k});act.a.drill=k};lastQuick()})})}
const TUT=['Serve cross-court: drag inside the glowing box diagonal from you, then tap SERVE.','The return must bounce before you hit it (two-bounce rule).','Near the net, tap Dink for a soft drop over the net.','Do not volley inside the kitchen (the light zone next to the net).','High ball? Tap Smash and hit it hard!','Only the serving side scores. Nice work, keep going!'];
function tutorial(){lastQuick=tutorial;startMatch({mode:'tut',p:me(),a:others([me()])[0],st:{sp:10,err:.35,pw:20,wob:2},to:5,label:'Tutorial'});tutI=0}
let tutI=0;
/* ---- party tournaments: friends + bots, played online ---- */
const PT={id:'',v:null,u:null,mk:{},seen:{},hb:null,open:false};
const ptK=i=>'e'+i,ptMem=(v,i)=>{const e=(v.ents||{})[ptK(i)]||{};return Array.from({length:v.d?2:1},(_,m)=>e['m'+m]||null)};
const ptName=(v,i)=>ptMem(v,i).map(x=>x?(x.b?'🤖 '+x.n:x.n):'?').join(' & ');
const ptMine=v=>{const id=myId();for(let i=0;i<(v.n||0);i++){const m=ptMem(v,i).findIndex(x=>x&&x.u===id);if(m>=0)return {e:i,m}}return null};
const ptBots=v=>{for(let i=0;i<(v.n||0);i++)if(ptMem(v,i).some(x=>x&&x.b))return true;return false};
function ptLeader(v){const on=v.on||{},now=Date.now(),fresh=u=>on[u]&&now-on[u]<25000;if(fresh(v.host))return v.host;for(let i=0;i<v.n;i++)for(const x of ptMem(v,i))if(x&&x.u&&fresh(x.u))return x.u;return v.host}
async function ptCreate(d,n,to){const C=window.CLOUD;if(!C.user)return needSign('Tournaments');if(isKid())return toast('ONLINE IS FOR 13+');
  try{const R=await netRT(),id='T'+rcode(),me_={u:myId(),n:WAL.name||'Player',ch:chKey()};
    await R.set('ptour/'+id,{id,host:myId(),hn:WAL.name||'Player',d:d?1:0,n,to,st:'lobby',t:Date.now(),ents:{e0:{m0:me_}}});ptOpen(id,false);ptInviteStep()}catch(e){shMsg(e.message||'Could not create the tournament.')}}
async function ptJoin(id,ei,mi){const C=window.CLOUD;if(!C.user)return needSign('Tournaments');if(isKid())return toast('ONLINE IS FOR 13+');id=String(id||'').trim().toUpperCase().replace(/^#/,'');if(!/^T[A-Z0-9]{5}$/.test(id))return shMsg('Tournament codes look like T7K2QX.');
  try{const R=await netRT(),v=await R.get('ptour/'+id);if(!v)return shMsg('That tournament was not found or has ended.');const mine=ptMine(v);
    if(!mine){if(v.st!=='lobby')return shMsg('That tournament already started.');let spot=null;
      const free=(i,m)=>!ptMem(v,i)[m];if(ei!=null&&free(ei,mi||0))spot=[ei,mi||0];else for(let i=0;i<v.n&&!spot;i++)for(let m=0;m<(v.d?2:1);m++)if(free(i,m)){spot=[i,m];break}
      if(!spot)return shMsg('This tournament is full.');await R.set('ptour/'+id+'/ents/'+ptK(spot[0])+'/m'+spot[1],{u:myId(),n:WAL.name||'Player',ch:chKey()})}
    try{await R.remove('invites/'+myId()+'/'+id)}catch(e){}ptOpen(id,true)}catch(e){shMsg(e.message||'Could not join.')}}
async function ptMove(ei,mi){const v=PT.v;if(!v||v.st!=='lobby')return;const cur=ptMine(v);if(!cur||ptMem(v,ei)[mi])return;try{const R=await netRT(),me_=ptMem(v,cur.e)[cur.m];await R.set('ptour/'+v.id+'/ents/'+ptK(ei)+'/m'+mi,me_);await R.remove('ptour/'+v.id+'/ents/'+ptK(cur.e)+'/m'+cur.m)}catch(e){toast('COULD NOT MOVE')}}
function ptOpen(id,show){if(PT.id!==id){ptClose(true);PT.id=id;PT.mk={};WAL.ptId=id;saveW();
    netRT().then(R=>{if(PT.id!==id)return;PT.u=R.on('ptour/'+id,v=>{if(PT.id!==id)return;if(!v){const was=PT.v;ptClose();if(was&&was.st!=='done')toast('THE TOURNAMENT WAS CLOSED');if(PT.open&&!$('sheet').hidden&&$('shT').textContent.startsWith('🏆'))$('sheet').hidden=true;return}PT.v=v;try{ptLogic(R,v)}catch(e){}try{ptNotify(v)}catch(e){}ptPill();const sig=JSON.stringify(Object.assign({},v,{on:0}));if(sig===PT.sig)return;PT.sig=sig;if(!$('sheet').hidden&&$('shT').textContent==='👥 Invite friends'){if(!$('shB').querySelector('[data-sh]'))return ptInviteStep();return ptFrList()}if(PT.open&&!$('sheet').hidden&&$('shT').textContent.startsWith('🏆'))ptSheet()});
      const beat=()=>{if(PT.id===id)R.set('ptour/'+id+'/on/'+myId(),Date.now()).catch(()=>{})};beat();PT.hb=setInterval(beat,10000)}).catch(()=>{})}
  if(show){PT.want=Date.now();ptSheet();[900,2200,4000].forEach(t=>setTimeout(()=>{if(PT.v&&PT.want&&Date.now()-PT.want<6000&&$('sheet').hidden&&!inMatchNow())ptSheet()},t))}}
function ptClose(keep){if(PT.u){try{PT.u()}catch(e){}}PT.u=null;clearInterval(PT.hb);PT.hb=null;PT.id='';PT.v=null;PT.open=false;if(!keep){WAL.ptId='';saveW()}const p=$('ptPill');if(p)p.remove()}
async function ptLeave(){const v=PT.v;if(!v)return ptClose();try{const R=await netRT(),mine=ptMine(v);if(v.st==='lobby'){if(v.host===myId())await R.remove('ptour/'+v.id);else if(mine)await R.remove('ptour/'+v.id+'/ents/'+ptK(mine.e)+'/m'+mine.m)}}catch(e){}ptClose();$('sheet').hidden=true}
async function ptStart(){const v=PT.v;if(!v||v.host!==myId()||v.st!=='lobby')return;try{const R=await netRT(),up={},used=new Set();
    for(let i=0;i<v.n;i++)ptMem(v,i).forEach(x=>{if(x)used.add(x.ch)});
    const pool=shuffle(BASE.slice()).filter(c=>!used.has(c.n)),names=shuffle(BOTN.slice());let k=0;
    for(let i=0;i<v.n;i++)ptMem(v,i).forEach((x,m)=>{if(!x){const c=pool[k%Math.max(1,pool.length)]||BASE[k%BASE.length];up['ents/'+ptK(i)+'/m'+m]={b:1,n:names[k%names.length],ch:c.n};k++}});
    const r0={};for(let i=0;i<v.n/2;i++)r0['x'+i]={a:i*2,b:i*2+1};up['br']={r0};up.rd=0;up.st='on';up.t1=Date.now();await R.update('ptour/'+v.id,up)}catch(e){shMsg(e.message||'Could not start.')}}
/* the leader (host, or the next player if the host is gone) runs the bracket */
async function ptLogic(R,v){if(v.st!=='on')return;const r=v.rd||0,X=(v.br||{})['r'+r]||{},keys=Object.keys(X).sort((a,b)=>+a.slice(1)-+b.slice(1));if(!keys.length)return;const sl=v.d?[['p','p2'],['a','a2']]:[['p'],['a']];
  const hostOf=x=>{for(const q of [...ptMem(v,x.a),...ptMem(v,x.b)])if(q&&q.u)return q.u;return null};
  /* the first player of each match opens its room */
  for(const k of keys){const x=X[k];if(x.w!=null||x.code||hostOf(x)!==myId())continue;const tag=v.id+':'+r+':'+k;if(PT.mk[tag])continue;PT.mk[tag]=1;
    const bots={};[[ptMem(v,x.a),0],[ptMem(v,x.b),1]].forEach(([M,t])=>M.forEach((q,m)=>{if(q&&q.b)bots[sl[t][m]]={n:q.n,ch:q.ch}}));
    try{const code=rcode();await R.set('rooms/'+code,{host:myId(),d:!!v.d,s:0,to:v.to===7?7:11,st:'lobby',t:Date.now(),court:'classic',bots,bl:1,pt:v.id,pr:r,px:k,pe:{p:x.a,a:x.b}});await R.update('ptour/'+v.id+'/br/r'+r+'/'+k,{code,c0:Date.now()})}catch(e){PT.mk[tag]=0}}
  if(ptLeader(v)!==myId())return;const on=v.on||{},fresh=u=>on[u]&&Date.now()-on[u]<25000,live=M=>M.some(q=>q&&q.u&&fresh(q.u));
  for(const k of keys){const x=X[k];if(x.w!=null)continue;const A=ptMem(v,x.a),B=ptMem(v,x.b),tag=v.id+':'+r+':'+k;
    if(![...A,...B].some(q=>q&&q.u)){if(PT.mk['b'+tag])continue;PT.mk['b'+tag]=1;await R.update('ptour/'+v.id+'/br/r'+r+'/'+k,{w:Math.random()<.5?x.a:x.b,bt:1});continue}
    const since=x.c0||x.s0||v.t1||Date.now();if(Date.now()-since<180000||PT.mk['t'+tag])continue;PT.mk['t'+tag]=1;
    try{let pa=live(A),pb=live(B);if(x.code){const rm=await R.get('rooms/'+x.code);if(rm&&rm.st!=='lobby'){PT.mk['t'+tag]=0;continue}const P=Object.values((rm&&rm.pl)||{});pa=P.some(q=>q.slot[0]==='p');pb=P.some(q=>q.slot[0]==='a')}
      await R.update('ptour/'+v.id+'/br/r'+r+'/'+k,{w:pa&&!pb?x.a:pb&&!pa?x.b:(Math.random()<.5?x.a:x.b),ff:1})}catch(e){PT.mk['t'+tag]=0}}
  const X2=(await R.get('ptour/'+v.id+'/br/r'+r))||X,ks=Object.keys(X2).sort((a,b)=>+a.slice(1)-+b.slice(1));if(!ks.every(k=>X2[k].w!=null))return;
  const W=ks.map(k=>X2[k].w);if(W.length===1){await R.update('ptour/'+v.id,{st:'done',champ:W[0],t2:Date.now()});return}
  const nx={};for(let i=0;i<W.length/2;i++)nx['x'+i]={a:W[i*2],b:W[i*2+1],s0:Date.now()};const up={rd:r+1};up['br/r'+(r+1)]=nx;await R.update('ptour/'+v.id,up)}
function ptMyMatch(v){const mine=ptMine(v);if(!mine||v.st!=='on')return null;const X=(v.br||{})['r'+(v.rd||0)]||{};for(const k in X){const x=X[k];if(x.w==null&&(x.a===mine.e||x.b===mine.e))return {k,x,t:x.a===mine.e?0:1,m:mine.m}}return null}
function ptOut(v){const mine=ptMine(v);if(!mine)return false;for(const rk in v.br||{})for(const k in v.br[rk]){const x=v.br[rk][k];if(x.w!=null&&(x.a===mine.e||x.b===mine.e)&&x.w!==mine.e)return true}return false}
async function ptPlay(){const v=PT.v,q=v&&ptMyMatch(v);if(!q||!q.x.code)return toast('WAITING FOR YOUR MATCH…');if(ONL)return toast('FINISH YOUR MATCH FIRST');if(inMatchNow()){state='menu';showHome();await new Promise(r=>setTimeout(r,600))}const slot=v.d?[['p','p2'],['a','a2']][q.t][q.m]:['p','a'][q.t];
  try{await roomJoin(q.x.code,slot);const R=await netRT();await R.update('rooms/'+q.x.code+'/pl/'+myId(),{rdy:1})}catch(e){toast('COULD NOT JOIN')}}
function ptNotify(v){if(v.st==='done'){const mine=ptMine(v);if(mine&&!PT.seen['d'+v.id]){PT.seen['d'+v.id]=1;const won=v.champ===mine.e;
      if(won&&!ptBots(v)&&!(WAL.ptPaid||{})[v.id]){(WAL.ptPaid=WAL.ptPaid||{})[v.id]=1;const DW=dwDay();if(!DW.ptw&&!FRZ()){DW.ptw=1;earn(300);note('🏆 CHAMPION! +300 coins',3500)}else note('🏆 CHAMPION!',3000);saveW()}
      else if(!inMatchNow())note(won?'🏆 YOU ARE THE CHAMPION!':'🏆 '+ptName(v,v.champ)+' won the tournament',3500)}return}
  const q=ptMyMatch(v);if(!q||!q.x.code||PT.seen[q.x.code])return;PT.seen[q.x.code]=1;try{SFX.go()}catch(e){}
  ntop({ic:'🏆',h:'Your tournament match is ready! <b>'+H$(ptName(v,q.x.a))+'</b> vs <b>'+H$(ptName(v,q.x.b))+'</b>',ok:'Play',no:'Later',onOk:()=>ptPlay(),onNo:()=>{}})}
function ptPill(){let p=$('ptPill');const v=PT.v;if(!v||inMatchNow()||!$('sheet').hidden||v.st==='done'&&PT.seen['x'+v.id]){if(p)p.remove();return}
  if(!p){p=document.createElement('button');p.id='ptPill';p.onclick=()=>ptSheet();document.body.appendChild(p)}const q=ptMyMatch(v);
  p.innerHTML='🏆 Tournament · '+(v.st==='lobby'?'waiting for players':v.st==='done'?'finished':q&&q.x.code?'<b>your match is ready!</b>':ptOut(v)?'watching':'round '+((v.rd||0)+1))+' · <u>Tap</u>'}
setInterval(()=>{try{ptPill()}catch(e){}},1500);
function ptSheet(){const v=PT.v;if(!v)return;const keep=!$('sheet').hidden&&$('shT').textContent.startsWith('🏆'),EL=[$('shB'),$('shB')&&$('shB').parentElement,$('shB')&&$('shB').parentElement&&$('shB').parentElement.parentElement].filter(Boolean),ST_=EL.map(e=>e.scrollTop);if(keep)requestAnimationFrame(()=>EL.forEach((e,i)=>{e.scrollTop=ST_[i]}));PT.open=true;const id=myId(),host=v.host===id,mine=ptMine(v),hum=[];for(let i=0;i<v.n;i++)ptMem(v,i).forEach(x=>{if(x&&x.u)hum.push(x)});
  sheet('🏆 '+(v.d?'Doubles':'Singles')+' tournament',()=>{const b=$('shB');const top='<p style="margin:0">'+v.n+' '+(v.d?'teams':'players')+' · <b>'+(v.to===7?7:11)+' points</b> · Code <b style="color:var(--gold);letter-spacing:2px">'+v.id+'</b></p>';
    if(v.st==='lobby'){let h=top+'<p style="margin:4px 0 8px;font-size:13px;color:var(--soft)">Tap an empty spot to invite a friend'+(host?'':' or move there')+'. Empty spots get 🤖 bots when '+(host?'you start':'the host starts')+'.</p><div class="list">';
      for(let i=0;i<v.n;i++){h+='<div class="li" style="display:block"><small style="color:var(--soft)">'+(v.d?'Team ':'Spot ')+(i+1)+'</small><div style="display:flex;gap:6px;margin-top:3px">'+ptMem(v,i).map((x,m)=>x?'<span class="oslot'+(x.u===id?' me':'')+'" style="flex:1"><b>'+(x.u===v.host?'👑 ':'')+H$(x.n)+'</b></span>':'<button class="oslot'+(PT.sel&&PT.sel[0]===i&&PT.sel[1]===m?' me':'')+'" style="flex:1" data-pe="'+i+'|'+m+'"><b style="opacity:.6">➕ Empty</b><small>'+(host?(PT.sel&&PT.sel[0]===i&&PT.sel[1]===m?'👇 pick a friend below':'Tap · invite a friend here'):'Tap to move here')+'</small></button>').join('')+'</div></div>'}
      h+='</div>'+(host?'<div id="ptFrW" style="margin:10px 0 0"><p style="margin:0 0 4px;font-weight:800">👥 Invite friends'+(PT.sel?' to '+(v.d?'Team ':'Spot ')+(PT.sel[0]+1):'')+'</p><div id="ptFr" class="list"><p style="margin:0;font-size:13px;color:var(--soft)">Loading your friends…</p></div></div>':'')+'<div class="row">'+(host?'<button class="btn gold" id="ptGo">▶ Start tournament</button>':'<p style="margin:0">⏳ Waiting for '+H$(v.hn||'the host')+' to start…</p>')+'</div>'+ptShareHtml()+'<div class="row"><button class="btn" id="ptIv">👥 Invite friends</button><button class="btn dark" id="ptLv">'+(host?'Cancel':'Leave')+'</button></div><p style="font-size:12px;color:var(--soft);margin:2px 0">With bots: just for fun. Friends only: the champion wins 300 coins (once a day).</p>';
      b.innerHTML=h;b.querySelectorAll('[data-pe]').forEach(x=>x.onclick=()=>{const [i,m]=x.dataset.pe.split('|').map(Number);if(!host)return ptMove(i,m);PT.sel=[i,m];ptSheet();setTimeout(()=>{const w=$('ptFrW');if(w)w.scrollIntoView({behavior:'smooth',block:'center'})},50)});if(host)ptFrList();
      if($('ptGo'))$('ptGo').onclick=()=>{const em=[];for(let i=0;i<v.n;i++)ptMem(v,i).forEach(x=>{if(!x)em.push(1)});if(em.length&&!$('ptGo').dataset.ok){$('ptGo').dataset.ok=1;$('ptGo').textContent='✅ Start with '+em.length+' bot'+(em.length>1?'s':'');return}ptStart()};
      ptShareBind(b);
      $('ptIv').onclick=()=>ptInviteStep();$('ptLv').onclick=ptLeave;window.__shBack=()=>tourSheet();return}
    const R_=Object.keys(v.br||{}).length,tot=Math.round(Math.log2(v.n)),lab=['Quarter','Semi','Final'].slice(3-tot);let h=top+'<div style="display:flex;gap:6px;overflow-x:auto;margin:8px 0">';
    for(let r=0;r<tot;r++){const X=(v.br||{})['r'+r]||{},ks=Object.keys(X).sort((a,c)=>+a.slice(1)-+c.slice(1)),cnt=v.n/Math.pow(2,r+1);
      h+='<div style="flex:1;min-width:96px;display:flex;flex-direction:column;justify-content:space-around;gap:6px"><small style="color:var(--soft);font-weight:800">'+lab[r]+'</small>';
      for(let i=0;i<cnt;i++){const x=X['x'+i];h+='<div style="border:2px solid #ffffff22;border-radius:10px;overflow:hidden;font-size:12px">'+(x?[x.a,x.b].map(e=>'<div style="padding:5px 6px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;'+(x.w===e?'background:#15803d55;font-weight:800':x.w!=null?'opacity:.45':'')+(mine&&mine.e===e?';color:var(--gold)':'')+'">'+(x.w===e?'✅ ':'')+H$(ptName(v,e))+'</div>').join('<div style="height:1px;background:#ffffff22"></div>')+(x.w==null&&x.code?'<div style="padding:2px 6px;font-size:11px;color:#facc15">● playing</div>':''):'<div style="padding:5px 6px;opacity:.4">–</div><div style="height:1px;background:#ffffff22"></div><div style="padding:5px 6px;opacity:.4">–</div>')+'</div>'}
      h+='</div>'}
    h+='</div>';const q=ptMyMatch(v);
    if(v.st==='done')h+='<p style="text-align:center;font:28px Bangers,sans-serif;color:var(--gold);margin:6px 0">🏆 CHAMPION: '+H$(ptName(v,v.champ))+'</p>';
    else if(q)h+='<div class="row">'+(q.x.code?'<button class="btn gold" id="ptPl">▶ Play your match</button>':'<p style="margin:0">⏳ Getting your match ready…</p>')+'</div>';
    else if(mine&&ptOut(v))h+='<p style="text-align:center;margin:4px 0">You are out. You can watch the rest here.</p>';
    else h+='<p style="text-align:center;margin:4px 0">⏳ Waiting for the other matches…</p>';
    if(host&&v.st!=='done')h+='<p style="font-size:12px;color:var(--soft);margin:2px 0">Keep the game open while the tournament runs.</p>';
    h+='<div class="row"><button class="btn dark" id="ptX">'+(v.st==='done'?'Close':'Hide')+'</button>'+(v.st==='done'?'':'<button class="btn dark" id="ptQ">Quit tournament</button>')+'</div>';b.innerHTML=h;
    if($('ptPl'))$('ptPl').onclick=ptPlay;$('ptX').onclick=()=>{if(v.st==='done'){PT.seen['x'+v.id]=1;ptClose()}$('sheet').hidden=true;PT.open=false};
    if($('ptQ'))$('ptQ').onclick=async()=>{if(!$('ptQ').dataset.ok){$('ptQ').dataset.ok=1;$('ptQ').textContent='Tap again to quit';return}const qq=ptMyMatch(v);if(qq){try{const R=await netRT();await R.update('ptour/'+v.id+'/br/r'+(v.rd||0)+'/'+qq.k,{w:qq.t?qq.x.a:qq.x.b,ff:1})}catch(e){}}ptClose();$('sheet').hidden=true}})}
function ptLink(v){return 'https://pickleballsmashers.club/?pt='+v.id}
function ptMsg(v){return 'Join my Pickleball Smashers '+(v.d?'doubles':'singles')+' tournament! Code '+v.id+' · Tap to join: '+ptLink(v)}
function shareHtml(){return '<div style="margin:8px 0 0"><p style="margin:0 0 4px;font-weight:800">📤 Share the code</p><div style="display:flex;gap:6px;flex-wrap:wrap">'+[['wa','WhatsApp','background:#25D366;color:#fff'],['fb','Facebook','background:#1877F2;color:#fff'],['ms','Messenger','background:#0084FF;color:#fff'],['ig','Instagram','background:linear-gradient(45deg,#f58529,#dd2a7b,#8134af);color:#fff'],['sms','💬 Text',''],['cp','📋 Copy','']].map(([k,t,st])=>'<button class="btn" data-sh="'+k+'" style="flex:1;min-width:30%;font-size:15px;padding:8px 4px;white-space:nowrap;'+st+'">'+t+'</button>').join('')+(navigator.share?'<button class="btn gold" data-sh="more" style="flex:1 1 100%">📤 More apps…</button>':'')+'</div></div>'}
function shareBind(root,m,u,subj){if(!root)return;const E=encodeURIComponent,go=x=>{try{window.open(x,'_blank')||(location.href=x)}catch(e){location.href=x}};
  root.querySelectorAll('[data-sh]').forEach(b=>b.onclick=async()=>{const k=b.dataset.sh;
    if(k==='wa')go('https://wa.me/?text='+E(m));else if(k==='fb')go('https://www.facebook.com/sharer/sharer.php?u='+E(u)+'&quote='+E(m));
    else if(k==='ms'){if(/Android|iPhone|iPad/i.test(navigator.userAgent))location.href='fb-messenger://share/?link='+E(u);else go('https://www.facebook.com/sharer/sharer.php?u='+E(u)+'&quote='+E(m))}
    else if(k==='sms')location.href='sms:?&body='+E(m);else if(k==='ig'){try{await navigator.clipboard.writeText(m)}catch(e){}toast('MESSAGE COPIED · PASTE IT IN INSTAGRAM');setTimeout(()=>{if(/Android|iPhone|iPad/i.test(navigator.userAgent))location.href='instagram://direct-inbox';else go('https://www.instagram.com/direct/inbox/')},700)}
    else if(k==='more'){try{await navigator.share({title:'Pickleball Smashers',text:m,url:u})}catch(e){}}
    else{try{await navigator.clipboard.writeText(m);toast('CODE COPIED')}catch(e){toast('COPY FAILED')}}})}
const ptShareHtml=shareHtml;function ptShareBind(root){const v=PT.v;if(v)shareBind(root,ptMsg(v),ptLink(v),'Join my Pickleball Smashers tournament')}
function rmLink(c){return 'https://pickleballsmashers.club/?room='+c}
function rmMsg(c,d){return 'Join my Pickleball Smashers '+(d?'doubles':'singles')+' match! Code '+c+' · Tap to join: '+rmLink(c)}
function ptInviteStep(){sheet('👥 Invite friends',()=>{const v=PT.v;$('shB').innerHTML='<p style="margin:0 0 6px;font-size:13px;color:var(--soft)">Tap <b>Invite</b> — friends get a notification and join your tournament'+(v?' (code <b style="color:var(--gold)">'+v.id+'</b>)':'')+'. Empty spots get 🤖 bots.</p><div id="ptFr" class="list"><p style="margin:0;font-size:13px;color:var(--soft)">Loading your friends…</p></div>'+(v?ptShareHtml():'')+'<div class="row"><button class="btn gold" id="pisD">✅ Done · see teams</button></div>';$('pisD').onclick=()=>ptSheet();ptShareBind($('shB'));ptFrList()});window.__shBack=()=>ptSheet()}
async function ptFrList(){const C=window.CLOUD,v=PT.v;if(!v)return;const draw=()=>{const box=$('ptFr');if(!box||!PT.v)return;const F=PT.fr||[],inT=new Set();for(let i=0;i<PT.v.n;i++)ptMem(PT.v,i).forEach(x=>{if(x&&x.u)inT.add(String(x.u).split('-')[0])});
    box.innerHTML=PT.frErr?'<p style="margin:0;font-size:13px">Could not load friends. Share the code instead.</p>':F.length?F.map((f,i)=>{const joined=inT.has(String(f.uid).split('-')[0]),sent=(PT.sent||{})[f.uid];return '<div class="li"><div class="t"><b>'+H$(f.name||f.pid)+'</b><small>'+(isOn(f.lastSeen)?'🟢 Online':'Offline')+'</small></div>'+(joined?'<small style="color:#4ade80;font-weight:800">✅ Joined</small>':'<button data-fi="'+i+'"'+(sent?' disabled':'')+'>'+(sent?'Sent ✓':'Invite')+'</button>')+'</div>'}).join(''):'<p style="margin:0;font-size:13px;color:var(--soft)">No friends yet. Add friends from the 👥 button, or share the code.</p>';
    box.querySelectorAll('[data-fi]').forEach(x=>x.onclick=async()=>{const f=F[+x.dataset.fi],V=PT.v;if(!V)return;try{const R=await netRT(),sp=PT.sel;await R.set('invites/'+f.uid+'/'+V.id,{from:myId(),n:WAL.name||'Player',d:V.d?1:0,pt:1,e:sp?sp[0]:null,m:sp?sp[1]:null,t:Date.now()});(PT.sent=PT.sent||{})[f.uid]=1;x.textContent='Sent ✓';x.disabled=true;PT.sel=null;toast('INVITE SENT')}catch(e){toast('COULD NOT INVITE')}})};
  draw();if(PT.fr&&Date.now()-(PT.frT||0)<30000)return;PT.frT=Date.now();try{PT.fr=(await C.myFriends()).filter(f=>f.status==='ok'&&f.uid).sort((a,b)=>(isOn(b.lastSeen)?1:0)-(isOn(a.lastSeen)?1:0));PT.frErr=0}catch(e){PT.frErr=1}draw()}
async function ptInvite(ei,mi){const v=PT.v,C=window.CLOUD;if(!v)return;sheet('👥 Invite to tournament',()=>{$('shB').innerHTML='<p style="text-align:center">Loading your friends…</p>'});let F=[],err='';try{F=(await C.myFriends()).filter(f=>f.status==='ok'&&f.uid).sort((a,b)=>(isOn(b.lastSeen)?1:0)-(isOn(a.lastSeen)?1:0))}catch(e){err=e.message||'error'}if(!PT.v)return;
  sheet('👥 Invite to tournament',()=>{$('shB').innerHTML=(ei!=null&&v.host!==myId()?'<div class="row" style="margin:0 0 8px"><button class="btn dark" id="pmv">↔ Move me to this spot</button></div>':'')+'<p style="margin:0 0 6px;font-size:13px;color:var(--soft)">Friends get a notification right away. Or share the code <b>'+v.id+'</b>.</p>'+(F.length?'<div class="list">'+F.map((f,i)=>'<div class="li"><div class="t"><b>'+H$(f.name||f.pid)+'</b><small>'+(isOn(f.lastSeen)?'🟢 Online':'Offline')+'</small></div><button data-iv="'+i+'">Invite</button></div>').join('')+'</div>':(err?'<p>Could not load friends ('+H$(err)+'). Share the code instead.</p>':'<p>No friends yet. Add friends from the 👥 button.</p>'))+'<div class="row"><button class="btn gold" id="pbk">◀ Back</button></div>';
    if($('pmv'))$('pmv').onclick=async()=>{await ptMove(ei,mi);ptSheet()};
    window.__shBack=()=>ptSheet();$('shB').querySelectorAll('[data-iv]').forEach(x=>x.onclick=async()=>{const f=F[+x.dataset.iv];try{const R=await netRT();await R.set('invites/'+f.uid+'/'+v.id,{from:myId(),n:WAL.name||'Player',d:v.d?1:0,pt:1,e:ei??null,m:mi??null,t:Date.now()});x.textContent='Sent ✓';x.disabled=true}catch(e){toast('COULD NOT INVITE')}});$('pbk').onclick=ptSheet})}
function ptNewSheet(){let d=tFmt==='doubles'?1:0,n=4,to=WAL.tPts===11?11:7;sheet('🏆 Create a tournament',()=>{const seg=(id,L,cur)=>'<div class="seg" id="'+id+'">'+L.map(([v,t])=>'<button data-v="'+v+'" class="'+(v===cur?'on':'')+'">'+t+'</button>').join('')+'</div>';
  $('shB').innerHTML='<p style="margin:0 0 4px"><b>Type</b></p>'+seg('pnD',[[0,'Singles'],[1,'Doubles']],d)+'<p style="margin:8px 0 4px"><b>Size</b></p>'+seg('pnN',[[4,'4 '+(d?'teams':'players')],[8,'8 '+(d?'teams':'players')]],n)+'<p style="margin:8px 0 4px"><b>Points</b></p>'+seg('pnP',[[7,'7 · fast'],[11,'11']],to)+'<p style="font-size:13px;color:var(--soft)">Invite friends next. Empty spots are filled with 🤖 bots.</p><div class="row"><button class="btn gold" id="pnGo">Next: invite friends</button></div>';
  [['pnD',x=>d=x],['pnN',x=>n=x],['pnP',x=>to=x]].forEach(([id,f])=>$(id).querySelectorAll('button').forEach(bt=>bt.onclick=()=>{f(+bt.dataset.v);shRender()}));
  $('pnGo').onclick=()=>ptCreate(d,n,to)});window.__shBack=()=>tourSheet()}
function ptJoinSheet(){sheet('🎟️ Join a tournament',()=>{$('shB').innerHTML='<div class="fld"><label>Tournament code</label><input id="pjC" placeholder="T7K2QX" maxlength="7" style="text-transform:uppercase"></div><div class="row"><button class="btn gold" id="pjGo">Join</button></div>';$('pjGo').onclick=()=>ptJoin($('pjC').value)});window.__shBack=()=>tourSheet()}
let tDiv=0,tFmt='singles';
function tourSheet(){
  sheet('Tournament',()=>{$('shB').innerHTML='<div class="row" style="margin:0 0 8px;flex-wrap:wrap"><button class="btn gold" id="tPtN">🏆 Create with friends</button><button class="btn" id="tPtJ">🎟️ Join with code</button><button class="btn" id="tClan">⚔️ Clan challenge</button></div>'+(PT.v?'<div class="row" style="margin:0 0 8px"><button class="btn dark" id="tPtO">↩ Back to my tournament</button></div>':'')+'<p style="margin:6px 0 4px;font-weight:800">Or play vs the computer:</p><div class="seg">'+['singles','doubles'].map(f=>'<button data-f="'+f+'" class="'+(tFmt===f?'on':'')+'">'+f[0].toUpperCase()+f.slice(1)+'</button>').join('')+'</div><div class="list">'+
  '<p style="margin:8px 0 4px">Points to win (all 3 rounds)</p><div class="seg" id="tPts">'+[7,11].map(v=>'<button data-tp="'+v+'" class="'+((WAL.tPts===11?11:7)===v?'on':'')+'">'+v+' pts'+(v===7?' · fast':'')+'</button>').join('')+'</div>'+
  '<p style="margin:2px 0 6px">Win 3 matches in a row to take the trophy. Higher levels unlock as you level up.</p>'+DIVS.map((d,i)=>{const lk=lvlOf(WAL.xp)<d.lv;return '<button class="div'+(i===tDiv?' on':'')+'" data-d="'+i+'"'+(lk?' style="opacity:.55"':'')+'><div style="flex:1"><b>'+(lk?'🔒 ':'')+d.n+'</b><small>'+(lk?'Unlocks at level '+d.lv+' · ':'')+'Free entry · Winner '+przTxt(d.win)+' · Runner-up '+przTxt(d.ru)+'</small></div></button>'}).join('')+
  '</div><div class="row"><button class="btn gold" id="tGo">✅ Enter free</button></div><p style="font-size:12px;color:var(--soft);margin:2px 0">Free entry. Prizes are paid by the game.</p>';
  $('shB').querySelectorAll('[data-f]').forEach(x=>x.onclick=()=>{tFmt=x.dataset.f;shRender()});
  $('shB').querySelectorAll('[data-d]').forEach(x=>x.onclick=()=>{tDiv=+x.dataset.d;shRender()});
  $('tPts').querySelectorAll('[data-tp]').forEach(x=>x.onclick=()=>{WAL.tPts=+x.dataset.tp;saveW();shRender()});
  $('tGo').onclick=()=>startTour(tDiv,tFmt);$('tPtN').onclick=ptNewSheet;$('tPtJ').onclick=ptJoinSheet;$('tClan').onclick=()=>clubSheet('clash');if($('tPtO'))$('tPtO').onclick=()=>ptSheet()})}
function showBracket(){const T=TOUR,d=DIVS[T.di];sheet(d.n.split(' ')[0]+' '+(T.fmt==='doubles'?'Doubles':'Singles'),()=>{
  const R=T.rounds,nameOf=i=>H$(T.ents[i].n);
  const colH=r=>{const L=R[r]||[];if(!L.length)return '<div class="col">'+Array((8>>r)/2).fill('<div class="m"><div>&nbsp;</div><div>&nbsp;</div></div>').join('')+'</div>';
    let h='<div class="col">';for(let i=0;i<L.length;i+=2){const nx=R[r+1],w=nx?nx[i/2]:null;h+='<div class="m">'+[L[i],L[i+1]].map(e=>'<div class="'+(e===0?'you ':'')+(w==null?'':w===e?'w':'l')+'">'+nameOf(e)+'</div>').join('')+'</div>'}return h+'</div>'};
  const champ=R[3]?'<div class="champ">'+CUP.replace('<svg','<svg width="40" height="40"')+'<br>'+nameOf(R[3][0])+'</div>':'<div class="champ" style="opacity:.4">Champion</div>';
  const playing=!T.out&&!R[3];
  $('shB').innerHTML='<div class="brk"><div class="col" style="font:800 11px Nunito;color:var(--soft)">Quarter</div><div style="font:800 11px Nunito;color:var(--soft)">Semi</div><div style="font:800 11px Nunito;color:var(--soft)">Final</div><div></div>'+colH(0)+colH(1)+colH(2)+champ+'</div>'+
    (playing?'<div class="row"><button class="btn gold" id="bPlay">Play '+RN[T.round]+'</button></div>':'<div class="row"><button class="btn gold" id="bNew">New tournament</button></div>');
  if(playing)$('bPlay').onclick=tourMatch;else $('bNew').onclick=()=>{TOUR=null;tourSheet()}})}

$('hCoinP').onclick=()=>{backTo=null;need=0;store('coins')};$('hGemP').onclick=()=>{backTo=null;need=0;store('gems')};
applyAx();
$('vidB').onclick=vidSheet;$('frB').onclick=()=>friendsScr('friends');$('bellB').onclick=()=>bellSheet();$('wdCal').onclick=()=>calendarScr();$('wdSp').onclick=()=>seasonScr();$('wdQst').onclick=()=>questsScr('weekly');$('wdClan').onclick=()=>$('nGrp').click();$('wdLive').onclick=()=>liveList();$('wdDon').onclick=()=>donatePick();$('hTrB').onclick=()=>leagueSheet();setInterval(()=>{const m=$('home').hidden&&$('load').hidden&&state!=='menu';if(m!==document.body.classList.contains('inmatch')){document.body.classList.toggle('inmatch',m);orientFor(m);applyVol();setTimeout(size,60)}},250);$('sndB').onclick=e=>{e.stopPropagation();toggleSnd()};sndIcon();[['nxB',1],['mNext',1]].forEach(([id])=>{const b=$(id);if(b)b.onclick=e=>{e.stopPropagation();au();startMusic();if(!MUSON||WAL.snd===false){MUSON=true;WAL.snd=true;saveW();applyVol();sndIcon()}musNext(true);musSync()}});['musB','mMus'].forEach(id=>{const b=$(id);if(b)b.onclick=e=>{e.stopPropagation();toggleMus()}});if($('mSnd'))$('mSnd').onclick=e=>{e.stopPropagation();toggleSnd()};
$('shots2').addEventListener('click',e=>{const b=e.target.closest('button[data-s]');if(!b)return;shotSel2=b.dataset.s;[...$('shots2').querySelectorAll('button')].forEach(x=>x.classList.toggle('on',x===b))});
$('callbar').addEventListener('click',e=>{const b=e.target.closest('button[data-c]');if(!b||state!=='rally')return;if(b.dataset.c==='mine'){callMine='p';act.p.say={s:'I got it!',t:1.2}}else{callMine='p2';act.p.say={s:'You go!',t:1.2}}});
function statsSheet(){sheet('Your stats',()=>{const S=WAL.stats,tot=S.w+S.l,fav=Object.entries(S.by).sort((a,b)=>b[1]-a[1])[0];
  const row=(l,v)=>'<div class="li"><div class="t"><b>'+l+'</b></div><b style="font:22px Bangers,sans-serif;color:var(--gold)">'+v+'</b></div>';
  $('shB').innerHTML='<div class="list">'+row('Wins',S.w)+row('Losses',S.l)+row('Win rate',tot?Math.round(S.w/tot*100)+'%':'-')+row('Current streak',S.streak)+row('Best streak',S.best)+row('Smashes',S.smash)+row('Aces',S.aces)+row('Points won',S.pts)+row('Favorite player',fav?H$(fav[0]):'-')+row('Trophies',WAL.trophies.length)+'</div><div class="row"><button class="btn gold" id="toTeam">Edit name and team</button><button class="btn" id="toShare">📤 Share my card</button><button class="btn dark" id="toFr">👥 Friends</button><button class="btn dark" id="toTour">🧭 Game tour</button></div>';if($('toShare'))setTimeout(()=>{$('toShare').onclick=shareCard;$('toFr').onclick=()=>{$('sheet').hidden=true;friendsScr('friends')};$('toTour').onclick=()=>{$('sheet').hidden=true;showHome();setTimeout(()=>tourStart(true),400)}},0);
  $('toTeam').onclick=teamSheet})}
$('lBack').onclick=()=>{$('lootS').hidden=true;homeHud()};$('lMBox').onclick=chestPick;$('lMPad').onclick=()=>{$('lootS').hidden=true;shop('paddles')};$('lMSkin').onclick=()=>{$('lootS').hidden=true;shop('players')};
$('lMEmo').onclick=()=>{$('lootS').hidden=true;shop('chat')};$('lMBun').onclick=()=>{$('lootS').hidden=true;bundleShop()};$('lMFx').onclick=()=>fxShop();$('lO1').onclick=chestPick;$('lFree').onclick=()=>chestView('common',true);$('lO10').onclick=chestPick;$('lInfo').onclick=chestPick;$('lFeat').onclick=chestPick;
$('lCc').onclick=()=>chestView('common');$('lCr').onclick=()=>chestView('rare');$('lCe').onclick=()=>chestView('epic');$('lCl').onclick=()=>chestView('legendary');$('lPlusC').onclick=$('lPlusG').onclick=()=>{$('lootS').hidden=true;shop('gems')};
const SP_N=30,SP_XP=100;
const SPF=i=>(i+1)%10===0?{o:1}:(i+1)%5===0?{g:5}:{c:100+i*10},SPP=i=>i===SP_N-1?{leg:1}:(i+1)%3===0?{o:1}:{g:10};
const spDesc=r=>r.leg?'Legendary paddle':r.o?'Free open':r.g?r.g+' gems':r.c+' coins';
function spLv(){return Math.min(SP_N,Math.floor((WAL.sp.xp||0)/SP_XP))}
function spGive(r){if(r.c)earn(r.c);if(r.g)earn(0,r.g);if(r.o)WAL.freeOpen=(WAL.freeOpen||0)+1;if(r.leg){const L=PADS.filter(p=>p.r==='legendary'&&inLoot(p)&&!WAL.pads.includes(p.k));if(L.length)WAL.pads.push(pickR(L).k);else earn(0,50)}saveW()}
function passSheet(){WAL.sp=WAL.sp||{xp:0,f:[],p:[],paid:false};sheet('Season 1 Pass',()=>{const S=WAL.sp,lv=spLv(),into=(S.xp||0)%SP_XP;
  let h='<p>Play matches to earn pass XP ('+SP_XP+' XP per level). Free rewards for everyone, Premium rewards with the pass.</p><div class="pl"><b>Level '+lv+' / '+SP_N+'</b><div class="bar"><i style="width:'+(lv>=SP_N?100:into)+'%"></i></div></div>'+
   (S.paid?'<p style="color:var(--gold)">Premium unlocked</p>':'<div class="row"><button class="btn gold" id="spBuy">Unlock Premium · $4.99</button></div><p style="font-size:12px;color:var(--soft)">One-time purchase for Season 1. '+NOREF+'</p>')+'<div class="sp">';
  for(let i=0;i<SP_N;i++){const ok=lv>i,fc=S.f.includes(i),pc=S.p.includes(i),pr=SPP(i);
    h+='<div class="spr'+(ok?' ok':'')+'"><span class="spn">'+(i+1)+'</span><button data-spf="'+i+'"'+(ok&&!fc?'':' disabled')+'>'+(fc?'✓ ':'')+spDesc(SPF(i))+'</button><button class="prem" data-spp="'+i+'"'+(ok&&!pc&&S.paid?'':' disabled')+'>'+(pc?'✓ ':S.paid?'':'🔒 ')+spDesc(pr)+'</button></div>'}
  $('shB').innerHTML=h+'</div>';
  $('shB').querySelectorAll('[data-spf]').forEach(x=>x.onclick=()=>{const i=+x.dataset.spf;S.f.push(i);spGive(SPF(i));SFX.coin();shRender()});
  $('shB').querySelectorAll('[data-spp]').forEach(x=>x.onclick=()=>{const i=+x.dataset.spp;S.p.push(i);spGive(SPP(i));SFX.coin();shRender()});
  if(!S.paid)$('spBuy').onclick=()=>{if(kidBlock()||buyGate())return;S.paid=true;saveW();SFX.go();shRender();shMsg('Premium unlocked! (test purchase, no money charged)')}})}
$('qRew').onclick=seasonScr;
$('qDaily').onclick=calendarScr;$('qMis').onclick=()=>questsScr('daily');$('qShop').onclick=()=>{if(GCFG.offShop&&!IS_ADMIN)return toast('SHOP CLOSED FOR A MOMENT');shop()};$('nChar').onclick=chars;$('nPad').onclick=()=>shop('paddles');
$('nCourt').onclick=()=>shop('courts');$('nTeam').onclick=teamSheet;$('hProf').onclick=statsSheet;$('nTro').onclick=trophies;$('hGear').onclick=teamSheet;$('nHome').onclick=()=>{};
let invTab='players';
function inv(){sheet('Inventory',()=>{const b=$('shB');const tabs='<div class="tabs">'+[['players','Players'],['paddles','Paddles'],['courts','Courts'],['chat','Chat']].map(([k,l])=>'<button data-iv="'+k+'" class="'+(invTab===k?'on':'')+'">'+l+'</button>').join('')+'</div>';
  let body='';const emp=t=>'<p>You don\u2019t own any '+t+' yet. Get them in the Shop.</p>';
  if(invTab==='players')body=charCards(ALLPLAY().filter(c=>!c.prem||WAL.own.includes(c.key)));
  if(invTab==='paddles'){const L=PADS.filter(p=>WAL.pads.includes(p.k));body=L.length?'<p>Sell paddles you don\'t use for coins (40% of value). Sold by mistake? Tap Undo within 10 seconds. You can\'t sell the paddle you are using.</p>'+padCards(L).replace(/<\/button><\/div>/g,'</button></div>').replace(/data-buy="d:([^"]+)"([^>]*)>([^<]*)<\/button><\/div>/g,(m,k)=>m.replace(/<\/div>$/,'')+(WAL.pad===k?'<small class="jt">In use</small>':'<button class="sellb" data-sell="'+k+'">Sell · '+sellV(PADS.find(p=>p.k===k))+' coins</button>')+'</div>'):emp('paddles')}
  if(invTab==='courts')body='<div class="grid"><div class="it ct'+(WAL.court==='classic'?' on':'')+'"><img src="img/courtthumb_home.webp" style="width:100%;height:120px;object-fit:cover;border-radius:10px"><b>SWS Home Court</b><button data-buy="c:classic" class="'+(WAL.court==='classic'?'eq':'own')+'">'+(WAL.court==='classic'?'In use':'Use')+'</button></div></div>'+courtCards(COURTS.filter(c=>WAL.courts.includes(c.k)));
  if(invTab==='chat'){const L=CHATPK.filter(c=>WAL.chat.includes(c.k));body='<div class="list"><div class="li"><div class="t"><b>Basic lines</b><small>'+SAY.map(H$).join(' · ')+'</small></div></div>'+L.map(c=>'<div class="li"><div class="t"><b>'+c.n+'</b><small>'+c.lines.map(H$).join(' · ')+'</small></div></div>').join('')+'</div>'+(L.length?'':'<p>Buy funny, angry and Desi chat packs in the Shop.</p>')}
  b.innerHTML='<p>Only what you own. What you equip stays until you change it.</p>'+tabs+body;
  b.querySelectorAll('[data-iv]').forEach(x=>x.onclick=()=>{invTab=x.dataset.iv;shRender()})})}
$('nInv').onclick=inv;
/* ---- bundles: real items at 25% off, priced only on what the player does not own yet ---- */
const BUNDLES=[['Starter Bundle',['d:gold','t:funny']],['Power Bundle',['d:red','c:club']],['Court Bundle',['c:garden','t:desi']],['Talk Bundle',['t:funny','t:angry','t:desi','e:emo_funny']],['Royal Bundle',['d:royal','c:skyroof','e:emo_angry']]];
const bunItem=id=>{const t=id[0],k=id.slice(2),L={d:PADS,c:COURTS,t:CHATPK,e:EMO}[t],o=L.find(q=>q.k===k);if(!o)return null;const A=t==='d'?WAL.pads:t==='c'?WAL.courts:t==='t'?WAL.chat:(WAL.emo=WAL.emo||[]);return {n:o.n+(t==='d'?' paddle':t==='c'?' court':''),img:t==='d'?o.img:t==='c'?o.th:'',price:o.price||0,own:A.includes(k),give:()=>{if(!A.includes(k))A.push(k)}}};
function bundleShop(){if(GCFG.offShop&&!IS_ADMIN)return toast('SHOP CLOSED FOR A MOMENT');sheet('Bundles',()=>{const L=BUNDLES.map(([n,ids])=>{const it=ids.map(bunItem).filter(Boolean),left=it.filter(x=>!x.own),full=left.reduce((a,x)=>a+x.price,0);return {n,it,left,full,price:Math.round(full*.75/50)*50}});
  $('shB').innerHTML='<p>Get items together and save 25%. You only pay for what you do not have yet. You have '+(IS_ADMIN?'∞':WAL.coins.toLocaleString())+' coins.</p><div class="list">'+L.map((b,i)=>'<div class="li"><div class="t"><b>'+b.n+'</b><small>'+b.it.map(x=>(x.own?'✓ ':'')+H$(x.n)).join(' · ')+'</small>'+(b.left.length?'<small>Save '+(b.full-b.price).toLocaleString()+' coins</small>':'')+'</div><button data-bn="'+i+'"'+(b.left.length?'':' disabled')+'>'+(b.left.length?b.price.toLocaleString()+' coins':'Owned')+'</button></div>').join('')+'</div>';
  $('shB').querySelectorAll('[data-bn]').forEach(x=>x.onclick=()=>{const b=L[+x.dataset.bn];if(!b.left.length)return;if(WAL.coins<b.price)return needCoins(b.price-WAL.coins);WAL.coins-=b.price;b.left.forEach(q=>q.give());saveW();SFX.coin();try{buildChat()}catch(e){}shRender();shMsg(b.n+' unlocked!')})})}

let upTab='paddles',upF='all';
const STARS={common:2,rare:3,epic:4,legendary:5};
function upgrade(){sheet('Upgrade',()=>{const b=$('shB');
  const tabs='<div class="tabs"><button data-u="paddles" class="'+(upTab==='paddles'?'on':'')+'">Paddles</button><button data-u="skins" class="'+(upTab==='skins'?'on':'')+'">Players</button><button data-u="courts" class="'+(upTab==='courts'?'on':'')+'">Courts</button></div>';
  const bal='<p style="margin:0 0 8px"><span class="pill" style="display:inline-flex"><i class="coin"></i>'+(IS_ADMIN?'∞':WAL.coins.toLocaleString())+'</span></p>';
  let body='';
  if(upTab==='paddles'){const L=PADS.filter(p=>upF==='all'||p.t===upF),own=PADS.filter(p=>p.orig?WAL.pads.includes(p.k):WAL.pads.includes(p.k)).length;
    body='<div class="flt">'+[['all','All'],['power','Power'],['control','Control'],['spin','Spin'],['balanced','Balanced']].map(([k,l])=>'<button data-f="'+k+'" class="'+(upF===k?'on':'')+'">'+l+'</button>').join('')+'</div>'+
    '<p style="margin:0 0 8px">Owned: <b style="color:var(--gold)">'+own+' / '+PADS.length+'</b></p>'+padCards(L)}
  else if(upTab==='courts')body=courtCards();
  else body='<p>Owned: <b style="color:var(--gold)">'+ALLPLAY().filter(c=>!c.prem||WAL.own.includes(c.key)).length+' / '+ALLPLAY().length+'</b></p>'+charCards(ALLPLAY());
  b.innerHTML=tabs+bal+body;
  b.querySelectorAll('[data-u]').forEach(x=>x.onclick=()=>{upTab=x.dataset.u;shMsg('');shRender()});
  b.querySelectorAll('[data-f]').forEach(x=>x.onclick=()=>{upF=x.dataset.f;shRender()});
  b.querySelectorAll('button[data-p]').forEach(x=>x.onclick=()=>{const p=PADS.find(q=>q.k===x.dataset.p);
    if(!WAL.pads.includes(p.k)){if(WAL.coins<p.price)return needCoins(p.price-WAL.coins);WAL.coins-=p.price;WAL.pads.push(p.k)}
    WAL.pad=WAL.pad===p.k?'':p.k;saveW();shRender();shMsg(WAL.pad?p.n+' equipped!':'Paddle unequipped.')});
  b.querySelectorAll('button[data-s]').forEach(x=>x.onclick=()=>{const c=COUNTRY.find(q=>q.key===x.dataset.s);
    if(!WAL.own.includes(c.key)){if(WAL.coins<c.price)return needCoins(c.price-WAL.coins);WAL.coins-=c.price;WAL.own.push(c.key);syncCH()}
    WAL.pick=CH.indexOf(c);saveW();shRender();homeHud();shMsg('Playing as '+c.n+'!')})})}
$('nUp').onclick=upgrade;
let pvTimer=0,trialItem=null;
const STARS2={Starter:1,Country:3,Rare:3,Epic:4,Legendary:5};
function charCards(list){return '<div class="grid">'+list.map(c=>{const base=!c.prem,o=base||WAL.own.includes(c.key),use=me()===c,k=base?'b_'+c.n:c.key;
  return '<div class="it'+(use?' on':'')+'" style="--acc:'+c.acc+'"><span class="tag">'+(c.tag||'Starter')+'</span><img src="'+(c.face||c.ifc.src)+'" alt="" data-pv="p:'+k+'"><b>'+H$(c.n)+'</b><small>'+(c.poses?'Animated':'One pose')+'</small>'+
  '<button data-buy="p:'+k+'" class="'+(use?'eq':o?'own':'')+'"'+(c.soon?' disabled':'')+'>'+(c.soon?'Coming soon':use?'Playing':o?'Select':c.gp?c.gp+' gems':c.price.toLocaleString()+' coins')+'</button></div>'}).join('')+'</div>'}
function padCards(list){return '<div class="grid">'+list.slice().sort((x,y)=>STARS[y.r]-STARS[x.r]).map(p=>{const o=WAL.pads.includes(p.k),eq=WAL.pad===p.k;
  return '<div class="it pad2 r-'+p.r+'"><img src="'+p.img+'" alt="" loading="lazy" data-pv="d:'+p.k+'"><b>'+H$(p.n)+((WAL.plv&&WAL.plv[p.k]>1)?' <span style="color:var(--gold)">Lv '+WAL.plv[p.k]+'</span>':'')+'</b><span class="rt">'+p.r+'</span><span class="stars">'+'★'.repeat(STARS[p.r])+'</span><span class="typ">'+p.perk+'</span>'+(()=>{const j=juice(p),c=pjOf(p);return '<span class="jc"><i style="width:'+(j.sec/j.full*100)+'%;background:'+(j.ch?'#f0607a':j.sec/j.full<.25?'#f59e0b':'#22c55e')+'"></i></span><small class="jt">'+(j.ch?'Recharging · '+hm(j.left):'Juice '+hm(j.sec*1000)+' · '+c[0]+'h play, '+(c[1]>=60?c[1]/60+'h':c[1]+'m')+' recharge')+'</small>'+(o&&j.ch?'<button data-rc="'+p.k+'" class="own">Recharge now · '+c[2]+' gems</button>':'')})()+'<button data-buy="d:'+p.k+'" class="'+(eq?'eq':o?'own':'')+'"'+(p.chest&&!o?' disabled':'')+'>'+(eq?'Equipped':o?'Equip':p.chest?'Chest only':p.price.toLocaleString()+' coins')+'</button></div>'}).join('')+'</div>'}
function courtCards(list){return '<div class="grid">'+(list||COURTS).map(c=>{const o=WAL.courts.includes(c.k),use=WAL.court===c.k;return '<div class="it ct'+(use?' on':'')+'"><img src="'+c.th+'" alt="" data-pv="c:'+c.k+'"><b>'+c.n+'</b><small>'+(c.price>=3000?'Legendary':'Court')+'</small><button data-buy="c:'+c.k+'" class="'+(use?'eq':o?'own':'')+'">'+(use?'In use':o?'Use':c.price.toLocaleString()+' coins')+'</button></div>'}).join('')+'</div>'}
const ALLPLAY=()=>PREM.filter(c=>!c.country).concat(COUNTRY).filter(c=>!c.soon);
const findItem=(t,k)=>t==='p'?(k.startsWith('b_')?BASE.find(c=>'b_'+c.n===k):(PREM.find(c=>c.key===k)||COUNTRY.find(c=>c.key===k))):t==='d'?PADS.find(p=>p.k===k):COURTS.find(c=>c.k===k);
const owned=(t,k)=>t==='p'?(k.startsWith('b_')||WAL.own.includes(k)):t==='d'?WAL.pads.includes(k):WAL.courts.includes(k);
function buyItem(t,k,stay){const it=findItem(t,k);if(it.chest&&!owned(t,k))return shMsg('This paddle only comes from chests.');if(!owned(t,k)){if(it.gp){if(!IS_ADMIN&&WAL.gems<it.gp){shMsg('You need '+it.gp+' gems. You have '+WAL.gems+'.');return shop('gems')}if(!IS_ADMIN)WAL.gems-=it.gp;cstat('gemsOut',it.gp)}else{if(WAL.coins<it.price)return needCoins(it.price-WAL.coins);WAL.coins-=it.price}SFX.coin();
    if(t==='p'){WAL.own.push(k);syncCH()}else if(t==='d')WAL.pads.push(k);else WAL.courts.push(k)}
  if(t==='p')WAL.pick=CH.indexOf(it);else if(t==='d')WAL.pad=k;else WAL.court=k;saveW();homeHud();if(stay)shRender();else preview(t,k);shMsg(it.n+(t==='p'?' selected!':t==='d'?' equipped!':' is your court now!'))}
function bar(l,v,max){return '<div style="display:flex;align-items:center;gap:8px;margin:4px 0"><b style="width:70px;text-align:left;font:800 13px Nunito">'+l+'</b><div style="flex:1;height:12px;border-radius:9px;background:#0007;overflow:hidden;border:1px solid #000"><i style="display:block;height:100%;width:'+Math.min(100,v/max*100)+'%;background:linear-gradient(90deg,var(--gold2),var(--gold))"></i></div></div>'}
function preview(t,k){const it=findItem(t,k),o=owned(t,k),tried=WAL.tries&&WAL.tries[t+k]===localDay();
  sheet(it.n,()=>{let art='',info='';
    if(t==='p'){const fr=it.poses?it.poses.front.concat(it.poses.back).map(f=>f.img.src):[it.ifr.src];
      art='<div style="height:min(46vh,340px);display:grid;place-items:center;background:radial-gradient(#3a2a66,#140a2a);border-radius:16px;border:2px solid var(--line)"><img id="pvI" src="'+fr[0]+'" alt="" style="max-height:94%;max-width:94%"></div>';
      info='<p><span class="rt" style="background:var(--gold);color:#000;border-radius:999px;padding:1px 10px;font:900 11px Nunito">'+(it.tag||'Starter').toUpperCase()+'</span> '+(it.poses?'Watch: ready, running, forehand, backhand, front and back.':'Country player.')+'</p>';
      let i=0;if(fr.length>1)pvTimer=setInterval(()=>{const e=$('pvI');if(!e)return clearInterval(pvTimer);i=(i+1)%fr.length;e.src=fr[i]},550)}
    else if(t==='d'){art='<div style="height:min(40vh,300px);display:grid;place-items:center;background:radial-gradient(#3a2a66,#140a2a);border-radius:16px;border:2px solid var(--line)"><img src="'+it.img+'" alt="" style="max-height:92%"></div>';
      info='<p style="margin:8px 0 2px">'+(it.r||'').toUpperCase()+' · '+({power:'Power',control:'Control',spin:'Spin',balanced:'Balanced'}[it.t]||'')+'</p>'+bar('Power',it.pow,8)+bar('Reach',it.reach,.8)+'<p>'+it.perk+'</p>'}
    else{art='<img src="'+it.img+'" alt="" style="width:100%;max-height:52vh;object-fit:cover;object-position:center 60%;border-radius:16px;border:2px solid var(--line)">';info='<p>'+(it.price>=3000?'Legendary court':'Court')+'</p>'}
    const inUse=t==='p'?me()===it:t==='d'?WAL.pad===k:WAL.court===k;
    $('shB').innerHTML=art+info+'<div class="row"><button class="btn gold" id="pvBuy"'+(inUse?' disabled':'')+'>'+(inUse?'In use':o?(t==='p'?'Select':t==='d'?'Equip':'Use'):'Buy · '+(it.gp?it.gp+' gems':it.price.toLocaleString()+' coins'))+'</button>'+
      (o?'':'<button class="btn" id="pvTry"'+(tried?' disabled':'')+'>'+(tried?'Tried today':'Try it free')+'</button>')+'</div>'+(o?'':'<p style="font-size:12px;color:var(--soft)">Free try: one short practice match per item per day. No coins or XP.</p>');
    if(it.chest&&!owned(t,k)){$('pvBuy').disabled=true;$('pvBuy').textContent='Chest only';const tb=$('pvTry');if(tb)tb.remove();return}
    if(it.soon){$('pvBuy').disabled=true;$('pvBuy').textContent='Coming soon';const tb=$('pvTry');if(tb)tb.remove();return}
    if(!inUse)$('pvBuy').onclick=()=>buyItem(t,k);
    if(!o&&!tried)$('pvTry').onclick=()=>tryIt(t,k)})}
function tryIt(t,k){WAL.tries=WAL.tries||{};WAL.tries[t+k]=localDay();saveW();trialItem=[t,k];const it=findItem(t,k);
  const pool=shuffle(others([t==='p'?it:me()]));trialPad=t==='d'?k:'';trialCourt=t==='c'?k:'';
  startMatch({mode:'trial',p:t==='p'?it:me(),a:pool[0],st:ST[1],to:7,label:'Free try · practice'})}
$('shB').addEventListener('click',e=>{const bb=e.target.closest('[data-buy]');if(bb){const [t,k]=bb.dataset.buy.split(':');if(k==='classic'){WAL.court='classic';saveW();shRender();return}const it=findItem(t,k);if(it&&!it.soon)buyItem(t,k,true);return}const im=e.target.closest('[data-pv]');if(!im)return;const [t,k]=im.dataset.pv.split(':');preview(t,k)});
const weekKey=()=>{const d=new Date(),j=new Date(d.getFullYear(),0,1);return d.getFullYear()+'-w'+Math.floor(((d-j)/864e5+j.getDay())/7)};
function supSheet(){sheet('Supporter Club',()=>{const on=vipOn(),V=WAL.vip,cd=V.day!==localDay(),cw=V.week!==weekKey();
  $('shB').innerHTML='<p>Help keep Pickleball Smashers growing and get rewards every day.</p><div class="list">'+
   '<div class="li"><i class="coin"></i><div class="t"><b>50 coins every day</b><small>Open the game and tap Claim. Missed days are lost.</small></div>'+(on?'<button id="cD"'+(cd?'':' disabled')+'>'+(cd?'Claim':'Claimed')+'</button>':'')+'</div>'+
   '<div class="li"><i class="gem"></i><div class="t"><b>25 gems every week</b><small>Claim once each week.</small></div>'+(on?'<button id="cW"'+(cw?'':' disabled')+'>'+(cw?'Claim':'Claimed')+'</button>':'')+'</div>'+
   '<div class="li"><i class="gem"></i><div class="t"><b>1 free Common chest every day</b><small>Open it from the chest screen in the Shop.</small></div></div><div class="li"><span class="vip" style="margin:0">VIP</span><div class="t"><b>Gold VIP badge</b><small>Shown next to your name.</small></div></div></div>'+
   (on?'<p>'+(V.cancel?'Unsubscribed. Benefits last until ':'Subscribed. Renews on ')+new Date(V.until).toLocaleDateString()+'.</p><div class="row"><button class="btn '+(V.cancel?'gold':'dark')+'" id="mng">'+(V.cancel?'Subscribe again':'Unsubscribe')+'</button></div>':(IS_IOS_?'<p style="color:var(--soft)">The Supporter Club is not available on iPhone yet.</p>':'<div class="row"><button class="btn gold" id="jn">Subscribe · $2.99 / month</button></div>'))+
   '<p style="font-size:12px;color:var(--soft)">$2.99 per month, renews automatically until cancelled. Unsubscribe at least 24 hours before renewal to stop the next payment. '+NOREF+' '+payNote()+'</p>';
  if(!on&&$('jn'))$('jn').onclick=()=>{if(kidBlock())return;if(!canTestBuy()&&payReady())return realBuy('vip',$('jn'));if(buyGate())return;V.until=Date.now()+30*864e5;V.cancel=false;saveW();shRender();homeHud();shMsg('Welcome to the Supporter Club!')};
  if(on&&V.cancel&&!V.stripe)$('mng').onclick=()=>{V.cancel=false;saveW();shRender();shMsg('Subscribed again! Renews on '+new Date(V.until).toLocaleDateString()+'.')};
  else if(on&&V.stripe)$('mng').onclick=async()=>{const b=$('mng');b.disabled=true;try{const r=await window.CLOUD.pay('portal');location.href=r.url}catch(e){shMsg(e.message);b.disabled=false}};
  else if(on)$('mng').onclick=()=>sheet('Unsubscribe',()=>{$('shB').innerHTML='<p>Your Supporter Club is billed by Apple or Google. To unsubscribe, open your Apple or Google subscriptions and turn off Pickleball Smashers. You keep your benefits until the end of the month you paid for. No refund is given for the rest of the month.</p><div class="row"><button class="btn gold" id="mStore">Open subscriptions</button></div>'+(V.cancel?'':'<div class="row"><button class="btn dark" id="mCx">Unsubscribe now (test)</button></div>');
    $('mStore').onclick=()=>window.open(/iPhone|iPad|Mac/.test(navigator.userAgent)?'https://apps.apple.com/account/subscriptions':'https://play.google.com/store/account/subscriptions?package=com.sssglobalsupply.pickleballsmashers','_blank');
    if(!V.cancel)$('mCx').onclick=()=>{V.cancel=true;saveW();shRender();shMsg('Unsubscribed. Your benefits last until '+new Date(V.until).toLocaleDateString()+'.')}});
  if(on&&cd)$('cD').onclick=()=>{V.day=localDay();earn(50);shRender();shMsg('+50 coins!')};
  if(on&&cw)$('cW').onclick=()=>{V.week=weekKey();earn(0,25);shRender();shMsg('+25 gems!')}})}
let undoT=0;
document.addEventListener('click',e=>{const x=e.target.closest('[data-sell]');if(!x)return;e.stopPropagation();const p=PADS.find(q=>q.k===x.dataset.sell),v=sellV(p);if(WAL.pad===p.k)return;
  const back={lv:WAL.plv&&WAL.plv[p.k],ju:WAL.juice&&WAL.juice[p.k]};WAL.pads=WAL.pads.filter(k=>k!==p.k);if(WAL.plv)delete WAL.plv[p.k];if(WAL.juice)delete WAL.juice[p.k];earn(v);SFX.coin();saveW();homeHud();shRender();
  clearInterval(undoT);let bar=$('undoBar');if(!bar){bar=document.createElement('div');bar.id='undoBar';document.body.appendChild(bar)}let left=10;
  const draw=()=>{bar.innerHTML='<span>Sold '+H$(p.n)+' for '+v+' coins</span><button id="undoB">Undo ('+left+')</button>';$('undoB').onclick=()=>{clearInterval(undoT);bar.remove();
    if(WAL.coins<v)return toast('NOT ENOUGH COINS');WAL.coins-=v;WAL.pads.push(p.k);if(back.lv){WAL.plv=WAL.plv||{};WAL.plv[p.k]=back.lv}if(back.ju){WAL.juice=WAL.juice||{};WAL.juice[p.k]=back.ju}saveW();homeHud();if(!$('sheet').hidden)shRender();toast('UNDONE!')}};
  draw();undoT=setInterval(()=>{left--;if(left<=0){clearInterval(undoT);bar.remove()}else draw()},1000)},true);
$('qSup').onclick=supSheet;$('nSkill').onclick=()=>drillSheet();
$('nGrp').onclick=()=>clubSheet();$('nGchat').onclick=()=>globalChat('global');$('nRank').onclick=()=>clubSheet('clash');$('nDupr').onclick=()=>{const C=window.CLOUD;C.user?duprSheet():accountSheet()};
$('mStory').onclick=()=>{lvl=0;storyMatch()};$('mQuick').onclick=quickSheet;$('mTour').onclick=()=>{if(TOUR&&!TOUR.out&&!TOUR.rounds[3])showBracket();else tourSheet()};
$('mOnline').onclick=onlineSheet;

/* ---------- shots + chat ---------- */
function setShot(v){shotSel=v;[...$('shots').querySelectorAll('button[data-s]')].forEach(b=>b.classList.toggle('on',b.dataset.s===v))}
$('shots').addEventListener('click',e=>{const b=e.target.closest('button[data-s]');if(b)setShot(b.dataset.s)});
$('chatpal').innerHTML=SAY.map(s=>'<button>'+H$(s)+'</button>').join('');
$('chatB').onclick=()=>{$('chatpal').hidden=!$('chatpal').hidden};
$('chatpal').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.fm){$('chatpal').hidden=true;return gameMsg()}act.p.say=b.dataset.emo?{s:'',e:b.dataset.emo,t:2.4}:{s:b.textContent,t:2.2};$('chatpal').hidden=true;
  if(!human('a')&&Math.random()<.6)setTimeout(()=>{const o=pickR(ACT.filter(x=>team(x)==='a'));act[o].say={s:pickR(['Salaam!','GG!','Hehe!','Bring it!','Nice!']),t:2}},900)});

/* ---------- input ---------- */
const ptr={};
function setT(o,e){const r=cv.getBoundingClientRect(),u=unproj(e.clientX-r.left,e.clientY-r.top),P=act[o];if(mode==='online'&&ONL){if(ONL.role==='guest')netInput(o,u);if(ONL.role!=='host')return}P.hold=0;
  const off=e.pointerType==='mouse'?1:3.2;P.tx=clamp(u.x,-(HW+2),HW+2);P.ty=side(o)>0?clamp(u.y-off,.8,HL+2):clamp(u.y+off,-(HL+2),-.8)}
function aimAt(u){const s=side(srvId),sx=Math.sign(act[srvId].x||1);srvT={x:sx>0?clamp(u.x,-HW+.6,-.6):clamp(u.x,.6,HW-.6),y:s>0?clamp(u.y,-HL+.6,-KIT-.6):clamp(u.y,KIT+.6,HL-.6)}}
cv.addEventListener('pointerdown',e=>{const r=cv.getBoundingClientRect(),u=unproj(e.clientX-r.left,e.clientY-r.top);
  if(state==='serve'&&srvPh===3&&((human(srvId)&&!remoteO(srvId))||(mode==='online'&&ONL&&ONL.role==='guest'&&srvId===ONL.me))&&Math.sign(u.y)===-side(srvId)){ptr[e.pointerId]='aim';try{cv.setPointerCapture(e.pointerId)}catch(_){}aimAt(u);return}
  if(PRO()&&JE)return;
  if(PRO()&&JS.id==null&&(()=>{const c=jsC();return Math.hypot(e.clientX-c.x,e.clientY-c.y)<c.R*2.4})()&&!(state==='serve'&&srvPh===3&&srvId==='p')){ptr[e.pointerId]='js';try{cv.setPointerCapture(e.pointerId)}catch(_){}JS.id=e.pointerId;JS.R=Math.max(40,Math.min(W,H)*.1);JS.sx=e.clientX;JS.sy=e.clientY;JS.dx=JS.dy=0;$('chatpal').hidden=true;return}
  if(SWP()){ptr[e.pointerId]='sw';try{cv.setPointerCapture(e.pointerId)}catch(_){}swDown(e);$('chatpal').hidden=true;return}
  let o='p';if(mode==='2p'&&u.y<0)o='a';if(mode==='dbl2'&&u.x<0)o='p2';ptr[e.pointerId]=o;try{cv.setPointerCapture(e.pointerId)}catch(_){}
  if(false){const P=act[o];JOY[e.pointerId]={o,vel:1,bx:e.clientX,by:e.clientY,R:Math.max(34,Math.min(W,H)*.11),cx:e.clientX-r.left,cy:e.clientY-r.top,dx:0,dy:0};P.tx=P.x;P.ty=P.y}else setT(o,e);$('chatpal').hidden=true});
const JOY={};function joyMove(e){const J=JOY[e.pointerId];if(!J)return false;if(J.vel){velUpd(J,e);return true}const r=cv.getBoundingClientRect(),u=unproj(e.clientX-r.left,e.clientY-r.top),P=act[J.o];P.hold=0;const k=1.6;
  P.tx=clamp(J.x0+(u.x-J.u0.x)*k,-14,14);const ty=J.y0+(u.y-J.u0.y)*k;P.ty=side(J.o)>0?clamp(ty,.8,24):clamp(ty,-24,-.8);J.mx=e.clientX-r.left;J.my=e.clientY-r.top;return true}
document.addEventListener('pointerdown',e=>{const pd=e.target.closest&&e.target.closest('.jpad');if(pd){const b=pd.getBoundingClientRect();JOY[e.pointerId]={o:'p',pad:pd,bx:b.left+b.width/2,by:b.top+b.height/2,R:b.width/2,dx:0,dy:0};padUpd(e);try{pd.setPointerCapture(e.pointerId)}catch(_){}e.preventDefault();return}if(true)return;if(e.target.closest('button,input,textarea,select,a,#sheet,#artS,.ov,#chatpal'))return;
  if(!(state==='rally'||(state==='serve'&&srvPh!==3)||state==='pre'))return;const r=cv.getBoundingClientRect(),P=act.p;if(!P)return;JOY[e.pointerId]={o:'p',out:1,vel:1,bx:e.clientX,by:e.clientY,R:55,cx:e.clientX-r.left,cy:e.clientY-r.top,dx:0,dy:0};P.tx=P.x;P.ty=P.y});
document.addEventListener('pointermove',e=>{const J=JOY[e.pointerId];if(J&&J.pad)return padUpd(e);if(J&&J.out&&J.vel)return velUpd(J,e);if(!J||!J.out)return;const P=act[J.o];P.hold=0;const k=1.5;P.tx=clamp(J.x0+(e.clientX-J.sx)*28/W*k,-14,14);P.ty=clamp(J.y0+(e.clientY-J.sy)*50/H*k,.8,24)});
const joyEnd=e=>{const J=JOY[e.pointerId];if(!J)return;if(J.out&&J.vel){const P=act[J.o];if(P){P.tx=P.x;P.ty=P.y}delete JOY[e.pointerId];return}if(J.pad){J.pad.querySelector('i').style.transform='';const P=act[J.o];if(P){P.tx=P.x;P.ty=P.y}delete JOY[e.pointerId]}else if(J.out)delete JOY[e.pointerId]};document.addEventListener('pointerup',joyEnd);document.addEventListener('pointercancel',joyEnd);
function padUpd(e){const J=JOY[e.pointerId];let dx=e.clientX-J.bx,dy=e.clientY-J.by;const d=Math.hypot(dx,dy),m=J.R*.7;if(d>m){dx*=m/d;dy*=m/d}J.pad.querySelector('i').style.transform='translate('+dx+'px,'+dy+'px)';J.dx=dx/m;J.dy=dy/m}
function velUpd(J,e){let dx=e.clientX-J.bx,dy=e.clientY-J.by;const d=Math.hypot(dx,dy);if(d>J.R){dx*=J.R/d;dy*=J.R/d}J.dx=dx/J.R;J.dy=dy/J.R;const r=cv.getBoundingClientRect();J.mx=J.cx+dx;J.my=J.cy+dy}
let padT=0;function padTick(){const now=performance.now(),dt=Math.min(.05,(now-(padT||now))/1000)||.016;padT=now;
  for(const id in JOY){const J=JOY[id];if(!J.pad&&!J.vel)continue;const P=act[J.o];if(!P||!(state==='rally'||state==='serve'||state==='pre'))continue;if(state==='serve'&&srvPh===3)continue;
    const mag=Math.min(1,Math.hypot(J.dx,J.dy));P.hold=0;const t=mag<.12?0:(mag-.12)/.88,v=VMAX()*(.25+.75*t)*(t>0?1:0);J.vx=(J.vx||0)*.6+(t?J.dx/mag*v:0)*.4;J.vy=(J.vy||0)*.6+(t?J.dy/mag*v:0)*.4;
    if(Math.hypot(J.vx,J.vy)<.3){P.tx=P.x;P.ty=P.y;continue}const s=side(J.o)>0;P.tx=clamp(P.x+J.vx*dt,-(HW+1.5),HW+1.5);P.ty=s?clamp(P.y+J.vy*dt,1.2,HL+1.5):clamp(P.y+J.vy*dt,-(HL+1.5),-1.2)}}
const VMAX=()=>WAL.jspd==='slow'?20:WAL.jspd==='fast'?36:28;
function drawJoy(){for(const id in JOY){if(JOY[id].pad||JOY[id].out)continue;const J=JOY[id],R=J.R||Math.min(W,H)*.09;g.save();g.setTransform(dpr,0,0,dpr,0,0);g.globalAlpha=.55;g.strokeStyle='#fff';g.lineWidth=3;g.beginPath();g.arc(J.cx,J.cy,R,0,6.29);g.stroke();
  let dx=(J.mx==null?J.cx:J.mx)-J.cx,dy=(J.my==null?J.cy:J.my)-J.cy;const d=Math.hypot(dx,dy);if(d>R){dx*=R/d;dy*=R/d}g.fillStyle='#f5c518';g.beginPath();g.arc(J.cx+dx,J.cy+dy,R*.45,0,6.29);g.fill();g.restore()}}
cv.addEventListener('pointermove',e=>{if(ptr[e.pointerId]==='js'){JS.dx=e.clientX-JS.sx;JS.dy=e.clientY-JS.sy;return}if(ptr[e.pointerId]==='sw'){swMove(e);return}if(joyMove(e))return;if(ptr[e.pointerId]==='aim'){const r=cv.getBoundingClientRect();if(state==='serve'&&srvPh===3)aimAt(unproj(e.clientX-r.left,e.clientY-r.top));return}const o=ptr[e.pointerId]||(e.pointerType==='mouse'&&mode!=='2p'&&mode!=='dbl2'?'p':null);if(o)setT(o,e)});
const up=e=>{if(ptr[e.pointerId]==='js'){delete ptr[e.pointerId];JS.id=null;JS.dx=JS.dy=0;return}if(ptr[e.pointerId]==='sw'){delete ptr[e.pointerId];swUp();return}delete ptr[e.pointerId];const J=JOY[e.pointerId];if(J&&J.vel){const P=act[J.o];if(P){P.tx=P.x;P.ty=P.y}}delete JOY[e.pointerId]};cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
addEventListener('keydown',e=>{if(e.target.tagName==='INPUT')return;if((e.key===' '||e.key==='Enter')&&!$('srvB').hidden&&state==='serve'){e.preventDefault();srvPress();return}const n='12345'.indexOf(e.key);if(n>=0)setShot(['auto','dink','drive','smash','lob'][n]);keys[e.key.toLowerCase()]=1;if(e.key.startsWith('Arrow'))e.preventDefault()});
addEventListener('keyup',e=>{keys[e.key.toLowerCase()]=0});
function keyMove(P,l,r,u,d,dt,lo,hi){if(keys[l])P.tx=clamp(P.tx-28*dt,-14,14);if(keys[r])P.tx=clamp(P.tx+28*dt,-14,14);if(keys[u])P.ty=clamp(P.ty-28*dt,lo,hi);if(keys[d])P.ty=clamp(P.ty+28*dt,lo,hi)}
function moveHuman(P,dt){const dx=P.tx-P.x,dy=P.ty-P.y,d=Math.hypot(dx,dy),mx=46*dt,k=d>mx?mx/d:1,nx=P.x+dx*k,ny=P.y+dy*k;
  P.vx=P.vx*.6+((nx-P.x)/dt)*.4;P.vy=P.vy*.6+((ny-P.y)/dt)*.4;P.x=nx;P.y=ny}

/* ---------- online: each player owns their own hits ---------- */
function gPoint(w,msg){if(mode==='online'&&ONL&&ONL.role==='host'&&ACT.some(o=>remoteO(o)&&team(o)===other(last))){if(!PEND){const r=Math.max(150,...Object.values(GRTT).map(x=>+x||0));PEND={w,msg,at:performance.now(),g:clamp(r*.6+120,200,450)}}return}return point(w,msg)}
function bnc(b){const sp=b.spin||0;if(sp>0){b.vz*=-.5;b.vx*=.9;b.vy*=.9}else if(sp<0){b.vz*=-.46;b.vx*=.66;b.vy*=.66}else{b.vz*=-.54;b.vx*=.82;b.vy*=.82}}
function ballAdv(b,t){let k=0;while(t>1e-4&&k<60){const h=Math.min(t,1/120);b.vz-=G*h;b.x+=b.vx*h;b.y+=b.vy*h;b.z+=b.vz*h;if(b.z<=0&&b.vz<0){const iv=Math.abs(b.vz);b.z=0;bnc(b);b.bo=(b.bo||0)+1;if(b===ball)bMark(b.x,b.y,iv)}t-=h;k++}return b}
function hostHit(o,i){if(!i||!ONL||!(+i.n>(HITN[o]||0)))return;HITN[o]=+i.n;if(state!=='rally')return;
  if(i.kf){PEND=null;return point(other(team(o)),'KITCHEN FAULT!')}
  if(last===team(o))return;PEND=null;const P=act[o];if(i.px!=null){P.x=+i.px;P.y=+i.py}
  const b=ballAdv({x:+i.x,y:+i.y,z:+i.z,vx:+i.vx,vy:+i.vy,vz:+i.vz},clamp((Date.now()-(+i.ht||Date.now()))/1000,0,.35));
  ball.x=b.x;ball.y=b.y;ball.z=b.z;ball.vx=b.vx;ball.vy=b.vy;ball.vz=b.vz;shotNo++;HN++;last=team(o);LASTO=o;bounces=b.bo||0;crossed=false;if(callMine&&team(callMine)===team(o))callMine='';P.shotR=!!i.sr;P.sw=1;try{fxHit(o)}catch(e){}hitFx(+i.sp||20,!!i.lob)}
/* guest side: real-time ball + local hits */
const GS={hn:-1,my:0,myAt:0,ls:'p',sn:0,bo:0,cr:0,off:null,rtt:200,seq:0,lastHit:0};
function gHostNow(){return GS.off==null?Date.now():Date.now()-GS.off}
function gSnap(v,arr){if(v.ak&&ONL&&v.ak[ONL.me]&&v.ak[ONL.me]!==GS.ak){GS.ak=v.ak[ONL.me];const r=arr-(+v.ak[ONL.me])-30;if(r>10&&r<3000)GS.rtt=GS.rtt*.8+r*.2}
  const o=arr-v.t-GS.rtt/2;GS.off=GS.off==null?o:(o<GS.off?GS.off*.5+o*.5:GS.off+(o-GS.off)*.05)}
function gBall(L,dt){const me_=ONL.me;
  if(GS.my&&(L.hn>=GS.my||Date.now()-GS.myAt>1500))GS.my=0;
  if(L.st!=='rally'||!L.bv){GS.hn=L.hn??-1;return false}
  if(!GS.my){const b=ballAdv({x:L.b[0],y:L.b[1],z:L.b[2],vx:L.bv[0],vy:L.bv[1],vz:L.bv[2],bo:L.bo||0},clamp((gHostNow()-L.t)/1000,0,.5));
    if(L.hn!==GS.hn||state!=='rally'){const far=state!=='rally'||Math.hypot(b.x-ball.x,b.y-ball.y,b.z-ball.z)>9;if(far){ball.x=b.x;ball.y=b.y;ball.z=b.z}else GS.ct=performance.now();ball.vx=b.vx;ball.vy=b.vy;ball.vz=b.vz;GS.bo=b.bo;GS.hn=L.hn;GS.ls=L.ls;GS.sn=L.sn}
    else{ballAdv(ball,dt);const ex=b.x-ball.x,ey=b.y-ball.y,ez=b.z-ball.z,cat=performance.now()-(GS.ct||0)<250;if(Math.hypot(ex,ey,ez)>(cat?9:3)){ball.x=b.x;ball.y=b.y;ball.z=b.z}else{const k=Math.min(1,dt*(cat?14:10));ball.x+=ex*k;ball.y+=ey*k;ball.z+=ez*k}ball.vx=b.vx;ball.vy=b.vy;ball.vz=b.vz;GS.bo=Math.max(GS.bo,b.bo)}}
  else{const pb=ball.bo||0;ballAdv(ball,dt);if((ball.bo||0)>pb)GS.bo++}
  return true}
function gMove(P,dt,L){const o=ONL.me;if(PRO()&&L.st==='rally')return jsMove(o,dt);if(SWP()&&L.st==='rally'){const sl=last,sb=bounces,sc=callMine;last=GS.ls;bounces=GS.bo;callMine='';try{swAuto(o,dt)}finally{last=sl;bounces=sb;callMine=sc}return}moveHuman(P,dt)}
function gTryHit(){const o=ONL.me,P=act[o];if(!P||GS.my||GS.ls===team(o)||ball.z>=5.5||Date.now()-GS.lastHit<300)return;const hx=ball.x-P.x,hy=ball.y-P.y,d2=hx*hx+hy*hy;
  let sq=null;if(SWP()){const q=SW.q,R=REACH+padReach();if(!q||performance.now()-(q.pt||0)>750||d2>=R*R*1.8)return;sq=q}else if(d2>=REACH*REACH)return;
  if(GS.sn<=2&&GS.bo===0){if(!P.lbT||clock-P.lbT>2){P.lbT=clock;P.say={s:'Let it bounce!',t:1}}return}SW.q=null;
  GS.lastHit=Date.now();const n=++GS.seq,base={n,px:+P.x.toFixed(2),py:+P.y.toFixed(2),ht:Math.round(gHostNow())};
  if(GS.bo===0&&Math.abs(P.y)<KIT){GS.ls=team(o);gSend(Object.assign(base,{kf:1}));return}
  const s=side(o),rel=(ball.x-P.x)/REACH,fwd=-s*(P.vy||0),near=Math.abs(P.y)<10;let tx=clamp((P.vx||0)*.22+rel*4+rand(-1,1),-13,13),ty,sp,lob=false;let m=shotSel||'auto';if(m==='auto')m=(ball.z>4.2&&!near)?'smash':near?'dink':fwd>12?'smash':'drive';
  if(m==='dink'){ty=-s*rand(3,6.5);sp=12;tx=clamp(tx,-9,9)}else if(m==='drive'){ty=-s*rand(11,19.5);sp=fwd>12?31:27}else if(m==='smash'){ty=-s*rand(13,21);sp=near?34:38}else{ty=-s*rand(17,21.5);sp=17;lob=true}
  if(sq){const r=swShot(o,sq,d2);tx=r.tx;ty=r.ty;sp=r.sp;lob=r.lob;addFx('txt',r.tq);if(r.ok){try{addFx('burst')}catch(e){}}}
  shoot(o,tx,ty,sp);ball.bo=0;hitFx(sp,lob);GS.ls=team(o);GS.sn++;GS.bo=0;GS.my=(GS.hn<0?0:GS.hn)+1;GS.myAt=Date.now();
  gSend(Object.assign(base,{x:+ball.x.toFixed(3),y:+ball.y.toFixed(3),z:+ball.z.toFixed(3),vx:+ball.vx.toFixed(3),vy:+ball.vy.toFixed(3),vz:+ball.vz.toFixed(3),sp,lob:lob?1:0,sr:P.shotR?1:0}))}
function gSend(h){const code=ONL&&ONL.code;if(!code)return;fastSend({k:'H',o:ONL.me,h});netRT().then(R=>R.set('rooms/'+code+'/inp/'+ONL.me+'/h',h)).catch(()=>{})}

/* ---------- swipe controls: player runs by itself, you swipe to hit ---------- */
try{const m=location.search.match(/[?&]ctrl=(easy|pro|classic)/);if(m){WAL.ctrl=m[1];saveW()}if(/[?&]swipe=1/.test(location.search)){WAL.ctrl='easy';saveW()}if(/[?&]swipe=0/.test(location.search)){WAL.ctrl='classic';saveW()}}catch(e){}
const CTRL=()=>WAL.ctrl||(WAL.swipe?'easy':'classic');
const ME=()=>mode==='online'&&ONL&&ONL.me?ONL.me:'p';const SWP=()=>CTRL()!=='classic'&&!['2p','dbl2','drill'].includes(mode)&&!(mode==='online'&&(!ONL||ONL.role==='spec'));
const PRO=()=>SWP()&&CTRL()==='pro';
const JS={id:null,bx:0,by:0,dx:0,dy:0,R:60};
function jsSide(x){const left=x<W/2;return WAL.lefty?!left:left}
let JE=false;
addEventListener('pointerdown',e=>{try{if(e.target===cv||!PRO()||JE||JS.id!=null||!['rally','serve','point'].includes(state))return;if(e.target.closest&&e.target.closest('button,input,.sheet,#sheet'))return;const c=jsC();if(Math.hypot(e.clientX-c.x,e.clientY-c.y)>c.R*2.4)return;JS.id=e.pointerId;JS.ext=1;JS.sx=e.clientX;JS.sy=e.clientY;JS.dx=JS.dy=0;e.preventDefault()}catch(_){}},{passive:false});
addEventListener('pointermove',e=>{if(JS.ext&&e.pointerId===JS.id){JS.dx=e.clientX-JS.sx;JS.dy=e.clientY-JS.sy}});
['pointerup','pointercancel'].forEach(t=>addEventListener(t,e=>{if(JS.ext&&e.pointerId===JS.id){JS.id=null;JS.ext=0;JS.dx=JS.dy=0}}));
/* swipe anywhere on screen (also below/next to the court), not only on the court picture */
const SWX={id:null};
addEventListener('pointerdown',e=>{try{if(e.target===cv||!SWP()||!$('home')||!$('home').hidden||!['rally','serve','point'].includes(state)||SWX.id!=null)return;if(e.target.closest&&e.target.closest('button,input,textarea,select,a,label,#sheet,.sheet,#chatpal,#wch,#rulesP,#ctlB,#joyMv,#shB,.ov'))return;if(PRO()){if(JS.id===e.pointerId)return;const c=jsC();if(Math.hypot(e.clientX-c.x,e.clientY-c.y)<c.R*2.4)return}SWX.id=e.pointerId;swDown(e)}catch(_){}});
addEventListener('pointermove',e=>{if(SWX.id!=null&&e.pointerId===SWX.id)swMove(e)});
['pointerup','pointercancel'].forEach(t=>addEventListener(t,e=>{if(SWX.id!=null&&e.pointerId===SWX.id){SWX.id=null;swUp()}}));function jsC(){const R=38,jp=WAL.joyPos;if(jp)return {x:clamp(jp.x*innerWidth,R+4,innerWidth-R-4),y:clamp(jp.y*innerHeight,R+4,innerHeight-R-4),R};const r=cv.getBoundingClientRect();return {x:WAL.lefty?r.right-R-12:r.left+R+12,y:Math.min(innerHeight-R-6,r.bottom-R+12),R}}
function jsLvl(m){return m<.35?['WALK','#4ade80',.55]:m<.72?['JOG','#fde047',1]:['RUN','#f87171',1.45]}
function jsMove(o,dt){const P=act[o],s=side(o);if(JS.id==null){P.vx=0;P.vy=0;P.tx=P.x;P.ty=P.y;return}const d=Math.hypot(JS.dx,JS.dy),m=Math.min(1,d/JS.R);if(m<.12){P.vx=0;P.vy=0;P.tx=P.x;P.ty=P.y;return}
  const L=jsLvl(m),sp=(P.st&&P.st.sp||20)*L[2],ux=JS.dx/d,uy=JS.dy/d,c=proj(P.x,P.y),c2=proj(P.x+1,P.y),c3=proj(P.x,P.y+1);
  const kx=(c2.x-c.x)||1,ky=(c3.y-c.y)||1,vx=ux/Math.abs(kx)*Math.sign(kx),vy=uy/Math.abs(ky)*Math.sign(ky),vn=Math.hypot(vx,vy)||1;
  const nx=clamp(P.x+vx/vn*sp*dt,-14,14),ny=s>0?clamp(P.y+vy/vn*sp*dt,.8,24):clamp(P.y+vy/vn*sp*dt,-24,-.8);P.vx=(nx-P.x)/dt;P.vy=(ny-P.y)/dt;P.x=P.tx=nx;P.y=P.ty=ny}
function ctlTip(){const b=$('ctlB');if(!b||b.hidden)return;let t=$('ctlTip');if(!t){t=document.createElement('div');t.id='ctlTip';document.body.appendChild(t)}t.textContent={pro:'Joystick to move · swipe to hit',easy:'Auto run · swipe to hit',classic:'Drag to move · auto hit'}[CTRL()];const r=b.getBoundingClientRect();t.style.top=(r.bottom+5)+'px';t.style.right=(innerWidth-r.right)+'px';t.hidden=false;t.classList.remove('fade');void t.offsetWidth;t.classList.add('fade');clearTimeout(ctlTip.tm);ctlTip.tm=setTimeout(()=>t.hidden=true,3500)}
function ctlBtn(){let b=$('ctlB');const on=!['2p','dbl2','drill'].includes(mode)&&!(mode==='online'&&(!ONL||ONL.role==='spec'))&&$('home')&&$('home').hidden&&$('load').hidden&&state!=='over'&&state!=='pre'&&state!=='menu';if(!on){if(b)b.hidden=true;const tp=$('ctlTip');if(tp)tp.hidden=true;ctlBtn.was=0;return}
  if(!ctlBtn.was){ctlBtn.was=1;if(mode!=='tut')setTimeout(ctlTip,400)}
  if(!b){b=document.createElement('div');b.id='ctlB';b.innerHTML=[['pro','🕹️','Pro'],['easy','🤖','Easy'],['classic','✋','Classic']].map(([k,i,n])=>'<button data-cm="'+k+'">'+i+' '+n+'</button>').join('');b.querySelectorAll('[data-cm]').forEach(x=>x.onclick=e=>{e.stopPropagation();if(CTRL()===x.dataset.cm)return;WAL.ctrl=x.dataset.cm;saveW();JS.id=null;ctlTip()});document.body.appendChild(b)}
  const m=$('mMus')||$('mSnd'),mr=m&&m.offsetParent?m.getBoundingClientRect():null,r=cv.getBoundingClientRect();b.hidden=false;b.style.top=((mr?mr.bottom:r.top+60)+8)+'px';b.style.right=(innerWidth-(mr?Math.max(mr.right,($('mNext')||m).getBoundingClientRect().right):r.right-8))+'px';
  b.querySelectorAll('[data-cm]').forEach(x=>x.classList.toggle('on',x.dataset.cm===CTRL()))}
function arenaBg(){let b=$('arenaBg');const on=$('home')&&$('home').hidden&&CI&&CI.img;if(!b){b=document.createElement('div');b.id='arenaBg';document.body.prepend(b)}if(!on){b.hidden=true;return}b.hidden=false;
  const r=cv.getBoundingClientRect(),k=Math.max(1.08,innerWidth/r.width*1.02,innerHeight/r.height*1.02),w=r.width*k,h=r.height*k,x=r.left+r.width/2-w/2,y=r.top+r.height/2-h/2,key=CI.img+'|'+Math.round(w)+'|'+Math.round(x)+'|'+Math.round(y);
  if(b.dataset.k!==key){b.dataset.k=key;b.style.backgroundImage='url('+CI.img+')';b.style.backgroundSize=w+'px '+h+'px';b.style.backgroundPosition=x+'px '+y+'px'}}
setInterval(()=>{try{if($('home')&&!$('home').hidden){const b=$('ctlB');if(b)b.hidden=true;const j=$('joyUI');if(j)j.hidden=true;const m=$('joyMv');if(m)m.hidden=true}}catch(e){}},300);
const MH={t:0,inR:0,mv:0,lx:0,ly:0};function modeHint(m){if(Date.now()-MH.t<7000||mode==='online')return;MH.t=Date.now();note(m,3200)}
const GST=()=>mode==='online'&&ONL&&ONL.role==='guest';
function oppTurn(o){return GST()?GS.ls!==team(o):last!==team(o)}
function mustBnow(){return GST()?(GS.sn<=2&&GS.bo===0):(shotNo<=2&&bounces===0)}
function hitSoon(o){const P=act[o];if(!P||state!=='rally'||!oppTurn(o)||ball.z>=5.5)return false;const R=REACH+padReach(),hx=ball.x-P.x,hy=ball.y-P.y,d=Math.hypot(hx,hy);if(d<R*1.15)return true;const b0=GST()?GS.bo:bounces,b={x:ball.x,y:ball.y,z:ball.z,vx:ball.vx,vy:ball.vy,vz:ball.vz,spin:ball.spin||0,bo:0};for(let k=0;k<12;k++){ballAdv(b,.05);if(b0+b.bo>=2||Math.abs(b.y)>27)return false;if(b.z<5.5&&Math.hypot(b.x-P.x,b.y-P.y)<R*1.3)return true}return false}
function mhTrack(){if(!$('home')||!$('home').hidden||state!=='rally'){MH.inR=0;MH.mv=0;return}const P=act[ME()];if(!P)return;MH.mv+=Math.hypot(P.x-MH.lx,P.y-MH.ly);MH.lx=P.x;MH.ly=P.y;if(oppTurn(ME())){try{if(hitSoon(ME()))MH.inR=1}catch(e){}}else MH.inR=0}
setInterval(()=>{try{mhTrack()}catch(e){}},100);
setInterval(()=>{try{const rp=$('rulesP');if(rp){const rd=$('ready'),busy=(rd&&!rd.hidden)||!!$('toss');rp.style.visibility=busy?'hidden':'';if(!busy){let y=0;for(const id of ['ctlTip','ctlB']){const e=$(id);if(e&&!e.hidden){const r=e.getBoundingClientRect();if(r.height)y=Math.max(y,r.bottom)}}if(y){const t=Math.round(y+18)+'px';if(rp.style.top!==t){rp.style.top=t;rp.style.transform='none'}}}}}catch(e){}},150);
function swZone(){let z=$('swZ');const on=SWP()&&$('home')&&$('home').hidden&&['rally','serve','point'].includes(state);if(!on){if(z)z.hidden=true;return}
  if(!z){z=document.createElement('div');z.id='swZ';z.innerHTML='<b>🏓</b><span>⇡ SWIPE</span>';document.body.appendChild(z)}const r=cv.getBoundingClientRect(),S=76;z.hidden=false;z.style.width=z.style.height=S+'px';z.style.left=(WAL.lefty?r.left+12:r.right-S-12)+'px';z.style.top=Math.min(innerHeight-S-6,r.bottom-S+12)+'px';
  let inR=false;try{inR=hitSoon(ME())}catch(e){}z.classList.toggle('go',inR)}
function drawJoyUI(){try{swZone()}catch(e){}{const b=$('arenaBg');if(b)b.hidden=true}try{ctlBtn()}catch(e){}{const want=PRO()&&state!=='over'&&state!=='pre'||(PRO()&&state==='pre');if(!!size.pro!==want){size.pro=want;try{size()}catch(e){}}}let el=$('joyUI');const on=PRO()&&(state==='rally'||state==='serve'||state==='point'||JE);let mv=$('joyMv');{const ab=$('admB');if(ab)ab.hidden=!!($('home')&&$('home').hidden);const ta=(on||(SWP()&&$('home')&&$('home').hidden&&['rally','serve','point'].includes(state)))?'none':'';if(document.body.style.touchAction!==ta){document.body.style.touchAction=ta;document.documentElement.style.touchAction=ta}}if(!on){if(el)el.hidden=true;if(mv)mv.hidden=true;return}
  if(!el){el=document.createElement('div');el.id='joyUI';el.innerHTML='<b></b><i></i><span></span>';document.body.appendChild(el);
    el.addEventListener('pointerdown',e=>{if(!JE)return;e.preventDefault();e.stopPropagation();el.setPointerCapture(e.pointerId);el.dataset.drag='1'});
    el.addEventListener('pointermove',e=>{if(!JE||!el.dataset.drag)return;WAL.joyPos={x:e.clientX/innerWidth,y:e.clientY/innerHeight}});
    const end=()=>{if(el.dataset.drag){delete el.dataset.drag;saveW()}};el.addEventListener('pointerup',end);el.addEventListener('pointercancel',end)}
  if(!mv){mv=document.createElement('button');mv.id='joyMv';mv.onclick=e=>{e.stopPropagation();JE=!JE;JS.id=null;if(!JE){saveW();note('✅ Joystick saved here',1500)}else note('✋ Drag the joystick anywhere, then tap ✅',2500)};document.body.appendChild(mv)}
  const c=jsC(),R=c.R;JS.R=R;el.hidden=false;el.style.width=el.style.height=R*2+'px';el.style.left=(c.x-R)+'px';el.style.top=(c.y-R)+'px';el.style.pointerEvents=JE?'auto':'none';el.style.borderStyle=JE?'dashed':'solid';
  mv.hidden=false;mv.textContent=JE?'✅':'✋';mv.style.left=(c.x+R*.55)+'px';mv.style.top=(c.y-R-14)+'px';
  const d=Math.hypot(JS.dx,JS.dy),m=JS.id==null?0:Math.min(1,d/R),L=jsLvl(m),k=d>R?R/d:1,act_=m>=.12;
  el.style.opacity=JE?1:JS.id==null?.55:.95;el.style.borderColor=JE?'#fde047':act_?L[1]:'#ffffff88';el.style.boxShadow=JE?'0 0 16px #fde047':act_?'0 0 14px '+L[1]:'none';
  const kn=el.children[0];kn.style.transform='translate('+(JS.id==null?0:JS.dx*k)+'px,'+(JS.id==null?0:JS.dy*k)+'px)';kn.style.background=act_?L[1]:'#ffffffcc';
  const lb=el.children[2];lb.textContent=JE?T('DRAG ME'):act_?T(L[0]):'';lb.style.color=JE?'#fde047':L[1]}
const SW={pts:[],trail:[],q:null,lbl:null};
function swSpd(v){return v<.45?'#ffffff':v<.9?'#fde047':v<1.5?'#4ade80':'#f87171'}
function swDown(e){const r=cv.getBoundingClientRect();SW.pts=[{x:e.clientX-r.left,y:e.clientY-r.top,t:performance.now()}]}
function swMove(e){if(!SW.pts.length)return;const r=cv.getBoundingClientRect(),q={x:e.clientX-r.left,y:e.clientY-r.top,t:performance.now()},a=SW.pts[SW.pts.length-1],v=Math.hypot(q.x-a.x,q.y-a.y)/Math.max(1,q.t-a.t);SW.pts.push(q);SW.trail.push({x:q.x,y:q.y,px:a.x,py:a.y,c:swSpd(v),w:3+Math.min(9,v*5),t:1});if(SW.trail.length>60)SW.trail.shift()}
function swUp(){const P=SW.pts;SW.pts=[];const tap=()=>{if(state==='rally')modeHint(PRO()?'🕹️ You picked PRO: move with the joystick (bottom left), SWIPE UP to hit. Tapping does nothing.':'🤖 You picked EASY: no need to tap or drag, just SWIPE UP to hit.')};if(P.length<2)return tap();const a=P[0],b=P[P.length-1],dx=b.x-a.x,dy=b.y-a.y,len=Math.hypot(dx,dy);if(len<25)return tap();
  const k=P.findIndex(p=>b.t-p.t<=90),c=P[Math.max(0,k-1)],pv=Math.hypot(b.x-c.x,b.y-c.y)/Math.max(16,b.t-c.t),v=Math.max(pv,len/Math.max(30,b.t-a.t));
  let m=v<.75?(len>150?'lob':'dink'):v<1.55?'drive':'smash';
  if(state==='serve'&&srvPh===3&&srvId===ME()&&!$('srvB').hidden){try{srvPress()}catch(e){}return}
  SW.q={dx,dy,len,v,m,t:clock,pt:performance.now()};SW.lbl={m,x:b.x,y:b.y,t:1,c:swSpd(v)}}
function swSpot(o){const P=act[o],s=side(o),b0=bounces,b={x:ball.x,y:ball.y,z:ball.z,vx:ball.vx,vy:ball.vy,vz:ball.vz,spin:ball.spin||0,bo:0},sp=(P.st&&P.st.sp)||20,mustB=shotNo<=2&&b0===0;let best=null,bs=1e9;for(let k=1;k<=50;k++){ballAdv(b,.05);if(b0+b.bo>=2||Math.abs(b.y)>27)break;if(Math.sign(b.y)!==s||b.z>3.6||b.z<.35)continue;if(mustB&&b0+b.bo<1)continue;if(Math.abs(b.y)<KIT+.3&&b0+b.bo<1)continue;const t=k*.05,d=Math.hypot(b.x-P.x,b.y-P.y),late=d/sp-t,sc=(late>0?late*10:0)+Math.abs(b.z-1.6)*.15+d*.02;if(sc<bs){bs=sc;best={x:b.x,y:b.y}}}if(!best)return null;return {x:clamp(best.x+(best.x>P.x?-.6:.6),-14,14),y:s>0?clamp(best.y+s*.4,1,24):clamp(best.y+s*.4,-24,-1)}}
function swAuto(o,dt){const P=act[o],e=P.err;P.err=0;const x0=P.x,y0=P.y;let sp_=null;try{if(state==='rally'&&last!==team(o)&&(!dbl||callMine===o||Math.sign(ball.x)===Math.sign(P.x)||Math.abs(ball.x-P.x)<4)){const key=(GST()?GS.sn:shotNo)+':'+(GST()?GS.ls:last)+':'+o;if(!swAuto.c||swAuto.c.k!==key||!swAuto.c.t)swAuto.c={k:key,t:swSpot(o)};sp_=swAuto.c.t}}catch(_){}if(sp_){const ax=sp_.x-P.x,ay=sp_.y-P.y,ad=Math.hypot(ax,ay),am=P.st.sp*dt;if(ad>.05){const f=ad>am?am/ad:1;P.x+=ax*f;P.y+=ay*f}}else aiMove(o,dt);P.err=e;if(!(bounces>=1&&last!==team(o))&&Math.abs(P.y)<KIT+.3)P.y=side(o)*(KIT+.3);P.vx=(P.x-x0)/Math.max(dt,1e-3);P.vy=(P.y-y0)/Math.max(dt,1e-3);P.tx=P.x;P.ty=P.y}
function swHit(o,q,d2){const P=act[o];
  if(bounces===0&&Math.abs(P.y)<KIT)return point(other(team(o)),'KITCHEN FAULT!');
  const r=swShot(o,q,d2);shoot(o,r.tx,r.ty,r.sp);hitFx(r.sp,r.lob);addFx('txt',r.tq);if(r.ok){try{addFx('burst')}catch(e){}}
  if(r.sp>=32&&earning()){misAdd('smash',1);WAL.stats.smash++;wkAdd('smash',1)}}
function swShot(o,q,d2){const P=act[o],s=side(o);
  const R=REACH+padReach(),ok=d2<(R*.55)**2,late=d2>R*R;let tq=ok?'PERFECT!':late?(ball.vy*s>0?'LATE':'EARLY'):'GOOD';
  const near=Math.abs(P.y)<10;let m=q.m;if(m==='smash'&&ball.z<2.4&&!near)m='drive';
  const ax=clamp(q.dx/Math.max(1,q.len),-1,1),err=ok?0:late?rand(-3,3):rand(-1.2,1.2);let tx=clamp(P.x*.25+ax*13+err,-13,13),ty,sp,lob=false;
  const deep=clamp(-q.dy/Math.max(1,q.len),0,1);
  if(m==='dink'){ty=-s*(3+deep*3.5);sp=12;tx=clamp(tx,-9,9)}else if(m==='drive'){ty=-s*(11+deep*8.5);sp=26+Math.min(6,(q.v-.75)*6)}else if(m==='smash'){ty=-s*(13+deep*8);sp=near?34:38}else{ty=-s*(17+deep*4.5);sp=17;lob=true}
  if(m==='drive'||m==='smash')sp+=padPow();if(ok)sp*=1.06;else if(late)sp*=.88;
  return {tx,ty,sp,lob,tq,ok}}
function drawSwipe(dt){const sb=$('shots');if(sb){const h=SWP()?'none':'';if(sb.style.display!==h){sb.style.display=h;sb.style.visibility='';try{size()}catch(e){}}}for(const t of SW.trail){t.t-=dt*2.2;if(t.t<=0)continue;g.globalAlpha=Math.max(0,t.t);g.strokeStyle=t.c;g.lineWidth=t.w;g.lineCap='round';g.shadowColor=t.c;g.shadowBlur=10;g.beginPath();g.moveTo(t.px,t.py);g.lineTo(t.x,t.y);g.stroke()}g.globalAlpha=1;g.shadowBlur=0;SW.trail=SW.trail.filter(t=>t.t>0);
  const L=SW.lbl;if(L&&L.t>0){L.t-=dt*1.4;g.globalAlpha=Math.max(0,L.t);g.font='900 20px Nunito, sans-serif';g.textAlign='center';g.lineWidth=4;g.strokeStyle='#000a';const w={dink:'DINK',drive:'DRIVE',smash:'SMASH!',lob:'LOB'}[L.m];g.strokeText(w,L.x,L.y-24);g.fillStyle=L.c;g.fillText(w,L.x,L.y-24);g.globalAlpha=1}
  if(SWP()&&state==='rally'&&last!=='p'){const P=act.p,R=REACH+padReach(),hx=ball.x-P.x,hy=ball.y-P.y,inR=hx*hx+hy*hy<R*R*1.4&&ball.z<5.5,q=proj(P.x,P.y);g.strokeStyle=inR?'#4ade80':'#ffffff55';g.lineWidth=inR?4:2;g.beginPath();g.ellipse(q.x,q.y,q.s*2.2,q.s*1.1,0,0,6.29);g.stroke();if(inR){g.font='900 14px Nunito, sans-serif';g.textAlign='center';g.fillStyle='#4ade80';g.fillText(T('SWIPE!'),q.x,q.y+q.s*2.2)}}}

/* ---------- loop ---------- */
function step(dt){if(SID)return;if(mode==='online'&&ONL&&ONL.role!=='host'){netView(dt);return}drainPad(dt);
  for(const o of ACT){const P=act[o];if(P.sw>0)P.sw=Math.max(0,P.sw-dt*3);if(P.say)P.say.t-=dt;
    const d=Math.hypot(P.x-(P.px??P.x),P.y-(P.py??P.y));P.spd=(P.spd||0)*.75+(d>3?0:d/Math.max(dt,.001))*.25;if(d<=3)P.dist=(P.dist||0)+d;P.px=P.x;P.py=P.y}
  if(state==='menu'||state==='over'||state==='pause')return;
  keyMove(act.p,'arrowleft','arrowright','arrowup','arrowdown',dt,.8,24);if(mode==='2p')keyMove(act.a,'a','d','w','s',dt,-24,-.8);if(mode==='dbl2')keyMove(act.p2,'a','d','w','s',dt,.8,24);
  if(state==='pre'){preT-=dt;const wt=ACT.filter(o=>human(o)&&!readyMap[o]);$('rWait').textContent=wt.length?'Waiting for '+wt.map(o=>nmOf(o)).join(' and ')+'... starts in '+Math.ceil(preT)+'s':'';if(preT<=0)goMatch();return}
  if(state==='serve'){
    if(srvPh===3){srvClock-=dt;if(srvClock<=0){srvMiss++;SFX.whistle();if(srvMiss>=2){toast('AUTO SERVE');serve();return}srvClock=6;toast('HURRY! AUTO SERVE NEXT')}return}
    if(srvPh===1.5){const was=srvClock;srvClock-=dt;if(was>3&&srvClock<=3)toast('AUTO READY IN 3');if(srvClock<=0){srvBtn('');act[rcvId].say={s:'Ready!',t:1.3};srvPh=2;cd=3;timer=.5}return}timer-=dt;if(timer>0)return;
    if(srvPh===0){act[srvId].say={s:scoreCall(),t:1.7};srvPh=1;timer=.8}
    else if(srvPh===1){if(human(rcvId)&&!human(srvId)&&mode!=='online'){srvBtn('READY');srvPh=1.5;srvClock=8}else{act[rcvId].say={s:'Ready!',t:1.3};srvPh=2;cd=3;timer=.5}}
    else if(srvPh===2){if(cd>0){toast(String(cd));SFX.beep();cd--;timer=1;return}
      if(human(srvId)&&!(remoteO(srvId)&&!GCAP[srvId])){srvPh=3;const P=act[srvId];srvT={x:-Math.sign(P.x||1)*5,y:-side(srvId)*14};if(!remoteO(srvId)){srvBtn('SERVE');srvClock=6;toast('AIM & SERVE')}else srvClock=7}else serve()}
    return}
  if(state==='rally'&&PEND&&performance.now()-PEND.at>PEND.g){const q=PEND;PEND=null;return point(q.w,q.msg)}
  if(state==='point'){timer-=dt;if(NROLL>0){NROLL-=dt;ball.vz-=G*dt;ball.x+=ball.vx*dt;ball.y+=ball.vy*dt;ball.z+=ball.vz*dt;
      if(ball.z<=0){ball.z=0;if(ball.vz<-1.2){ball.vz*=-.45;SFX.bounce()}else ball.vz=0;ball.vx*=.75;ball.vy*=.75}if(ball.z===0){const f=Math.max(0,1-2.2*dt);ball.vx*=f;ball.vy*=f}
      const p=proj(ball.x,ball.y);trail.push({x:p.x,y:p.y-ball.z*p.s*LIFT});if(trail.length>9)trail.shift()}
    if(timer<=0&&!endCheck())setupServe();return}
  for(const o of ACT){const P=act[o];if(o===srvId&&shotNo===1&&bounces===0&&last===team(srvId)&&state==='rally'){P.tx=P.x;P.ty=P.y;P.vx=0;P.vy=0;continue}if(P.hold>0&&!(o===ME()&&SWP())){P.hold-=dt;if(!human(o)||P.tx===P.x&&P.ty===P.y){P.tx=P.x;P.ty=P.y;continue}P.hold=0}if(o===ME()&&PRO())jsMove(o,dt);else if(o===ME()&&SWP())swAuto(o,dt);else if(human(o))moveHuman(P,dt);else aiMove(o,dt)}
  ball.vz-=G*dt;ball.x+=ball.vx*dt;ball.y+=ball.vy*dt;ball.z+=ball.vz*dt;
  {const p=proj(ball.x,ball.y);trail.push({x:p.x,y:p.y-ball.z*p.s*LIFT});if(trail.length>9)trail.shift()}
  const s=last==='p'?1:-1;
  if(!crossed&&ball.y*s<0){crossed=true;if(ball.z<NET){SFX.net();NETS={t:.6,x:ball.x};
      if(ball.z>NET-.45&&Math.random()<.3){ball.z=NET+.05;ball.vy*=.28;ball.vx*=.4;ball.vz=Math.abs(ball.vz)*.15+3.2;toast('NET CORD!');cheer=Math.min(1,cheer+.4)}
      else{ball.y=s*.25;ball.vy=-ball.vy*.1;ball.vx*=.25;ball.vz=Math.max(.6,Math.abs(ball.vz)*.08);ball.z=Math.min(ball.z,NET-.2);NROLL=1.3;return point(other(last),'NET!')}}}
  if(ball.z<=0&&ball.vz<0){ball.z=0;const iv=Math.abs(ball.vz);bnc(ball);bounces++;bMark(ball.x,ball.y,iv);
    if(bounces===1&&shotNo===1&&crossed&&Math.abs(ball.y)<KIT&&Math.abs(ball.x)<=HW+.15)return point(other(last),'SERVE IN KITCHEN');
    if(bounces===1&&shotNo===1&&crossed&&ball.x*srvX>.15&&Math.abs(ball.y)<=HL+.15)return point(other(last),'WRONG BOX! SERVE CROSS-COURT');
    if(bounces===1){if(!crossed)return point(other(last),'NET!');if(Math.abs(ball.x)>HW+.15||Math.abs(ball.y)>HL+.15)return gPoint(other(last),'OUT!')}
    else if(bounces>=2)return gPoint(last,'WIN')}
  if(dbl&&last==='a'&&!callMine&&!human('p2')&&bounces===0&&ball.vy>0){const t=(ball.vz+Math.sqrt(ball.vz*ball.vz+2*G*Math.max(0,ball.z)))/G,lx=ball.x+ball.vx*t,left=act.p.x>0;
    if(left?lx<-.5:lx>.5){callMine='p2';act.p2.say={s:'I got it!',t:1.2}}}
  if(ball.z<5.5){const rt=other(last),mustB=shotNo<=2&&bounces===0;for(const o of ACT){if(team(o)!==rt||remoteO(o))continue;const P=act[o],hx=ball.x-P.x,hy=ball.y-P.y,d2=hx*hx+hy*hy;
    if(o===ME()&&SWP()){const R=REACH+padReach(),q=SW.q;if(q&&performance.now()-q.pt<750&&d2<R*R*1.8){if(mustB){if(!P.lbT||clock-P.lbT>2){P.lbT=clock;P.say={s:'Let it bounce!',t:1}}continue}SW.q=null;swHit(o,q,d2);break}continue}
    if(human(o)){const R=REACH+(o==='p'?padReach():0);if(d2<R*R){if(mustB){if(!P.lbT||clock-P.lbT>2){P.lbT=clock;P.say={s:'Let it bounce!',t:1};if(mode==='tut'&&o==='p')note('Wait for the bounce…',1200)}rulesFlash('bnc');continue}
        if(callMine&&callMine!==o&&team(callMine)===team(o)){note('Please stay on your court!');act[callMine].say={s:'Hey! Mine!',t:1.4}}
        humanHit(o);break}}
    else{if(callMine&&callMine!==o&&team(callMine)===team(o))continue;if(!mustB&&(bounces>=1||Math.abs(P.y)>KIT)&&d2<REACH*REACH*.9){aiHit(o);break}}}}}
function draw(dt){g.setTransform(dpr,0,0,dpr,0,0);if(shake>.3){g.translate(rand(-shake,shake),rand(-shake,shake));shake*=.85}
  clock+=dt;cheer=Math.max(0,cheer-dt*.8);if(refCall)refCall.t-=dt;
  if(V3D)cam3Tick(dt);drawCourt();if(!V3D)try{courtRun()}catch(e){}try{fxCourt()}catch(e){}
  const items=ACT.map(o=>({y:act[o].y,f:()=>drawChar(o)}));items.push({y:ball.y,f:drawBall});if(NETS&&!V3D)items.push({y:0,f:drawNetShake});if(!CI||V3D)items.push({y:0,f:drawNet});
  items.sort((a,b)=>(a.y-b.y)*VF).forEach(i=>i.f());
  if(state==='rally'||state==='serve'){g.setTransform(dpr,0,0,dpr,0,0);g.strokeStyle='#ffffff66';g.lineWidth=1.5;g.setLineDash([4,4]);
    for(const o of ACT)if(human(o)){const p=proj(act[o].x,act[o].y),R=(REACH+(o==='p'?padReach():0))*p.s;g.strokeStyle=(state==='rally'&&shotNo<=2&&bounces===0&&last!==team(o))?(WAL.cb?'#ffd600':'#ff4d6dcc'):'#ffffff66';g.beginPath();g.ellipse(p.x,p.y,R,CI?R*.6:R,0,0,7);g.stroke()}g.setLineDash([])}
  if(state==='serve'&&srvPh===3&&srvT){g.setTransform(dpr,0,0,dpr,0,0);const P=act[srvId],a=proj(P.x,P.y),b=proj(srvT.x,srvT.y),pulse=1+Math.sin(clock*8)*.15;
    {const sx=Math.sign(P.x||1),sd=side(srvId),x0=sx>0?-HW:0,x1=sx>0?0:HW,y0=-sd*KIT,y1=-sd*HL;const q=[proj(x0,y0),proj(x1,y0),proj(x1,y1),proj(x0,y1)];poly(q,'rgba(255,207,63,'+(.3+Math.sin(clock*5)*.1)+')');g.strokeStyle='#ffcf3f';g.lineWidth=3;g.beginPath();q.forEach((p,i)=>i?g.lineTo(p.x,p.y):g.moveTo(p.x,p.y));g.closePath();g.stroke()}
    g.strokeStyle='#ffcf3fcc';g.lineWidth=2;g.setLineDash([6,6]);g.beginPath();g.moveTo(a.x,a.y-a.s*2);g.quadraticCurveTo((a.x+b.x)/2,Math.min(a.y,b.y)-b.s*8,b.x,b.y);g.stroke();g.setLineDash([]);
    g.strokeStyle='#ffcf3f';g.lineWidth=3;g.beginPath();g.ellipse(b.x,b.y,b.s*1.2*pulse,b.s*.6*pulse,0,0,7);g.stroke();g.beginPath();g.ellipse(b.x,b.y,b.s*.35,b.s*.18,0,0,7);g.fillStyle='#ffcf3f';g.fill();
    const fr=clamp(srvClock/6,0,1),bw=W*.6,bx=(W-bw)/2,by=10;g.fillStyle='#000a';g.beginPath();g.roundRect(bx-3,by-3,bw+6,18,9);g.fill();
    g.fillStyle='hsl('+Math.round(fr*120)+',85%,50%)';g.beginPath();g.roundRect(bx,by,bw*fr,12,6);g.fill();
    g.fillStyle='#fff';g.font='700 12px Nunito, sans-serif';g.textAlign='center';g.fillText(T(srvMiss?'AUTO SERVE SOON':'Aim in the glowing box'),W/2,by+32)}
  drawRef();drawFx(dt);drawPetals(dt);try{drawSwipe(dt)}catch(e){}try{drawJoyUI()}catch(e){}}

/* ---------- screen recording (saved on the player's own phone) ---------- */
const REC={on:false,full:false,mr:null,segs:[]};
const recOK=()=>!!(cv.captureStream&&window.MediaRecorder);
function recMime(){try{return ['video/mp4;codecs=avc1.42E01E','video/mp4;codecs=avc1','video/mp4','video/webm;codecs=vp8','video/webm'].find(m=>MediaRecorder.isTypeSupported(m))||''}catch(e){return ''}}
function recStart(full){if(!recOK())return;if(!full&&!GCFG.recLast)return;try{REC.full=full;REC.on=true;REC.mime=recMime();const low=(navigator.hardwareConcurrency||4)<=4||(navigator.deviceMemory||4)<=3||gfxSmooth();
  /* record a small copy of the screen, not the full-resolution game canvas: far less work for the phone */
  const L=low?720:960,k=Math.min(1,L/Math.max(cv.width,cv.height));REC.w=Math.max(2,Math.round(cv.width*k/2)*2);REC.h=Math.max(2,Math.round(cv.height*k/2)*2);
  if(!REC.cv)REC.cv=document.createElement('canvas');REC.cv.width=REC.w;REC.cv.height=REC.h;REC.cx=REC.cv.getContext('2d',{alpha:false});REC.cx.imageSmoothingQuality='low';
  REC.fps=low?20:24;REC.lf=0;REC.stream=REC.cv.captureStream(0);REC.trk=REC.stream.getVideoTracks()[0];if(!REC.trk||!REC.trk.requestFrame){REC.stream=REC.cv.captureStream(REC.fps);REC.trk=null}
  REC.bps=low?7e5:1.1e6;REC.segs=[];recFrame(1);recSeg()}catch(e){REC.on=false}}
function recFrame(force){if(!REC.on||!REC.cx||REC.hold)return;const t=performance.now();if(!force&&t-REC.lf<1000/REC.fps-2)return;REC.lf=t;try{REC.cx.drawImage(cv,0,0,REC.w,REC.h);if(REC.trk)REC.trk.requestFrame()}catch(e){}}
function recSeg(){const mr=new MediaRecorder(REC.stream,REC.mime?{mimeType:REC.mime,videoBitsPerSecond:REC.bps}:{videoBitsPerSecond:REC.bps}),ch=[],t0=performance.now();
  mr.ondataavailable=e=>{if(e.data&&e.data.size)ch.push(e.data)};mr.onstop=()=>{REC.segs.push({b:new Blob(ch,{type:(REC.mime||'video/webm').split(';')[0]}),d:(performance.now()-t0)/1000});if(!REC.full&&REC.segs.length>2)REC.segs.shift();mr._res&&mr._res()};
  mr.start(1000);REC.mr=mr;clearTimeout(REC.tm);if(!REC.full)REC.tm=setTimeout(()=>{if(REC.on&&REC.mr===mr){mr.stop();recSeg()}},15000)}
function recStop(){clearTimeout(REC.tm);REC.on=false;const mr=REC.mr;REC.mr=null;return new Promise(res=>{if(!mr||mr.state==='inactive')return res();mr._res=res;try{mr.stop()}catch(e){res()}})}
function recClip(){const L=REC.segs;if(!L.length)return null;if(REC.full)return L[0].b;const last=L[L.length-1];return (last.d>=8||L.length<2)?last.b:L[L.length-2].b}

/* ---------- My Videos (kept on this device, newest 10) ---------- */
const VDB={db:null,open(){return this.db||(this.db=new Promise((res,rej)=>{const r=indexedDB.open('psVideos',1);r.onupgradeneeded=()=>r.result.createObjectStore('v',{keyPath:'id'});r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)}))},
  async tx(m,f){const d=await this.open();return new Promise((res,rej)=>{const t=d.transaction('v',m),st=t.objectStore('v');const q=f(st);t.oncomplete=()=>res(q&&q.result);t.onerror=()=>rej(t.error)})},
  all(){return this.tx('readonly',st=>st.getAll())},put(o){return this.tx('readwrite',st=>st.put(o))},del(id){return this.tx('readwrite',st=>st.delete(id))}};
async function vidKeep(b,name,full,info){try{await VDB.put({id:Date.now(),b,name,full,info,t:Date.now()});const L=(await VDB.all()).sort((x,y)=>y.t-x.t);for(const o of L.slice(10))await VDB.del(o.id);return true}catch(e){console.warn(e);return false}}
function recMenu(){const ok=recOK();sheet('🔴 Record matches',()=>{$('shB').innerHTML=(ok?'<p style="margin:0 0 8px">Record your full matches and keep them on your phone. Share your best rallies with friends!</p><div class="fld"><label>🔴 Record my matches</label><div class="seg" id="rmOn"><button data-o="1" class="'+(WAL.recOn?'on':'')+'">On · every match</button><button data-o="0" class="'+(WAL.recOn?'':'on')+'">Off</button></div><small style="color:var(--soft)">You can also turn it on or off on the Ready screen before each match.</small></div>':'<p>This phone or browser cannot record video. Try the Pickleball Smashers app or Chrome.</p>')+
  '<div class="row"><button class="btn gold" id="rmVid">🎬 My Videos</button>'+(ok?'<button class="btn" id="rmPlay">▶ Play now</button>':'')+'</div>';
  if(ok){$('rmOn').querySelectorAll('[data-o]').forEach(x=>x.onclick=()=>{WAL.recOn=x.dataset.o==='1';saveW();toast(WAL.recOn?'RECORDING ON':'RECORDING OFF');shRender()});$('rmPlay').onclick=()=>playGo()}
  $('rmVid').onclick=()=>vidSheet()})}
async function vidSheet(){let L=[];try{L=(await VDB.all()).sort((x,y)=>y.t-x.t)}catch(e){}
  sheet('🎬 My Videos',()=>{$('shB').innerHTML='<p class="muted" style="font-size:13px">Your last 10 videos are kept on this device. Save one to keep it forever, or share it.</p>'+(L.length?'<div class="list">'+L.map((o,i)=>'<div class="li"><div class="t"><b>'+(String(o.name).includes('tournament')?'Tournament':o.full?'Full match':'Highlight')+'</b><small>'+new Date(o.t).toLocaleString()+(o.info?' · '+H$(o.info):'')+' · '+(o.b.size/1048576).toFixed(1)+' MB</small></div><button data-vw="'+i+'">Watch</button><button data-vd="'+i+'" class="dark">🗑</button></div>').join('')+'</div>':'<p>No videos yet. Turn on <b>🔴 Record full match</b> before a match, or win a match to get a highlight.</p>');
    $('shB').querySelectorAll('[data-vw]').forEach(x=>x.onclick=()=>{const o=L[+x.dataset.vw];recView(o.b,o.name,o.full,true)});
    $('shB').querySelectorAll('[data-vd]').forEach(x=>x.onclick=async()=>{await VDB.del(L[+x.dataset.vd].id);toast('DELETED');vidSheet()})})}
function recSave(b,name){if(/iPhone|iPad|iPod/i.test(navigator.userAgent)&&navigator.canShare){const f=new File([b],name+'.mp4',{type:(b.type||'video/mp4').split(';')[0]});if(navigator.canShare({files:[f]})){navigator.share({files:[f]}).catch(()=>{});return}}const ext=b.type.includes('mp4')?'mp4':'webm',a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=name+'.'+ext;document.body.appendChild(a);a.click();a.remove();toast('SAVED TO DOWNLOADS')}
function recView(b,name,full,fromLib){const u=URL.createObjectURL(b);if(!$('ov').hidden){$('ov').hidden=true;window.__ovBack=1}sheet(full?'Your match video':'Your highlight',()=>{$('shB').innerHTML='<video src="'+u+'" controls playsinline style="width:100%;max-height:55vh;border-radius:12px;background:#000"></video><p class="muted" style="font-size:13px">On iPhone, Save opens the share menu: tap <b>Save Video</b> to put it in Photos. On Android and PC it goes to Downloads. Share sends it to TikTok, WhatsApp, Instagram and more.</p><div class="row"><button class="btn gold" id="vSave">💾 Save video</button><button class="btn" id="vShare">📤 Share</button></div>';$('vSave').onclick=()=>recSave(b,name);$('vShare').onclick=()=>recShare(b,name);if(fromLib){const bk=document.createElement('button');bk.className='btn dark';bk.textContent='◀ My Videos';bk.onclick=vidSheet;$('shB').querySelector('.row').appendChild(bk)}})}
async function recShare(b,name){const base=(b.type||'').split(';')[0]||'video/webm',ext=base.includes('png')?'png':base.includes('mp4')?'mp4':'webm',f=new File([b],name+'.'+ext,{type:base});
  const tries=[{files:[f]},{files:[f],title:'Pickleball Smashers'}];
  if(navigator.share&&navigator.canShare){for(const d of tries){try{if(!navigator.canShare(d))continue;await navigator.share(d);return}catch(e){if(e&&e.name==='AbortError')return;if(e&&e.name==='NotAllowedError'){shareTap(b,name);return}}}}
  if(/iPhone|iPad|iPod/i.test(navigator.userAgent)){const u=URL.createObjectURL(f);sheet('Save your video',()=>{$('shB').innerHTML='<p>Your browser can\'t share this video directly. Open it, then tap the share button (□↑) → <b>Save Video</b> to put it in Photos.</p><div class="row"><a class="btn gold" href="'+u+'" target="_blank" rel="noopener">▶ Open video</a></div>'});return}
  recSave(b,name);note('Video saved to Downloads. Share it from there to WhatsApp, TikTok or Instagram.',3500)}
function shareTap(b,name){sheet('Share video',()=>{$('shB').innerHTML='<p>Tap the button to open the share menu.</p><div class="row"><button class="btn gold" id="shGo">📤 Share now</button></div>';$('shGo').onclick=()=>{$('sheet').hidden=true;recShare(b,name)}})}
function recMark(){g.save();g.setTransform(dpr,0,0,dpr,0,0);const fs=Math.max(11,W*.032);g.font='900 '+fs+'px Nunito, sans-serif';g.textBaseline='bottom';g.textAlign='left';g.lineWidth=3;g.strokeStyle='#000a';g.fillStyle='#f5c518';
  g.strokeText('SWS PICKLEBALL',8,H-8-fs*1.1);g.fillText('SWS PICKLEBALL',8,H-8-fs*1.1);g.fillStyle='#fff';g.font='800 '+fs*.8+'px Nunito, sans-serif';const t='Play free: pickleballsmashers.club';g.strokeText(t,8,H-8);g.fillText(t,8,H-8);
  if(REC.full){g.fillStyle='#ef4444';g.beginPath();g.arc(W-16,16,6,0,6.29);g.fill()}g.restore()}
let lt=0;function loop(t){const dt=Math.min(.1,(t-lt)/1000||0);lt=t;try{if(!WAL.gfx&&!gfxSmooth()&&state==='rally'&&!document.hidden){const A=loop.af||(loop.af={n:0,s:0});A.n++;A.s+=dt;if(A.s>6){if(A.n/A.s<38){WAL.gfx='smooth';WAL.lowfx=true;saveW();try{size()}catch(e){}note('⚡ Switched to Smooth graphics for less lag',2600)}loop.af={n:0,s:0}}}}catch(e){}try{if($('home').hidden&&$('load').hidden){let left=dt*(mode==='tut'?(+GCFG.tutSpeed||.5):1);while(left>1e-4){const h=Math.min(.02,left);step(h);left-=h}draw(dt);try{recFrame()}catch(e){}if(Object.keys(JOY).length&&state!=='menu'){padTick();drawJoy()}if(REC.on)recMark()}}catch(e){console.error(e)}requestAnimationFrame(loop)}

/* ---------- boot ---------- */
function welcome(){WAL.welcome=true;saveW();$('sheet').hidden=true;homeHud();if(!WAL.tut){WAL.tut=true;saveW();onboard()}}
function onboard(){const C=window.CLOUD;sheet('Welcome to Pickleball Smashers!',()=>{const signed=!!(C&&C.user);
  $('shB').innerHTML='<p style="margin:0 0 6px">🎁 Your welcome gift: <b>500 coins, 50 gems</b> and a <b>free player</b>!</p><div class="fld"><label for="obN"><b>1. What is your name?</b></label><input type="text" id="obN" maxlength="12" placeholder="Your player name" value="'+H$(WAL.name&&WAL.name!=='Player'?WAL.name:'')+'"></div>'+
   (signed?'<p>✅ Your progress is saved to your account.</p>':'<p style="margin:10px 0 4px"><b>2. Save your progress</b><br><small style="color:var(--soft)">Keep your coins, players and trophies safe, even on a new phone.</small></p><div class="list">'+['google','email'].filter(signOn).map(p=>'<button class="div sgn" data-ob="'+p+'"><div><b>'+(p==='google'?'Continue with Google':'Continue with Email')+'</b></div></button>').join('')+'</div>')+
   '<div class="row" style="margin-top:8px"><button class="btn gold" id="obGo">Start tutorial</button></div><p style="text-align:center;margin:4px 0 0"><button class="btn dark" id="obLater" style="font-size:13px;padding:6px 12px">'+(signed?'Skip tutorial':'Later')+'</button></p>';
  const saveName=()=>{const v=cleanTxt(($('obN').value||'').trim().slice(0,12));if(v){try{setName(v,$('obN'))}catch(e){WAL.name=v;saveW()}}};
  $('shB').querySelectorAll('[data-ob]').forEach(b=>b.onclick=()=>{saveName();WAL.obSign=1;saveW();doSignIn(b.dataset.ob)});
  $('obGo').onclick=()=>{saveName();$('sheet').hidden=true;homeHud();tutorial()};$('obLater').onclick=()=>{saveName();$('sheet').hidden=true;homeHud()}});$('shX').hidden=true}
function saveNag(k,msg){const C=window.CLOUD;if(!C||C.user||IS_ADMIN||isKid())return false;WAL.nag=WAL.nag||{};if(WAL.nag[k])return false;WAL.nag[k]=Date.now();saveW();
  sheet('💾 Save your progress',()=>{$('shB').innerHTML='<p>'+msg+'</p><p style="color:var(--soft);font-size:13px">Right now your progress lives only on this phone. Sign in so you never lose it.</p><div class="list">'+['google','email'].filter(signOn).map(p=>'<button class="div sgn" data-sn="'+p+'"><div><b>'+(p==='google'?'Continue with Google':'Continue with Email')+'</b></div></button>').join('')+'</div><p style="text-align:center"><button class="btn dark" id="snL" style="font-size:13px;padding:6px 12px">Later</button></p>';
    $('shB').querySelectorAll('[data-sn]').forEach(b=>b.onclick=()=>doSignIn(b.dataset.sn));$('snL').onclick=()=>{$('sheet').hidden=true}});return true}
function saveTag(){const C=window.CLOUD;let t=$('nsTag');const show=C&&!C.user&&!IS_ADMIN&&!isKid()&&$('home')&&!$('home').hidden;if(!show){if(t)t.hidden=true;return}
  if(!t){t=document.createElement('button');t.id='nsTag';t.innerHTML='☁️<i>!</i>';t.title='Not saved · tap to save';t.setAttribute('aria-label','Progress not saved. Tap to save.');t.onclick=e=>{e.stopPropagation();accountSheet()};document.body.appendChild(t)}t.hidden=false}
setInterval(()=>{try{saveTag()}catch(e){}},1000);
if(/[?&]onboard=1/.test(location.search))setTimeout(()=>{try{onboard()}catch(e){}},5000);
function welcomeOld(){sheet('Welcome gift!',()=>{const opts=[['d','gold','Gold Hex','Paddle'],['d','sws_green','SWS Emerald','Paddle'],['c','tropical','Tropical Club','Court'],['c','city','City Lights Stadium','Court'],['c','island','Island Resort','Court']];
  $('shB').innerHTML='<p>Welcome to Pickleball Smashers! You start with 200 coins and 5 gems. Pick <b>one</b> free gift:</p><div class="grid">'+opts.map(([t,k,n,d])=>{const im=t==='p'?PREM.find(c=>c.key===k).face:t==='d'?PADS.find(p=>p.k===k).img:COURTS.find(c=>c.k===k).th;
    return '<div class="it'+(t==='c'?' ct':t==='d'?' pad':'')+'"><img src="'+im+'" alt=""><b>'+n+'</b><small>'+d+'</small><button data-w="'+t+':'+k+'">Pick</button></div>'}).join('')+'</div>';
  $('shB').querySelectorAll('[data-w]').forEach(x=>x.onclick=()=>{const [t,k]=x.dataset.w.split(':');
    if(t==='p'){WAL.own.push(k);syncCH();WAL.pick=CH.findIndex(c=>c.key===k)}else if(t==='d'){WAL.pads.push(k);WAL.pad=k}else{WAL.courts.push(k);WAL.court=k}
    WAL.welcome=true;saveW();$('sheet').hidden=true;homeHud();if(!WAL.tut){WAL.tut=true;saveW();sheet('New here?',()=>{$('shB').innerHTML='<p>Play a short tutorial to learn serving, dinks, the kitchen and the two-bounce rule.</p><div class="row"><button class="btn gold" id="tGo2">Start tutorial</button></div>';$('tGo2').onclick=tutorial})}});
  $('shX').hidden=true})}
const hasFree=()=>PREM.some(c=>!c.soon&&WAL.own.includes(c.key));
function freePick(){sheet('Choose your free player',()=>{const L=PREM.filter(c=>!c.soon&&!c.country&&c.tag==='Rare');
  $('shB').innerHTML='<p>Pick one player to keep for free. You also start with 500 coins and 50 gems. You can buy more later in the shop.</p><div class="grid">'+L.map(c=>'<div class="it"><img src="'+c.face+'" alt=""><b>'+H$(c.n)+'</b><small>'+(c.tag||'')+'</small><button data-fp="'+c.key+'">Pick</button></div>').join('')+'</div>';
  $('shB').querySelectorAll('[data-fp]').forEach(x=>x.onclick=()=>{WAL.own.push(x.dataset.fp);syncCH();WAL.pick=CH.findIndex(c=>c.key===x.dataset.fp);saveW();$('sheet').hidden=true;homeHud();if(!WAL.welcome)welcome()})})}
function boot(){if(booted)return;booted=true;$('pfill').style.width='100%';setTimeout(()=>{showHome();applyLang();applyKid();const go=()=>{if(!hasFree())freePick();else if(!WAL.welcome)welcome()};let asked=false;const ask=()=>{if(asked)return;asked=true;if(!WAL.age)ageCheck(go);else go()};cloudRestore().then(()=>{try{clashReward()}catch(e){}ask()});setTimeout(ask,WAL.age?0:4500);try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist()}catch(e){}},350)}
setTimeout(boot,9000);tick();setCourt();act.p.ch=me();act.a.ch=BASE[1];hud();requestAnimationFrame(loop);

/* ================= ART SCREENS (design pictures + live overlays) ================= */
const ART={W:0,H:0,close:null};
function artOpen(img,W,H,build){let o=$('artS');if(!o){o=document.createElement('div');o.id='artS';o.innerHTML='<div id="artB"><img id="artI" alt=""><div id="artL"></div></div>';document.body.appendChild(o)}
  if(ART.close){try{ART.close()}catch(e){}ART.close=null}o.hidden=false;$('artI').src=img;o.style.setProperty('--bg','url('+img+')');const B=$('artB');B.style.width=W+'px';B.style.height=H+'px';ART.W=W;ART.H=H;ART.tall=H>W*1.5;B.classList.toggle('T',ART.tall);ART.re=artOpen.re||null;artOpen.re=null;$('artL').innerHTML='';artFit();build()}
const TALLM=()=>(innerHeight>innerWidth*1.15&&innerWidth<=900)||(()=>{try{return homeTeen()}catch(e){return false}})();
const TI=n=>'img/tall/'+n+'.webp';
function artFit(){const o=$('artS');if(!o||o.hidden)return;if(ART.re&&ART.tall!==TALLM()){const f=ART.re;ART.re=null;clearTimeout(artFit.t);artFit.t=setTimeout(f,120);}const s=Math.min(innerWidth/ART.W,innerHeight/ART.H),B=$('artB');B.style.transform='scale('+s+')';B.style.left=Math.max(0,(innerWidth-ART.W*s)/2)+'px';B.style.top=Math.max(0,(innerHeight-ART.H*s)/2)+'px'}
addEventListener('resize',artFit);
function artClose(){const o=$('artS');if(o)o.hidden=true;if(ART.close){try{ART.close()}catch(e){}ART.close=null}homeHud()}
const aPX=r=>'left:'+r[0]+'px;top:'+r[1]+'px;width:'+(r[2]-r[0])+'px;height:'+(r[3]-r[1])+'px';
function aDiv(r,html,cls,bg){const d=document.createElement('div');d.className='aov '+(cls||'');d.style.cssText=aPX(r)+(bg?';background:'+bg:'');d.innerHTML=html==null?'':html;$('artL').appendChild(d);return d}
function aBtn(r,fn,t){const b=document.createElement('button');b.className='ahs';b.style.cssText=aPX(r);if(t)b.setAttribute('aria-label',t);b.onclick=e=>{e.stopPropagation();fn(b)};$('artL').appendChild(b);return b}
function aIn(r,o){o=o||{};const e=document.createElement(o.area?'textarea':'input');e.className='ain';e.style.cssText=aPX(r)+(o.fs?';font-size:'+o.fs+'px':'')+(o.bg?';background:'+o.bg:'');if(o.ph)e.placeholder=o.ph;if(o.max)e.maxLength=o.max;if(o.v!=null)e.value=o.v;$('artL').appendChild(e);return e}
function relab(r,t,kind){return aDiv(r,'<span>'+t+'</span>','arl '+(kind||''))}
function aTabSwap(onR,offR){aDiv(offR,'','atab-filt');aDiv(onR,'','atab-on')}
const RANKN=l=>l>=80?'Pro League':l>=65?'Diamond':l>=50?'Platinum':l>=35?'Gold':l>=20?'Silver':l>=10?'Bronze':'Rookie';
const isOn=t=>t&&t>Date.now()-150000;
const avHtml=(src,nm)=>src?'<img class="aav" src="'+H$(src)+'" alt="">':'<div class="aav aavL">'+H$(String(nm||'?')[0].toUpperCase())+'</div>';
const needAcc=t=>{if(window.CLOUD.user)return false;artClose();needSign(t);return true};
let CLUBC=null;

/* ---------- player card ---------- */
async function playerCard(pid,hint){const C=window.CLOUD;if(!pid)return toast('PLAYER NOT FOUND');const mine=C.user&&C.user.pid===pid;
  artOpen('img/soc/playercard.webp',1064,1478,async()=>{aBtn([930,135,1015,235],artClose,'Close');
    const av=aDiv([392,300,668,576],avHtml(mine?me().face:null,hint),'around');
    const nm=aDiv([186,606,880,684],'<b class="anm">'+H$(hint||'…')+'</b>','abox');
    aDiv([414,716,806,768],'<span class="aid">'+H$(pid)+'</span>','abox');
    aBtn([814,710,890,772],()=>{try{navigator.clipboard.writeText(pid);toast('ID COPIED')}catch(e){toast(pid)}},'Copy ID');
    const V=[[70,858,346,920],[392,858,672,920],[716,858,996,920],[70,1010,346,1080],[392,1010,672,1080],[716,1010,996,1080]].map(r=>aDiv(r,'<b class="aval">…</b>','avalw'));
    let p=null;try{p=mine?{name:WAL.name,lv:lvlOf(WAL.xp),wins:WAL.stats.w,l:WAL.stats.l,club:CLUBC&&CLUBC.name,dupr:C.user.dupr&&C.user.dupr.rating,av:me().face,lastSeen:Date.now()}:await C.card(pid)}catch(e){}
    if(!p){V.forEach(v=>v.innerHTML='<b class="aval">—</b>');toast('PLAYER NOT FOUND');return}
    nm.innerHTML='<b class="anm">'+H$(p.name||'Player')+'</b>';av.innerHTML=avHtml(p.av,p.name)+'<i class="adot'+(isOn(p.lastSeen)?' on':'')+'"></i>';
    {const tq=mine?(WAL.tr||0):(+p.tr||0),lg=lgOf(tq);aDiv([744,300,900,470],'<img src="'+lg.img+'" alt="" style="width:100%;height:78%;object-fit:contain"><b class="pctr">🏆 '+tq.toLocaleString()+'</b>','pclg');}
    const lv=p.lv||1;[lv,p.wins||0,p.l==null?'—':p.l,RANKN(lv),p.club?H$(p.club):'—',p.dupr?H$(p.dupr):'—'].forEach((v,i)=>V[i].innerHTML='<b class="aval">'+v+'</b>');
    if(mine){aDiv([56,1130,1010,1372],'','apanel');aBtn([90,1160,520,1250],()=>shareCard(),'Share');relab([90,1160,520,1250],'📤 SHARE MY CARD','gold');aBtn([544,1160,974,1250],()=>{artClose();teamSheet()},'Edit');relab([544,1160,974,1250],'✏️ EDIT NAME');
      aBtn([317,1268,747,1350],()=>{artClose();accountSheet()},'Account');relab([317,1268,747,1350],'⚙️ ACCOUNT');return}
    let st=null;try{const F=await C.myFriends();const f=F.find(x=>x.pid===pid);st=f?(f.status==='ok'?'ok':f.mine?'sent':'in'):null;p.uid=p.uid||(f&&f.uid)}catch(e){}
    if(st==='ok')relab([60,1140,350,1240],'✓ FRIENDS');else if(st==='sent')relab([60,1140,350,1240],'REQUEST SENT');else if(st==='in')relab([60,1140,350,1240],'ACCEPT REQUEST','gold');
    aBtn([60,1140,350,1240],async b=>{if(needAcc('Friends'))return;if(st==='ok')return toast('ALREADY FRIENDS');if(st==='in'){const F=await C.myFriends(),f=F.find(x=>x.pid===pid);await C.acceptFriend(f.id);toast('FRIENDS!');return playerCard(pid,p.name)}
      try{const r=await C.friendReq(pid);qAdd('soc');toast(r==='ok'?'ALREADY FRIENDS':'REQUEST SENT');playerCard(pid,p.name)}catch(e){toast(String(e.message||e).toUpperCase())}},'Add friend');
    aBtn([375,1140,697,1240],()=>challenge(p),'Challenge');
    aBtn([723,1140,1005,1240],()=>{if(st!=='ok')return toast('ADD AS FRIEND FIRST');dmScr({uid:p.uid,pid,name:p.name,lastSeen:p.lastSeen,av:p.av})},'Message');
    const blocked=BLK().includes(p.uid||pid);if(blocked)relab([192,1275,515,1365],'UNBLOCK');
    aBtn([192,1275,515,1365],()=>{const k=p.uid||pid;if(BLK().includes(k))unblockP(k);else blockP(k,p.name);toast(L.includes(k)?'BLOCKED':'UNBLOCKED');playerCard(pid,p.name)},'Block');
    aBtn([548,1275,872,1365],()=>reportSheet({pid,name:p.name,uid:p.uid}),'Report')})}
function reportSheet(m){sheet('Report '+(m.name||'player'),()=>{$('shB').innerHTML='<p>Why are you reporting this player?</p><div class="list">'+[['cheat','Cheating'],['bad','Bad words'],['spam','Spam'],['bully','Bullying'],['other','Other']].map(([k,l])=>'<button class="div" data-rp="'+k+'"><div><b>'+l+'</b></div></button>').join('')+'</div>';
  $('shB').querySelectorAll('[data-rp]').forEach(x=>x.onclick=async()=>{try{await window.CLOUD.report(null,{pid:m.pid,name:m.name,uid:m.uid||'',text:m.text||''},x.querySelector('b').textContent)}catch(e){}$('sheet').hidden=true;toast('REPORT SENT · THANK YOU')})})}
function challenge(p){const C=window.CLOUD;if(!C.user)return needSign('Challenges');if(isKid())return toast('CHALLENGES ARE FOR 13+');let md='single',stk=0;
  sheet('Challenge '+(p&&p.name||''),()=>{$('shB').innerHTML='<div class="seg" id="chM"><button data-m="single" class="on">Singles</button><button data-m="dbl">Doubles</button></div><p style="margin:8px 0 4px;font-size:13px">Free to play · matches with friends are just for fun</p><div class="row"><button class="btn gold" id="chGo">⚔️ Send challenge</button></div><p style="font-size:12px;color:var(--soft)">They get an invite to accept. For doubles you can invite 2 more friends in the lobby.</p>';
    $('chM').querySelectorAll('[data-m]').forEach(x=>x.onclick=()=>{md=x.dataset.m;$('chM').querySelectorAll('button').forEach(y=>y.classList.toggle('on',y===x))});
    $('chGo').onclick=async()=>{try{const R=await netRT(),code=rcode(),id=myId();await R.set('rooms/'+code,{host:id,d:md==='dbl',s:stk,to:ptsPick(),st:'lobby',t:Date.now(),court:WAL.court||'classic',pl:{[id]:{n:WAL.name||'Player',pid:C.user.pid||'',ch:chKey(),slot:'p',rdy:1,club:(CLUBC&&CLUBC.tag)||''}}});R.onDis('rooms/'+code+'/pl/'+id,null);
      let to=p&&p.uid;if(!to&&p&&p.pid){try{to=await C.uidOf(p.pid)}catch(e){}}if(to)await R.set('invites/'+to+'/'+code,{from:id,n:WAL.name||'Player',d:md==='dbl'?1:0,s:stk,t:Date.now()});toast('CHALLENGE SENT!');lobby(code)}catch(e){shMsg(e.message||'Could not send the challenge.')}}})}

/* ---------- friends ---------- */
let frTab='friends',frPage=0;
async function friendsScr(tab){if(tab)frTab=tab;if(!window.CLOUD.user)return needSign('Friends');const C=window.CLOUD;const T=TALLM(),P=(w,t)=>T?t:w;artOpen.re=()=>friendsScr();
  artOpen(T?TI('friends'):'img/soc/friends.webp',T?916:1672,T?1717:941,async()=>{aBtn(P([12,12,104,94],[40,45,135,128]),artClose,'Back');aBtn(P([1564,12,1658,94],[780,45,875,128]),artClose,'Home');
    const TB=T?{friends:[30,318,322,405],requests:[328,318,595,405],add:[607,318,892,405]}:{friends:[145,118,605,192],requests:[615,118,1075,192],add:[1085,118,1540,192]};
    if(frTab!=='friends')aTabSwap(TB[frTab],TB.friends);
    Object.entries(TB).forEach(([k,r])=>aBtn(r,()=>{frTab=k;frPage=0;friendsScr()},k));
    const q=aIn(P([226,226,1372,282],[108,456,648,516]),{bg:'#0d0820',ph:frTab==='add'?'Enter Player ID or name':'Enter Player ID',max:30,fs:26,v:frTab==='add'?(friendsScr.q||''):''});
    const Y=T?[637,781,926,1069,1212,1356]:[370,488,606,723,840],rowsWrap=[];let L=[];
    const draw=()=>{rowsWrap.forEach(e=>e.remove());rowsWrap.length=0;const per=Y.length,pg=Math.min(frPage,Math.max(0,Math.ceil(L.length/per)-1)),V=L.slice(pg*per,pg*per+per);
      const add=e=>{rowsWrap.push(e);return e};
      if(L.length>per){const pr=P([1420,288,1600,316],[318,1458,598,1508]),mid=(pr[0]+pr[2])/2;add(aDiv(pr,'<span class="apg">◀ '+(pg+1)+' / '+Math.ceil(L.length/per)+' ▶</span>',T?'apgw':''));add(aBtn([pr[0],pr[1],mid-5,pr[3]],()=>{frPage=Math.max(0,pg-1);draw()}));add(aBtn([mid+5,pr[1],pr[2],pr[3]],()=>{frPage=pg+1;draw()}))}
      Y.forEach((y,i)=>{const it=V[i];if(!it){add(aDiv(P([72,y-56,1600,y+56],[40,y-66,880,y+66]),i===0&&!L.length?'<span class="aempty">'+(frTab==='friends'?'No friends yet. Tap ADD FRIEND and type a Player ID.':frTab==='requests'?'No friend requests right now.':'Type a Player ID or name above and press Enter.')+'</span>':'','arow-off'));return}
        add(aDiv(P([148,y-45,238,y+45],[60,y-50,166,y+50]),avHtml(it.av,it.name)+'<i class="adot'+(isOn(it.lastSeen)?' on':'')+'"></i>','around'));
        add(aDiv(P([300,y-26,725,y+26],[201,y-25,429,y+25]),'<b class="arn">'+H$(it.name||it.pid)+'</b><small class="ars">'+H$(it.sub||it.pid||'')+'</small>',T?'abox2':''));
        add(aBtn(P([140,y-50,730,y+50],[50,y-58,436,y+58]),()=>playerCard(it.pid,it.name),'View'));
        const r1=P([950,y-36,1232,y+36],[462,y-34,647,y+34]),r2=P([1258,y-36,1578,y+36],[662,y-34,877,y+34]);
        if(it.b1)add(relab(r1,it.b1[0],it.b1[2]));add(aBtn(r1,it.b1?it.b1[1]:()=>dmScr(it),'Message'));
        if(it.b2)add(relab(r2,it.b2[0],it.b2[2]));add(aBtn(r2,it.b2?it.b2[1]:()=>challenge(it),'Challenge'))})};
    const load=async()=>{let F=[];try{F=await C.myFriends()}catch(e){}
      if(frTab==='friends'){L=F.filter(f=>f.status==='ok').sort((a,b)=>(isOn(b.lastSeen)-isOn(a.lastSeen))).map(f=>({...f,sub:isOn(f.lastSeen)?'Online now':'Lv '+(f.lv||1)}));const v=q.value.trim().toUpperCase();if(v)L=L.filter(f=>(f.pid+' '+(f.name||'')).toUpperCase().includes(v))}
      if(frTab==='requests')L=F.filter(f=>f.status==='pending').map(f=>f.mine?{...f,sub:'You sent a request',b1:['PENDING…',()=>toast('WAITING FOR THEM')],b2:['CANCEL',async()=>{await C.removeFriend(f.id);load()}]}:{...f,sub:'Wants to be friends',b1:['✓ ACCEPT',async()=>{await C.acceptFriend(f.id);toast('FRIENDS!');load()},'gold'],b2:['DECLINE',async()=>{await C.removeFriend(f.id);load()}]});
      if(frTab==='add'){const v=q.value.trim();L=[];if(v){try{L=(await C.findPlayer(v)).filter(p=>p.pid!==C.user.pid).map(p=>{const f=F.find(x=>x.pid===p.pid);return {...p,sub:f?(f.status==='ok'?'Already friends':'Request pending'):'Lv '+(p.lv||1),b1:[f?(f.status==='ok'?'✓ FRIENDS':'PENDING'):'➕ ADD FRIEND',async()=>{if(f)return;try{await C.friendReq(p.pid);qAdd('soc');toast('REQUEST SENT');load()}catch(e){toast(String(e.message||e).toUpperCase())}},f?'':'gold'],b2:['VIEW',()=>playerCard(p.pid,p.name)]}})}catch(e){}}}
      draw()};
    q.onkeydown=e=>{if(e.key==='Enter'){friendsScr.q=q.value;frPage=0;load()}};q.oninput=()=>{if(frTab==='friends'){frPage=0;load()}};
    aBtn(P([1380,226,1525,280],[680,445,888,522]),()=>{friendsScr.q=q.value;frPage=0;load()},'Search');if(!T)aDiv([1380,226,1525,280],'<span class="ago">'+(frTab==='add'?'FIND':'🔍')+'</span>','apill');
    load()})}

/* ---------- private chat ---------- */
async function dmScr(f){const C=window.CLOUD;if(!C.user)return needSign('Messages');if(isKid())return toast('CHAT IS OFF FOR PLAYERS UNDER 13');if(!f||!f.uid)return toast('ADD AS FRIEND FIRST');
  const T=TALLM(),P=(w,t)=>T?t:w;artOpen.re=()=>dmScr(f);
  artOpen(T?TI('privchat'):'img/soc/privchat.webp',T?916:1672,T?1717:941,()=>{aBtn(P([12,12,104,94],[40,45,135,128]),()=>friendsScr('friends'),'Back');aBtn(P([1564,12,1658,94],[780,45,875,128]),artClose,'Home');
    aDiv(P([110,132,226,246],[62,352,184,466]),avHtml(f.av,f.name)+'<i class="adot'+(isOn(f.lastSeen)?' on':'')+'"></i>','around');aDiv(P([290,166,680,216],[224,386,494,440]),'<b class="arn">'+H$(f.name||f.pid)+'</b>',T?'abox2':'');aBtn(P([100,130,690,250],[50,340,502,476]),()=>playerCard(f.pid,f.name));
    aBtn(P([1042,148,1298,224],[530,378,697,446]),()=>{blockP(f.uid,f.name);toast('BLOCKED');artClose()},'Block');aBtn(P([1325,148,1605,224],[710,378,880,446]),()=>reportSheet(f),'Report');
    const box=aDiv(P([52,282,1622,732],[42,548,874,1298]),'','amsgs');const inp=aIn(P([206,792,1314,868],[134,1382,658,1442]),{bg:'#0c0619',ph:'Type a message...',max:200,fs:32});
    const send=async()=>{const v=cleanTxt(inp.value.trim()).slice(0,200);if(!v)return;inp.value='';try{await C.dmSend(f.uid,v)}catch(e){toast('COULD NOT SEND')}};
    aBtn(P([1352,778,1630,878],[688,1370,882,1452]),send,'Send');inp.onkeydown=e=>{if(e.key==='Enter')send()};aBtn(P([66,780,172,876],[32,1375,112,1452]),()=>emojiPick(inp,T&&[42,1060,874,1296]),'Emoji');
    ART.close=C.dmListen(f.uid,M=>{box.innerHTML=M.length?M.map((m,i)=>'<div class="abub'+(m.uid===C.user.uid?' me':'')+'" data-dx="'+i+'">'+chatTxt(m.text)+rxHtml(m)+'<small>'+new Date(m.t).toLocaleTimeString([],{hour:'numeric',minute:'2-digit'})+'</small></div>').join(''):'<div class="aempty">Say salaam to '+H$(f.name||'your friend')+'! 👋</div>';box.querySelectorAll('[data-dx]').forEach(x=>rxBind(x,M[+x.dataset.dx]));box.scrollTop=box.scrollHeight})})}
function emojiPick(inp,er){const E=['😀','😂','😍','😎','👍','👏','🔥','💪','🏓','🎉','😢','😡','🤝','🙏','⭐','👑'];let p=document.getElementById('aEmo');if(p){p.remove();return}
  p=aDiv(er||[66,560,700,770],E.map(e=>'<button>'+e+'</button>').join(''),'aemo');p.id='aEmo';p.querySelectorAll('button').forEach(b=>b.onclick=()=>{inp.value+=b.textContent;inp.focus();p.remove()})}

/* ---------- global + group chat ---------- */
let gTab='global',gLast=0;
async function globalChat(tab){if(tab)gTab=tab;const C=window.CLOUD;if(!C.user)return needSign('Chat');
  const T=TALLM(),P=(w,t)=>T?t:w;artOpen.re=()=>globalChat();
  artOpen(T?TI('globalchat'):'img/soc/globalchat.webp',T?916:1672,T?1717:941,async()=>{aBtn(P([12,12,104,94],[40,45,135,128]),artClose,'Back');aBtn(P([1564,12,1658,94],[780,45,875,128]),artClose,'Home');
    const tG=P([222,120,830,212],[35,322,465,418]),tR=P([852,120,1436,212],[468,322,888,418]);
    if(gTab==='group')aTabSwap(tR,tG,'<span>🌐 GLOBAL</span>');
    aBtn(tG,()=>globalChat('global'));aBtn(tR,()=>globalChat('group'));
    const box=aDiv(P([52,252,1622,742],[46,472,872,1322]),'<div class="aempty">Loading…</div>','amsgs');const slow=aDiv(P([1052,790,1316,872],[548,1400,704,1466]),'','aslow');
    const stop=t=>{box.innerHTML='<div class="aempty">'+t+'</div>'};
    if(GCFG.offChat&&!IS_ADMIN)return stop('Chat is paused for a moment.');if(C.user.muted)return stop('You are muted and cannot use chat right now.');if(isKid())return stop('Chat is turned off for players under 13.');
    let club=null;if(gTab==='group'){club=await C.myClub();if(!club)return stop('Join a group to chat with your group. <br><button class="btn gold" id="aJoin" style="margin-top:12px">Find a group</button>')||($('aJoin').onclick=()=>{artClose();clubSheet()})}
    if(gTab==='group')relab(P([1050,788,1318,875],[546,1398,706,1468]),T?'GROUP':'GROUP ONLY');const inp=aIn(P([206,794,1010,868],[132,1402,524,1464]),{bg:'#0c0619',ph:'Type a message...',max:gTab==='global'?150:120,fs:30});
    const tick=()=>{const w=Math.ceil((gLast+10000-Date.now())/1000);slow.innerHTML=gTab==='global'&&w>0?'<b>Wait '+w+'s</b>':''};const ti=setInterval(tick,500);
    const send=async()=>{const v=cleanTxt(inp.value.trim());if(!v)return;if(gTab==='global'&&Date.now()-gLast<10000)return toast('SLOW MODE · WAIT A MOMENT');inp.value='';try{if(gTab==='global'){gLast=Date.now();await C.gSend(v.slice(0,150))}else await C.sendChat(club.id,v.slice(0,120));qAdd('chat')}catch(e){toast('COULD NOT SEND')}tick()};
    aBtn(P([1356,782,1622,878],[720,1393,888,1472]),send,'Send');inp.onkeydown=e=>{if(e.key==='Enter')send()};aBtn(P([66,782,172,878],[30,1390,112,1475]),()=>emojiPick(inp,T&&[46,1080,872,1320]),'Emoji');
    const render=M=>{M=M.filter(m=>!BLK().includes(m.uid)&&!BLK().includes(m.pid));box.innerHTML=M.length?M.map((m,i)=>'<div class="agm'+(m.uid===C.user.uid?' me':'')+'" data-gx="'+i+'"><b data-gi="'+i+'">'+H$(m.name||'Player')+'</b> '+chatTxt(m.text)+rxHtml(m)+'</div>').join(''):'<div class="aempty">No messages yet. Say salaam! 👋</div>';box.scrollTop=box.scrollHeight;
      box.querySelectorAll('[data-gx]').forEach(x=>rxBind(x,M[+x.dataset.gx]));box.querySelectorAll('[data-gi]').forEach(x=>x.onclick=()=>{const m=M[+x.dataset.gi];if(m.pid)playerCard(m.pid,m.name);else msgMenu(club,m)})};
    const un=gTab==='global'?C.gListen(render):C.listenChat(club.id,render);ART.close=()=>{clearInterval(ti);un&&un()}})}


/* ================= CLAN vs CLAN battles ================= */
const btWho=()=>window.CLOUD.user&&window.CLOUD.user.uid;
const btFmt=t=>{const d=new Date(t);return d.toLocaleDateString(undefined,{weekday:'short',month:'short',day:'numeric'})+' '+d.toLocaleTimeString(undefined,{hour:'numeric',minute:'2-digit'})};
const btK=b=>b.d?2:1;
function btState(b){const n=b.n||1,res=b.res||{},w={A:0,B:0};for(let i=0;i<n;i++)if(res[i])w[res[i]]++;const all=Object.keys(res).length>=n,late=Date.now()>(b.at||0)+864e5;return {w,done:b.st==='on'&&(all||late),win:w.A>w.B?'A':w.B>w.A?'B':'D'}}
async function btAll(){const R=await netRT();const v=await R.get('battles');return Object.values(v||{}).filter(Boolean)}
function btSideOf(b,cid){return b.A&&b.A.cid===cid?'A':b.B&&b.B.cid===cid?'B':null}
async function btBox(club,box){const C=window.CLOUD,me=btWho(),off=OFF(club.myRole);let L=[];try{L=(await btAll()).filter(b=>btSideOf(b,club.id)&&b.st!=='no'&&Date.now()-(b.at||b.t)<7*864e5).sort((a,b)=>(a.at||0)-(b.at||0))}catch(e){}
  box.innerHTML=(off?'<div class="row" style="margin:0 0 8px"><button class="btn gold" id="btNew">⚔️ Challenge a clan</button></div>':'')+(L.length?'<div class="list">'+L.map(b=>{const sd=btSideOf(b,club.id),op=sd==='A'?b.B:b.A,S=btState(b),k=btK(b),n=b.n||1,P={A:b.pa||[],B:b.pb||[]};
    let h='<div class="li" style="display:block;border-color:#fde047"><b>⚔️ '+H$(b.A.name)+' vs '+H$(b.B.name)+'</b><small style="display:block;color:var(--soft)">'+n+' match'+(n>1?'es':'')+' · '+(b.d?'Doubles':'Singles')+' · '+b.pts+' points · 🕒 '+btFmt(b.at)+'</small>';
    if(b.st==='pending')h+=sd==='B'&&off?'<div class="row" style="margin:6px 0 0"><button class="btn gold" data-bta="'+b.id+'">Accept & pick players</button><button class="btn dark" data-btd="'+b.id+'">Decline</button></div>':'<p style="margin:4px 0 0">⏳ Waiting for '+H$(op.name)+' to accept…</p>';
    else{h+='<div style="margin-top:6px">'+Array.from({length:n},(_,i)=>{const a=P.A.slice(i*k,i*k+k),c=P.B.slice(i*k,i*k+k),r=(b.res||{})[i],mine=[...a,...c].some(x=>x.u===me),open=Date.now()>=(b.at||0)-5*60000&&Date.now()<(b.at||0)+864e5;
        return '<div style="display:flex;align-items:center;gap:6px;margin:3px 0;font-size:13px"><span style="flex:1">'+H$(a.map(x=>x.n).join(' & '))+' <b>vs</b> '+H$(c.map(x=>x.n).join(' & '))+'</span>'+(r?'<b style="color:var(--gold)">🏆 '+H$((r==='A'?b.A:b.B).tag||'')+'</b>':mine?(open?'<button class="btn sm gold" data-btp="'+b.id+'|'+i+'">▶ Play</button>':'<small>opens '+btFmt(b.at)+'</small>'):'<small>'+(open?'playing soon':'not started')+'</small>')+'</div>'}).join('')+'</div>';
      h+='<p style="margin:4px 0 0"><b>Score: '+H$(b.A.tag)+' '+S.w.A+' – '+S.w.B+' '+H$(b.B.tag)+'</b>'+(S.done?' · '+(S.win==='D'?'🤝 Draw':'🏆 '+H$((S.win==='A'?b.A:b.B).name)+' wins!'):'')+'</p>';
      if(S.done&&S.win===sd&&!(WAL.btPaid||{})[b.id]){(WAL.btPaid=WAL.btPaid||{})[b.id]=1;if(!FRZ()){WAL.coins+=150;try{C.addStars(true)}catch(e){}}saveW();setTimeout(()=>toast('CLAN BATTLE WON · +150 COINS'),300)}}
    return h+'</div>'}).join('')+'</div>':'<p style="font-size:13px;color:var(--soft)">No clan battles yet.'+(off?' Challenge another clan!':' Your Leader can challenge another clan.')+'</p>');
  if($('btNew'))$('btNew').onclick=()=>btNew(club);
  box.querySelectorAll('[data-btd]').forEach(x=>x.onclick=async()=>{const R=await netRT();await R.update('battles/'+x.dataset.btd,{st:'no'});toast('DECLINED');btBox(club,box)});
  box.querySelectorAll('[data-bta]').forEach(x=>x.onclick=()=>{const b=L.find(q=>q.id===x.dataset.bta);btPick(club,b.n*btK(b),'Pick your players',async pl=>{const R=await netRT(),codes=Array.from({length:b.n},()=>rcode());await R.update('battles/'+b.id,{st:'on',pb:pl,codes});const txt='⚔️ Clan battle vs '+b.A.name+' · '+btFmt(b.at)+' [BATTLE]';try{await C.sendChat(club.id,txt);await C.clubSettings(club.id,{pin:{text:txt,name:WAL.name||'Leader',t:Date.now()}})}catch(e){}toast('BATTLE ACCEPTED');clubTab='clash';clubSheet()})});
  box.querySelectorAll('[data-btp]').forEach(x=>x.onclick=()=>{const [id,i]=x.dataset.btp.split('|'),b=L.find(q=>q.id===id);btPlay(b,+i)})}
function btPick(club,need,title,done){window.CLOUD.members(club.id).then(M=>{M=M.filter(m=>m.uid&&!String(m.uid).startsWith('cpu'));const sel=[];
  sheet(title,()=>{const draw=()=>{$('shB').innerHTML='<p>Choose <b>'+need+'</b> player'+(need>1?'s':'')+' (in match order).</p><div class="list">'+M.map((m,i)=>{const k=sel.indexOf(i);return '<button class="li" data-bp="'+i+'"'+(k>=0?' style="border-color:var(--gold)"':'')+'><div class="t"><b>'+(k>=0?(k+1)+'. ':'')+H$(m.name||'Player')+'</b><small>'+(m.role||'Member')+'</small></div>'+(k>=0?'✅':'')+'</button>'}).join('')+'</div><div class="row"><button class="btn gold" id="bpGo"'+(sel.length===need?'':' disabled')+'>Confirm ('+sel.length+'/'+need+')</button></div>';
    $('shB').querySelectorAll('[data-bp]').forEach(x=>x.onclick=()=>{const i=+x.dataset.bp,k=sel.indexOf(i);if(k>=0)sel.splice(k,1);else if(sel.length<need)sel.push(i);draw()});
    $('bpGo').onclick=()=>{if(sel.length!==need)return;done(sel.map(i=>({u:M[i].uid,n:M[i].name||'Player'})))}};draw()})}).catch(()=>toast('COULD NOT LOAD MEMBERS'))}
function btNew(club){const C=window.CLOUD;let opp=null,n=3,d=0,pts=11;const pad=x=>String(x).padStart(2,'0'),dt=new Date(Date.now()+36e5),def=dt.getFullYear()+'-'+pad(dt.getMonth()+1)+'-'+pad(dt.getDate())+'T'+pad(dt.getHours())+':00';
  sheet('⚔️ Challenge a clan',()=>{$('shB').innerHTML='<div class="fld"><label>Find a clan (name or #tag)</label><div class="row" style="margin:0"><input id="btQ" placeholder="Clan name" style="flex:1"><button class="btn dark" id="btS">Search</button></div></div><div id="btL" class="list"></div><div id="btF"></div>';
    const find=async()=>{let L=[];try{L=(await C.searchClubs($('btQ').value.trim())).filter(c=>c.id!==club.id)}catch(e){}$('btL').innerHTML=L.length?L.slice(0,8).map((c,i)=>'<button class="li" data-bc="'+i+'"><div class="t"><b>'+(c.badge||'🛡️')+' '+H$(c.name)+'</b><small>['+H$(c.tag||'')+'] · '+(c.count||1)+' members</small></div></button>').join(''):'<small>No clans found.</small>';
      $('btL').querySelectorAll('[data-bc]').forEach(x=>x.onclick=()=>{opp=L[+x.dataset.bc];form()})};
    const form=()=>{$('btL').innerHTML='<div class="li"><div class="t"><b>vs '+(opp.badge||'🛡️')+' '+H$(opp.name)+'</b><small>['+H$(opp.tag||'')+']</small></div></div>';
      $('btF').innerHTML='<p style="margin:8px 0 4px"><b>Matches</b></p><div class="seg" id="btN">'+[1,3,5].map(v=>'<button data-v="'+v+'"'+(v===n?' class="on"':'')+'>'+v+'</button>').join('')+'</div><p style="margin:8px 0 4px"><b>Type</b></p><div class="seg" id="btD"><button data-v="0" class="on">Singles</button><button data-v="1">Doubles</button></div><p style="margin:8px 0 4px"><b>Points</b></p><div class="seg" id="btP"><button data-v="7">7</button><button data-v="11" class="on">11</button></div><div class="fld"><label>Start date & time</label><input type="datetime-local" id="btT" value="'+def+'"></div><div class="row"><button class="btn gold" id="btNext">Next: pick players</button></div>';
      [['btN',v=>n=v],['btD',v=>d=v],['btP',v=>pts=v]].forEach(([id,f])=>$(id).querySelectorAll('button').forEach(b=>b.onclick=()=>{f(+b.dataset.v);$(id).querySelectorAll('button').forEach(q=>q.classList.toggle('on',q===b))}));
      $('btNext').onclick=()=>{const at=new Date($('btT').value).getTime();if(!(at>Date.now()-6e4))return shMsg('Pick a time in the future.');
        btPick(club,n*(d?2:1),'Pick your players',async pl=>{const R=await netRT(),id='BT'+Date.now().toString(36)+Math.random().toString(36).slice(2,5);
          await R.set('battles/'+id,{id,A:{cid:club.id,name:club.name,tag:club.tag||'',by:btWho()},B:{cid:opp.id,name:opp.name,tag:opp.tag||''},n,d,pts,at,st:'pending',pa:pl,t:Date.now()});
          try{await C.sendChat(club.id,'⚔️ We challenged '+opp.name+' to a clan battle · '+btFmt(at)+' [BATTLE]')}catch(e){}toast('CHALLENGE SENT');clubTab='clash';clubSheet()})}};
    $('btS').onclick=find;find()})}
async function btPlay(b,i){const R=await netRT(),code=b.codes[i],me=btWho(),k=btK(b),a=(b.pa||[]).slice(i*k,i*k+k),c=(b.pb||[]).slice(i*k,i*k+k),ia=a.findIndex(x=>x.u===me),ic=c.findIndex(x=>x.u===me);
  const rm=await R.get('rooms/'+code);
  if(ia===0&&!rm){const id=myId();await R.set('rooms/'+code,{host:id,d:!!b.d,s:0,to:b.pts,st:'lobby',t:Date.now(),court:WAL.court||'classic',bt:{id:b.id,i},pl:{[id]:{n:WAL.name||'Player',pid:window.CLOUD.user.pid||'',ch:chKey(),slot:'p',rdy:1,club:b.A.tag||'',fx:myFx(),lg:myLogo(),pv:3}}});R.onDis('rooms/'+code+'/pl/'+id,null);return lobby(code)}
  if(!rm)return toast('WAITING FOR '+(a[0]?a[0].n:'THE OTHER PLAYER').toUpperCase()+' TO OPEN THE MATCH');
  roomJoin(code,ia===1?'p2':ic===0?'a':ic===1?'a2':undefined)}
async function btCheck(){const C=window.CLOUD;if(!C.user||!C.user.club||inMatchNow()||Date.now()-(btCheck.t||0)<60000)return;btCheck.t=Date.now();
  try{const cid=C.user.club,me=btWho(),L=(await btAll()).filter(b=>btSideOf(b,cid));WAL.btSeen=WAL.btSeen||{};
    L.forEach(b=>{const sd=btSideOf(b,cid);
      if(b.st==='pending'&&sd==='B'&&!WAL.btSeen['c'+b.id]){WAL.btSeen['c'+b.id]=1;saveW();ntop({ic:'⚔️',h:'<b>'+H$(b.A.name)+'</b> challenges your clan to a battle · '+btFmt(b.at),ok:'Open',no:'Later',onOk:()=>{clubTab='clash';clubSheet()},onNo:()=>{}})}
      if(b.st==='on'){const k=btK(b);for(let i=0;i<(b.n||1);i++){const pl=[...(b.pa||[]).slice(i*k,i*k+k),...(b.pb||[]).slice(i*k,i*k+k)];if(pl.some(x=>x.u===me)&&!(b.res||{})[i]&&Date.now()>=b.at-5*60000&&Date.now()<b.at+864e5&&!WAL.btSeen['p'+b.id+i]){WAL.btSeen['p'+b.id+i]=1;saveW();ntop({ic:'⚔️',h:'Your clan battle match is ready!',ok:'Play',no:'Later',onOk:()=>btPlay(b,i),onNo:()=>{}})}}}})}catch(e){}}
setInterval(()=>{try{btCheck()}catch(e){}},20000);

/* ---------- quests ---------- */
const QD=[{k:'win',n:'Win 1 match',goal:1,c:100,g:0,i:'win'},{k:'play',n:'Play 3 matches',goal:3,c:80,g:0,i:'play'},{k:'smash',n:'Hit 5 smashes',goal:5,c:60,g:0,i:'smash'},{k:'pts',n:'Win 15 points',goal:15,c:60,g:2,i:'level'},{k:'open',n:'Open 1 chest',goal:1,c:50,g:0,i:'chest'}];
const QW=[{k:'win',n:'Win 5 matches',goal:5,c:0,g:10,i:'win'},{k:'play',n:'Play 15 matches',goal:15,c:0,g:10,i:'play'},{k:'smash',n:'Hit 20 smashes',goal:20,c:0,g:8,i:'smash'},{k:'tour',n:'Win 3 tournament matches',goal:3,c:0,g:12,i:'crown'},{k:'soc',n:'Add a friend or donate in your group',goal:1,c:0,g:5,i:'friend'}];
function qAdd(k,n){n=n||1;misDay();wkDay();WAL.mis[k]=(WAL.mis[k]||0)+n;WAL.wk[k]=(WAL.wk[k]||0)+n;saveW()}
let qTab='daily';
function questsScr(tab){if(tab)qTab=tab;misDay();wkDay();
  const T=TALLM(),P=(w,t)=>T?t:w;artOpen.re=()=>questsScr();
  artOpen(T?TI('quests'):'img/soc/quests.webp',T?916:1672,T?1717:941,()=>{aBtn(P([12,12,104,94],[40,45,135,128]),artClose,'Back');aBtn(P([1564,12,1658,94],[780,45,875,128]),artClose,'Home');
    const tD=P([365,125,840,218],[30,335,480,438]),tW=P([860,125,1335,218],[482,338,888,438]);
    if(qTab==='weekly')aTabSwap(tW,tD,'<span>📅 DAILY</span>');
    aBtn(tD,()=>questsScr('daily'));aBtn(tW,()=>questsScr('weekly'));
    const L=qTab==='daily'?QD:QW,S=qTab==='daily'?WAL.mis:WAL.wk;
    (T?[595,780,963,1147,1332]:[310,445,580,715,848]).forEach((y,i)=>{const m=L[i];if(!m)return;const v=Math.min(m.goal,S[m.k]||0),done=v>=m.goal,cl=S.cl.includes(m.k);
      aDiv(P([307,y-43,393,y+43],[60,y-54,186,y+54]),'<img src="img/soc/qi_'+m.i+'.webp" alt="" class="aqi">','around'+(T?' aqicov':''));
      aDiv(P([424,y-50,958,y-6],[218,y-55,546,y-11]),'<b class="aqt">'+m.n+'</b>');aDiv(P([426,y+10,954,y+30],[226,y+23,540,y+49]),'<i style="width:'+(v/m.goal*100)+'%"></i><em>'+v+' / '+m.goal+'</em>','aqbar');
      aDiv(P([994,y-40,1161,y+40],[578,y-55,691,y+55]),'<span class="aqr">'+(m.c?'<i class="coin"></i>'+m.c:'')+(m.g?' <i class="gem"></i>'+m.g:'')+'</span>','aqrw'+(T?' tall':''));
      const cr=P([1188,y-35,1370,y+35],[708,y-37,876,y+37]);
      if(cl)relab(cr,'✓ DONE');else if(!done)aDiv(cr,'','adim');
      aBtn(cr,()=>{if(cl)return toast('ALREADY CLAIMED');if(!done)return toast('KEEP PLAYING · '+v+' / '+m.goal);S.cl.push(m.k);earn(m.c,m.g);SFX.coin();toast('+'+[m.c?m.c+' COINS':'',m.g?m.g+' GEMS':''].filter(Boolean).join(' + '));questsScr()},'Claim')})})}

/* ---------- 30-day login calendar ---------- */
const calRw=d=>d===30?{c:1000,g:100,o:2}:d===14?{c:300,g:40,o:1}:d===7?{c:200,g:20,o:1}:(()=>{const b=DAYS[(d-1)%7]||{c:100};return {c:b.c||100,g:(b.g&&(d%7))?Math.min(b.g,10):0}})();
function calState(){const c=WAL.cal||(WAL.cal={n:0,last:''});const can=c.last!==localDay()&&GCFG.dailyOn!==false;if(can&&c.n>=30)c.n=0;return {c,can,today:c.n+(can?1:0)}}
function calendarScr(){const {c,can,today}=calState();
  const T=TALLM(),P=(w,t)=>T?t:w;artOpen.re=()=>calendarScr();
  artOpen(T?TI('calendar'):'img/soc/calendar.webp',T?916:1672,T?1717:941,()=>{aBtn(P([12,12,104,94],[40,45,135,128]),artClose,'Back');aBtn(P([1564,12,1658,94],[780,45,875,128]),artClose,'Home');
    const X=[[290,432],[447,585],[600,738],[752,890],[904,1040],[1055,1190],[1200,1390]],YR=[[142,274],[284,414],[428,540],[551,668]];
    const TX=[[48,195],[215,363],[383,532],[552,701],[721,869]],TY=[[360,512],[528,685],[703,855],[870,1020],[1035,1185],[1205,1365]];
    const cell=T?(d=>d===27?[215,1205,363,1365]:d===28?[383,1205,524,1365]:d===29?[542,1205,682,1365]:d===30?[695,1197,873,1378]:(()=>{const r=Math.floor((d-1)/5),k=(d-1)%5;return [TX[k][0],TY[r][0],TX[k][1],TY[r][1]]})()):(d=>d===29?[292,682,488,806]:d===30?[503,682,1390,806]:(()=>{const r=Math.floor((d-1)/7),k=(d-1)%7;return [X[k][0],YR[r][0],X[k][1],YR[r][1]]})());
    for(let d=1;d<=30;d++){const r=cell(d),rw=calRw(d),big=d===7||d===14||d===30,done=d<=c.n,now=can&&d===today;
      const txt=(rw.c?'<span><i class="coin"></i>'+rw.c+'</span>':'')+(rw.g?'<span><i class="gem"></i>'+rw.g+'</span>':'')+(rw.o?'<span>📦×'+rw.o+'</span>':'');
      aDiv(big?(T?[r[0]+8,r[3]-40,r[2]-8,r[3]-6]:[r[0]+8,r[3]-34,r[2]-8,r[3]-4]):[r[0]+6,r[1]+(T?44:38),r[2]-6,r[3]-6],txt,'acal'+(big?' big':'')+(T?' tall':''));
      if(done)aDiv([r[0]+3,r[1]+3,r[2]-3,r[3]-3],'<b>✓</b>','acal-done');if(now)aDiv([r[0]-3,r[1]-3,r[2]+3,r[3]+3],'','acal-now')}
    const cb=P([622,835,1048,910],[152,1420,763,1548]);if(!can)relab(cb,GCFG.dailyOn===false?'PAUSED':'COME BACK TOMORROW');
    aBtn(cb,()=>{const s=calState();if(!s.can)return toast('COME BACK TOMORROW');const d=s.today,rw=calRw(d);s.c.n=d;s.c.last=localDay();WAL.daily.last=localDay();earn(rw.c,rw.g);if(rw.o)WAL.freeOpen=(WAL.freeOpen||0)+rw.o;saveW();SFX.coin();toast('DAY '+d+' · +'+[rw.c?rw.c+' COINS':'',rw.g?rw.g+' GEMS':'',rw.o?rw.o+' FREE OPEN':''].filter(Boolean).join(' + '));calendarScr()},'Claim')})}

/* ---------- Season Pass ---------- */
const SPP2=i=>i===SP_N-1?{leg:1}:(i+1)%10===0?{g:30}:(i+1)%5===0?{o:1}:{c:300+i*20};
const curSeason=()=>(GCFG.season&&GCFG.season.n)||'Season 1';
function spCheck(){WAL.sp=WAL.sp||{xp:0,f:[],p:[],paid:false};if(WAL.sp.season&&WAL.sp.season!==curSeason())WAL.sp={xp:0,f:[],p:[],paid:false};WAL.sp.season=curSeason();return WAL.sp}
const rwIco=r=>r.leg?'<img src="img/soc/schest_closed.webp" alt="">':r.o?'<img src="img/soc/qi_chest.webp" alt="">':r.g?'<i class="gem big"></i>':'<i class="coin big"></i>';
const rwTxt=r=>r.leg?'Legend':r.o?'×'+r.o:r.g?'×'+r.g:'×'+r.c;
let spPage=-1;
function seasonScr(){const S=spCheck(),lv=spLv();if(spPage<0)spPage=Math.max(0,Math.min(SP_N-6,lv-2));const T=TALLM();artOpen.re=()=>seasonScr();if(T)return seasonT(S,lv);
  artOpen('img/soc/seasonpass.webp',1672,941,()=>{aBtn([1584,6,1664,88],artClose,'Close');
    aBtn([1490,6,1562,70],()=>spInfo(),'Info');
    aDiv([600,116,1082,170],'<b class="asub">'+H$(curSeason())+': Pickleball Legends</b>','asubw');
    const end=(GCFG.season&&GCFG.season.end)||(()=>{const d=new Date();return new Date(d.getFullYear(),d.getMonth()+1,1).getTime()})(),ms=Math.max(0,end-Date.now());
    aDiv([1378,104,1548,150],'<b class="aend">'+Math.floor(ms/864e5)+'d '+Math.floor(ms/36e5)%24+'h</b>','aendw');
    aDiv([1062,236,1116,282],'<b class="alv" style="font-size:36px">'+lv+'</b>','alvw');const into=(S.xp||0)%SP_XP;aDiv([1146,224,1620,268],'<i style="width:'+(lv>=SP_N?100:into)+'%"></i><em>'+(lv>=SP_N?'MAX':into+' / '+SP_XP+' XP')+'</em>','aqbar big');
    aBtn([692,212,958,292],()=>questsScr('daily'),'Missions');
    const XS=[[603,758],[773,928],[945,1100],[1115,1270],[1287,1442],[1458,1620]];
    XS.forEach(([x0,x1],k)=>{const i=spPage+k;if(i>=SP_N)return;const ok=lv>i,fc=S.f.includes(i),pc=S.p.includes(i),fr=SPF(i),pr=SPP2(i),cx=(x0+x1)/2;
      const cellH=(r,rw,claimed,can,locked,prem)=>{aDiv(r,'<div class="aspc'+(prem?' prem':'')+(can?' can':'')+'">'+rwIco(rw)+'<b>'+rwTxt(rw)+'</b>'+(claimed?'<i class="ok">✓</i>':locked?'<i class="lk">🔒</i>':'')+'</div>','aspw');aBtn(r,()=>{if(claimed)return toast('CLAIMED');if(locked)return toast(prem&&!S.paid?'PREMIUM ONLY · UPGRADE TO UNLOCK':'REACH LEVEL '+(i+1)+' FIRST');(prem?S.p:S.f).push(i);(prem?spGive2:spGive)(rw);SFX.coin();toast('+'+rwTxt(rw).replace('×','')+(rw.c?' COINS':rw.g?' GEMS':''));seasonScr()})};
      cellH([x0,348,x1,512],fr,fc,ok&&!fc,!ok,false);cellH([x0,600,x1,760],pr,pc,ok&&!pc&&S.paid,!ok||!S.paid,true);
      aDiv([cx-36,532,cx+36,582],'<b>'+(i+1)+'</b>','ahex'+(ok?' on':''))});
    aBtn([566,520,602,592],()=>{spPage=Math.max(0,spPage-6);seasonScr()},'Back');aDiv([566,520,602,592],'<b>‹</b>','aarr');aBtn([1624,520,1660,592],()=>{spPage=Math.min(SP_N-6,spPage+6);seasonScr()},'Next');aDiv([1624,520,1660,592],'<b>›</b>','aarr');
    if(S.paid)relab([40,758,382,868],'✓ PREMIUM ACTIVE','gold');aDiv([40,872,382,906],'<small class="aprice">'+(S.paid?'Thanks for supporting the game!':'$3.99 · this season only')+'</small>');
    aBtn([40,758,382,868],b=>{if(S.paid)return toast('PREMIUM ALREADY ACTIVE');if(kidBlock())return;if(!canTestBuy()&&payReady())return realBuy('pass');if(buyGate())return toast('PURCHASES ARE OFF RIGHT NOW');S.paid=true;saveW();SFX.go();toast('PREMIUM UNLOCKED (TEST)');seasonScr()},'Upgrade')})}
function spGive2(r){spGive(r)}
function spInfo(){sheet('Season Pass',()=>{$('shB').innerHTML='<p>Play matches to earn pass XP ('+SP_XP+' XP per level, '+SP_N+' levels). Free rewards for everyone.</p><p><b>Premium</b> ($3.99, this season only) unlocks the gold track: 3× coins, extra gems, free chests and a Legendary paddle at level '+SP_N+'.</p><p style="font-size:12px;color:var(--soft)">'+NOREF+'</p>'})}
function spBuy(S){if(S.paid)return toast('PREMIUM ALREADY ACTIVE');if(kidBlock())return;if(!canTestBuy()&&payReady())return realBuy('pass');if(buyGate())return toast('PURCHASES ARE OFF RIGHT NOW');S.paid=true;saveW();SFX.go();toast('PREMIUM UNLOCKED (TEST)');seasonScr()}
function seasonT(S,lv){spPage=Math.max(0,Math.min(SP_N-5,spPage));
  artOpen(TI('seasonpass'),916,1717,()=>{aBtn([808,18,900,105],artClose,'Close');aBtn([18,22,98,102],spInfo,'Info');aDiv([18,22,98,102],'<b>i</b>','ainfo');
    aDiv([216,158,696,226],'<b class="asub">'+H$(curSeason())+': Pickleball Legends</b>','asubw');
    const end=(GCFG.season&&GCFG.season.end)||(()=>{const d=new Date();return new Date(d.getFullYear(),d.getMonth()+1,1).getTime()})(),ms=Math.max(0,end-Date.now());
    aDiv([380,262,600,304],'<b class="aend">'+Math.floor(ms/864e5)+'d '+Math.floor(ms/36e5)%24+'h left</b>','aendw');
    aDiv([140,334,228,406],'<b class="alv">'+lv+'</b>','alvT');const into=(S.xp||0)%SP_XP;aDiv([276,359,810,399],'<i style="width:'+(lv>=SP_N?100:into)+'%"></i><em>'+(lv>=SP_N?'MAX':into+' / '+SP_XP+' XP')+'</em>','aqbar big');
    aBtn([483,445,888,528],()=>questsScr('daily'),'Missions');
    const RY=[[678,782],[808,912],[937,1040],[1066,1170],[1195,1302]];
    RY.forEach(([y0,y1],k)=>{const i=spPage+k;if(i>=SP_N)return;const ok=lv>i,fc=S.f.includes(i),pc=S.p.includes(i),fr=SPF(i),pr=SPP2(i),cy=(y0+y1)/2;
      const cellH=(r,rw,claimed,can,locked,prem)=>{aDiv(r,'<div class="aspc row'+(prem?' prem':'')+(can?' can':'')+'">'+rwIco(rw)+'<b>'+rwTxt(rw)+'</b>'+(claimed?'<i class="ok">✓</i>':locked?'<i class="lk">🔒</i>':'')+'</div>','aspw');aBtn(r,()=>{if(claimed)return toast('CLAIMED');if(locked)return toast(prem&&!S.paid?'PREMIUM ONLY · UPGRADE TO UNLOCK':'REACH LEVEL '+(i+1)+' FIRST');(prem?S.p:S.f).push(i);(prem?spGive2:spGive)(rw);SFX.coin();toast('+'+rwTxt(rw).replace('×','')+(rw.c?' COINS':rw.g?' GEMS':''));seasonScr()})};
      cellH([78,y0,398,y1],fr,fc,ok&&!fc,!ok,false);cellH([516,y0,842,y1],pr,pc,ok&&!pc&&S.paid,!ok||!S.paid,true);
      aDiv([424,cy-34,490,cy+34],'<b>'+(i+1)+'</b>','ahex'+(ok?' on':''))});
    aBtn([416,600,498,652],()=>{spPage=Math.max(0,spPage-5);seasonScr()},'Up');aDiv([420,604,494,648],'<b>▲</b>','aarr');aBtn([416,1304,498,1356],()=>{spPage=Math.min(SP_N-5,spPage+5);seasonScr()},'Down');aDiv([420,1306,494,1350],'<b>▼</b>','aarr');
    if(S.paid)relab([128,1393,788,1505],'✓ PREMIUM ACTIVE','gold');aDiv([128,1510,788,1550],'<small class="aprice">'+(S.paid?'Thanks for supporting the game!':'$3.99 · this season only')+'</small>');
    aBtn([128,1393,788,1505],()=>spBuy(S),'Upgrade')})}

/* ---------- group donate ---------- */
function donateScr(club,m,src){const C=window.CLOUD;if(!C.user)return;if(m.uid===C.user.uid)return toast("THAT'S YOU");if(!m.uid)return toast('THIS PLAYER CANNOT GET DONATIONS');
  const D=WAL.don&&WAL.don.d===localDay()?WAL.don:(WAL.don={d:localDay(),n:0});let pick=100;
  const T=TALLM(),P=(w,t)=>T?t:w;artOpen.re=()=>donateScr(club,m,src);const FR=src==='friend';
  artOpen(T?TI('donate'):'img/soc/donate.webp',T?916:1536,T?1717:1024,()=>{aBtn(P([1356,50,1470,160],[780,325,880,415]),()=>{artClose();FR?friendsScr('friends'):clubSheet('members')},'Close');if(FR&&T)aDiv([118,712,800,782],'<b class="dttl">Send coins to your friend</b>','dttlw');
    aDiv(P([306,214,534,442],[158,418,332,596]),avHtml(m.av,m.name),'around afull');aDiv(P([726,234,1290,300],[386,458,798,524]),'<b class="anm dnm">'+H$(m.name||'Member')+'</b>','dnmw');
    aDiv(P([772,340,880,420],[444,555,590,597]),'<b class="alv">'+(T?'Lv ':'')+(m.lv||'·')+'</b>','alvw2');const chk=aDiv([0,0,0,0],'<b>✓</b>','achk');
    const A=T?[[50,[65,828,315,1058]],[100,[334,828,584,1058]],[250,[603,828,853,1058]]]:[[50,[178,553,543,673]],[100,[585,553,955,683]],[250,[998,553,1365,673]]];const ring=aDiv([0,0,0,0],'','aring'),DIM=T?{50:aDiv(A[0][1],'','ddim'),100:aDiv(A[1][1],'','ddim'),250:aDiv(A[2][1],'','ddim')}:{50:aDiv([178,553,543,673],'','ddim'),100:aDiv([580,528,982,688],'','ddim d100'),250:aDiv([998,553,1365,673],'','ddim')};
    const setP=v=>{pick=v;const r=A.find(a=>a[0]===v)[1];ring.style.cssText=aPX([r[0]-6,r[1]-6,r[2]+6,r[3]+6]);Object.entries(DIM).forEach(([k,d])=>d.style.display=+k===v?'none':'flex');chk.style.cssText=aPX([r[2]-50,r[1]-12,r[2]+12,r[1]+50])+';display:'+(v===100&&!T?'none':'flex')};setP(100);
    A.forEach(([v,r])=>aBtn(r,()=>setP(v),v+' coins'));
    aDiv(P([506,729,1067,765],[158,1172,640,1208]),'<i style="width:'+Math.min(100,D.n/500*100)+'%"></i>','aqbar don');aDiv(P([1098,722,1278,772],[680,1158,838,1220]),'<b class="adl">'+D.n+' / 500</b>','adlw');
    aBtn(P([470,815,1060,945],[135,1265,777,1390]),async b=>{if(D.n+pick>500)return toast('DAILY LIMIT IS 500 COINS');if(WAL.coins<pick&&!IS_ADMIN)return toast('NOT ENOUGH COINS');b.disabled=true;try{await C.donate(m.uid,pick);if(!IS_ADMIN)WAL.coins-=pick;D.n+=pick;qAdd('soc');saveW();homeHud();SFX.coin();toast('DONATED '+pick+' COINS TO '+String(m.name||'').toUpperCase());donateScr(club,m,src)}catch(e){toast('COULD NOT DONATE');b.disabled=false}},'Donate')})}

/* ---------- share cards (image) ---------- */
function loadImg(src){return new Promise(r=>{const i=new Image();i.onload=()=>r(i);i.onerror=()=>r(null);i.src=src})}
async function shareCard(){const cvs=document.createElement('canvas');cvs.width=941;cvs.height=1672;const x=cvs.getContext('2d');const bg=await loadImg('img/soc/share.webp');if(bg)x.drawImage(bg,0,0);
  const f=await loadImg(me().face);if(f){x.save();x.beginPath();x.arc(470,548,138,0,6.29);x.clip();x.fillStyle='#1a0b33';x.fillRect(330,408,280,280);const s=Math.max(276/f.width,276/f.height);x.drawImage(f,470-f.width*s/2,548-f.height*s/2,f.width*s,f.height*s);x.restore()}
  const S=WAL.stats,tot=S.w+S.l,lv=lvlOf(WAL.xp);x.textAlign='center';x.textBaseline='middle';const T=(t,X,Y,sz,c)=>{x.font='900 '+sz+'px Nunito, sans-serif';x.lineWidth=6;x.strokeStyle='#000';x.strokeText(t,X,Y);x.fillStyle=c||'#fff';x.fillText(t,X,Y)};
  T(WAL.name||'Player',470,750,58,'#fde68a');T('LV '+lv,310,936,46);T(RANKN(lv),772,936,34,'#fde68a');T(String(tot),213,1275,46);T(String(S.w),477,1275,46);T(tot?Math.round(S.w/tot*100)+'%':'-',740,1275,46);
  T('Play free: pickleballsmashers.club',470,1640,30,'#fff');
  cvs.toBlob(b=>recShare(b,'sws-player-card'),'image/png')}
async function groupShare(club){const cvs=document.createElement('canvas');cvs.width=941;cvs.height=1672;const x=cvs.getContext('2d');const bg=await loadImg('img/soc/groupshare.webp');if(bg)x.drawImage(bg,0,0);
  x.textAlign='center';x.font='900 44px Nunito, sans-serif';x.lineWidth=7;x.strokeStyle='#000';const t=(club.name||'')+' ['+(club.tag||'')+']';x.strokeText(t,470,1590);x.fillStyle='#fde68a';x.fillText(t,470,1590);x.font='800 28px Nunito, sans-serif';x.strokeText('pickleballsmashers.club',470,1640);x.fillStyle='#fff';x.fillText('pickleballsmashers.club',470,1640);
  cvs.toBlob(b=>recShare(b,'sws-group-invite'),'image/png')}

/* ---------- group levels, roles ---------- */
const GLV=[0,500,1500,3500,7000];const glvOf=xp=>{let l=1;GLV.forEach((v,i)=>{if((xp||0)>=v)l=i+1});return l};
const ROLES=['Leader','Co-Leader','Elder','Member'];const roleImg=r=>'img/soc/role_'+({Leader:'leader','Co-Leader':'coleader',Elder:'elder'}[r]||'member')+'.webp';
const canKick=(me,them)=>(['Leader','Co-Leader'].includes(me)&&['Elder','Member'].includes(them))||(me==='Elder'&&them==='Member');
function memberMenu(club,m,meRole){const C=window.CLOUD,self=m.uid===C.user.uid;sheet(m.name||'Member',()=>{const r=m.role||'Member';
  const B=[['card','👤 View player card']];if(!self)B.push(['don','🎁 Donate coins']);
  if(!self&&meRole==='Leader'){if(r!=='Co-Leader')B.push(['co','⭐ Make Co-Leader']);if(r!=='Elder')B.push(['el','🛡️ Make Elder']);if(r!=='Member')B.push(['mem','🙂 Make Member']);B.push(['lead','👑 Make Leader (you become Co-Leader)'])}
  else if(!self&&meRole==='Co-Leader'&&['Elder','Member'].includes(r)){B.push(r==='Elder'?['mem','🙂 Make Member']:['el','🛡️ Make Elder'])}
  if(!self&&canKick(meRole,r))B.push(['kick','🚫 Remove from group']);
  $('shB').innerHTML='<div class="li"><img src="'+roleImg(r)+'" style="width:64px"><div class="t"><b>'+H$(m.name)+'</b><small>'+r+' · ⭐ '+(m.stars||0)+'</small></div></div><div class="list" style="margin-top:8px">'+B.map(([k,l])=>'<button class="div" data-mm="'+k+'"><div><b>'+l+'</b></div></button>').join('')+'</div>';
  $('shB').querySelectorAll('[data-mm]').forEach(x=>x.onclick=async()=>{const k=x.dataset.mm;try{
    if(k==='card'){$('sheet').hidden=true;return playerCard(m.pid,m.name)}if(k==='don'){$('sheet').hidden=true;return donateScr(club,m)}
    if(k==='kick'){if(x.dataset.s!=='1'){x.dataset.s='1';x.querySelector('b').textContent='Tap again to remove '+m.name;return}await C.kick(club.id,m.uid);toast('REMOVED')}
    if(k==='lead'){if(x.dataset.s!=='1'){x.dataset.s='1';x.querySelector('b').textContent='Tap again: '+m.name+' becomes Leader';return}await C.transferLead(club.id,m.uid);toast('NEW LEADER: '+String(m.name).toUpperCase())}
    if(k==='co')await C.setRole(club.id,m.uid,'Co-Leader');if(k==='el')await C.setRole(club.id,m.uid,'Elder');if(k==='mem')await C.setRole(club.id,m.uid,'Member');
    toast('UPDATED');clubSheet('members')}catch(e){toast('NOT ALLOWED')}})})}
function clubStyleSheet(club){sheet('Group badge & banner',()=>{$('shB').innerHTML='<p>Badge</p><div class="abadges">'+Array.from({length:24},(_,i)=>'<button data-bg="'+i+'" class="'+(club.bimg===i?'on':'')+'"><img src="img/soc/badge_'+i+'.webp" alt=""></button>').join('')+'</div><p>Banner</p><div class="abanners">'+Array.from({length:6},(_,i)=>'<button data-bn="'+i+'" class="'+(club.banner===i?'on':'')+'"><img src="img/soc/banner_'+i+'.webp" alt=""></button>').join('')+'</div>';
  $('shB').querySelectorAll('[data-bg]').forEach(x=>x.onclick=async()=>{club.bimg=+x.dataset.bg;await window.CLOUD.clubStyle(club.id,{bimg:club.bimg});shRender()});
  $('shB').querySelectorAll('[data-bn]').forEach(x=>x.onclick=async()=>{club.banner=+x.dataset.bn;await window.CLOUD.clubStyle(club.id,{banner:club.banner});shRender()})})}


/* ---------- message friends during a match (match pauses while open) ---------- */
let GM={prev:null,srv:false,un:null};
function gmPause(){if(['serve','rally','point'].includes(state)){GM.prev=state;GM.srv=!$('srvB').hidden;state='pause';$('srvB').hidden=true}}
function gmClose(){if(GM.un){try{GM.un()}catch(e){}GM.un=null}const p=$('gmS');if(p)p.hidden=true;if(GM.prev){state=GM.prev;GM.prev=null;if(GM.srv)$('srvB').hidden=false}}
function gmPanel(title,html,back){let p=$('gmS');if(!p){p=document.createElement('div');p.id='gmS';document.body.appendChild(p)}p.hidden=false;
  p.innerHTML='<div class="gmc"><div class="gmh">'+(back?'<button id="gmBk">◀</button>':'<span></span>')+'<b>'+title+'</b><button id="gmX">✕</button></div><div class="gmb">'+html+'</div></div>';
  $('gmX').onclick=gmClose;if(back)$('gmBk').onclick=back;p.onclick=e=>{if(e.target===p)gmClose()}}
async function gameMsg(){const C=window.CLOUD;if(!C.user)return toast('SIGN IN TO MESSAGE FRIENDS');if(isKid())return toast('CHAT IS OFF FOR PLAYERS UNDER 13');gmPause();if(GM.un){try{GM.un()}catch(e){}GM.un=null}
  gmPanel('Message a friend','<p class="gmn">Loading friends…</p>');let F=[];try{F=(await C.myFriends()).filter(f=>f.status==='ok')}catch(e){}
  F.sort((a,b)=>isOn(b.lastSeen)-isOn(a.lastSeen));
  gmPanel('Message a friend',F.length?'<p class="gmn">⏸ Match paused while you chat</p>'+F.map((f,i)=>'<button class="gmf" data-gf="'+i+'"><i class="'+(isOn(f.lastSeen)?'on':'')+'"></i><b>'+H$(f.name||f.pid)+'</b><small>'+(isOn(f.lastSeen)?'Online':'Offline')+'</small></button>').join(''):'<p class="gmn">No friends yet. Add friends from the 👥 button on the home screen.</p>');
  document.querySelectorAll('[data-gf]').forEach(x=>x.onclick=()=>gameThread(F[+x.dataset.gf]))}
function gameThread(f){const C=window.CLOUD;gmPanel(H$(f.name||f.pid),'<div class="gmm" id="gmM"><p class="gmn">Loading…</p></div><div class="gmi"><input id="gmIn" maxlength="200" placeholder="Type a message…"><button id="gmSd">Send</button></div><div class="gmq">'+['GG! 🏓','Play later?','Nice shot! 🔥','Salaam! 👋'].map(t=>'<button>'+t+'</button>').join('')+'</div>',gameMsg);
  const send=async t=>{const v=cleanTxt(String(t||'').trim()).slice(0,200);if(!v)return;try{await C.dmSend(f.uid,v);$('gmIn').value=''}catch(e){toast('COULD NOT SEND')}};
  $('gmSd').onclick=()=>send($('gmIn').value);$('gmIn').onkeydown=e=>{e.stopPropagation();if(e.key==='Enter')send($('gmIn').value)};document.querySelectorAll('.gmq button').forEach(b=>b.onclick=()=>send(b.textContent));
  if(GM.un){try{GM.un()}catch(e){}}GM.un=C.dmListen(f.uid,M=>{const box=$('gmM');if(!box)return;const MS=M.slice(-30);box.innerHTML=MS.length?MS.map((m,i)=>'<div class="gmbub'+(m.uid===C.user.uid?' me':'')+'" data-mx="'+i+'">'+chatTxt(m.text)+rxHtml(m)+'</div>').join(''):'<p class="gmn">Say salaam to '+H$(f.name||'your friend')+'! 👋</p>';box.querySelectorAll('[data-mx]').forEach(x=>rxBind(x,MS[+x.dataset.mx]));box.scrollTop=box.scrollHeight})}


/* ask to turn tall at match start (phone sideways); match waits until tall or "keep sideways" */
let SID=null;function sidLand(){return innerWidth>innerHeight&&innerHeight<600&&('ontouchstart' in window)}
function sidCheck(){if(WAL.side||!sidLand()||!document.body.classList.contains('inmatch'))return;if(['serve','rally','point','pre'].includes(state)&&!SID){SID={st:state,srv:!$('srvB').hidden};state='pause';$('srvB').hidden=true;$('sidP').hidden=false}}
function sidHide(){$('sidP').hidden=true;if(SID){state=SID.st;if(SID.srv)$('srvB').hidden=false;SID=null}}
addEventListener('resize',()=>{if(SID&&!sidLand())sidHide()});


/* screen turning: the store app and Android full screen can turn the screen by themselves; iPhone Safari cannot */
async function tryLock(o){try{const C=window.Capacitor,SO=C&&C.Plugins&&C.Plugins.ScreenOrientation;if(SO){await SO.lock({orientation:o});return true}}catch(e){}
  try{if(/Android/i.test(navigator.userAgent)&&document.documentElement.requestFullscreen&&!document.fullscreenElement)await document.documentElement.requestFullscreen();await screen.orientation.lock(o);return true}catch(e){return false}}
function orientFor(m){tryLock(m?(WAL.orient==='side'?'landscape':'portrait'):'landscape')}
document.addEventListener('pointerdown',function f(){document.removeEventListener('pointerdown',f,true);if(/Android/i.test(navigator.userAgent))orientFor(document.body.classList.contains('inmatch'))},true);


/* ---------- clans: types, IDs, invites, requests, polls, reactions ---------- */
const CTYPES=[['open','🔓 Open'],['invite','✉️ Invite only'],['closed','🔒 Closed']],CTI={open:'🔓 Open',invite:'✉️ Invite only',closed:'🔒 Closed'};
const OFF=r=>['Leader','Co-Leader'].includes(r),OFFE=r=>['Leader','Co-Leader','Elder'].includes(r);
async function clubJoin(c){const C=window.CLOUD;if(!C.user)return needSign('Clubs');if(!c)return toast('CLUB NOT FOUND');if(c.minLv>1&&lvlOf(WAL.xp)<c.minLv)return shMsg('You need level '+c.minLv+' to join '+c.name+'. You are level '+lvlOf(WAL.xp)+'.');
  try{const r=await C.joinClub(c.id);if(r==='requested'){WAL.req={cid:c.id,name:c.name};saveW();shMsg('Request sent to '+c.name+'! You join automatically once a Leader, Co-Leader or Elder accepts.');return}WAL.req=null;saveW();toast('JOINED!');clubSheet('members')}catch(er){shMsg(er.message)}}
async function reqCheck(){const C=window.CLOUD;if(!WAL.req||!C.user||C.user.club)return;try{const st=await C.reqStatus(WAL.req.cid);if(st==='ok'){const c=await C.clubById(WAL.req.cid);await C.joinClub(WAL.req.cid);note('🎉 You were accepted into '+(c?c.name:'the club')+'!',3500);WAL.req=null;saveW()}else if(st===null){WAL.req=null;saveW()}}catch(e){}}
function clanLink(code){return 'https://pickleballsmashers.club/?clan='+encodeURIComponent(code)}
async function clanInvite(club){const C=window.CLOUD,code=await C.ensureCode(club),url=clanLink(code),txt='Join my club "'+club.name+'" on Pickleball Smashers! Club ID #'+code;
  sheet('Invite to '+club.name,()=>{$('shB').innerHTML='<p>Club ID: <b style="font-size:20px;letter-spacing:2px;color:var(--gold)">#'+H$(code)+'</b></p><div class="fld"><label>Invite link</label><input id="ivL" readonly value="'+H$(url)+'"></div><div class="row"><button class="btn gold" id="ivS">📤 Share link</button><button class="btn" id="ivC">📋 Copy</button><button class="btn dark" id="ivI">🖼️ Invite picture</button></div><p style="font-size:12px;color:var(--soft)">Anyone with the link sees your club and can join'+((club.type||'open')==='invite'?' after you accept them':'')+'.</p>';
    $('ivS').onclick=async()=>{try{if(navigator.share){await navigator.share({title:'Pickleball Smashers',text:txt,url});return}}catch(e){if(e.name==='AbortError')return}try{await navigator.clipboard.writeText(txt+' '+url);toast('LINK COPIED')}catch(e){}};
    $('ivC').onclick=async()=>{try{await navigator.clipboard.writeText(url);toast('LINK COPIED')}catch(e){$('ivL').select()}};$('ivI').onclick=()=>groupShare(club)})}
function clanSettings(club){const C=window.CLOUD;let ty=club.type||'open';sheet('Club settings',()=>{$('shB').innerHTML='<div class="fld"><label>Description</label><textarea id="csD" maxlength="160" rows="3" style="width:100%">'+H$(club.desc||'')+'</textarea></div><div class="fld"><label>Who can join</label><div class="seg" id="csTy">'+CTYPES.map(([k,l])=>'<button data-ty="'+k+'" class="'+(ty===k?'on':'')+'">'+l+'</button>').join('')+'</div></div><div class="fld"><label>Minimum level</label><select id="csL">'+[1,3,5,10,15,20,30].map(v=>'<option value="'+v+'"'+((club.minLv||1)===v?' selected':'')+'>Level '+v+'+</option>').join('')+'</select></div><div class="row"><button class="btn gold" id="csGo">Save</button>'+(club.myRole==='Leader'?'<button class="btn dark" id="csSty">🎨 Badge & banner</button>':'')+'</div>';
  $('csTy').querySelectorAll('[data-ty]').forEach(x=>x.onclick=()=>{ty=x.dataset.ty;$('csTy').querySelectorAll('button').forEach(y=>y.classList.toggle('on',y===x))});if($('csSty'))$('csSty').onclick=()=>clubStyleSheet(club);
  $('csGo').onclick=async()=>{const o={desc:cleanTxt($('csD').value.trim()).slice(0,160),type:ty,minLv:+$('csL').value};try{await C.clubSettings(club.id,o);Object.assign(club,o);toast('SAVED');clubSheet('members')}catch(e){shMsg('Only the Leader and Co-Leaders can change settings.')}}})}
async function clanPreview(code){const C=window.CLOUD;let c=null;try{c=await C.clubById(String(code).replace(/^#/,'').toUpperCase())}catch(e){}if(!c)return toast('CLUB NOT FOUND');
  sheet(c.badge+' '+c.name,()=>{const cap=25+5*glvOf(c.xp),ty=c.type||'open';$('shB').innerHTML='<div class="gban" style="background-image:url(img/soc/banner_'+(c.banner||0)+'.webp)"><div class="gbadge"><img class="gfr" src="img/soc/frame_'+glvOf(c.xp)+'.webp" alt="">'+(c.bimg!=null?'<img class="gbi" src="img/soc/badge_'+c.bimg+'.webp" alt="">':'<span class="gbe">'+H$(c.badge||'🛡️')+'</span>')+'</div><div class="gbt"><b>'+H$(c.name)+'</b><small>#'+H$(c.code||c.id)+' · ['+H$(c.tag)+']</small><small>'+c.count+'/'+cap+' members · '+CTI[ty]+(c.minLv>1?' · Level '+c.minLv+'+':'')+'</small></div></div>'+(c.desc?'<p>'+H$(c.desc)+'</p>':'')+'<div class="row"><button class="btn gold" id="cpJ"'+(ty==='closed'?' disabled':'')+'>'+(ty==='closed'?'Closed':ty==='invite'?'Request to join':'Join club')+'</button></div>';
    $('cpJ').onclick=()=>{if(C.user&&C.user.club&&C.user.club!==c.id)return shMsg('Leave your current club first.');clubJoin(c)}})}
function clanPolls(club,cb){const C=window.CLOUD;C.polls(club.id).then(L=>{const me=C.user.uid;cb.innerHTML=(OFF(club.myRole)?'<div class="row"><button class="btn gold" id="plNew">📊 New poll</button></div>':'<p style="font-size:12px;color:var(--soft)">Leaders and Co-Leaders can start polls.</p>')+(L.length?L.map(p=>{const tot=p.votes.length,mine=(p.votes.find(v=>v.uid===me)||{}).o;return '<div class="li" style="display:block"><b>'+H$(p.q)+'</b><small style="display:block;color:var(--soft)">by '+H$(p.name||'Leader')+' · '+tot+' vote'+(tot===1?'':'s')+'</small>'+p.opts.map((o,i)=>{const n=p.votes.filter(v=>v.o===i).length,pc=tot?Math.round(n/tot*100):0;return '<button class="pollo'+(mine===i?' on':'')+'" data-pvo="'+p.id+'|'+i+'"><i style="width:'+pc+'%"></i><span>'+H$(o)+'</span><em>'+pc+'%</em></button>'}).join('')+(OFF(club.myRole)?'<button class="pdel" data-pd="'+p.id+'">🗑 Remove poll</button>':'')+'</div>'}).join(''):'<p>No polls yet.</p>');
  cb.querySelectorAll('[data-pvo]').forEach(x=>x.onclick=async()=>{const [id,o]=x.dataset.pvo.split('|');try{await C.vote(club.id,id,+o);SFX.tap();clanPolls(club,cb)}catch(e){toast('COULD NOT VOTE')}});
  cb.querySelectorAll('[data-pd]').forEach(x=>x.onclick=async()=>{if(x.dataset.s!=='1'){x.dataset.s='1';x.textContent='Tap again to remove';return}await C.delPoll(club.id,x.dataset.pd);clanPolls(club,cb)});
  if($('plNew'))$('plNew').onclick=()=>sheet('New poll',()=>{$('shB').innerHTML='<div class="fld"><label>Question</label><input id="pq" maxlength="100" placeholder="When should we play Club Clash?"></div>'+[1,2,3,4].map(i=>'<div class="fld"><label>Option '+i+(i>2?' (optional)':'')+'</label><input class="po" maxlength="40"></div>').join('')+'<div class="row"><button class="btn gold" id="pGo">Post poll</button></div>';
    $('pGo').onclick=async()=>{const q=cleanTxt($('pq').value.trim()),opts=[...document.querySelectorAll('.po')].map(x=>cleanTxt(x.value.trim())).filter(Boolean);if(q.length<3)return shMsg('Write a question.');if(opts.length<2)return shMsg('Add at least 2 options.');try{await C.newPoll(club.id,q,opts);const pt='📊 New poll: '+q+' ('+opts.join(' / ')+') [POLL]';try{await C.sendChat(club.id,pt)}catch(e){}try{await C.clubSettings(club.id,{pin:{text:pt,name:WAL.name||'Leader',t:Date.now()}})}catch(e){}toast('POLL POSTED · SENT TO CLAN CHAT');clubTab='polls';clubSheet()}catch(e){shMsg('Only the Leader and Co-Leaders can post polls.')}}})}).catch(()=>{cb.innerHTML='<p>Could not load polls.</p>'})}
function clanReqs(club,cb){const C=window.CLOUD;C.reqs(club.id).then(L=>{cb.innerHTML=L.length?'<div class="list">'+L.map((r,i)=>'<div class="li"><div class="t"><b>'+H$(r.name||'Player')+'</b><small>'+H$(r.pid||'')+' · wants to join</small></div><button data-ra="'+i+'">Accept</button><button class="dark" data-rd="'+i+'">Decline</button></div>').join('')+'</div>':'<p>No join requests right now.</p>';
  cb.querySelectorAll('[data-ra]').forEach(x=>x.onclick=async()=>{await C.answerReq(club.id,L[+x.dataset.ra].uid,true);toast('ACCEPTED');clanReqs(club,cb)});cb.querySelectorAll('[data-rd]').forEach(x=>x.onclick=async()=>{await C.answerReq(club.id,L[+x.dataset.rd].uid,false);toast('DECLINED');clanReqs(club,cb)})}).catch(()=>{cb.innerHTML='<p>Could not load requests.</p>'})}
/* emoji reactions on any message: long-press (or right-click) a message */
const RXE=['❤️','👍','😂','😮','😢','🔥'];
function rxHtml(m){const r=m.r||{},me=window.CLOUD.user&&window.CLOUD.user.uid,cnt={};Object.values(r).forEach(e=>cnt[e]=(cnt[e]||0)+1);const k=Object.keys(cnt);return k.length?'<div class="rx">'+k.map(e=>'<span class="'+(r[me]===e?'me':'')+'">'+e+' '+cnt[e]+'</span>').join('')+'</div>':''}
function rxBind(el,m){if(!m||!m.path)return;let t=null;const open=ev=>{ev&&ev.preventDefault&&ev.preventDefault();rxPick(el,m)};el.addEventListener('contextmenu',open);el.addEventListener('pointerdown',()=>{t=setTimeout(()=>{t='done';rxPick(el,m)},450)});['pointerup','pointerleave','pointercancel'].forEach(k=>el.addEventListener(k,()=>{if(t&&t!=='done')clearTimeout(t)}));el.addEventListener('click',ev=>{if(t==='done'){ev.stopPropagation();ev.preventDefault();t=null}},true);
  const rx=el.querySelector('.rx');if(rx)rx.addEventListener('click',ev=>{ev.stopPropagation();rxPick(el,m)})}
function rxPick(el,m){document.querySelectorAll('.rxp').forEach(x=>x.remove());const C=window.CLOUD;if(!C.user)return;const p=document.createElement('div');p.className='rxp';const r=el.getBoundingClientRect(),mine=(m.r||{})[C.user.uid];p.innerHTML=RXE.map(e=>'<button'+(mine===e?' style="background:#f5c51840;border-radius:50%"':'')+'>'+e+'</button>').join('');document.body.appendChild(p);
  const w=p.offsetWidth;p.style.left=Math.max(6,Math.min(innerWidth-w-6,r.left+r.width/2-w/2))+'px';p.style.top=Math.max(6,r.top-p.offsetHeight-6)+'px';
  p.querySelectorAll('button').forEach(b=>b.onclick=async ev=>{ev.stopPropagation();const e=b.textContent;p.remove();try{await C.react(m.path,mine===e?null:e);SFX.tap();m.r=m.r||{};if(mine===e)delete m.r[C.user.uid];else m.r[C.user.uid]=e}catch(er){toast('COULD NOT REACT')}});
  setTimeout(()=>document.addEventListener('pointerdown',function cl(ev){if(!p.contains(ev.target)){p.remove();document.removeEventListener('pointerdown',cl)}}),0)}
/* ?clan=CODE invite links */
(function(){try{const q=new URLSearchParams(location.search).get('watch');if(!q)return;const go=()=>{const C=window.CLOUD;if(C&&C.user&&!$('home').hidden){try{history.replaceState(null,'',location.pathname+'?play=1')}catch(e){}if(q.length===5)specJoin(q.toUpperCase());else onlineSheet()}else setTimeout(go,800)};setTimeout(go,2500)}catch(e){}})();
(function(){try{const q=new URLSearchParams(location.search).get('clan');if(!q)return;const go=()=>{if(window.CLOUD&&window.CLOUD.clubById){clanPreview(q);try{history.replaceState(null,'',location.pathname)}catch(e){}}else setTimeout(go,800)};setTimeout(go,2500)}catch(e){}})();


/* ---------- first-time tour (coach marks, with Skip) ---------- */
const TOURS=[['mStory','Start here! Story Mode is free: beat 5 rivals to become champion.'],['mQuick','Quick Match: pick a coin entry. Win double, or get coins back with a good paddle.'],['mTour','Tournaments: pay an entry, win 3 matches in a row for big prizes and gems.'],['qDaily','Claim free daily rewards every day. Day 7, 14 and 30 are big!'],['qMis','Quests give coins and gems for playing.'],['qShop','The Shop has players, paddles and courts.'],['nGrp','Join or create a club to chat and win gems together.'],['frB','Add friends and message them.'],['hProf','Your profile, stats and settings live here. Have fun! 🏓']];
function tourStart(force){if($('tourL')||(!force&&(WAL.tourDone||IS_ADMIN)))return;let i=0;const box=document.createElement('div');box.id='tourL';document.body.appendChild(box);
  const end=()=>{box.remove();WAL.tourDone=1;saveW()};
  const show=()=>{if(!$('sheet').hidden||!$('home')||$('home').hidden){box.remove();return}const st=TOURS[i];if(!st)return end();const el=(document.body.classList.contains('tallh')&&$('t_'+st[0]))||$(st[0]);if(!el||$('home').hidden){i++;return show()}const r=el.getBoundingClientRect();if(!r.width){i++;return show()}
    const pad=6,cx=r.left+r.width/2,below=r.top<innerHeight/2;
    box.innerHTML='<div class="tHole" style="left:'+(r.left-pad)+'px;top:'+(r.top-pad)+'px;width:'+(r.width+pad*2)+'px;height:'+(r.height+pad*2)+'px"></div><div class="tTip" style="left:'+Math.max(8,Math.min(innerWidth-268,cx-130))+'px;'+(below?'top:'+(r.bottom+12):'top:'+Math.max(8,r.top-12-118))+'px"><b>'+(i+1)+' / '+TOURS.length+'</b><p>'+st[1]+'</p><div><button id="tSk">Skip tour</button><button id="tNx" class="gold">'+(i===TOURS.length-1?'Done':'Next ▶')+'</button></div></div>';
    $('tSk').onclick=e=>{e.stopPropagation();end()};$('tNx').onclick=e=>{e.stopPropagation();SFX.tap();i++;show()}};
  show()}


/* ================= ONLINE MATCHES (Realtime Database) ================= */
let ONL=null,NETR=null,VF=1,RSH={},NETQ=[],NETSEQ=0;
const OSTK=[0,50,100,250,500],TABID=(()=>{try{let t=sessionStorage.getItem('psTab');if(!t){t=Math.random().toString(36).slice(2,7);sessionStorage.setItem('psTab',t)}return t}catch(e){return 'x'}})();
const myId=()=>{const C=window.CLOUD;if(!C.user)return null;return C.mode==='demo'?C.user.uid+'-'+TABID:C.user.uid};
const netRT=async()=>{if(NETR)return NETR;if(!window.CLOUD.rtdb)throw new Error('Online play is not available yet');NETR=await window.CLOUD.rtdb();return NETR};
const chByN=n=>(String(n).startsWith('cu:')&&CUC[String(n).slice(3)])||BASE.concat(ALLPLAY()).find(c=>c.n===n)||BASE[0];
const rcode=()=>Array.from({length:5},()=>'23456789ABCDEFGHJKMNPQRSTUVWXYZ'[Math.floor(Math.random()*31)]).join('');
const SLOTS1=['p','a'],SLOTS2=['p','p2','a','a2'],SLN={p:'Team 1',p2:'Team 1',a:'Team 2',a2:'Team 2'};
function onlineSheet(){if(rjGate(onlineSheet))return;const C=window.CLOUD;if(!C.user)return needSign('Online matches');if(isKid())return sheet('Online',()=>{$('shB').innerHTML='<p>Online matches are for players 13 and older. You can still play Story, Quick Match and Tournaments!</p>'});
  let md='single',stk=0;
  sheet('Online Match',()=>{$('shB').innerHTML='<div class="row" style="margin:0 0 6px"><button class="btn gold mmbig" id="onFind">⚡ Find a match<small>Random player near your 🏆 '+(WAL.tr||0).toLocaleString()+'</small></button></div><div class="row" style="margin:0 0 6px"><button class="btn mmbig chbtn" id="onCh">⚔️ Challenge online friends<small>First friend to accept plays you</small></button></div><p style="margin:0 0 4px">Or play real friends, live 🌐</p><div class="seg" id="onM"><button data-m="single" class="on">Singles (2)</button><button data-m="dbl">Doubles (4)</button></div>'+
    '<p style="margin:8px 0 4px;font-size:13px">✅ <b>Free to play</b> · winners get coins <small style="display:block;color:var(--soft)">Matches with friends are just for fun · max '+(+GCFG.capSame||2)+' paid wins vs the same player a day</small></p>'+
    '<p style="margin:8px 0 4px">Points to win</p><div class="seg" id="onP">'+[7,11].map(v=>'<button data-p="'+v+'" class="'+(ptsPick()===v?'on':'')+'">'+v+(v===7?' · fast':' · normal')+'</button>').join('')+'</div>'+
    '<div class="row" style="margin-top:8px"><button class="btn gold" id="onNew">➕ Create match & invite</button></div><div class="row"><input id="onCode" maxlength="5" placeholder="Room code" style="text-transform:uppercase;flex:1"><button class="btn" id="onJoin">Join</button></div>'+
    '<p style="margin:10px 0 4px">👀 Watch live matches</p><div id="onLive"><small>Loading…</small></div>';
    $('onM').querySelectorAll('[data-m]').forEach(x=>x.onclick=()=>{md=x.dataset.m;$('onM').querySelectorAll('button').forEach(y=>y.classList.toggle('on',y===x))});
    $('onP').querySelectorAll('[data-p]').forEach(x=>x.onclick=()=>{WAL.pts=+x.dataset.p;saveW();$('onP').querySelectorAll('button').forEach(y=>y.classList.toggle('on',y===x))});
    $('onFind').onclick=()=>findMatch();$('onCh').onclick=()=>chFriends();$('onNew').onclick=()=>roomCreate(md,stk);$('onJoin').onclick=()=>{const c=$('onCode').value.trim().toUpperCase();if(c.length<5)return shMsg('Type the 5-letter room code.');roomJoin(c)};
    const ldLive=()=>netRT().then(R=>R.get('live')).then(L=>{const e=$('onLive');if(!e)return;const A=Object.entries(L||{}).filter(([k,v])=>v&&Date.now()-v.t<15*60000).slice(-15).reverse();
      e.innerHTML=A.length?'<div class="list">'+A.map(([k,v])=>'<div class="li"><div class="t"><b>'+H$(v.n||'Live match')+'</b><small>'+(v.d?'Doubles':'Singles')+(v.s?' · '+v.s+' coins':'')+' · '+H$(v.sc||'0–0')+'</small></div><button data-w="'+k+'">Watch</button></div>').join('')+'</div>':'<small>No live matches right now.</small>';
      e.querySelectorAll('[data-w]').forEach(x=>x.onclick=()=>specJoin(x.dataset.w))}).catch(er=>{const e=$('onLive');if(e)e.innerHTML='<small>'+H$(er.message||'Online is not available.')+'</small>'});ldLive();clearInterval(onlineSheet.li);onlineSheet.li=setInterval(()=>{if(!$('onLive')||$('sheet').hidden)return clearInterval(onlineSheet.li);ldLive()},6000)})}
async function onRematch(o){try{const R=await netRT(),id=myId();state='menu';showHome();
  const nx=await R.get('rooms/'+o.code+'/nx');if(nx&&nx!==o.code){const r2=await R.get('rooms/'+nx);if(r2&&r2.st==='lobby')return roomJoin(nx)}
  const code=rcode(),d=!!o.d;await R.set('rooms/'+code,{host:id,d,s:0,to:ptsPick(),st:'lobby',t:Date.now(),court:WAL.court||'classic',pl:{[id]:{n:WAL.name||'Player',pid:window.CLOUD.user.pid||'',ch:chKey(),slot:'p',rdy:1,club:(CLUBC&&CLUBC.tag)||'',fx:myFx(),lg:myLogo(),pv:3}}});
  R.onDis('rooms/'+code+'/pl/'+id,null);try{await R.update('rooms/'+o.code,{nx:code})}catch(e){}
  const us=[...new Set(Object.values(o.slots||{}))].filter(u=>u&&u!==id&&!String(u).startsWith('bot'));
  for(const u of us){try{await R.set('invites/'+u+'/'+code,{from:id,n:WAL.name||'Player',d:d?1:0,s:0,t:Date.now(),rm:1})}catch(e){}}
  toast(us.length?'REMATCH SENT!':'REMATCH READY');lobby(code)}catch(e){shMsg('Could not start a rematch. Try Play with Friends.')}}
async function roomCreate(md,stk){try{const R=await netRT(),code=rcode(),id=myId(),d=md==='dbl';
  await R.set('rooms/'+code,{host:id,d,s:stk,to:ptsPick(),st:'lobby',t:Date.now(),court:WAL.court||'classic',pl:{[id]:{n:WAL.name||'Player',pid:window.CLOUD.user.pid||'',ch:chKey(),slot:'p',rdy:1,club:(CLUBC&&CLUBC.tag)||'',fx:myFx(),lg:myLogo(),pv:3}}});
  R.onDis('rooms/'+code+'/pl/'+id,null);lobby(code);setTimeout(()=>{if(lobby.cur===code&&!$('sheet').hidden&&$('shT').textContent==='Match '+code)inviteFriends(code,{host:id,d,s:stk,pl:{[id]:1}})},500)}catch(e){shMsg(e.message||'Could not create a match.')}}
async function roomJoin(code,asSlot){try{const R=await netRT(),rm=await R.get('rooms/'+code);if(!rm)return shMsg('This match has ended or was cancelled.');if(rm.st!=='lobby')return rm.st==='play'?specJoin(code):shMsg('That match has ended.');
  if(rm.s&&WAL.coins<rm.s&&!IS_ADMIN)return shMsg('You need '+rm.s+' coins to join this match.');const id=myId(),used=Object.values(rm.pl||{}).map(p=>p.slot).concat(Object.keys(rm.bots||{})),free=(rm.d?SLOTS2:SLOTS1).find(x=>!used.includes(x)&&(!asSlot||x===asSlot))||(rm.d?SLOTS2:SLOTS1).find(x=>!used.includes(x));
  if(!free&&!(rm.pl||{})[id])return rm.ch?sheet('⚔️ Too late!',()=>{$('shB').innerHTML='<p style="text-align:center">Someone else accepted first. Try next time! 💛</p><div class="row"><button class="btn gold" id="tlF">⚡ Find a match</button><button class="btn dark" id="tlB">OK</button></div>';$('tlF').onclick=()=>findMatch();$('tlB').onclick=()=>{$('sheet').hidden=true}}):shMsg('This match is full. You can watch it when it starts.');
  if(!(rm.pl||{})[id])await R.set('rooms/'+code+'/pl/'+id,{t:Date.now(),n:WAL.name||'Player',pid:window.CLOUD.user.pid||'',ch:chKey(),slot:free,rdy:rm.ch?1:0,club:(CLUBC&&CLUBC.tag)||'',fx:myFx(),lg:myLogo(),pv:3});
  R.onDis('rooms/'+code+'/pl/'+id,null);try{await R.remove('invites/'+id+'/'+code)}catch(e){}lobby(code)}catch(e){shMsg(e.message||'Could not join.')}}
let LOBU=null;
/* minimized lobby: Back keeps your room open, a pill takes you back */
function lobMin(code,cnt){lobby.min=code||null;let p=$('lobPill');if(!code){if(p)p.remove();return}if(!p){p=document.createElement('button');p.id='lobPill';p.onclick=()=>{const c=lobby.min;lobby.min=null;p.remove();lobby(c)};document.body.appendChild(p)}p.innerHTML='🏓 Your match <b>'+code+'</b>'+(cnt?' · '+cnt+' players':'')+' · <u>Tap to return</u>'}
const chatTxt=t=>H$(cleanTxt(t||'')).replace(/\[JOIN:([A-Z0-9]{5})\]/g,(m,c)=>'<button class="joinb" data-jn="'+c+'">▶ Join match '+c+'</button>').replace(/\[POLL\]/g,'<button class="joinb" data-poll="1">📊 Vote now</button>').replace(/\[BATTLE\]/g,'<button class="joinb" data-btl="1">⚔️ Open battle</button>');
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-btl]');if(!b)return;e.stopPropagation();e.preventDefault();try{artClose()}catch(_){}clubTab='clash';clubSheet()},true);
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-poll]');if(!b)return;e.stopPropagation();e.preventDefault();try{artClose()}catch(_){}clubTab='polls';clubSheet()},true);
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-jn]');if(!b)return;e.stopPropagation();e.preventDefault();if(inMatchNow())return toast('FINISH YOUR MATCH FIRST');if(!window.CLOUD.user)return needSign('Join match');roomJoin(b.dataset.jn)},true);
function lobby(code){const C=window.CLOUD,id=myId();if(LOBU){LOBU();LOBU=null}netRT().then(R=>{let rm=null;
  const leave=async()=>{if(LOBU){LOBU();LOBU=null}lobMin(null);try{if(rm&&rm.host===id)await R.remove('rooms/'+code);else await R.remove('rooms/'+code+'/pl/'+id)}catch(e){}$('sheet').hidden=true;setTimeout(()=>{try{onlineSheet()}catch(e){}},150)};
  const render=()=>{if(!rm){if(LOBU){LOBU();LOBU=null}if(lobby.min===code){lobMin(null);toast('THE HOST CLOSED THE MATCH')}else if(!$('sheet').hidden)shMsg('The host closed this match.');return}if(rm.st==='play'){if(LOBU){LOBU();LOBU=null}lobMin(null);$('sheet').hidden=true;netStart(code,rm);return}
    const P=rm.pl||{},S=rm.d?SLOTS2:SLOTS1,host=rm.host===id,mine=P[id];if(!mine){if(LOBU){LOBU();LOBU=null}$('sheet').hidden=true;return}
    const B_=rm.bots||{},full=S.every(x=>Object.values(P).some(p=>p.slot===x)||B_[x]),allR=Object.values(P).every(p=>p.rdy);
    if(rm.go&&!host&&lobby.mv!==rm.go){lobby.mv=rm.go;const sl=mine.slot==='p2'?'a2':'a';if(LOBU){LOBU();LOBU=null}(async()=>{await roomJoin(rm.go,sl);try{await R.update('rooms/'+rm.go+'/pl/'+id,{rdy:1})}catch(e){}})();return}
    if(lobby.inv===code&&!$('sheet').hidden&&$('shT').textContent==='Invite friends'&&Object.keys(P).length===lobby.invN)return;lobby.inv=null;if(lobby.min===code){lobMin(code,Object.keys(P).length+'/'+S.length);if((rm.rk||rm.ch||rm.pt)&&host&&full&&allR)lobby.min=null;else return}
    lobby.cur=code;sheet('Match '+code,()=>{const slotH=x=>{const e=Object.entries(P).find(([u,p])=>p.slot===x);if(!e&&B_[x])return '<button class="oslot bot" data-sl="'+x+'"><b>🤖 '+H$(B_[x].n)+'</b><small>Bot · '+['Easy','Normal','Hard'][rm.bl??1]+(host?' · tap to remove':'')+'</small></button>';return '<button class="oslot'+(e&&e[0]===id?' me':'')+'" data-sl="'+x+'">'+(e?'<b>'+H$(e[1].n)+(e[1].club?' ['+H$(e[1].club)+']':'')+'</b><small>'+H$(e[1].ch)+' · '+(e[1].rdy?'✅ Ready':'⏳ Not ready')+((e[1].pv||0)<3?' · <b style="color:#fbbf24">⚠ Old app: please update</b>':'')+'</small>':'<b style="opacity:.6">Empty spot</b>'+(host?'<span class="slq"><i data-sinv="'+x+'">➕ Invite</i><i data-sbot="'+x+'">🤖 Bot</i></span>':'<small>Tap to move here</small>'))+'</button>'};
      $('shB').innerHTML='<p style="margin:0">'+(rm.d?'Doubles':'Singles')+' · '+'Free to play'+' · <b>'+(rm.to===7?7:11)+' points</b> · Code <b style="color:var(--gold);letter-spacing:2px">'+code+'</b></p>'+
      (host?'<div class="seg" id="lbP">'+[7,11].map(v=>'<button data-lp="'+v+'" class="'+((rm.to===7?7:11)===v?'on':'')+'">'+v+' points</button>').join('')+'</div>':'')+
      '<div class="olob"><div><p>Team 1</p>'+S.filter(x=>x[0]==='p').map(slotH).join('')+'</div><div class="ovs">VS</div><div><p>Team 2</p>'+S.filter(x=>x[0]==='a').map(slotH).join('')+'</div></div>'+
      '<div class="row"><button class="btn '+(mine.rdy?'dark':'gold')+'" id="lbR">'+(mine.rdy?'Not ready':'✅ I\'m ready')+'</button><button class="btn" id="lbI">➕ Invite friend</button>'+(host?'<button class="btn gold" id="lbGo"'+(full&&allR?'':' disabled')+'>▶ Start</button>':'')+'</div>'+
      (host&&rm.d&&!rm.go&&['p','p2'].every(x=>Object.values(P).some(p=>p.slot===x))&&!Object.values(P).some(p=>p.slot[0]==='a')&&!Object.keys(B_).length?'<div class="row"><button class="btn gold" id="lbF">'+(PF.code===code?'🔎 Searching… tap to stop':'🔎 Find opponents (team vs team, trophies count)')+'</button></div>':'')+
      shareHtml()+'<div class="row">'+(C.user&&C.user.club?'<button class="btn dark" id="lbK">🛡️ Send to clan</button>':'')+'<button class="btn dark" id="lbL">Leave</button></div><p style="font-size:12px;color:var(--soft)">'+(host?(full?(allR?'Everyone is ready. Start the match!':'Waiting for everyone to be ready…'):'Invite friends or share the code. Doubles: tap a spot to pick partners.'):'Waiting for the host to start…')+'</p>';
      $('shB').querySelectorAll('[data-sbot]').forEach(x=>x.onclick=async ev=>{ev.stopPropagation();try{const c=botPick(rm);await R.update('rooms/'+code,{['bots/'+x.dataset.sbot]:c})}catch(e){toast('COULD NOT ADD BOT')}});$('shB').querySelectorAll('[data-sinv]').forEach(x=>x.onclick=ev=>{ev.stopPropagation();inviteFriends(code,rm,x.dataset.sinv)});
      $('shB').querySelectorAll('[data-sl]').forEach(x=>x.onclick=()=>{const sl=x.dataset.sl,tk=Object.values(P).some(p=>p.slot===sl);if(tk)return;if(B_[sl]){if(host)R.update('rooms/'+code+'/bots',{[sl]:null});return}inviteFriends(code,rm,sl)});
      if($('lbF'))$('lbF').onclick=()=>partyFind(code,R);
      if($('lbP'))$('lbP').querySelectorAll('[data-lp]').forEach(x=>x.onclick=()=>{const v=+x.dataset.lp;if(v===(rm.to===7?7:11))return;WAL.pts=v;saveW();const u={to:v};Object.keys(P).forEach(k=>{if(k!==id)u['pl/'+k+'/rdy']=0});R.update('rooms/'+code,u)});
      $('lbR').onclick=()=>R.update('rooms/'+code+'/pl/'+id,{rdy:mine.rdy?0:1});$('lbI').onclick=()=>inviteFriends(code,rm);$('lbL').onclick=leave;
      shareBind($('shB'),rmMsg(code,rm.d),rmLink(code),'Join my Pickleball Smashers match');window.__shBack=()=>{lobMin(code);$('sheet').hidden=true;setTimeout(()=>{try{playHub()}catch(e){}},50)};if($('lbK'))$('lbK').onclick=async()=>{if(lobby.ks===code)return toast('ALREADY SENT TO YOUR CLAN');try{await C.sendChat(C.user.club,'🏓 Join my '+(rm.d?'doubles':'singles')+' match! [JOIN:'+code+']');lobby.ks=code;toast('SENT TO YOUR CLAN CHAT')}catch(e){toast(e.message||'COULD NOT SEND')}};
      if((rm.rk||rm.ch||rm.pt)&&host&&full&&allR&&lobby.ast!==code){lobby.ast=code;setTimeout(()=>{const g=$('lbGo');if(g)g.click()},900)}
      if($('lbGo'))$('lbGo').onclick=async()=>{const slots={},names={},chs={},fxs={},lgs={};Object.entries(P).forEach(([u,p])=>{slots[p.slot]=u;names[p.slot]=p.n;chs[p.slot]=p.ch;fxs[p.slot]=p.fx||0;if(p.lg&&(p.lg.t||p.lg.l))lgs[p.slot]=p.lg});Object.entries(B_).forEach(([sl,b])=>{if(slots[sl]||!b)return;names[sl]='🤖 '+b.n;chs[sl]=b.ch;fxs[sl]=0});partyStop();
        await R.update('rooms/'+code,{st:'play',slots,names,chs,fxs,lgs,t0:Date.now()});const nm=rm.d?(names.p+' & '+names.p2+' vs '+names.a+' & '+names.a2):(names.p+' vs '+names.a);await R.set('live/'+code,{n:nm,d:rm.d?1:0,s:rm.s||0,t:Date.now(),sc:'0–0',u:Object.values(slots)})}})};
  LOBU=R.on('rooms/'+code,v=>{rm=v;render()})})}
function botPick(rm){const used=new Set(Object.values(rm.pl||{}).map(p=>p.ch).concat(Object.values(rm.bots||{}).map(b=>b&&b.ch)));const pool=shuffle(BASE.slice()).filter(c=>!used.has(c.n));const c=pool[0]||BASE[0];return {n:pickR(BOTN),ch:c.n}}
/* team vs team: two 2-player rooms find each other; the second team moves into the first room */
const PF={code:'',tm:null,u:null,t0:0};
function partyStop(){const c=PF.code;clearTimeout(PF.tm);if(PF.u){try{PF.u()}catch(e){}PF.u=null}PF.code='';if(c)netRT().then(R=>R.remove('mm/'+myId()+'_d')).catch(()=>{})}
async function partyFind(code,R){if(PF.code===code){partyStop();toast('SEARCH STOPPED');return lobby(code)}partyStop();const key=myId()+'_d',t=WAL.tr||0;PF.code=code;PF.t0=Date.now();
  try{await R.set('mm/'+key,{t,d:1,code,n:WAL.name||'Player',ts:Date.now()});R.onDis('mm/'+key,null)}catch(e){PF.code='';return toast('COULD NOT SEARCH')}
  toast('LOOKING FOR ANOTHER TEAM…');lobby(code);
  PF.u=R.on('mm/'+key+'/room',async other=>{if(!other||PF.code!==code)return;try{const rA=await R.get('rooms/'+other);if(!rA||!rA.d||!rA.pt||rA.st!=='lobby'){await R.set('mm/'+key+'/room',null);return}
      partyStop();await R.update('rooms/'+code,{go:other});toast('TEAM FOUND!');await roomJoin(other,'a');try{await R.update('rooms/'+other+'/pl/'+myId(),{rdy:1})}catch(e){}setTimeout(()=>R.remove('rooms/'+code).catch(()=>{}),4000)}catch(e){}});
  try{await R.update('rooms/'+code,{pt:1})}catch(e){}
  const tick=async()=>{if(PF.code!==code)return;const el=Date.now()-PF.t0,range=300+Math.floor(el/1000)*60;
    try{const Q=(await R.get('mm'))||{};const c=Object.entries(Q).filter(([k,v])=>k!==key&&v&&v.d&&v.code&&v.code!==code&&!v.room&&Date.now()-(v.ts||0)<40000&&Math.abs((+v.t||0)-t)<=range).sort((a,b)=>a[1].ts-b[1].ts)[0];
      if(c&&key<c[0]&&PF.code===code){await R.update('mm/'+c[0],{room:code});await R.update('rooms/'+code,{rk:1});partyStop();toast('TEAM FOUND! THEY ARE JOINING…');return}}catch(e){}
    if(PF.code!==code)return;try{await R.update('mm/'+key,{ts:Date.now()})}catch(e){}
    if(el>60000&&!PF.asked){PF.asked=1;sheet('No team found yet',()=>{$('shB').innerHTML='<p>No other team near your level right now.</p><div class="row"><button class="btn gold" id="pfB">🤖 Play 2 bots (no trophies)</button></div><div class="row"><button class="btn" id="pfW">Keep waiting</button><button class="btn dark" id="pfX">Stop</button></div>';
        $('pfB').onclick=async()=>{partyStop();try{const rm=await R.get('rooms/'+code),a=botPick(rm);rm.bots={a};const b=botPick(rm);await R.update('rooms/'+code,{bots:{a,a2:b},bl:WAL.diff??1})}catch(e){}lobby(code)};$('pfW').onclick=()=>{PF.asked=0;PF.t0=Date.now();lobby(code)};$('pfX').onclick=()=>{partyStop();lobby(code)}})}
    PF.tm=setTimeout(tick,1500)};tick()}
async function inviteFriends(code,rm,slot){const C=window.CLOUD;let F=[];try{F=(await C.myFriends()).filter(f=>f.status==='ok').sort((a,b)=>(isOn(b.lastSeen)?1:0)-(isOn(a.lastSeen)?1:0))}catch(e){}
  const ihost=rm&&rm.host===myId();if(!slot){lobby.inv=code;lobby.invN=rm&&rm.pl?Object.keys(rm.pl).length:1}sheet(slot?'Fill this spot':'Invite friends',()=>{window.__shBack=()=>{lobby.inv=null;lobby(code)};$('shB').innerHTML=(slot&&ihost?'<p style="margin:0 0 4px;font-weight:800">🤖 Add a bot here</p><div class="seg" id="ifBot">'+['Easy','Normal','Hard'].map((d,i)=>'<button data-bl="'+i+'">'+d+'</button>').join('')+'</div><p style="margin:2px 0 8px;font-size:12px;color:var(--soft)">Matches with bots are for fun: no trophies or coins.</p>':'')+(slot?'<div class="row" style="margin:0 0 8px"><button class="btn dark" id="ifMv">↔ Move me to this spot</button></div><p style="margin:0 0 6px;font-size:13px;color:var(--soft)">Or invite a friend. They get a notification right away.</p>':'')+(F.length?'<div class="list">'+F.map((f,i)=>'<div class="li"><div class="t"><b>'+H$(f.name||f.pid)+'</b><small>'+(isOn(f.lastSeen)?'🟢 Online':'Offline')+'</small></div><button data-iv="'+i+'">Invite</button></div>').join('')+'</div>':'<p>No friends yet. Add friends from the 👥 button, or share the code <b>'+code+'</b>.</p>');if($('ifBot'))$('ifBot').querySelectorAll('[data-bl]').forEach(b=>b.onclick=async()=>{try{const R=await netRT(),c=botPick(rm);await R.update('rooms/'+code,{['bots/'+slot]:c,bl:+b.dataset.bl})}catch(e){toast('COULD NOT ADD BOT')}lobby(code)});
    if($('ifMv'))$('ifMv').onclick=async()=>{try{const R=await netRT();await R.update('rooms/'+code+'/pl/'+myId(),{slot,rdy:0})}catch(e){}lobby(code)};
    $('shB').querySelectorAll('[data-iv]').forEach(x=>x.onclick=async()=>{const f=F[+x.dataset.iv],to=C.mode==='demo'?f.uid:f.uid;try{const R=await netRT();await R.set('invites/'+to+'/'+code,{from:myId(),n:WAL.name||'Player',d:rm.d?1:0,s:rm.s||0,t:Date.now()});x.textContent='Sent ✓';x.disabled=true}catch(e){toast('COULD NOT INVITE')}});
    if(!slot){const sh=document.createElement('div');sh.innerHTML=shareHtml();$('shB').appendChild(sh);shareBind(sh,rmMsg(code,rm&&rm.d),rmLink(code),'Join my Pickleball Smashers match')}const b=document.createElement('div');b.className='row';b.innerHTML='<button class="btn gold">'+(slot?'◀ Back to match':'✅ Done · see match')+'</button>';b.firstChild.onclick=()=>{lobby.inv=null;lobby(code)};$('shB').appendChild(b)})}
let INVU=null,INVSEEN={};
function linkIn(u){try{const q=new URL(u).searchParams,r=q.get('room'),t=q.get('pt');if(t&&/^T[A-Z0-9]{5}$/i.test(t)){WAL.ptPend=t.toUpperCase();invListen.pq=0}if(r&&/^[A-Z0-9]{5}$/i.test(r)){WAL.rmPend=r.toUpperCase();invListen.rq=0}saveW();setTimeout(()=>{try{invListen()}catch(e){}},400)}catch(e){}}
try{const AP=window.Capacitor&&window.Capacitor.Plugins&&window.Capacitor.Plugins.App;if(AP){AP.addListener('appUrlOpen',e=>linkIn(e&&e.url||''));if(AP.getLaunchUrl)AP.getLaunchUrl().then(r=>{if(r&&r.url)linkIn(r.url)}).catch(()=>{})}}catch(e){}
function appAsk(){const u=new URLSearchParams(location.search),t=u.get('pt'),r=u.get('room');if(IS_APP_||!/Android/i.test(navigator.userAgent)||u.get('web')||!(t||r)||appAsk.done)return false;if(!$('sheet').hidden)return true;appAsk.done=1;
  const path='/?'+(t?'pt='+t:'room='+r),web=location.origin+path+'&web=1',it='intent://pickleballsmashers.club'+path+'#Intent;scheme=https;package=com.sssglobalsupply.pickleballsmashers;S.browser_fallback_url='+encodeURIComponent(web)+';end';
  sheet('🏓 You are invited!',()=>{$('shB').innerHTML='<p style="text-align:center">'+(t?'Tournament':'Match')+' <b style="color:var(--gold);letter-spacing:2px">'+H$(t||r)+'</b></p><div class="row"><button class="btn gold" id="aaApp">📱 Open in the app</button></div><div class="row"><button class="btn" id="aaWeb">🌐 Play on the website</button></div><p style="text-align:center;font-size:12px;color:var(--soft)">No app yet? <a href="https://play.google.com/store/apps/details?id=com.sssglobalsupply.pickleballsmashers" target="_blank" style="color:var(--gold)">Get it on Google Play</a></p>';
    $('aaApp').onclick=()=>{location.href=it};$('aaWeb').onclick=()=>{$('sheet').hidden=true;try{invListen()}catch(e){}}});return true}
function invListen(){try{if(appAsk.done!==1&&appAsk())return;if(!$('sheet').hidden&&$('shT').textContent==='🏓 You are invited!')return;const q0=new URLSearchParams(location.search).get('pt');if(q0&&/^T[A-Z0-9]{5}$/i.test(q0)){WAL.ptPend=q0.toUpperCase();saveW();try{history.replaceState(null,'',location.pathname)}catch(e){}}const r0=new URLSearchParams(location.search).get('room');if(r0&&/^[A-Z0-9]{5}$/i.test(r0)){WAL.rmPend=r0.toUpperCase();saveW();try{history.replaceState(null,'',location.pathname)}catch(e){}}const rq=WAL.rmPend;if(rq&&!window.CLOUD.user&&!invListen.rs&&$('sheet').hidden){invListen.rs=1;sheet('🏓 Match invite',()=>{$('shB').innerHTML='<p style="text-align:center">You are invited to match <b style="color:var(--gold);letter-spacing:2px">'+H$(rq)+'</b>!</p><p style="text-align:center;font-size:13px;color:var(--soft)">Sign in to join. You will go straight to the match room.</p><div class="row"><button class="btn gold" id="rmSi">Sign in & join</button></div>';$('rmSi').onclick=accountSheet})}if(rq&&window.CLOUD.user&&!invListen.rq){invListen.rq=1;WAL.rmPend='';saveW();setTimeout(()=>{if(inMatchNow()&&!ONL){state='menu';showHome()}if(!ONL){sheet('🏓 Joining match '+rq,()=>{$('shB').innerHTML='<p style="text-align:center">Joining…</p>'});roomJoin(rq)}},600)}const q=WAL.ptPend;if(q&&!window.CLOUD.user&&!invListen.ps&&$('sheet').hidden){invListen.ps=1;sheet('🏆 Tournament invite',()=>{$('shB').innerHTML='<p style="text-align:center">You are invited to tournament <b style="color:var(--gold);letter-spacing:2px">'+H$(q)+'</b>!</p><p style="text-align:center;font-size:13px;color:var(--soft)">Sign in to join. You will go straight to the team list.</p><div class="row"><button class="btn gold" id="ptSi">Sign in & join</button></div>';$('ptSi').onclick=accountSheet})}if(q&&window.CLOUD.user&&!invListen.pq){invListen.pq=1;WAL.ptPend='';saveW();setTimeout(()=>ptJoin(q),600)}else if(WAL.ptId&&!PT.id&&window.CLOUD.user)ptOpen(WAL.ptId)}catch(e){}if(INVU||!window.CLOUD.user||!window.CLOUD.rtdb)return;netRT().then(R=>{const id=myId();INVU=R.on('invites/'+id,v=>{NOT.iv={};Object.entries(v||{}).forEach(([code,iv])=>{if(!iv||Date.now()-iv.t>10*60000||isBlk(iv.from))return;NOT.iv[code]=iv;if(INVSEEN[code])return;INVSEEN[code]=1;
  try{SFX.go()}catch(e){}ntop({ic:iv.pt?'🏆':iv.ch?'⚔️':'🏓',h:iv.pt?'<b>'+H$(iv.n)+'</b> invited you to a '+(iv.d?'doubles':'singles')+' tournament!':iv.ch?'<b>'+H$(iv.n)+'</b> is challenging you! First to accept plays.':'<b>'+H$(iv.n)+'</b> is calling you to play '+(iv.d?'doubles':'singles')+(iv.s?' for '+iv.s+' coins':'')+'!',ok:'Accept',no:'Reject',onOk:()=>invAccept(code),onNo:()=>invDecline(code)})});bellSync()})}).catch(()=>{})}
function invAccept(code){const iv=NOT.iv[code]||{};const go=()=>{delete NOT.iv[code];bellSync();if(iv.pt)ptJoin(code,iv.e,iv.m);else roomJoin(code)};if(inMatchNow()){if(ONL)showHome();else{state='menu';showHome()}setTimeout(go,700)}else go()}
async function invDecline(code){delete NOT.iv[code];bellSync();try{const R=await netRT();await R.remove('invites/'+myId()+'/'+code)}catch(e){}}
/* ---- challenge all online friends: first to accept plays (like 8 Ball Pool) ---- */
async function chFriends(){const C=window.CLOUD;if(!C.user)return needSign('Challenge friends');if(inMatchNow())return toast('FINISH YOUR MATCH FIRST');
  let F=[];try{F=(await C.myFriends()).filter(f=>f.status==='ok'&&isOn(f.lastSeen)&&f.uid)}catch(e){}
  if(!F.length)return sheet('⚔️ Challenge friends',()=>{$('shB').innerHTML='<p style="text-align:center">None of your friends are online right now.</p><div class="row"><button class="btn gold" id="chF">⚡ Find a match</button><button class="btn" id="chA">➕ Add friends</button></div>';$('chF').onclick=()=>findMatch();$('chA').onclick=()=>friendsScr('add')});
  let R,code,id=myId(),done=false,U=null,T=null,iv=null;
  const clean=async(keepRoom)=>{done=true;if(U){U();U=null}clearTimeout(T);clearInterval(iv);for(const f of F){try{await R.remove('invites/'+f.uid+'/'+code)}catch(e){}}if(!keepRoom){try{await R.remove('rooms/'+code)}catch(e){}}};
  try{R=await netRT();code=rcode();await R.set('rooms/'+code,{host:id,d:false,s:0,ch:1,to:ptsPick(),st:'lobby',t:Date.now(),court:WAL.court||'classic',pl:{[id]:{t:Date.now(),n:WAL.name||'Player',pid:C.user.pid||'',ch:chKey(),slot:'p',rdy:1,club:(CLUBC&&CLUBC.tag)||'',fx:myFx(),lg:myLogo(),pv:3}}});R.onDis('rooms/'+code,null);
    for(const f of F){try{await R.set('invites/'+f.uid+'/'+code,{from:id,n:WAL.name||'Player',d:0,s:0,ch:1,t:Date.now()})}catch(e){}}}catch(e){return shMsg(e.message||'Could not send the challenge.')}
  const end=Date.now()+30000;
  sheet('⚔️ Challenge sent!',()=>{$('shB').innerHTML='<p style="text-align:center;margin:0 0 6px">Waiting for a friend to accept… <b id="chT">30</b>s</p><div class="list">'+F.map(f=>'<div class="li"><div class="t"><b>'+H$(f.name||f.pid)+'</b><small>🟢 Online · invite sent</small></div></div>').join('')+'</div><p style="font-size:12px;color:var(--soft);text-align:center">The first friend to accept plays you.</p><div class="row"><button class="btn dark" id="chX">Cancel</button></div>';
    $('chX').onclick=async()=>{await clean();$('sheet').hidden=true;onlineSheet()}});
  iv=setInterval(()=>{const e=$('chT');if(e)e.textContent=Math.max(0,Math.ceil((end-Date.now())/1000))},500);
  U=R.on('rooms/'+code+'/pl',async v=>{if(done)return;const G=Object.entries(v||{}).filter(([u])=>u!==id).sort((a,b)=>(a[1].t||0)-(b[1].t||0));if(!G.length)return;
    done=true;const [wu]=G[0];for(const [u] of G.slice(1)){try{await R.remove('rooms/'+code+'/pl/'+u)}catch(e){}}try{await R.update('rooms/'+code+'/pl/'+wu,{slot:'a',rdy:1})}catch(e){}
    await clean(true);try{SFX.go()}catch(e){}toast((G[0][1].n||'FRIEND').toUpperCase()+' ACCEPTED!');lobby(code)});
  T=setTimeout(async()=>{if(done)return;await clean();sheet('⚔️ No one accepted',()=>{$('shB').innerHTML='<p style="text-align:center">Your friends didn\'t answer this time.</p><div class="row"><button class="btn gold" id="nrT">🔁 Try again</button><button class="btn" id="nrF">⚡ Find a match</button><button class="btn dark" id="nrB">🤖 Play a bot</button></div>';$('nrT').onclick=()=>chFriends();$('nrF').onclick=()=>findMatch();$('nrB').onclick=()=>{$('sheet').hidden=true;botMatch()}})},30000)}
/* ---- live matches list: pick who to watch ---- */
async function liveList(){const C=window.CLOUD;if(!C.user)return needSign('Live Watch');let F=[];try{F=(await C.myFriends()).filter(f=>f.status==='ok')}catch(e){}
  const fu=new Set(F.map(f=>f.uid)),fn=new Set(F.map(f=>String(f.name||'').toLowerCase()).filter(Boolean));
  const isF=v=>(v.u||[]).some(u=>fu.has(u))||String(v.n||'').split(/ vs | & /i).some(x=>fn.has(x.trim().toLowerCase()));
  sheet('📺 Live matches',()=>{$('shB').innerHTML='<div id="llB"><small>Loading…</small></div><p style="font-size:12px;color:var(--soft);text-align:center">Tap a match to watch. 💛 = your friend is playing.</p>';
    const ld=()=>netRT().then(R=>R.get('live')).then(L=>{const e=$('llB');if(!e)return;const A=Object.entries(L||{}).filter(([k,v])=>v&&Date.now()-v.t<15*60000).map(([k,v])=>({k,v,f:isF(v)})).sort((a,b)=>(b.f-a.f)||(b.v.t-a.v.t)).slice(0,30);
      e.innerHTML=A.length?'<div class="list">'+A.map(x=>'<div class="li llr" data-lw="'+x.k+'"><div class="t"><b>'+(x.f?'💛 ':'')+H$(x.v.n||'Live match')+'</b><small><span style="color:#f87171">● LIVE</span> '+(x.v.d?'Doubles':'Singles')+(x.v.s?' · '+x.v.s+' coins':'')+' · '+H$(x.v.sc||'0–0')+'</small></div><button data-lw="'+x.k+'">👀 Watch</button></div>').join('')+'</div>':'<p style="text-align:center;margin:16px 0">No live matches right now.</p><div class="row"><button class="btn gold" id="llOn">🌐 Play online</button></div>';
      e.querySelectorAll('[data-lw]').forEach(r=>r.onclick=ev=>{ev.stopPropagation();specJoin(r.dataset.lw)});if($('llOn'))$('llOn').onclick=()=>onlineSheet()}).catch(er=>{const e=$('llB');if(e)e.innerHTML='<small>'+H$(er.message||'Online is not available.')+'</small>'});
    ld();clearInterval(liveList.i);liveList.i=setInterval(()=>{if(!$('llB')||$('sheet').hidden)return clearInterval(liveList.i);ld()},6000)})}
/* ---- rejoin an online match within 1 minute ---- */
async function rejoinMatch(){const rj=WAL.rejoin;if(!rj)return;const lim=(+GCFG.rejoinSec||50)*1000;if(Date.now()-rj.t>lim){delete WAL.rejoin;saveW();return toast('TOO LATE · THE MATCH WAS LOST')}
  try{const R=await netRT(),rm=await R.get('rooms/'+rj.code),id=myId();if(!rm||rm.st!=='play'){delete WAL.rejoin;saveW();lobMin(null);return toast('THAT MATCH HAS ENDED')}
    const me_=Object.entries(rm.slots||{}).find(([o,u])=>u===id);if(!me_){delete WAL.rejoin;saveW();return specJoin(rj.code)}
    await R.update('rooms/'+rj.code+'/pl/'+id,{n:WAL.name||'Player',slot:me_[0],rdy:1,t:Date.now()});R.onDis('rooms/'+rj.code+'/pl/'+id,null);
    const p=$('rjPill');if(p)p.remove();netStart.rj=true;netStart(rj.code,rm);toast('BACK IN THE MATCH!')}catch(e){toast('COULD NOT REJOIN')}}
function waitBan(sec){let b=$('waitB');if(!sec||!ONL){if(b)b.remove();return}if(!b){b=document.createElement('div');b.id='waitB';document.body.appendChild(b)}b.innerHTML='⏳ The other player left<br><b>'+sec+'s</b> to come back · then <b>you win</b>'}
function rjLeft(){const rj=WAL.rejoin;if(!rj)return 0;return Math.max(0,Math.ceil(((+GCFG.rejoinSec||50)*1000-(Date.now()-rj.t))/1000))}
function rjGate(next){const l=rjLeft();if(!l||inMatchNow())return false;sheet('🏓 Your match is still on!',()=>{$('shB').innerHTML='<p>You left an online match. Come back in <b id="rgS">'+l+'</b> seconds or the other player wins.</p><div class="row"><button class="btn gold" id="rgY">Rejoin match</button></div><div class="row"><button class="btn" id="rgN">Leave it · play something else</button></div>';
    const iv=setInterval(()=>{const x=rjLeft(),e=$('rgS');if(!e||$('sheet').hidden){clearInterval(iv);return}e.textContent=x;if(!x){clearInterval(iv);$('sheet').hidden=true;toast('THE MATCH WAS LOST');next&&next()}},1000);
    $('rgY').onclick=()=>{clearInterval(iv);$('sheet').hidden=true;rejoinMatch()};$('rgN').onclick=()=>{clearInterval(iv);delete WAL.rejoin;saveW();$('sheet').hidden=true;next&&next()}});return true}
function rjTick(){const rj=WAL.rejoin;let p=$('rjPill');if(!rj||inMatchNow()){if(p)p.remove();return}const left=Math.ceil(((+GCFG.rejoinSec||50)*1000-(Date.now()-rj.t))/1000);
  if(left<=0){delete WAL.rejoin;saveW();if(p)p.remove();return}if(!p){p=document.createElement('button');p.id='rjPill';p.onclick=()=>rejoinMatch();document.body.appendChild(p)}p.innerHTML='🏓 Your match is still on! <b>Rejoin</b> · '+Math.floor(left/60)+':'+String(left%60).padStart(2,'0')}
setInterval(()=>{try{rjTick()}catch(e){}},1000);
/* ---- live matches on the icons + friend live alerts ---- */
async function livePoll(){const C=window.CLOUD;if(!C.user||!C.rtdb||inMatchNow()||$('home').hidden)return;if(Date.now()-(livePoll.t||0)<20000)return;livePoll.t=Date.now();
  try{const R=await netRT(),L=await R.get('live'),n=Date.now();NOT.live=Object.entries(L||{}).filter(([k,v])=>v&&n-v.t<15*60000).map(([k,v])=>({k,...v}));
    const fu=new Set(NOT.fu||[]);NOT.live.forEach(m=>{m.f=(m.u||[]).some(u=>fu.has(u))&&!(m.u||[]).includes(myId())});
    NOT.live.filter(m=>m.f).forEach(m=>{if((NOT.lvSeen||(NOT.lvSeen={}))[m.k])return;NOT.lvSeen[m.k]=1;ntop({ic:'💛',h:'Your friend is playing live: <b>'+H$(m.n||'Live match')+'</b>',ok:'👀 Watch',leave:false,onOk:()=>specJoin(m.k)})});
    const cnt=NOT.live.length;['t_live','wdLive'].forEach(id=>{const b=$(id);if(!b)return;let d=b.querySelector('.nbadge');if(cnt&&!d){d=document.createElement('i');d.className='nbadge live';b.appendChild(d)}if(d){if(cnt)d.textContent=cnt>9?'9+':cnt;else d.remove()}});bellSync()}catch(e){}}
setInterval(()=>{try{livePoll()}catch(e){}},5000);
/* ---- notifications: bell + top pop-up ---- */
const NOT={iv:{},fr:[],frSeen:{},live:[],fu:[]};
function ntop(o){let b=$('ntop');if(b)b.remove();b=document.createElement('div');b.id='ntop';const mt=inMatchNow();b.className=mt?'mini':'';
  const base='<span class="ni">'+o.ic+'</span><div class="nt">'+o.h+'</div>'+(o.ok?'<button class="nok">'+o.ok+'</button>':'')+(o.no?'<button class="nno">'+o.no+'</button>':'<button class="nno" aria-label="Close">✕</button>');
  b.innerHTML=base;document.body.appendChild(b);let T=setTimeout(()=>b.remove(),6000);const close=()=>{clearTimeout(T);b.remove()};
  const ok=b.querySelector('.nok'),no=b.querySelector('.nno');
  if(ok)ok.onclick=()=>{if(inMatchNow()&&o.leave!==false){clearTimeout(T);b.innerHTML='<span class="ni">⚠️</span><div class="nt"><b>Are you sure?</b> You will leave the match you are playing now.</div><button class="nok">Yes, go</button><button class="nno">No</button>';b.querySelector('.nok').onclick=()=>{close();o.onOk&&o.onOk()};b.querySelector('.nno').onclick=close;T=setTimeout(()=>b.remove(),8000);return}close();o.onOk&&o.onOk()};
  no.onclick=()=>{close();o.onNo&&o.onNo()}}
const NCL=()=>(WAL.ncl=WAL.ncl||{});
function notiItems(){const L=[],n=Date.now(),cl=NCL();
  if(GCFG.msg&&GCFG.msgId&&n-(+GCFG.msgId)<864e5&&!cl['a'+GCFG.msgId])L.push({k:'a'+GCFG.msgId,ic:'📢',t:+GCFG.msgId,h:H$(GCFG.msg),kind:'a'});
  NOT.fr.forEach(f=>L.push({k:'f'+f.id,ic:'👥',t:f.t,h:'<b>'+H$(f.name||f.fromName||f.pid)+'</b> wants to be your friend',kind:'f',f}));
  (NOT.live||[]).filter(m=>m.f).forEach(m=>L.push({k:'l'+m.k,ic:'💛',t:m.t,h:'<b>'+H$(m.n||'Live match')+'</b> is live now',kind:'l',code:m.k}));
  Object.entries(NOT.iv).forEach(([c,iv])=>{if(!cl['i'+c+iv.t])L.push({k:'i'+c+iv.t,ic:'🏓',t:iv.t,h:'<b>'+H$(iv.n)+'</b> invited you to '+(iv.d?'doubles':'singles'),kind:'i',code:c})});
  return L.sort((a,b)=>b.t-a.t)}
function bellSync(){const n=notiItems().filter(x=>x.kind==='f'||x.kind==='l'||x.t>(WAL.nseen||0)).length;['bellB','t_bell'].forEach(id=>{const b=$(id);if(!b)return;let d=b.querySelector('.nbadge');if(n&&!d){d=document.createElement('i');d.className='nbadge';b.appendChild(d)}if(d){if(n)d.textContent=n>9?'9+':n;else d.remove()}})}
const nAgo=t=>{const m=Math.round((Date.now()-t)/60000);return m<1?'now':m<60?m+'m':m<1440?Math.round(m/60)+'h':Math.round(m/1440)+'d'};
function bellSheet(){WAL.nseen=Date.now();saveW();const C=window.CLOUD;sheet('🔔 Notifications',()=>{const L=notiItems();
  $('shB').innerHTML=(L.length?'<div class="list">'+L.map((x,i)=>'<div class="li nli"><div class="t"><span class="nh">'+x.ic+' '+x.h+'</span><small>'+nAgo(x.t)+(x.kind==='a'?' · clears after 24 hours':x.kind==='f'?' · stays until you answer (10 days)':'')+'</small></div>'+(x.kind==='f'?'<button data-fa="'+i+'">Accept</button><button class="dk" data-fr="'+i+'">Reject</button>':x.kind==='l'?'<button data-lw="'+i+'">👀 Watch</button>':x.kind==='i'?'<button data-ia="'+i+'">Join</button><button class="dk" data-ir="'+i+'">✕</button>':'<button class="dk" data-ac="'+i+'">✕</button>')+'</div>').join('')+'</div>':'<p style="text-align:center;margin:20px 0">No notifications right now. 💛</p>')+
   (L.some(x=>x.kind==='a'||x.kind==='i')?'<div class="row"><button class="btn dark" id="nClr">Clear all</button></div>':'')+(L.some(x=>x.kind==='f')?'<p style="font-size:12px;color:var(--soft);text-align:center">Friend requests stay until you accept or reject them.</p>':'');
  const q=(a,f)=>$('shB').querySelectorAll('['+a+']').forEach(b=>b.onclick=()=>f(L[+b.getAttribute(a)],b));
  q('data-fa',async x=>{try{await C.acceptFriend(x.f.id);toast('FRIEND ADDED!')}catch(e){toast('COULD NOT ACCEPT')}NOT.fr=NOT.fr.filter(f=>f.id!==x.f.id);bellSync();shRender()});
  q('data-fr',async x=>{try{await C.removeFriend(x.f.id)}catch(e){}NOT.fr=NOT.fr.filter(f=>f.id!==x.f.id);bellSync();shRender()});
  q('data-ia',x=>{$('sheet').hidden=true;invAccept(x.code)});q('data-lw',x=>{$('sheet').hidden=true;specJoin(x.code)});q('data-ir',x=>{invDecline(x.code);shRender()});
  q('data-ac',x=>{NCL()[x.k]=1;saveW();bellSync();shRender()});
  if($('nClr'))$('nClr').onclick=()=>{L.forEach(x=>{if(x.kind==='a')NCL()[x.k]=1;if(x.kind==='i')invDecline(x.code)});saveW();bellSync();shRender()};bellSync()})}
async function frPoll(){const C=window.CLOUD;if(!C.user||!C.myFriends||inMatchNow())return;if(Date.now()-(frPoll.t||0)<90000)return;frPoll.t=Date.now();
  try{const A=await C.myFriends(),n=Date.now();NOT.fu=A.filter(f=>f.status==='ok').map(f=>f.uid);const P=A.filter(f=>f.status==='pending'&&!f.mine&&!isBlk(f.uid));
    P.filter(f=>f.t&&n-f.t>10*864e5).forEach(f=>{try{C.removeFriend(f.id)}catch(e){}});NOT.fr=P.filter(f=>!f.t||n-f.t<=10*864e5);
    NOT.fr.forEach(f=>{const k=f.id;if(NOT.frSeen[k]||(WAL.frPop||{})[k])return;NOT.frSeen[k]=1;(WAL.frPop=WAL.frPop||{})[k]=1;saveW();ntop({ic:'👥',h:'<b>'+H$(f.name||f.fromName||f.pid)+'</b> wants to be your friend',ok:'Accept',no:'Later',leave:false,onOk:async()=>{try{await C.acceptFriend(f.id);toast('FRIEND ADDED!')}catch(e){}NOT.fr=NOT.fr.filter(x=>x.id!==f.id);bellSync()}})});bellSync()}catch(e){}}
setInterval(()=>{try{frPoll();bellSync()}catch(e){}},15000);
setInterval(()=>{try{invListen()}catch(e){}},5000);setTimeout(()=>{try{invListen()}catch(e){}},1800);
/* ---- match start / sync ---- */
let NSU=[],NSEND=null,NBUF=[],NLAST=0,NGONE={};
function netStart(code,rm){const cus=Object.values(rm.chs||{}).filter(v=>String(v).startsWith('cu:')&&!CUC[String(v).slice(3)]);if(cus.length&&!netStart.w){netStart.w=1;Promise.race([Promise.all(cus.map(v=>cuLoad(String(v).slice(3)))),new Promise(r=>setTimeout(r,3500))]).then(()=>{netStart.w=0;netStart(code,rm)});return}const id=myId(),me_=Object.entries(rm.slots).find(([o,u])=>u===id);if(!me_)return;const role=rm.host===id?'host':'guest',slot=me_[0];
  ONL={role,code,pt:rm.pt||'',pr:rm.pr,px:rm.px,pe:rm.pe||null,bots:!!(rm.bots&&Object.values(rm.bots).some(Boolean)),bt:rm.bt||null,rk:!!rm.rk,fx:rm.fxs||{},lg:rm.lgs||{},me:slot,slots:rm.slots,names:rm.names,stake:0,d:!!rm.d,host:rm.host,pids:Object.fromEntries(Object.entries(rm.pl||{}).map(([u,q])=>[u,(q&&q.pid)||''])),opp:Object.entries(rm.slots||{}).filter(([o,u])=>o[0]!==slot[0]).map(([o,u])=>u)};VF=side(slot)>0?1:-1;RSH={};HITN={};netWire.hf=0;ACKT={};GRTT={};PEND=null;Object.assign(GS,{hn:-1,my:0,ls:'p',sn:0,bo:0,off:null,rtt:200,lastHit:0});NBUF=[];NLAST=Date.now();NETQ=[];NETSEQ=0;
  trialCourt=rm.court&&rm.court!=='classic'?rm.court:null;
  startMatch.rj=!!netStart.rj;startMatch({mode:'online',dbl:!!rm.d,p:chByN(rm.chs.p),a:chByN(rm.chs.a),p2:rm.d?chByN(rm.chs.p2):null,a2:rm.d?chByN(rm.chs.a2):null,st:ST[[0,2,4][rm.bl??1]],label:'Online'+(rm.s?' · '+rm.s+' coins':''),to:rm.to===7?7:11});startMatch.rj=false;
  if(netStart.rj&&role==='host'&&rm.live&&rm.live.sc){sc.p=rm.live.sc[0];sc.a=rm.live.sc[1];server=rm.live.sv||server;srvId=rm.live.si||srvId;try{hud()}catch(e){}}netStart.rj=false;
  $('ready').hidden=true;goMatch();netWire(code);cheerFeed(code);delete WAL.rejoin;saveW()}
const INPT={};
const GCAP={};function hostPos(o,i){if(i.c)GCAP[o]=+i.c;if(i.x==null||!act[o])return;if(i.t&&INPT[o]&&+i.t<INPT[o])return;if(i.t)INPT[o]=+i.t;const P=act[o];P.tx=clamp(+i.x||0,-(HW+2),HW+2);P.ty=side(o)>0?clamp(+i.y||0,.8,HL+2):clamp(+i.y||0,-(HL+2),-.8);if(i.px!=null&&state==='rally'){const dx=+i.px-P.x,dy=+i.py-P.y;if(Math.hypot(dx,dy)<6){P.x+=dx;P.y+=dy}}P.hold=0;RSH[o]=i.s||'auto';NGONE[o]=0;if(i.t)ACKT[o]=i.t;if(i.r)GRTT[o]=+i.r}
let LIVET=0;function liveIn(v){if(!v||!ONL)return;if(v.t&&v.t<=LIVET)return;LIVET=v.t||0;const nw=performance.now();if(ONL.role==='guest'){try{gSnap(v,Date.now())}catch(e){}}if(NBUF.length&&nw-NBUF[NBUF.length-1].at>1500)NBUF=[];NBUF.push({at:nw,v});if(NBUF.length>8)NBUF.shift();NLAST=Date.now();if(v.e)netEvents(v)}
/* ---- fast game server (Cloudflare): moves go player -> server -> player in one hop; Firebase stays as backup ---- */
const FAST={ws:null,ok:false,code:'',fails:0,fb:0};
const FAST_DEF='https://pickleball-server.pickleballsmashers.workers.dev';const fastUrl=()=>String(GCFG.wsUrl||FAST_DEF).trim().replace(/^http/,'ws').replace(/\/+$/,'');
function fastOpen(code,role){fastClose();const u=fastUrl();if(!u||typeof WebSocket==='undefined'||GCFG.wsOff)return;let ws;try{ws=new WebSocket(u+'/room/'+encodeURIComponent(code)+'?r='+role)}catch(e){return}FAST.ws=ws;FAST.code=code;
  ws.onopen=()=>{if(FAST.ws!==ws)return;FAST.ok=true;FAST.fails=0;FAST.ping=setInterval(()=>{try{if(ws.readyState===1)ws.send('ping')}catch(e){}},20000)};
  ws.onmessage=e=>{if(e.data==='pong')return;let m;try{m=JSON.parse(e.data)}catch(_){return}try{fastIn(m)}catch(_){}};
  ws.onclose=()=>{clearInterval(FAST.ping);if(FAST.ws!==ws)return;FAST.ws=null;FAST.ok=false;if(ONL&&ONL.code===code&&state!=='over'){FAST.fails++;if(FAST.fails<400)setTimeout(()=>{if(ONL&&ONL.code===code&&!FAST.ws)fastOpen(code,role)},Math.min(4000,300*FAST.fails))}};ws.onerror=()=>{}}
function sigTick(){try{const el=$('lvl');if(!el)return;if(mode!=='online'||!ONL){if(el.dataset.sig){el.dataset.sig='';el.style.color=''}return}if(Object.values(ONL.slots||{}).filter(Boolean).length<2){el.dataset.sig=1;el.textContent='🤖 vs bots';el.style.color='';return}const r=ONL.role==='host'?Math.max(0,...Object.values(GRTT).map(x=>+x||0)):Math.round(GS.rtt||0),f=FAST.ok,c=!f?'#f87171':r>250?'#f87171':r>130?'#facc15':'#4ade80';el.dataset.sig=1;el.textContent=(f?'⚡ ':'🐢 ')+(r?r+'ms':(f?'fast':'backup'));el.style.color=c}catch(e){}}setInterval(sigTick,1000);
function fastClose(){const w=FAST.ws;FAST.ws=null;FAST.ok=false;clearInterval(FAST.ping);if(w)try{w.close()}catch(e){}}
function fastSend(m){const w=FAST.ws;if(!FAST.ok||!w||w.readyState!==1||w.bufferedAmount>32000)return false;try{w.send(JSON.stringify(m));return true}catch(e){return false}}
function fastIn(m){if(!ONL)return;if(m.k==='L'&&ONL.role!=='host')return liveIn(m.v);if(ONL.role!=='host'||!m.o||m.o==='p'||!ONL.slots[m.o])return;if(m.k==='I')hostPos(m.o,m.v||{});else if(m.k==='H'&&m.h){if(m.h.sv)hostSrv(m.o,m.h.sv);else hostHit(m.o,m.h)}}
const SVN={};function hostSrv(o,v){if(!v||(v.n&&SVN[o]===v.n))return;if(v.n)SVN[o]=v.n;if(state!=='serve'||srvPh!==3||srvId!==o)return;const s=side(o),sx=Math.sign(act[o].x||1),x=+v.x||0,y=+v.y||0;srvT={x:sx>0?clamp(x,-HW+.6,-.6):clamp(x,.6,HW-.6),y:s>0?clamp(y,-HL+.6,-KIT-.6):clamp(y,KIT+.6,HL-.6)};serve()}
function netWire(code){fastOpen(code,ONL.role==='host'?'host':'guest');netRT().then(R=>{const id=myId();
  if(ONL.role==='host'){NSU.push(R.on('rooms/'+code+'/inp',v=>{Object.entries(v||{}).forEach(([o,i])=>{if(!i||o==='p'||!ONL||!ONL.slots[o])return;hostPos(o,i);if(i.sv)hostSrv(o,i.sv);if(i.h){if(!netWire.hf)HITN[o]=Math.max(HITN[o]||0,+i.h.n||0);else hostHit(o,i.h)}});netWire.hf=1}));
    NSU.push(R.on('rooms/'+code+'/pl',v=>{if(!ONL)return;Object.entries(ONL.slots).forEach(([o,u])=>{if(u===id)return;const here=v&&v[u];if(!here&&!NGONE[o]){NGONE[o]=Date.now();note('⚠️ '+ONL.names[o]+' left the match. They have '+(+GCFG.rejoinSec||50)+' seconds to come back…',4000)}else if(here)NGONE[o]=0})}));
    NSEND=setInterval(()=>{if(!ONL||ONL.role!=='host')return;if((state==='pause'||document.hidden)&&Date.now()-(netSend.l||0)<1000)return;if(Date.now()-(netSend.l||0)<(FAST.ok?30:48))return;netSend(R,code);{const g=Object.entries(NGONE).filter(([o,t])=>t);waitBan(g.length&&state!=='over'?Math.ceil(((+GCFG.rejoinSec||50)*1000-(Date.now()-Math.min(...g.map(x=>x[1]))))/1000):0)}const gone=Object.entries(NGONE).find(([o,t])=>t&&Date.now()-t>(+GCFG.rejoinSec||50)*1000);if(gone&&state!=='over'){const w=team(gone[0])==='p'?'a':'p';netEnd(w,'forfeit')}},33)}
  else{NSU.push(R.on('rooms/'+code+'/live',liveIn));
    NSU.push(R.on('rooms/'+code+'/end',v=>{if(v&&ONL&&state!=='over'){if(v.sc){sc.p=v.sc[0];sc.a=v.sc[1];hud()}netFinish(v.w,v.why)}}));
    NSEND=setInterval(()=>{if(!ONL)return;if(ONL.role==='guest'&&state!=='over'){const gap=Date.now()-NLAST,lim=(+GCFG.rejoinSec||50)*1000;waitBan(gap>6000&&gap<lim?Math.ceil((lim-gap)/1000):0);if(gap>lim)netFinish(team(ONL.me),'hostleft')}},1000)}
  if(ONL.role==='host')R.onDis('live/'+code,null)})}
const NSNAP=o=>{const P=act[o];return [+P.x.toFixed(2),+P.y.toFixed(2),+(P.sw||0).toFixed(2),+(P.spd||0).toFixed(1),+(P.dist||0).toFixed(1),P.shotR?1:0,P.say&&P.say.t>0?P.say.s:'',+(P.vx||0).toFixed(1),+(P.vy||0).toFixed(1)]};
function netSend(R,code){netSend.l=Date.now();const v={t:Date.now(),st:state,sc:[sc.p,sc.a],sv:server,si:srvId,b:[+ball.x.toFixed(2),+ball.y.toFixed(2),+ball.z.toFixed(2)],P:{},r:refCall&&refCall.t>0?refCall.s:'',q:NETSEQ,e:NETQ.slice(-12),bv:[+ball.vx.toFixed(2),+ball.vy.toFixed(2),+ball.vz.toFixed(2)],hn:HN,ls:last,bo:bounces,sn:shotNo,ak:ACKT,sp:state==='serve'?srvPh:0};ACT.forEach(o=>v.P[o]=NSNAP(o));if(fastSend({k:'L',v})&&Date.now()-FAST.fb<400)return;FAST.fb=Date.now();if((netSend.fly||0)>=2&&Date.now()-(netSend.ft||0)<1500)return;netSend.fly=(netSend.fly||0)+1;netSend.ft=Date.now();R.set('rooms/'+code+'/live',v).then(()=>{netSend.fly=Math.max(0,netSend.fly-1)},()=>{netSend.fly=Math.max(0,netSend.fly-1)});
  if(Date.now()%2000<100)R.update('live/'+code,{sc:sc.p+'–'+sc.a,t:Date.now()}).catch(()=>{})}
let NSEEN=0;function netEvents(v){(v.e||[]).forEach(([q,k])=>{if(q<=NSEEN)return;NSEEN=q;if(['hit','smash','dink'].includes(k)&&Date.now()-GS.lastHit<700)return;try{if(k==='point')netPointMsg();else if(SFX[k])SFX[k].__o?SFX[k].__o():SFX[k]()}catch(e){}})}
function netPointMsg(){}
const lerp=(a,b,t)=>a+(b-a)*t;
function netView(dt){if(NBUF.length===0)return;let iv=90;if(NBUF.length>2)iv=(NBUF[NBUF.length-1].at-NBUF[0].at)/(NBUF.length-1);const now=performance.now()-clamp(iv*1.5,70,170);let a=NBUF[0],b=NBUF[NBUF.length-1];for(let i=0;i<NBUF.length-1;i++){if(NBUF[i].at<=now&&NBUF[i+1].at>=now){a=NBUF[i];b=NBUF[i+1];break}}
  const tt=b.at===a.at?1:clamp((now-a.at)/(b.at-a.at),0,1),A=a.v,B=b.v;const pst=state;state=B.st==='over'?state:B.st;
  if(B.sc[0]!==sc.p||B.sc[1]!==sc.a){const w=B.sc[0]>sc.p?'p':'a';sc.p=B.sc[0];sc.a=B.sc[1];const mine=team(ONL.me)===w;if(ONL.role==='guest')toast(mine?'POINT YOUR TEAM!':'POINT '+(ONL.d?'THEM':(ONL.names[w==='p'?'p':'a']||'').toUpperCase())+'!');else toast('POINT '+(ONL.d?(w==='p'?'TEAM 1':'TEAM 2'):(ONL.names[w]||'').toUpperCase())+'!');hud()}
  server=B.sv;srvId=B.si;const LL=NBUF[NBUF.length-1].v;if(ONL.role==='guest'){const myS=LL.st==='serve'&&LL.sp===3&&LL.si===ONL.me,key=LL.sc+'|'+LL.si;if(myS&&GSV.k!==key){GSV.k=key;GSV.sent=0;srvPh=3;const P=act[ONL.me];srvT={x:-Math.sign(P.x||1)*5,y:-side(ONL.me)*14};srvBtn('SERVE');toast('AIM & SERVE')}else if(!myS){if(srvPh===3&&!$('srvB').hidden&&GSV.k)srvBtn('');srvPh=myS?3:0}}let live=false;if(ONL.role==='guest'){try{live=gBall(LL,dt)}catch(e){live=false}if(live)state='rally'}if(!live){ball.x=lerp(A.b[0],B.b[0],tt);ball.y=lerp(A.b[1],B.b[1],tt);ball.z=lerp(A.b[2],B.b[2],tt)}
  {const p=proj(ball.x,ball.y);trail.push({x:p.x,y:p.y-ball.z*p.s*LIFT});if(trail.length>9)trail.shift()}
  const MY=ONL.role==='guest'?ONL.me:null,L=NBUF[NBUF.length-1].v;
  ACT.forEach(o=>{const pa=A.P[o],pb=B.P[o];if(!pa||!pb)return;const P=act[o];
    if(o===MY&&L.P[o]){const hx=L.P[o][0],hy=L.P[o][1];if(L.st!=='rally'&&pst!==L.st||P.tx==null){P.x=P.tx=hx;P.y=P.ty=hy}else{gMove(P,dt,L);const e=Math.hypot(hx-P.x,hy-P.y);if(e>4){const k=Math.min(1,dt*6);P.x+=(hx-P.x)*k;P.y+=(hy-P.y)*k}else if(L.st!=='rally'&&Math.hypot(P.tx-P.x,P.ty-P.y)<.05&&e>.3){const k=Math.min(1,dt*3);P.x+=(hx-P.x)*k;P.y+=(hy-P.y)*k}}netPos(0)}
    else if(ONL.role==='guest'&&L.P[o]&&L.st==='rally'&&pst==='rally'){const q=L.P[o],age=clamp((gHostNow()-L.t)/1000,0,.25),tx=q[0]+(q[7]||0)*age,ty=q[1]+(q[8]||0)*age;if(Math.hypot(tx-P.x,ty-P.y)>6){P.x=tx;P.y=ty}else{const k=Math.min(1,dt*16);P.x+=(tx-P.x)*k;P.y+=(ty-P.y)*k}}
    else{P.x=lerp(pa[0],pb[0],tt);P.y=lerp(pa[1],pb[1],tt)}if(!(o===MY&&P.sw>0))P.sw=pb[2];if(o===MY&&P.sw>0)P.sw=Math.max(0,P.sw-dt*3);P.spd=pb[3];P.dist=pb[4];P.shotR=!!pb[5];if(pb[6]&&(!P.say||P.say.s!==pb[6]))P.say={s:pb[6],t:1.6};if(P.say)P.say.t-=dt});
  if(live&&state==='rally')try{gTryHit()}catch(e){}if(B.r&&(!refCall||refCall.s!==B.r))refCall={s:B.r,t:1.5};if(refCall)refCall.t-=dt;cheer=Math.max(0,cheer-dt*.5)}
function netInput(o,u){if(!ONL||ONL.role!=='guest')return false;const s=side(ONL.me),P=act[ONL.me],off=3.2;const x=clamp(u.x,-(HW+2),HW+2),y=s>0?clamp(u.y-off,.8,HL+2):clamp(u.y+off,-(HL+2),-.8);
  if(P){P.tx=x;P.ty=y;P.hold=0}netPos(1);return true}
function netPos(force){if(!ONL||ONL.role!=='guest')return;const P=act[ONL.me];if(!P)return;const n=performance.now();const gap_=FAST.ok?30:50;if(n-(netPos.l||0)<gap_){if(force){clearTimeout(netPos.tm);netPos.tm=setTimeout(()=>netPos(1),gap_+5)}return}
  const k=[+P.tx.toFixed(2),+P.ty.toFixed(2),+P.x.toFixed(2),+P.y.toFixed(2)].join();if(!force&&k===netPos.k&&n-(netPos.l||0)<1000)return;netPos.k=k;netPos.l=n;
  const iv={x:+P.tx.toFixed(2),y:+P.ty.toFixed(2),px:+P.x.toFixed(2),py:+P.y.toFixed(2),s:shotSel||'auto',r:Math.round(GS.rtt),t:Date.now(),c:3};if(fastSend({k:'I',o:ONL.me,v:iv})&&n-(netPos.fb||0)<1000)return;netPos.fb=n;
  if(!force&&(netPos.fly||0)>=2&&n-(netPos.ft||0)<1500)return;netPos.fly=(netPos.fly||0)+1;netPos.ft=n;netRT().then(R=>R.update('rooms/'+ONL.code+'/inp/'+ONL.me,{x:+P.tx.toFixed(2),y:+P.ty.toFixed(2),px:+P.x.toFixed(2),py:+P.y.toFixed(2),s:shotSel||'auto',r:Math.round(GS.rtt),t:Date.now(),c:3})).then(()=>{netPos.fly=Math.max(0,netPos.fly-1)},()=>{netPos.fly=Math.max(0,netPos.fly-1)})}
function ptRes(o,w){if(!o||!o.pt||!o.pe||o.px==null)return;netRT().then(R=>R.update('ptour/'+o.pt+'/br/r'+o.pr+'/'+o.px,{w:w==='p'?o.pe.p:o.pe.a})).catch(()=>{})}
function netEnd(w,why){if(!ONL||ONL.role!=='host')return;const code=ONL.code,fin=[sc.p,sc.a],bt=ONL.bt;ptRes(ONL,w);netRT().then(async R=>{if(bt&&bt.id!=null)try{await R.set('battles/'+bt.id+'/res/'+bt.i,w==='p'?'A':'B')}catch(e){}await R.set('rooms/'+code+'/end',{w,why:why||'',sc:fin,t:Date.now()});await R.update('rooms/'+code,{st:'end'});await R.remove('live/'+code);setTimeout(()=>R.remove('rooms/'+code).catch(()=>{}),45000)}).catch(()=>{});netFinish(w,why)}
function netFinish(w,why){if(!ONL)return;const o=ONL,won=team(o.me)===w;if(why==='hostleft'&&o.pt)ptRes(o,w);state='over';
  WAL.stats.w+=won?1:0;WAL.stats.l+=won?0:1;WAL.xp+=Math.round((won?40:15)*(matchTo<11?.7:1));saveW();netStop();
  Promise.all([won&&o.role!=='spec'?onlReward(o):'',o.role!=='spec'?onlTrophy(o,won):'']).then(([m1,m2])=>{const msg=(m1||'')+(m2||'');setTimeout(()=>{if(won){SFX.bigCheer()}else SFX.groan();showEnd(won?'YOU WIN!':'YOU LOSE',(why==='forfeit'?(won?'The other side left the match. ':'You left or lost connection. '):why==='hostleft'?'The host left the match. ':'')+'Final '+sc.p+'–'+sc.a+'. '+msg,(o.pt?[['🏆 Back to tournament',()=>{state='menu';showHome();setTimeout(()=>{if(PT.id!==o.pt)ptOpen(o.pt,true);else ptSheet()},350)},'gold']]:(o.rk?[['Play again',()=>findMatch(),'gold']]:o.role==='spec'?[['Play',()=>playHub(),'gold']]:[['🔁 Rematch',()=>onRematch(o),'gold']])).concat(o.role!=='spec'?onlFriendBtn(o):[]).concat(o.role!=='spec'&&(o.opp||[]).length?[['🚩 Report / block',()=>oppActions(o),'dark']]:[]).concat(cuOpp().length?[['🚩 Report character',()=>cuReport(cuOpp()[0])]]:[]))},400)})}
/* online win coins: not vs friends, max N paid wins vs same player a day, daily cap, min level */
async function onlReward(o){if(o.bots)return 'Matches with bots are just for fun (no coins).';try{const DW=dwDay(),opp=(o.opp||[]).filter(Boolean),cap=+GCFG.capOnl||10,same=+GCFG.capSame||2,mlv=+GCFG.onlLv||3;
  if(lvlOf(WAL.xp)<mlv)return 'Online wins pay coins from level '+mlv+'.';
  if(DW.onl>=cap)return 'You reached today\'s '+cap+' paid online wins. More tomorrow!';
  let fr=[];try{fr=(await window.CLOUD.myFriends()).filter(f=>f.status==='ok').map(f=>f.uid)}catch(e){}const base=u=>String(u).split('-')[0];
  if(opp.some(u=>fr.includes(base(u))))return 'Matches with friends are just for fun (no coins).';
  if(opp.some(u=>(DW.op[base(u)]||0)>=same))return 'You already got coins vs this player '+same+' times today.';
  const RR=RW(),c=Math.round((+RR.cO||50)*CM()*(matchTo<11?.7:1));if(FRZ())return '';DW.onl++;opp.forEach(u=>DW.op[base(u)]=(DW.op[base(u)]||0)+1);earn(c);saveW();homeHud();return 'You won '+c+' coins!'}catch(e){return ''}}
function netStop(){fastClose();for(const k in GCAP)delete GCAP[k];try{waitBan(0)}catch(e){}LIVET=0;for(const k in INPT)delete INPT[k];NSU.forEach(u=>{try{u()}catch(e){}});NSU=[];['wcnt','chbx','chbxL','chbxR'].forEach(i=>{const e=$(i);if(e)e.remove()});clearInterval(NSEND);NSEND=null;if(ONL&&ONL.role!=='spec'&&ONL.code){const code=ONL.code;netRT().then(R=>R.remove('rooms/'+code+'/pl/'+myId())).catch(()=>{})}if(ONL&&ONL.role==='spec')specLeave();ONL=null;VF=1;$('shots').style.visibility='';$('wch')&&($('wch').hidden=true);setTimeout(()=>{try{size()}catch(e){}},50)}
/* ---- spectators ---- */
async function specJoin(code){try{const R=await netRT(),rm=await R.get('rooms/'+code);if(!rm||rm.st!=='play')return toast('THAT MATCH HAS ENDED');const id=myId();
  ONL={role:'spec',code,fx:rm.fxs||{},lg:rm.lgs||{},me:'p',slots:rm.slots,names:rm.names,stake:0,d:!!rm.d,host:rm.host};VF=1;NBUF=[];NLAST=Date.now();trialCourt=rm.court&&rm.court!=='classic'?rm.court:null;
  startMatch({mode:'online',dbl:!!rm.d,p:chByN(rm.chs.p),a:chByN(rm.chs.a),p2:rm.d?chByN(rm.chs.p2):null,a2:rm.d?chByN(rm.chs.a2):null,st:ST[1],label:'👀 Watching',to:rm.to===7?7:11});$('ready').hidden=true;state='serve';$('shots').style.visibility='hidden';
  await R.set('rooms/'+code+'/spec/'+id,{n:WAL.name||'Player',t:Date.now()});R.onDis('rooms/'+code+'/spec/'+id,null);
  fastOpen(code,'spec');NSU.push(R.on('rooms/'+code+'/live',liveIn));
  NSU.push(R.on('rooms/'+code+'/end',v=>{if(v&&ONL&&ONL.role==='spec'){const n=ONL.names;toast((v.w==='p'?(ONL.d?'TEAM 1':n.p):(ONL.d?'TEAM 2':n.a))+' WINS!');setTimeout(()=>{netStop();showHome()},2500)}}));
  watchChat(code)}catch(e){toast('COULD NOT WATCH')}}
function specLeave(){const code=ONL&&ONL.code;if(code)netRT().then(R=>R.remove('rooms/'+code+'/spec/'+myId())).catch(()=>{})}
const STK=['🔥','👏','😂','😮','🏓','💪','🎉','😱'];
function watchChat(code){let w=$('wch');if(!w){w=document.createElement('div');w.id='wch';document.body.appendChild(w)}w.hidden=false;
  w.innerHTML='<div class="wchH"><b>👀 Watchers chat</b><small id="wchN"></small><button id="wchX">Leave</button></div><div id="wchM"></div><div class="wchS">'+STK.map(e=>'<button data-st="'+e+'">'+e+'</button>').join('')+'</div><div class="wchI"><input id="wchIn" maxlength="100" placeholder="Say something…"><button id="wchGo">Send</button></div>';
  $('wchX').onclick=()=>{netStop();showHome()};let last=0;
  const send=async(text,stk)=>{if(Date.now()-last<3000)return toast('SLOW DOWN A LITTLE');last=Date.now();const R=await netRT();R.push('rooms/'+code+'/wchat',{uid:myId(),n:WAL.name||'Player',x:text?cleanTxt(text).slice(0,100):'',k:stk||'',t:Date.now()})};
  setTimeout(()=>{try{size()}catch(e){}},50);w.querySelectorAll('[data-st]').forEach(b=>b.onclick=()=>send('',b.dataset.st));$('wchGo').onclick=()=>{const v=$('wchIn').value.trim();if(v){send(v);$('wchIn').value=''}};$('wchIn').onkeydown=e=>{e.stopPropagation();if(e.key==='Enter')$('wchGo').onclick()};
  netRT().then(R=>{NSU.push(R.on('rooms/'+code+'/wchat',v=>{const M=Object.values(v||{}).sort((a,b)=>a.t-b.t).slice(-40),box=$('wchM');if(!box)return;box.innerHTML=M.map(m=>'<div class="wm'+(m.k?' stk':'')+'"><b>'+H$(m.n)+'</b> '+(m.k?'<span>'+m.k+'</span>':H$(m.x))+'</div>').join('')||'<small>Be the first to cheer!</small>';box.scrollTop=box.scrollHeight;
    }));NSU.push(R.on('rooms/'+code+'/spec',v=>{const n=Object.keys(v||{}).length;const e=$('wchN');if(e)e.textContent=n+' watching'}))});cheerFeed(code)}
/* cheers from watchers float over the court, for players and watchers */
function cheerFeed(code){const t0=Date.now()-1500,seen={};netRT().then(R=>{NSU.push(R.on('rooms/'+code+'/wchat',v=>{Object.entries(v||{}).sort((a,b)=>a[1].t-b[1].t).forEach(([k,m])=>{if(seen[k]||!m||m.t<t0)return;seen[k]=1;if(isBlk(m.uid))return;if(m.k)addSticker(m.k,m.n);else if(m.x)cheerBubble(m.n,m.x)})}));
  if(ONL&&ONL.role!=='spec')NSU.push(R.on('rooms/'+code+'/spec',v=>{const n=Object.keys(v||{}).length;let b=$('wcnt');if(!n){if(b)b.remove();return}if(!b){b=document.createElement('div');b.id='wcnt';document.body.appendChild(b)}b.textContent='👀 '+n+' watching'}))}).catch(()=>{})}
function cheerBubble(n,x){cheerBubble.k=(cheerBubble.k||0)+1;const sd=cheerBubble.k%2?'L':'R',id='chbx'+sd;let box=$(id);if(!box){box=document.createElement('div');box.id=id;box.className='chbx';document.body.appendChild(box)}const d=document.createElement('div');d.className='chb';d.innerHTML='<b>'+H$(n||'Fan')+'</b> '+H$(cleanTxt(x)).slice(0,60);box.appendChild(d);while(box.children.length>2)box.firstChild.remove();setTimeout(()=>d.remove(),4500)}
function addSticker(k,n){const d=document.createElement('div');d.className='fsk';d.innerHTML=k+(n?'<small>'+H$(n)+'</small>':'');if(document.querySelectorAll('.fsk').length>=5)return;addSticker.k=(addSticker.k||0)+1;d.style.left=(addSticker.k%2?2+Math.random()*12:80+Math.random()*12)+'%';document.body.appendChild(d);setTimeout(()=>d.remove(),2200)}



/* ================= GET MY CHARACTER: selfie → custom playable character (made by the owner) ================= */
const CUC={};const CUPR=()=>({usd:'$'+(+GCFG.cuUsd||4.99).toFixed(2),g:+GCFG.cuGems||600}),CUPRICE={usd:'$4.99',g:600};
const chKey=()=>me()&&me().cu?'cu:'+me().cu:me().n;
const CUDEF={f0:[.5,1,.32,.45,-.5],f1:[.51,1.06,.07,.39,2.9],f3:[.5,1,.77,.2,1.25],f4:[.5,1,.85,.24,1.1],b0:[.5,1,.89,.41,.4],b1:[.49,1.06,.93,.43,3]};
function cuBuild(uid,d){if(!d||!d.fr)return null;const F=(k,fb)=>{const own=!!d.fr[k],kk=own?k:(fb||k),q=d.fr[kk]||d.fr.f0,m=CUDEF[kk]||CUDEF.f0,o=(d.hp&&d.hp[kk])||m;return {u:q,ax:o[0],h:o[1],hx:o[2],hy:o[3],ha:o[4],bk:0,mir:(fb&&!own)?1:0}};
  const m={front:[F('f0'),F('f1'),F('f2','f1'),F('f3'),F('f4')],back:[F('b0'),F('b1'),F('b2','b1'),F('b0'),F('b0')]};
  const c={n:d.name||'Custom',acc:'#a855f7',key:'cu_'+uid,cu:uid,price:0,tag:'My Character',prem:true,mine:true,face:d.face||d.fr.f0,big:d.menu||d.fr.f0,ifr:img(m.front[0].u),ib:img(m.back[0].u),ifc:img(d.face||d.fr.f0),poses:{front:frames(m.front),back:frames(m.back)}};CUC[uid]=c;return c}
async function cuLoad(uid){if(CUC[uid])return CUC[uid];try{const d=await window.CLOUD.customChar(uid);return cuBuild(uid,d)}catch(e){return null}}
async function loadMyChar(){const C=window.CLOUD;if(!C.user||!C.customChar)return;const c=await cuLoad(C.user.uid);if(!c)return;if(!PREM.includes(c))PREM.unshift(c);if(!WAL.own.includes(c.key)){WAL.own.push(c.key);saveW()}syncCH();try{homeHud()}catch(e){}}
setTimeout(()=>{try{loadMyChar()}catch(e){}},4000);

/* level rewards: level 5, then every 10 levels (15, 25, 35...) */
const LVR=()=>Object.assign({first:5,step:10,r:[{g:50},{g:75,c:500},{g:100,ch:1}],after:{g:100}},GCFG.lvRw||{});
const lvRwAt=k=>{const R=LVR();return R.r[k]||R.after};
function lvNext(){const R=LVR(),b=WAL.lvr||0;let k=0,m=R.first;while(m<=b){k++;m+=R.step}return {k,m}}
function lvCheck(){if(FRZ&&FRZ())return;const l=lvlOf(WAL.xp),R=LVR();if(WAL.lvr==null){WAL.lvr=l>=R.first?l:0;saveW();return}
  const got=[];let n=lvNext();while(l>=n.m&&got.length<20){const w=lvRwAt(n.k);WAL.coins+=+w.c||0;WAL.gems+=+w.g||0;if(w.ch)WAL.freeOpen=(WAL.freeOpen||0)+(+w.ch);cstat('gemsIn',+w.g||0);got.push([n.m,w]);WAL.lvr=n.m;n=lvNext()}
  if(!got.length)return;saveW();const T=w=>[w.g?w.g+' gems':'',w.c?w.c+' coins':'',w.ch?'1 free common chest':''].filter(Boolean).join(' + ');
  try{SFX.coin()}catch(e){}const nx=lvNext(),msg=got.map(([m,w])=>'<p>🎉 <b>Level '+m+'</b>: '+T(w)+'</p>').join('')+'<p style="font-size:13px;color:var(--soft)">Next reward at level '+nx.m+': '+T(lvRwAt(nx.k))+'</p>';
  if($('sheet').hidden&&state==='menu')sheet('Level reward!',()=>{$('shB').innerHTML=msg+'<div class="row"><button class="btn gold" id="lvOk">Nice!</button></div>';$('lvOk').onclick=()=>{$('sheet').hidden=true;homeHud()}});else toast('LEVEL '+got[got.length-1][0]+' REWARD!')}
const cuOpp=()=>{const me_=window.CLOUD&&window.CLOUD.user&&window.CLOUD.user.uid;return Object.values(act||{}).map(x=>x&&x.ch).filter(c=>c&&c.cu&&c.cu!==me_)};
function cuReport(c){const C=window.CLOUD;if(!C.user)return needSign('Report');sheet('🚩 Report character',()=>{$('shB').innerHTML='<p>Report <b>'+H$(c.n)+'</b> to the game owner. We check every report.</p><div class="seg" id="crK"><button data-k="This is me, used without my permission" class="on">It is my face</button><button data-k="Celebrity or someone else\'s photo">Someone else</button><button data-k="Bad outfit or content">Bad content</button></div><textarea id="crT" maxlength="300" rows="3" style="width:100%;margin-top:8px;border-radius:10px;padding:8px;font:14px Nunito,sans-serif" placeholder="Tell us more (optional)"></textarea><div class="row"><button class="btn gold" id="crGo">Send report</button></div>';
  let k='This is me, used without my permission';$('crK').querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{k=b.dataset.k;$('crK').querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b))});
  $('crGo').onclick=async()=>{$('crGo').disabled=true;const t=cleanTxt(($('crT').value||'').trim()).slice(0,300);try{await C.report(null,{pid:C.user.pid||'',name:WAL.name||'Player',uid:C.user.uid,text:'[CHARACTER REPORT · '+k+' · character "'+c.n+'" owner '+c.cu+'] '+t},'Character report: '+c.n);$('shB').innerHTML='<p>✅ Thank you. The game owner will review it quickly.</p>'}catch(e){$('crGo').disabled=false;shMsg('Could not send. Please try again.')}}})}
const cuOn=()=>IS_ADMIN||!!GCFG.cuOn;
const CUCOL=['Black','White','Gray','Navy blue','Royal blue','Sky blue','Red','Maroon','Green','Olive green','Yellow','Gold','Orange','Purple','Pink','Brown','Beige'];
const CUHEX={'Black':'#111','White':'#fff','Gray':'#8a8f98','Navy blue':'#1b2a59','Royal blue':'#2e5bd8','Sky blue':'#6cc4f2','Red':'#d8302f','Maroon':'#6e1a26','Green':'#1f9a4b','Olive green':'#6b7a3a','Yellow':'#f3d22b','Gold':'#d4a72c','Orange':'#f08a24','Purple':'#7a43c9','Pink':'#ef7fb6','Brown':'#6d4a2f','Beige':'#d9c7a3'};
function cuCam(done){const ov=document.createElement('div');ov.className='cucam';ov.innerHTML='<video playsinline autoplay muted></video><div class="cucamb"><button class="btn gold" id="cuSnap">📸 Take photo</button><button class="btn dark" id="cuCx">Cancel</button></div><p>Face the camera, good light, no sunglasses or hat. Only you in the picture.</p>';document.body.appendChild(ov);
  const v=ov.querySelector('video');let st=null;const end=()=>{try{st&&st.getTracks().forEach(t=>t.stop())}catch(e){}ov.remove()};
  navigator.mediaDevices.getUserMedia({video:{facingMode:'user',width:{ideal:960}},audio:false}).then(s=>{st=s;v.srcObject=s}).catch(()=>{end();done(null,'nocam')});
  ov.querySelector('#cuCx').onclick=end;ov.querySelector('#cuSnap').onclick=()=>{if(!v.videoWidth)return;const m=640,r=Math.min(1,m/Math.max(v.videoWidth,v.videoHeight)),c=document.createElement('canvas');c.width=Math.round(v.videoWidth*r);c.height=Math.round(v.videoHeight*r);const x=c.getContext('2d');x.translate(c.width,0);x.scale(-1,1);x.drawImage(v,0,0,c.width,c.height);let q=.82,d=c.toDataURL('image/jpeg',q);while(d.length>380000&&q>.4){q-=.1;d=c.toDataURL('image/jpeg',q)}end();done(d,'live')}}
function myCharSheet(){const C=window.CLOUD;if(!cuOn())return shMsg('This is not available right now.');if(!C.user)return needSign('Get my character');sheet('✨ Get my character',async()=>{const b=$('shB');b.innerHTML='<p>Loading…</p>';
  let R=[];try{R=await C.myCharReqs()}catch(e){}R.sort((a,b)=>b.t-a.t);const open=R.find(r=>r.status==='new'||r.status==='working'),done=R.find(r=>r.status==='done'),rej=R.find(r=>r.status==='rejected'&&!open&&!done);
  const tk=WAL.cticket||0;
  let h='<div class="cuhero"><img src="img/gio_menu.webp" alt=""><div><b>Play as YOU!</b><small>Send a selfie and we turn you into a real game character with running, swinging and celebrating poses. Only you can play as your character, and everyone sees it in online matches.</small></div></div>';
  if(done)h+='<p class="cuok">🎉 Your character <b>'+H$(done.name)+'</b> is ready! Find it in Characters.</p>';
  if(open)h+='<p class="cuwait">⏳ <b>'+H$(open.name)+'</b> is being made. Ready in about 2–3 weeks. We will send you a message when it is done.</p>';
  if(rej)h+='<p class="curej">Your last request could not be made'+(rej.why?': '+H$(rej.why):'.')+' Your ticket was returned, so you can send a new one.</p>';
  if(!open&&tk<1)h+='<div class="row"><button class="btn gold" id="cuPay">Order · '+CUPR().usd+'</button><button class="btn" id="cuGem">or <i class="gem" style="width:14px;height:14px;display:inline-block;vertical-align:-2px"></i> '+CUPR().g+' gems</button></div><p style="font-size:12px;color:var(--soft)">One price. Ready in about 2–3 weeks. Players 18+ only.</p>';
  if(!open&&tk>=1)h+='<p style="margin:6px 0">✅ Paid. Now send your details:</p><div class="fld"><label>Your selfie (live camera)</label><div class="row" style="margin:2px 0"><button class="btn" id="cuShot">📸 Take a live selfie</button></div><input type="file" id="cuF" accept="image/*" capture="user" hidden><small style="color:var(--soft)">Face only, good light, no sunglasses or hats, just you. Photos of other people, celebrities or kids are not allowed.</small></div><div id="cuPrev"></div>'+
    '<div class="fld"><label for="cuN">Character name</label><input id="cuN" maxlength="12" placeholder="Name"></div>'+
    '<div class="fld"><label for="cuS">Name on the shirt</label><input id="cuS" maxlength="12" placeholder="Example: MO 7"></div>'+
    '<div class="cucols"><div class="fld"><label for="cuSC">Shirt color <i class="cusw" id="cuSCw"></i></label><select id="cuSC" class="cusel2">'+CUCOL.map(c=>'<option>'+c+'</option>').join('')+'</select></div><div class="fld"><label for="cuPC">Pants color <i class="cusw" id="cuPCw"></i></label><select id="cuPC" class="cusel2">'+CUCOL.map(c=>'<option>'+c+'</option>').join('')+'</select></div></div>'+
    '<div class="fld"><label for="cuL">How you want to look</label><textarea id="cuL" maxlength="300" rows="3" style="width:100%;border-radius:10px;padding:8px;font:14px Nunito,sans-serif" placeholder="Skin tone, hair style and color, beard, glasses… Example: brown skin, short black curly hair, short beard"></textarea></div>'+
    '<div class="fld"><label for="cuO">Anything else about the outfit? (optional)</label><textarea id="cuO" maxlength="200" rows="2" style="width:100%;border-radius:10px;padding:8px;font:14px Nunito,sans-serif" placeholder="Example: long sleeves, white shoes, gold stripes"></textarea></div>'+
    '<p class="curule">👕 Dress rule: clothes must be modest. Nothing tight, short or revealing. No brand logos. Requests that break this are returned.</p>'+
    '<label class="cuchk"><input type="checkbox" id="cuA"><span>I am 18 or older and this is <b>my own face</b>, taken live just now.</span></label><label class="cuchk"><input type="checkbox" id="cuT"><span>I agree to the <a href="terms.html" target="_blank">Terms</a>. I am responsible for my photo, and the game can remove my character if there is a problem.</span></label><div class="row"><button class="btn gold" id="cuGo">Send request</button></div>';
  b.innerHTML=h;
  if($('cuPay'))$('cuPay').onclick=()=>{if(kidBlock())return;if(isKid()||ageMinor())return shMsg('Custom characters are for players 18+.');if(!canTestBuy()&&payReady())return realBuy('char',$('cuPay'));if(buyGate())return;WAL.cticket=(WAL.cticket||0)+1;saveW();shRender()};
  if($('cuGem'))$('cuGem').onclick=()=>{if(isKid()||ageMinor())return shMsg('Custom characters are for players 18+.');if(!IS_ADMIN&&WAL.gems<CUPR().g)return shMsg('You need '+CUPR().g+' gems. You have '+WAL.gems+'.');if(!IS_ADMIN)WAL.gems-=CUPR().g;cstat('gemsOut',CUPR().g);WAL.cticket=(WAL.cticket||0)+1;saveW();homeHud();SFX.coin();shRender()};
  let pic='',src='';const show=()=>{$('cuPrev').innerHTML='<img src="'+pic+'" alt="" style="max-height:140px;border-radius:12px;display:block;margin:4px auto">';$('cuShot').textContent='🔄 Retake selfie'};
  if($('cuSC')){const sw=()=>{$('cuSCw').style.background=CUHEX[$('cuSC').value];$('cuPCw').style.background=CUHEX[$('cuPC').value]};$('cuPC').value='Black';$('cuSC').value='Royal blue';$('cuSC').onchange=$('cuPC').onchange=sw;sw()}
  if($('cuShot'))$('cuShot').onclick=()=>{if(navigator.mediaDevices&&navigator.mediaDevices.getUserMedia)cuCam((d,how)=>{if(d){pic=d;src=how;show()}else $('cuF').click()});else $('cuF').click()};
  if($('cuF'))$('cuF').onchange=e=>{const f=e.target.files&&e.target.files[0];if(!f)return;if(Date.now()-(f.lastModified||0)>10*60*1000)return shMsg('Please take a new selfie with the camera now. Old photos from the gallery are not allowed.');const im=new Image(),u=URL.createObjectURL(f);im.onload=()=>{const m=640,r=Math.min(1,m/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.round(im.width*r);c.height=Math.round(im.height*r);c.getContext('2d').drawImage(im,0,0,c.width,c.height);let q=.82;pic=c.toDataURL('image/jpeg',q);while(pic.length>380000&&q>.4){q-=.1;pic=c.toDataURL('image/jpeg',q)}src='camera';show();URL.revokeObjectURL(u)};im.src=u};
  if($('cuGo'))$('cuGo').onclick=async()=>{const T=(id,m)=>cleanTxt(($(id).value||'').trim()).slice(0,m),n=T('cuN',12),sn=T('cuS',12),lk=T('cuL',300),o=T('cuO',200);
    if(!pic)return shMsg('Please take your live selfie.');if(n.length<2)return shMsg('Please type a character name.');if(lk.length<5)return shMsg('Please describe how you want to look (skin tone, hair…).');if(!$('cuA').checked||!$('cuT').checked)return shMsg('Please tick both boxes.');
    try{if(!(await C.nameFree('name',n))&&n.toLowerCase()!==(WAL.name||'').toLowerCase())return nameSuggest('name',n,12,v=>{$('cuN').value=v})}catch(e){}
    const shirt=$('cuSC').value,pants=$('cuPC').value,outfit=(shirt+' shirt'+(sn?' with "'+sn+'" printed on it':'')+', '+pants+' pants'+(o?'. '+o:'')).slice(0,400);
    $('cuGo').disabled=true;try{await C.charReq({name:n,outfit,shirt,pants,shirtName:sn,looks:lk,extra:o,selfie:pic,src,consent:{own:1,age18:1,terms:1,t:Date.now(),v:BUILD},pname:WAL.name||'',ticket:1});WAL.cticket=Math.max(0,(WAL.cticket||0)-1);saveW();SFX.coin();shRender();shMsg('Sent! We will message you when your character is ready.')}catch(e){$('cuGo').disabled=false;shMsg('Could not send. Please try again.')}}})}

function feedbackSheet(){const C=window.CLOUD;if(!C.user)return needSign('Feedback');sheet('💬 Send feedback',()=>{$('shB').innerHTML='<p style="margin:0 0 6px">Tell us what you love, what is broken, or what to add. It goes straight to the game owner. 💛</p><div class="seg" id="fbK"><button data-k="Idea" class="on">💡 Idea</button><button data-k="Bug">🐞 Bug</button><button data-k="Report">🚩 Report</button><button data-k="Other">💬 Other</button></div><textarea id="fbT" maxlength="600" rows="5" style="width:100%;margin-top:8px;border-radius:10px;padding:8px;font:15px Nunito,sans-serif" placeholder="Type here…"></textarea><div class="row"><button class="btn gold" id="fbGo">Send</button></div>';
  let k='Idea';$('fbK').querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{k=b.dataset.k;$('fbK').querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b))});
  $('fbGo').onclick=async()=>{const t=cleanTxt(($('fbT').value||'').trim()).slice(0,600);if(t.length<3)return shMsg('Please type a little more.');$('fbGo').disabled=true;
    try{await C.report(null,{pid:C.user.pid||'',name:WAL.name||'Player',uid:C.user.uid,text:'['+k+' · '+(innerWidth>innerHeight?'wide':'tall')+' · v'+BUILD+'] '+t},'Feedback: '+k);$('shB').innerHTML='<p>✅ Thank you! Your message was sent.</p>';try{SFX.coin()}catch(e){}}catch(e){$('fbGo').disabled=false;shMsg('Could not send. Please try again.')}}})}

/* ---- unique names: players and clans ---- */
async function nameSuggest(kind,base,max,pick){const C=window.CLOUD,b=String(base).trim(),out=[],tries=[];const fit=(x,suf)=>x.slice(0,Math.max(1,max-suf.length))+suf;
  for(let i=0;i<6;i++)tries.push(fit(b,String(10+Math.floor(Math.random()*90))));tries.push(fit(b,'_1'),fit(b,'★'),fit(b,'X'));
  for(const t of tries){if(out.length>=4)break;if(out.includes(t))continue;try{if(await C.nameFree(kind,t))out.push(t)}catch(e){}}
  $('shM').innerHTML=('<b>"'+H$(b)+'" is taken.</b> Try one of these:<div class="nsug">'+out.map(x=>'<button class="btn small" data-ns="'+H$(x)+'">'+H$(x)+'</button>').join('')+'</div>');
  document.querySelectorAll('[data-ns]').forEach(x=>x.onclick=()=>{pick(x.dataset.ns);shMsg('')})}
const NAMEG=()=>+(GCFG.nameGems??100);
async function setName(c,inp,paid){const C=window.CLOUD,old=WAL.name;if(!c){WAL.name=c;return saveW()}
  const isChange=old&&old!=='Player'&&c!==old,cost=isChange&&(WAL.nameCh||0)>=1&&!IS_ADMIN?NAMEG():0;
  if(c===old)return;
  if(cost&&!paid){if(inp)inp.value=old;return sheet('Change name',()=>{$('shB').innerHTML='<p>Your free name change is used. Change <b>'+H$(old)+'</b> to <b>'+H$(c)+'</b> for <b>'+cost+' 💎</b>?</p><div class="row"><button class="btn gold" id="ncY">Change for '+cost+' 💎</button><button class="btn dark" id="ncN">Cancel</button></div>';$('ncN').onclick=()=>{$('sheet').hidden=true};$('ncY').onclick=()=>{if((WAL.gems||0)<cost)return shMsg('Not enough gems. You need '+cost+' 💎.');setName(c,inp,1)}})}
  const done=()=>{if(isChange){WAL.nameCh=(WAL.nameCh||0)+1;if(cost){WAL.gems-=cost;toast('NAME CHANGED · -'+cost+' GEMS')}}saveW();try{homeHud()}catch(e){}};
  if(!C.user||!C.claimName){WAL.name=c;done();return}
  try{await C.claimName(c,old&&old!=='Player'?old:'');WAL.name=c;done();try{homeHud()}catch(e){}shMsg('✓ Name saved: '+c)}
  catch(e){if(inp)inp.value=old||'';if(/taken/.test(e.message))nameSuggest('name',c,12,v=>{if(inp)inp.value=v;setName(v,inp)});else shMsg('Could not save the name. Please try again.')}}

/* ================= EFFECTS: trails, auras, hit burst, win effects, court glow ================= */
let LASTO=null,FXP=[],fxCourtPending=0;
const FXL=[{k:'fire',n:'Fire Trail',s:'trail',c:1000},{k:'ice',n:'Ice Trail',s:'trail',c:1000},{k:'lightning',n:'Lightning Trail',s:'trail',c:1200},{k:'neon',n:'Neon Trail',s:'trail',c:1200},
  {k:'galaxy',n:'Galaxy Trail',s:'trail',g:50},{k:'golden',n:'Golden Aura',s:'aura',g:60},{k:'champion',n:'Champion Glow',s:'aura',g:70},{k:'legend',n:'Legend Aura',s:'aura',g:100},
  {k:'burst',n:'Hit Burst',s:'hit',c:800},{k:'confetti',n:'Victory Confetti',s:'win',c:900},{k:'fireworks',n:'Win Fireworks',s:'win',c:1000},{k:'courtglow',n:'Court Glow',s:'court',g:80}];
const FXSN={trail:'Ball trail',aura:'Player aura',hit:'Hit effect',win:'Win celebration',court:'Court'};
const fxOwn=k=>(WAL.fxo||[]).includes(k)||IS_ADMIN;
const myFx=()=>Object.assign({},WAL.fx||{});
function fxOf(o){if(!o)return null;if(mode==='online'&&ONL)return (ONL.fx||{})[o]||null;if(o==='p'||(o==='p2'&&mode==='dbl2'))return WAL.fx||null;return null}
function fxShop(){if(GCFG.offShop&&!IS_ADMIN)return toast('SHOP CLOSED FOR A MOMENT');sheet('✨ Effects',()=>{const E=WAL.fx||{};
  $('shB').innerHTML='<p style="margin:0 0 6px;font-size:13px">Effects only change how things look, never how you play. Everyone sees them in online matches!</p>'+clRow()+'<div class="fxgrid">'+FXL.map(f=>{const own=fxOwn(f.k),on=E[f.s]===f.k;return '<button class="fxc'+(on?' on':'')+'" data-fx="'+f.k+'"><img src="img/fx/'+f.k+'.webp" alt=""><b>'+f.n+'</b><small>'+FXSN[f.s]+'</small><span class="fxp">'+(on?'✓ Using':own?'Use':(f.g?'<i class="gem"></i>'+f.g:'<i class="coin"></i>'+f.c.toLocaleString()))+'</span></button>'}).join('')+'</div>';
  $('shB').querySelectorAll('[data-fx]').forEach(b=>b.onclick=()=>fxTap(b.dataset.fx));clBind()})}
function clRow(){const own=!!WAL.clOwn,cur=clCol();return '<div class="clbox"><div class="clhd"><b>💡 Court Lights</b><small>'+(own?'Pick your color. You see it on every court.':'Running lights around the court. Purple is free. Unlock every color for <i class="gem"></i> '+CLPRICE()+'.')+'</small></div><div class="clsw">'+CLCOL.map(([h,n])=>'<button data-cl="'+h+'" title="'+n+'" class="'+(cur===h?'on':'')+(!own&&h!=='#b45cff'?' lk':'')+'" style="background:'+(h==='rainbow'?'conic-gradient(red,orange,yellow,lime,cyan,blue,magenta,red)':h)+'">'+(!own&&h!=='#b45cff'?'🔒':'')+'</button>').join('')+(own?'<label class="clpk" title="Any color"><input type="color" id="clPk" value="'+(cur.startsWith('#')?cur:'#b45cff')+'">🎨</label>':'')+'</div>'+(own?'':'<div class="row" style="margin:6px 0 0"><button class="btn gold sm" id="clBuy">Unlock all colors · <i class="gem" style="width:14px;height:14px;display:inline-block;vertical-align:-2px"></i> '+CLPRICE()+'</button></div>')+'</div>'}
function clBind(){const B=$('shB');B.querySelectorAll('[data-cl]').forEach(b=>b.onclick=()=>{const h=b.dataset.cl;if(!WAL.clOwn&&h!=='#b45cff')return clBuy();WAL.clc=h;saveW();try{SFX.tap()}catch(e){}shRender()});
  if($('clPk'))$('clPk').oninput=e=>{WAL.clc=e.target.value;saveW()};if($('clPk'))$('clPk').onchange=()=>shRender();if($('clBuy'))$('clBuy').onclick=clBuy}
function clBuy(){if(kidBlock&&kidBlock())return;const pr=CLPRICE();if(!IS_ADMIN&&WAL.gems<pr)return sheet('Not enough gems',()=>{$('shB').innerHTML='<p>Court light colors cost '+pr+' gems. You have '+WAL.gems+'.</p><div class="row"><button class="btn gold" id="clG">Get gems</button><button class="btn dark" id="clB">Back</button></div>';$('clG').onclick=()=>{$('lootS').hidden=true;shop('gems')};$('clB').onclick=fxShop});
  if(!IS_ADMIN){WAL.gems-=pr;cstat('gemsOut',pr)}cstat('clBuy',1);WAL.clOwn=1;WAL.clc='#f5c518';saveW();homeHud();try{SFX.coin()}catch(e){}toast('COURT LIGHT COLORS UNLOCKED!');fxShop()}
function fxTap(k){const f=FXL.find(x=>x.k===k);if(!f)return;WAL.fx=WAL.fx||{};WAL.fxo=WAL.fxo||[];
  if(fxOwn(k)){if(WAL.fx[f.s]===k){delete WAL.fx[f.s];toast('TURNED OFF')}else{WAL.fx[f.s]=k;toast(f.n.toUpperCase()+' ON')}saveW();try{SFX.tap()}catch(e){}return shRender()}
  if(kidBlock&&kidBlock())return;
  if(f.g){if(WAL.gems<f.g)return sheet('Not enough gems',()=>{$('shB').innerHTML='<p>'+f.n+' costs '+f.g+' gems. You have '+WAL.gems+'.</p><div class="row"><button class="btn gold" id="fxG">Get gems</button><button class="btn dark" id="fxB">Back</button></div>';$('fxG').onclick=()=>{$('lootS').hidden=true;shop('gems')};$('fxB').onclick=fxShop});WAL.gems-=f.g;cstat('gemsOut',f.g)}
  else{if(WAL.coins<f.c)return needCoins(f.c-WAL.coins);WAL.coins-=f.c}
  WAL.fxo.push(k);WAL.fx[f.s]=k;saveW();homeHud();try{lootHud()}catch(e){}try{SFX.coin()}catch(e){}toast(f.n.toUpperCase()+' UNLOCKED!');shRender()}
/* particles */
function fxAdd(o){if(FXP.length<260)FXP.push(o)}
function fxTrail(x,y,r){const t=(fxOf(LASTO)||{}).trail;if(!t||state==='serve'){fxDraw();return null}
  const sp=Math.hypot(ball.vx,ball.vy);if(sp>2||ball.z>.3){
    if(t==='fire'){for(let i=0;i<2;i++)fxAdd({x:x+(Math.random()-.5)*r,y:y+(Math.random()-.5)*r,vx:(Math.random()-.5)*20,vy:-20-Math.random()*30,l:.45,m:.45,sz:r*(.6+Math.random()*.6),k:'fire'})}
    else if(t==='ice'){fxAdd({x:x+(Math.random()-.5)*r,y:y+(Math.random()-.5)*r,vx:(Math.random()-.5)*30,vy:(Math.random()-.5)*30,l:.55,m:.55,sz:r*(.35+Math.random()*.4),k:'ice',a:Math.random()*6})}
    else if(t==='galaxy'){fxAdd({x:x+(Math.random()-.5)*r*2,y:y+(Math.random()-.5)*r*2,vx:(Math.random()-.5)*16,vy:(Math.random()-.5)*16,l:.8,m:.8,sz:r*(.15+Math.random()*.3),k:'star'})}}
  if(trail.length>1){g.save();g.lineCap='round';g.lineJoin='round';
    if(t==='neon'){const C=['#ff3b3b','#ff9f1a','#ffe31a','#3bff6a','#1ac8ff','#a34bff'];C.forEach((c,j)=>{g.strokeStyle=c;g.globalAlpha=.85;g.lineWidth=r*.42;g.beginPath();trail.forEach((q,i)=>{const off=(j-2.5)*r*.32;i?g.lineTo(q.x,q.y+off):g.moveTo(q.x,q.y+off)});g.stroke()})}
    else if(t==='lightning'){for(let pass=0;pass<2;pass++){g.strokeStyle=pass?'#ffffff':'#b44bff';g.lineWidth=pass?r*.25:r*.8;g.shadowColor='#c07bff';g.shadowBlur=pass?0:r*2;g.beginPath();trail.forEach((q,i)=>{const jx=(Math.random()-.5)*r*1.2,jy=(Math.random()-.5)*r*1.2;i?g.lineTo(q.x+jx,q.y+jy):g.moveTo(q.x,q.y)});g.lineTo(x,y);g.stroke()}}
    else{const col={fire:'255,120,20',ice:'90,210,255',galaxy:'150,80,255'}[t]||'255,255,255';for(let i=1;i<trail.length;i++){g.strokeStyle='rgba('+col+','+(i/trail.length*.8)+')';g.lineWidth=r*2.2*(i/trail.length);g.beginPath();g.moveTo(trail[i-1].x,trail[i-1].y);g.lineTo(trail[i].x,trail[i].y);g.stroke()}}
    g.restore()}
  fxDraw();return t}
function fxDraw(){if(!FXP.length)return;const dt=1/60;g.save();g.globalCompositeOperation='lighter';
  FXP=FXP.filter(q=>{q.l-=dt;if(q.l<=0)return false;q.x+=q.vx*dt;q.y+=q.vy*dt;const a=Math.max(0,q.l/q.m);
    if(q.k==='fire'){const gr=g.createRadialGradient(q.x,q.y,0,q.x,q.y,q.sz);gr.addColorStop(0,'rgba(255,240,120,'+a+')');gr.addColorStop(.5,'rgba(255,120,20,'+a*.8+')');gr.addColorStop(1,'rgba(255,40,0,0)');g.fillStyle=gr;g.beginPath();g.arc(q.x,q.y,q.sz,0,6.29);g.fill()}
    else if(q.k==='ice'){g.fillStyle='rgba(170,235,255,'+a+')';g.save();g.translate(q.x,q.y);g.rotate(q.a);g.beginPath();g.moveTo(0,-q.sz);g.lineTo(q.sz*.5,0);g.lineTo(0,q.sz);g.lineTo(-q.sz*.5,0);g.closePath();g.fill();g.restore()}
    else if(q.k==='star'){g.fillStyle='rgba(255,255,255,'+a+')';g.beginPath();g.arc(q.x,q.y,q.sz,0,6.29);g.fill();g.fillStyle='rgba(170,100,255,'+a*.5+')';g.beginPath();g.arc(q.x,q.y,q.sz*2.4,0,6.29);g.fill()}
    else if(q.k==='spark'){q.vy+=120*dt;g.fillStyle='rgba('+q.c+','+a+')';g.beginPath();g.arc(q.x,q.y,q.sz*a+1,0,6.29);g.fill()}
    return true});g.restore()}
function fxHit(o){const f=fxOf(o);if(!f||!f.hit)return;setTimeout(()=>{try{const p=proj(ball.x,ball.y),y=p.y-ball.z*p.s*LIFT;for(let i=0;i<18;i++){const a=Math.random()*6.29,v=60+Math.random()*120;fxAdd({x:p.x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,l:.5,m:.5,sz:p.s*.35,k:'spark',c:Math.random()<.5?'255,200,40':'255,110,20'})}}catch(e){}},0)}
function fxAura(o,p){const f=fxOf(o);if(!f||!f.aura)return;const s=p.s,T=performance.now()/600,pul=1+Math.sin(T*2)*.08;
  const C={golden:['255,214,60','255,170,0'],champion:['255,190,40','255,90,20'],legend:['190,110,255','255,214,60']}[f.aura]||['255,214,60','255,170,0'];
  g.save();g.globalCompositeOperation='lighter';const gr=g.createRadialGradient(p.x,p.y-s*1.6,0,p.x,p.y-s*1.6,s*2.6*pul);gr.addColorStop(0,'rgba('+C[0]+',.38)');gr.addColorStop(.6,'rgba('+C[1]+',.16)');gr.addColorStop(1,'rgba('+C[1]+',0)');g.fillStyle=gr;g.beginPath();g.arc(p.x,p.y-s*1.6,s*2.6*pul,0,6.29);g.fill();
  g.strokeStyle='rgba('+C[0]+',.75)';g.lineWidth=Math.max(1.5,s*.12);g.beginPath();g.ellipse(p.x,p.y+s*.2,s*1.6*pul,s*.55*pul,0,0,6.29);g.stroke();
  if(f.aura==='legend'||f.aura==='champion'){for(let i=0;i<3;i++){const a=T*1.5+i*2.09;g.fillStyle='rgba('+C[1]+',.9)';g.beginPath();g.arc(p.x+Math.cos(a)*s*1.5,p.y-s*1.4+Math.sin(a)*s*.5,s*.14,0,6.29);g.fill()}}
  g.restore()}
function fxCourt(){const f=fxOf('p')||(mode==='online'&&ONL?fxOf(ONL.me):null);if(!f||f.court!=='courtglow')return;const T=performance.now()/700;
  g.save();g.globalCompositeOperation='lighter';g.lineJoin='round';const pts=[proj(-HW,-HL),proj(HW,-HL),proj(HW,HL),proj(-HW,HL)];
  [['0,220,255',10],['255,60,220',4]].forEach(([c,w],j)=>{g.strokeStyle='rgba('+c+','+(.55+Math.sin(T+j)*.2)+')';g.lineWidth=w;g.shadowColor='rgba('+c+',1)';g.shadowBlur=18;g.beginPath();pts.forEach((q,i)=>i?g.lineTo(q.x,q.y):g.moveTo(q.x,q.y));g.closePath();g.stroke();
    g.beginPath();const a=proj(-HW,0),b=proj(HW,0);g.moveTo(a.x,a.y);g.lineTo(b.x,b.y);g.stroke()});g.restore()}
function fxWin(title){const won=/WIN|CHAMPION|ADVANCE/.test(title)&&!/WINS$/.test(title.trim().replace(/!$/,''))&&!/THEY WIN/.test(title);const f=(mode==='online'&&ONL)?fxOf(ONL.me):WAL.fx;if(!won||!f||!f.win)return;
  const cv=document.createElement('canvas');cv.className='fxwin';cv.width=innerWidth;cv.height=innerHeight;document.body.appendChild(cv);const c=cv.getContext('2d'),P=[],t0=performance.now();
  const boom=(x,y)=>{const col=['255,80,80','255,210,60','80,200,255','190,110,255','80,255,140'][Math.floor(Math.random()*5)];for(let i=0;i<60;i++){const a=Math.random()*6.29,v=1.5+Math.random()*4;P.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,l:1,c:col,k:'fw'})}};
  if(f.win==='confetti')for(let i=0;i<160;i++)P.push({x:Math.random()*cv.width,y:-Math.random()*cv.height*.6,vx:(Math.random()-.5)*2,vy:2+Math.random()*3,l:1,c:['255,214,60','255,90,160','80,200,255','140,255,120'][i%4],k:'cf',a:Math.random()*6,w:6+Math.random()*6});
  try{SFX.bigCheer()}catch(e){}
  const step=t=>{const e=(t-t0)/1000;c.clearRect(0,0,cv.width,cv.height);if(f.win==='fireworks'&&e<2.6&&Math.random()<.09)boom(cv.width*(.15+Math.random()*.7),cv.height*(.15+Math.random()*.35));
    P.forEach(q=>{q.x+=q.vx;q.y+=q.vy;if(q.k==='fw'){q.vy+=.05;q.l-=.012;c.fillStyle='rgba('+q.c+','+Math.max(0,q.l)+')';c.beginPath();c.arc(q.x,q.y,2.4,0,6.29);c.fill()}else{q.a+=.15;c.save();c.translate(q.x,q.y);c.rotate(q.a);c.fillStyle='rgba('+q.c+',.95)';c.fillRect(-q.w/2,-q.w/4,q.w,q.w/2);c.restore()}});
    if(e<3.6)requestAnimationFrame(step);else cv.remove()};requestAnimationFrame(step);if(f.win==='fireworks'){boom(cv.width*.3,cv.height*.3);boom(cv.width*.7,cv.height*.25)}}

/* ================= TROPHIES · LEAGUES · FIND A MATCH · BOTS ================= */
const LGD=[['Bronze',0,'bronze',0],['Silver',400,'silver',20],['Gold',800,'gold',40],['Crystal',1400,'crystal',60],['Master',2000,'master',80],['Champion',2600,'champion',120],['Legend',3200,'legend',200]];
function LEAGUES(){const L=LGD.map(([n,t,img,g])=>({n,t,img:'img/lg/'+img+'.webp',g}));(Array.isArray(GCFG.leagues)?GCFG.leagues:[]).forEach(x=>{if(x&&x.n&&+x.t>L[L.length-1].t)L.push({n:String(x.n),t:+x.t,img:x.img||'img/lg/legend.webp',g:+x.g||0})});return L}
const lgIdx=t=>{const L=LEAGUES();let i=0;L.forEach((l,k)=>{if((+t||0)>=l.t)i=k});return i};
const lgOf=t=>LEAGUES()[lgIdx(t)];
const TRC=()=>Object.assign({on:25,cpuW:10,cpuL:5},GCFG.tr||{});
const trTxt=d=>d?' '+(d>0?'+':'')+d+' 🏆':'';
function trAdd(d){const b4=lgIdx(WAL.tr||0);WAL.tr=Math.max(0,(WAL.tr||0)+d);const now=lgIdx(WAL.tr),L=LEAGUES();
  if(now>(WAL.lgBest||0)){for(let k=(WAL.lgBest||0)+1;k<=now;k++){if(L[k]&&L[k].g&&!FRZ())earn(0,L[k].g)}WAL.lgBest=now;setTimeout(()=>leagueUp(now),1600)}
  saveW();try{tallSync()}catch(e){}try{const C=window.CLOUD;if(C.user)C.heartbeat(hbState())}catch(e){}return d}
function leagueUp(i){const l=LEAGUES()[i];if(!l)return;try{SFX.bigCheer()}catch(e){}const ov=document.createElement('div');ov.id='lgup';ov.innerHTML='<div class="lgbox"><img src="'+l.img+'" alt=""><small>NEW LEAGUE!</small><b>'+H$(l.n)+'</b>'+(l.g?'<em>+'+l.g+' gems</em>':'')+'<button class="btn gold">Awesome!</button></div>';document.body.appendChild(ov);ov.querySelector('button').onclick=()=>ov.remove()}
async function onlTrophy(o,won){if(o.bots)return ' Match with bots: trophies don\'t change.';try{const DW=dwDay();DW.tp=DW.tp||{};const opp=(o.opp||[]).filter(Boolean),base=u=>String(u).split('-')[0],same=+GCFG.capSame||2;
  let fr=[];try{fr=(await window.CLOUD.myFriends()).filter(f=>f.status==='ok').map(f=>f.uid)}catch(e){}
  if(opp.some(u=>fr.includes(base(u))))return ' Friends match: trophies don\'t change.';
  if(opp.some(u=>(DW.tp[base(u)]||0)>=same))return ' No trophies: you already played this player '+same+' times today.';
  opp.forEach(u=>DW.tp[base(u)]=(DW.tp[base(u)]||0)+1);const b4=WAL.tr||0;trAdd(won?+TRC().on:-TRC().on);return trTxt((WAL.tr||0)-b4)}catch(e){return ''}}
function leagueSheet(tab){tab=tab||'me';sheet('Leagues',()=>{const t=WAL.tr||0,L=LEAGUES(),i=lgIdx(t),nx=L[i+1],T_=TRC();
  const tabs='<div class="seg" id="lgT"><button data-lt="me" class="'+(tab==='me'?'on':'')+'">🏆 My league</button><button data-lt="top" class="'+(tab==='top'?'on':'')+'">🌍 Top players</button></div>';
  if(tab==='me'){$('shB').innerHTML=tabs+'<div class="lgme"><img src="'+L[i].img+'" alt=""><div><b>'+H$(L[i].n)+'</b><span>🏆 '+t.toLocaleString()+'</span>'+(nx?'<div class="lgbar"><i style="width:'+Math.min(100,(t-L[i].t)/(nx.t-L[i].t)*100)+'%"></i></div><small>'+(nx.t-t).toLocaleString()+' more to '+H$(nx.n)+'</small>':'<small>You are in the top league!</small>')+'</div></div>'+
    '<div class="row"><button class="btn gold" id="lgFind">⚡ Find a match</button></div><p style="font-size:12px;color:var(--soft);margin:4px 0">Online: win +'+T_.on+' · lose −'+T_.on+'. Computer & 🤖 bots: win +'+T_.cpuW+' · lose −'+T_.cpuL+'. Friends matches don\'t change trophies. Trophies never reset. Reach a new league for gems!</p>'+
    '<div class="lglist">'+L.map((l,k)=>'<div class="'+(k===i?'on':'')+(k>i?' lk':'')+'"><img src="'+l.img+'" alt=""><b>'+H$(l.n)+'</b><small>'+l.t.toLocaleString()+'+ 🏆</small><em>'+(l.g?((k<=(WAL.lgBest||0)&&k>0)?'✓ ':'')+'+'+l.g+' 💎':'')+'</em></div>').reverse().join('')+'</div>';$('lgFind').onclick=()=>findMatch()}
  else{$('shB').innerHTML=tabs+'<div id="lgTop"><small>Loading…</small></div>';const C=window.CLOUD;
    (C.topTr?C.topTr():Promise.resolve([])).then(P=>{const e=$('lgTop');if(!e)return;const rows=[{pid:'BOT',name:'🤖 MDSTBEST-96',bot:1}].concat((P||[]).filter(p=>(+p.tr||0)>0));
      e.innerHTML='<div class="lgtop">'+rows.map((p,k)=>'<div class="'+(C.user&&p.pid===C.user.pid?'me':'')+'" '+(p.bot?'':'data-pc="'+H$(p.pid)+'"')+'><span>'+(k+1)+'</span><img src="'+(p.bot?'img/lg/legend.webp':lgOf(p.tr).img)+'" alt=""><b>'+H$(p.name||p.pid)+'</b><em>'+(p.bot?'∞':(+p.tr||0).toLocaleString())+' 🏆</em></div>').join('')+'</div>'+((P||[]).length?'':'<p style="font-size:12px;color:var(--soft)">No ranked players yet. Win online to be the first!</p>');
      e.querySelectorAll('[data-pc]').forEach(x=>x.onclick=()=>{$('sheet').hidden=true;playerCard(x.dataset.pc,x.querySelector('b').textContent)})}).catch(()=>{const e=$('lgTop');if(e)e.innerHTML='<p>Could not load the ranking. Please try again.</p>'})}
  $('lgT').querySelectorAll('[data-lt]').forEach(x=>x.onclick=()=>leagueSheet(x.dataset.lt))})}
/* ---- find a match: real players near your trophies first, then a 🤖 bot after 10 seconds ---- */
let MM=null,BOT=null;
function mmStop(){if(!MM)return;const m=MM;MM=null;clearTimeout(m.tm);clearInterval(m.cd);(m.u||[]).forEach(u=>{try{u()}catch(e){}});try{m.R.remove('mm/'+m.id)}catch(e){}}
async function findMatch(){if(rjGate(findMatch))return;const C=window.CLOUD;if(!C.user)return needSign('Find a match');if(isKid())return toast('ONLINE IS FOR 13+');if(GCFG.offPlay&&!IS_ADMIN)return toast('MATCHES PAUSED FOR A MOMENT');
  mmStop();let R;try{R=await netRT()}catch(e){return botOffer()}const id=myId(),t=WAL.tr||0,t0=Date.now();MM={id,R,t0,done:false,u:[]};const me_=MM;
  sheet('Finding a match',()=>{$('shB').innerHTML='<div class="mmbox"><img src="'+lgOf(t).img+'" alt=""><b>🏆 '+t.toLocaleString()+'</b><div class="mmspin"></div><p id="mmT">Looking for a player near your level…</p><div class="row"><button class="btn dark" id="mmX">Cancel</button></div></div>';$('mmX').onclick=()=>{mmStop();$('sheet').hidden=true}});
  try{await R.set('mm/'+id,{t,n:WAL.name||'Player',ts:Date.now(),pts:ptsPick()});R.onDis('mm/'+id,null)}catch(e){}
  if(MM!==me_)return;MM.u.push(R.on('mm/'+id+'/room',code=>{if(!code||MM!==me_||me_.done)return;me_.done=true;mmStop();mmJoin(code)}));
  const tick=async()=>{if(MM!==me_||me_.done)return;const el=Date.now()-t0,range=200+Math.floor(el/1000)*60;const e=$('mmT');if(e)e.textContent='Looking for a player near your level… '+Math.max(0,10-Math.floor(el/1000))+'s';
    try{const Q=(await R.get('mm'))||{};const c=Object.entries(Q).filter(([u,v])=>u!==id&&v&&!v.d&&!v.room&&Date.now()-(v.ts||0)<30000&&Math.abs((+v.t||0)-t)<=range).sort((a,b)=>a[1].ts-b[1].ts)[0];
      if(c&&MM===me_&&!me_.done&&id<c[0]){me_.done=true;const code=await mmCreate();await R.update('mm/'+c[0],{room:code});mmStop();lobby(code);return}}catch(e){}
    if(MM!==me_||me_.done)return;if(el>=10000){mmStop();return botOffer()}me_.tm=setTimeout(tick,1000)};tick()}
async function mmCreate(){const R=await netRT(),code=rcode(),id=myId();await R.set('rooms/'+code,{host:id,d:false,s:0,to:ptsPick(),rk:1,st:'lobby',t:Date.now(),court:WAL.court||'classic',pl:{[id]:{n:WAL.name||'Player',pid:window.CLOUD.user.pid||'',ch:chKey(),slot:'p',rdy:1,club:(CLUBC&&CLUBC.tag)||'',fx:myFx(),lg:myLogo(),pv:3}}});R.onDis('rooms/'+code+'/pl/'+id,null);return code}
async function mmJoin(code){await roomJoin(code);try{const R=await netRT();await R.update('rooms/'+code+'/pl/'+myId(),{rdy:1})}catch(e){}}
const BOTN=['DinkMaster','SmashKing','NetNinja','KitchenQueen','LobLegend','SpinWizard','DriveBoss','ErneStar','ThirdShot','PaddlePro','RallyRuler','AceAttack'];
function botOffer(){let n=3;sheet('No players online',()=>{$('shB').innerHTML='<p>No players near your level right now. Play a 🤖 bot instead? Bots are computer players (win +'+TRC().cpuW+' 🏆).</p><div class="row"><button class="btn gold" id="boGo">🤖 Play bot (<span id="boN">3</span>)</button><button class="btn" id="boW">Keep waiting</button></div><div class="row"><button class="btn dark" id="boX">Cancel</button></div>';
  const cd=setInterval(()=>{n--;const e=$('boN');if(!e||$('sheet').hidden){clearInterval(cd);return}e.textContent=n;if(n<=0){clearInterval(cd);$('sheet').hidden=true;botMatch()}},1000);
  $('boGo').onclick=()=>{clearInterval(cd);$('sheet').hidden=true;botMatch()};$('boW').onclick=()=>{clearInterval(cd);findMatch()};$('boX').onclick=()=>{clearInterval(cd);$('sheet').hidden=true}})}
function botMatch(){const boss=Math.random()<1/6,li=lgIdx(WAL.tr||0),name=boss?'MDSTBEST-96':pickR(BOTN)+'-'+(10+Math.floor(Math.random()*90));
  const pool=shuffle(others([me()])),st=ST[boss?4:Math.min(4,Math.round(li*.67))];BOT={name,boss};lastQuick=()=>findMatch();
  startMatch({mode:'bot',p:me(),a:pool[0],st,to:ptsPick(),label:'🤖 '+name+(boss?' · BOSS':'')})}

/* ================= TALL HOME + TALL SHOP + DARK / REGULAR LOOK ================= */
const isLight=()=>WAL.theme==='light';
function under13(){if(isKid())return true;const b=+WAL.byr;return !!(b&&new Date().getFullYear()-b<13)}
function HT(){const t=WAL.theme;if(t==='light')return 'light';if(t==='pink'||t==='dark')return 'pink';if(t==='purple')return 'purple';return under13()?'pink':'purple'}
function applyBri(){try{document.documentElement.style.setProperty('--hbri',((WAL.bri||100)/100).toFixed(2))}catch(e){}}
function tPage(host,id,img,W,H,items){let d=$(id);if(!d){d=document.createElement('div');d.id=id;d.className='tfit';host.appendChild(d)}
  d.style.cssText='--W:'+W+';--H:'+H+';aspect-ratio:'+W+'/'+H;const pc=r=>'left:'+(r[0]/W*100).toFixed(3)+'%;top:'+(r[1]/H*100).toFixed(3)+'%;width:'+((r[2]-r[0])/W*100).toFixed(3)+'%;height:'+((r[3]-r[1])/H*100).toFixed(3)+'%';
  d.innerHTML='<img class="hdes tdes" src="'+img+'" alt="">'+items.map(it=>it.h?it.h.replace('@',pc(it.r)):'<button class="hs" id="'+it.id+'" style="'+pc(it.r)+'" aria-label="'+(it.t||'')+'"></button>').join('');
  items.forEach(it=>{if(it.go){const b=$(it.id);if(b)b.onclick=e=>{e.stopPropagation();try{SFX.tap()}catch(_){}it.go()}}});return d}
const tGo=id=>()=>{const b=$(id);if(b)b.click()};
const tShop=()=>{if(GCFG.offShop&&!IS_ADMIN)return toast('SHOP CLOSED FOR A MOMENT');lootScreen()};

/* ---- Play hub: everything in one place ---- */
const PLAYM={quick:['🤖','Play vs Bots'],online:['👥','Play with Friends'],find:['🌍','Find a Match'],story:['📖','Story Mode'],tour:['🏆','Tournament']};
function playLbl(){const e=$('t_playS');if(e){const m=PLAYM[WAL.lastMode];e.textContent=m?m[1]:'Choose a mode'}}
function playMark(k){if(WAL.lastMode!==k){WAL.lastMode=k;saveW()}try{playLbl()}catch(e){}}
function playGo(){if(!WAL.tutSeen&&GCFG.tutAuto!=='off'&&!(WAL.stats&&(WAL.stats.w+WAL.stats.l)>0)){WAL.tutSeen=1;saveW();return sheet('🎓 New here?',()=>{$('shB').innerHTML='<p>Play a quick <b>1-minute tutorial</b> first? You will learn serving, the kitchen and the bounce rule.</p><div class="row"><button class="btn gold" id="tuY">Yes, teach me</button><button class="btn dark" id="tuN">Skip</button></div>';$('tuY').onclick=()=>{$('sheet').hidden=true;tutorial()};$('tuN').onclick=()=>playHub()})}const k=WAL.lastMode;if(k==='quick')return tGo('mQuick')();if(k==='story')return tGo('mStory')();if(k==='find')return findMatch();if(k==='tour')return tourSheet();playHub()}
async function netCheck(){if(navigator.onLine===false)return {c:'bad',t:'🔴 No internet · you can still play vs Bots'};
  const one=async()=>{const t=performance.now();await Promise.race([fetch(FAST_DEF+'/?p='+Date.now(),{mode:'no-cors',cache:'no-store'}),new Promise((_,j)=>setTimeout(j,4000))]);return performance.now()-t};
  let ms=1e9;try{await one();ms=Math.min(await one(),await one())}catch(e){}ms=Math.round(ms);
  if(ms>=4000)return {c:'bad',t:'🔴 Weak or no connection · online matches may lag. vs Bots works.'};
  return ms<120?{c:'good',t:'🟢 Great connection · '+ms+' ms'}:ms<250?{c:'ok',t:'🟡 OK connection · '+ms+' ms · small lag possible'}:{c:'bad',t:'🔴 Slow connection · '+ms+' ms · try Wi-Fi for online'}}
function playHub(focus){const C=window.CLOUD,kid=isKid();let md=WAL.lastMd==='dbl'?'dbl':'single';
  sheet('▶ Play',()=>{const card=(id,ic,t,d,cls)=>'<button class="phc '+(cls||'')+'" id="'+id+'"><span class="phi">'+ic+'</span><span class="pht"><b>'+t+'</b><small>'+d+'</small></span><span class="pha">›</span></button>';
    $('shB').innerHTML=(kid?'':'<div id="phNet" class="phnet">📶 Checking your connection…</div>')+'<div class="phg">'+
      card('phBot','🤖','Play vs Bots','Start now · singles or doubles · no internet needed','gold')+
      (kid?'':card('phFr','👥','Play with Friends','Pick friends · share a code · fill empty spots with bots','blue'))+
      (kid?'':card('phFind','🌍','Find a Match','Random online player near your 🏆 '+(WAL.tr||0).toLocaleString(),'green'))+
      card('phTour','🏆','Tournament','Create with friends, clan challenges, or vs the computer','purple')+
      card('phStory','📖','Story Mode','Beat 5 rivals, one by one','')+card('phTut','🎓','1-minute tutorial','Learn serving, the kitchen and the bounce rule','')+'</div>'+
      (kid?'<p style="font-size:13px;color:var(--soft)">Online play is for players 13 and older.</p>':
      '<div class="phbox"><b>Friends match settings</b><div class="seg" id="phM"><button data-m="single" class="'+(md==='single'?'on':'')+'">Singles · 1 vs 1</button><button data-m="dbl" class="'+(md==='dbl'?'on':'')+'">Doubles · 2 vs 2</button></div><div class="seg" id="phP" style="margin-top:6px">'+[7,11].map(v=>'<button data-p="'+v+'" class="'+(ptsPick()===v?'on':'')+'">'+v+' pts'+(v===7?' · fast':'')+'</button>').join('')+'</div></div>'+
      '<div class="row" style="margin:8px 0 0"><input id="phCode" maxlength="7" placeholder="Have a code? Type it" style="text-transform:uppercase;flex:1"><button class="btn" id="phJoin">Join</button></div>'+
      '<div class="row" style="margin:6px 0 0"><button class="btn dark" id="phLive">👀 Watch live matches</button><button class="btn dark" id="phCh">⚔️ Challenge online friends</button></div>');
    const go=(k,f)=>()=>{playMark(k);$('sheet').hidden=true;setTimeout(f,30)};
    $('phBot').onclick=go('quick',tGo('mQuick'));$('phTour').onclick=go('tour',()=>tourSheet());$('phStory').onclick=go('story',tGo('mStory'));$('phTut').onclick=go(WAL.lastMode||'quick',()=>{WAL.tutSeen=1;saveW();tutorial()});
    if(kid)return;
    $('phM').querySelectorAll('[data-m]').forEach(x=>x.onclick=()=>{md=x.dataset.m;WAL.lastMd=md;saveW();$('phM').querySelectorAll('button').forEach(y=>y.classList.toggle('on',y===x))});
    $('phP').querySelectorAll('[data-p]').forEach(x=>x.onclick=()=>{WAL.pts=+x.dataset.p;saveW();$('phP').querySelectorAll('button').forEach(y=>y.classList.toggle('on',y===x))});
    $('phFr').onclick=()=>{if(!C.user)return needSign('Online matches');if(rjGate(()=>playHub()))return;playMark('online');roomCreate(md,0)};
    $('phFind').onclick=()=>{if(!C.user)return needSign('Online matches');playMark('find');findMatch()};
    $('phCh').onclick=()=>{if(!C.user)return needSign('Online matches');chFriends()};$('phLive').onclick=()=>liveList();
    $('phJoin').onclick=()=>{const c=$('phCode').value.trim().toUpperCase().replace(/^#/,'');if(!C.user)return needSign('Online matches');if(/^T[A-Z0-9]{5}$/.test(c))return ptJoin(c);if(c.length!==5)return shMsg('Type the 5-letter match code, or a tournament code like T7K2QX.');roomJoin(c)};
    netCheck().then(r=>{const e=$('phNet');if(!e)return;e.className='phnet '+r.c;e.innerHTML=r.t});
    if(focus==='online')setTimeout(()=>{const f=$('phFr');if(f){f.scrollIntoView({block:'center'});f.classList.add('pulse')}},60)})}
function goMenu(t,L){sheet(t,()=>{$('shB').innerHTML='<div class="list">'+L.map((x,i)=>'<button class="div" data-gm="'+i+'"><div><b>'+x[0]+'</b>'+(x[1]?'<small style="display:block;color:var(--soft)">'+x[1]+'</small>':'')+'</div></button>').join('')+'</div>';
  $('shB').querySelectorAll('[data-gm]').forEach(b=>b.onclick=()=>{$('sheet').hidden=true;L[+b.dataset.gm][2]()})})}
const eventsMenu=()=>goMenu('Events',[['🏆 Leagues','Climb from Bronze to Legend',()=>leagueSheet()],['🎁 30-Day rewards','Free reward every day',calendarScr],['🏆 Tournament','Win 3 in a row for big prizes',tGo('mTour')],['👑 Season Pass','Free and premium rewards',seasonScr],['⚔️ Clan Clash','Win gems with your clan',()=>clubSheet('clash')],['📋 Quests','Daily and weekly tasks',()=>questsScr('daily')],['🎁 Rewards & gifts','Claim gifts and support rewards',tGo('qSup')]]);
const matchMenu=()=>playHub();const matchMenuOld=()=>goMenu('Play',[['⚡ Find a match','Random player near your trophies',()=>findMatch()],['📖 Story Mode','Free · beat 5 rivals',tGo('mStory')],['⚡ Quick Match','Pick a coin entry',tGo('mQuick')],['🏆 Tournament','Big prizes',tGo('mTour')],['🌐 Online Match','Play friends live',tGo('mOnline')],['📺 Live Watch','Watch live matches',tGo('mOnline')]]);
const moreMenu=()=>goMenu('More',[['🧑 Characters','',tGo('nChar')],['⬆️ Upgrade','',tGo('nUp')],['🏓 Paddles','',tGo('nPad')],['🎒 Inventory','',tGo('nInv')],['🏅 Rankings','',tGo('nRank')],['💬 Global chat','',tGo('nGchat')],['🏆 Leagues & top players','',()=>leagueSheet()],['✨ Effects','',()=>fxShop()],['🎬 My videos','',tGo('vidB')],['💛 Donate to a friend','',()=>donatePick()],...(IS_IOS_?[]:[['⭐ Supporter Club','',tGo('qSup')]]),['📊 Profile & stats','',tGo('hProf')],...(!cuOn()?[]:[['✨ Get my character','Your own face in the game',()=>myCharSheet()]]),['💬 Send feedback / report a bug','Goes straight to the game owner',()=>feedbackSheet()],['⚙️ Settings','',tGo('hGear')]]);
function homeTeen(){return HT()==='purple'&&!GCFG.noTeenHome}
function buildHomeT(){const L=isLight(),R=(a,b)=>L?b:a,rb='background:#0d0620cc;border:2px solid var(--gold);border-radius:50%;display:grid;place-items:center;padding:0;box-sizing:border-box;color:#fff;font:900 calc(var(--u)*30) Nunito,sans-serif';
  const I=[
   {h:'<canvas id="tAv" width="160" height="160" style="@;border-radius:50%"></canvas>',r:R([24,24,116,116],[26,28,120,122])},
   {h:'<div class="hname tnm" style="@"><b id="tName">Player</b></div>',r:R([130,42,258,72],[130,44,258,76])},
   {h:'<div class="hlv tlv" style="@">Lv. <span id="tLv">1</span><i><b id="tXp"></b></i></div>',r:R([130,72,264,98],[130,76,264,102])},
   {h:'<div class="hnum tnum" style="@"><span id="tTr">0</span></div>',r:R([370,52,440,86],[372,54,442,88])},
   {h:'<div class="hnum tnum" style="@"><span id="tCoins">0</span></div>',r:R([524,48,590,86],[524,50,590,88])},
   {h:'<div class="hnum tnum" style="@"><span id="tGems">0</span></div>',r:R([710,48,778,86],[710,50,778,88])},
   {id:'t_hProf',r:R([18,20,312,110],[18,24,312,116]),t:'Your profile',go:tGo('hProf')},{id:'t_tr',r:R([316,40,446,100],[318,42,448,104]),t:'Trophies and leagues',go:()=>leagueSheet()},
   {id:'t_hCoinP',r:R([590,44,632,90],[590,46,632,92]),t:'Buy coins',go:tGo('hCoinP')},{id:'t_hGemP',r:R([784,44,828,90],[784,46,828,92]),t:'Buy gems',go:tGo('hGemP')},{id:'t_hGear',r:R([843,28,927,110],[843,34,928,114]),t:'Settings',go:tGo('hGear')},
   {id:'t_ev',r:R([18,142,142,250],[15,158,136,266]),t:'Events',go:eventsMenu},{id:'t_qMis',r:R([18,265,142,372],[15,280,136,390]),t:'Missions',go:()=>questsScr('daily')},{id:'t_qst',r:R([18,385,142,496],[15,404,136,516]),t:'Quests',go:()=>questsScr('weekly')},{id:'t_rew',r:R([18,510,142,628],[15,530,136,642]),t:'Rewards',go:tGo('qSup')},
   {id:'t_qDaily',r:R([800,142,922,248],[806,158,926,266]),t:'30-Day rewards',go:calendarScr},{id:'t_sp',r:R([800,265,922,390],[806,282,926,402]),t:'Season Pass',go:seasonScr},{id:'t_qShop',r:R([800,408,922,522],[806,418,926,530]),t:'Shop',go:tShop},
   {h:'<button class="hs" id="t_bell" style="@;'+rb+'" aria-label="Notifications">🔔</button>',r:[578,108,626,156]},
   {h:'<button class="hs" id="t_mus" style="@;'+rb+'" aria-label="Music"></button>',r:[634,108,682,156]},
   {h:'<button class="hs" id="t_nx" style="@;'+rb+'" aria-label="Next song"></button>',r:[690,108,738,156]},
   {h:'<button class="hs" id="t_snd" style="@;'+rb+'" aria-label="Sound effects"></button>',r:[746,108,794,156]},
   {id:'t_mStory',r:R([50,745,468,882],[48,748,468,884]),t:'Story Mode',go:tGo('mStory')},{id:'t_mTour',r:R([470,745,896,882],[470,748,897,884]),t:'Tournament',go:tGo('mTour')},{id:'t_mQuick',r:R([38,890,462,1022],[34,894,465,1030]),t:'Quick Match',go:tGo('mQuick')},{id:'t_mOnline',r:R([466,890,898,1022],[466,894,906,1030]),t:'Online Match',go:tGo('mOnline')},
   {id:'t_frB',r:R([22,1038,188,1136],[25,1044,184,1144]),t:'Friends',go:tGo('frB')},{id:'t_nGrp',r:R([194,1038,352,1136],[190,1044,352,1144]),t:'Clan',go:tGo('nGrp')},{id:'t_dupr',r:R([360,1038,554,1136],[358,1044,554,1144]),t:'My rating',go:tGo('nDupr')},{id:'t_live',r:R([560,1038,754,1136],[560,1044,754,1144]),t:'Live Watch',go:()=>liveList()},{id:'t_don',r:R([758,1038,922,1136],[758,1044,920,1144]),t:'Donate to a friend',go:()=>donatePick()},
   {h:'<div class="tpan'+(L?' lt':'')+'" id="tUp" style="@"></div>',r:R([36,1214,452,1358],[34,1222,452,1380])},
   {h:'<div class="tpan'+(L?' lt':'')+'" id="tAct" style="@"></div>',r:R([490,1200,916,1364],[488,1210,916,1386])},
   {id:'t_home',r:R([18,1540,172,1645],[15,1545,170,1644]),t:'More',go:moreMenu},{id:'t_match',r:R([180,1540,320,1645],[178,1545,318,1644]),t:'Play',go:matchMenu},{id:'t_shop2',r:R([330,1540,470,1645],[330,1545,474,1644]),t:'Shop',go:tShop},{id:'t_q2',r:R([480,1540,622,1645],[488,1545,624,1644]),t:'Quests',go:()=>questsScr('daily')},{id:'t_cal2',r:R([632,1540,770,1645],[634,1545,760,1644]),t:'30-Day',go:calendarScr},{id:'t_sp2',r:R([780,1540,926,1645],[772,1545,926,1644]),t:'Season Pass',go:seasonScr}];
  const T=homeTeen();if(T){const TR={tAv:[26,22,114,108],tName:[130,36,262,66],tLv:[130,68,270,97],tTr:[380,42,448,82],tCoins:[526,42,606,82],tGems:[720,42,790,82],t_hProf:[18,18,318,108],t_tr:[322,34,452,92],t_hCoinP:[606,40,642,86],t_hGemP:[792,40,830,86],t_hGear:[850,22,928,102],
    t_ev:[22,152,147,265],t_qMis:[22,285,147,390],t_qst:[22,410,147,520],t_rew:[22,537,147,645],t_qDaily:[797,152,921,265],t_sp:[797,285,921,405],t_qShop:[797,422,921,535],
    t_bell:[589,102,636,149],t_mus:[649,102,696,149],t_nx:[709,102,756,149],t_snd:[769,102,816,149],
    t_mStory:[42,802,470,928],t_mTour:[474,802,910,928],t_mQuick:[30,945,470,1055],t_mOnline:[474,945,910,1055],
    t_frB:[22,1075,192,1160],t_nGrp:[198,1075,362,1160],t_dupr:[368,1075,568,1160],t_live:[574,1075,758,1160],t_don:[762,1075,920,1160],
    tUp:[34,1222,456,1348],tAct:[490,1222,912,1348],
    t_home:[22,1543,165,1645],t_match:[180,1543,316,1645],t_shop2:[330,1543,466,1645],t_q2:[480,1543,616,1645],t_cal2:[630,1543,768,1645],t_sp2:[782,1543,922,1645]};
    I.forEach(it=>{const k=it.id||((it.h||'').match(/id="([^"]+)"/)||[])[1];if(TR[k])it.r=TR[k];if(k==='t_don'){it.t='Help & Support';it.go=()=>helpSheet()}})}
  document.body.classList.toggle('teen',T);
  if(T){const drop=['t_qMis','t_rew','t_qDaily','t_sp','t_qShop'];for(let k=I.length-1;k>=0;k--)if(drop.includes(I[k].id))I.splice(k,1);
    I.forEach(it=>{if(it.id==='t_qst'){it.r=[22,285,147,390];it.t='Quests';it.go=()=>questsScr('daily')}if(it.id==='t_ev'){it.t='Events & Rewards'}if(it.id==='t_match'){it.go=()=>playHub()}if(it.id==='t_mOnline'){it.go=()=>playHub('online')}});
    I.push({id:'t_rec',r:[22,408,147,519],t:'Record matches',go:()=>recMenu()});I.push({h:'<button class="hs tplay" id="t_play" style="@" aria-label="Play"><span><i class="tpi"></i>PLAY</span><small id="t_playS"></small></button>',r:[300,1412,640,1500]})}
  const d=tPage($('home'),'homeT',TI(T?'home_teen2':L?'home_light':'home_dark'),941,1672,I);d.classList.toggle('lt',L);d.classList.toggle('teen',T);
  $('t_snd').onclick=e=>{e.stopPropagation();$('sndB').click();tallSync()};$('t_mus').onclick=e=>{e.stopPropagation();toggleMus()};sndIcon();$('t_nx').onclick=e=>{e.stopPropagation();$('nxB').click()};$('t_bell').onclick=e=>{e.stopPropagation();bellSheet()};if($('t_play')){$('t_play').onclick=e=>{e.stopPropagation();playGo()};playLbl()}bellSync();homePanels.t=0;tallSync()}
/* live home panels: live matches + friends */
async function homePanels(){const up=$('tUp'),ac=$('tAct');if(!up||!document.body.classList.contains('tallh')||$('home').hidden)return;if(Date.now()-(homePanels.t||0)<20000)return;homePanels.t=Date.now();const C=window.CLOUD;
  const btn=(t,k,cls)=>'<button class="tpb '+(cls||'')+'" data-tp="'+k+'">'+t+'</button>';
  const pend=up.dataset.q?null:1;let live=[];const lp=(async()=>{try{const R=await netRT(),Lv=await Promise.race([R.get('live'),new Promise((_,j)=>setTimeout(()=>j(),4000))]);live=Object.entries(Lv||{}).filter(([k,v])=>v&&Date.now()-v.t<15*60000).reverse()}catch(e){}})();
  if(pend){up.dataset.q=1;live=[]}else await lp;
  if(live.length){const [k,v]=live[0],nm=String(v.n||'Live match').split(/ vs /i);up.innerHTML='<div class="tvs"><b>'+H$(nm[0]||'Player')+'</b><i>VS</i><b>'+H$(nm[1]||'Player')+'</b></div><div class="tsub"><span class="tlive">● LIVE</span> '+(v.d?'Doubles':'Singles')+' · '+H$(v.sc||'0–0')+(live.length>1?' · +'+(live.length-1)+' more':'')+'</div>'+(live.length>1?btn('👀 Pick a match ('+live.length+')','L','red'):btn('👀 Watch','w:'+k,'red'));up.onclick=()=>{if(inMatchNow())return;live.length>1?liveList():specJoin(k)};up.style.cursor='pointer'}
  else{let Q=[];try{misDay();Q=QD.map(m=>({m,v:Math.min(m.goal,WAL.mis[m.k]||0),cl:WAL.mis.cl.includes(m.k)})).filter(q=>!q.cl).sort((x,y)=>(y.v>=y.m.goal)-(x.v>=x.m.goal)||y.v/y.m.goal-x.v/x.m.goal).slice(0,2)}catch(e){}
    if(Q.length){const rdy=Q.some(q=>q.v>=q.m.goal);up.onclick=()=>questsScr('daily');up.style.cursor='pointer';up.innerHTML=Q.map(q=>'<div class="tqr"><b>'+H$(q.m.n)+'</b><span class="tqb"><i style="width:'+(q.v/q.m.goal*100)+'%"></i></span><em>'+q.v+'/'+q.m.goal+'</em></div>').join('')+btn(rdy?'🎁 Claim reward':'📋 See quests','qs','gold')}
    else{up.onclick=()=>playHub();up.style.cursor='pointer';up.innerHTML='<div class="tsub big">All quests done today! 🎉</div><div class="tsub">Play a match with friends</div>'+btn('▶ Play','on','gold')}}
  if(pend)lp.then(()=>{if(live.length){homePanels.t=0;homePanels()}});
  if(!C.user)ac.innerHTML='<div class="tsub big">Sign in to see your friends</div>'+btn('Sign in','acc','gold');
  else{let F=[];try{F=(await C.myFriends()).filter(f=>f.status==='ok').sort((a,b)=>isOn(b.lastSeen)-isOn(a.lastSeen)||(b.lastSeen||0)-(a.lastSeen||0))}catch(e){}
    const ago=t=>{if(!t)return '';const m=Math.floor((Date.now()-t)/60000);return isOn(t)?'Online':m<60?m+'m ago':m<1440?Math.floor(m/60)+'h ago':Math.floor(m/1440)+'d ago'};
    ac.innerHTML=F.length?F.slice(0,3).map((f,i)=>'<div class="trow" data-tp="f:'+i+'"><span class="tav">'+avHtml(f.av,f.name)+'<i class="adot'+(isOn(f.lastSeen)?' on':'')+'"></i></span><b>'+H$(f.name||f.pid)+'</b><small>'+(isOn(f.lastSeen)?'is online':'Lv '+(f.lv||1))+'</small><em>'+ago(f.lastSeen)+'</em>'+(isOn(f.lastSeen)?btn('Play','c:'+i,'red'):'')+'</div>').join(''):'<div class="tsub big">No friends yet</div>'+btn('➕ Add friends','add','gold');
    ac.__F=F}
  [up,ac].forEach(el=>el.querySelectorAll('[data-tp]').forEach(x=>x.onclick=e=>{e.stopPropagation();const [a,b]=x.dataset.tp.split(':'),F=ac.__F||[];
    if(a==='w')specJoin(b);else if(a==='L')liveList();else if(a==='on')playHub();else if(a==='acc')accountSheet();else if(a==='add')friendsScr('add');else if(a==='c')challenge(F[+b]);else if(a==='f')playerCard(F[+b].pid,F[+b].name)}))}
setInterval(()=>{try{homePanels()}catch(e){}},5000);
async function donatePick(){const C=window.CLOUD;if(!C.user)return needSign('Donate');let F=[];try{F=(await C.myFriends()).filter(f=>f.status==='ok'&&f.uid)}catch(e){}
  sheet('Send coins to a friend',()=>{$('shB').innerHTML=F.length?'<p style="margin:0 0 6px">Pick a friend · up to 500 coins a day</p><div class="list">'+F.map((f,i)=>'<button class="div" data-dp="'+i+'"><div><b>'+H$(f.name||f.pid)+'</b><small style="display:block;color:var(--soft)">'+(isOn(f.lastSeen)?'🟢 Online':'Lv '+(f.lv||1))+'</small></div></button>').join('')+'</div>':'<p>Add friends first, then you can send them coins.</p><div class="row"><button class="btn gold" id="dpAdd">➕ Add friends</button></div>';
    if($('dpAdd'))$('dpAdd').onclick=()=>{$('sheet').hidden=true;friendsScr('add')};
    $('shB').querySelectorAll('[data-dp]').forEach(b=>b.onclick=()=>{$('sheet').hidden=true;const f=F[+b.dataset.dp];donateScr(null,{uid:f.uid,pid:f.pid,name:f.name,av:f.av,lv:f.lv},'friend')})})}
function buildLootT(){const I=[
   {h:'<div class="lnum tln" style="@"><span id="tlCoins">0</span></div>',r:[240,64,390,103]},{h:'<div class="lnum tln" style="@"><span id="tlGems">0</span></div>',r:[556,64,700,103]},
   {id:'t_lBack',r:[40,45,130,125],t:'Back',go:tGo('lBack')},{id:'t_lHome',r:[785,45,875,125],t:'Home',go:tGo('lBack')},{id:'t_lPC',r:[390,58,436,108],t:'Get coins',go:tGo('lPlusC')},{id:'t_lPG',r:[700,58,744,108],t:'Get gems',go:tGo('lPlusG')},
   {id:'t_lMBox',r:[40,305,188,402],t:'Loot Box',go:tGo('lMBox')},{id:'t_lMPad',r:[200,308,326,400],t:'Paddles',go:tGo('lMPad')},{id:'t_lMBun',r:[340,308,466,400],t:'Bundles',go:tGo('lMBun')},{id:'t_lMSkin',r:[480,308,606,400],t:'Skins',go:tGo('lMSkin')},{id:'t_lMFx',r:[618,308,745,400],t:'Effects',go:tGo('lMFx')},{id:'t_lMEmo',r:[758,308,882,400],t:'Emotes',go:tGo('lMEmo')},
   {id:'t_lFeat',r:[270,420,640,700],t:'What is inside',go:tGo('lFeat')},{id:'t_lInfo',r:[725,553,882,612],t:'Odds',go:tGo('lInfo')},
   ...[['common',[192,906,410,960]],['rare',[618,906,840,960]],['epic',[192,1173,410,1228]],['legendary',[618,1173,840,1228]]].map(([r,rr])=>({h:'<span class="tlpr tlcp" style="@"><i class="gem"></i><b>'+CHP()[r]+'</b></span>',r:rr})),
   {id:'t_lCc',r:[42,738,446,982],t:'Common paddles',go:tGo('lCc')},{id:'t_lCr',r:[470,738,876,982],t:'Rare paddles',go:tGo('lCr')},{id:'t_lCe',r:[42,1005,446,1250],t:'Epic paddles',go:tGo('lCe')},{id:'t_lCl',r:[470,1005,876,1250],t:'Legendary paddles',go:tGo('lCl')},
   {h:'<span class="tlpr" style="@"><b style="font-size:calc(var(--u)*28)">PICK</b></span>',r:[550,1342,760,1400]},
   {id:'t_lO1',r:[92,1298,826,1452],t:'Open 1',go:tGo('lO1')},
   {h:'<div class="tlnote" style="@">Each chest gives a paddle you don\'t have yet · see inside first</div>',r:[120,1466,796,1520]},
   {h:'<button class="lfree tlfree" id="t_lFree" hidden style="@">FREE OPEN</button>',r:[720,624,884,690]}];
  tPage($('lootS'),'lootT',TI('shop'),916,1717,I);$('t_lFree').onclick=e=>{e.stopPropagation();tGo('lFree')()}}
function tallSync(){try{const c=(a,b)=>{const x=$(a),y=$(b);if(x&&y)y.innerHTML=x.innerHTML};
  c('hName','tName');if($('tTr'))$('tTr').textContent=(WAL.tr||0).toLocaleString();if($('hTr'))$('hTr').textContent=(WAL.tr||0).toLocaleString();try{homePanels()}catch(e){}c('hLv','tLv');c('hCoins','tCoins');c('hGems','tGems');sndIcon();if($('tXp')&&$('hXp'))$('tXp').style.width=$('hXp').style.width;if($('tAv'))portrait($('tAv'),me());
  c('lCoins','tlCoins');c('lGems','tlGems');
  if($('t_lFree')&&$('lFree')){$('t_lFree').hidden=$('lFree').hidden;$('t_lFree').textContent=$('lFree').textContent}if($('lootT'))$('lootT').querySelectorAll('.tlcp b').forEach((b,i)=>b.textContent=CHP()[RORD[i]]);
  }catch(e){}}
function tallSet(){const t=TALLM();document.body.classList.toggle('tallh',t);if(t&&!$('homeT')){buildHomeT();buildLootT()}}
function applyTheme(){applyBri();document.body.classList.toggle('light',isLight());try{tallSet()}catch(e){}if($('homeT'))buildHomeT()}
/* coin prices +25% (free-entry economy keeps coins valuable) */
(()=>{const up=v=>Math.max(50,Math.round(v*1.25/50)*50),seen=new Set();[PADS,EMO,CHATPK,COURTS,typeof PREM!=='undefined'?PREM:[],typeof COUNTRY!=='undefined'?COUNTRY:[]].forEach(L=>(L||[]).forEach(it=>{if(!it||seen.has(it)||!(+it.price>0))return;seen.add(it);it.price=up(+it.price)}));Object.keys(PVAL).forEach(k=>PVAL[k]=up(PVAL[k]))})();
addEventListener('resize',tallSet);addEventListener('orientationchange',()=>setTimeout(tallSet,200));applyTheme();tallSet();

/* replicate host sounds to guests and watchers */
Object.keys(SFX).forEach(k=>{const f=SFX[k];if(typeof f!=='function'||['coin','gem','tap'].includes(k))return;const w=(...a)=>{f(...a);if(mode==='online'&&ONL&&ONL.role==='host'){NETSEQ++;NETQ.push([NETSEQ,k]);if(NETQ.length>20)NETQ.shift()}};w.__o=f;SFX[k]=w});


/* auto-update: reload to the newest version after a new drop */
const BUILD='202612191200';
function verCheck(){if(window.Capacitor&&window.Capacitor.isNativePlatform&&window.Capacitor.isNativePlatform())return;fetch('version.json?'+Date.now(),{cache:'no-store'}).then(r=>r.json()).then(v=>{if(v&&v.v&&v.v!==BUILD&&!ONL&&(!$('home').hidden||!$('load').hidden)){safeReload()}}).catch(()=>{})}
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')verCheck()});setInterval(verCheck,5*60000);setTimeout(verCheck,4000);

}

/* Free coins: rewarded ad (app only) */
(function(){const AM=()=>window.Capacitor&&window.Capacitor.Plugins&&window.Capacitor.Plugins.AdMob;
const AD_ID=(window.Capacitor&&window.Capacitor.getPlatform&&window.Capacitor.getPlatform()==='ios')?'ca-app-pub-1219352964000463/4127412146':'ca-app-pub-1219352964000463/2816968978',RW=50;let init=0,busy=0;
const MAX=()=>Math.max(1,+GCFG.adMax||5);const day=()=>new Date().toISOString().slice(0,10);
const left=()=>{const r=WAL.adr||{};return r.d===day()?Math.max(0,MAX()-(r.n||0)):MAX()};
function paint(){const b=$('adB');if(!b)return;const on=IS_APP&&!!AM()&&!GCFG.adsOff&&!under13();b.style.display=on?'':'none';if(!on)return;const n=left();b.querySelector('b').textContent=n?'+'+RW+' ('+n+')':T('Tomorrow');b.style.opacity=n?1:.55}
async function ini(){if(init)return;const A=AM();await A.initialize({});try{const c=await A.requestConsentInfo();if(c&&c.isConsentFormAvailable&&c.status==='REQUIRED')await A.showConsentForm()}catch(e){}init=1}
async function watch(){if(busy)return;await ageWait();if(busy||under13())return;if(!left()){toast('Come back tomorrow for more free coins');return}const A=AM();if(!A)return;busy=1;let got=0;const hs=[];
try{await ini();toast('Loading ad…');let done;const end=new Promise(r=>{done=r;setTimeout(r,180000)});
hs.push(await A.addListener('onRewardedVideoAdReward',()=>{got=1}));hs.push(await A.addListener('onRewardedVideoAdDismissed',()=>done()));hs.push(await A.addListener('onRewardedVideoAdFailedToShow',()=>done()));
await A.prepareRewardVideoAd({adId:AD_ID,npa:ageMinor()});const r=await A.showRewardVideoAd();if(r&&+r.amount>0)got=1;await end}
catch(e){toast('No ad right now. Try again later.')}finally{hs.forEach(h=>{try{h.remove()}catch(e){}});busy=0}
if(got){const d=day();if(!WAL.adr||WAL.adr.d!==d)WAL.adr={d,n:0};WAL.adr.n++;WAL.coins+=RW;cstat('adCoins',RW);saveW();homeHud();toast('+'+RW+' coins!')}paint()}
function boot(){const b=$('adB');if(b)b.onclick=watch;paint();setInterval(paint,5000)}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot()})();
