const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const IC={feed:'M3 10.5L12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z',explore:'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM21 21l-4.35-4.35',write:'M12 5v14M5 12h14',clubs:'M16 11a3 3 0 1 0-6 0 3 3 0 0 0 6 0zM5 20a7 7 0 0 1 14 0',activity:'M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9M13.7 21a2 2 0 0 1-3.4 0',library:'M4 19.5A2.5 2.5 0 0 1 6.5 17H20M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z',profile:'M12 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM4 20a8 8 0 0 1 16 0',heart:'M12 21s-7-4.6-9.3-9C.9 8.4 3.4 4.5 7.4 4.5c2.1 0 3.7 1.1 4.6 2.5.9-1.4 2.5-2.5 4.6-2.5 4 0 6.5 3.9 4.7 7.5-2.3 4.4-9.3 9-9.3 9z',comment:'M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z',save:'M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z',pen:'M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z'};
const ic=n=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${IC[n]}"/></svg>`;

/* Couvertures générées à partir du titre, de l'auteur et du choix couleur + motif */
const PAL=[['#F4EFE6','#1C1B18','#B9382C'],['#2A343D','#FAF8F5','#E3C391'],['#E7DFD1','#223648','#B9382C'],['#EFEAE0','#1C1B18','#3B4954'],['#1E242B','#FAF8F5','#E3C391'],['#264236','#F4EFE6','#E3C391']];
const MOT={garden:'<rect x="26" y="134" width="148" height="108" fill="#264236"/><circle cx="136" cy="166" r="16" fill="#E8DFC8" opacity=".9"/><path d="M26 242Q76 205 126 232T174 218V242Z" fill="#192C24"/>',windows:'<rect x="26" y="136" width="148" height="102" fill="#FAF8F5"/><rect x="34" y="144" width="64" height="40" fill="#3B4954"/><rect x="104" y="144" width="62" height="40" fill="#B9382C" opacity=".85"/><rect x="34" y="190" width="132" height="40" fill="#222A31"/>',waves:'<path d="M26 160C64 144 136 176 174 160M26 178C64 162 136 194 174 178" stroke="#223648" stroke-width="2" fill="none"/><path d="M26 196C64 180 136 212 174 196" stroke="#B9382C" stroke-width="2" fill="none"/>',lines:'<line x1="26" y1="160" x2="174" y2="160" stroke="#1C1B18" opacity=".6"/><line x1="26" y1="182" x2="150" y2="182" stroke="#1C1B18" opacity=".6"/><line x1="26" y1="204" x2="162" y2="204" stroke="#B9382C"/>',moon:'<circle cx="100" cy="196" r="34" fill="none" stroke="#B9382C" stroke-width="1.2" opacity=".7"/><circle cx="100" cy="196" r="22" fill="#E3C391" opacity=".35"/>'};
const MOTN={lines:'Lignes',waves:'Vagues',moon:'Lune',garden:'Jardin',windows:'Fenêtres'};
const wrap=(s,max=12,n=3)=>{const L=[];let cur='';for(const w of String(s).split(/\s+/).filter(Boolean)){if(cur&&(cur+' '+w).length>max){L.push(cur);cur=w}else cur=cur?cur+' '+w:w}if(cur)L.push(cur);if(L.length>n){L.length=n;L[n-1]+='…'}return L.length?L:['Sans titre']};
function cover(w){const [bg,fg,ac]=PAL[w.cv?.p]||PAL[0],L=wrap(w.t),fz=L.some(l=>l.length>10)?21:25,tag=(w.g+(w.fmt?' · '+w.fmt:'')).toUpperCase();
return `<svg viewBox="0 0 200 300" role="img" aria-label="Couverture : ${esc(w.t)}"><rect width="200" height="300" fill="${bg}"/><rect x="14" y="14" width="172" height="272" fill="none" stroke="${fg}" opacity=".35"/><text x="26" y="42" font-family="Plus Jakarta Sans,sans-serif" font-size="9" letter-spacing="2" fill="${fg}" opacity=".65">${esc(String(w.a).toUpperCase().slice(0,24))}</text>${L.map((x,i)=>`<text x="26" y="${76+i*26}" font-family="Newsreader,Georgia,serif" font-size="${fz}"${i?' font-style="italic"':''} fill="${i?ac:fg}">${esc(x)}</text>`).join('')}${MOT[w.cv?.m]||MOT.lines}<text x="26" y="270" font-family="Plus Jakarta Sans,sans-serif" font-size="8.5" letter-spacing="1.8" fill="${fg}" opacity=".7">${esc(tag.slice(0,30))}</text></svg>`}
const cov=(w,wd,h)=>`<div class="cf" style="width:${wd}px;height:${h}px">${cover(w)}</div>`;
const GEN=['Tout','Romans','Nouvelles','Poésie','Lettres','BD'],FS=[.9,1,1.15,1.3];

/* État : le réseau démarre vide, tout est créé par les utilisateurs (sauvegarde dans le navigateur) */
const LSK='libris-v4',TMP=['lh','rep','arm','edit'];let WIPED=false;
let S={me:null,works:[],posts:[],clubs:[],notes:{},act:[],liked:{},follow:{},joined:{},shelf:{},pos:{},lt:'cours',g:'Tout',q:'',fs:1,focus:false,sel:'',selB:''};
try{Object.assign(S,JSON.parse(localStorage.getItem(LSK)||'{}'))}catch(e){}
S.lh='';S.rep=null;S.arm='';S.edit=false;
const notify=m=>{const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(notify._t);notify._t=setTimeout(()=>t.classList.remove('on'),2200)};
const keep=()=>{if(WIPED)return true;try{const o={...S};TMP.forEach(k=>delete o[k]);localStorage.setItem(LSK,JSON.stringify(o));return true}catch(e){notify('Stockage du navigateur plein : rien n’a été enregistré');return false}};
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6);
const me=()=>S.me?S.me.n:'',myId=()=>S.me?S.me.id:'';
const ini=n=>String(n).trim().split(/\s+/).map(x=>x[0]).join('').slice(0,2).toUpperCase()||'?';
const pl=(n,w)=>`${n} ${w}${n>1?'s':''}`;
const wk=id=>S.works.find(w=>w.id===id);
const secN=w=>w.kind==='bd'?'Planche':'Chapitre';
const cnt=L=>(L||[]).reduce((a,n)=>a+1+n.r.length,0);
const prog=w=>w.s.length&&S.pos[w.id]!=null?Math.round((S.pos[w.id]+1)/w.s.length*100):0;
const RT=new Intl.RelativeTimeFormat('fr',{numeric:'auto'});
const ago=t=>{const s=Math.round((Date.now()-t)/1000);if(s<45)return'à l’instant';const U=[['minute',60],['hour',3600],['day',86400],['week',604800],['month',2629800],['year',31557600]];let u=U[0];for(const x of U)if(s>=x[1])u=x;return RT.format(-Math.floor(s/u[1]),u[0])};
const log=(t,h)=>{S.act.unshift({t,h,d:Date.now()});if(S.act.length>60)S.act.length=60};
const empty=(t,x,b='')=>`<div class="folio"><div class="ht">${t}</div><p class="mut" style="margin:6px 0 ${b?14:0}px;font-size:14px">${x}</p>${b?`<div style="display:flex;gap:8px;flex-wrap:wrap">${b}</div>`:''}</div>`;
const nf=sel=>{$(sel).innerHTML=empty('Œuvre introuvable','Elle a peut-être été supprimée.','<button class="bi" data-href="explore">Retour au catalogue</button>')};

/* Navigation */
const NAV=[['feed','Accueil','feed'],['explore','Catalogue','explore'],['write','Publier','write'],['clubs','Cercles','clubs'],['activity','Activité','activity','mh'],['library','Bibliothèque','library'],['profile','Profil','profile']];
$('#rail').innerHTML=`<a class="wm" href="#feed"><b>Libris</b><i></i></a><nav class="nl">${NAV.map(([v,l,h,c=''])=>`<button class="ni ${c}" data-v="${v}" data-href="${h}" aria-label="${l}">${ic(v)}<span class="nt">${l}</span></button>`).join('')}</nav><button class="bw" data-act="dlg">${ic('pen')}<span>Partager un extrait</span></button>`;
$('#mtop').innerHTML=`<span>Libris<span style="color:var(--v)">.</span></span><div><button class="bo" data-href="write">Publier</button><button class="bo" data-act="dlg">Extrait</button></div>`;
const VIEWS=['feed','explore','book','read','write','clubs','activity','library','profile'];

/* Fil */
function renderPost(p){
  const w=wk(p.w),lk=S.liked[p.id];let body='',sub='';
  if(p.type==='pub'){if(!w||!w.s[p.sec])return'';const s=w.s[p.sec],first=p.sec===0,bd=w.kind==='bd';
    sub=first?(bd?'a publié une BD':'a publié une œuvre'):`a ajouté ${bd?'la planche':'le chapitre'} ${p.sec+1}`;
    body=`<div class="folio"><div class="br" style="align-items:flex-start;gap:16px">${cov(w,76,114)}<div class="col"><div class="lab">${esc(w.g)}${w.fmt?' · '+esc(w.fmt):''}</div><div class="btt" style="font-size:20px">${esc(w.t)}</div><span class="mut">${esc(w.a)}${s.t?' · '+esc(s.t):''}</span>${first&&w.syn?`<p style="margin:6px 0 0;color:var(--ink2)">${esc(w.syn)}</p>`:''}</div></div>${bd?`<div style="margin-top:16px">${board(w,p.sec,null,true)}</div>`:''}<div class="ff"><span class="mut">${pl(w.s.length,secN(w).toLowerCase())}</span><button class="bo" data-href="read/${w.id}/${p.sec}.0">${first?'Commencer la lecture':'Lire la suite'}</button></div></div>`}
  else{sub=w?`${esc(w.t)} · ${secN(w).toLowerCase()} ${+String(p.sel||'0').split('.')[0]+1}`:'extrait partagé';
    body=`<div class="folio"><div class="lab" style="margin-bottom:14px">${w?esc(w.g):'Extrait'}</div><blockquote class="fq" style="margin:0">« ${esc(p.q).replace(/\n/g,'<br>')} »</blockquote>${w?`<div class="ff"><div class="br">${cov(w,30,44)}<div><div style="font-weight:600;font-size:13px">${esc(w.t)}</div><div class="mut">${esc(w.a)}</div></div></div><button class="bo" data-href="read/${w.id}/${p.sel||'0.0'}">Lire la page</button></div>`:''}</div>`}
  const mine=p.by===myId(),go=w?`read/${w.id}/${p.sel||p.sec+'.0'}`:'';
  return `<article class="entry"><div class="eh"><div class="ea"><span class="mono">${esc(ini(p.who))}</span><div><span class="at">${esc(p.who)}</span><span class="ec">${sub} · ${ago(p.d)}</span></div></div>${mine?(p.type==='quote'?`<button class="fl" data-act="delpost" data-id="${p.id}">${S.arm===p.id?'Confirmer':'Retirer'}</button>`:''):`<button class="fl ${S.follow[p.by]?'act':''}" data-act="follow" data-id="${esc(p.by)}">${S.follow[p.by]?'Suivi':'Suivre'}</button>`}</div>${body}
<div class="act"><div style="display:flex;gap:4px"><button class="ia ${lk?'liked':''}" data-act="like" data-id="${p.id}" aria-pressed="${!!lk}">${ic('heart')}<span>${lk?1:0}</span></button>${go?`<button class="ia" data-href="${go}">${ic('comment')}<span>Annoter</span></button>`:''}</div>${w?`<button class="ia ${S.shelf[w.id]?'saved':''}" data-act="keep" data-id="${w.id}" aria-pressed="${!!S.shelf[w.id]}">${ic('save')}<span>${S.shelf[w.id]?'Dans ma bibliothèque':'Garder'}</span></button>`:''}</div></article>`}
function rFeed(){const A=[...new Map(S.works.map(w=>[w.a,w])).keys()].slice(0,12),P=S.posts.slice().sort((a,b)=>b.d-a.d).map(renderPost).filter(Boolean);
  $('#v-feed').innerHTML=(A.length?`<div class="rn">${A.map(a=>`<button class="rb" data-act="author" data-id="${esc(a)}"><div class="rr"><span class="mono">${esc(ini(a))}</span></div>${esc(a.split(' ')[0])}</button>`).join('')}</div>`:'')+
  (P.length?P.join(''):empty('Le fil est encore vide','Libris se remplit avec ce que lecteurs et auteurs y déposent. Publie un premier texte ou une BD, ou partage un extrait qui t’a marqué.','<button class="bi" data-href="write">Publier une œuvre</button><button class="bo" data-act="dlg">Partager un extrait</button>'))}

/* Catalogue et fiche */
function rGrid(){const q=S.q.trim().toLowerCase(),L=S.works.filter(w=>(S.g==='Tout'||w.g===S.g)&&(w.t+' '+w.a+' '+w.fmt).toLowerCase().includes(q));
  $('#grid').innerHTML=L.length?L.map(w=>`<button class="bt" data-href="book/${w.id}"><div class="cw">${cover(w)}</div><div><div class="btt">${esc(w.t)}</div><div class="mut">${esc(w.a)}${w.fmt?' · '+esc(w.fmt):''}</div></div></button>`).join(''):'<p class="em" style="grid-column:1/-1">Aucune œuvre ne correspond. Essaie un autre titre ou un autre genre.</p>'}
function rExplore(){if(!S.works.length){$('#v-explore').innerHTML='<h1>Catalogue</h1>'+empty('Aucune œuvre pour l’instant','Le catalogue regroupera les romans, nouvelles, poèmes, lettres et BD publiés sur Libris.','<button class="bi" data-href="write">Publier la première</button>');return}
  $('#v-explore').innerHTML=`<input class="sb" id="q" type="search" placeholder="Rechercher un titre, un auteur, un format…" aria-label="Rechercher" value="${esc(S.q)}"><div class="pills">${GEN.map(g=>`<button class="pill ${S.g===g?'on':''}" data-act="genre" data-id="${g}">${g}</button>`).join('')}</div><div class="cg" id="grid"></div>`;
  $('#q').oninput=e=>{S.q=e.target.value;rGrid()};rGrid()}
function rBook(id){const w=wk(id);if(!w)return nf('#v-book');const sh=S.shelf[w.id],mine=w.by===myId(),nt=Object.keys(S.notes).filter(k=>k.startsWith(w.id+':')).reduce((a,k)=>a+cnt(S.notes[k]),0),st=S.pos[w.id]!=null;
  $('#v-book').innerHTML=`<div><button class="bo" data-href="explore">← Catalogue</button></div><div style="display:flex;gap:20px;align-items:center">${cov(w,118,176)}<div><div class="mut" style="margin-bottom:4px">${esc(w.g)}${w.fmt?' · '+esc(w.fmt):''}</div><h1 style="margin-bottom:6px">${esc(w.t)}</h1><div style="color:var(--ink2);margin-bottom:8px">${esc(w.a)}</div><div class="mut">${pl(w.s.length,secN(w).toLowerCase())} · ${pl(nt,'annotation')} · publié ${ago(w.d)}</div></div></div>${w.syn?`<p style="margin:0;font:400 17px/1.6 Newsreader,Georgia,serif;color:var(--ink2)">${esc(w.syn)}</p>`:''}
<div class="sg2" role="group" aria-label="Ma liste">${[['lire','À lire'],['cours','En cours'],['lu','Lu']].map(([v,l])=>`<button class="${sh===v?'on':''}" data-act="shelf" data-id="${w.id}" data-val="${v}">${l}</button>`).join('')}</div>
<div style="display:flex;gap:8px;flex-wrap:wrap"><button class="bi" data-href="read/${w.id}/${S.pos[w.id]||0}.0">${st?'Reprendre la lecture':'Commencer la lecture'}</button>${mine?`<button class="bo" data-href="write/${w.id}">Ajouter ${w.kind==='bd'?'une planche':'un chapitre'}</button><button class="bo" data-act="delwork" data-id="${w.id}">${S.arm===w.id?'Confirmer la suppression':'Supprimer'}</button>`:''}</div>
<div><div class="lab" style="margin-bottom:8px">Sommaire</div>${w.s.map((s,i)=>`<button class="lc" style="width:100%;text-align:left;margin-bottom:8px" data-href="read/${w.id}/${i}.0"><div class="col"><strong>${secN(w)} ${i+1}${s.t?' · '+esc(s.t):''}</strong><span class="mut">${w.kind==='bd'?pl(s.b.length,'case'):pl(s.b.length,'paragraphe')}</span></div></button>`).join('')}</div>`}

/* Lecture et annotation */
function board(w,c,sel,link){const im=w.s[c]?.b||[];return `<div class="bdg">${im.map((src,i)=>{const k=c+'.'+i,n=cnt(S.notes[w.id+':'+k]);return `<button class="bdp im ${im.length===1||(i===im.length-1&&im.length%2)?'w':''} ${sel===k?'sel':''}" ${link?`data-href="read/${w.id}/${k}"`:`data-act="panel" data-id="${k}"`} aria-label="Planche ${c+1}, case ${i+1}"><span class="bdn">${i+1}</span>${n?`<span class="bdc">${n}</span>`:''}<img src="${src}" alt=""></button>`}).join('')}</div>`}
function rRead(id,a2){
  const w=wk(id);if(!w||!w.s.length)return nf('#v-read');const bd=w.kind==='bd',L=w.s;
  if(!S.shelf[w.id]){S.shelf[w.id]='cours';notify('Ajouté à « En cours »')}
  if(a2&&/^\d+\.\d+$/.test(a2))S.sel=a2;else if(S.selB!==w.id||!/^\d+\.\d+$/.test(S.sel))S.sel=(S.pos[w.id]||0)+'.0';
  let [c,k]=S.sel.split('.').map(Number);if(c>=L.length){c=L.length-1;k=0}if(k>=L[c].b.length)k=0;
  S.sel=c+'.'+k;S.selB=w.id;S.pos[w.id]=c;keep();
  const key=w.id+':'+S.sel,N=S.notes[key]||[],sec=L[c],lbl=bd?`Planche ${c+1} · case ${k+1}`:`${secN(w)} ${c+1} · paragraphe ${k+1}`;
  $('#v-read').innerHTML=`<div class="rh"><button class="bo" data-href="book/${w.id}">← Fiche</button><div><div class="ht">${esc(w.t)}</div><div class="hs">${esc(w.a)}${w.fmt?' · '+esc(w.fmt):''}</div></div></div>
<div class="pn"><button class="bo" data-href="read/${w.id}/${c-1}.0" ${c<1?'disabled':''}>←<span class="hm">&nbsp;Précédent</span></button><strong style="text-align:center">${secN(w)} ${c+1} sur ${L.length}${sec.t?`<span class="mut" style="display:block;font-weight:400">${esc(sec.t)}</span>`:''}</strong><button class="bo" data-href="read/${w.id}/${c+1}.0" ${c>=L.length-1?'disabled':''}><span class="hm">Suivant&nbsp;</span>→</button></div>`+
  (bd?`<div class="bdb"><div class="lab" style="padding-bottom:10px">Clique une case pour l’annoter</div>${board(w,c,S.sel)}</div>`:
  `<div class="tb"><button class="bo" data-act="fs" data-id="-1" aria-label="Réduire le texte">A−</button><button class="bo" data-act="fs" data-id="1" aria-label="Agrandir le texte">A+</button><button class="bo" data-act="focus">${S.focus?'Quitter la lecture épurée':'Lecture épurée'}</button></div><div class="sheet" style="--fs:${FS[S.fs]}">${sec.t?`<h3 class="bh">${esc(sec.t)}</h3>`:''}${sec.b.map((t,i)=>{const kk=c+'.'+i;return `<p class="pa ${S.sel===kk?'on':''}" data-p="${kk}" data-n="${cnt(S.notes[w.id+':'+kk])}" tabindex="0" role="button" aria-label="Paragraphe ${i+1}, ouvrir les notes">${esc(t)}</p>`}).join('')}</div>`)+
  `<div class="mb"><div class="hr" style="margin-bottom:6px"><div class="lab">Dans la marge · ${lbl} (${cnt(N)})</div>${bd?'':'<button class="ln" data-act="share">Partager ce passage</button>'}</div>${N.map((n,j)=>{const au=x=>x.by===w.by?' <span class="role">Auteur·e</span>':'';return `<div class="mn"><strong>${esc(n.u)}</strong>${au(n)} <span class="mut">${n.d?ago(n.d):''}</span><div style="color:var(--ink2);margin-top:3px">${esc(n.t)}</div>${n.r.map(r=>`<div class="rp"><strong>${esc(r.u)}</strong>${au(r)}<div style="color:var(--ink2)">${esc(r.t)}</div></div>`).join('')}${S.rep===j?`<form class="if" id="rf"><input id="ri" placeholder="Répondre à ${esc(n.u.split(' ')[0])}…" aria-label="Ta réponse" required maxlength="500"><button class="bi">Envoyer</button></form>`:`<button class="ln" data-act="reply" data-id="${j}">Répondre à ${esc(n.u.split(' ')[0])}</button>`}</div>`}).join('')||'<p class="em">Aucune note ici pour l’instant. Écris la première.</p>'}<form class="if" id="nf"><input id="ni" placeholder="Écrire une note dans la marge…" aria-label="Ta note" required maxlength="500"><button class="bi">Annoter</button></form></div>`;
  $('#nf').onsubmit=e=>{e.preventDefault();const v=$('#ni').value.trim();if(!v)return;(S.notes[key]=S.notes[key]||[]).push({u:me(),by:myId(),t:v,r:[],d:Date.now()});log(`Note sur « ${w.t} » (${lbl.toLowerCase()})`,`read/${w.id}/${S.sel}`);keep();rRead(id);notify('Note ajoutée')};
  const rf=$('#rf');if(rf)rf.onsubmit=e=>{e.preventDefault();const v=$('#ri').value.trim();if(!v||!N[S.rep])return;N[S.rep].r.push({u:me(),by:myId(),t:v,d:Date.now()});log(`Réponse à ${N[S.rep].u} dans « ${w.t} »`,`read/${w.id}/${S.sel}`);S.rep=null;keep();rRead(id);notify('Réponse envoyée')};
}

/* Publier une œuvre, ou ajouter un chapitre / une planche */
let D=null;
const dw=()=>({t:D.t||'Ton titre',a:D.a||me()||'Auteur',g:D.kind==='bd'?'BD':D.g,fmt:D.fmt,cv:{p:D.p,m:D.m}});
const shrink=f=>new Promise((ok,ko)=>{const u=URL.createObjectURL(f),i=new Image();i.onerror=()=>{URL.revokeObjectURL(u);ko()};i.onload=()=>{const k=Math.min(1,900/i.width,1400/i.height),c=document.createElement('canvas');c.width=Math.round(i.width*k);c.height=Math.round(i.height*k);const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.drawImage(i,0,0,c.width,c.height);URL.revokeObjectURL(u);ok(c.toDataURL('image/jpeg',.8))};i.src=u});
function rWrite(id){
  const w=id?wk(id):null;if(id&&!w)return nf('#v-write');if(w&&w.by!==myId()){location.hash='book/'+w.id;return}
  if(!D||D.for!==(id||''))D={for:id||'',kind:w?w.kind:'prose',t:'',a:me(),g:'Romans',fmt:'',syn:'',p:0,m:'lines',st:'',tx:'',im:[]};
  const bd=D.kind==='bd';
  $('#v-write').innerHTML=`<div><h1>${w?`Ajouter ${bd?'une planche':'un chapitre'}`:'Publier une œuvre'}</h1>${w?`<div class="mut" style="margin-top:4px">à « ${esc(w.t)} » · ${secN(w).toLowerCase()} ${w.s.length+1}</div>`:''}</div><form id="wf" class="wf" novalidate>
${w?'':`<div class="sg2" role="group" aria-label="Type d’œuvre"><button type="button" class="${bd?'':'on'}" data-act="kind" data-id="prose">Texte</button><button type="button" class="${bd?'on':''}" data-act="kind" data-id="bd">Bande dessinée</button></div>
<div class="wg"><div class="col" style="gap:14px;flex:1;min-width:0"><label>Titre<input name="t" maxlength="80" value="${esc(D.t)}"></label><label>Auteur·e<input name="a" maxlength="60" value="${esc(D.a)}"></label>
<div class="r2">${bd?'':`<label>Genre<select name="g">${GEN.slice(1,5).map(g=>`<option ${D.g===g?'selected':''}>${g}</option>`).join('')}</select></label>`}<label><span>Format <span class="mut">(facultatif)</span></span><input name="fmt" maxlength="30" placeholder="${bd?'Planche à planche':'Feuilleton, recueil…'}" value="${esc(D.fmt)}"></label></div>
<label><span>Résumé <span class="mut">(facultatif)</span></span><textarea name="syn" rows="3" maxlength="400">${esc(D.syn)}</textarea></label></div>
<div class="cvb"><div id="cvp" class="cf" style="width:132px;height:198px">${cover(dw())}</div></div></div>
<div><div class="lab" style="margin-bottom:8px">Couverture</div><div class="sw">${PAL.map((p,i)=>`<button type="button" class="swc ${D.p===i?'on':''}" data-act="pal" data-id="${i}" style="background:${p[0]};border-color:${p[2]}" aria-label="Couleur ${i+1}"></button>`).join('')}</div><div class="pills" style="margin-top:10px">${Object.keys(MOT).map(m=>`<button type="button" class="pill ${D.m===m?'on':''}" data-act="mot" data-id="${m}">${MOTN[m]}</button>`).join('')}</div></div>`}
<label><span>Titre ${bd?'de la planche':'du chapitre'} <span class="mut">(facultatif)</span></span><input name="st" maxlength="80" value="${esc(D.st)}"></label>
${bd?`<label>Cases de la planche<input type="file" id="imf" accept="image/*" multiple></label><span class="mut" style="margin-top:-6px">Une image par case, dans l’ordre de lecture. Les images sont réduites pour tenir dans le navigateur.</span>${D.im.length?`<div class="thumbs">${D.im.map((s,i)=>`<div class="th"><img src="${s}" alt="Case ${i+1}"><button type="button" class="thx" data-act="rmimg" data-id="${i}" aria-label="Retirer la case ${i+1}">×</button></div>`).join('')}</div>`:''}`
:`<label>Texte<textarea name="tx" rows="14" placeholder="Laisse une ligne vide entre deux paragraphes. Chaque paragraphe pourra être annoté par les lecteurs.">${esc(D.tx)}</textarea></label>`}
<div style="display:flex;gap:8px;justify-content:flex-end">${w?`<button type="button" class="bo" data-href="book/${w.id}">Annuler</button>`:''}<button class="bi">${w?'Ajouter':'Publier'}</button></div></form>`;
  const f=$('#wf'),sync=()=>{for(const k of ['t','a','g','fmt','syn','st','tx'])if(f.elements[k])D[k]=f.elements[k].value};
  f.oninput=()=>{sync();const p=$('#cvp');if(p)p.innerHTML=cover(dw())};
  const imf=$('#imf');if(imf)imf.onchange=async()=>{sync();const F=[...imf.files];notify('Préparation des images…');for(const x of F){try{D.im.push(await shrink(x))}catch(e){notify('Image illisible : '+x.name)}}rWrite(id)};
  f.onsubmit=e=>{e.preventDefault();sync();let b;
    if(bd){if(!D.im.length)return notify('Ajoute au moins une case');b=D.im.slice()}
    else{b=D.tx.replace(/\r/g,'').split(/\n[ \t]*\n/).map(x=>x.replace(/^\n+|\s+$/g,'')).filter(x=>x.trim());if(!b.length)return notify('Écris au moins un paragraphe')}
    const sec={t:D.st.trim(),b},now=Date.now();
    if(w){w.s.push(sec);const i=w.s.length-1;S.posts.unshift({id:uid(),type:'pub',who:me(),by:myId(),w:w.id,sec:i,d:now});log(`${secN(w)} ${i+1} ajouté${bd?'e':''} à « ${w.t} »`,`read/${w.id}/${i}.0`);
      if(!keep()){w.s.pop();S.posts.shift();S.act.shift();return}D=null;notify(`${secN(w)} ajouté${bd?'e':''}`);location.hash=`read/${w.id}/${i}.0`}
    else{if(!D.t.trim())return notify('Donne un titre à ton œuvre');const nw={id:uid(),kind:D.kind,t:D.t.trim(),a:D.a.trim()||me(),by:myId(),g:bd?'BD':D.g,fmt:D.fmt.trim(),syn:D.syn.trim(),cv:{p:D.p,m:D.m},d:now,s:[sec]};
      S.works.unshift(nw);S.posts.unshift({id:uid(),type:'pub',who:me(),by:myId(),w:nw.id,sec:0,d:now});log(`Publication de « ${nw.t} »`,`book/${nw.id}`);
      if(!keep()){S.works.shift();S.posts.shift();S.act.shift();return}D=null;notify('Œuvre publiée');location.hash='book/'+nw.id}};
}

/* Cercles, activité, bibliothèque, profil */
function rClubs(){const C=S.clubs.filter(k=>wk(k.w));
  $('#v-clubs').innerHTML=`<div class="hr"><h1>Cercles de lecture</h1>${S.works.length?`<button class="bo" data-act="newclub">${S.edit?'Fermer':'Créer un cercle'}</button>`:''}</div>`+
  (S.edit&&S.works.length?`<form id="cf" class="folio wf"><label>Nom du cercle<input name="n" required maxlength="50"></label><label>Œuvre lue<select name="w">${S.works.map(w=>`<option value="${w.id}">${esc(w.t)} · ${esc(w.a)}</option>`).join('')}</select></label><label><span>Prochain rendez-vous <span class="mut">(facultatif)</span></span><input name="next" maxlength="80" placeholder="Jeudi 20 h · chapitres 1 à 3"></label><label><span>Question de la semaine <span class="mut">(facultatif)</span></span><input name="q" maxlength="140"></label><div style="display:flex;justify-content:flex-end"><button class="bi">Créer le cercle</button></div></form>`:'')+
  (C.length?C.map(k=>{const w=wk(k.w),j=S.joined[k.id],pc=prog(w);return `<div class="lc" style="align-items:flex-start">${cov(w,64,96)}<div class="col"><strong>${esc(k.n)}</strong><span class="mut">Lecture : <em>${esc(w.t)}</em> · créé par ${esc(k.who)}</span><div class="pt"><i style="width:${pc}%"></i></div><span class="mut">Ton avancement : ${pc} %${k.next?' · '+esc(k.next):''}</span>${k.q?`<div class="q">Question de la semaine : ${esc(k.q)}</div>`:''}<div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap"><button class="${j?'bo':'bi'}" data-act="join" data-id="${k.id}">${j?'Quitter':'Rejoindre'}</button><button class="bo" data-href="read/${w.id}">Ouvrir la lecture</button>${k.by===myId()?`<button class="bo" data-act="delclub" data-id="${k.id}">${S.arm===k.id?'Confirmer':'Supprimer'}</button>`:''}</div></div></div>`}).join(''):
  S.edit?'':empty('Aucun cercle pour l’instant',S.works.length?'Crée un cercle autour d’une œuvre pour la lire à plusieurs, avec un rendez-vous et une question de la semaine.':'Un cercle se crée autour d’une œuvre du catalogue. Commence par publier une œuvre.',S.works.length?'<button class="bi" data-act="newclub">Créer un cercle</button>':'<button class="bi" data-href="write">Publier une œuvre</button>'));
  const cf=$('#cf');if(cf)cf.onsubmit=e=>{e.preventDefault();const F=cf.elements,n=F.n.value.trim();if(!n)return notify('Donne un nom au cercle');const k={id:uid(),n,w:F.w.value,next:F.next.value.trim(),q:F.q.value.trim(),who:me(),by:myId(),d:Date.now()};S.clubs.unshift(k);S.joined[k.id]=1;S.edit=false;log(`Cercle « ${n} » créé`,'clubs');keep();render();notify('Cercle créé')}}
function rActivity(){$('#v-activity').innerHTML='<h1>Activité</h1>'+(S.act.length?S.act.map(a=>`<button class="lc" style="text-align:left;width:100%" data-href="${esc(a.h)}"><span class="mono">${esc(ini(me()))}</span><div class="col"><span>${esc(a.t)}</span><span class="mut">${ago(a.d)}</span></div></button>`).join(''):empty('Rien pour l’instant','Tes publications, tes notes, tes réponses et tes cercles apparaîtront ici.'))}
function rLibrary(){const T=[['cours','En cours'],['lire','À lire'],['lu','Lus']],L=S.works.filter(w=>S.shelf[w.id]===S.lt);
  $('#v-library').innerHTML=`<h1>Bibliothèque</h1><div class="sg2">${T.map(([v,l])=>`<button class="${S.lt===v?'on':''}" data-act="lt" data-id="${v}">${l} (${S.works.filter(w=>S.shelf[w.id]===v).length})</button>`).join('')}</div>`+
  (L.map(w=>`<div class="lc">${cov(w,56,84)}<div class="col"><strong>${esc(w.t)}</strong><span class="mut">${esc(w.a)}${w.fmt?' · '+esc(w.fmt):''}</span>${S.lt==='cours'?`<div class="pt"><i style="width:${prog(w)}%"></i></div><span class="mut">${secN(w)} ${(S.pos[w.id]||0)+1} sur ${w.s.length}</span>`:''}</div><button class="bo" data-href="${S.lt==='cours'?'read/'+w.id:'book/'+w.id}">${S.lt==='cours'?'Reprendre':'Ouvrir'}</button></div>`).join('')||`<p class="em">Rien ici pour l’instant. ${S.works.length?'Ajoute une œuvre depuis le catalogue.':'Le catalogue est encore vide.'}</p>`)}
function rProfile(){if(!S.me)return;const id=myId(),mine=S.works.filter(w=>w.by===id),pile=S.works.filter(w=>S.shelf[w.id]),ex=S.posts.filter(p=>p.type==='quote'&&p.by===id),nt=Object.values(S.notes).flat().reduce((a,n)=>a+(n.by===id)+n.r.filter(r=>r.by===id).length,0),cl=S.clubs.filter(k=>S.joined[k.id]).length;
  const grid=L=>`<div class="cg">${L.map(w=>`<button class="bt" data-href="book/${w.id}"><div class="cw">${cover(w)}</div><div><div class="btt">${esc(w.t)}</div><div class="mut">${esc(w.a)}</div></div></button>`).join('')}</div>`;
  $('#v-profile').innerHTML=`<div style="display:flex;gap:18px;align-items:center"><span class="mono lg">${esc(ini(me()))}</span><div style="flex:1;min-width:0"><h1>${esc(me())}</h1>${S.me.bio?`<div style="color:var(--ink2);margin-top:4px">${esc(S.me.bio)}</div>`:''}<div class="mut" style="margin-top:4px">${pl(mine.length,'œuvre')} · ${pl(nt,'note')} · ${pl(cl,'cercle')} · ${pl(ex.length,'extrait')}</div></div><button class="bo" data-act="editme">${S.edit?'Fermer':'Modifier'}</button></div>`+
  (S.edit?`<form id="pf" class="folio wf"><label>Nom affiché<input name="n" required maxlength="40" value="${esc(me())}"></label><label><span>Présentation <span class="mut">(facultatif)</span></span><textarea name="bio" rows="2" maxlength="160">${esc(S.me.bio||'')}</textarea></label><div style="display:flex;justify-content:flex-end"><button class="bi">Enregistrer</button></div></form>`:'')+
  `<div class="lab">Mes œuvres</div>`+(mine.length?grid(mine):'<p class="em" style="margin:-12px 0 0">Tu n’as encore rien publié. <a href="#write" style="color:var(--v)">Publier une œuvre</a></p>')+
  (pile.length?`<div class="lab">Ma bibliothèque</div>`+grid(pile):'')+
  (ex.length?`<div class="lab">Mes extraits</div>`+ex.map(p=>`<div class="folio"><p class="fq" style="margin:0;font-size:18px">« ${esc(p.q).replace(/\n/g,'<br>')} »</p></div>`).join(''):'')+
  `<div class="cd"><div class="lab" style="margin-bottom:6px">Données</div><p class="mut" style="margin:0 0 10px">Tout est enregistré dans ce navigateur uniquement.</p><button class="bo" data-act="wipe">${S.arm==='wipe'?'Confirmer : tout effacer':'Effacer toutes mes données'}</button></div>`;
  const pf=$('#pf');if(pf)pf.onsubmit=e=>{e.preventDefault();const n=pf.elements.n.value.trim();if(!n)return notify('Le nom ne peut pas être vide');S.me.n=n;S.me.bio=pf.elements.bio.value.trim();
    S.posts.forEach(p=>{if(p.by===id)p.who=n});S.clubs.forEach(k=>{if(k.by===id)k.who=n});Object.values(S.notes).flat().forEach(x=>{if(x.by===id)x.u=n;x.r.forEach(r=>{if(r.by===id)r.u=n})});
    S.edit=false;keep();render();notify('Profil mis à jour')}}
function rSide(){if(!S.me){$('#side').innerHTML='';return}const j=S.clubs.find(k=>S.joined[k.id]&&wk(k.w));
  $('#side').innerHTML=`<div class="sr"><div style="display:flex;align-items:center;gap:10px"><span class="mono">${esc(ini(me()))}</span><div><div style="font-weight:600;font-size:13.5px">${esc(me())}</div><div class="mut">${pl(S.works.filter(w=>w.by===myId()).length,'œuvre')} · ${pl(S.works.filter(w=>S.shelf[w.id]).length,'lecture')}</div></div></div><button class="fl" data-href="profile">Profil</button></div>${j?`<div class="cd"><div class="lab" style="margin-bottom:6px">Prochain rendez-vous</div><strong>${esc(j.n)}</strong>${j.next?`<div class="mut">${esc(j.next)}</div>`:''}${j.q?`<div class="q">${esc(j.q)}</div>`:''}</div>`:''}<div class="cd"><div class="lab" style="margin-bottom:6px">Sur Libris</div><div style="font-size:13px;color:var(--ink2)">Publie des romans en feuilleton, des planches de BD, des poèmes, des lettres ou des nouvelles. Les lecteurs annotent chaque paragraphe et chaque case.</div><button class="bi" style="margin-top:12px;width:100%" data-href="write">Publier une œuvre</button></div>`}

/* Routage */
const ROUTES={feed:rFeed,explore:rExplore,book:rBook,read:rRead,write:rWrite,clubs:rClubs,activity:rActivity,library:rLibrary,profile:rProfile};
const ob=$('#ob'),dlg=$('#dlg');
function render(){
  if(!S.me&&!ob.open)ob.showModal();
  const h=location.hash.slice(1)||'feed',[v0,a1,a2]=h.split('/'),v=VIEWS.includes(v0)?v0:'feed',fresh=location.hash!==S.lh;S.lh=location.hash;
  $$('.view').forEach(el=>el.classList.toggle('on',el.id==='v-'+v));
  const act=v==='book'||v==='read'?'explore':v;
  $$('.ni[data-v]').forEach(b=>b.classList.toggle('on',b.dataset.v===act));
  document.body.classList.toggle('focus',!!S.focus&&v==='read');
  ROUTES[v](a1,fresh?a2:undefined);rSide();
}
addEventListener('hashchange',()=>{S.edit=false;S.arm='';S.rep=null;render();scrollTo(0,0)});

/* Actions */
const arm=(id,f)=>{if(S.arm===id){S.arm='';f()}else S.arm=id};
function openDlg(){$('#cw').innerHTML='<option value="">Aucune œuvre</option>'+S.works.map(w=>`<option value="${w.id}">${esc(w.t)} · ${esc(w.a)}</option>`).join('');dlg.showModal();$('#cx').focus()}
function quote(q,wid,sel){S.posts.unshift({id:uid(),type:'quote',who:me(),by:myId(),q,w:wid||'',sel:wid?sel||'0.0':'',d:Date.now()});log(wid?`Extrait partagé de « ${wk(wid).t} »`:'Extrait partagé','feed')}
const A={
  like:id=>S.liked[id]=!S.liked[id],
  keep:id=>{S.shelf[id]?delete S.shelf[id]:S.shelf[id]='lire';notify(S.shelf[id]?'Ajouté à « À lire »':'Retiré de ta bibliothèque')},
  follow:id=>S.follow[id]=!S.follow[id],
  join:id=>{S.joined[id]=!S.joined[id];notify(S.joined[id]?'Cercle rejoint':'Cercle quitté')},
  shelf:(id,a)=>{const v=a.dataset.val;S.shelf[id]===v?delete S.shelf[id]:S.shelf[id]=v},
  genre:id=>S.g=id,lt:id=>S.lt=id,
  fs:id=>S.fs=Math.max(0,Math.min(3,S.fs+ +id)),focus:()=>S.focus=!S.focus,
  panel:id=>{S.sel=id;S.rep=null},reply:id=>S.rep=+id,
  author:id=>{S.q=id;S.g='Tout';location.hash='explore'},
  dlg:()=>openDlg(),
  share:()=>{const w=wk(S.selB);if(!w)return;const [c,k]=S.sel.split('.').map(Number),t=w.s[c]?.b[k];if(!t)return;quote(t.length>600?t.slice(0,600)+'…':t,w.id,S.sel);notify('Passage partagé dans le fil')},
  kind:id=>{D.kind=id},pal:id=>{D.p=+id},mot:id=>{D.m=id},rmimg:id=>D.im.splice(+id,1),
  newclub:()=>S.edit=!S.edit,editme:()=>S.edit=!S.edit,
  delpost:id=>arm(id,()=>{S.posts=S.posts.filter(p=>p.id!==id);notify('Extrait retiré')}),
  delclub:id=>arm(id,()=>{S.clubs=S.clubs.filter(k=>k.id!==id);delete S.joined[id];notify('Cercle supprimé')}),
  delwork:id=>arm(id,()=>{const w=wk(id);S.works=S.works.filter(x=>x.id!==id);S.posts=S.posts.filter(p=>p.w!==id);S.clubs=S.clubs.filter(k=>k.w!==id);Object.keys(S.notes).forEach(k=>{if(k.startsWith(id+':'))delete S.notes[k]});delete S.shelf[id];delete S.pos[id];log(`« ${w.t} » supprimé`,'explore');notify('Œuvre supprimée');location.hash='explore'}),
  wipe:()=>arm('wipe',()=>{WIPED=true;try{localStorage.removeItem(LSK)}catch(e){}location.hash='';location.reload()})
};
document.addEventListener('click',e=>{
  if(e.target===dlg){dlg.close();return}
  const h=e.target.closest('[data-href]');if(h){e.preventDefault();if(dlg.open)dlg.close();if(location.hash==='#'+h.dataset.href)render();else location.hash=h.dataset.href;return}
  const a=e.target.closest('[data-act]');
  if(a&&A[a.dataset.act]){const n=a.dataset.act;if(!/^del|^wipe/.test(n))S.arm='';A[n](a.dataset.id,a);if(!WIPED){keep();render()}return}
  const m=e.target.closest('.pa[data-p]');if(m){S.sel=m.dataset.p;S.rep=null;keep();render()}
});
document.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.matches('.pa[data-p]')){e.preventDefault();S.sel=e.target.dataset.p;S.rep=null;keep();render()}});
$('#cl').onclick=()=>dlg.close();
$('#pub').onclick=()=>{const v=$('#cx').value.trim();if(!v){notify('Écris quelque chose d’abord');return}
  quote(v,$('#cw').value);keep();$('#cx').value='';dlg.close();
  if(location.hash==='#feed'||!location.hash)render();else location.hash='feed';notify('Extrait publié')};
ob.addEventListener('cancel',e=>e.preventDefault());
$('#obf').onsubmit=e=>{e.preventDefault();const n=$('#obn').value.trim();if(!n)return;S.me={id:uid(),n,bio:''};keep();ob.close();render();notify('Bienvenue sur Libris, '+n)};
render();
