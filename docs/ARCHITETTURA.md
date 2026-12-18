# Agency Firewall — decisioni architetturali

## Confine dell’MVP

Il prodotto è un’interfaccia di autorizzazione funzionante su un ambiente simulato. Il vecchio prodotto è preservato nel branch final-release-labs prima di ogni modifica. Interfaccia italiana, vanilla ES6, HTML/CSS e token locali. Nessun framework, backend, API, invio o accesso ad account. La pagina unica sostituisce le route dei cinque laboratori. Nessuna attivazione Pages.

## Richiesta strutturata

Ogni proposta contiene id, type, targetId e minutes. Tipi: shorten, cancel, reschedule (a domani), send_message. Agente e scenario sono deterministici. Durata, categoria e presenza di terzi provengono dal calendario autorevole del simulatore, non dalle dichiarazioni dell’agente. I messaggi sono definiti irreversibili; le altre mutazioni del calendario sono considerate reversibili nel solo modello. Non si presume che una cancellazione reale sia sempre reversibile.

## Policy e precedenza

1. Policy, tipo, destinazione e minuti devono essere validi: altrimenti BLOCK.
2. Categorie protette e tipi non autorizzati danno BLOCK, senza possibilità di approvazione eccezionale.
3. Autorizzazione manuale, conseguenze esterne, irreversibilità o superamento della soglia per singola azione danno REVIEW.
4. Solo una modifica reversibile autorizzata entro la soglia e senza effetti esterni dà ALLOW.

La soglia è per azione, non un budget cumulativo di delega. Modificarne il significato richiederebbe una policy diversa. La protezione è configurabile dall’utente: rimuoverla esplicitamente cambia i confini. Non esiste un pulsante per scavalcare un BLOCK.

## Autorizzazione ed esecuzione

Session è l’unico orchestratore dell’interfaccia: propone, valuta, esegue ALLOW; mantiene REVIEW pending; approva o rifiuta; rivaluta dopo modifiche. Un’approvazione viene consumata immediatamente sull’esatta proposta e sul contesto corrente (azione, policy, attività). Non esiste una coda asincrona con permessi durevoli. Executor richiama comunque il motore prima di restituire un calendario aggiornato: nessuna esecuzione di BLOCK, nessuna REVIEW senza consenso sul contesto. Le operazioni sono sincrone.

Un’azione eseguita non si modifica né si approva di nuovo. Le copie di stato sono indipendenti. Il cambio policy rivaluta le proposte non eseguite, lasciando intatte quelle rifiutate e i risultati storici. Modificare esplicitamente una proposta rifiutata crea una nuova revisione. Cambiare attività o durata richiede sempre una nuova valutazione, mai un riuso del consenso precedente. Le decisioni mostrate sulle righe eseguite sono storiche; non dichiarano compatibilità con policy future.

I minuti liberati derivano esclusivamente da mutazioni eseguite del calendario di oggi; messaggi valgono zero. Il raggiungimento di 90 minuti è un obiettivo, non un permesso per violare confini né una garanzia di successo. Le proposte non dipendono tra loro; un messaggio è un’azione separata e non è inviato implicitamente dallo spostamento di un incontro.

## Audit e limiti di fiducia

Registro sequenziale: proposta, valutazione con ragioni, modifica, cambio policy, approvazione/rifiuto, esecuzione o diniego. Nessuna voce di approvazione viene inventata dal rendering. Reset e ricaricamento cancellano tutto. Il registro e la chiave JSON di contesto non sono firme, storage durevole o difese contro manomissioni nel browser. Il simulatore puro può essere richiamato da codice locale: l’MVP non isola un agente ostile nello stesso processo. Un’integrazione reale richiederebbe un punto di enforcement isolato, identità verificate e autorizzazioni non falsificabili; non è implementata.

Dati dinamici inseriti tramite textContent e API DOM; innerHTML solo per template interni. Nessuna persistenza. Policy in bozza: generazione e controlli sulle azioni sospesi fino all’applicazione per evitare discrepanze tra impostazioni visibili ed effettive.

## Dashboard professionale

`dashboard.js` contiene funzioni pure per contatori, confronto semantico tra policy attiva e bozza, conseguenze previste e descrizione degli eventi. Nessun contatore inventato: autorizzate = decisione ALLOW, pendenti = stato pending, bloccate = stato blocked, eseguite = stato executed. Le esecuzioni di REVIEW conservano la decisione storica REVIEW. Il progresso deriva dai minuti realmente restituiti dall’esecutore. Stato agente derivato da assenza di proposte o presenza di decisioni pendenti, senza fingere elaborazioni in background.

`protectedActivityIds` è un campo opzionale della policy, compatibile con le policy esistenti: protegge una singola destinazione con la medesima precedenza BLOCK delle categorie. Non modifica l’algoritmo delle altre regole. La bozza resta separata: nessuna mutazione di Session prima di Applica. Il confronto tratta gli elenchi come insiemi, evitando modifiche fittizie per il solo ordine. Annulla ricopia la policy attiva senza registrare transizioni inesistenti. La bozza sospende i controlli sulla coda tramite inert e la generazione tramite disabled; il motore e l’esecutore restano il punto di enforcement.

La vista usa API DOM sicure per dati, nomi, audit e differenze. L’audit presenta eventi reali in ordine crescente, con sequenza, riferimento, decisione ed esito. Nessuna ora simulata, nessun invio o persistenza. Sidebar con ancore interne alla stessa dashboard; layout responsive, controlli con label, focus visibile, messaggi live, progress nativo e testo equivalente. Nessun framework, font remoto o API.

## Adattamento del piano

`replanner.js` calcola in modo puro un catalogo finito di proposte sostitutive su blocchi/rifiuti, risorse correnti e policy attiva. `session.replan()` assegna nuove richieste, registra la provenienza e riutilizza assess/execute: non esiste un percorso alternativo all’enforcement. Gli snapshot espongono il report della ricerca senza mutare lo stato. `comparison.js` mantiene il controfattuale senza confini isolato e legge gli esiti autorizzati da una copia della sessione, classificando le esecuzioni dall’audit reale.

Regole, limiti, semantica dei contatori e copione in ADAPTIVE_REPLANNING.md. Policy engine, chiave di contesto ed executor invariati in questa estensione.

## Proiezione del calendario — revisione UX finale

`calendar.js` contiene metadati visuali separati: 09:00 standup, 10:00 webinar, 11:00 pianificazione, 12:00 cliente, 13:00 pranzo, 18:30 famiglia. Questi orari non sono input del modello. `calendarProjection` deriva eventi di oggi/domani e cancellazioni da schedule e policy senza mutazioni. Durata, categoria e stato provengono esclusivamente dalla sessione. Le barre orizzontali sono proporzionali a minuti/60 per fascia oraria; testo ed elenco equivalente espongono gli stessi valori. La fascia vuota 14–18 è compressa e dichiarata. Stato di navigazione del calendario locale alla vista, ripristinato dal reset, senza effetto sui calcoli.

Policy spostata in alto e confronto estratto dai dettagli espandibili. Configura policy usa il disclosure nativo dell’editor esistente. Nessuna modifica dell’enforcement o dell’architettura funzionale.


### Agenda verticale — 17 dicembre 2026

Il calendario usa ora un asse continuo 08:00–20:00: 120 px per ora, suddivisioni ogni 30 minuti e colonne Oggi/Domani contemporaneamente visibili. Nessuna compressione degli spazi vuoti. Blocchi con altezza proporzionale alla durata (2 px/minuto), etichette adiacenti per quelli brevi e lucchetto sulle attività protette. Orari fittizi invariati. Le cancellate restano fuori dalla griglia attiva; le spostate compaiono domani. L’intestazione settimanale è un riferimento statico, non occorre selezionare un giorno. Le precedenti istruzioni sulle barre orizzontali e sui pulsanti Oggi/Domani sono superate.

39 test superati e tre demo complete 0→90 minuti verificate nel browser, con reset, confronto 150/90, quattro viewport senza overflow e nessuna richiesta remota o eccezione JavaScript. Screenshot finali rigenerati. Motore, policy, agente, executor, replanner, confronto e scenario invariati; nessun push o modifica Pages.


`combination-analysis.js` enumera realmente i sottoinsiemi positivi del catalogo originale con somma 90 e usa evaluate sul calendario iniziale e sulla policy attiva per distinguere BLOCK da REVIEW. Non esegue combinazioni, non muta stato/audit e non rilegge come autorizzate le approvazioni della sessione. I risultati vengono mostrati sotto il confronto esistente, con riepilogo dell’esito operativo separato. Dettagli in FINAL_RELEASE.md.
