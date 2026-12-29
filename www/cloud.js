/* Pickleball Smashers — cloud accounts, player IDs, friends and clubs.
   With a Firebase config in FBCONF this talks to Firebase (Auth + Firestore).
   Without one it runs in DEMO mode: same screens, saved on this device only. */
window.SIGNIN = ['google','apple','facebook','email']; // a provider not yet turned on in Firebase shows a friendly "coming soon" message
window.FBCONF = window.FBCONF || {
  apiKey: "AIzaSyC1b3tBY_yf0dp0_LeZZ_Vlavgb4GYCtuI",
  authDomain: "the-smashers-41983.firebaseapp.com",
  projectId: "the-smashers-41983",
  storageBucket: "the-smashers-41983.firebasestorage.app",
  messagingSenderId: "376447610983",
  appId: "1:376447610983:web:247ab35669996e916f24c2",
  measurementId: "G-3366QN2SRH"
};
(function(){
const LS=k=>{try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}},SS=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const A='ABCDEFGHJKLMNPQRSTUVWXYZ23456789',rid=n=>Array.from({length:n},()=>A[Math.floor(Math.random()*A.length)]).join('');
const weekKey=()=>{const d=new Date(),j=new Date(d.getFullYear(),0,1);return d.getFullYear()+'-w'+Math.floor(((d-j)/864e5+j.getDay())/7)};
const STAR={win:3,loss:1};
const NM=()=>(window.psName&&window.psName())||'Player';
const PLAT=()=>/Android/i.test(navigator.userAgent)?'Android':/iPhone|iPad/i.test(navigator.userAgent)?'iPhone':'Web';

/* ---------------- DEMO backend (device only) ---------------- */
function demo(){
  const DB=LS('psCloudDemo')||{me:null,clubs:{},chat:{},players:{}};
  const save=()=>SS('psCloudDemo',DB);
  const NAMES=['Desert Kings','Dink Dynasty','Kitchen Crew','Smash Squad','Royal Rallies','Austin Aces','Crescent Club','Lob Legends'];
  if(!Object.keys(DB.clubs).length){NAMES.forEach((n,i)=>{const id='C'+rid(5);DB.clubs[id]={id,name:n,tag:n.split(' ').map(w=>w[0]).join('').toUpperCase(),badge:['👑','🦁','🔥','⚡','🌙','⭐','🏆','🎯'][i],desc:'Friendly club, play every day!',open:true,leader:'cpu',members:{},count:5+Math.floor(Math.random()*25),week:{key:weekKey(),stars:Math.floor(Math.random()*120)},trophies:Math.floor(Math.random()*40),cpu:true}});save()}
  ['PS4K7M2Q','PSR9X3TA','PSB2H8LN'].forEach((p,i)=>{if(!DB.players[p])DB.players[p]={pid:p,name:['Aisha','Rafi','Sara'][i],uid:'cpu'+i}});save();
  const C={mode:'demo',user:null,
    async signIn(prov){const me=DB.me||{uid:'local-'+rid(10),pid:'PS'+rid(6),provider:prov,friends:[],club:null,dupr:null};me.provider=prov;DB.me=me;DB.players[me.pid]={pid:me.pid,name:NM(),uid:me.uid};save();C.user=me;return me},
    async signInEmail(em,pw,isNew){if(!/^\S+@\S+\.\S+$/.test(em))throw new Error('auth/invalid-email');if(String(pw).length<6)throw new Error('auth/weak-password');return C.signIn('email')},
    async resetPass(em){return true},
    async signOut(){C.user=null},
    async restore(){if(DB.me&&DB.me.provider){C.user=DB.me}return C.user},
    async saveWal(w){if(!C.user)return;DB.me.wal=JSON.stringify(w);DB.me.updated=Date.now();DB.players[C.user.pid].name=w.name||'Player';save()},
    async loadWal(){return C.user&&DB.me.wal?{wal:JSON.parse(DB.me.wal),updated:DB.me.updated||0}:null},
    async findPlayer(q){q=q.trim().toUpperCase().replace(/[^A-Z0-9]/g,'');return Object.values(DB.players).filter(p=>p.pid===q||p.name.toUpperCase().includes(q)).slice(0,10)},
    async addFriend(pid){if(!C.user)throw new Error('Sign in first');if(!DB.me.friends.includes(pid))DB.me.friends.push(pid);save()},
    async friends(){return (DB.me&&DB.me.friends||[]).map(p=>DB.players[p]).filter(Boolean)},
    async setDupr(d){DB.me.dupr=d;save()},
    async searchClubs(q){q=(q||'').toLowerCase().replace(/^#/,'');return Object.values(DB.clubs).filter(c=>!q||c.name.toLowerCase().includes(q)||c.tag.toLowerCase()===q||String(c.code||c.id).toLowerCase()===q).sort((a,b)=>b.week.stars-a.week.stars).slice(0,20)},
    async clubById(id){id=String(id).replace(/^#/,'').toUpperCase();return Object.values(DB.clubs).find(c=>c.id===id||c.code===id)||null},
    async ensureCode(c){return c.code||c.id},
    async clubSettings(cid,o){Object.assign(DB.clubs[cid],o);save()},
    async reqStatus(cid){const c=DB.clubs[cid];return c&&c.reqs&&c.reqs[C.user.uid]?c.reqs[C.user.uid].status:null},
    async reqs(cid){const c=DB.clubs[cid];return Object.entries((c&&c.reqs)||{}).filter(([u,r])=>r.status==='pending').map(([uid,r])=>({uid,...r}))},
    async answerReq(cid,uid,ok){const c=DB.clubs[cid];if(ok)c.reqs[uid].status='ok';else delete c.reqs[uid];save()},
    async polls(cid){const c=DB.clubs[cid];return ((c&&c.polls)||[]).slice().reverse().map(p=>({...p,votes:Object.entries(p.v||{}).map(([uid,o])=>({uid,o}))}))},
    async newPoll(cid,q,opts){const c=DB.clubs[cid];(c.polls=c.polls||[]).push({id:'P'+rid(6),q,opts,by:C.user.uid,name:NM(),t:Date.now(),v:{}});save()},
    async delPoll(cid,id){const c=DB.clubs[cid];c.polls=(c.polls||[]).filter(p=>p.id!==id);save()},
    async vote(cid,id,o){const p=(DB.clubs[cid].polls||[]).find(x=>x.id===id);if(p){p.v[C.user.uid]=o;save()}},
    async react(path,e){const [kind,a,b,c2]=path;let m=null;if(kind==='clubs')m=(DB.chat[a]||[])[+c2];else if(kind==='gchat')m=(DB.g||[])[+a];else if(kind==='dm')m=((DB.dm||{})[a]||[])[+c2];if(!m)return;m.r=m.r||{};if(e)m.r[C.user.uid]=e;else delete m.r[C.user.uid];save()},
    async myClub(){const c=C.user&&DB.me.club?DB.clubs[DB.me.club]:null;if(!c)return null;const m=c.members[C.user.uid];return {...c,myRole:m?m.role:'Member'}},
    async createClub(o){if(!C.user)throw new Error('Sign in first');if(DB.me.club)throw new Error('Leave your club first');if(Object.values(DB.clubs).some(c=>c.name.toLowerCase().trim()===o.name.toLowerCase().trim()))throw new Error('That club name is taken. Please pick another.');const id=rid(7).toUpperCase();
      DB.clubs[id]={id,code:id,name:o.name,tag:o.tag,badge:o.badge,desc:o.desc||'',type:o.type||'open',minLv:+o.minLv||1,leader:C.user.uid,members:{[C.user.uid]:{name:NM(),pid:C.user.pid,role:'Leader',stars:0}},count:1,week:{key:weekKey(),stars:0},trophies:0};DB.me.club=id;save();return DB.clubs[id]},
    async joinClub(id){if(!C.user)throw new Error('Sign in first');if(DB.me.club)throw new Error('Leave your club first');const c=DB.clubs[id]||Object.values(DB.clubs).find(x=>x.code===id);if(!c)throw new Error('Club not found');id=c.id;
      if(c.type==='closed')throw new Error('This club is closed. It is not taking new members.');
      if(c.type==='invite'&&!(c.reqs&&c.reqs[C.user.uid]&&c.reqs[C.user.uid].status==='ok')){c.reqs=c.reqs||{};c.reqs[C.user.uid]={name:NM(),pid:C.user.pid,status:'pending',t:Date.now()};save();return 'requested'}const cap=25+5*[0,500,1500,3500,7000].filter(v=>(c.xp||0)>=v).length;if(c.count>=cap)throw new Error('This club is full ('+cap+' members)');
      c.members[C.user.uid]={name:NM(),pid:C.user.pid,role:'Member',stars:0};c.count++;DB.me.club=id;save();return c},
    async leaveClub(){const c=DB.clubs[DB.me.club];if(c){delete c.members[C.user.uid];c.count=Math.max(0,c.count-1);if(c.leader===C.user.uid&&!c.cpu){const nx=Object.keys(c.members)[0];if(nx){c.leader=nx;c.members[nx].role='Leader'}else delete DB.clubs[c.id]}}DB.me.club=null;save()},
    async members(id){const c=DB.clubs[id];if(!c)return[];const L=Object.entries(c.members).map(([uid,m])=>({uid,...m}));if(c.cpu){['Hamza','Lina','Yasir','Maya','Omar K'].forEach((n,i)=>L.push({name:n,role:i?'Member':'Leader',stars:Math.floor(Math.random()*30)}))}return L.sort((a,b)=>b.stars-a.stars)},
    async sendChat(id,text){(DB.chat[id]=DB.chat[id]||[]).push({uid:C.user.uid,pid:C.user.pid,name:NM(),text,t:Date.now()});DB.chat[id]=DB.chat[id].slice(-60);save()},
    listenChat(id,cb){const f=()=>cb((DB.chat[id]||[]).map((m,i)=>({...m,id:String(i),path:['clubs',id,'chat',String(i)]})).slice(-40));f();const t=setInterval(f,1500);return()=>clearInterval(t)},
    async report(id,msg,why){(DB.reports=DB.reports||[]).push({id,msg,why,t:Date.now()});save()},
    async addStars(won){if(!C.user||!DB.me.club)return;const c=DB.clubs[DB.me.club];if(!c)return;if(c.week.key!==weekKey())c.week={key:weekKey(),stars:0};const s=won?STAR.win:STAR.loss;c.week.stars+=s;const m=c.members[C.user.uid];if(m)m.stars+=s;
      Object.values(DB.clubs).forEach(o=>{if(o.cpu&&Math.random()<.5)o.week.stars+=Math.floor(Math.random()*4)});save()},
    async stat(){},
    async ticket(subj,cat,msg){DB.tickets=(DB.tickets||[]).concat([{subj,cat,msg,t:Date.now()}]);save()},
    async heartbeat(o={}){if(C.user){const p=DB.players[C.user.pid];p.lastSeen=Date.now();p.plat=PLAT();if(o.x&&o.x.tr!=null)p.tr=o.x.tr;save()}},
    async nameFree(kind,n){const lc=String(n).toLowerCase().replace(/\s+/g,' ').trim();DB.names=DB.names||{};if(kind==='clan')return !Object.values(DB.clubs||{}).some(c=>String(c.name||'').toLowerCase().trim()===lc);return !DB.names[lc]||DB.names[lc]===C.user.uid},
    async claimName(n,old){const lc=String(n).toLowerCase().replace(/\s+/g,' ').trim();DB.names=DB.names||{};if(DB.names[lc]&&DB.names[lc]!==C.user.uid)throw new Error('name-taken');DB.names[lc]=C.user.uid;if(old){const o=String(old).toLowerCase().trim();if(o!==lc&&DB.names[o]===C.user.uid)delete DB.names[o]}save();return true},
    async charReq(o){DB.charreq=DB.charreq||{};const id='r'+Date.now();DB.charreq[id]={...o,uid:C.user.uid,status:'new',t:Date.now()};save();return id},
    async myCharReqs(){return Object.entries(DB.charreq||{}).filter(([k,v])=>v.uid===C.user.uid).map(([id,v])=>({id,...v,selfie:undefined}))},
    async customChar(uid){return (DB.customchars||{})[uid]||null},
    async topTr(){return Object.entries(DB.players).map(([pid,p])=>({pid,...p})).sort((a,b)=>(b.tr||0)-(a.tr||0)).slice(0,50)},
    async gifts(){const g=(DB.me&&DB.me.gifts)||[];if(DB.me)DB.me.gifts=[];save();return g},
    async config(){return DB.config||{}},
    async checkAdmin(){return !!LS('psAdminDemo')},
    async card(pid){const p=DB.players[pid];return p?{pid,lv:3,wins:5,l:2,...p}:null},
    async friendReq(pid){if(!C.user)throw new Error('Sign in first');if(!DB.players[pid])throw new Error('Player not found');if(pid===C.user.pid)throw new Error("That's you!");DB.fr=DB.fr||{};if(DB.fr[pid])return DB.fr[pid].status;DB.fr[pid]={status:'pending',mine:true};save();setTimeout(()=>{DB.fr[pid].status='ok';save()},4000);return 'sent'},
    async myFriends(){DB.fr=DB.fr||{};if(!DB.fr.PSR9X3TA){DB.fr.PSR9X3TA={status:'pending',mine:false};save()}return Object.entries(DB.fr).map(([pid,f])=>({id:pid,uid:'u'+pid,pid,name:(DB.players[pid]||{}).name||pid,status:f.status,mine:f.mine,t:f.t||Date.now()-3600000,lastSeen:Date.now()-(pid.charCodeAt(3)%2?60000:9e6)}))},
    async acceptFriend(id){DB.fr[id].status='ok';save()},async removeFriend(id){delete DB.fr[id];save()},
    async dmSend(uid,text){(DB.dm=DB.dm||{})[uid]=(DB.dm[uid]||[]).concat([{uid:C.user.uid,name:NM(),text,t:Date.now()}]).slice(-50);save()},
    dmListen(uid,cb){const f=()=>cb((((DB.dm||{})[uid])||[]).map((m,i)=>({...m,id:String(i),path:['dm',uid,'msgs',String(i)]})));f();const t=setInterval(f,1500);return()=>clearInterval(t)},
    async gSend(text){DB.g=(DB.g||[]).concat([{uid:C.user.uid,pid:C.user.pid,name:NM(),text,t:Date.now()}]).slice(-60);save()},
    gListen(cb){if(!DB.g){DB.g=[{uid:'cpu1',pid:'PSR9X3TA',name:'Rafi',text:'Salaam everyone! Anyone up for a match?',t:Date.now()-60000}];save()}const f=()=>cb(DB.g.map((m,i)=>({...m,id:String(i),path:['gchat',String(i)]})));f();const t=setInterval(f,1500);return()=>clearInterval(t)},
    async setRole(cid,uid,role){const m=DB.clubs[cid]&&DB.clubs[cid].members[uid];if(m){m.role=role;save()}},
    async kick(cid,uid){const c=DB.clubs[cid];if(c){delete c.members[uid];c.count--;save()}},
    async transferLead(cid,uid){const c=DB.clubs[cid];if(c&&c.members[uid]){c.members[uid].role='Leader';c.members[C.user.uid].role='Co-Leader';c.leader=uid;save()}},
    async donate(uid,c){},
    async clubStyle(cid,o){Object.assign(DB.clubs[cid],o);save()},
    async deleteAccount(){if(DB.me){delete DB.players[DB.me.pid]}DB.me=null;save();C.user=null},
    A:{stats:async()=>({players:Object.keys(DB.players).length,online:Object.values(DB.players).filter(p=>p.lastSeen>Date.now()-150000).length,today:Object.values(DB.players).filter(p=>p.lastSeen>new Date().setHours(0,0,0,0)).length,clubs:Object.keys(DB.clubs).length,reports:(DB.reports||[]).length}),
      players:async m=>Object.values(DB.players).filter(p=>m!=='online'||p.lastSeen>Date.now()-150000).sort((a,b)=>(b.lastSeen||0)-(a.lastSeen||0)),
      player:async pid=>{const p=DB.players[pid];if(!p)return null;const mine=DB.me&&DB.me.pid===pid;return {...p,club:mine?DB.me.club:null,dupr:mine?DB.me.dupr:null,friends:mine?DB.me.friends.length:0,wal:mine&&DB.me.wal?JSON.parse(DB.me.wal):null}},
      gift:async(pid,g)=>{if(!DB.players[pid])throw new Error('Player not found');if(DB.me&&DB.me.pid===pid){(DB.me.gifts=DB.me.gifts||[]).push(g);save()}},
      ban:async(pid,on)=>{if(DB.players[pid]){DB.players[pid].banned=!!on;save()}},
      clubs:async()=>Object.values(DB.clubs).sort((a,b)=>b.count-a.count),members:id=>C.members(id),
      chat:async id=>(DB.chat[id]||[]).map((m,i)=>({id:String(i),...m})).reverse(),delMsg:async(cid,mid)=>{(DB.chat[cid]||[]).splice(+mid,1);save()},
      delClub:async id=>{delete DB.clubs[id];if(DB.me&&DB.me.club===id)DB.me.club=null;save()},
      reports:async()=>(DB.reports||[]).map((r,i)=>({id:String(i),...r})).reverse(),delReport:async id=>{(DB.reports||[]).splice(+id,1);save()},
      setConfig:async o=>{DB.config={...(DB.config||{}),...o};save()}},
    async topClubs(){Object.values(DB.clubs).forEach(c=>{if(c.week.key!==weekKey())c.week={key:weekKey(),stars:0}});save();return Object.values(DB.clubs).sort((a,b)=>b.week.stars-a.week.stars).slice(0,20)},
    /* demo realtime db: shared between tabs of this browser (for testing online matches) */
    rtdb(){if(C._rt)return Promise.resolve(C._rt);const T={},subs=[],bc=('BroadcastChannel' in window)?new BroadcastChannel('psRT'):null,dis=[];
      const segs=p=>String(p).split('/').filter(Boolean),getP=p=>{let o=T;for(const k of segs(p)){if(o==null||typeof o!=='object')return null;o=o[k]}return o===undefined?null:o};
      const setP=(p,v)=>{const s=segs(p);let o=T;for(let i=0;i<s.length-1;i++){if(typeof o[s[i]]!=='object'||o[s[i]]===null)o[s[i]]={};o=o[s[i]]}const k=s[s.length-1];if(v===null||v===undefined)delete o[k];else o[k]=JSON.parse(JSON.stringify(v))};
      const fire=p=>subs.forEach(x=>{if(String(p).startsWith(x.p)||x.p.startsWith(p))x.cb(getP(x.p))});
      const apply=(op,p,v)=>{if(op==='set')setP(p,v);else if(op==='update')Object.entries(v).forEach(([k,val])=>setP(p+'/'+k,val));else if(op==='remove')setP(p,null);fire(p)};
      const send=(op,p,v)=>{apply(op,p,v);bc&&bc.postMessage({op,p,v})};
      if(bc){bc.onmessage=e=>{const m=e.data;if(m.op==='sync?')bc.postMessage({op:'sync!',v:T});else if(m.op==='sync!'){Object.assign(T,m.v);subs.forEach(x=>x.cb(getP(x.p)))}else apply(m.op,m.p,m.v)};bc.postMessage({op:'sync?'})}
      addEventListener('pagehide',()=>dis.forEach(([p,v])=>send(v===null?'remove':'set',p,v)));
      C._rt={set:async(p,v)=>send('set',p,v),update:async(p,v)=>send('update',p,v),remove:async p=>send('remove',p),push:async(p,v)=>{const k='k'+Date.now().toString(36)+rid(4);send('set',p+'/'+k,v);return k},
        on:(p,cb)=>{const x={p:String(p),cb};subs.push(x);setTimeout(()=>cb(getP(p)),0);return()=>{const i=subs.indexOf(x);if(i>=0)subs.splice(i,1)}},get:async p=>getP(p),onDis:(p,v)=>{dis.push([p,v])},now:()=>Date.now()};
      return Promise.resolve(C._rt)}
  };return C}

/* ---------------- FIREBASE backend ---------------- */
async function firebase(conf){
  const V='https://www.gstatic.com/firebasejs/10.12.2/';
  const [{initializeApp},au,fs]=await Promise.all([import(V+'firebase-app.js'),import(V+'firebase-auth.js'),import(V+'firebase-firestore.js')]);
  /* on iPhone, getAuth() hangs inside the app (its popup helper never loads), so start auth without it */
  const NATIVE_=!!(window.Capacitor&&window.Capacitor.isNativePlatform&&window.Capacitor.isNativePlatform());
  const app=initializeApp(conf),auth=NATIVE_?au.initializeAuth(app,{persistence:[au.indexedDBLocalPersistence,au.browserLocalPersistence]}):au.getAuth(app),db=fs.getFirestore(app),{doc,getDoc,setDoc,updateDoc,deleteDoc,collection,query,where,orderBy,limit,getDocs,addDoc,onSnapshot,increment,runTransaction,serverTimestamp,arrayUnion,getCountFromServer}=fs;
  const C={mode:'firebase',user:null};
  async function ensureProfile(u){const ref=doc(db,'users',u.uid);let s=await getDoc(ref);
    if(!s.exists()){let pid;for(let i=0;i<5;i++){pid='PS'+rid(6);const p=await getDoc(doc(db,'pids',pid));if(!p.exists())break}
      await setDoc(doc(db,'pids',pid),{uid:u.uid,name:NM(),nameLc:NM().toLowerCase(),first:Date.now()});
      await setDoc(ref,{pid,friends:[],club:null,dupr:null,created:serverTimestamp()});s=await getDoc(ref);C.stat('newP')}
    let d=s.data()||{};
    if(!d.pid){/* repair: profile exists without a Player ID */let pid=null;try{const q=await getDocs(query(collection(db,'pids'),where('uid','==',u.uid),limit(1)));if(!q.empty)pid=q.docs[0].id}catch(e){}
      if(!pid){for(let i=0;i<5;i++){pid='PS'+rid(6);const p=await getDoc(doc(db,'pids',pid));if(!p.exists())break}await setDoc(doc(db,'pids',pid),{uid:u.uid,name:NM(),nameLc:NM().toLowerCase(),first:Date.now()})}
      await setDoc(ref,{pid,friends:d.friends||[],club:d.club||null,dupr:d.dupr||null},{merge:true});d={...d,pid}}
    C.user={uid:u.uid,email:u.email,...d};return C.user}
  /* inside the phone app, popups don't work: use the native sign-in sheet, then hand the token to Firebase */
  const nativeOrPopup=async prov=>{const Cap=window.Capacitor,FA=Cap&&Cap.isNativePlatform&&Cap.isNativePlatform()&&Cap.Plugins&&Cap.Plugins.FirebaseAuthentication;
    if(!FA)return au.signInWithPopup(auth,PROV[prov]());
    let cred;if(prov==='google'){const r=await FA.signInWithGoogle({skipNativeAuth:true});cred=au.GoogleAuthProvider.credential(r.credential&&r.credential.idToken,r.credential&&r.credential.accessToken)}
    else if(prov==='apple'){const r=await FA.signInWithApple({skipNativeAuth:true});cred=new au.OAuthProvider('apple.com').credential({idToken:r.credential&&r.credential.idToken,rawNonce:r.credential&&r.credential.nonce})}
    else if(prov==='facebook'){const r=await FA.signInWithFacebook({skipNativeAuth:true});cred=au.FacebookAuthProvider.credential(r.credential&&r.credential.accessToken)}
    else return au.signInWithPopup(auth,PROV[prov]());
    return au.signInWithCredential(auth,cred)};
  const PROV={google:()=>new au.GoogleAuthProvider(),apple:()=>new au.OAuthProvider('apple.com'),facebook:()=>new au.FacebookAuthProvider()};
  C.signIn=async prov=>{const cf=await C.config();if(cf.offSignin)throw new Error('Sign-in is paused for a few minutes. Please try again soon.');const r=await nativeOrPopup(prov);if(cf.offSignup){const ex=await getDoc(doc(db,'users',r.user.uid));if(!ex.exists()&&r.user.email!=='ahammedmohammedtusar@gmail.com'){await au.signOut(auth);throw new Error('New accounts are paused for a little while. Please try again later.')}}return ensureProfile(r.user)};
  C.signInEmail=async(em,pw,isNew)=>{const cf=await C.config();if(cf.offSignin)throw new Error('Sign-in is paused for a few minutes. Please try again soon.');if(isNew&&cf.offSignup)throw new Error('New accounts are paused for a little while. Please try again later.');
    const r=isNew?await au.createUserWithEmailAndPassword(auth,em,pw):await au.signInWithEmailAndPassword(auth,em,pw);return ensureProfile(r.user)};
  C.resetPass=async em=>au.sendPasswordResetEmail(auth,em);
  C.signOut=async()=>{await au.signOut(auth);C.user=null};
  C.restore=()=>new Promise(res=>{const un=au.onAuthStateChanged(auth,async u=>{un();res(u?await ensureProfile(u):null)})});
  C.saveWal=async w=>{if(!C.user)return;if(C.user.banned)return;await setDoc(doc(db,'users',C.user.uid),{wal:JSON.stringify(w),updated:Date.now()},{merge:true});
    await setDoc(doc(db,'pids',C.user.pid),{uid:C.user.uid,name:w.name||'Player',nameLc:(w.name||'player').toLowerCase()},{merge:true})};
  C.loadWal=async()=>{if(!C.user)return null;const s=await getDoc(doc(db,'users',C.user.uid));const d=s.data()||{};return d.wal?{wal:JSON.parse(d.wal),updated:d.updated||0}:null};
  C.findPlayer=async q=>{q=q.trim();const id=q.toUpperCase().replace(/[^A-Z0-9]/g,'');const out=[];const p=await getDoc(doc(db,'pids',id));if(p.exists())out.push({pid:id,...p.data()});
    const lc=q.toLowerCase();const r=await getDocs(query(collection(db,'pids'),where('nameLc','>=',lc),where('nameLc','<=',lc+''),limit(10)));r.forEach(d=>{if(d.id!==id)out.push({pid:d.id,...d.data()})});return out};
  C.addFriend=async pid=>{await updateDoc(doc(db,'users',C.user.uid),{friends:arrayUnion(pid)});C.user.friends=[...new Set([...(C.user.friends||[]),pid])]};
  C.friends=async()=>{const L=[];for(const p of (C.user&&C.user.friends)||[]){const s=await getDoc(doc(db,'pids',p));if(s.exists())L.push({pid:p,...s.data()})}return L};
  C.setDupr=async d=>{await updateDoc(doc(db,'users',C.user.uid),{dupr:d});C.user.dupr=d};
  const wk=c=>{if(!c.week||c.week.key!==weekKey())c.week={key:weekKey(),stars:0};return c};
  C.searchClubs=async q=>{let r;if(q){const lc=q.toLowerCase();r=await getDocs(query(collection(db,'clubs'),where('nameLc','>=',lc),where('nameLc','<=',lc+''),limit(20)))}else r=await getDocs(query(collection(db,'clubs'),orderBy('week.stars','desc'),limit(20)));return r.docs.map(d=>wk({id:d.id,...d.data()}))};
  C.myClub=async()=>{if(!C.user||!C.user.club)return null;const s=await getDoc(doc(db,'clubs',C.user.club));const m=await getDoc(doc(db,'clubs',C.user.club,'members',C.user.uid)).catch(()=>null);if(!s.exists()||(m&&!m.exists())){await updateDoc(doc(db,'users',C.user.uid),{club:null}).catch(()=>{});C.user.club=null;return null}return wk({id:s.id,...s.data(),myRole:m?m.data().role:'Member'})};
  const meM=role=>({name:NM(),pid:C.user.pid||'',role,stars:0});
  C.createClub=async o=>{if(C.user.club)throw new Error('Leave your club first');const ref=await addDoc(collection(db,'clubs'),{name:o.name,nameLc:o.name.toLowerCase(),tag:o.tag,badge:o.badge,desc:o.desc||'',open:o.open!==false,leader:C.user.uid,count:1,week:{key:weekKey(),stars:0},trophies:0,created:serverTimestamp()});
    try{await setDoc(doc(db,'clubs',ref.id,'members',C.user.uid),meM('Leader'));await updateDoc(doc(db,'users',C.user.uid),{club:ref.id})}catch(e){try{await deleteDoc(ref)}catch(_){}throw new Error('Could not create the club. Please try again.')}
    C.user.club=ref.id;return {id:ref.id,...o}};
  C.joinClub=async id=>{if(C.user.club)throw new Error('Leave your club first');await runTransaction(db,async t=>{const r=doc(db,'clubs',id),s=await t.get(r);if(!s.exists())throw new Error('Club not found');const xp=s.data().xp||0,cap=25+5*[0,500,1500,3500,7000].filter(v=>xp>=v).length;if((s.data().count||0)>=cap)throw new Error('This club is full ('+cap+' members)');
      t.update(r,{count:increment(1)});t.set(doc(db,'clubs',id,'members',C.user.uid),meM('Member'));t.update(doc(db,'users',C.user.uid),{club:id})});C.user.club=id};
  C.leaveClub=async()=>{const id=C.user.club;if(!id)return;await runTransaction(db,async t=>{t.update(doc(db,'clubs',id),{count:increment(-1)});t.delete(doc(db,'clubs',id,'members',C.user.uid));t.update(doc(db,'users',C.user.uid),{club:null})});C.user.club=null};
  C.members=async id=>{const r=await getDocs(query(collection(db,'clubs',id,'members'),orderBy('stars','desc'),limit(60)));return r.docs.map(d=>({uid:d.id,...d.data()}))};
  C.sendChat=async(id,text)=>{if(C.user.muted)throw new Error('You are muted');return addDoc(collection(db,'clubs',id,'chat'),{uid:C.user.uid,pid:C.user.pid,name:NM(),text,t:Date.now()})};
  C.listenChat=(id,cb)=>onSnapshot(query(collection(db,'clubs',id,'chat'),orderBy('t','desc'),limit(40)),s=>cb(s.docs.map(d=>({id:d.id,path:['clubs',id,'chat',d.id],...d.data()})).reverse()));
  C.report=async(id,msg,why)=>addDoc(collection(db,'reports'),{club:id,msg,why,by:C.user.uid,t:Date.now()});
  C.addStars=async won=>{if(!C.user||!C.user.club)return;const s=won?STAR.win:STAR.loss,id=C.user.club;await runTransaction(db,async t=>{const r=doc(db,'clubs',id),c=await t.get(r);if(!c.exists())return;const w=c.data().week||{};
      t.update(r,w.key===weekKey()?{'week.stars':increment(s),xp:increment(s)}:{week:{key:weekKey(),stars:s},xp:increment(s)});t.update(doc(db,'clubs',id,'members',C.user.uid),{stars:increment(s)})})};
  C.topClubs=async()=>{const r=await getDocs(query(collection(db,'clubs'),orderBy('week.stars','desc'),limit(60)));return r.docs.map(d=>({id:d.id,...d.data()})).filter(c=>c.week&&c.week.key===weekKey()).slice(0,20)};
  /* presence, gifts, ban, global config */
  const today=()=>new Date().toISOString().slice(0,10);
  C.stat=async(k,n=1)=>{try{await setDoc(doc(db,'stats',today()),{[k]:increment(n)},{merge:true})}catch(e){}};
  C.heartbeat=async(o={})=>{if(!C.user)return;try{const d=today(),first=C.user.lastDay!==d;C.user.lastDay=d;
    await setDoc(doc(db,'pids',C.user.pid),{uid:C.user.uid,name:NM(),nameLc:NM().toLowerCase(),lastSeen:Date.now(),plat:PLAT(),st:o.st||'menu',lv:o.lv||1,wins:o.wins||0,lastDay:d,ver:o.ver||'',cc:o.cc||'',...(o.x||{})},{merge:true});
    if(first){const ps=await getDoc(doc(db,'pids',C.user.pid));if(!ps.exists()||ps.data().dauDay!==d){await setDoc(doc(db,'pids',C.user.pid),{dauDay:d},{merge:true});C.stat('dau');C.stat(PLAT().toLowerCase())}}}catch(e){}};
  C.ticket=async(subj,cat,msg)=>{if(!C.user)throw new Error('Sign in first so we can reply to you.');await addDoc(collection(db,'tickets'),{uid:C.user.uid,pid:C.user.pid,name:NM(),subj,cat,msg,t:Date.now(),status:'Open',plat:PLAT()})};
  C.pay=async(fn,body)=>{if(!auth.currentUser)throw new Error('Sign in first so your purchase goes to your account.');const t=await auth.currentUser.getIdToken();const FNB=(window.Capacitor&&window.Capacitor.isNativePlatform&&window.Capacitor.isNativePlatform())?'https://pickleballsmashers.club':'';const r=await fetch(FNB+'/.netlify/functions/'+fn,{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+t},body:JSON.stringify(body||{})});const j=await r.json().catch(()=>({}));if(!r.ok)throw new Error(j.error||'Payment is not available right now. Please try again later.');return j};
  const pairId=(a,b)=>[a,b].sort().join('_');
  C.uidOf=async pid=>{const s=await getDoc(doc(db,'pids',pid));return s.exists()?s.data().uid:null};
  C.nameFree=async(kind,n)=>{const s=await getDoc(doc(db,kind==='clan'?'clanNames':'names',nlc(n)));return !s.exists()||s.data().uid===C.user.uid};
  C.claimName=async(n,old)=>{const lc=nlc(n),olc=old?nlc(old):'';await runTransaction(db,async t=>{const r=doc(db,'names',lc),d=await t.get(r);let od=null;const or=olc&&olc!==lc?doc(db,'names',olc):null;if(or)od=await t.get(or);
    if(d.exists()&&d.data().uid!==C.user.uid)throw new Error('name-taken');if(!d.exists())t.set(r,{uid:C.user.uid,t:Date.now()});if(or&&od&&od.exists()&&od.data().uid===C.user.uid)t.delete(or)});return true};
  C.charReq=async o=>{const r=await addDoc(collection(db,'charreq'),{...o,uid:C.user.uid,pid:C.user.pid||'',status:'new',t:Date.now()});return r.id};
  C.myCharReqs=async()=>{const r=await getDocs(query(collection(db,'charreq'),where('uid','==',C.user.uid)));return r.docs.map(d=>{const x=d.data();delete x.selfie;return {id:d.id,...x}})};
  C.customChar=async uid=>{const s=await getDoc(doc(db,'customchars',uid));return s.exists()?s.data():null};
  C.card=async pid=>{const s=await getDoc(doc(db,'pids',pid));return s.exists()?{pid,...s.data()}:null};
  C.topTr=async()=>{const r=await getDocs(query(collection(db,'pids'),orderBy('tr','desc'),limit(50)));return r.docs.map(d=>({pid:d.id,...d.data()})).filter(p=>!p.banned)};
  C.friendReq=async pid=>{if(!C.user)throw new Error('Sign in first');pid=String(pid).toUpperCase().replace(/[^A-Z0-9]/g,'');const to=await C.uidOf(pid);if(!to)throw new Error('Player not found');if(to===C.user.uid)throw new Error("That's you!");const u=[C.user.uid,to].sort(),id=u.join('_');
    try{const ex=await getDoc(doc(db,'friends',id));if(ex.exists())return ex.data().status}catch(e){}
    await setDoc(doc(db,'friends',id),{u,by:C.user.uid,status:'pending',p:{[C.user.uid]:C.user.pid,[to]:pid},n:{[C.user.uid]:NM()},t:Date.now()});return 'sent'};
  C.myFriends=async()=>{if(!C.user)return[];const r=await getDocs(query(collection(db,'friends'),where('u','array-contains',C.user.uid)));const L=r.docs.map(d=>{const x=d.data(),o=x.u.find(v=>v!==C.user.uid);return {id:d.id,uid:o,pid:(x.p||{})[o],status:x.status,mine:x.by===C.user.uid,t:x.t||0,fromName:(x.n||{})[o]||''}});
    await Promise.all(L.map(async f=>{try{const s=await getDoc(doc(db,'pids',f.pid));if(s.exists()){const d=s.data();f.name=d.name;f.lastSeen=d.lastSeen;f.lv=d.lv;f.av=d.av}}catch(e){}}));return L};
  C.acceptFriend=id=>updateDoc(doc(db,'friends',id),{status:'ok',since:Date.now()});
  C.removeFriend=id=>deleteDoc(doc(db,'friends',id));
  C.dmSend=(uid,text)=>addDoc(collection(db,'dm',pairId(C.user.uid,uid),'msgs'),{uid:C.user.uid,name:NM(),text,t:Date.now()});
  C.dmListen=(uid,cb)=>onSnapshot(query(collection(db,'dm',pairId(C.user.uid,uid),'msgs'),orderBy('t','desc'),limit(50)),s=>cb(s.docs.map(d=>({id:d.id,path:['dm',pairId(C.user.uid,uid),'msgs',d.id],...d.data()})).reverse()),()=>cb([]));
  /* ---- clans: unique names, #codes, settings, join requests, polls, reactions ---- */
  const CODEC='2389ABCDEFGHJKLMNPQRSTUVWXYZ',ccode=()=>Array.from({length:7},()=>CODEC[Math.floor(Math.random()*CODEC.length)]).join('');
  const nlc=n=>String(n).toLowerCase().replace(/\s+/g,' ').trim();
  C.createClub=async o=>{if(C.user.club)throw new Error('Leave your club first');const lc=nlc(o.name);
    const dup=await getDocs(query(collection(db,'clubs'),where('nameLc','==',lc),limit(1)));if(!dup.empty)throw new Error('That club name is taken. Please pick another.');
    let code=ccode();for(let i=0;i<5;i++){const e=await getDoc(doc(db,'clubs',code));if(!e.exists())break;code=ccode()}
    await runTransaction(db,async t=>{const nr=doc(db,'clanNames',lc);if((await t.get(nr)).exists())throw new Error('That club name is taken. Please pick another.');
      t.set(nr,{cid:code,uid:C.user.uid,t:Date.now()});
      t.set(doc(db,'clubs',code),{name:o.name,nameLc:lc,code,tag:o.tag,badge:o.badge,desc:o.desc||'',type:o.type||'open',minLv:+o.minLv||1,leader:C.user.uid,count:1,week:{key:weekKey(),stars:0},trophies:0,xp:0,created:serverTimestamp()});
      t.set(doc(db,'clubs',code,'members',C.user.uid),meM('Leader'));t.update(doc(db,'users',C.user.uid),{club:code})});
    C.user.club=code;return {id:code,code,...o}};
  C.searchClubs=async q=>{q=(q||'').trim();const out=[],seen={};const add=d=>{if(!seen[d.id]){seen[d.id]=1;out.push(wk({id:d.id,...d.data()}))}};
    const cq=q.replace(/^#/,'').toUpperCase();if(/^[A-Z0-9]{5,9}$/.test(cq)){try{const s=await getDoc(doc(db,'clubs',cq));if(s.exists())add(s)}catch(e){}try{const r=await getDocs(query(collection(db,'clubs'),where('code','==',cq),limit(2)));r.docs.forEach(add)}catch(e){}}
    if(q&&!q.startsWith('#')){const lc=nlc(q);const r=await getDocs(query(collection(db,'clubs'),where('nameLc','>=',lc),where('nameLc','<=',lc+''),limit(20)));r.docs.forEach(add)}
    if(!q){const r=await getDocs(query(collection(db,'clubs'),orderBy('week.stars','desc'),limit(20)));r.docs.forEach(add)}return out};
  C.clubById=async id=>{const s=await getDoc(doc(db,'clubs',id));if(s.exists())return wk({id:s.id,...s.data()});const r=await getDocs(query(collection(db,'clubs'),where('code','==',id),limit(1)));return r.empty?null:wk({id:r.docs[0].id,...r.docs[0].data()})};
  C.ensureCode=async c=>{if(c.code||c.leader!==C.user.uid)return c.code||c.id;const code=ccode();try{await updateDoc(doc(db,'clubs',c.id),{code})}catch(e){return c.id}return code};
  C.clubSettings=(cid,o)=>updateDoc(doc(db,'clubs',cid),o);
  const baseJoin=C.joinClub;
  C.joinClub=async id=>{const c=await C.clubById(id);if(!c)throw new Error('Club not found');const ty=c.type||'open';
    if(ty==='closed')throw new Error('This club is closed. It is not taking new members.');
    if(ty==='invite'){const r=await getDoc(doc(db,'clubs',c.id,'reqs',C.user.uid));if(!r.exists()||r.data().status!=='ok'){await setDoc(doc(db,'clubs',c.id,'reqs',C.user.uid),{name:NM(),pid:C.user.pid||'',status:'pending',t:Date.now()});return 'requested'}}
    await baseJoin(c.id);try{await deleteDoc(doc(db,'clubs',c.id,'reqs',C.user.uid))}catch(e){}return 'joined'};
  C.reqStatus=async cid=>{try{const r=await getDoc(doc(db,'clubs',cid,'reqs',C.user.uid));return r.exists()?r.data().status:null}catch(e){return null}};
  C.reqs=async cid=>{const r=await getDocs(query(collection(db,'clubs',cid,'reqs'),where('status','==','pending'),limit(30)));return r.docs.map(d=>({uid:d.id,...d.data()}))};
  C.answerReq=(cid,uid,ok)=>ok?updateDoc(doc(db,'clubs',cid,'reqs',uid),{status:'ok'}):deleteDoc(doc(db,'clubs',cid,'reqs',uid));
  C.polls=async cid=>{const r=await getDocs(query(collection(db,'clubs',cid,'polls'),orderBy('t','desc'),limit(8)));const L=r.docs.map(d=>({id:d.id,...d.data()}));
    await Promise.all(L.map(async p=>{const v=await getDocs(collection(db,'clubs',cid,'polls',p.id,'votes'));p.votes=v.docs.map(d=>({uid:d.id,o:d.data().o}))}));return L};
  C.newPoll=(cid,q,opts)=>addDoc(collection(db,'clubs',cid,'polls'),{q,opts,by:C.user.uid,name:NM(),t:Date.now()});
  C.delPoll=(cid,id)=>deleteDoc(doc(db,'clubs',cid,'polls',id));
  C.vote=(cid,id,o)=>setDoc(doc(db,'clubs',cid,'polls',id,'votes',C.user.uid),{o,t:Date.now()});
  C.react=(path,e)=>updateDoc(doc(db,...path),{['r.'+C.user.uid]:e||fs.deleteField()});
  /* ---- Realtime Database (online matches) ---- */
  let RTP=null;C.rtdb=()=>RTP||(RTP=import(V+'firebase-database.js').then(d=>{const rdb=d.getDatabase(app,conf.databaseURL||'https://'+conf.projectId+'-default-rtdb.firebaseio.com'),R=p=>d.ref(rdb,p);
    return {set:(p,v)=>d.set(R(p),v),update:(p,v)=>d.update(R(p),v),remove:p=>d.remove(R(p)),push:async(p,v)=>{const r=d.push(R(p));await d.set(r,v);return r.key},
      on:(p,cb)=>d.onValue(R(p),s=>cb(s.val()),()=>cb(null)),get:async p=>(await d.get(R(p))).val(),onDis:(p,v)=>{const o=d.onDisconnect(R(p));return v===null?o.remove():o.set(v)},
      now:()=>Date.now()}}));
  C.gSend=text=>addDoc(collection(db,'gchat'),{uid:C.user.uid,pid:C.user.pid,name:NM(),text,t:Date.now()});
  C.gListen=cb=>onSnapshot(query(collection(db,'gchat'),orderBy('t','desc'),limit(60)),s=>cb(s.docs.map(d=>({id:d.id,path:['gchat',d.id],...d.data()})).reverse()),()=>cb([]));
  C.setRole=(cid,uid,role)=>updateDoc(doc(db,'clubs',cid,'members',uid),{role});
  C.kick=async(cid,uid)=>{await deleteDoc(doc(db,'clubs',cid,'members',uid));try{await updateDoc(doc(db,'clubs',cid),{count:increment(-1)})}catch(e){}};
  C.transferLead=async(cid,uid)=>{await updateDoc(doc(db,'clubs',cid,'members',uid),{role:'Leader'});await updateDoc(doc(db,'clubs',cid,'members',C.user.uid),{role:'Co-Leader'});await updateDoc(doc(db,'clubs',cid),{leader:uid})};
  C.donate=(uid,c)=>addDoc(collection(db,'users',uid,'gifts'),{c,note:'🎁 '+NM()+' donated '+c+' coins',from:C.user.uid,don:1,t:Date.now()});
  C.clubStyle=(cid,o)=>updateDoc(doc(db,'clubs',cid),o);
  C.deleteAccount=async()=>{const u=auth.currentUser;if(!u)return;const uid=u.uid;
    try{await deleteDoc(doc(db,'pids',C.user.pid))}catch(e){}
    try{const r=await getDocs(query(collection(db,'friends'),where('u','array-contains',uid)));for(const d of r.docs)await deleteDoc(d.ref)}catch(e){}
    if(C.user.club){try{await deleteDoc(doc(db,'clubs',C.user.club,'members',uid));await updateDoc(doc(db,'clubs',C.user.club),{count:increment(-1)})}catch(e){}}
    try{const g=await getDocs(collection(db,'users',uid,'gifts'));for(const d of g.docs)await deleteDoc(d.ref)}catch(e){}
    await deleteDoc(doc(db,'users',uid));
    try{await au.deleteUser(u)}catch(e){if(e.code==='auth/requires-recent-login'){await au.reauthenticateWithPopup(u,new au.GoogleAuthProvider());await au.deleteUser(u)}else throw e}C.user=null};
  C.vip=async()=>{if(!C.user)return null;try{const s=await getDoc(doc(db,'users',C.user.uid));const d=s.data()||{};return d.vipUntil?{until:d.vipUntil,cancel:!!d.vipCancel,stripe:!!d.stripeCustomer}:null}catch(e){return null}};
  C.gifts=async()=>{if(!C.user)return[];const r=await getDocs(collection(db,'users',C.user.uid,'gifts'));const L=r.docs.map(d=>({id:d.id,...d.data()}));for(const g of L)await deleteDoc(doc(db,'users',C.user.uid,'gifts',g.id));return L};
  C.config=async()=>{try{const s=await getDoc(doc(db,'config','global'));return s.exists()?s.data():{}}catch(e){return {}}};
  C.checkAdmin=async()=>{if(!C.user)return false;try{await getDoc(doc(db,'admin','me'));return true}catch(e){return false}};
  C.A={
    stats:async()=>{const now=Date.now(),day=new Date();day.setHours(0,0,0,0);const cnt=async q=>(await getCountFromServer(q)).data().count;
      const [players,online,today,clubs,reports]=await Promise.all([cnt(collection(db,'pids')),cnt(query(collection(db,'pids'),where('lastSeen','>',now-150000))),cnt(query(collection(db,'pids'),where('lastSeen','>',day.getTime()))),cnt(collection(db,'clubs')),cnt(collection(db,'reports'))]);return {players,online,today,clubs,reports}},
    players:async(mode)=>{const now=Date.now();const q=mode==='online'?query(collection(db,'pids'),where('lastSeen','>',now-150000),orderBy('lastSeen','desc'),limit(100)):query(collection(db,'pids'),orderBy('lastSeen','desc'),limit(100));return (await getDocs(q)).docs.map(d=>({pid:d.id,...d.data()}))},
    player:async pid=>{const p=await getDoc(doc(db,'pids',pid));if(!p.exists())return null;const pd=p.data(),u=await getDoc(doc(db,'users',pd.uid));const ud=u.data()||{};return {pid,...pd,banned:!!ud.banned,club:ud.club,dupr:ud.dupr,friends:(ud.friends||[]).length,wal:ud.wal?JSON.parse(ud.wal):null}},
    gift:async(pid,g)=>{const p=await getDoc(doc(db,'pids',pid));if(!p.exists())throw new Error('Player not found');await addDoc(collection(db,'users',p.data().uid,'gifts'),{...g,t:Date.now()})},
    ban:async(pid,on)=>{const p=await getDoc(doc(db,'pids',pid));if(!p.exists())throw new Error('Player not found');await setDoc(doc(db,'users',p.data().uid),{banned:!!on},{merge:true});await setDoc(doc(db,'pids',pid),{banned:!!on},{merge:true})},
    clubs:async()=>(await getDocs(query(collection(db,'clubs'),orderBy('count','desc'),limit(100)))).docs.map(d=>({id:d.id,...d.data()})),
    members:id=>C.members(id),
    chat:async id=>(await getDocs(query(collection(db,'clubs',id,'chat'),orderBy('t','desc'),limit(50)))).docs.map(d=>({id:d.id,...d.data()})),
    delMsg:(cid,mid)=>deleteDoc(doc(db,'clubs',cid,'chat',mid)),
    delClub:async id=>{const m=await getDocs(collection(db,'clubs',id,'members'));for(const d of m.docs){await deleteDoc(d.ref);await setDoc(doc(db,'users',d.id),{club:null},{merge:true})}await deleteDoc(doc(db,'clubs',id))},
    reports:async()=>(await getDocs(query(collection(db,'reports'),orderBy('t','desc'),limit(50)))).docs.map(d=>({id:d.id,...d.data()})),
    delReport:id=>deleteDoc(doc(db,'reports',id)),
    setConfig:o=>setDoc(doc(db,'config','global'),o,{merge:true})
  };
  return C}

window.CLOUD=demo();
if(window.FBCONF){firebase(window.FBCONF).then(c=>{window.CLOUD=c;window.onCloudReady&&window.onCloudReady()}).catch(e=>{console.warn('Firebase failed, staying in demo mode',e)})}
})();
