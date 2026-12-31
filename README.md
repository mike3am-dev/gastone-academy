# Gastone Academy

PWA statica in italiano. Nessuna compilazione, telemetria, chiave o API a pagamento. L'icona vettoriale è in `assets/gastone.svg`.

## Pubblicazione su GitHub Pages

1. Crea un repository dedicato. Con GitHub Free, per Pages usa un repository pubblico. Carica i file estratti mantenendo le cartelle. La radice del ramo `main` deve contenere direttamente `index.html`, `app.webmanifest`, `sw.js`, `assets/`, `style.css`, `app.js` e `academy.js`. Non caricare archivi del diario, note o backup.
2. Nelle impostazioni del repository apri **Pages**, scegli **Deploy from a branch**, poi **main** e **/ (root)**. Salva e attendi la pubblicazione.
3. Apri il link HTTPS mostrato da Pages in Safari su iPhone. Da **Condividi** scegli **Aggiungi alla schermata Home**, attiva **Apri come app web** e aggiungi. Apri l'app dalla Home con rete disponibile e controlla la voce offline in Impostazioni. Puoi poi provare a riaprirla senza connessione.

Per gli aggiornamenti aumenta il numero di versione della cache in `sw.js` e aggiorna la lista degli asset se cambia. Chiudi le finestre aperte e riapri con rete disponibile.

## Archivio privato

Le chiavi in localStorage includono il percorso del sito. Nessun dato del diario è inviato a GitHub dall'app. I siti sullo stesso dominio possono condividere l'origine del browser. Usa un'origine dedicata per isolare app non fidate. L'archivio locale non è cifrato dall'app e può essere cancellato dal sistema, da chi usa il dispositivo o dal browser.

Esporta il backup JSON da Impostazioni e salvalo in File. L'importazione convalida i dati e chiede conferma prima della sostituzione. La copia precedente è l'ultimo salvataggio locale prima di una modifica. Se passi dall'HTML autonomo o da Safari all'app Home, verifica l'archivio e importa il backup se necessario. Nel diario puoi modificare una copia del riepilogo testuale prima di condividerlo.

## Allenamento

Le 13 lezioni si sbloccano per risultati. Servono almeno 8 successi nelle ultime 10 prove valide, provenienti da almeno 2 sessioni standard complete e tranquille. Ogni sessione prevede 5 prove con pause suggerite, dura indicativamente 3–5 minuti e si interrompe al quinto minuto. Due difficoltà di seguito, tre complessive, stress o interruzione portano a un ripasso. Un ripasso tranquillo con almeno 4 prove riuscite riporta alla prova standard. Il ripasso non contribuisce allo sblocco. L'ultimo livello resta in mantenimento.

Le soglie sono scelte didattiche. Non attestano sicurezza al parco. La verifica della museruola è un percorso separato. Per le sessioni al parco conferma personalmente protezioni e benessere. Nessuna prova con resti trovati in strada. Non allenare un cane che non sta bene. Consulta il veterinario in caso di sintomi o appetito insolito e contattalo subito se sospetti un'ingestione pericolosa. Per difficoltà persistenti o difesa di oggetti e cibo rivolgiti a un educatore qualificato che lavori con rinforzo positivo.

## Verifiche locali

Per provare l'app avvia `python3 -m http.server 8000` dalla radice e apri `http://localhost:8000/`. Per l'installazione su un altro dispositivo usa HTTPS.

- `node --test tests/engine.test.js` verifica soglie, ripassi, avanzamento, mantenimento e validazione del backup.
- Con Playwright per Python e i relativi browser installati, esegui `python3 tests/mobile.py webkit` e `python3 tests/mobile.py chromium`. Usano un server temporaneo locale e profili di prova vuoti. Il test di rete spegne il server prima di riaprire l'app.

## Riferimenti

- [Dogs Trust · Introduzione graduale della museruola](https://www.dogstrust.org.uk/dog-advice/training/outdoors/muzzle-training)
- [PDSA · Ingestioni e corpi estranei](https://www.pdsa.org.uk/pet-help-and-advice/pet-health-hub/conditions/gut-blockages-in-dogs)
- [Apple · Aggiungere un’app web alla Home](https://support.apple.com/it-it/guide/iphone/iphea86e5236/ios)
- [GitHub · Configurare Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
