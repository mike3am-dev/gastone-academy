'use strict';
const Academy = (() => {
const courses = ['Lascia','Il segnale','Molla','Guarda me','Fuori casa','Al parco'];
const lessons = [
[0,'Il pugno chiuso','Chiudi una crocchetta nel pugno. Tieni il premio pronto nell’altra mano, dietro la schiena. Scegli una stanza tranquilla.',
'Mostra il pugno fermo, un po’ distante. Resta in silenzio. Aspetta che Gastone stacchi il muso da solo.',
'Appena si allontana, anche di poco, di’ «Sì!» e premialo subito con l’altra mano. Il pugno resta chiuso.',
'Riparti con il pugno più lontano e meno invitante. Basta un piccolo movimento del naso nella direzione opposta.'],
[1,'La parola «lascia»','Riparti dal pugno chiuso. Prima osserva un distacco spontaneo, come nella lezione precedente.',
'Quando sta per staccarsi, di’ «lascia» una volta sola. Dopo qualche risposta facile, anticipa di un istante la parola.',
'Se si stacca dopo il segnale, di’ «Sì!» e premia dalla mano opposta.',
'Fai una prova silenziosa da più lontano, poi abbina la parola solo quando il distacco è prevedibile.'],
[1,'La mano aperta','Tieni la crocchetta sul palmo, fuori portata. Prepara il premio nell’altra mano.',
'Di’ «lascia» una volta e apri appena il pugno. Se avanza, chiudi con calma. Aumenta l’apertura solo se resta rilassato.',
'Se rinuncia con la mano aperta, di’ «Sì!» e premia dall’altra mano.',
'Torna al pugno quasi chiuso, con le dita appena socchiuse e più distanza.'],
[1,'A terra, al sicuro','In casa, metti una crocchetta sotto un contenitore trasparente robusto, fermo sotto la tua mano. Impedisci l’accesso per tutta la prova.',
'Quando la nota, di’ «lascia» una volta. Aspetta senza spostare il contenitore. Ritira tutto se insiste.',
'Se distoglie il muso, di’ «Sì!» e premialo dalla mano libera, lontano dal boccone.',
'Torna a mostrare il boccone nella mano socchiusa, lontana da terra.'],
[2,'Lo scambio','Scegli un gioco integro, sicuro e poco conteso. Se si irrigidisce o ringhia, interrompi e chiedi aiuto a un educatore qualificato.',
'Lasciagli prendere il gioco. Mostra un premio vicino al naso, in silenzio. Non tirare il gioco e non aprirgli la bocca.',
'Appena lascia il gioco, di’ «Sì!», premia e restituisciglielo se sicuro.',
'Usa un gioco meno interessante e rendi subito visibile lo scambio. Se lo difende, fermati.'],
[2,'La parola «molla»','Usa il gioco dello scambio, con un premio pronto. Nessuna contesa.',
'Di’ «molla» una volta appena prima di offrire lo scambio. Gradualmente aspetta un istante prima di mostrare il premio.',
'Quando apre la bocca e lascia il gioco, di’ «Sì!», premia e restituiscilo.',
'Fai un semplice scambio senza comando, mostrando subito il premio.'],
[3,'Uno sguardo','In una stanza calma, nascondi il premio. Mettiti di lato, con le mani ferme.',
'Aspetta in silenzio. Lascia che esplori e si giri spontaneamente verso di te. Non cercare di attirarlo col cibo.',
'Appena si orienta verso il tuo viso, di’ «Sì!» e premia. Non serve uno sguardo prolungato.',
'Riduci la distanza e premia già un accenno di rotazione verso di te.'],
[3,'Dal boccone a te','Rimetti il boccone sotto il contenitore trasparente ben fermo. Tieni il premio nascosto.',
'Aspetta senza parlare. Osserva se Gastone si stacca da solo dal boccone e si volta verso di te. Lascia il cibo inaccessibile.',
'Se rinuncia e si orienta verso di te spontaneamente, di’ «Sì!» e premia dalla mano libera.',
'Togli il contenitore e torna a premiare un semplice sguardo spontaneo.'],
[4,'Oltre la porta','Scegli un punto esterno tranquillo già controllato, guinzaglio morbido e protezioni abituali. Resta fermo e riponi il telefono durante la prova.',
'Lascialo annusare in sicurezza. Aspetta che si volti spontaneamente verso di te, senza chiamarlo o tirare.',
'Appena si gira, di’ «Sì!» e premialo vicino a te. Poi lascialo tornare ad annusare.',
'Allontanati dalle distrazioni. Ricomincia sulla soglia di casa o subito dentro.'],
[4,'Una distrazione','Scegli una zona pulita e ampia. Con il guinzaglio mantieni una distanza comoda da un oggetto neutro, per esempio una panchina.',
'Fermati quando nota l’oggetto. Aspetta che si orienti verso di te senza sollecitarlo. Aumenta la distanza se si fissa.',
'Quando torna a te di sua iniziativa, di’ «Sì!» e premia. Poi concedi una pausa per annusare.',
'Raddoppia la distanza o torna a un punto tranquillo senza oggetti interessanti.'],
[4,'La rinuncia fuori','In un cortile pulito, chiedi a un aiutante di tenere una crocchetta in un contenitore trasparente chiuso e irraggiungibile. Tieni il guinzaglio.',
'Fermati a distanza. Quando la nota, aspetta che si volti verso di te da solo. Se insiste, allontanati senza strattoni.',
'Se si stacca e ti cerca senza comando, di’ «Sì!» e premia dalla tua mano.',
'Togli il cibo dalla scena. Premia uno sguardo vicino a un oggetto neutro ben distante.'],
[5,'Al bordo del parco','Guinzaglio e museruola anti-ingestione già accettata e controllata. Scegli un tratto pulito e poco frequentato. Mai usare avanzi reali.',
'Fai pochi passi, fermati e lascia che annusi. Aspetta che si giri da solo. Controlla il terreno e tieni il telefono in tasca.',
'Quando si volta, di’ «Sì!» e premia in sicurezza senza togliere la protezione, anche lasciandolo annusare in una zona pulita.',
'Spostati in un punto più tranquillo e fermati. Se la protezione lo disturba termina la prova.'],
[5,'Tra i sentieri','Usa guinzaglio e museruola già collaudata. Controlla il percorso. Varia un solo elemento, come il sentiero o la distanza dai passanti.',
'In un tratto sicuro, osserva se si stacca da un odore e si volta verso di te spontaneamente. Se vedi avanzi, cambia strada subito.',
'Quando ti cerca, di’ «Sì!» e premia senza rimuovere la protezione. Va bene anche tornare ad annusare in sicurezza.',
'Torna al bordo del parco, lontano dal passaggio. Riparti da fermi.']
].map(([group,title,prep,action,win,easy])=>({group,title,prep,action,win,easy}));
const empty=()=>({version:1,sessions:[],walks:[],checks:[],draft:null});
const count=a=>a.reduce((n,x)=>n+Number(x),0);
const tough=a=>count(a.map(x=>!x))>=3 || a.slice(-2).join('')==='00';
function progress(sessions) {
 let index=0, window=[], calm=0, assist=false, done=false;
 for (const s of sessions) {
   if(s.index!==index) throw Error('Sequenza delle lezioni non valida');
   if (!s.calm || s.stopped || tough(s.results) || count(s.results)<3) {
     assist=true;
     continue;
   }
   if(s.assist){assist=count(s.results)<4;continue}
   assist=false;
   window=window.concat(s.results).slice(-10);
   calm++;
   if(!done && calm>=2 && window.length===10 && count(window)>=8){
     if(index===lessons.length-1) done=true;
     else {index++;window=[];calm=0}
   }
 }
 return {index,window,calm,assist,done,score:count(window)};
}
const keys=(v,k)=>v && Object.getPrototypeOf(v)===Object.prototype && Object.keys(v).sort().join()===k.split(' ').sort().join();
const str=(v,max=1200)=>typeof v==='string' && v.length<=max;
const date=v=>Number.isSafeInteger(v)&&v>0&&v<8640000000000000;
const bool=v=>typeof v==='boolean';
function validSession(s,draft=false){
 return keys(s,'index assist start end reward distractions results calm stopped notes') &&
 Number.isInteger(s.index)&&!!lessons[s.index]&&bool(s.assist)&&date(s.start)&&
 date(s.end)&&s.end>=s.start&&s.end-s.start<=300000&&str(s.reward,90)&&!!s.reward.trim()&&
 str(s.distractions,150)&&str(s.notes)&&bool(s.calm)&&bool(s.stopped)&&
 Array.isArray(s.results)&&s.results.every(v=>v===0||v===1)&&s.results.length<=5&&
 (draft||s.stopped||s.results.length===5)&&
 !s.results.some((_,i)=>tough(s.results.slice(0,i)));
}
function parse(txt) {
 const d=JSON.parse(txt);
 if (!keys(d,'version sessions walks checks draft')||d.version!==1||
 !Array.isArray(d.sessions)||!d.sessions.every(s=>validSession(s))||
 !Array.isArray(d.walks)||!d.walks.every(w=>keys(w,'start duration ingestion notes distractions protection')&&date(w.start)&&Number.isInteger(w.duration)&&w.duration>=0&&w.duration<=1440&&['No','Possibile','Sì'].includes(w.ingestion)&&str(w.notes)&&str(w.distractions,150)&&bool(w.protection))||
 !Array.isArray(d.checks)||d.checks.length>5||!d.checks.every((v,i)=>v===i)||
 (d.draft!==null&&(!validSession(d.draft,true)||d.draft.index!==progress(d.sessions).index)))throw Error('Backup non valido');
 progress(d.sessions);
 return d;
}
return {courses,lessons,empty,count,tough,progress,parse};
})();
if(typeof module!=='undefined') module.exports=Academy;
