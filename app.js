'use strict';
const {lessons,courses,empty,parse,count,tough,progress}=Academy;
const root=document.querySelector('#root'), statusBox=document.querySelector('#status');
const key='gastone.academy.v1:'+location.pathname.replace(/index\.html$/,'');
const glyphs={
home:'M3 10 12 3l9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1Z',
path:'M6 17a3 3 0 1 1 0 6 3 3 0 1 1 0-6Zm12-16a3 3 0 1 1 0 6 3 3 0 1 1 0-6ZM9 20h8a4 4 0 1 0 0-8H7a4 4 0 0 1 0-8h8',
journal:'M6 3h13v18H6a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3Zm-3 15q0-3 3-3h13M8 7h7m-7 4h4',
shield:'M12 2q4 3 9 3v6q0 7-9 11Q3 18 3 11V5q5 0 9-3Zm-4 10 3 3 5-6',
settings:'M5 6h14M5 12h14M5 18h14M9 4v4m6 2v4m-5 2v4',
arrow:'M3 12h17m-7-7 7 7-7 7',back:'M21 12H4m7-7-7 7 7 7',next:'m9 6 6 6-6 6',
time:'M12 2a10 10 0 1 0 0 20 10 10 0 1 0 0-20Zm0 5v5l3 2',
check:'m4 12 5 5L20 6',plus:'M4 12h16M12 4v16',close:'M5 5l14 14M5 19 19 5',
lock:'M5 10h14v11H5ZM8 10V7a4 4 0 0 1 8 0v3m-4 4v3',
retry:'M3 11a9 9 0 1 1 2 7M3 5v6h6',
dots:'M4 7h6v10H4Zm10 0h6v10h-6Z',
goal:'M12 3a9 9 0 1 1-9 9 9 9 0 0 1 9-9ZM12 7a5 5 0 1 1-5 5 5 5 0 0 1 5-5Zm0 5 9-9',
paw:'M12 12c-3 0-8 5-7 8 1 3 5 1 7 1s6 2 7-1c1-3-4-8-7-8ZM6 9a2 2.7 0 1 0-4 0 2 2.7 0 1 0 4 0Zm16 0a2 2.7 0 1 0-4 0 2 2.7 0 1 0 4 0ZM11 5a2 3 0 1 0-4 0 2 3 0 1 0 4 0Zm6 0a2 3 0 1 0-4 0 2 3 0 1 0 4 0Z',
down:'M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5',share:'M12 15V2m-5 5 5-5 5 5M6 10H3v12h18V10h-3',
star:'M12 2l3 7 7 1-5 5 1 7-6-4-6 4 1-7-5-5 7-1Z'};
const icon=(k,n=22)=>`<svg aria-hidden="true" width="${n}" height="${n}" viewBox="0 0 24 24" fill="${k==='paw'?'currentColor':'none'}" stroke="currentColor" stroke-width="${k==='paw'?1:2}" stroke-linecap="round" stroke-linejoin="round"><path d="${glyphs[k]}"/></svg>`;
const escapeHTML=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const btn=(a,t,c='primary',more='')=>`<button type="button" class="${c}" data-action="${a}" ${more}>${t}</button>`;
const title=(t,back='home')=>`<header>${btn(back,icon('back'),'round','aria-label="Indietro"')}<h2>${t}</h2></header>`;
const dog='<img src="assets/basset.svg" alt="" class="dog">';
const sleepy=dog.replace("basset.svg","riposo.svg");
const pad=n=>String(n).padStart(2,'0');
const fmt=n=>pad(Math.floor(n/60))+':'+pad(n%60);
const date=t=>new Date(t).toLocaleString('it-IT',{dateStyle:'medium',timeStyle:'short'});
const vet='Con vomito, diarrea, malessere o appetito insolito sospendi il training e senti il veterinario. In caso di ingestione sospetta chiama subito il veterinario o il pronto soccorso veterinario, anche senza sintomi.';
const navs=[['home','Oggi'],['path','Percorso'],['journal','Diario'],['shield','Protezione']];
const nav=()=>'<nav aria-label="Principale">'+navs.map(([k,t])=>btn(k,icon(k,24)+t,page===k?'active':'',page===k?'aria-current="page"':'')).join('')+'</nav>';
let data=empty(),page='home',p,l,raw=null,warning='',timer,offline=false,recovery=false;
let pauseStart=0,selected=0,source='home',lastInfo='',pending=null,temporary=false;
function load(){
 try{raw=localStorage.getItem(key);if(raw)data=parse(raw)}
 catch{
   if(raw!==null){recovery=true;page='settings';warning='Archivio danneggiato. Ripristina la copia precedente o importa un backup.'}
   else{temporary=true;warning='Memoria locale non disponibile. Esporta i dati prima di chiudere.'}
 }
 if(data.draft)page=data.draft.end>data.draft.start||data.draft.stopped?'finish':'resume';
}
function commit(d,restore=false){
 if(!temporary){
  try{
   if(localStorage.getItem(key)!==raw){alert('Dati modificati in un’altra finestra. Riapri l’app per ricaricarli.');return false}
   if(raw&&!recovery)localStorage.setItem(key+'.prev',raw);
   const v=JSON.stringify(d);localStorage.setItem(key,v);raw=v;
  }catch{alert('Salvataggio non riuscito. Controlla lo spazio disponibile e riprova.');return false}
 }
 data=d;
 if(restore){recovery=false;if(!temporary)warning=''}
 return true;
}
function toast(msg){statusBox.textContent=msg;clearTimeout(timer);timer=setTimeout(()=>statusBox.textContent='',3600)}
const segments=(arr,total=10)=>'<div class="segments" aria-hidden="true">'+Array.from({length:total},(_,i)=>'<i class="'+(arr[i]===1?'yes':arr[i]===0?'later':'')+'"></i>').join('')+'</div>';
function home(){
 const today=new Date(),dateLabel=today.toLocaleDateString('it-IT',{weekday:'long',day:'numeric',month:'long'});
 const sessions=data.sessions.filter(s=>new Date(s.start).toDateString()===today.toDateString()).length;
 const mode=p.assist?'Ripasso guidato':p.done?'Mantenimento':'Missione del giorno';
 return `<header class="brand"><img src="assets/gastone.svg" alt=""><b>Gastone <span>Academy</span></b>${btn('settings',icon('settings',25),'round','aria-label="Impostazioni"')}</header>
 <div class="line day"><h1>Oggi</h1><span>${dateLabel}</span></div>
 <div class="layout"><section class="mission">
 <div class="scene"><img class="park" src="assets/park.svg" alt="">${dog}
 <div class="heroCopy ${l.group===1||l.group>=3?'long':''}"><span class="eyebrow">${icon('goal',17)} ${mode}</span>
 <h1>${courses[l.group]}</h1><h3>${l.title}</h3>
 <div class="meta">${icon('time',17)} 3–5 min <i></i> 5 prove</div></div></div>
 ${btn('setup',(p.assist?'Ripassa con calma':sessions?'Nuova sessione':'Inizia sessione')+icon('arrow'))}</section>
 <div class="side"><div class="line"><h2>I tuoi progressi</h2>${btn('path','Percorso '+icon('next',16),'link')}</div>
 <section class="card stats"><div class="row"><div class="medal">${icon('star',26)}</div><div class="grow"><h3>${p.done?'Percorso completato':'Livello '+(p.index+1)+' di '+lessons.length}</h3><small>${p.calm} session${p.calm===1?'e calma':'i calme'} · ${sessions} oggi</small></div><b class="score">${p.score}<small>/10</small></b></div>
 ${segments(p.window)}
 <p>${p.assist?'Prima un ripasso facile. I progressi restano.':p.done?'Continua a esercitarti con le protezioni.':'Obiettivo <b>8 su 10</b> in almeno 2 sessioni calme.'}</p></section>
 ${btn('walk',`<span class="badge peach">${icon('paw',25)}</span><span class="grow"><b>Registra passeggiata</b><small>Distrazioni, bocconi e note</small></span>${icon('plus',24)}`,'card row walk')}</div></div>`;
}
function pathPage(){
 return `<h1>Percorso</h1><p>${p.done?13:p.index} di 13 livelli completati · Sei tu a seguire il ritmo di Gastone.</p>
 <details class="card"><summary>Come si sale di livello?</summary><p>Contano le ultime 10 prove di sessioni standard complete e calme. Ne servono almeno 8 riuscite. Le barre verdi indicano i successi, quelle color miele le prove da ripetere.</p><p>Dopo due difficoltà consecutive, tre in totale, stress o una pausa anticipata, il prossimo giro è facilitato. Con 4 su 5 in calma torni alla prova standard. Ripassi e sessioni interrotte restano solo nel diario. Nessun livello si perde.</p></details>
 <div class="grid">${courses.map((c,g)=>`<section class="card"><span class="eyebrow">Capitolo 0${g+1}</span><h2>${c}</h2>${lessons.map((a,i)=>a.group!==g?'':btn('lesson-'+i,`<span class="bubble">${p.done||i<p.index?icon('check',18):i+1}</span>${a.title}<span class="end">${icon(i>p.index?'lock':'next',19)}</span>`,'lesson row '+(i===p.index?'current':i>p.index?'locked':''))).join('')}</section>`).join('')}</div>`;
}
function detail(){
 const a=lessons[selected];
 return title('Livello '+(selected+1),'path')+`<h1>${a.title}</h1><p>${a.prep}</p><div class="card"><h3>La prova</h3><p>${a.action}</p><h3>Quando premiarlo</h3><p>${a.win}</p></div>`+(selected===p.index?btn('setup','Prepara la sessione'): `<p>${selected>p.index?'Completa i livelli precedenti per iniziare.':'Livello completato. Qui puoi rileggere la tecnica.'}</p>`);
}
const field=(id,label,placeholder='',val='',max=150)=>`<label>${label}<input id="${id}" value="${escapeHTML(val)}" placeholder="${placeholder}" maxlength="${max}" autocomplete="off"></label>`;
const notes=()=>'<label>Note<textarea id="notes" rows="3" maxlength="1200" placeholder="Che cosa hai osservato?"></textarea></label>';
const tick=(id,label)=>`<label class="tick"><input type="checkbox" id="${id}">${label}</label>`;
const sub=t=>`<button type="submit" class="primary">${t}${icon('arrow')}</button>`;
function setup(){
 const park=l.group===5;
 return title('Prima di iniziare')+`<h1>${l.title}</h1><p>${l.prep}</p>
 ${p.assist?'<p class="notice"><b>Ripasso facile</b> · '+l.easy+'</p>':''}
 <form id="start"><div class="card">
 ${field('reward','Premio compatibile con la dieta','Es. crocchette',data.sessions.at(-1)?.reward||'Crocchette della razione',90)}
 ${field('distractions','Distrazioni','Es. rumori in cortile')}
 ${tick('well','Gastone sta bene, è tranquillo e ha il solito appetito. Il premio è adatto alla sua dieta.')}
 ${park?tick('protected','Ho guinzaglio e museruola ben regolata, già accettata e collaudata.')+btn('shield','Controlla la protezione','link'):''}</div>
 <p class="hint">Prevedi 3–5 minuti, con circa 30 secondi di pausa tra le prove. Se mostra disagio, interrompi subito. Al massimo 5 minuti.</p>
 ${sub('Inizia le prove')}</form>${btn('rest','Oggi non sta bene','textBtn')}`;
}
const elapsed=s=>Math.min(300,Math.max(0,Math.floor((Date.now()-s.start)/1000)));
const mustEnd=s=>s.stopped||s.results.length>=5||tough(s.results)||elapsed(s)>=300;
function session(){
 const s=data.draft,n=s.results.length,feedback=page==='feedback',success=s.results.at(-1)===1;
 const easy=s.assist||s.results.at(-1)===0;
 const action=s.assist?l.easy:l.action;
 const win=s.assist?'Appena riesce nella versione facile, di’ «Sì!» e premialo subito. '+(s.index<4?'Usa la mano opposta.':l.group===5?'Mantieni la protezione.':''):l.win;
 return `<div class="session"><div class="line"><b>${courses[l.group]} · ${s.assist?'Ripasso':l.title}</b><span class="clock">${icon('time',18)}<span id="timer">${fmt(elapsed(s))}</span></span></div>
 ${segments(s.results,5)}<div class="coach"><div class="portrait ${feedback&&!success?'soft':''}">${dog}</div>
 <div aria-live="polite"><span class="eyebrow">Prova ${feedback?n:n+1} di 5</span>
 ${feedback?`<h1>${success?'Ben fatto!':'Facciamo con calma'}</h1>
 <p>${success?'Lascia che si rilassi prima di riprovare. '+(n===5?'Ora può riposarsi.':'Riparti solo quando è pronto.') :tough(s.results)?'Per oggi fermiamoci qui. Alla prossima sessione faremo una versione più semplice.':'Fai una pausa. Se è tranquillo, riprova con meno distrazioni. Per semplificare ancora, interrompi e riparti più tardi. '+l.easy}</p>
 ${mustEnd(s)?'':'<div class="notice" id="pause">Pausa consigliata · 30 s</div>'}
 ${btn('undo','Correggi esito','link')}`:
 `<h1>${s.index===0?'Aspetta in silenzio':l.title}</h1><p>${action}</p><div class="notice"><b>Quando premiarlo</b><br>${win}</div>${easy&&!s.assist?'<p class="hint">Riparti con meno distrazioni. Se fatica ancora, fermati.</p>':''}`}</div></div>
 <div class="actions">${feedback?btn('next', (mustEnd(s)?'Concludi':'Prossima prova')+icon('arrow')):btn('yes',icon('check')+'Riuscito')+btn('no',icon('retry')+'Non ancora','secondary')}
 ${!feedback||!mustEnd(s)?btn('stop','Interrompi','textBtn'):''}</div></div>`;
}
function finish(){
 const s=data.draft,n=s.results.length;
 return `<h1>${n===5?'Fine sessione':'Pausa per Gastone'}</h1><p>${l.title} · ${fmt(Math.floor((s.end-s.start)/1000))}</p>
 <div class="card"><h2>${count(s.results)} su ${n} riuscite</h2>${segments(s.results,5)}
 <p>${!n?'Nessuna prova. Puoi tornare alla Home.':s.stopped||tough(s.results)?'Nessuna penalità. La prossima sessione sarà più facile.':'Come si è sentito durante le prove?'}</p>
 ${n?'<label>Stato di Gastone<select id="mood"><option value="">Scegli una risposta</option><option value="calm">Calmo e a suo agio</option><option value="stress">Agitato o stanco</option><option value="sick">Malessere o appetito insolito</option></select></label><p hidden id="vet">'+vet+'</p>'+field('distractions','Distrazioni','Nessuna',s.distractions)+notes():''}</div>
 ${btn('save',n?'Salva nel diario':'Torna a Oggi')}`;
}
function walk(){
 const now=new Date();
 return title('Passeggiata',source)+`<form id="walkform"><div class="card">
 <label>Data e ora<input type="datetime-local" id="when" required value="${new Date(now-now.getTimezoneOffset()*60000).toISOString().slice(0,16)}"></label>
 <label>Durata in minuti<input type="number" id="duration" inputmode="numeric" min="0" max="1440" placeholder="Facoltativa"></label>
 ${field('distractions','Distrazioni','Es. pizza vicino alla panchina')}
 <label>Ha ingerito qualcosa?<select id="ingestion" required><option value="">Seleziona</option><option>No</option><option>Possibile</option><option>Sì</option></select></label>
 <p hidden id="vet" class="notice">${vet}</p>
 ${tick('protection','Ha indossato la museruola')}${notes()}</div>${sub('Salva passeggiata')}</form>`;
}
const timeline=()=>[...data.walks,...data.sessions].sort((a,b)=>b.start-a.start);
const heading=s=>s.results?lessons[s.index].title+' · '+count(s.results)+'/'+s.results.length:'Passeggiata'+(s.duration?' · '+s.duration+' min':'');
function body(s){
 return [(s.results?[fmt(Math.floor((s.end-s.start)/1000)),s.calm?'Calmo':'Non tranquillo',s.assist?'Ripasso':'Standard',s.stopped?'Interrotta':'',s.reward].filter(Boolean).join(' · '):'Ingestione — '+s.ingestion+' · '+(s.protection?'Con':'Senza')+' museruola'),s.distractions?'Distrazioni — '+s.distractions:'',s.notes].filter(Boolean).join('\n');
}
function report(){
 return ['GASTONE ACADEMY · '+date(Date.now()),'Livello '+(p.index+1)+' · '+l.title+(p.done?' · Mantenimento':''),
 'Ultime prove standard calme — '+p.score+' riuscite su '+p.window.length+' registrate su 10. '+p.calm+' sessioni calme nel livello.',
 p.assist?'Prossimo ripasso — '+l.easy:'Prossima prova — '+l.action,
 ...timeline().map(s=>date(s.start)+' · '+heading(s)+'\n'+body(s))].join('\n\n');
}
function journal(){
 const items=timeline();
 return `<div class="line"><h1>Diario</h1>${btn('export',icon('share',18)+'Riepilogo','link')}</div><p>${data.sessions.length} sessioni · ${data.walks.length} passeggiate</p>
 ${btn('walk',icon('plus')+'Registra passeggiata')}
 ${items.length?items.map(s=>`<details class="card"><summary><small>${date(s.start)}</small>${heading(s)}</summary>${s.results?segments(s.results,5):''}<p class="pre">${escapeHTML(body(s))}</p></details>`).join(''):'<div class="card empty">'+dog+'<h3>Il diario è pronto</h3><p>Qui troverai ogni allenamento e ogni passeggiata che registri.</p></div>'}`;
}
const guide=[
 ['Scelta e misure','Scegli un cestello anti-ingestione con barriera adatta anche ai bocconi piccoli. Una griglia larga può far passare il cibo. Evita fasce che tengono chiusa la bocca.','Con un metro morbido rileva lunghezza dalla base del muso alla punta del naso, larghezza, circonferenza e altezza con spazio per il pieno ansimo. Segui i punti indicati dal produttore. Fai verificare la taglia da un professionista.'],
 ['Il primo contatto','Appoggia il cestello a distanza. Premia con un boccone della dieta quando Gastone lo guarda o lo annusa. Lascialo libero di andare via.','Ripeti per pochi istanti, senza avvicinarglielo al viso. Passa oltre solo quando si avvicina volentieri.'],
 ['Il muso entra da solo','Tieni il cestello fermo. Invitalo a infilare il muso volontariamente con un premio compatibile. Può sempre sfilarsi. Non chiudere le cinghie.','Aumenta la durata poco per volta. Tocca brevemente i cinturini, premia e lascia libero. Se si ritrae torna al passo precedente.'],
 ['Chiusura e movimento','Allaccia per un attimo, premia e slaccia. Aumenta gradualmente, poi prova pochi passi in casa e in un luogo tranquillo. Rimani sempre con lui.','Deve respirare, aprire bene la bocca, ansimare e bere senza ostacoli. Verifica che il naso non prema sul fondo, che non sfreghi vicino a occhi e orecchie e che non si sfili. Prova con la ciotola dell’acqua. Se qualcosa non va, togli il cestello e fai controllare la misura.'],
 ['Prova con una crocchetta','Solo se è a suo agio, usa una singola crocchetta adatta alla dieta su pavimento pulito. Guinzaglio e supervisione continua. Osserva brevemente senza incoraggiarlo a insistere. Mai usare avanzi.','Se riesce a prenderla o leccarla, interrompi e fai verificare barriera e taglia. Se rinuncia spontaneamente premialo in sicurezza. Rimuovi prima la crocchetta. Anche se la prova riesce, oggetti morbidi o piccoli possono passare.']
];
function shield(){
 return `<h1>Protezione</h1><p>Museruola anti-ingestione · ${data.checks.length}/5 passaggi verificati</p>
 <div class="notice"><b>Mai da solo con la museruola.</b> Nessun modello è infallibile. Continua con guinzaglio, attenzione a terra e distanza dagli avanzi. Il training non sostituisce le protezioni.</div>
 <p>Segna un passaggio solo quando Gastone è a suo agio. Se mostra disagio fermati e torna indietro.</p>
 ${guide.map(([t,a,b],i)=>`<details class="card" ${i===data.checks.length?'open':''}><summary>${i<data.checks.length?'✓ ':i+1+'. '}${t}</summary><p>${a}</p><p>${b}</p>${i<=data.checks.length?btn('step-'+i,i<data.checks.length?'Riparti da qui':i===4?'Prova superata':'Passaggio verificato','secondary'):''}</details>`).join('')}
 <p>${vet}</p>`;
}
function settings(){
 return title('Impostazioni')+`<div class="card"><h2>Dati sul dispositivo</h2><p>Non inviamo il diario a nessuno. Salva un backup prima di eliminare l’app, cancellare i dati o cambiare dispositivo. Conserva il file in privato.</p>
 ${btn('backup','Esporta backup JSON '+icon('down'),'secondary')}
 <label class="secondary upload">Importa backup JSON<input type="file" id="file" accept=".json,application/json"></label>
 ${btn('recover','Recupera copia precedente','textBtn')}</div>
 <div class="card"><h3>Gastone Academy · 1.0</h3><p id="offline">${offline?'Disponibile anche offline.':'Offline non ancora verificato. Serve la versione web su HTTPS.'}</p>
 <p>In Safari apri il sito, tocca Condividi e scegli «Aggiungi alla schermata Home». Apri dalla Home prima di iniziare. Per spostare i dati usa il backup.</p></div>
 <details class="card"><summary>Salute e fonti</summary><p>${vet}</p><p>Questa guida non sostituisce un veterinario o un educatore cinofilo. La soglia 8/10 è un criterio didattico, non una garanzia di sicurezza.</p>
 <a href="https://www.dogstrust.org.uk/dog-advice/training/outdoors/muzzle-training" target="_blank" rel="noopener noreferrer">Dogs Trust · Museruola</a>
 <a href="https://www.pdsa.org.uk/pet-help-and-advice/pet-health-hub/conditions/gut-blockages-in-dogs" target="_blank" rel="noopener noreferrer">PDSA · Ingestioni</a></details>`;
}
function render(next=page){
 page=next;p=progress(data.sessions);l=lessons[p.index];
 const views={home,path:pathPage,lesson:detail,setup,walk,journal,shield,settings,trial:session,feedback:session,finish,
 rest:()=>title('Oggi riposo')+sleepy+'<div class="card"><h2>Prima il benessere</h2><p>'+vet+'</p></div>'+btn('home','Torna a Oggi'),
 resume:()=>'<h1>Sessione in sospeso</h1><p>'+l.title+' · '+data.draft.results.length+(data.draft.results.length===1?' prova registrata</p>':' prove registrate</p>')+(mustEnd(data.draft)?'':btn('resume','Sta bene, riprendiamo'))+btn('stop','Concludi adesso','secondary'),
 saved:()=>'<div class="empty">'+sleepy+'<h1>Sessione salvata</h1><p>'+lastInfo+'</p></div>'+btn('home','Torna a Oggi')+btn('journal','Vedi diario','textBtn'),
 export:()=>title('Riepilogo','journal')+'<p>Controlla le note prima di condividerle con ChatGPT o con un educatore.</p><textarea id="report" rows="12" aria-label="Riepilogo modificabile">'+escapeHTML(report())+'</textarea>'+btn('share','Condividi '+icon('share'))+btn('copy','Copia testo','secondary')+btn('txt','Salva file di testo','textBtn'),
 confirm:()=>title('Ripristina','settings')+'<div class="card"><h2>'+pending.sessions.length+' sessioni · '+pending.walks.length+' passeggiate</h2><p>Questi dati sostituiranno l’archivio corrente. Prima puoi salvare una copia.</p>'+btn('backup','Salva i dati attuali','secondary')+btn('replace','Conferma ripristino')+btn('settings','Annulla','textBtn')+'</div>'};
 const bar=navs.some(n=>n[0]===page);
 root.className=(bar?'withNav ':'')+(page==='home'?'dashboard':page==='path'?'pathPage':'');
 root.innerHTML=(warning?'<p class="notice">'+warning+'</p>':'')+views[page]()+(bar?nav():'');
 window.scrollTo(0,0);
}
const el=id=>document.getElementById(id);
const value=id=>el(id).value.trim();
function updateDraft(patch){return commit({...data,draft:{...data.draft,...patch}})}
function end(stopped){
 const s=data.draft;
 if(updateDraft({stopped:stopped||s.results.length<5,end:Math.min(s.start+300000,Math.max(s.start,Date.now()))}))render('finish');
}
function save(){
 const s=data.draft;
 if(!s.results.length){if(commit({...data,draft:null}))render('home');return}
 if(!value('mood'))return toast('Indica come stava Gastone.');
 const sick=value('mood')==='sick';
 const row={...s,calm:value('mood')==='calm',distractions:value('distractions'),notes:(sick?'Malessere segnalato. ':'')+value('notes')};
 row.notes=row.notes.slice(0,1200);
 if(!commit({...data,draft:null,sessions:[...data.sessions,row]}))return;
 const after=progress(data.sessions);
 lastInfo=sick?vet:after.assist?'La prossima volta faremo un ripasso più facile. Nessun progresso perso.':after.index>p.index?'Livello superato! La prossima volta toccherà a «'+lessons[after.index].title+'».':after.done?'Percorso completato. Continua a proteggerlo e a fare pratica.':s.assist?'Ripasso completato. Puoi tornare alla prova standard.':'La prossima volta ripeti «'+l.title+'». '+after.score+' successi nelle ultime '+after.window.length+' prove valide.';
 render('saved');
}
function download(ext,txt){
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([txt],{type:ext==='txt'?'text/plain;charset=utf-8':'application/json'}));a.download='Gastone-'+new Date().toISOString().slice(0,10)+'.'+ext;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),60000);
}
function prepare(txt){
 try{pending=parse(txt);render('confirm')}catch{toast('Copia assente o non valida. Dati invariati.')}
}
root.addEventListener('change',async e=>{
 const t=e.target;
 if(t.id==='file'&&t.files[0]){try{prepare(await t.files[0].text())}catch{toast('File non leggibile.')}t.value=''}
 if(t.id==='mood'||t.id==='ingestion')el('vet').hidden=!['sick','Possibile','Sì'].includes(t.value);
});
root.addEventListener('submit',e=>{
 e.preventDefault();
 if(e.target.id==='start'){
  if(!el('well').checked||!value('reward'))return toast('Verifica benessere e premio prima di iniziare.');
  if(el('protected')&&!el('protected').checked)return toast('Prima verifica guinzaglio e museruola.');
  const now=Date.now();
  if(commit({...data,draft:{start:now,end:now,index:p.index,assist:p.assist,reward:value('reward'),distractions:value('distractions'),notes:'',results:[],calm:false,stopped:false}}))render('trial');
 }else{
  const w={start:new Date(value('when')).getTime(),duration:Number(value('duration')),ingestion:value('ingestion'),notes:value('notes'),distractions:value('distractions'),protection:el('protection').checked};
  if(!Number.isSafeInteger(w.start)||w.start<=0||w.start>Date.now())return toast('Controlla la data della passeggiata.');
  if(commit({...data,walks:[...data.walks,w]})){render('journal');toast(w.ingestion==='No'?'Passeggiata salvata.':'Ingestione sospetta. Chiama subito il veterinario.')}
 }
});
root.addEventListener('click',async e=>{
 const b=e.target.closest('button[data-action]');if(!b)return;
 const a=b.dataset.action, s=data.draft;
 if(recovery&&!['backup','recover','replace','settings'].includes(a))return toast('Prima ripristina i dati.');
 if(a.startsWith('lesson-')){selected=Number(a.slice(7));return render('lesson')}
 if(a.startsWith('step-')){
  const i=Number(a.slice(5));
  if(commit({...data,checks:i===data.checks.length?[...data.checks,i]:data.checks.slice(0,i)})){render();root.querySelector('details[open]')?.scrollIntoView({block:'center'})}return;
 }
 switch(a){
 case 'walk':source=page;return render('walk');
 case 'resume':return mustEnd(s)?end(s.stopped):render('trial');
 case 'yes':case 'no':
  pauseStart=Date.now();
  if(mustEnd(s))return end(true);
  if(updateDraft({results:[...s.results,a==='yes'?1:0]}))render('feedback');return;
 case 'next':return mustEnd(s)?end(false):render('trial');
 case 'undo':if(updateDraft({results:s.results.slice(0,-1)}))render('trial');return;
 case 'stop':return end(true);
 case 'save':return save();
 case 'backup':return download('json',recovery?raw:JSON.stringify(data,null,2));
 case 'recover':try{prepare(localStorage.getItem(key+'.prev'))}catch{toast('Copia non disponibile.')}return;
 case 'replace':if(commit(pending,true)){pending=null;render(data.draft?'resume':'home');toast('Archivio ripristinato.')}return;
 case 'txt':return download('txt',value('report'));
 case 'share':
  if(navigator.share){try{await navigator.share({text:value('report')})}catch(err){if(err.name!=='AbortError')toast('Usa Copia testo.')}return}
 case 'copy':
  try{await navigator.clipboard.writeText(value('report'));toast('Testo copiato.')}catch{el('report').select();toast('Testo selezionato. Usa Copia.')}return;
 default:render(a);
 }
});
function clock(){
 if(!el('timer')||!data.draft)return;
 const t=elapsed(data.draft);el('timer').textContent=fmt(t);
 if(el('pause')){const left=30-Math.floor((Date.now()-pauseStart)/1000);el('pause').textContent=left>0?'Pausa consigliata · '+left+' s':'Se è tranquillo, riprova.'}
 if(t>=300)end(false);
}
setInterval(clock,500);
document.addEventListener('visibilitychange',clock);
load();render();
if('serviceWorker' in navigator&&/^https?:$/.test(location.protocol)&&document.querySelector('link[rel=manifest]')){
 navigator.serviceWorker.register('./sw.js').then(()=>navigator.serviceWorker.ready).then(()=>{offline=true;if(el('offline'))el('offline').textContent='Disponibile anche offline.'}).catch(()=>toast('Offline non disponibile. Riprova con la rete attiva.'));
}
