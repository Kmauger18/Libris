const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const IC={feed:'M3 10.5L12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z',explore:'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM21 21l-4.35-4.35',bd:'M3 3h8v8H3zM13 3h8v5h-8zM13 10h8v11h-8zM3 13h8v8H3z',clubs:'M16 11a3 3 0 1 0-6 0 3 3 0 0 0 6 0zM5 20a7 7 0 0 1 14 0',activity:'M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9M13.7 21a2 2 0 0 1-3.4 0',library:'M4 19.5A2.5 2.5 0 0 1 6.5 17H20M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z',profile:'M12 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM4 20a8 8 0 0 1 16 0',heart:'M12 21s-7-4.6-9.3-9C.9 8.4 3.4 4.5 7.4 4.5c2.1 0 3.7 1.1 4.6 2.5.9-1.4 2.5-2.5 4.6-2.5 4 0 6.5 3.9 4.7 7.5-2.3 4.4-9.3 9-9.3 9z',comment:'M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z',save:'M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z',pen:'M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z'};
const ic=n=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${IC[n]}"/></svg>`;

/* Couvertures typographiques */
const MOT={garden:'<rect x="26" y="128" width="148" height="114" fill="#264236"/><circle cx="136" cy="162" r="16" fill="#E8DFC8" opacity=".9"/><path d="M26 242Q76 205 126 232T174 218V242Z" fill="#192C24"/>',windows:'<rect x="26" y="130" width="148" height="108" fill="#FAF8F5"/><rect x="34" y="138" width="64" height="42" fill="#3B4954"/><rect x="104" y="138" width="62" height="42" fill="#B9382C" opacity=".85"/><rect x="34" y="186" width="132" height="44" fill="#222A31"/>',waves:'<path d="M26 154C64 138 136 170 174 154M26 172C64 156 136 188 174 172" stroke="#223648" stroke-width="2" fill="none"/><path d="M26 190C64 174 136 206 174 190" stroke="#B9382C" stroke-width="2" fill="none"/>',lines:'<line x1="26" y1="154" x2="174" y2="154" stroke="#1C1B18"/><line x1="26" y1="176" x2="150" y2="176" stroke="#1C1B18"/><line x1="26" y1="198" x2="162" y2="198" stroke="#B9382C"/>',moon:'<circle cx="100" cy="192" r="34" fill="none" stroke="#FAF8F5" stroke-width="1.2" opacity=".6"/>'};
const CV={
jardin:{au:'ÉLISE MARCHAND',l:['Le Jardin','d’hiver'],tag:'ROMAN · N° 14',c:['#F4EFE6','#1C1B18','#B9382C'],m:'garden'},
ardoises:{au:'MARC LENOIR',l:['L’Île aux','ardoises'],tag:'BANDE DESSINÉE',c:['#2A343D','#FAF8F5','#E3C391'],m:'windows'},
marees:{au:'ANAÏS ROCHE',l:['Marées'],tag:'POÉSIE · RECUEIL',c:['#E7DFD1','#223648','#B9382C'],m:'waves'},
lettres:{au:'SALOMÉ DIARD',l:['Lettres','d’octobre'],tag:'CORRESPONDANCE',c:['#EFEAE0','#1C1B18','#B9382C'],m:'lines'},
nuit:{au:'PAUL VERDIER',l:['Nuit','blanche'],tag:'NOUVELLES',c:['#1E242B','#FAF8F5','#E3C391'],m:'moon'}};
function cover(id){const k=CV[id]||CV.jardin,[bg,fg,ac]=k.c;
return `<svg viewBox="0 0 200 300" role="img" aria-label="Couverture : ${esc(k.l.join(' '))}"><rect width="200" height="300" fill="${bg}"/><rect x="14" y="14" width="172" height="272" fill="none" stroke="${fg}" opacity=".35"/><text x="26" y="42" font-family="Plus Jakarta Sans,sans-serif" font-size="9" letter-spacing="2" fill="${fg}" opacity=".65">${k.au}</text>${k.l.map((x,i)=>`<text x="26" y="${76+i*26}" font-family="Newsreader,Georgia,serif" font-size="25"${i?' font-style="italic"':''} fill="${i?ac:fg}">${x}</text>`).join('')}${MOT[k.m]}<text x="26" y="270" font-family="Plus Jakarta Sans,sans-serif" font-size="8.5" letter-spacing="1.8" fill="${fg}" opacity=".7">${k.tag}</text></svg>`}
const cov=(id,w,h)=>`<div class="cf" style="width:${w}px;height:${h}px">${cover(id)}</div>`;

/* Scènes de planche BD */
const SCN={
sea:'<rect width="180" height="120" fill="#2C3A47"/><circle cx="130" cy="34" r="14" fill="#E3C391" opacity=".8"/><path d="M0 84Q45 66 90 82T180 76V120H0Z" fill="#13191F"/>',
island:'<rect width="180" height="120" fill="#EFEAE0"/><path d="M20 100L76 52 150 100Z" fill="#222A31"/><circle cx="116" cy="40" r="12" fill="#B9382C" opacity=".85"/>',
door:'<rect width="180" height="120" fill="#222830"/><rect x="62" y="22" width="56" height="84" rx="3" fill="#3B4954"/><rect x="70" y="30" width="40" height="68" fill="#2C3A47"/><circle cx="106" cy="66" r="3" fill="#E3C391"/>',
fog:'<rect width="180" height="120" fill="#C9CFD3"/><rect y="40" width="180" height="16" fill="#E6E9EB" opacity=".8"/><rect y="68" width="180" height="22" fill="#E6E9EB" opacity=".6"/><path d="M0 104L40 80 80 104Z" fill="#4A5963"/>',
dialog:'<rect width="180" height="120" fill="#222830"/><circle cx="56" cy="62" r="22" fill="#3B4954"/><circle cx="126" cy="66" r="19" fill="#2C3A47"/><path d="M30 120Q56 90 82 120ZM100 120Q126 94 152 120Z" fill="#14181D"/>'};
const PLN=[3,4,5];
const PL={
3:[{t:'sea',w:1,c:'À l’aube, l’île semblait posée sur l’eau.'},{t:'island'},{t:'fog',b:'On n’y sera pas avant midi.'}],
4:[{t:'fog',c:'Le brouillard monta avant qu’elles ne parlent.'},{t:'door'},{t:'dialog',w:1,b:'Tu as gardé la clé ?'}],
5:[{t:'island',w:1,c:'Personne n’avait revu la maison depuis l’hiver.'},{t:'door',b:'Elle est restée ouverte.'},{t:'sea'}]};
function board(pl,sel,link,bid='ardoises'){return `<div class="bdg">${PL[pl].map((p,i)=>{const n=i+1,k=pl+'.'+n;return `<button class="bdp ${p.w?'w':''} ${sel===k?'sel':''}" ${link?`data-href="read/${bid}/${k}"`:`data-act="panel" data-id="${k}"`} aria-label="Planche ${pl}, case ${n}"><span class="bdn">${n}</span><svg viewBox="0 0 180 120" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${SCN[p.t]}</svg>${p.b?`<span class="bub">${esc(p.b)}</span>`:''}${p.c?`<span class="cart">${esc(p.c)}</span>`:''}</button>`}).join('')}</div>`}

/* Textes (extraits d'exemple) */
const TXT={
jardin:[['h','Chapitre 7 · La lettre'],['p',['Il pleuvait depuis trois jours quand ',['1','elle a ouvert la lettre qu’il n’aurait jamais dû écrire'],', et le silence de la maison a changé. Ce n’était pas un silence de repos : c’était celui des pièces qui retiennent leur souffle.']],['p',['Le papier avait gardé l’odeur du tabac, et ',['3','l’encre, à un endroit, avait coulé'],', comme si la main avait hésité. Hélène lut debout, près de la fenêtre, sans allumer. Dehors, le jardin se noyait sans bruit sous les feuilles mouillées.']],['p',[['2','Il attendait, patient, qu’on veuille bien le regarder'],'. Elle posa la lettre sur le rebord et, pour la première fois depuis l’automne, ouvrit la porte.']]],
marees:[['h','Poème VI'],['v',[['1','À marée basse, la jetée garde encore\nla mémoire des pas qui n’ont pas fait demi-tour.'],'\nLe sable s’est refermé sur nos noms,\n',['2','et la mer, patiente, n’a rien promis.']]],['v',['Je compte les bateaux comme on compte les jours,\nsans y croire tout à fait,\nen attendant que le vent\nchange de bord.']]],
lettres:[['k','Le 12 octobre'],['p',['Chère Madeleine,']],['p',['Les premières gelées sont venues cette nuit. J’ai pensé à toi en retirant les géraniums du rebord, et à la façon dont tu disais que ',['1','l’hiver commence toujours par un oubli'],'.']],['p',[['2','Je garde ta clé dans la poche du manteau, au cas où.'],' Dis-moi seulement si la maison tient encore.']],['r','Je t’embrasse,\nLouise']],
nuit:[['h','I.'],['p',['À trois heures, l’immeuble respirait encore. ',['1','Dans l’escalier, quelqu’un montait sans allumer la minuterie'],', et chaque marche comptait.']],['s',''],['h','II.'],['p',['On a toujours tort de croire que la nuit appartient à ceux qui ne dorment pas. ',['2','Elle appartient à ce qu’on n’ose pas dire avant le jour'],'.']]]};

const BOOKS=[
{id:'jardin',t:'Le Jardin d’hiver',a:'Élise Marchand',g:'Romans',kind:'prose',fmt:'Feuilleton',n:14,r:1240,an:126,p:55,syn:'Après la mort de son père, Hélène rouvre la maison de famille et y trouve une lettre qui n’aurait jamais dû exister.'},
{id:'ardoises',t:'L’Île aux ardoises',a:'Marc Lenoir',g:'BD',kind:'bd',fmt:'Planche à planche',n:9,r:540,an:33,p:40,syn:'Deux sœurs reviennent sur une île de l’Atlantique chercher la clé d’une maison fermée depuis l’hiver.'},
{id:'marees',t:'Marées',a:'Anaïs Roche',g:'Poésie',kind:'prose',fmt:'Recueil court',n:30,r:410,an:52,p:0,syn:'Trente poèmes courts sur la jetée, le départ et ce que la mer garde.'},
{id:'lettres',t:'Lettres d’octobre',a:'Salomé Diard',g:'Lettres',kind:'prose',fmt:'Épistolaire',n:12,r:290,an:24,p:0,syn:'Une correspondance d’automne entre deux amies que la distance n’a pas séparées.'},
{id:'nuit',t:'Nuit blanche',a:'Paul Verdier',g:'Nouvelles',kind:'prose',fmt:'Recueil court',n:22,r:860,an:74,p:100,syn:'Huit nouvelles qui se passent entre minuit et l’aube.'}];
const CLUBS=[
{id:'veilleurs',n:'Les Veilleurs',b:'jardin',m:48,next:'Jeudi 20 h · chapitres 7 à 9',q:'Hélène aurait-elle dû ouvrir la lettre ?',mem:[['Nina',9],['Hugo',7],['Inès',6]]},
{id:'trait',n:'Cercle du trait',b:'ardoises',m:34,next:'Samedi 17 h · planche 4',q:'Que raconte le silence de la planche 4 ?',mem:[['Marc',5],['Camille',4],['Léa',3]]}];
const POSTS=[
{id:'p1',who:'Nina Laurent',ini:'NL',sub:'Le Jardin d’hiver · chapitre 7',type:'quote',q:'Elle a ouvert la lettre qu’il n’aurait jamais dû écrire, et le silence de la maison a changé.',book:'jardin',pid:'1',likes:24,cap:'Ce passage fait basculer tout le début du roman en une seule phrase.'},
{id:'p2',who:'Marc Lenoir',ini:'ML',role:'Auteur BD',sub:'L’Île aux ardoises · planche 4',type:'bd',book:'ardoises',pl:4,likes:41,cap:'Travail de cadrage sur la montée du brouillard avant le dialogue.'},
{id:'p3',who:'Anaïs Roche',ini:'AR',role:'Poétesse',sub:'Marées · poème VI',type:'quote',q:'À marée basse, la jetée garde encore la mémoire des pas qui n’ont pas fait demi-tour.',book:'marees',pid:'1',likes:32,cap:'Un poème né d’une promenade d’hiver au bord de l’eau.'}];
const RDS=[['NL','Nina','read/jardin',0],['ML','Marc','read/ardoises',0],['AR','Anaïs','read/marees',0],['CM','Camille','explore',1]];
const ACT=[['CM','<strong>Camille Martin</strong> a répondu à ta note dans <em>Le Jardin d’hiver</em>','read/jardin/1','il y a 12 min'],['ML','<strong>Marc Lenoir</strong> a commenté la case 2 de la planche 4','read/ardoises/4.2','il y a 3 h'],['LV','Les Veilleurs : nouvelle question de la semaine','clubs','hier'],['AR','<strong>Anaïs Roche</strong> a publié le poème VI de <em>Marées</em>','read/marees/1','lundi']];
const GEN=['Tout','Romans','BD','Poésie','Lettres','Nouvelles'],FS=[.9,1,1.15,1.3];

/* État (sauvegardé dans le navigateur si possible) */
const ME='Kéliann Mauger',LSK='libris-v3';
let S={liked:{},saved:{},follow:{},joined:{veilleurs:1},shelf:{jardin:'cours',ardoises:'cours',marees:'lire',lettres:'lire',nuit:'lu'},unread:2,lt:'cours',g:'Tout',q:'',posts:[],fs:1,focus:false,sel:'1',selB:'',pl:4,rep:null,lh:'',
notes:{'jardin:1':[{u:'Camille Martin',t:'J’ai relu cette phrase trois fois. On sent toute l’hésitation.',r:[{u:'Élise Marchand',a:1,t:'Merci Camille, c’est la ligne que j’ai le plus retravaillée.'}]}],'jardin:2':[{u:'Hugo Bernard',t:'Belle image du jardin qui attend sous la pluie.',r:[]}],'jardin:3':[{u:'Inès Leroy',t:'L’encre qui a coulé : un détail magnifique.',r:[]}],'ardoises:3.1':[{u:'Camille Martin',t:'Le grand plan large installe tout de suite l’isolement de l’île.',r:[]}],'ardoises:4.2':[{u:'Marc Lenoir',a:1,t:'J’ai volontairement laissé peu de texte pour que le regard s’arrête sur la porte.',r:[]}],'ardoises:4.3':[{u:'Hugo Bernard',t:'La case basse resserre l’attention juste avant la suite.',r:[]}],'marees:1':[{u:'Nina Laurent',t:'« N’ont pas fait demi-tour » : toute la nostalgie tient là.',r:[]}]}};
try{Object.assign(S,JSON.parse(localStorage.getItem(LSK)||'{}'))}catch(e){}
/* lh (dernier lien) et rep (réponse en cours) ne valent que pour la visite en cours */
S.lh='';S.rep=null;
const keep=()=>{try{const{lh,rep,...o}=S;localStorage.setItem(LSK,JSON.stringify(o))}catch(e){}};
const notify=m=>{const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(notify._t);notify._t=setTimeout(()=>t.classList.remove('on'),2000)};
const bk=id=>BOOKS.find(b=>b.id===id);
let CB='jardin';

/* Navigation */
const NAV=[['feed','Accueil','feed'],['explore','Catalogue','explore'],['bd','Planche BD','read/ardoises','mh'],['clubs','Cercles','clubs'],['activity','Activité','activity','mh'],['library','Bibliothèque','library'],['profile','Profil','profile']];
$('#rail').innerHTML=`<a class="wm" href="#feed"><b>Libris</b><i></i></a><nav class="nl">${NAV.map(([v,l,h,c=''])=>`<button class="ni ${c}" data-v="${v}" data-href="${h}" aria-label="${l}">${ic(v)}<span class="nt">${l}</span>${v==='activity'?'<span class="dotb" id="dotb"></span>':''}</button>`).join('')}</nav><button class="bw" id="openDlg">${ic('pen')}<span>Noter un extrait</span></button>`;
$('#mtop').innerHTML=`<span>Libris<span style="color:var(--v)">.</span></span><div><button class="bo" data-href="activity">Activité</button><button class="bo" id="openDlgM">Noter</button></div>`;
const VIEWS=['feed','explore','book','read','clubs','activity','library','profile'],ALIAS={reader:'read/jardin',bd:'read/ardoises'};

/* Vues */
function renderPost(p){
  const b=bk(p.book),n=p.likes+(S.liked[p.id]?1:0);let body='';
  if(p.type==='quote')body=`<div class="folio"><div class="lab" style="margin-bottom:14px">${b?esc(b.fmt)+' · '+esc(b.g):'Note personnelle'}</div><blockquote class="fq" style="margin:0">« <mark data-n="0" style="cursor:default">${esc(p.q)}</mark> »</blockquote><div class="ff">${b?`<div class="br">${cov(b.id,30,44)}<div><div style="font-weight:600;font-size:13px">${esc(b.t)}</div><div class="mut">${esc(b.a)}</div></div></div><button class="bo" data-href="read/${b.id}/${p.pid}">Lire la page</button>`:'<span class="mut">Publié par toi</span>'}</div></div>`;
  if(p.type==='bd')body=`<div class="bdb"><div class="lab" style="padding-bottom:10px">Planche ${p.pl} · cliquer une case pour annoter</div>${board(p.pl,null,true,b.id)}<div class="ff"><span class="mut">${esc(b.a)}</span><button class="bo" data-href="read/${b.id}/${p.pl}.1">Ouvrir la planche</button></div></div>`;
  return `<article class="entry"><div class="eh"><div class="ea"><span class="mono">${p.ini}</span><div><span class="at">${esc(p.who)}${p.role?`<span class="role">${p.role}</span>`:''}</span><span class="ec">${esc(p.sub)}</span></div></div>${p.who===ME?'':`<button class="fl ${S.follow[p.who]?'act':''}" data-act="follow" data-id="${esc(p.who)}">${S.follow[p.who]?'Suivi':'Suivre'}</button>`}</div>${body}
<div class="act"><div style="display:flex;gap:4px"><button class="ia ${S.liked[p.id]?'liked':''}" data-act="like" data-id="${p.id}" aria-pressed="${!!S.liked[p.id]}">${ic('heart')}<span>${n}</span></button><button class="ia" data-href="${p.type==='bd'?'read/'+b.id+'/'+p.pl+'.1':b?'read/'+b.id+'/'+p.pid:'library'}">${ic('comment')}<span>Annoter</span></button></div><button class="ia ${S.saved[p.id]?'saved':''}" data-act="save" data-id="${p.id}" aria-pressed="${!!S.saved[p.id]}">${ic('save')}<span>${S.saved[p.id]?'Dans ma pile':'Garder'}</span></button></div>
${p.cap?`<div class="cap"><strong>${esc(p.who)}</strong> — ${esc(p.cap)}</div>`:''}</article>`}
function rFeed(){$('#v-feed').innerHTML=`<div class="rn">${RDS.map(([i,n,h,s])=>`<button class="rb" data-href="${h}"><div class="rr ${s?'seen':''}"><span class="mono">${i}</span></div>${n}</button>`).join('')}</div>`+[...S.posts,...POSTS].map(renderPost).join('')}
function rGrid(){const q=S.q.trim().toLowerCase(),L=BOOKS.filter(b=>(S.g==='Tout'||b.g===S.g)&&(b.t+' '+b.a+' '+b.fmt).toLowerCase().includes(q));
  $('#grid').innerHTML=L.length?L.map(b=>`<button class="bt" data-href="book/${b.id}"><div class="cw">${cover(b.id)}</div><div><div class="btt">${esc(b.t)}</div><div class="mut">${esc(b.a)} · ${esc(b.fmt)}</div></div></button>`).join(''):'<p class="em" style="grid-column:1/-1">Aucun ouvrage ne correspond. Essaie un autre titre ou un autre format.</p>'}
function rExplore(){$('#v-explore').innerHTML=`<input class="sb" id="q" type="search" placeholder="Rechercher un titre, un auteur, un format…" aria-label="Rechercher" value="${esc(S.q)}"><div class="pills">${GEN.map(g=>`<button class="pill ${S.g===g?'on':''}" data-act="genre" data-id="${g}">${g}</button>`).join('')}</div><div class="cg" id="grid"></div>`;
  $('#q').oninput=e=>{S.q=e.target.value;rGrid()};rGrid()}
function rBook(id){const b=bk(id)||BOOKS[0],sh=S.shelf[b.id];
  $('#v-book').innerHTML=`<div><button class="bo" data-href="explore">← Catalogue</button></div><div style="display:flex;gap:20px;align-items:center">${cov(b.id,118,176)}<div><div class="mut" style="margin-bottom:4px">${esc(b.g)} · ${esc(b.fmt)}</div><h1 style="margin-bottom:6px">${esc(b.t)}</h1><div style="color:var(--ink2);margin-bottom:8px">${esc(b.a)}</div><div class="mut">${b.r.toLocaleString('fr-FR')} lecteurs · ${b.an} annotations</div></div></div><p style="margin:0;font:400 17px/1.6 Newsreader,Georgia,serif;color:var(--ink2)">${esc(b.syn)}</p>
<div class="sg2" role="group" aria-label="Ma liste">${[['lire','À lire'],['cours','En cours'],['lu','Lu']].map(([v,l])=>`<button class="${sh===v?'on':''}" data-act="shelf" data-id="${b.id}" data-val="${v}">${l}</button>`).join('')}</div><div><button class="bi" data-href="read/${b.id}">${sh==='cours'?'Reprendre la lecture':'Ouvrir la lecture'}</button></div>`}
const nn=p=>(S.notes[CB+':'+p]||[]).reduce((a,n)=>a+1+n.r.length,0);
const seg=s=>typeof s==='string'?esc(s).replace(/\n/g,'<br>'):`<mark data-p="${s[0]}" data-n="${nn(s[0])}" tabindex="0" role="button" class="${S.sel===s[0]?'on':''}">${esc(s[1]).replace(/\n/g,'<br>')}</mark>`;
const blk=([t,c])=>t==='h'?`<h3 class="bh">${esc(c)}</h3>`:t==='p'?`<p>${c.map(seg).join('')}</p>`:t==='v'?`<p class="vs">${c.map(seg).join('')}</p>`:t==='k'?`<p class="kk">${esc(c)}</p>`:t==='r'?`<p class="sg">${esc(c).replace(/\n/g,'<br>')}</p>`:'<hr class="sp">';
function rRead(id,a2){
  const b=bk(id)||BOOKS[0],bd=b.kind==='bd';CB=b.id;
  if(!S.shelf[b.id]){S.shelf[b.id]='cours';keep();notify('Ajouté à « En cours »')}
  if(a2)S.sel=a2;else if(S.selB!==b.id)S.sel=bd?'4.1':'1';
  if(bd&&!/^\d\.\d$/.test(S.sel))S.sel='4.1';if(!bd&&S.sel.includes('.'))S.sel='1';
  S.selB=b.id;if(bd)S.pl=+S.sel.split('.')[0];
  const key=b.id+':'+S.sel,L=S.notes[key]||[],i=PLN.indexOf(S.pl);
  const lbl=bd?`Planche ${S.pl} · case ${S.sel.split('.')[1]}`:`Passage ${S.sel}`;
  $('#v-read').innerHTML=`<div class="rh"><button class="bo" data-href="${bd?'explore':'feed'}">← Retour</button><div><div class="ht">${esc(b.t)}</div><div class="hs">${esc(b.a)} · ${esc(b.fmt)}</div></div></div>`+
  (bd?`<div class="pn"><button class="bo" data-act="pl" data-id="-1" ${i<1?'disabled':''}>← Planche ${PLN[i-1]||''}</button><strong>Planche ${S.pl} sur ${PLN.join(' · ')}</strong><button class="bo" data-act="pl" data-id="1" ${i>PLN.length-2?'disabled':''}>Planche ${PLN[i+1]||''} →</button></div><div class="bdb">${board(S.pl,S.sel)}</div>`:
  `<div class="tb"><button class="bo" data-act="fs" data-id="-1" aria-label="Réduire le texte">A−</button><button class="bo" data-act="fs" data-id="1" aria-label="Agrandir le texte">A+</button><button class="bo" data-act="focus">${S.focus?'Quitter la lecture épurée':'Lecture épurée'}</button></div><div class="sheet" style="--fs:${FS[S.fs]}">${TXT[b.id].map(blk).join('')}</div>`)+
  `<div class="mb"><div class="lab" style="margin-bottom:6px">Dans la marge · ${lbl} (${L.reduce((a,n)=>a+1+n.r.length,0)})</div>${L.map((n,k)=>`<div class="mn"><strong>${esc(n.u)}</strong>${n.a?' <span class="role">Auteur·e</span>':''}<div style="color:var(--ink2);margin-top:3px">${esc(n.t)}</div>${n.r.map(r=>`<div class="rp"><strong>${esc(r.u)}</strong>${r.a?' <span class="role">Auteur·e</span>':''}<div style="color:var(--ink2)">${esc(r.t)}</div></div>`).join('')}${S.rep===k?`<form class="if" id="rf"><input id="ri" placeholder="Répondre à ${esc(n.u.split(' ')[0])}…" aria-label="Ta réponse" required><button class="bi">Envoyer</button></form>`:`<button class="ln" data-act="reply" data-id="${k}">Répondre à ${esc(n.u.split(' ')[0])}</button>`}</div>`).join('')||'<p class="em">Aucune note ici pour l’instant. Écris la première.</p>'}<form class="if" id="nf"><input id="ni" placeholder="Écrire une note dans la marge…" aria-label="Ta note" required><button class="bi">Annoter</button></form></div>`;
  $('#nf').onsubmit=e=>{e.preventDefault();const v=$('#ni').value.trim();if(!v)return;(S.notes[key]=S.notes[key]||[]).push({u:ME,t:v,r:[]});keep();rRead(id);notify('Note ajoutée')};
  const rf=$('#rf');if(rf)rf.onsubmit=e=>{e.preventDefault();const v=$('#ri').value.trim();if(!v)return;L[S.rep].r.push({u:ME,t:v});S.rep=null;keep();rRead(id);notify('Réponse envoyée')};
}
function rClubs(){$('#v-clubs').innerHTML='<h1>Cercles de lecture</h1>'+CLUBS.map(k=>{const b=bk(k.b),j=S.joined[k.id],u=b.kind==='bd'?'planche':'ch.',avg=k.mem.reduce((a,m)=>a+m[1],0)/k.mem.length,pc=Math.round(avg/b.n*100);
  return `<div class="lc" style="align-items:flex-start">${cov(b.id,64,96)}<div class="col"><strong>${esc(k.n)}</strong><span class="mut">Lecture : <em>${esc(b.t)}</em> · ${k.m+(j?1:0)} membres</span><div class="pt"><i style="width:${pc}%"></i></div><span class="mut">Avancement collectif : ${pc} % · ${esc(k.next)}</span><div class="chips">${k.mem.map(m=>`<span class="chip">${m[0]} · ${u} ${m[1]}</span>`).join('')}</div><div class="q">Question de la semaine : ${esc(k.q)}</div><div style="display:flex;gap:8px;margin-top:10px"><button class="${j?'bo':'bi'}" data-act="join" data-id="${k.id}">${j?'Quitter':'Rejoindre'}</button><button class="bo" data-href="read/${b.id}">Ouvrir la lecture</button></div></div></div>`}).join('')}
function rActivity(){const u=S.unread;S.unread=0;keep();$('#v-activity').innerHTML='<h1>Activité</h1>'+ACT.map(([i,t,h,d],n)=>`<button class="lc" style="text-align:left;width:100%" data-href="${h}"><span class="mono">${i}</span><div class="col"><span>${t}</span><span class="mut">${d}</span></div>${n<u?'<span class="dotb" style="position:static" aria-label="Nouveau"></span>':''}</button>`).join('')}
function rLibrary(){const T=[['cours','En cours'],['lire','À lire'],['lu','Lus']],L=BOOKS.filter(b=>S.shelf[b.id]===S.lt);
  $('#v-library').innerHTML=`<h1>Bibliothèque</h1><div class="sg2">${T.map(([v,l])=>`<button class="${S.lt===v?'on':''}" data-act="lt" data-id="${v}">${l} (${BOOKS.filter(b=>S.shelf[b.id]===v).length})</button>`).join('')}</div>`+
  (L.map(b=>`<div class="lc">${cov(b.id,56,84)}<div class="col"><strong>${esc(b.t)}</strong><span class="mut">${esc(b.a)} · ${esc(b.fmt)}</span>${S.lt==='cours'?`<div class="pt"><i style="width:${b.p}%"></i></div><span class="mut">Étape ${Math.round(b.n*b.p/100)} sur ${b.n}</span>`:''}</div><button class="bo" data-href="${S.lt==='cours'?'read/'+b.id:'book/'+b.id}">${S.lt==='cours'?'Reprendre':'Ouvrir'}</button></div>`).join('')||'<p class="em">Rien ici pour l’instant. Ajoute un ouvrage depuis le catalogue.</p>')}
function rProfile(){const mine=BOOKS.filter(b=>S.shelf[b.id]),nt=Object.values(S.notes).flat().reduce((a,n)=>a+(n.u===ME)+n.r.filter(r=>r.u===ME).length,0);
  $('#v-profile').innerHTML=`<div style="display:flex;gap:18px;align-items:center"><span class="mono lg">KM</span><div><h1>${ME}</h1><div class="mut" style="margin-top:4px">${mine.length} ouvrages · ${nt} notes · ${Object.keys(S.joined).filter(k=>S.joined[k]).length} cercle actif · ${S.posts.length} extrait${S.posts.length>1?'s':''}</div></div></div><div class="lab">Ma pile de lecture</div><div class="cg">${mine.map(b=>`<button class="bt" data-href="book/${b.id}"><div class="cw">${cover(b.id)}</div><div><div class="btt">${esc(b.t)}</div><div class="mut">${esc(b.a)}</div></div></button>`).join('')||'<p class="em">Ta pile est vide.</p>'}</div>`+(S.posts.length?`<div class="lab">Mes extraits</div>`+S.posts.map(p=>`<div class="folio"><p class="fq" style="margin:0;font-size:18px">« ${esc(p.q)} »</p></div>`).join(''):'')}
function rSide(){const j=CLUBS.find(k=>S.joined[k.id]);$('#side').innerHTML=`<div class="sr"><div style="display:flex;align-items:center;gap:10px"><span class="mono">KM</span><div><div style="font-weight:600;font-size:13.5px">${ME}</div><div class="mut">Romans · BD · Poésie</div></div></div><button class="fl" data-href="profile">Profil</button></div>${j?`<div class="cd"><div class="lab" style="margin-bottom:6px">Prochain rendez-vous</div><strong>${esc(j.n)}</strong><div class="mut">${esc(j.next)}</div><div class="q">${esc(j.q)}</div></div>`:''}<div class="cd"><div class="lab" style="margin-bottom:6px">Formats sur Libris</div><div style="font-size:13px;color:var(--ink2)">Feuilletons de roman, planches de BD annotables, poèmes, correspondances et nouvelles.</div></div>`}

const ROUTES={feed:rFeed,explore:rExplore,book:rBook,read:rRead,clubs:rClubs,activity:rActivity,library:rLibrary,profile:rProfile};
function render(){
  let h=location.hash.slice(1)||'feed';if(ALIAS[h])h=ALIAS[h];
  const [v0,a1,a2]=h.split('/'),v=VIEWS.includes(v0)?v0:'feed',fresh=location.hash!==S.lh;S.lh=location.hash;
  $$('.view').forEach(el=>el.classList.toggle('on',el.id==='v-'+v));
  const act=v==='read'?(a1==='ardoises'?'bd':''):v==='book'?'explore':v;
  $$('.ni[data-v]').forEach(b=>b.classList.toggle('on',b.dataset.v===act));
  document.body.classList.toggle('focus',!!S.focus&&v==='read');
  ROUTES[v](a1,fresh?a2:undefined);rSide();
  const d=$('#dotb');if(d)d.style.display=S.unread?'block':'none';
}
addEventListener('hashchange',()=>{render();scrollTo(0,0)});

const dlg=$('#dlg');
document.addEventListener('click',e=>{
  if(e.target===dlg){dlg.close();return}
  const h=e.target.closest('[data-href]');if(h){e.preventDefault();if(dlg.open)dlg.close();location.hash=h.dataset.href;return}
  const a=e.target.closest('[data-act]');
  if(a){const id=a.dataset.id;
    ({like:()=>S.liked[id]=!S.liked[id],save:()=>{S.saved[id]=!S.saved[id];notify(S.saved[id]?'Ajouté à ta pile':'Retiré de ta pile')},follow:()=>S.follow[id]=!S.follow[id],join:()=>{S.joined[id]=!S.joined[id];notify(S.joined[id]?'Cercle rejoint':'Cercle quitté')},
    shelf:()=>{const v=a.dataset.val;S.shelf[id]===v?delete S.shelf[id]:S.shelf[id]=v},genre:()=>S.g=id,lt:()=>S.lt=id,
    fs:()=>S.fs=Math.max(0,Math.min(3,S.fs+ +id)),focus:()=>S.focus=!S.focus,panel:()=>{S.sel=id;S.rep=null},reply:()=>S.rep=+id,
    pl:()=>{S.sel=PLN[PLN.indexOf(S.pl)+ +id]+'.1';S.rep=null}})[a.dataset.act]();
    keep();render();return}
  const m=e.target.closest('mark[data-p]');if(m){S.sel=m.dataset.p;S.rep=null;keep();render()}
});
document.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.matches('mark[data-p]')){e.preventDefault();S.sel=e.target.dataset.p;S.rep=null;keep();render()}});
$('#openDlg').onclick=$('#openDlgM').onclick=()=>dlg.showModal();
$('#cl').onclick=()=>dlg.close();
$('#pub').onclick=()=>{const v=$('#cx').value.trim();if(!v){notify('Écris quelque chose d’abord');return}
  S.posts.unshift({id:'u'+Date.now(),who:ME,ini:'KM',sub:'À l’instant',type:'quote',q:v,book:'',likes:0,cap:''});keep();$('#cx').value='';dlg.close();
  if(location.hash==='#feed'||!location.hash)render();else location.hash='feed';notify('Extrait publié')};
render();
