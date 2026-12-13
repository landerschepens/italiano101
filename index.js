// Verbs: Dutch ik,jij,hij,plural | Italian io,tu,lui,noi,voi,loro
const VERBS=`zijn:ben,bent,is,zijn|sono,sei,è,siamo,siete,sono
hebben:heb,hebt,heeft,hebben|ho,hai,ha,abbiamo,avete,hanno
doen:doe,doet,doet,doen|faccio,fai,fa,facciamo,fate,fanno
zetten:zet,zet,zet,zetten|metto,metti,mette,mettiamo,mettete,mettono
gaan:ga,gaat,gaat,gaan|vado,vai,va,andiamo,andate,vanno
willen:wil,wil,wil,willen|voglio,vuoi,vuole,vogliamo,volete,vogliono
moeten:moet,moet,moet,moeten|devo,devi,deve,dobbiamo,dovete,devono
weten:weet,weet,weet,weten|so,sai,sa,sappiamo,sapete,sanno
kennen:ken,kent,kent,kennen|conosco,conosci,conosce,conosciamo,conoscete,conoscono
zeggen:zeg,zegt,zegt,zeggen|dico,dici,dice,diciamo,dite,dicono
spreken:spreek,spreekt,spreekt,spreken|parlo,parli,parla,parliamo,parlate,parlano
begrijpen:begrijp,begrijpt,begrijpt,begrijpen|capisco,capisci,capisce,capiamo,capite,capiscono
denken:denk,denkt,denkt,denken|penso,pensi,pensa,pensiamo,pensate,pensano
vinden:vind,vindt,vindt,vinden|trovo,trovi,trova,troviamo,trovate,trovano
kijken:kijk,kijkt,kijkt,kijken|guardo,guardi,guarda,guardiamo,guardate,guardano
zien:zie,ziet,ziet,zien|vedo,vedi,vede,vediamo,vedete,vedono
luisteren:luister,luistert,luistert,luisteren|ascolto,ascolti,ascolta,ascoltiamo,ascoltate,ascoltano
horen:hoor,hoort,hoort,horen|sento,senti,sente,sentiamo,sentite,sentono
nemen:neem,neemt,neemt,nemen|prendo,prendi,prende,prendiamo,prendete,prendono
geven:geef,geeft,geeft,geven|do,dai,dà,diamo,date,danno
kopen:koop,koopt,koopt,kopen|compro,compri,compra,compriamo,comprate,comprano
betalen:betaal,betaalt,betaalt,betalen|pago,paghi,paga,paghiamo,pagate,pagano
vragen:vraag,vraagt,vraagt,vragen|chiedo,chiedi,chiede,chiediamo,chiedete,chiedono
antwoorden:antwoord,antwoordt,antwoordt,antwoorden|rispondo,rispondi,risponde,rispondiamo,rispondete,rispondono
aan het … zijn:ben aan het,bent aan het,is aan het,zijn aan het|sto,stai,sta,stiamo,state,stanno
op zoek zijn:ben op zoek,bent op zoek,is op zoek,zijn op zoek|sto cercando,stai cercando,sta cercando,stiamo cercando,state cercando,stanno cercando`;
// Dutch=Italian (extra accepted answers after ~)
const WORDS=`# Likes (mi piace)
ik vind leuk=mi piace
hij vindt leuk=gli piace
wij vinden leuk=ci piace
jullie vinden leuk=vi piace
zij vinden leuk=a loro piace~gli piace~piace loro
# Connecting words
en=e
of=o
maar=ma
echter=però~tuttavia
omdat=perché
dus=quindi
ook=anche
als=se
wanneer=quando
of anders=oppure
voor=per
# This and that
deze / dit (mannelijk)=questo
deze / dit (vrouwelijk)=questa
deze (mannelijk meervoud)=questi
deze (vrouwelijk meervoud)=queste
die / dat (mannelijk)=quello
die / dat (vrouwelijk)=quella
die (mannelijk meervoud)=quelli
die (vrouwelijk meervoud)=quelle`;
const SENT=`# Coffee shop
Hallo=Ciao
Hoe gaat het ermee?=Come va?
Mag ik een flat white alstublieft?=Posso avere un flat white, per favore?
Met bonen uit Guatemala.=Con chicchi del Guatemala.
Met deze bonen.=Con questi chicchi.
Ik heb nog bonen nodig.=Ho ancora bisogno di chicchi.
Ik zoek iets fruitigs.=Cerco qualcosa di fruttato.
Liefst iets zurigs.=Preferibilmente qualcosa di acidulo.
Met een sterke body.=Con un corpo deciso.
Verkopen jullie dat ook?=Vendete anche quello?
Hoeveel kost dit?=Quanto costa?~Quanto costa questo?
Wat is dit juist?=Di cosa si tratta esattamente?
Wat zit erin?=Cosa c'è dentro?
# In the car
Kom op, het is groen!=Dai, verde! Muoviti!~Daiiii, verde! Muoviti!
Hé! Ben je gek?! Kijk waar je rijdt!=Oh! Ma sei matto?! Guarda dove vai!
Slaapt die achter het stuur?!=Ma questo dorme al volante?!
Mijn hemel, hier komen we nooit meer uit!=Mamma mia, non se ne esce più!
Hoe kun je in godsnaam zo parkeren?!=Ma come cazzo parcheggi?!
Kom op, vooruit!=Dai, muoviti!
Wat een verkeer!=Che traffico!
Ben je gek of zo?!=Ma sei scemo?
Wie heeft jou een rijbewijs gegeven?=Chi ti ha dato la patente?!
Moet je die idioot nou zien!=Ma guarda questo coglione!
# Smalltalk
Ik werk in Bergamo voor Ryanair.=Lavoro a Bergamo per Ryanair.
Ik woon in Bergamo, dichtbij het treinstation.=Vivo a Bergamo, vicino alla stazione ferroviaria.
Ik kom uit België, Brussel.=Sono originario del Belgio, di Bruxelles.~Sono originaria del Belgio, di Bruxelles.
Ik praat een beetje Italiaans.=Parlo un po' di italiano.
Ik ben nog aan het oefenen.=Sto ancora facendo pratica.
# Cigar shop
Ik ben op zoek naar een paar goede Cubaanse sigaren.=Sto cercando qualche buon sigaro cubano.
Ik houd van Cohiba en Montecristo, maar sta open voor nieuwe aanbevelingen.=Mi piacciono Cohiba e Montecristo, ma sono aperto a nuovi consigli.
Oké, ik neem hier 2 van.=Ok, ne prendo due.
Ik neem deze.=Prendo questo.~Prendo questa.
Hoeveel kosten deze?=Quanto costano?
# Supermarket
Mag ik 2 zakken alstublieft?=Posso avere due sacchetti, per favore?
Sorry mevrouw, deze kassa werkt niet.=Mi dispiace, signora, questa cassa non funziona.
Kan u komen helpen alstublieft?=Potrebbe venire ad aiutarci, per favore?`;


const $=s=>document.querySelector(s);
const load=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))||d}catch(e){return d}};
const save=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const norm=s=>s.toLowerCase().replace(/[’‘`´]/g,"'").replace(/[.,!?;:"]/g,'').replace(/\s+/g,' ').trim();
const plain=s=>norm(s).normalize('NFD').replace(/[\u0300-\u036f']/g,'');
let stats=load('it-stats',{}),own=load('it-own',[]),mode=load('it-mode','type'),set,queue=[],cur,done,asked,good,total,last;

function items(){
  const out=[],P=[['Ik',0,['io']],['Jij',1,['tu']],['Hij/zij',2,['lui/lei','lui','lei']],['Wij',3,['noi']],['Jullie',3,['voi']],['Zij',3,['loro']]];
  VERBS.split('\n').forEach(l=>{const[inf,r]=l.split(':'),[nl,it]=r.split('|').map(x=>x.split(','));
    P.forEach(([p,d,pr],i)=>out.push({set:inf,group:'Verbs',nl:`${p} ${nl[d]}`,it:`${pr[0]} ${it[i]}`,alts:[it[i],...pr.map(x=>x+' '+it[i])],hint:inf,verb:inf,person:i}))});
  const add=(txt,group)=>{let s;txt.split('\n').forEach(l=>{if(l[0]==='#'){s=l.slice(2);return}const[nl,r]=l.split('='),a=r.split('~');out.push({set:s,group,nl,it:a[0],alts:a})})};
  add(WORDS,'Words');add(SENT,'Situations');
  own.forEach(([nl,it])=>out.push({set:'My own words',group:'Mine',nl,it,alts:[it]}));
  out.forEach(x=>x.id=x.nl+'|'+x.it);
  return out;
}
const hard=x=>{const s=stats[x.id];return s&&s.w>0&&s.s<3};
const setItems=name=>items().filter(x=>name==='Difficult'?hard(x):x.set===name);
const btn=(text,fn,cls)=>{const b=document.createElement('button');b.innerHTML=text;b.className=cls||'';b.onclick=fn;return b};

function home(){
  set=null;const all=items(),app=$('#app');app.innerHTML='<h1>Italiano 101</h1><p id="off" class="dim"></p>';offlineStatus();
  const tile=(name,list)=>{const h=list.filter(hard).length,k=list.filter(x=>stats[x.id]&&!hard(x)).length;
    return btn(`<b>${esc(name)}</b><small>${k}/${list.length} known${h&&name!=='Difficult'?`, ${h} difficult`:''}</small>`,()=>start(name),'tile')};
  const d=all.filter(hard);if(d.length)app.append(tile('Difficult',d));
  ['Situations','Words','Verbs','Mine'].forEach(g=>{const names=[...new Set(all.filter(x=>x.group===g).map(x=>x.set))];if(!names.length)return;
    const h=document.createElement('h2');h.textContent=g==='Mine'?'My own':g;const grid=document.createElement('div');grid.className='grid';
    names.forEach(n=>grid.append(tile(n,all.filter(x=>x.set===n))));app.append(h,grid)});
  app.append(btn('Add my own words',adder,'wide'));scrollTo(0,0);
}
// One set at a time: every item once, new and difficult ones first
function start(name){
  set=name;const rank=x=>hard(x)?0:stats[x.id]?2:1;
  queue=shuffle(setItems(name)).sort((a,b)=>rank(a)-rank(b));
  total=queue.length;asked=new Set();good=0;next();
}
function next(){
  cur=queue.shift();done=false;const app=$('#app');
  if(!cur){app.innerHTML=`<div class="card"><p class="prompt">${good} of ${total} right first time</p></div>`;
    app.append(btn('Practise this set again',()=>start(set),'go wide'),btn('Choose another set',home,'wide'));return}
  app.innerHTML=`<div class="row bar"></div><div class="dim">${esc(set)}, ${queue.length+1} to go${cur.hint&&set!==cur.hint?', '+esc(cur.hint):''}</div><p class="prompt">${esc(cur.nl)}</p><div id="work"></div><div id="fb" aria-live="polite"></div>`;
  $('.bar').append(btn('‹ Sets',home),btn(mode==='type'?'Switch to choices':'Switch to typing',()=>{mode=mode==='type'?'choice':'type';save('it-mode',mode);queue.unshift(cur);next()}));
  scrollTo(0,0);
  if(mode==='choice')return choices();
  $('#work').innerHTML='<input id="in" placeholder="In Italian" aria-label="Your answer in Italian" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" enterkeyhint="go"><div class="acc"></div><div class="row"></div>';
  [...'àèéìòù'].forEach(ch=>{const b=btn(ch,()=>{const i=$('#in');if(done)return;i.setRangeText(ch,i.selectionStart,i.selectionEnd,'end')});b.onpointerdown=e=>e.preventDefault();$('.acc').append(b)});
  const go=()=>{if($('#in').value.trim())check($('#in').value)};
  $('#work .row').append(btn('Check',go,'go grow'),btn('I don’t know',()=>check('')));
  $('#in').onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();if(!e.repeat&&!done)go()}};
  $('#in').focus();
}
function choices(){
  const all=items().filter(x=>norm(x.it)!==norm(cur.it)&&x.nl!==cur.nl);
  const grams=s=>new Set([...plain(s)].map((c,i,a)=>c+a[i+1]));
  const mine=grams(cur.it);
  const sim=x=>{const g=grams(x.it);return 2*[...g].filter(v=>mine.has(v)).length/(g.size+mine.size)+(x.set===cur.set?.4:0)+Math.random()*.25};
  const ranked=all.map(x=>[sim(x),x]).sort((a,b)=>b[0]-a[0]).map(a=>a[1]);
  const picks=cur.verb?[...shuffle(all.filter(x=>x.verb===cur.verb)).slice(0,2),...shuffle(all.filter(x=>x.person===cur.person)),...ranked]:ranked;
  const opts=[cur.it];
  for(const x of picks){if(opts.length===4)break;if(!opts.some(o=>norm(o)===norm(x.it)))opts.push(x.it)}
  shuffle(opts).forEach(o=>{const b=btn(esc(o),()=>{if(done)return;
    document.querySelectorAll('.opt').forEach(n=>{n.disabled=true;if(n.textContent===cur.it)n.classList.add('right')});
    if(o!==cur.it)b.classList.add('wrong');check(o)},'opt');$('#work').append(b)});
}
function record(ok,first){
  const s=stats[cur.id]||{r:0,w:0,s:0};
  if(ok){s.r++;if(first){s.s++;good++}}else{s.w++;s.s=0}
  stats[cur.id]=s;save('it-stats',stats);
}
function check(ans){
  if(done)return;done=true;
  const exact=cur.alts.some(a=>norm(a)===norm(ans)),ok=exact||cur.alts.some(a=>plain(a)===plain(ans));
  const first=!asked.has(cur.id);asked.add(cur.id);
  last=stats[cur.id]?{...stats[cur.id]}:null;
  record(ok,first);
  if(!ok)queue.splice(3,0,cur);
  if(mode==='type'){$('#in').blur();$('#in').readOnly=true;$('.acc').remove();$('#work .row').remove()}
  const fb=$('#fb');
  fb.innerHTML=`<p class="${ok?'ok':'no'}"><b>${ok?(exact?'Esatto!':'Right, but watch the accents.'):'Not quite. It comes back in a moment.'}</b></p><p class="prompt">${esc(cur.it)}</p>`;
  fb.append(btn('Next',next,'go wide'),btn('Hear it',()=>{if(!window.speechSynthesis)return;const u=new SpeechSynthesisUtterance(cur.it);u.lang='it-IT';u.rate=.85;speechSynthesis.cancel();speechSynthesis.speak(u)},'wide'));
  if(!ok&&ans&&mode==='type')fb.append(btn('My answer was right too',()=>{last?stats[cur.id]=last:delete stats[cur.id];record(true,first);const i=queue.indexOf(cur);if(i>-1)queue.splice(i,1);next()},'wide'));
}
function adder(){
  $('#app').innerHTML=`<div class="row bar"></div><p>One per line: Dutch = Italian.</p><textarea id="new" rows="8" placeholder="de rekening = il conto"></textarea><p id="msg">${own.length} of your own words saved.</p>`;
  $('.bar').append(btn('‹ Sets',home));
  $('#app').append(btn('Add words',()=>{const rows=$('#new').value.split('\n').map(l=>l.split(/\t|=/).map(x=>x.trim())).filter(r=>r.length===2&&r[0]&&r[1]);
    own.push(...rows);save('it-own',own);$('#new').value='';$('#msg').textContent=`Added ${rows.length}. You now have ${own.length}.`},'go wide'));
}
home();
async function offlineStatus(){
  const el=$('#off');if(!el)return;
  if(!('serviceWorker' in navigator)){el.textContent='Offline mode needs the https web address, not a file.';return}
  try{
    const reg=await navigator.serviceWorker.getRegistration();
    const ok=reg&&await caches.match('index.js',{ignoreSearch:true});
    if($('#off'))$('#off').textContent=ok?'✓ Ready for offline use':'Saving an offline copy… stay online a moment.';
  }catch(e){}
}
if('serviceWorker' in navigator){
  navigator.serviceWorker.register('sw.js').then(()=>navigator.serviceWorker.ready).then(()=>setTimeout(offlineStatus,800)).catch(()=>{});
  if(navigator.storage&&navigator.storage.persist)navigator.storage.persist().catch(()=>{});
}
