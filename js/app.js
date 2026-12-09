'use strict';
/* ============ Outils ============ */
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const IC={home:'M3 10.5L12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z',search:'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM21 21l-4.35-4.35',shelf:'M5 4h3v16H5zM10 4h3v16h-3zM15.5 5.2l2.9-.8 3.6 15-2.9.8zM3 20.5h18',book:'M4 19.5A2.5 2.5 0 0 1 6.5 17H20M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z',users:'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 3a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75',mail:'M4 5h16a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zM3.5 6.5l8.5 6 8.5-6',heart:'M12 21s-7-4.6-9.3-9C.9 8.4 3.4 4.5 7.4 4.5c2.1 0 3.7 1.1 4.6 2.5.9-1.4 2.5-2.5 4.6-2.5 4 0 6.5 3.9 4.7 7.5-2.3 4.4-9.3 9-9.3 9z',pen:'M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z',comment:'M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z',send:'M4 12v7a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-7M16 6l-4-4-4 4M12 2v13',bookmark:'M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z',more:'M5 12h.01M12 12h.01M19 12h.01',grid:'M3 3h7v9H3zM14 3h7v5h-7zM14 12h7v9h-7zM3 16h7v5H3z',back:'M15 18l-6-6 6-6',next:'M9 18l6-6-6-6',close:'M18 6L6 18M6 6l12 12',image:'M3 6a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v12a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3zM8.5 10.5a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM21 15l-5-5L5 21',text:'M4 7V4h16v3M9 20h6M12 4v16',quote:'M6 7h4v4c0 3-2 5-4 6M14 7h4v4c0 3-2 5-4 6',gear:'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z',open:'M2 4h6a4 4 0 0 1 4 4v13a3 3 0 0 0-3-3H2zM22 4h-6a4 4 0 0 0-4 4v13a3 3 0 0 1 3-3h7z'};
const ic=(n,f)=>`<svg viewBox="0 0 24 24" class="i${f?' f':''}" aria-hidden="true"><path d="${IC[n]}"${n==='more'?' stroke-width="3"':''}/></svg>`;
const brand=big=>`<span class="brand${big?' big':''}"><span class="bt">libris</span><svg class="rb" viewBox="0 0 10 22" aria-hidden="true"><path d="M0 0h10v22l-5-4-5 4z" fill="currentColor"/></svg></span>`;
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);
const ini=n=>String(n||'?').trim().split(/\s+/).map(x=>x[0]).join('').slice(0,2).toUpperCase()||'?';
const pl=(n,w,p)=>`${n} ${n>1?(p||w+'s'):w}`;
const byD=(a,b)=>b.d-a.d;
const hsh=s=>[...String(s)].reduce((a,c)=>(a*31+c.charCodeAt(0))>>>0,7);
const short=t=>{const s=(Date.now()-t)/1000;if(s<60)return'à l’instant';if(s<3600)return Math.floor(s/60)+' min';if(s<86400)return Math.floor(s/3600)+' h';if(s<604800)return Math.floor(s/86400)+' j';if(s<2419200)return Math.floor(s/604800)+' sem';const d=new Date(t);return d.toLocaleDateString('fr-FR',d.getFullYear()===new Date().getFullYear()?{day:'numeric',month:'short'}:{day:'numeric',month:'short',year:'numeric'})};
const long=t=>new Date(t).toLocaleDateString('fr-FR',{day:'numeric',month:'long',year:'numeric'});
const toast=m=>{const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>t.classList.remove('on'),2600)};
const mob=()=>innerWidth<768;
const lnk=(h,l)=>`<a class="shi" href="${h}">${l}</a>`;

/* ============ Couvertures générées ============ */
const PAL=[['#F4EFE6','#1C1B18','#B9382C'],['#2A343D','#FAF8F5','#E3C391'],['#E7DFD1','#223648','#B9382C'],['#EFEAE0','#1C1B18','#3B4954'],['#1E242B','#FAF8F5','#E3C391'],['#264236','#F4EFE6','#E3C391'],['#B9382C','#FAF8F5','#F4D9A8'],['#3B2C54','#F4EFE6','#E3C391']];
const MOT={lines:'<line x1="26" y1="160" x2="174" y2="160" stroke="currentColor" opacity=".5"/><line x1="26" y1="182" x2="150" y2="182" stroke="currentColor" opacity=".5"/><line x1="26" y1="204" x2="162" y2="204" stroke="ACC"/>',waves:'<path d="M26 160C64 144 136 176 174 160M26 178C64 162 136 194 174 178" stroke="currentColor" stroke-width="2" fill="none" opacity=".7"/><path d="M26 196C64 180 136 212 174 196" stroke="ACC" stroke-width="2" fill="none"/>',moon:'<circle cx="100" cy="196" r="34" fill="none" stroke="ACC" stroke-width="1.4"/><circle cx="100" cy="196" r="22" fill="ACC" opacity=".3"/>',sun:'<circle cx="100" cy="214" r="40" fill="ACC" opacity=".85"/><rect x="26" y="214" width="148" height="30" fill="BG"/><line x1="26" y1="214" x2="174" y2="214" stroke="currentColor"/>',garden:'<rect x="26" y="134" width="148" height="108" fill="#264236"/><circle cx="136" cy="166" r="16" fill="#E8DFC8" opacity=".9"/><path d="M26 242Q76 205 126 232T174 218V242Z" fill="#192C24"/>',windows:'<rect x="26" y="136" width="148" height="102" fill="#FAF8F5"/><rect x="34" y="144" width="64" height="40" fill="#3B4954"/><rect x="104" y="144" width="62" height="40" fill="#B9382C" opacity=".85"/><rect x="34" y="190" width="132" height="40" fill="#222A31"/>'};
const MOTN={lines:'Lignes',waves:'Vagues',moon:'Lune',sun:'Soleil',garden:'Jardin',windows:'Fenêtres'};
const wrapT=(s,max=12,n=3)=>{const L=[];let c='';for(const w of String(s).split(/\s+/).filter(Boolean)){if(c&&(c+' '+w).length>max){L.push(c);c=w}else c=c?c+' '+w:w}if(c)L.push(c);if(L.length>n){L.length=n;L[n-1]+='…'}return L.length?L:['Sans titre']};
function cover(w){const [bg,fg,ac]=PAL[w.cv?.p]||PAL[0],L=wrapT(w.t),fz=L.some(l=>l.length>10)?21:25,tag=(w.g+(w.fmt?' · '+w.fmt:'')).toUpperCase();
  return `<svg viewBox="0 0 200 300" role="img" aria-label="Couverture : ${esc(w.t)}" style="color:${fg}"><rect width="200" height="300" fill="${bg}"/><rect x="14" y="14" width="172" height="272" fill="none" stroke="${fg}" opacity=".35"/><text x="26" y="42" font-family="IBM Plex Mono,monospace" font-size="8.5" letter-spacing="1.6" fill="${fg}" opacity=".7">${esc(String(w.a).toUpperCase().slice(0,24))}</text>${L.map((x,i)=>`<text x="26" y="${76+i*26}" font-family="Newsreader,Georgia,serif" font-size="${fz}"${i?' font-style="italic"':''} fill="${i?ac:fg}">${esc(x)}</text>`).join('')}${(MOT[w.cv?.m]||MOT.lines).replace(/ACC/g,ac).replace(/BG/g,bg)}<text x="26" y="270" font-family="IBM Plex Mono,monospace" font-size="8" letter-spacing="1.6" fill="${fg}" opacity=".75">${esc(tag.slice(0,30))}</text></svg>`}
const cf=w=>`<div class="cf">${cover(w)}</div>`;
const GEN=['Romans','Nouvelles','Poésie','Lettres'],RAYS=['Romans','Nouvelles','Poésie','Lettres','BD'];
const AVC=['#B9382C','#3B4954','#2F6B4F','#8A5A2B','#5B3E75','#1F6F78','#A0522D','#2F4858','#7A2E5A'];

/* ============ Données (stockées dans le navigateur) ============ */
const KEY='libris-db-v5',SK='libris-session';
const blank=()=>({users:{},works:[],posts:[],follows:{},likes:{},saves:{},comments:{},notes:{},clubs:[],notifs:[],shelf:{},pos:{}});
function load(){try{const d=JSON.parse(localStorage.getItem(KEY));if(d&&d.users)return Object.assign(blank(),d)}catch(e){}return blank()}
let DB=load(),ME=null;
try{const s=localStorage.getItem(SK);if(s&&DB.users[s])ME=s}catch(e){}
function save(){if(F){pushAll();return true}try{localStorage.setItem(KEY,JSON.stringify(DB));return true}catch(e){toast('Stockage du navigateur plein : action non enregistrée');return false}}
function commit(f){f();if(!save()){DB=load();rerender();return false}return true}

/* ============ Firebase (facultatif : voir js/firebase-config.js) ============ */
const FBC=window.LIBRIS_FIREBASE||null,FBV='10.12.2',FBU=m=>`https://www.gstatic.com/firebasejs/${FBV}/firebase-${m}.js`;
let F=null,READY=!FBC,PENDING=null;
const COLS={users:'u',works:'a',posts:'a',clubs:'a',notifs:'a',follows:'m',likes:'m',saves:'m',comments:'m',notes:'m',shelf:'m',pos:'m'};
const SNAP={};for(const n in COLS)SNAP[n]=new Map();
const stab=o=>Array.isArray(o)?'['+o.map(stab).join(',')+']':o&&typeof o==='object'?'{'+Object.keys(o).sort().filter(k=>o[k]!==undefined).map(k=>JSON.stringify(k)+':'+stab(o[k])).join(',')+'}':JSON.stringify(o??null);
const docsOf=n=>{const c=DB[n],o={};if(COLS[n]==='a')c.forEach(x=>{if(x&&x.id)o[x.id]=x});else for(const k in c)o[k]=COLS[n]==='u'?c[k]:{v:c[k]};return o};
const OWN=['users','follows','shelf','saves','pos'];
const can=(n,id,d)=>{if(OWN.includes(n))return id===ME;if(!d)return true;if(n==='works'||n==='posts')return d.by===ME;if(n==='notifs')return d.from===ME||d.to===ME;return true};
const fbErr=e=>{console.warn(e);toast(fbMsg(e))};
function fbMsg(e){const c=e&&e.code||'';return({'auth/email-already-in-use':'Une carte existe déjà avec cette adresse e-mail.','auth/invalid-email':'Saisissez une adresse e-mail valide.','auth/weak-password':'Le mot de passe doit contenir au moins 6 caractères.','auth/invalid-credential':'Adresse e-mail ou mot de passe incorrect.','auth/wrong-password':'Mot de passe incorrect.','auth/user-not-found':'Aucune carte ne correspond à cette adresse e-mail.','auth/too-many-requests':'Trop de tentatives. Réessayez dans quelques minutes.','auth/network-request-failed':'Connexion impossible. Vérifiez votre réseau.','auth/operation-not-allowed':'La connexion par e-mail n’est pas activée dans la console Firebase.','auth/requires-recent-login':'Par sécurité, reconnectez-vous puis réessayez.','permission-denied':'Action refusée par les règles Firebase.','unavailable':'Serveur injoignable, nouvelle tentative en cours…'})[c]||('Erreur : '+(c||e&&e.message||e))}
function pushAll(){for(const n in COLS){const DD=docsOf(n),sn=SNAP[n];
  for(const id in DD){const j=stab(DD[id]);if(sn.get(id)!==j&&can(n,id,DD[id])){sn.set(id,j);F.setDoc(F.doc(F.db,n,id),JSON.parse(JSON.stringify(DD[id]))).catch(fbErr)}}
  for(const id of [...sn.keys()])if(!(id in DD)){const old=JSON.parse(sn.get(id));if(!can(n,id,COLS[n]==='a'?old:null))continue;sn.delete(id);F.deleteDoc(F.doc(F.db,n,id)).catch(fbErr)}}}
function applyDoc(n,id,d){if(d==null){if(COLS[n]==='a')DB[n]=DB[n].filter(x=>x.id!==id);else delete DB[n][id];SNAP[n].delete(id);return}SNAP[n].set(id,stab(d));if(COLS[n]==='a'){const i=DB[n].findIndex(x=>x.id===id);if(i>=0)DB[n][i]=d;else DB[n].push(d)}else DB[n][id]=COLS[n]==='u'?d:d.v}
const UNS=[];const unsub=()=>UNS.splice(0).forEach(f=>f());
function listen(){return Promise.all(Object.keys(COLS).map(n=>new Promise(res=>{let first=true;
  const cb=s=>{if(s.docChanges)s.docChanges().forEach(ch=>applyDoc(n,ch.doc.id,ch.type==='removed'?null:ch.doc.data()));else applyDoc(n,s.id,s.exists()?s.data():null);if(first){first=false;res()}else if(!s.metadata.hasPendingWrites)remoteChanged()};
  const er=e=>{fbErr(e);if(first){first=false;res()}};
  const ref=n==='notifs'?F.query(F.collection(F.db,n),F.where('to','==',ME)):(n==='pos'||n==='saves')?F.doc(F.db,n,ME):F.collection(F.db,n);
  UNS.push(F.onSnapshot(ref,cb,er))})))}
let rrT,rrPend=false;
function remoteChanged(){clearTimeout(rrT);rrT=setTimeout(()=>{const a=document.activeElement;if(a&&a.matches('input,textarea')&&a.closest('#main,#ov')&&a.value){rrPend=true;return}if(ME&&READY&&!$('#app').hidden)rerender()},150)}
document.addEventListener('focusout',()=>{if(rrPend){rrPend=false;setTimeout(remoteChanged,60)}});
const IMG={},PIX='data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';
const isrc=r=>!r?`src="${PIX}"`:r.startsWith('img:')?(IMG[r]?`src="${IMG[r]}"`:`src="${PIX}" data-img="${r}"`):`src="${r}"`;
function hydrate(){if(!F)return;$$('img[data-img]').forEach(async el=>{const r=el.dataset.img;el.removeAttribute('data-img');try{if(IMG[r]==null){const s=await F.getDoc(F.doc(F.db,'imgs',r.slice(4)));IMG[r]=s.exists()?s.data().d:''}if(IMG[r])el.src=IMG[r]}catch(e){}})}
let hyT;new MutationObserver(()=>{if(F){cancelAnimationFrame(hyT);hyT=requestAnimationFrame(hydrate)}}).observe(document.documentElement,{childList:true,subtree:true});
async function storeImgs(L){if(!F)return L;const out=[];for(const d of L){if(!String(d).startsWith('data:')){out.push(d);continue}const id=uid();await F.setDoc(F.doc(F.db,'imgs',id),{d,by:ME});IMG['img:'+id]=d;out.push('img:'+id)}return out}
const dropImgs=L=>{if(F)L.filter(r=>r&&String(r).startsWith('img:')).forEach(r=>F.deleteDoc(F.doc(F.db,'imgs',r.slice(4))).catch(()=>{}))};
async function fbBoot(){
  $('#auth').hidden=false;$('#auth').innerHTML=`<div class="boot">${brand(1)}<span class="mono">Ouverture de la bibliothèque…</span></div>`;
  try{const [ap,au,fs]=await Promise.all([import(FBU('app')),import(FBU('auth')),import(FBU('firestore'))]);const app=ap.initializeApp(FBC);
    F={...au,...fs,auth:au.getAuth(app),db:fs.initializeFirestore(app,{ignoreUndefinedProperties:true})};
    if(window.LIBRIS_FIREBASE_EMU){F.connectAuthEmulator(F.auth,'http://127.0.0.1:9099',{disableWarnings:true});F.connectFirestoreEmulator(F.db,'127.0.0.1',8080)}}
  catch(e){console.error(e);$('#auth').innerHTML=`<div class="boot">${brand(1)}<p class="mono" style="max-width:420px;text-align:center">Impossible de charger Firebase. Vérifiez votre connexion et le fichier js/firebase-config.js.</p></div>`;return}
  F.onAuthStateChanged(F.auth,async u=>{unsub();DB=blank();for(const n in COLS)SNAP[n].clear();READY=false;lastBase='';
    if(!u){ME=null;READY=true;route();return}
    ME=u.uid;$('#app').hidden=true;$('#auth').hidden=false;$('#auth').innerHTML=`<div class="boot">${brand(1)}<span class="mono">Ouverture de la bibliothèque…</span></div>`;
    await listen();
    if(!U(ME)){const p=PENDING||{name:(u.email||'lecteur').split('@')[0],user:''};let user=(p.user||p.name.toLowerCase().replace(/[^a-z0-9._]/g,'')||'lecteur').slice(0,24);while(byName(user)&&!PENDING)user+=Math.floor(Math.random()*10);
      commit(()=>{DB.users[ME]={id:ME,name:p.name,user,bio:'',c:Math.floor(Math.random()*AVC.length),av:'',d:Date.now()}});toast(`Bienvenue, ${p.name.split(' ')[0]} !`)}
    PENDING=null;READY=true;const r=location.hash.slice(1).split('/')[0];if(r==='login'||r==='signup'||!r)location.replace('#feed');route()})}

const U=id=>DB.users[id],byName=n=>Object.values(DB.users).find(u=>u.user===String(n).toLowerCase()),meU=()=>U(ME);
const wk=id=>DB.works.find(w=>w.id===id),pst=id=>DB.posts.find(p=>p.id===id);
const fol=id=>(DB.follows[id]||[]).filter(U),followers=id=>Object.keys(DB.follows).filter(k=>U(k)&&DB.follows[k].includes(id)),isF=id=>(DB.follows[ME]||[]).includes(id);
const likes=id=>DB.likes[id]||[],saves=()=>DB.saves[ME]||[],coms=id=>DB.comments[id]||[];
const shelf=()=>DB.shelf[ME]||(DB.shelf[ME]={}),pos=()=>DB.pos[ME]||(DB.pos[ME]={});
const secN=w=>w.kind==='bd'?'Planche':'Chapitre';
const cnt=L=>(L||[]).reduce((a,n)=>a+1+(n.r||[]).length,0);
const prog=w=>w.s.length&&pos()[w.id]!=null?Math.round((pos()[w.id]+1)/w.s.length*100):0;
const notesBy=id=>Object.values(DB.notes).flat().reduce((a,n)=>a+(n.by===id)+(n.r||[]).filter(r=>r.by===id).length,0);
const pushN=(to,type,o={})=>{if(!to||to===ME||!U(to))return;DB.notifs.unshift({id:uid(),to,from:ME,type,d:Date.now(),read:false,...o});if(!F&&DB.notifs.length>500)DB.notifs.length=500};
const unread=()=>DB.notifs.filter(n=>n.to===ME&&!n.read&&U(n.from)).length;
async function hash(s){try{const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s));return[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('')}catch(e){let h=5381;for(const c of s)h=(Math.imul(h,33)^c.charCodeAt(0))>>>0;return'x'+h.toString(16)}}

/* ============ Éléments communs ============ */
const fresh=u=>DB.works.some(w=>w.by===u.id&&Date.now()-Math.max(w.d,w.u||0)<172800000);
const av=(u,s=32,nw)=>u?`<span class="av${nw&&fresh(u)?' new':''}" style="width:${s}px;height:${s}px;font-size:${Math.round(s*.42)}px;${u.av?'':'background:'+AVC[(u.c||0)%AVC.length]}">${u.av?`<img ${isrc(u.av)} alt="">`:esc(ini(u.name||u.user))}</span>`:'';
const fmt=t=>esc(t).replace(/(^|\s)@([a-z0-9._]{3,30})/g,(m,s,n)=>byName(n)?`${s}<a class="m" href="#u/${n}">@${n}</a>`:m).replace(/(^|\s)#([\p{L}0-9_]{2,40})/gu,(m,s,n)=>`${s}<a class="m" href="#search/${encodeURIComponent('#'+n)}">#${n}</a>`);
const empty=(icon,t,x,b='')=>`<div class="empty"><span class="eic">${ic(icon)}</span><h2>${t}</h2><p>${x}</p>${b}</div>`;
const fbtn=(id,sm=1)=>id===ME?'':`<button class="${isF(id)?'btn2':'btn'}${sm?' sm':''}" data-act="follow" data-id="${id}">${isF(id)?'Suivi·e':'Suivre'}</button>`;
const urow=(u,right='')=>`<div class="urow"><a href="#u/${u.user}">${av(u,42,1)}</a><a class="ut" href="#u/${u.user}"><b>${esc(u.name)}</b><span class="mono">@${esc(u.user)}</span></a>${right}</div>`;
const sugg=n=>Object.values(DB.users).filter(u=>u.id!==ME&&!isF(u.id)).sort((a,b)=>followers(b.id).length-followers(a.id).length||b.d-a.d).slice(0,n);
const ph1=(k,t,r='')=>`<div class="ph1"><div><div class="kick">${k}</div><h1>${t}</h1></div>${r}</div>`;

/* ============ Fiches (publications) ============ */
const kindOf=p=>{const w=wk(p.w);if(p.type==='quote')return'Extrait';if(!w)return'';return p.sec?`${secN(w)} ${p.sec+1}`:(w.kind==='bd'?'Nouvelle BD':'Nouvelle œuvre')};
function fbody(p){const w=wk(p.w);
  if(p.type==='quote'){const n=p.q.length,c=n>320?'xl':n>140?'l':'';return `<blockquote class="fq"><span class="qm">«</span><p class="${c}">${esc(p.q)}</p>${w?`<cite><a href="#w/${w.id}">${esc(w.t)}</a> — ${esc(w.a)}</cite>`:''}</blockquote>`}
  if(!w||!w.s[p.sec])return'';const s=w.s[p.sec];
  if(w.kind==='bd')return `<div class="fbd"><div class="top"><div><div class="kick">BD${w.fmt?' · '+esc(w.fmt):''} · Planche ${p.sec+1}</div><h3>${esc(w.t)}</h3>${s.t?`<div class="ch serif" style="font-style:italic;color:var(--ink2)">${esc(s.t)}</div>`:''}</div><a class="go" href="#r/${w.id}/${p.sec}.0">Lire →</a></div><div class="strip">${p.sec===0?`<a class="case cv" href="#w/${w.id}" aria-label="Fiche de l’œuvre">${cover(w)}</a>`:''}${s.b.map((src,i)=>`<a class="case" href="#r/${w.id}/${p.sec}.${i}" aria-label="Case ${i+1}"><span class="n">${i+1}</span><img ${isrc(src)} alt="" loading="lazy"></a>`).join('')}</div></div>`;
  return `<a class="fwork" href="#r/${w.id}/${p.sec}.0"><div class="fcv">${cover(w)}</div><div class="fx"><span class="kick">${esc(w.g)}${w.fmt?' · '+esc(w.fmt):''} · ${secN(w)} ${p.sec+1}</span><h3>${esc(w.t)}</h3>${s.t?`<span class="ch">${esc(s.t)}</span>`:''}<p class="exc">${esc(s.b[0]||'')}</p><span class="go">${p.sec?'Lire la suite':'Commencer la lecture'} →</span></div></a>`}
const ok=p=>!!(U(p.by)&&fbody(p));
function pact(p){const L=likes(p.id),lk=L.includes(ME),sv=saves().includes(p.id),w=wk(p.w),C=coms(p.id).length;
  return `<button class="ac ${lk?'on':''}" data-act="like" data-id="${p.id}" aria-pressed="${lk}" aria-label="Coup de cœur">${ic('heart',lk)}<span class="lb">Coup de cœur</span>${L.length?`<b>${L.length}</b>`:''}</button><a class="ac" href="#p/${p.id}" aria-label="Commenter">${ic('comment')}<span class="lb">Commenter</span>${C?`<b>${C}</b>`:''}</a>${w?`<a class="ac" href="#r/${w.id}/${p.sel||(p.sec||0)+'.0'}" aria-label="Lire et annoter">${ic('open')}<span class="lb">Annoter</span></a>`:''}<span class="sp"></span><button class="ac" data-act="share" data-id="${p.id}" aria-label="Copier le lien">${ic('send')}</button><button class="ac ${sv?'on':''}" data-act="save" data-id="${p.id}" aria-pressed="${sv}" aria-label="Garder">${ic('bookmark',sv)}</button>`}
function card(p,full){const u=U(p.by),b=fbody(p);if(!u||!b)return'';const C=coms(p.id),last=C[C.length-1],lu=last&&U(last.by);
  return `<article class="fiche" data-pid="${p.id}"><header class="fh"><a class="fa" href="#u/${u.user}">${av(u,38,1)}<span class="fn"><b>${esc(u.name)}</b><span class="mono">@${esc(u.user)} · ${short(p.d)}</span></span></a>${u.id!==ME&&!isF(u.id)?`<button class="lnk xs" data-act="follow" data-id="${u.id}">Suivre</button>`:''}<span class="fk">${kindOf(p)}</span><button class="ib" data-act="more" data-id="${p.id}" aria-label="Options">${ic('more')}</button></header>
  <div class="fb">${b}</div>${p.cap?`<p class="mot">${fmt(p.cap)}</p>`:''}<footer class="fact" data-pact="${p.id}">${pact(p)}</footer>${full?'':`${C.length?`<div class="fcm">${lu?`<div class="last"><b>${esc(lu.user)}</b> ${esc(last.t)}</div>`:''}<a class="cl" href="#p/${p.id}">${C.length>1?`Voir les ${C.length} commentaires`:'Voir le commentaire'}</a></div>`:''}<form class="addc" data-pid="${p.id}"><input aria-label="Ajouter un commentaire" placeholder="Un mot dans la marge…" maxlength="500"><button disabled>Publier</button></form>`}</article>`}
function mf(p){const w=wk(p.w),u=U(p.by);if(!u)return'';let top,t,sub;
  if(p.type==='quote'){top=`<div class="mq">« ${esc(p.q)} »</div>`;t=w?esc(w.t):'Extrait';sub='Extrait · @'+esc(u.user)}
  else{if(!w||!w.s[p.sec])return'';top=w.kind==='bd'&&p.sec>0?`<div class="mim"><img ${isrc(w.s[p.sec].b[0])} alt="" loading="lazy"></div>`:`<div class="mcv"><div>${cover(w)}</div></div>`;t=esc(w.t);sub=`${secN(w)} ${p.sec+1} · @${esc(u.user)}`}
  return `<a class="mf" href="#p/${p.id}">${top}<div class="mt"><b>${t}</b><span class="mono">${sub}</span></div><div class="mc"><span>♥ ${likes(p.id).length}</span><span>✎ ${coms(p.id).length}</span></div></a>`}
const nb=(w,label)=>`<a class="nb" href="#w/${w.id}"><div class="mini">${cover(w)}</div><span class="who">${label}</span></a>`;
function spines(W,add){const S=W.map(w=>{const [bg,fg,ac]=PAL[w.cv?.p]||PAL[0],h=196+hsh(w.id)%5*9+Math.min(w.s.length,8)*4,wd=42+(w.t.length>16?8:0)+(w.kind==='bd'?6:0);
  return `<a class="spine" href="#w/${w.id}" style="background:${bg};color:${fg};height:${h}px;width:${wd}px" title="${esc(w.t)} — ${esc(w.a)}"><i class="a" style="background:${ac}"></i><span class="st" style="max-height:${h-92}px">${esc(w.t)}</span><span class="sa">${esc(w.a)}</span><i class="b" style="background:${ac}"></i></a>`});
  if(add)S.push(`<a class="spine add" href="#create" style="height:200px;width:46px">+ écrire</a>`);
  const R=[];for(let i=0;i<S.length;i+=12)R.push(`<div class="shelf">${S.slice(i,i+12).join('')}</div>`);return R.join('')}

/* ============ Connexion / inscription ============ */
const fld=(n,l,t='text',ac='',x='')=>`<label class="fx"><span class="kick">${l}</span><input name="${n}" type="${t}" autocomplete="${ac}" autocapitalize="off" spellcheck="false" ${x} required>${t==='password'?'<button type="button" class="fl-sh" data-act="showpw" hidden>afficher</button>':''}</label>`;
function renderAuth(mode){$('#app').hidden=true;closeOv();closeSheet();const a=$('#auth');a.hidden=false;const L=mode==='login';document.title=(L?'Connexion':'Inscription')+' · libris';
  a.innerHTML=`<div class="au"><section class="au-l"><div>${brand(1)}<h1 class="mani">Lire.<br>Écrire.<br><em>Annoter.</em></h1><p class="au-p">Le réseau où l’on publie romans, nouvelles, poèmes et BD, et où chaque paragraphe se discute dans la marge.</p></div><div class="au-foot kick">Romans · Nouvelles · Poésie · Lettres · BD</div><span class="mg" style="right:14%;top:21%;transform:rotate(-6deg)">← à relire !</span><span class="mg" style="right:9%;top:44%;transform:rotate(3deg)">quelle phrase…</span><span class="mg" style="right:20%;top:62%;transform:rotate(-2deg)">✓ chapitre suivant</span></section>
  <section class="au-r"><div class="lcard"><div class="lc-h"><span class="kick">Carte de lecteur</span><span class="mono">N° ${String(hsh(new Date().toDateString())%900000+100000)}</span></div><div class="lc-b"><h2>${L?'Bon retour parmi nous':'Créer ma carte'}</h2><p>${L?'Retrouvez votre pile, vos notes et les plumes que vous suivez.':'Quelques lignes, et vous pourrez publier, lire et annoter.'}</p>
  <form id="af" novalidate>${L?fld('id',F?'Adresse e-mail':'Nom d’utilisateur ou e-mail',F?'email':'text','username')+fld('pw','Mot de passe','password','current-password'):fld('name','Nom ou nom de plume','text','name','maxlength="40"')+fld('user','Nom d’utilisateur','text','username','maxlength="30"')+fld('email','Adresse e-mail','email','email')+fld('pw','Mot de passe · 6 caractères minimum','password','new-password')}<button class="btn w" disabled>${L?'Entrer':'Créer ma carte de lecteur'}</button><p class="au-err" id="ae" role="alert"></p></form></div>
  <div class="lc-sw">${L?'Pas encore de carte ? <a class="lnk" href="#signup">Créer ma carte de lecteur</a>':'Déjà une carte ? <a class="lnk" href="#login">Se connecter</a>'}</div></div><p class="au-note mono">Prototype : comptes et publications sont enregistrés dans ce navigateur.</p></section></div>`;
  const f=$('#af'),b=$('button.btn',f),er=m=>{$('#ae').textContent=m};
  f.oninput=()=>{b.disabled=[...f.elements].some(e=>e.name&&!e.value.trim());$$('.fl-sh',f).forEach(x=>x.hidden=!x.parentNode.querySelector('input').value)};
  f.onsubmit=async e=>{e.preventDefault();if(b.disabled)return;const Fm=f.elements;er('');
    if(L&&F){const em=Fm.id.value.trim();if(!em.includes('@'))return er('Connectez-vous avec votre adresse e-mail.');b.disabled=true;try{await F.signInWithEmailAndPassword(F.auth,em,Fm.pw.value)}catch(x){er(fbMsg(x));b.disabled=false}return}
    if(!L&&F){const email=Fm.email.value.trim().toLowerCase(),name=Fm.name.value.trim(),user=Fm.user.value.trim().toLowerCase().replace(/^@/,''),pw=Fm.pw.value;
      if(!/^[a-z0-9._]{3,30}$/.test(user))return er('Nom d’utilisateur : 3 à 30 caractères, en minuscules, chiffres, points ou tirets bas.');if(pw.length<6)return er('Le mot de passe doit contenir au moins 6 caractères.');
      b.disabled=true;try{const q=await F.getDocs(F.query(F.collection(F.db,'users'),F.where('user','==',user)));if(!q.empty){b.disabled=false;return er('Ce nom d’utilisateur est déjà pris. Essayez-en un autre.')}PENDING={name,user};await F.createUserWithEmailAndPassword(F.auth,email,pw)}catch(x){PENDING=null;er(fbMsg(x));b.disabled=false}return}
    if(L){const id=Fm.id.value.trim().toLowerCase().replace(/^@/,''),u=Object.values(DB.users).find(x=>x.email===id||x.user===id);
      if(!u)return er('Aucune carte ne correspond à ce nom d’utilisateur ou à cette adresse e-mail.');if(await hash(u.salt+':'+Fm.pw.value)!==u.pass)return er('Mot de passe incorrect. Réessayez.');login(u.id)}
    else{const email=Fm.email.value.trim().toLowerCase(),name=Fm.name.value.trim(),user=Fm.user.value.trim().toLowerCase().replace(/^@/,''),pw=Fm.pw.value;
      if(!/^[a-z0-9._]{3,30}$/.test(user))return er('Nom d’utilisateur : 3 à 30 caractères, en minuscules, chiffres, points ou tirets bas.');
      if(byName(user))return er('Ce nom d’utilisateur est déjà pris. Essayez-en un autre.');
      if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))return er('Saisissez une adresse e-mail valide.');
      if(Object.values(DB.users).some(x=>x.email===email))return er('Une carte existe déjà avec cette adresse e-mail.');
      if(pw.length<6)return er('Le mot de passe doit contenir au moins 6 caractères.');
      const salt=uid(),id=uid(),pass=await hash(salt+':'+pw);
      if(commit(()=>{DB.users[id]={id,email,name,user,bio:'',salt,pass,c:Math.floor(Math.random()*AVC.length),av:'',d:Date.now()}}))login(id,true)}};
  $('input',f).focus()}
function login(id,isNew){ME=id;try{localStorage.setItem(SK,id)}catch(e){}S.base='feed';lastBase='';if(location.hash==='#feed')route();else location.hash='feed';toast(isNew?`Bienvenue, ${meU().name.split(' ')[0]} !`:`Bon retour, ${meU().name.split(' ')[0]}`)}
function logout(){if(F){F.signOut(F.auth).then(()=>{location.hash='login'});return}ME=null;try{localStorage.removeItem(SK)}catch(e){}lastBase='';location.hash='login'}

/* ============ Coque : intercalaires ============ */
const TABS=[['feed','home','Le fil','var(--red)'],['search','search','Chercher','var(--blue)'],['explore','shelf','Rayons','#B88A3E'],['library','book','Bibliothèque','#5E7A5A'],['clubs','users','Cercles','#6A4A6E'],['notifs','mail','Courrier','var(--red)']];
function shell(cur){const me=meU(),n=unread(),bdg=n?`<span class="nbdg">${n>99?'99+':n}</span>`:'';
  $('#nav').innerHTML=`<a href="#feed" aria-label="Libris, accueil">${brand()}</a><a class="write ${cur==='create'?'on':''}" href="#create">${ic('pen')}<span>Écrire</span></a><div class="tabsv">${TABS.map(([r,i,l,c])=>`<a class="tab ${cur===r?'on':''}" href="#${r}" style="--c:${c}"${cur===r?' aria-current="page"':''} aria-label="${l}"><i class="tk"></i>${ic(i)}<span class="nt">${l}</span>${r==='notifs'?bdg:''}</a>`).join('')}</div><div class="navf"><a href="#u/${me.user}" aria-label="Mon profil">${av(me,34)}<span class="ut"><b>${esc(me.name)}</b><span class="mono">@${esc(me.user)}</span></span></a><button class="ib" data-act="menu" aria-label="Menu">${ic('more')}</button></div>`;
  $('#mtop').innerHTML=`<a href="#feed" aria-label="Libris, accueil">${brand()}</a><div class="row"><a class="ib" href="#explore" aria-label="Rayons">${ic('shelf')}</a><a class="ib" href="#clubs" aria-label="Cercles">${ic('users')}</a><a class="ib" href="#notifs" aria-label="Courrier">${ic('mail')}${bdg}</a></div>`;
  const mt=(r,i,l,c)=>`<a class="mt ${cur===r?'on':''}" href="#${r}" style="--c:${c}">${i}<span>${l}</span></a>`;
  $('#tabs').innerHTML=mt('feed',ic('home'),'Le fil','var(--red)')+mt('search',ic('search'),'Chercher','var(--blue)')+`<a class="mt w ${cur==='create'?'on':''}" href="#create" aria-label="Écrire"><span class="wb">${ic('pen')}</span></a>`+mt('library',ic('book'),'Bibliothèque','#5E7A5A')+mt('u/'+me.user,av(me,24),'Profil','var(--ink)')}

/* ============ Vues (onglets) ============ */
const V={};
V.feed=()=>{const me=meU(),F=[ME,...fol(ME)],P=DB.posts.filter(p=>F.includes(p.by)&&ok(p)).sort(byD),O=DB.posts.filter(p=>!F.includes(p.by)&&ok(p)).sort(byD).slice(0,24);
  const W=DB.works.filter(w=>U(w.by)).sort((a,b)=>isF(b.by)-isF(a.by)||Math.max(b.d,b.u||0)-Math.max(a.d,a.u||0)).slice(0,16),S5=sugg(4);
  const nouv=`<section class="nouv"><div class="kick">Sur la table · nouveautés</div><div class="shelfwrap"><div class="shelfrow"><a class="nb add" href="#create"><div class="mini">+</div><span class="who">écrire</span></a>${W.map(w=>nb(w,'@'+esc(U(w.by).user))).join('')}</div></div></section>`;
  const welcome=`<div class="welcome"><span class="kick">Première page</span><h2>Bienvenue, ${esc(me.name.split(' ')[0])}.</h2><p>Votre fil est encore une page blanche. Publiez un premier texte ou une BD, et suivez des plumes pour le remplir.</p><div class="row"><a class="btn" href="#create">${ic('pen')} Écrire</a><a class="btn2" href="#explore">Parcourir les rayons</a></div>${S5.length?`<div class="kick" style="margin:24px 0 4px">Plumes à suivre</div>${S5.map(u=>urow(u,fbtn(u.id))).join('')}`:''}</div>`;
  return `<div class="feed"><div>${nouv}${P.length?P.map(p=>card(p)).join(''):welcome}${O.length?`<div class="sep"><span>${P.length?'Ailleurs sur Libris':'À découvrir'}</span></div>${O.map(p=>card(p)).join('')}`:''}</div>
  <aside class="fside"><div class="box"><div class="urow" style="padding:0">${av(me,46)}<a class="ut" href="#u/${me.user}"><b>${esc(me.name)}</b><span class="mono">@${esc(me.user)}</span></a><a class="lnk xs" href="#u/${me.user}">Ex-libris</a></div><div class="row mono" style="margin-top:12px;gap:16px"><span>${pl(DB.works.filter(w=>w.by===ME).length,'œuvre')}</span><span>${pl(followers(ME).length,'lecteur')}</span><span>${pl(Object.keys(shelf()).length,'lecture')}</span></div></div>
  ${S5.length?`<div class="box"><div class="kick" style="margin-bottom:4px">Plumes à suivre</div>${S5.map(u=>urow(u,`<button class="lnk xs" data-act="follow" data-id="${u.id}">Suivre</button>`)).join('')}</div>`:''}<p class="foot">libris — lire, écrire, annoter.<br>© ${new Date().getFullYear()} · prototype</p></aside></div>`};

V.explore=()=>{const R=RAYS.map(g=>[g,DB.works.filter(w=>w.g===g&&U(w.by)).sort((a,b)=>Object.values(DB.shelf).filter(s=>s[b.id]).length-Object.values(DB.shelf).filter(s=>s[a.id]).length||b.d-a.d)]).filter(x=>x[1].length),Q=DB.posts.filter(p=>p.type==='quote'&&ok(p)).sort(byD).slice(0,12);
  return `<div class="wrap">${ph1('La bibliothèque commune','Rayons')}${R.length?R.map(([g,W])=>`<section class="ray"><h2>${g} <span class="mono">${pl(W.length,'titre')}</span></h2><div class="shelfwrap"><div class="shelfrow">${W.map(w=>`<a class="nb" href="#w/${w.id}"><div class="mini">${cover(w)}</div><span class="who">${esc(w.t)}</span><span class="mono" style="font-size:10.5px">${esc(w.a)}</span></a>`).join('')}</div></div></section>`).join('')+(Q.length?`<div class="sep"><span>Extraits récents</span></div><div class="mason">${Q.map(mf).join('')}</div>`:''):empty('shelf','Les rayons sont vides','Chaque œuvre publiée prend sa place sur l’étagère de son genre. Soyez la première plume.','<a class="btn" href="#create">Écrire</a>')}</div>`};

V.search=q=>{q=decodeURIComponent(q||'');return{html:`<div class="wrap n">${ph1('Membres, œuvres, mots-clés','Chercher')}<input id="sq" class="sq" type="search" placeholder="Un nom, un titre, un #mot-clé…" aria-label="Rechercher" value="${esc(q)}" autocomplete="off" autocapitalize="off"><div class="res" id="res">${sres(q)}</div></div>`,bind(){$('#sq').oninput=e=>{$('#res').innerHTML=sres(e.target.value);history.replaceState(null,'','#search'+(e.target.value?'/'+encodeURIComponent(e.target.value):''));S.base=lastBase=location.hash.slice(1)};if(!mob()&&!q)$('#sq').focus()}}};
function sres(q){q=q.trim().toLowerCase();
  if(!q){const S12=sugg(12);return S12.length?`<div class="kick" style="margin:10px 0 4px">Plumes à découvrir</div>${S12.map(u=>urow(u,fbtn(u.id))).join('')}`:'<p class="sec" style="text-align:center;padding:30px">Aucun autre membre pour l’instant.</p>'}
  if(q[0]==='#'){const P=DB.posts.filter(p=>(p.cap||'').toLowerCase().includes(q)&&ok(p)).sort(byD);return P.length?`<div class="kick" style="margin:10px 0 12px">${pl(P.length,'publication')}</div><div class="mason">${P.map(mf).join('')}</div>`:'<p class="sec" style="text-align:center;padding:30px">Aucune publication avec ce mot-clé.</p>'}
  const us=Object.values(DB.users).filter(u=>(u.user+' '+u.name).toLowerCase().includes(q.replace(/^@/,''))).slice(0,20),ws=DB.works.filter(w=>U(w.by)&&(w.t+' '+w.a+' '+w.g+' '+w.fmt).toLowerCase().includes(q)).slice(0,20);
  if(!us.length&&!ws.length)return'<p class="sec" style="text-align:center;padding:30px">Aucun résultat.</p>';
  return (us.length?`<div class="kick" style="margin:10px 0 4px">Membres</div>${us.map(u=>urow(u,fbtn(u.id))).join('')}`:'')+(ws.length?`<div class="kick" style="margin:24px 0 4px">Œuvres</div>${ws.map(w=>`<a class="li" href="#w/${w.id}"><div class="lcv">${cover(w)}</div><div class="ut"><span class="tt">${esc(w.t)}</span><span class="mono">${esc(w.a)} · ${esc(w.g)}</span></div>${ic('next')}</a>`).join('')}`:'')}

V.u=name=>{const u=byName(name);if(!u)return`<div class="wrap n">${empty('users','Ex-libris introuvable','Le lien est peut-être rompu, ou le compte a été supprimé.','<a class="btn" href="#feed">Retour au fil</a>')}</div>`;
  const mine=u.id===ME,P=DB.posts.filter(p=>p.by===u.id&&ok(p)).sort(byD),W=DB.works.filter(w=>w.by===u.id).sort(byD),tab=S.ptab[u.id]||'shelf',SV=mine?saves().map(pst).filter(p=>p&&ok(p)):[],f=followers(u.id).length,g=fol(u.id).length;
  const tabs=[['shelf','shelf','Étagère'],['posts','grid','Publications'],...(mine?[['saved','bookmark','Gardés']]:[])];
  let body;
  if(tab==='posts')body=P.length?`<div class="mason">${P.map(mf).join('')}</div>`:empty('grid','Aucune publication',mine?'Vos œuvres, chapitres et extraits apparaîtront ici.':'Les publications de cette plume apparaîtront ici.',mine?'<a class="btn" href="#create">Écrire</a>':'');
  else if(tab==='saved')body=SV.length?`<div class="mason">${SV.map(mf).join('')}</div>`:empty('bookmark','Rien de gardé','Gardez les publications que vous voulez retrouver. Vous seul·e les voyez.');
  else body=W.length||mine?spines(W,mine):empty('shelf','Étagère vide','Cette plume n’a encore rien publié.');
  return `<div class="wrap"><section class="exl"><div class="exl-in"><div class="exl-orn">EX LIBRIS</div>${av(u,mob()?84:104,1)}<h1>${esc(u.name)}</h1><span class="mono">@${esc(u.user)} · membre depuis ${new Date(u.d).toLocaleDateString('fr-FR',{month:'long',year:'numeric'})}</span>${u.bio?`<p class="bio">${fmt(u.bio)}</p>`:''}
  <div class="exl-st"><button data-act="ptab" data-id="${u.id}:shelf"><b>${W.length}</b><span>œuvre${W.length>1?'s':''}</span></button><button data-act="list" data-id="followers:${u.id}"><b>${f}</b><span>lecteur${f>1?'s':''}</span></button><button data-act="list" data-id="following:${u.id}"><b>${g}</b><span>suit</span></button><div><b>${notesBy(u.id)}</b><span>notes</span></div></div>
  <div class="row" style="justify-content:center">${mine?`<a class="btn2 sm" href="#settings">${ic('gear')}Modifier</a><a class="btn sm" href="#create">${ic('pen')}Écrire</a>`:`${fbtn(u.id)}<button class="ib" data-act="umore" data-id="${u.id}" aria-label="Options">${ic('more')}</button>`}</div></div></section>
  <div class="ptabs" role="tablist">${tabs.map(([k,i,l])=>`<button class="ptab ${tab===k?'on':''}" role="tab" aria-selected="${tab===k}" data-act="ptab" data-id="${u.id}:${k}" aria-label="${l}">${ic(i)}<span class="lb">${l}</span></button>`).join('')}</div>${body}</div>`};

const nf=()=>`<div class="wrap n">${empty('book','Œuvre introuvable','Elle a peut-être été retirée par son auteur.','<a class="btn" href="#explore">Parcourir les rayons</a>')}</div>`;
V.w=id=>{const w=wk(id);if(!w)return nf();const u=U(w.by),mine=w.by===ME,sh=shelf()[w.id],nt=Object.keys(DB.notes).filter(k=>k.startsWith(w.id+':')).reduce((a,k)=>a+cnt(DB.notes[k]),0),rd=Object.values(DB.shelf).filter(s=>s[w.id]).length,P=DB.posts.filter(p=>p.w===w.id&&ok(p)).sort(byD),C=DB.clubs.filter(k=>k.w===w.id),ps=pos()[w.id];
  return `<div class="wrap"><div class="wk">${cf(w)}<div class="meta"><span class="kick">${esc(w.g)}${w.fmt?' · '+esc(w.fmt):''}</span><h1>${esc(w.t)}</h1>${u?`<a href="#u/${u.user}" class="row" style="gap:10px">${av(u,28,1)}<span><b>${esc(w.a)}</b> <span class="mono">@${esc(u.user)}</span></span></a>`:`<b>${esc(w.a)}</b>`}<span class="mono">${pl(w.s.length,secN(w).toLowerCase())} · ${pl(rd,'lecteur')} · ${pl(nt,'note')} · ${long(w.d)}</span>
  ${w.syn?`<p class="syn">${esc(w.syn)}</p>`:''}<div class="row"><a class="btn" href="#r/${w.id}/${ps||0}.0">${ic('open')}${ps!=null?'Reprendre':'Lire'}</a><div class="seg" role="group" aria-label="Ma bibliothèque">${[['lire','À lire'],['cours','En cours'],['lu','Lu']].map(([v,l])=>`<button class="${sh===v?'on':''}" data-act="shelf" data-id="${w.id}:${v}">${l}</button>`).join('')}</div></div>${mine?`<div class="row"><a class="btn2 sm" href="#create/add/${w.id}">+ ${w.kind==='bd'?'Nouvelle planche':'Nouveau chapitre'}</a><button class="btn2 sm" data-act="delwork" data-id="${w.id}">Retirer l’œuvre</button></div>`:''}</div></div>
  <h3 class="h3">Sommaire</h3><div class="toc">${w.s.map((s,i)=>`<a class="li" href="#r/${w.id}/${i}.0"><span class="num">${i+1}</span><div class="ut"><span class="tt">${s.t?esc(s.t):`${secN(w)} ${i+1}`}</span><span class="mono">${w.kind==='bd'?pl(s.b.length,'case'):pl(s.b.length,'paragraphe')}</span></div>${ps===i?'<span class="fk">En cours</span>':''}${ic('next')}</a>`).join('')}</div>
  ${C.length?`<h3 class="h3">Cercles de lecture</h3>${C.map(k=>`<a class="li" href="#clubs"><span class="ut"><span class="tt">${esc(k.n)}</span><span class="mono">${pl(k.members.filter(U).length,'membre')}</span></span>${ic('next')}</a>`).join('')}`:''}
  ${P.length?`<h3 class="h3">Publications</h3><div class="mason">${P.map(mf).join('')}</div>`:''}</div>`};

V.r=(id,a2)=>{const w=wk(id);if(!w||!w.s.length)return nf();const bd=w.kind==='bd',L=w.s;
  if(!shelf()[w.id]){commit(()=>{shelf()[w.id]='cours'});toast('Ajouté à « En cours »')}
  if(a2&&/^\d+\.\d+$/.test(a2))S.sel=a2;else if(S.selW!==w.id)S.sel=(pos()[w.id]||0)+'.0';
  let [c,k]=S.sel.split('.').map(Number);if(!(c<L.length)){c=L.length-1;k=0}if(!(k<L[c].b.length))k=0;S.sel=c+'.'+k;S.selW=w.id;
  if(pos()[w.id]!==c)commit(()=>{pos()[w.id]=c});
  const key=w.id+':'+S.sel,N=DB.notes[key]||[],sec=L[c],lbl=bd?`Planche ${c+1} · case ${k+1}`:`${secN(w)} ${c+1} · § ${k+1}`;
  const nbx=(x,j,par)=>{const u=U(x.by);if(!u)return'';return `<div class="cm"><a href="#u/${u.user}">${av(u,28)}</a><div><a href="#u/${u.user}"><b>${esc(u.user)}</b></a>${x.by===w.by?'<span class="auth-b">Auteur·e</span>':''} ${fmt(x.t)}<div class="mono xs"><span>${short(x.d)}</span>${par==null?`<button class="lnk s" data-act="reply" data-id="${j}">Répondre</button>`:''}${x.by===ME?`<button class="lnk s" data-act="delnote" data-id="${key}|${par==null?j:par+'.'+j}">Supprimer</button>`:''}</div>${par==null&&x.r?.length?`<div class="rp">${x.r.map((r,i)=>nbx(r,i,j)).join('')}</div>`:''}</div></div>`};
  const rto=S.rep!=null&&N[S.rep]?U(N[S.rep].by):null;
  return{html:`<div class="rtop"><a class="ib" href="#w/${w.id}" aria-label="Retour à l’œuvre">${ic('back')}</a><div class="ut"><b>${esc(w.t)}</b><span class="mono">${esc(w.a)} · ${secN(w)} ${c+1} / ${L.length}</span></div>${bd?'':`<button class="ib" data-act="fs" data-id="-1" aria-label="Réduire le texte"><span class="serif" style="font-size:15px">A</span></button><button class="ib" data-act="fs" data-id="1" aria-label="Agrandir le texte"><span class="serif" style="font-size:21px">A</span></button>`}</div>
  <div class="rd"><div>${bd?`<div class="bdg">${sec.b.map((src,i)=>{const kk=c+'.'+i,n=cnt(DB.notes[w.id+':'+kk]);return `<button class="bdp ${sec.b.length===1||(i===sec.b.length-1&&sec.b.length%2)?'w':''} ${S.sel===kk?'on':''}" data-act="sel" data-id="${kk}" aria-label="Case ${i+1}, ouvrir les notes"><span class="bdn">${i+1}</span>${n?`<span class="bdc">${n}</span>`:''}<img ${isrc(src)} alt=""></button>`}).join('')}</div>`
  :`<article class="sheet" style="--fs:${[.9,1,1.12,1.25][S.fs]}"><h2><span class="sk">${secN(w)} ${c+1}</span>${esc(sec.t||w.t)}</h2>${sec.b.map((t,i)=>{const kk=c+'.'+i;return `<p class="par ${S.sel===kk?'on':''}" data-act="sel" data-id="${kk}" data-n="${cnt(DB.notes[w.id+':'+kk])}" tabindex="0" role="button" aria-label="Paragraphe ${i+1}, ouvrir les notes">${esc(t)}</p>`}).join('')}</article>`}
  <div class="rnav">${c>0?`<a class="btn2" href="#r/${w.id}/${c-1}.0">← ${secN(w)} ${c}</a>`:'<span></span>'}${c<L.length-1?`<a class="btn" href="#r/${w.id}/${c+1}.0">${secN(w)} ${c+2} →</a>`:`<span class="mono" style="align-self:center">— fin de ce qui est publié —</span>`}</div></div>
  <aside class="marg" aria-label="Notes dans la marge"><div class="marg-h"><div><b>Dans la marge</b><div class="mono">${lbl} · ${pl(cnt(N),'note')}</div></div>${bd?'':`<button class="lnk xs" data-act="sharep">Partager</button>`}</div><div class="marg-c">${N.map((x,j)=>nbx(x,j)).join('')||`<p class="sec serif" style="text-align:center;margin:18px 0;font-style:italic;font-size:16px">La marge est blanche. ${bd?'Choisissez une case':'Choisissez un paragraphe'}, puis écrivez la première note.</p>`}</div>
  ${rto?`<div class="mono" style="padding:8px 18px 0;display:flex;justify-content:space-between">Réponse à @${esc(rto.user)}<button class="lnk s" data-act="reply" data-id="">Annuler</button></div>`:''}<form class="addc" id="nf">${av(meU(),26)}<input id="ni" placeholder="${rto?`Répondre à @${esc(rto.user)}…`:'Écrire dans la marge…'}" aria-label="Votre note" maxlength="600"><button disabled>Noter</button></form></aside></div>`,
  bind(){$('#nf').onsubmit=e=>{e.preventDefault();const v=$('#ni').value.trim();if(!v)return;const r=S.rep;
    commit(()=>{const A=DB.notes[key]=DB.notes[key]||[];if(r!=null&&A[r]){A[r].r=A[r].r||[];A[r].r.push({id:uid(),by:ME,t:v,d:Date.now()});pushN(A[r].by,'reply',{w:w.id,sel:S.sel,t:v})}else{A.push({id:uid(),by:ME,t:v,d:Date.now(),r:[]});pushN(w.by,'note',{w:w.id,sel:S.sel,t:v})}});
    S.rep=null;rerender();toast(r!=null?'Réponse ajoutée':'Note ajoutée dans la marge')};if(S.rep!=null)$('#ni').focus()}}};

V.library=()=>{const T=[['cours','En cours'],['lire','À lire'],['lu','Lus']],sh=shelf(),L=DB.works.filter(w=>sh[w.id]===S.lt&&U(w.by));
  return `<div class="wrap n">${ph1('Votre pile','Bibliothèque')}<div class="stabs" role="tablist">${T.map(([v,l])=>`<button class="${S.lt===v?'on':''}" role="tab" aria-selected="${S.lt===v}" data-act="lt" data-id="${v}">${l} · ${DB.works.filter(w=>sh[w.id]===v).length}</button>`).join('')}</div>
  ${L.map(w=>`<div class="li"><a href="#w/${w.id}" class="lcv">${cover(w)}</a><a class="ut" href="#w/${w.id}"><span class="tt">${esc(w.t)}</span><span class="mono">${esc(w.a)}</span>${S.lt==='cours'?`<div class="bar"><i style="width:${prog(w)}%"></i></div><span class="mono">${secN(w)} ${(pos()[w.id]||0)+1} / ${w.s.length} · ${prog(w)} %</span>`:''}</a><a class="btn2 sm" href="#r/${w.id}">${S.lt==='cours'?'Reprendre':'Lire'}</a></div>`).join('')||empty('book','Rien sur cette pile',DB.works.length?'Ajoutez des œuvres depuis leur fiche, ou ouvrez une lecture.':'Les rayons sont encore vides : publiez la première œuvre.',`<a class="btn" href="#${DB.works.length?'explore':'create'}">${DB.works.length?'Parcourir les rayons':'Écrire'}</a>`)}</div>`};

V.clubs=()=>{const C=DB.clubs.filter(k=>wk(k.w)&&U(k.by)).sort((a,b)=>b.members.includes(ME)-a.members.includes(ME)||b.d-a.d);
  const form=S.cform&&DB.works.length?`<form id="cf" class="ff welcome" style="display:flex;flex-direction:column;gap:14px"><span class="kick">Nouveau cercle</span><label>Nom du cercle<input name="n" required maxlength="50" placeholder="Les Veilleurs"></label><label>Œuvre lue<select name="w">${DB.works.filter(w=>U(w.by)).map(w=>`<option value="${w.id}">${esc(w.t)} — ${esc(w.a)}</option>`).join('')}</select></label><label><span>Prochain rendez-vous <span class="opt">(facultatif)</span></span><input name="next" maxlength="80" placeholder="Jeudi 20 h · chapitres 1 à 3"></label><label><span>Question de la semaine <span class="opt">(facultatif)</span></span><input name="q" maxlength="160"></label><div class="row" style="justify-content:flex-end"><button type="button" class="btn2" data-act="cform">Annuler</button><button class="btn">Ouvrir le cercle</button></div></form>`:'';
  return{html:`<div class="wrap n">${ph1('Lire à plusieurs','Cercles',DB.works.length&&!S.cform?`<button class="btn" data-act="cform">${ic('users')}Nouveau cercle</button>`:'')}${form}
  ${C.map(k=>{const w=wk(k.w),M=k.members.filter(U),j=M.includes(ME),pc=prog(w),cr=U(k.by);return `<div class="club"><a href="#w/${w.id}" class="lcv">${cover(w)}</a><div class="ut"><span class="kick">${pl(M.length,'membre')} · ouvert par @${esc(cr.user)}</span><h3>${esc(k.n)}</h3><span class="sec">Lecture : <a href="#w/${w.id}" class="serif" style="font-style:italic;color:var(--ink)">${esc(w.t)}</a></span><div class="row"><span class="stack">${M.slice(0,6).map(id=>av(U(id),24)).join('')}</span><button class="lnk s" data-act="list" data-id="members:${k.id}">voir les membres</button></div>${j?`<div><div class="bar"><i style="width:${pc}%"></i></div><span class="mono">Votre avancement · ${pc} %</span></div>`:''}${k.next?`<span><span class="kick">Rendez-vous</span> ${esc(k.next)}</span>`:''}${k.q?`<div class="q">${esc(k.q)}</div>`:''}<div class="row" style="margin-top:4px"><button class="${j?'btn2':'btn'} sm" data-act="join" data-id="${k.id}">${j?'Quitter':'Rejoindre'}</button><a class="btn2 sm" href="#r/${w.id}">Lire</a>${k.by===ME?`<button class="btn2 sm" data-act="delclub" data-id="${k.id}">Fermer le cercle</button>`:''}</div></div></div>`}).join('')||(S.cform?'':empty('users','Aucun cercle pour l’instant',DB.works.length?'Ouvrez un cercle autour d’une œuvre : un rendez-vous, une question de la semaine, et chacun lit à son rythme.':'Un cercle se forme autour d’une œuvre. Commencez par en publier une.',DB.works.length?'<button class="btn" data-act="cform">Ouvrir un cercle</button>':'<a class="btn" href="#create">Écrire</a>'))}</div>`,
  bind(){const f=$('#cf');if(f)f.onsubmit=e=>{e.preventDefault();const F=f.elements,n=F.n.value.trim();if(!n)return toast('Donnez un nom au cercle');const w=wk(F.w.value);
    if(commit(()=>{DB.clubs.unshift({id:uid(),n,w:w.id,next:F.next.value.trim(),q:F.q.value.trim(),by:ME,d:Date.now(),members:[ME]})})){S.cform=false;rerender();toast('Cercle ouvert')}}}}};

const NTX={like:'a eu un coup de cœur pour votre publication.',comment:'a commenté :',follow:'vous lit désormais.',note:'a écrit dans la marge de',reply:'a répondu à votre note :',join:'a rejoint votre cercle',save:'a gardé votre publication.'};
V.notifs=()=>{const N=DB.notifs.filter(n=>n.to===ME&&U(n.from)).sort(byD),now=Date.now(),G=[['Aujourd’hui',864e5],['Cette semaine',6048e5],['Ce mois-ci',2592e6],['Plus tôt',Infinity]];let last='';
  const html=N.map(n=>{const u=U(n.from),g=G.find(x=>now-n.d<x[1])[0],p=pst(n.p),w=wk(n.w),k=DB.clubs.find(x=>x.id===n.k);let t=NTX[n.type]||'',href=`#u/${u.user}`,right='';
    if(n.type==='comment'||n.type==='reply')t+=` <q>${fmt(n.t)}</q>`;if(n.type==='note')t+=` <i>${esc(w?.t||'')}</i> : <q>${fmt(n.t)}</q>`;if(n.type==='join')t+=` <i>${esc(k?.n||'')}</i>.`;
    if(p&&ok(p)){href='#p/'+p.id;const pw=wk(p.w);right=pw?`<a class="lcv" style="width:34px;height:51px" href="${href}">${cover(pw)}</a>`:''}
    else if(w&&n.sel){href=`#r/${w.id}/${n.sel}`;right=`<a class="lcv" style="width:34px;height:51px" href="${href}">${cover(w)}</a>`}
    else if(n.type==='join')href='#clubs';else if(n.type==='follow')right=fbtn(u.id);
    const h=g!==last?`<div class="ng">${g}</div>`:'';last=g;
    return `${h}<div class="letter ${n.read?'':'new'}"><a href="#u/${u.user}">${av(u,40)}</a><a class="nt" href="${href}"><b>${esc(u.name)}</b> ${t} <span class="mono">· ${short(n.d)}</span></a>${right}</div>`}).join('');
  if(N.some(n=>!n.read))setTimeout(()=>{commit(()=>N.forEach(n=>n.read=true));$$('.nbdg').forEach(d=>d.remove())},1200);
  return `<div class="wrap n">${ph1('Ce qu’on vous a écrit','Courrier')}${html||empty('mail','Boîte aux lettres vide','Coups de cœur, commentaires, notes dans la marge de vos œuvres, nouveaux lecteurs : tout arrive ici.')}</div>`};

V.settings=()=>{const u=meU(),th=(()=>{try{return localStorage.getItem('libris-theme')||'auto'}catch(e){return'auto'}})();
  return{html:`<div class="wrap n">${ph1('Votre carte de lecteur','Paramètres')}<div class="set">
  <div class="avrow">${av(u,60)}<div class="ut"><b>${esc(u.name)}</b><span class="mono">@${esc(u.user)}</span></div><label class="btn sm" style="cursor:pointer">Changer la photo<input type="file" id="avf" accept="image/*" hidden></label>${u.av?'<button class="btn2 sm" data-act="rmav">Retirer</button>':''}</div>
  <form id="pf" class="ff set"><label>Nom ou nom de plume<input name="name" required maxlength="40" value="${esc(u.name)}"></label><label>Nom d’utilisateur<input name="user" required maxlength="30" value="${esc(u.user)}" autocapitalize="off"></label><label>Présentation<textarea name="bio" rows="3" maxlength="150" placeholder="Quelques mots sur vous, ce que vous écrivez, ce que vous lisez…">${esc(u.bio)}</textarea></label><span class="cnt mono" id="bc">${u.bio.length} / 150</span><label>Adresse e-mail<input name="email" type="email" required value="${esc(F?F.auth.currentUser?.email||'':u.email)}"${F?' readonly title="Adresse de connexion Firebase"':''}></label><div><button class="btn">Enregistrer</button></div></form>
  <h2>Mot de passe</h2><form id="pw" class="ff set"><label>Mot de passe actuel<input name="o" type="password" required autocomplete="current-password"></label><label>Nouveau mot de passe<input name="n" type="password" required autocomplete="new-password"></label><div><button class="btn2">Changer le mot de passe</button></div></form>
  <h2>Apparence</h2><div><div class="seg" role="group" aria-label="Thème">${[['auto','Automatique'],['light','Papier'],['dark','Nuit d’encre']].map(([v,l])=>`<button class="${th===v?'on':''}" data-act="theme" data-id="${v}">${l}</button>`).join('')}</div></div>
  <h2>Compte</h2><div class="row"><button class="btn2" data-act="logout">Se déconnecter</button><button class="btn2" style="color:var(--red)" data-act="delacc">Supprimer ma carte</button></div></div></div>`,
  bind(){const f=$('#pf');f.elements.bio.oninput=e=>$('#bc').textContent=e.target.value.length+' / 150';
    f.onsubmit=e=>{e.preventDefault();const Fm=f.elements,user=Fm.user.value.trim().toLowerCase().replace(/^@/,''),email=Fm.email.value.trim().toLowerCase(),name=Fm.name.value.trim();
      if(!name)return toast('Le nom ne peut pas être vide');if(!/^[a-z0-9._]{3,30}$/.test(user))return toast('Nom d’utilisateur : 3 à 30 caractères, minuscules, chiffres, . et _');
      if(user!==u.user&&byName(user))return toast('Ce nom d’utilisateur est déjà pris');if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))return toast('Adresse e-mail invalide');
      if(!F&&email!==u.email&&Object.values(DB.users).some(x=>x.email===email))return toast('Cette adresse e-mail est déjà utilisée');
      if(commit(()=>Object.assign(u,{name,user,bio:Fm.bio.value.trim()},F?{}:{email}))){toast('Carte mise à jour');location.hash='u/'+u.user}};
    $('#pw').onsubmit=async e=>{e.preventDefault();const Fm=e.target.elements;if(Fm.n.value.length<6)return toast('Le nouveau mot de passe doit faire 6 caractères minimum');
    if(F){try{const cu=F.auth.currentUser;await F.reauthenticateWithCredential(cu,F.EmailAuthProvider.credential(cu.email,Fm.o.value));await F.updatePassword(cu,Fm.n.value);e.target.reset();toast('Mot de passe modifié')}catch(x){toast(x.code==='auth/invalid-credential'||x.code==='auth/wrong-password'?'Mot de passe actuel incorrect':fbMsg(x))}return}
    if(await hash(u.salt+':'+Fm.o.value)!==u.pass)return toast('Mot de passe actuel incorrect');const salt=uid(),pass=await hash(salt+':'+Fm.n.value);if(commit(()=>Object.assign(u,{salt,pass}))){e.target.reset();toast('Mot de passe modifié')}};
    $('#avf').onchange=async e=>{const x=e.target.files[0];if(!x)return;try{toast('Envoi de la photo…');const [d]=await storeImgs([await shrink(x,320,true)]),old=u.av;if(commit(()=>{u.av=d})){dropImgs([old]);rerender();toast('Photo mise à jour')}}catch(er){toast('Image illisible')}}}}};

/* ============ Fenêtres : publication, création, menus ============ */
function openOv(html){const o=$('#ov');o.innerHTML=`<div class="ov-b" role="dialog" aria-modal="true">${html}</div>`;o.hidden=false;document.body.classList.add('lock')}
function closeOv(){const o=$('#ov');if(o.hidden)return;o.hidden=true;o.innerHTML='';if($('#sheet').hidden)document.body.classList.remove('lock')}
function sheet(html,cls='sh'){const s=$('#sheet');s.innerHTML=`<div class="ov-b" role="dialog" aria-modal="true"><div class="${cls}">${html}</div></div>`;s.hidden=false;document.body.classList.add('lock')}
function closeSheet(){const s=$('#sheet');s.hidden=true;s.innerHTML='';S.list=null;if($('#ov').hidden)document.body.classList.remove('lock')}
function leaveOv(){if(OVR[(location.hash.slice(1)||'').split('/')[0]])location.hash=S.base||'feed';else closeOv()}

const OVR={};
OVR.p=id=>{const p=pst(id);if(!p||!ok(p)){openOv(`<div class="pm"><div class="pm-top"><b>Publication</b><button class="ib" data-act="close" aria-label="Fermer">${ic('close')}</button></div><div class="pm-sc">${empty('grid','Publication introuvable','Elle a peut-être été retirée.')}</div></div>`);return}
  const C=coms(p.id),L=likes(p.id).map(U).filter(Boolean);
  const cm=c=>{const x=U(c.by);return x?`<div class="cm"><a href="#u/${x.user}">${av(x,32)}</a><div><a href="#u/${x.user}"><b>${esc(x.name)}</b></a> <span class="mono">@${esc(x.user)}</span><div>${fmt(c.t)}</div><div class="mono xs"><span>${short(c.d)}</span>${c.by===ME||p.by===ME?`<button class="lnk s" data-act="delc" data-id="${p.id}:${c.id}">Supprimer</button>`:''}</div></div></div>`:''};
  openOv(`<div class="pm"><div class="pm-top"><b>${kindOf(p)}</b><button class="ib" data-act="close" aria-label="Fermer">${ic('close')}</button></div><div class="pm-sc">${card(p,1)}
  ${L.length?`<div class="row" style="margin:-6px 0 18px"><span class="stack">${L.slice(0,6).map(u=>av(u,22)).join('')}</span><button class="lnk s" data-act="list" data-id="likes:${p.id}">${pl(L.length,'coup de cœur','coups de cœur')}</button></div>`:''}
  <div class="pm-c"><h4 class="kick">${C.length?pl(C.length,'commentaire'):'Aucun commentaire pour l’instant'}</h4>${C.map(cm).join('')}</div></div><form class="addc" data-pid="${p.id}">${av(meU(),26)}<input aria-label="Ajouter un commentaire" placeholder="Un mot dans la marge…" maxlength="500"><button disabled>Publier</button></form></div>`);
  const sc=$('#ov .pm-sc');if(S.scrollC){sc.scrollTop=sc.scrollHeight;S.scrollC=false}};

let D=null;
const dw=()=>({t:D.t||'Votre titre',a:D.a||meU().name,g:D.kind==='bd'?'BD':D.g,fmt:D.fmt,cv:{p:D.p,m:D.m}});
const shrink=(f,max=1000,sq)=>new Promise((res,rej)=>{const u=URL.createObjectURL(f),i=new Image();i.onerror=()=>{URL.revokeObjectURL(u);rej()};i.onload=()=>{const c=document.createElement('canvas'),x=c.getContext('2d');let sx=0,sy=0,sw=i.width,sh=i.height;if(sq){const m=Math.min(sw,sh);sx=(sw-m)/2;sy=(sh-m)/2;sw=sh=m}const k=Math.min(1,max/sw,(sq?max:1500)/sh);c.width=Math.round(sw*k);c.height=Math.round(sh*k);x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.drawImage(i,sx,sy,sw,sh,0,0,c.width,c.height);URL.revokeObjectURL(u);res(c.toDataURL('image/jpeg',.8))};i.src=u});
const DF=['t','a','g','fmt','syn','st','tx','cap','q','w'];
OVR.create=(step,wid)=>{const add=step==='add',w=add?wk(wid):null;
  if(add&&(!w||w.by!==ME)){leaveOv();return}
  if(!['text','bd','quote','add'].includes(step)){D=null;openOv(`<div class="cr sm"><div class="cr-h"><span style="width:38px"></span><b>Que voulez-vous écrire ?</b><button class="ib" data-act="close" aria-label="Fermer">${ic('close')}</button></div><div class="ch3"><a class="cho" href="#create/text">${ic('text')}<b>Un texte</b><span>Roman en feuilleton, nouvelle, poème, lettre.</span></a><a class="cho" href="#create/bd">${ic('image')}<b>Une BD</b><span>Une planche, une image par case.</span></a><a class="cho" href="#create/quote">${ic('quote')}<b>Un extrait</b><span>Une phrase, un vers, une note de lecture.</span></a></div></div>`);return}
  const kind=add?w.kind:step==='bd'?'bd':step==='quote'?'quote':'prose',k=add?'add'+wid:step;
  if(!D||D.k!==k)D={k,kind,t:'',a:meU().name,g:'Romans',fmt:'',syn:'',p:Math.floor(Math.random()*PAL.length),m:'lines',st:'',tx:'',im:[],cap:'',q:'',w:''};
  const bd=kind==='bd',title=add?`${w.kind==='bd'?'Planche':'Chapitre'} ${w.s.length+1}`:kind==='quote'?'Nouvel extrait':bd?'Nouvelle BD':'Nouveau texte';
  const thg=D.im.length?`<div class="thg">${D.im.map((s,i)=>`<div class="th"><img src="${s}" alt="Case ${i+1}"><div class="thb"><button type="button" data-act="mvimg" data-id="${i}:-1" aria-label="Déplacer avant">‹</button><button type="button" data-act="rmimg" data-id="${i}" aria-label="Retirer la case ${i+1}">×</button><button type="button" data-act="mvimg" data-id="${i}:1" aria-label="Déplacer après">›</button></div></div>`).join('')}<label class="thadd" aria-label="Ajouter des cases">+<input type="file" class="imf" accept="image/*" multiple hidden></label></div>`:'';
  let pv;
  if(bd)pv=`<div class="cr-pv">${D.im.length?`<img src="${D.im[0]}" alt="Première case" style="max-width:100%;max-height:100%">${thg}`:`<label class="dz" id="dz">${ic('image')}<span>Glissez ici les cases de votre planche</span><span class="btn sm">Choisir des images</span><input type="file" class="imf" accept="image/*" multiple hidden></label>`}</div>`;
  else if(kind==='quote')pv=`<div class="cr-pv"><blockquote class="fq"><span class="qm">«</span><p id="qpv">${esc(D.q||'Votre extrait…')}</p></blockquote></div>`;
  else pv=`<div class="cr-pv"><div class="cf" id="cvp">${cover(add?w:dw())}</div></div>`;
  const meta=add||kind==='quote'?'':`<label>Titre<input name="t" maxlength="80" value="${esc(D.t)}" placeholder="Le titre de l’œuvre"></label><label>Auteur·e<input name="a" maxlength="60" value="${esc(D.a)}"></label><div class="r2">${bd?'':`<label>Genre<select name="g">${GEN.map(g=>`<option ${D.g===g?'selected':''}>${g}</option>`).join('')}</select></label>`}<label><span>Format <span class="opt">(facultatif)</span></span><input name="fmt" maxlength="30" placeholder="${bd?'Planche à planche':'Feuilleton…'}" value="${esc(D.fmt)}"></label></div><label><span>Résumé <span class="opt">(facultatif)</span></span><textarea name="syn" rows="3" maxlength="400">${esc(D.syn)}</textarea></label><label>Couverture</label><div class="sw" style="margin-top:-8px">${PAL.map((p,i)=>`<button type="button" class="swc ${D.p===i?'on':''}" data-act="pal" data-id="${i}" style="background:${p[0]};border-color:${p[2]}" aria-label="Couleur ${i+1}"></button>`).join('')}</div><div class="chips">${Object.keys(MOT).map(m=>`<button type="button" class="chip ${D.m===m?'on':''}" data-act="mot" data-id="${m}">${MOTN[m]}</button>`).join('')}</div>`;
  const body=kind==='quote'?`<label>Extrait<textarea name="q" class="tx" rows="6" maxlength="800" placeholder="Une phrase, un vers, une remarque…" style="min-height:150px">${esc(D.q)}</textarea></label><label><span>Œuvre liée <span class="opt">(facultatif)</span></span><select name="w"><option value="">Aucune</option>${DB.works.filter(x=>U(x.by)).map(x=>`<option value="${x.id}" ${D.w===x.id?'selected':''}>${esc(x.t)} — ${esc(x.a)}</option>`).join('')}</select></label>`
    :`<label><span>Titre ${bd?'de la planche':'du chapitre'} <span class="opt">(facultatif)</span></span><input name="st" maxlength="80" value="${esc(D.st)}"></label>${bd?'':`<label>Texte<textarea name="tx" class="tx" rows="12" placeholder="Laissez une ligne vide entre deux paragraphes : chacun pourra être annoté dans la marge.">${esc(D.tx)}</textarea></label>`}`;
  openOv(`<div class="cr"><div class="cr-h"><a class="ib" href="${add?'#w/'+w.id:'#create'}" aria-label="Retour">${ic('back')}</a><b>${title}</b><button class="btn sm" form="crf">Publier</button></div><div class="cr-b">${pv}<form class="cr-f" id="crf" novalidate>${add?`<span class="kick">${esc(w.t)}</span>`:''}${meta}${body}<label><span>Mot de l’auteur <span class="opt">(facultatif)</span></span><textarea name="cap" rows="2" maxlength="300" placeholder="Quelques mots pour présenter… #mots-clés @plumes">${esc(D.cap)}</textarea></label></form></div></div>`);
  const f=$('#crf'),sync=()=>{for(const n of DF)if(f.elements[n])D[n]=f.elements[n].value};
  f.oninput=()=>{sync();const c=$('#cvp');if(c&&!add)c.innerHTML=cover(dw());const q=$('#qpv');if(q)q.textContent=D.q||'Votre extrait…'};
  const addF=async F=>{sync();F=[...F].filter(x=>x.type.startsWith('image/'));if(!F.length)return;toast('Préparation des images…');for(const x of F){try{D.im.push(await shrink(x))}catch(e){toast('Image illisible : '+x.name)}}OVR.create(step,wid)};
  $$('.imf').forEach(i=>i.onchange=()=>addF(i.files));
  const dz=$('#dz');if(dz){dz.ondragover=e=>{e.preventDefault();dz.classList.add('on')};dz.ondragleave=()=>dz.classList.remove('on');dz.ondrop=e=>{e.preventDefault();dz.classList.remove('on');addF(e.dataTransfer.files)}}
  f.onsubmit=async e=>{e.preventDefault();sync();const now=Date.now(),cap=D.cap.trim();
    if(kind==='quote'){const q=D.q.trim();if(!q)return toast('Écrivez votre extrait');const id=uid(),ow=wk(D.w);if(commit(()=>{DB.posts.unshift({id,type:'quote',by:ME,q,w:ow?ow.id:'',sel:ow?(D.sel||'0.0'):'',cap,d:now})})){D=null;S.base='u/'+meU().user;lastBase='';location.hash='p/'+id;toast('Extrait publié')}return}
    let b;if(bd){if(!D.im.length)return toast('Ajoutez au moins une case');if(!add&&!D.t.trim())return toast('Donnez un titre à votre œuvre');const pb=$('.cr-h .btn');if(pb.disabled)return;pb.disabled=true;if(F)toast('Envoi des cases…');try{b=await storeImgs(D.im.slice())}catch(x){pb.disabled=false;return fbErr(x)}}else{b=D.tx.replace(/\r/g,'').split(/\n[ \t]*\n/).map(x=>x.replace(/^\n+|\s+$/g,'')).filter(x=>x.trim());if(!b.length)return toast('Écrivez au moins un paragraphe')}
    const sec={t:D.st.trim(),b},pid=uid();
    if(add){if(commit(()=>{w.s.push(sec);w.u=now;DB.posts.unshift({id:pid,type:'work',by:ME,w:w.id,sec:w.s.length-1,cap,d:now})})){D=null;S.base='w/'+w.id;lastBase='';location.hash='p/'+pid;toast(`${secN(w)} publié${bd?'e':''}`)}return}
    if(!D.t.trim())return toast('Donnez un titre à votre œuvre');
    const id=uid();if(commit(()=>{DB.works.unshift({id,kind,t:D.t.trim(),a:D.a.trim()||meU().name,by:ME,g:bd?'BD':D.g,fmt:D.fmt.trim(),syn:D.syn.trim(),cv:{p:D.p,m:D.m},d:now,s:[sec]});DB.posts.unshift({id:pid,type:'work',by:ME,w:id,sec:0,cap,d:now})})){D=null;S.base='u/'+meU().user;lastBase='';location.hash='p/'+pid;toast('Œuvre publiée')}}};

/* ============ Routage ============ */
const S={base:'feed',ptab:{},lt:'cours',fs:1,sel:'0.0',selW:'',rep:null,cform:false,scrollC:false,list:null};
let lastBase='';
const TITLES={feed:'Le fil',search:'Chercher',explore:'Rayons',library:'Bibliothèque',clubs:'Cercles',notifs:'Courrier',settings:'Paramètres'};
function renderBase(h){const [r,...a]=h.split('/'),v=V[r]?r:'feed',o=V[v](...a),x=typeof o==='string'?{html:o}:o;
  $('#main').innerHTML=x.html;x.bind?.();shell(v==='u'?'u/'+a[0]:v);
  document.title=(TITLES[v]||(v==='u'?'@'+a[0]:wk(a[0])?.t)||'libris')+' · libris';lastBase=h}
function route(){
  if(FBC&&!READY)return;const h=location.hash.slice(1)||'feed',r=h.split('/')[0];
  if(!ME||!U(ME)){ME=null;if(r!=='signup'&&r!=='login'){location.replace('#login');return}renderAuth(r);return}
  if(r==='login'||r==='signup'){location.replace('#feed');return}
  $('#auth').hidden=true;$('#auth').innerHTML='';$('#app').hidden=false;closeSheet();
  if(OVR[r]){if(lastBase!==S.base)renderBase(S.base);shell(r==='create'?'create':(S.base.startsWith('u/')?S.base:S.base.split('/')[0]));OVR[r](...h.split('/').slice(1));return}
  closeOv();if(S.base!==h){S.rep=null;S.cform=false}S.base=h;renderBase(h)}
function rerender(){if(!ME)return route();const y=scrollY;renderBase(S.base);scrollTo(0,y);const r=(location.hash.slice(1)||'').split('/');if(r[0]==='p'&&!$('#ov').hidden)OVR.p(r[1]);if(S.list&&!$('#sheet').hidden)A.list(S.list)}
addEventListener('hashchange',()=>{const r=(location.hash.slice(1)||'').split('/')[0],wasOv=!$('#ov').hidden;route();if(!OVR[r]&&!wasOv)scrollTo(0,0)});
addEventListener('storage',e=>{if(F)return;if(e.key===KEY){DB=load();if(ME&&!U(ME))logout();else if(ME)rerender()}if(e.key===SK){const s=localStorage.getItem(SK);ME=s&&DB.users[s]?s:null;lastBase='';route()}});
let rz,wasMob=mob();addEventListener('resize',()=>{clearTimeout(rz);rz=setTimeout(()=>{if(mob()!==wasMob){wasMob=mob();if(ME)rerender()}},200)});

/* ============ Actions ============ */
function updP(id){const p=pst(id);if(!p)return;$$(`[data-pact="${id}"]`).forEach(e=>e.innerHTML=pact(p))}
function like(id,force){const p=pst(id);if(!p)return;const L=DB.likes[id]=likes(id),i=L.indexOf(ME);if(i>=0&&force)return;commit(()=>{if(i>=0)L.splice(i,1);else{L.push(ME);pushN(p.by,'like',{p:id})}});updP(id)}
function follow(id){if(!U(id)||id===ME)return;commit(()=>{const F=DB.follows[ME]=DB.follows[ME]||[],i=F.indexOf(id);if(i>=0)F.splice(i,1);else{F.push(id);pushN(id,'follow')}})}
function copyLink(h){const url=location.href.split('#')[0]+'#'+h;(navigator.clipboard?navigator.clipboard.writeText(url):Promise.reject()).then(()=>toast('Lien copié'),()=>toast(url))}
function delAccount(fb){commit(()=>{const id=ME,W=DB.works.filter(w=>w.by===id).map(w=>w.id),P=DB.posts.filter(p=>p.by===id||W.includes(p.w)).map(p=>p.id);delete DB.users[id];DB.works=DB.works.filter(w=>w.by!==id);DB.posts=DB.posts.filter(p=>!P.includes(p.id));P.forEach(p=>{delete DB.comments[p];delete DB.likes[p]});delete DB.follows[id];if(!fb)Object.values(DB.follows).forEach(X=>{const i=X.indexOf(id);if(i>=0)X.splice(i,1)});Object.values(DB.likes).forEach(L=>{const i=L.indexOf(id);if(i>=0)L.splice(i,1)});delete DB.saves[id];for(const k in DB.comments)DB.comments[k]=DB.comments[k].filter(c=>c.by!==id);for(const k in DB.notes){if(W.some(w=>k.startsWith(w+':'))){delete DB.notes[k];continue}DB.notes[k]=DB.notes[k].filter(n=>n.by!==id);DB.notes[k].forEach(n=>n.r=(n.r||[]).filter(r=>r.by!==id))}DB.clubs=DB.clubs.filter(k=>k.by!==id&&!W.includes(k.w));DB.clubs.forEach(k=>k.members=k.members.filter(m=>m!==id));DB.notifs=DB.notifs.filter(n=>n.to!==id&&n.from!==id);delete DB.shelf[id];delete DB.pos[id]});if(fb){toast('Carte supprimée');return}logout();toast('Carte supprimée')}
const confirmSheet=(title,txt,label,act,id)=>sheet(`<div class="sht"><b>${title}</b><p>${txt}</p></div><button class="shi r" data-act="${act}" data-id="${id||''}">${label}</button><button class="shi" data-act="sclose">Annuler</button>`);
const A={
  close:()=>leaveOv(),sclose:()=>closeSheet(),
  showpw:(_,b)=>{const i=b.parentNode.querySelector('input');i.type=i.type==='password'?'text':'password';b.textContent=i.type==='password'?'afficher':'masquer'},
  like:id=>like(id),
  save:id=>{const p=pst(id);if(!p)return;commit(()=>{const L=DB.saves[ME]=saves(),i=L.indexOf(id);if(i>=0)L.splice(i,1);else{L.push(id);pushN(p.by,'save',{p:id})}});updP(id);toast(saves().includes(id)?'Gardé dans votre ex-libris':'Retiré des publications gardées')},
  share:id=>{copyLink('p/'+id);closeSheet()},
  follow:id=>{follow(id);rerender()},
  more:id=>{const p=pst(id);if(!p)return;const w=wk(p.w);sheet((p.by===ME?`<button class="shi r" data-act="delpost" data-id="${id}">Retirer la publication</button>`:`<button class="shi ${isF(p.by)?'r':'a'}" data-act="sfollow" data-id="${p.by}">${isF(p.by)?'Ne plus suivre':'Suivre'} @${esc(U(p.by).user)}</button>`)+lnk('#p/'+id,'Ouvrir la publication')+(w?lnk('#w/'+w.id,'Fiche de l’œuvre'):'')+`<button class="shi" data-act="share" data-id="${id}">Copier le lien</button><button class="shi" data-act="sclose">Annuler</button>`)},
  umore:id=>{const u=U(id);sheet(`<button class="shi" data-act="ulink" data-id="${u.user}">Copier le lien de l’ex-libris</button><button class="shi" data-act="sclose">Annuler</button>`)},
  ulink:n=>{copyLink('u/'+n);closeSheet()},
  sfollow:id=>{follow(id);closeSheet();rerender()},
  delpost:id=>confirmSheet('Retirer la publication ?','Elle disparaîtra du fil et de votre profil, avec ses commentaires. L’œuvre elle-même reste en place.','Retirer','delpost2',id),
  delpost2:id=>{commit(()=>{DB.posts=DB.posts.filter(p=>p.id!==id);delete DB.comments[id];delete DB.likes[id]});closeSheet();if(location.hash==='#p/'+id)leaveOv();else rerender();toast('Publication retirée')},
  delwork:id=>confirmSheet('Retirer l’œuvre ?','Ses chapitres ou planches, ses publications, ses notes et ses cercles seront supprimés.','Retirer l’œuvre','delwork2',id),
  delwork2:id=>{const ww=wk(id);if(ww&&ww.kind==='bd')dropImgs(ww.s.flatMap(x=>x.b));commit(()=>{const P=DB.posts.filter(p=>p.w===id).map(p=>p.id);DB.works=DB.works.filter(w=>w.id!==id);DB.posts=DB.posts.filter(p=>p.w!==id);P.forEach(p=>{delete DB.comments[p];delete DB.likes[p]});for(const k in DB.notes)if(k.startsWith(id+':'))delete DB.notes[k];DB.clubs=DB.clubs.filter(k=>k.w!==id);Object.values(DB.shelf).forEach(s=>delete s[id])});closeSheet();location.hash='u/'+meU().user;toast('Œuvre retirée')},
  delc:x=>{const [p,c]=x.split(':');commit(()=>{DB.comments[p]=coms(p).filter(k=>k.id!==c)});rerender()},
  list:x=>{const [t,id]=x.split(':');let ids,ti;if(t==='likes'){ids=likes(id);ti='Coups de cœur'}else if(t==='followers'){ids=followers(id);ti='Lecteurs'}else if(t==='following'){ids=fol(id);ti='Plumes suivies'}else{ids=DB.clubs.find(k=>k.id===id)?.members||[];ti='Membres du cercle'}
    sheet(`<h3>${ti}<button class="ib" data-act="sclose" aria-label="Fermer">${ic('close')}</button></h3><div class="lb">${ids.map(U).filter(Boolean).map(u=>urow(u,fbtn(u.id))).join('')||'<p class="sec serif" style="text-align:center;padding:24px 0;font-style:italic">Personne pour l’instant.</p>'}</div>`,'lst');S.list=x},
  menu:()=>{let th='auto';try{th=localStorage.getItem('libris-theme')||'auto'}catch(e){}const dark=th==='dark'||(th==='auto'&&matchMedia('(prefers-color-scheme: dark)').matches);sheet(lnk('#u/'+meU().user,'Mon ex-libris')+lnk('#settings','Paramètres')+`<button class="shi" data-act="theme" data-id="${dark?'light':'dark'}">${dark?'Passer en mode papier':'Passer en mode nuit d’encre'}</button><button class="shi r" data-act="logout">Se déconnecter</button><button class="shi" data-act="sclose">Annuler</button>`)},
  theme:v=>{try{localStorage.setItem('libris-theme',v)}catch(e){}document.documentElement.dataset.theme=v;closeSheet();if(location.hash==='#settings')rerender()},
  logout:()=>{closeSheet();logout()},
  delacc:()=>{sheet(`<div class="sht"><b>Supprimer votre carte ?</b><p>Votre ex-libris, vos œuvres, vos publications, vos notes et vos commentaires seront définitivement supprimés.</p>${F?'<div class="ff" style="margin-top:14px;text-align:left"><label>Mot de passe<input id="dpw" type="password" autocomplete="current-password"></label></div>':''}</div><button class="shi r" data-act="delacc2">Supprimer définitivement</button><button class="shi" data-act="sclose">Annuler</button>`)},
  delacc2:async()=>{if(F){const cu=F.auth.currentUser,pw=$('#dpw')?.value||'';try{await F.reauthenticateWithCredential(cu,F.EmailAuthProvider.credential(cu.email,pw))}catch(x){return toast(x.code==='auth/invalid-credential'||x.code==='auth/wrong-password'||x.code==='auth/missing-password'?'Mot de passe incorrect':fbMsg(x))}closeSheet();const W=DB.works.filter(w=>w.by===ME);dropImgs([meU()?.av,...W.filter(w=>w.kind==='bd').flatMap(w=>w.s.flatMap(x=>x.b))]);delAccount(true);try{await F.deleteUser(cu)}catch(x){fbErr(x)}return}closeSheet();delAccount()},
  rmav:()=>{const old=meU().av;commit(()=>{meU().av=''});dropImgs([old]);rerender()},
  ptab:x=>{const [u,t]=x.split(':');S.ptab[u]=t;rerender()},
  lt:v=>{S.lt=v;rerender()},
  shelf:x=>{const [w,v]=x.split(':');commit(()=>{const s=shelf();s[w]===v?delete s[w]:s[w]=v});rerender()},
  join:id=>{const k=DB.clubs.find(x=>x.id===id);if(!k)return;commit(()=>{const i=k.members.indexOf(ME);if(i>=0)k.members.splice(i,1);else{k.members.push(ME);pushN(k.by,'join',{k:k.id})}});rerender();toast(k.members.includes(ME)?'Vous avez rejoint le cercle':'Vous avez quitté le cercle')},
  delclub:id=>confirmSheet('Fermer le cercle ?','Ses membres ne le verront plus.','Fermer le cercle','delclub2',id),
  delclub2:id=>{commit(()=>{DB.clubs=DB.clubs.filter(k=>k.id!==id)});closeSheet();rerender()},
  cform:()=>{S.cform=!S.cform;rerender()},
  fs:d=>{S.fs=Math.max(0,Math.min(3,S.fs+ +d));rerender()},
  sel:k=>{S.sel=k;S.rep=null;rerender();if(mob())$('.marg')?.scrollIntoView({behavior:'smooth',block:'start'})},
  reply:j=>{S.rep=j===''?null:+j;rerender()},
  delnote:x=>{const [key,ix]=x.split('|'),[a,b]=ix.split('.').map(Number);commit(()=>{const L=DB.notes[key];if(!L)return;if(b==null||isNaN(b))L.splice(a,1);else L[a]?.r?.splice(b,1)});S.rep=null;rerender()},
  sharep:()=>{const w=wk(S.selW),[c,k]=S.sel.split('.').map(Number),t=w?.s[c]?.b[k];if(!t)return;D={k:'quote',kind:'quote',q:t.length>800?t.slice(0,800)+'…':t,w:w.id,sel:S.sel,cap:'',t:'',a:'',g:'',fmt:'',syn:'',p:0,m:'lines',st:'',tx:'',im:[]};location.hash='create/quote'},
  pal:i=>{D.p=+i;reCreate()},mot:m=>{D.m=m;reCreate()},
  rmimg:i=>{D.im.splice(+i,1);reCreate()},
  mvimg:x=>{const [i,d]=x.split(':').map(Number),j=i+d;if(j<0||j>=D.im.length)return;[D.im[i],D.im[j]]=[D.im[j],D.im[i]];reCreate()}
};
function reCreate(){const f=$('#crf');if(f)for(const n of DF)if(f.elements[n])D[n]=f.elements[n].value;const h=location.hash.slice(1).split('/');OVR.create(h[1],h[2])}
document.addEventListener('click',e=>{
  const t=e.target;if(t===$('#ov')){leaveOv();return}if(t===$('#sheet')){closeSheet();return}
  if(t.closest('#sheet a[href]'))closeSheet();
  const a=t.closest('[data-act]');if(a&&A[a.dataset.act]){e.preventDefault();A[a.dataset.act](a.dataset.id,a)}});
document.addEventListener('dblclick',e=>{const fb=e.target.closest('.fiche .fb');if(!fb)return;e.preventDefault();const f=fb.closest('.fiche'),id=f.dataset.pid;like(id,true);const r=f.getBoundingClientRect(),p=document.createElement('span');p.className='pop';p.innerHTML=ic('heart',1);p.style.left=(e.clientX-r.left)+'px';p.style.top=(e.clientY-r.top)+'px';f.appendChild(p);setTimeout(()=>p.remove(),900)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){if(!$('#sheet').hidden)closeSheet();else if(!$('#ov').hidden)leaveOv()}
  if((e.key==='Enter'||e.key===' ')&&e.target.matches('.par[data-act]')){e.preventDefault();A.sel(e.target.dataset.id)}});
document.addEventListener('input',e=>{const f=e.target.closest('.addc');if(f)$('button',f).disabled=!e.target.value.trim()});
document.addEventListener('submit',e=>{const f=e.target;if(!f.matches('.addc[data-pid]'))return;e.preventDefault();const id=f.dataset.pid,p=pst(id),v=$('input',f).value.trim();if(!v||!p)return;
  if(!commit(()=>{(DB.comments[id]=coms(id)).push({id:uid(),by:ME,t:v,d:Date.now()});pushN(p.by,'comment',{p:id,t:v})}))return;
  if(f.closest('#ov')){S.scrollC=true;OVR.p(id);$$(`#main .fiche[data-pid="${id}"]`).forEach(a=>a.outerHTML=card(p))}else{const art=f.closest('.fiche');if(art)art.outerHTML=card(p);toast('Commentaire publié')}});
if(FBC)fbBoot();else route();
