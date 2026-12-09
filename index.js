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
const WORDS=`ik vind leuk=mi piace
hij vindt leuk=gli piace
wij vinden leuk=ci piace
jullie vinden leuk=vi piace
zij vinden leuk=a loro piace~gli piace~piace loro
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
deze / dit (mannelijk)=questo
deze / dit (vrouwelijk)=questa
deze (mannelijk meervoud)=questi
deze (vrouwelijk meervoud)=queste
die / dat (mannelijk)=quello
die / dat (vrouwelijk)=quella
die (mannelijk meervoud)=quelli
die (vrouwelijk meervoud)=quelle`;
const SENT=`Hallo=Ciao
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
Ik werk in Bergamo voor Ryanair.=Lavoro a Bergamo per Ryanair.
Ik woon in Bergamo, dichtbij het treinstation.=Vivo a Bergamo, vicino alla stazione ferroviaria.
Ik kom uit België, Brussel.=Sono originario del Belgio, di Bruxelles.~Sono originaria del Belgio, di Bruxelles.
Ik praat een beetje Italiaans.=Parlo un po' di italiano.
Ik ben nog aan het oefenen.=Sto ancora facendo pratica.
Ik ben op zoek naar een paar goede Cubaanse sigaren.=Sto cercando qualche buon sigaro cubano.
Ik houd van Cohiba en Montecristo, maar sta open voor nieuwe aanbevelingen.=Mi piacciono Cohiba e Montecristo, ma sono aperto a nuovi consigli.
Oké, ik neem hier 2 van.=Ok, ne prendo due.
Ik neem deze.=Prendo questo.~Prendo questa.
Hoeveel kosten deze?=Quanto costano?
Mag ik 2 zakken alstublieft?=Posso avere due sacchetti, per favore?
Sorry mevrouw, deze kassa werkt niet.=Mi dispiace, signora, questa cassa non funziona.
Kan u komen helpen alstublieft?=Potrebbe venire ad aiutarci, per favore?`;

const $=s=>document.querySelector(s);
const load=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))||d}catch(e){return d}};
const save=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
let stats=load('it-stats',{}),own=load('it-own',[]),mode='type',cat='all',queue=[],cur,done,asked,good,total,last;

function items(){
    const out=[],P=[['Ik',0,['io']],['Jij',1,['tu']],['Hij/zij',2,['lui/lei','lui','lei']],['Wij',3,['noi']],['Jullie',3,['voi']],['Zij',3,['loro']]];
    VERBS.split('\n').forEach(l=>{const[inf,r]=l.split(':'),[nl,it]=r.split('|').map(x=>x.split(','));
        P.forEach(([p,d,pr],i)=>out.push({cat:'verbs',nl:`${p} ${nl[d]}`,it:`${pr[0]} ${it[i]}`,alts:[it[i],...pr.map(x=>x+' '+it[i])],hint:'werkwoord: '+inf,verb:inf,person:i}))});
    const add=(txt,c)=>txt.split('\n').forEach(l=>{const[nl,r]=l.split('='),a=r.split('~');out.push({cat:c,nl,it:a[0],alts:a})});
    add(WORDS,'words');add(SENT,'sentences');
    own.forEach(([nl,it])=>out.push({cat:'mine',nl,it,alts:[it]}));
    out.forEach(x=>x.id=x.nl+'|'+x.it);
    return out;
}
const hard=x=>{const s=stats[x.id];return s&&s.w>0&&s.s<3};
const weight=x=>{const s=stats[x.id];return!s?3:hard(x)?4+4*s.w/(s.r+s.w):Math.max(.3,1.5-s.s*.3)};
const norm=s=>s.toLowerCase().replace(/[’‘`´]/g,"'").replace(/[.,!?;:"]/g,'').replace(/\s+/g,' ').trim();
const plain=s=>norm(s).normalize('NFD').replace(/[\u0300-\u036f']/g,'');

function start(){
    const pool=items().filter(x=>cat==='all'||(cat==='difficult'?hard(x):x.cat===cat));
    // weighted random pick of 10: difficult and new items come up more often
    queue=pool.map(x=>[Math.random()**(1/weight(x)),x]).sort((a,b)=>b[0]-a[0]).slice(0,10).map(a=>a[1]);
    total=queue.length;asked=new Set();good=0;next();
}
function nav(){
    const mk=(el,list,sel,fn)=>{$(el).innerHTML='';list.forEach(([k,t])=>{const b=document.createElement('button');b.textContent=t;b.className=k===sel?'on':'';b.onclick=()=>{fn(k);nav()};$(el).append(b)})};
    mk('#modes',[['type','Type it'],['choice','Multiple choice'],['list','My progress'],['add','Add words']],mode,k=>{mode=k;k==='list'?progress():k==='add'?adder():start()});
    const c=[['all','Everything'],['verbs','Verbs'],['words','Words'],['sentences','Sentences'],['difficult',`Difficult (${items().filter(hard).length})`]];
    if(own.length)c.push(['mine','My own']);
    $('#cats').hidden=mode==='list'||mode==='add';
    mk('#cats',c,cat,k=>{cat=k;start()});
}
function next(){
    cur=queue.shift();done=false;
    if(!cur){
        $('#app').innerHTML=total?`<div class="card"><div class="prompt">${good} of ${total} right first time</div><button class="go" id="again">Practise 10 more</button></div>`:`<div class="card">Nothing here yet. Pick another set; words you miss show up under Difficult.</div>`;
        if(total)$('#again').onclick=start;return;
    }
    let h=`<div class="card"><div class="dim">${queue.length+1} left in this round${cur.hint?', '+esc(cur.hint):''}</div><div class="prompt">${esc(cur.nl)}</div>`;
    if(mode==='type')h+=`<input id="in" placeholder="Type it in Italian" aria-label="Your answer in Italian" autocomplete="off" autocapitalize="off" spellcheck="false"><div class="row" id="acc"></div><div class="row"><button class="go" id="check">Check</button><button id="skip">I don’t know</button></div>`;
    else h+='<div id="opts"></div>';
    $('#app').innerHTML=h+'<div id="fb"></div></div>';
    if(mode==='type'){
        [...'àèéìòù'].forEach(ch=>{const b=document.createElement('button');b.textContent=ch;b.onclick=()=>{const i=$('#in');i.setRangeText(ch,i.selectionStart,i.selectionEnd,'end');i.focus()};$('#acc').append(b)});
        $('#check').onclick=()=>{if($('#in').value.trim())check($('#in').value)};
        $('#skip').onclick=()=>check('');
        $('#in').focus();
    }else choices();
}
// Smart distractors: same verb in another person, same person of another verb, or lookalike phrases
function choices(){
    const all=items().filter(x=>norm(x.it)!==norm(cur.it)&&x.nl!==cur.nl);
    const grams=s=>new Set([...plain(s)].map((c,i,a)=>c+a[i+1]));
    const mine=grams(cur.it);
    const sim=x=>{const g=grams(x.it);return 2*[...g].filter(v=>mine.has(v)).length/(g.size+mine.size)+(x.cat===cur.cat?.4:0)+Math.random()*.25};
    const ranked=all.map(x=>[sim(x),x]).sort((a,b)=>b[0]-a[0]).map(a=>a[1]);
    const picks=cur.verb?[...shuffle(all.filter(x=>x.verb===cur.verb)).slice(0,2),...shuffle(all.filter(x=>x.person===cur.person)),...ranked]:ranked;
    const opts=[cur.it];
    for(const x of picks){if(opts.length===4)break;if(!opts.some(o=>norm(o)===norm(x.it)))opts.push(x.it)}
    shuffle(opts).forEach(o=>{const b=document.createElement('button');b.className='opt';b.textContent=o;b.onclick=()=>{if(done)return;
        document.querySelectorAll('.opt').forEach(n=>{n.disabled=true;if(n.textContent===cur.it)n.classList.add('right')});
        if(o!==cur.it)b.classList.add('wrong');check(o)};$('#opts').append(b)});
}
function check(ans){
    if(done)return;done=true;
    const exact=cur.alts.some(a=>norm(a)===norm(ans)),ok=exact||cur.alts.some(a=>plain(a)===plain(ans));
    const first=!asked.has(cur.id);asked.add(cur.id);
    last={before:stats[cur.id]?{...stats[cur.id]}:null,first};
    record(ok,first);
    if(!ok)queue.splice(3,0,cur);
    if(mode==='type'){$('#in').readOnly=true;$('#check').disabled=$('#skip').disabled=true}
    $('#fb').innerHTML=`<p class="${ok?'ok':'no'}"><b>${ok?(exact?'Esatto!':'Right, but watch the accents.'):'Not quite. It comes back in a moment.'}</b></p><p class="prompt">${esc(cur.it)}</p><div class="row"><button class="go" id="next">Next</button><button id="say">Hear it</button>${!ok&&ans&&mode==='type'?'<button id="mine">My answer was right too</button>':''}</div>`;
    $('#next').onclick=next;
    $('#say').onclick=()=>{if(!window.speechSynthesis)return;const u=new SpeechSynthesisUtterance(cur.it);u.lang='it-IT';u.rate=.85;speechSynthesis.cancel();speechSynthesis.speak(u)};
    if($('#mine'))$('#mine').onclick=()=>{last.before?stats[cur.id]=last.before:delete stats[cur.id];record(true,last.first);const i=queue.indexOf(cur);if(i>-1)queue.splice(i,1);next()};
    setTimeout(()=>$('#next')&&$('#next').focus(),50);
}
function record(ok,first){
    const s=stats[cur.id]||{r:0,w:0,s:0};
    if(ok){s.r++;if(first){s.s++;good++}}else{s.w++;s.s=0}
    stats[cur.id]=s;save('it-stats',stats);
}
document.addEventListener('keydown',e=>{
    if(e.key==='Enter'&&e.target.id==='in'){e.preventDefault();if(e.repeat)return;done?next():$('#check').click()}
});
function progress(){
    const all=items(),h=all.filter(hard).sort((a,b)=>stats[b.id].w-stats[a.id].w);
    $('#app').innerHTML=`<div class="card"><p>You have practised ${all.filter(x=>stats[x.id]).length} of ${all.length} items. ${h.length} are difficult. An item leaves this list after 3 rounds in a row without a mistake.</p><ul>${h.map(x=>`<li><b>${esc(x.nl)}</b>: ${esc(x.it)} <span class="dim">(missed ${stats[x.id].w}×)</span></li>`).join('')}</ul><button id="reset">Reset progress</button></div>`;
    let sure=false;
    $('#reset').onclick=e=>{if(!sure){sure=true;e.target.textContent='Click again to erase everything';return}stats={};save('it-stats',stats);progress();nav()};
}
function adder(){
    $('#app').innerHTML=`<div class="card"><p>One per line: Dutch = Italian. Lines pasted with a tab between them work too.</p><textarea id="new" rows="8" placeholder="de rekening = il conto"></textarea><div class="row"><button class="go" id="addb">Add words</button><button id="clear">Remove my own words</button></div><p id="msg">${own.length} of your own words saved.</p></div>`;
    $('#addb').onclick=()=>{const rows=$('#new').value.split('\n').map(l=>l.split(/\t|=/).map(x=>x.trim())).filter(r=>r.length===2&&r[0]&&r[1]);
        own.push(...rows);save('it-own',own);$('#new').value='';$('#msg').textContent=`Added ${rows.length}. You now have ${own.length}.`;nav()};
    let sure=false;
    $('#clear').onclick=e=>{if(!sure){sure=true;e.target.textContent='Click again to remove';return}own=[];save('it-own',own);if(cat==='mine')cat='all';adder();nav()};
}
nav();start();
