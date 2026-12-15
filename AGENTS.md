# Contesto permanente: HUMAN+

## Obiettivo

Realizzare HUMAN+ — Beyond Automation: Human & AI Interactive Lab, prototipo universitario per il corso «Il Fattore Umano nelle Trasformazioni Digitali», Prof.ssa Marta Bertolaso, Università Campus Bio-Medico di Roma. Demo finale di massimo 10 minuti; priorità a chiarezza scientifica, stabilità e qualità visiva, non a funzionalità commerciali.

## Vincoli di prodotto

- La tecnologia potenzia l’essere umano; la responsabilità e il controllo decisionale restano umani.
- Non antropomorfizzare l’AI e non equiparare elaborazione algoritmica e interpretazione umana.
- Dichiarare sempre dataset sintetici e risultati simulati. Non presentare metriche inventate come evidenze scientifiche.
- Non dichiarare capacità cliniche validate o conformità normativa certificata.
- Verificare fonti, date e ambito prima di implementare contenuti scientifici specifici o indicazioni su AI Act e ALTAI; documentare i riferimenti in `docs/`.
- UI in italiano, con termini scientifici consolidati in inglese.

## Stack e struttura

- HTML5, CSS3, JavaScript vanilla con moduli ES6; SVG e Canvas per le visualizzazioni.
- Nessun backend, database esterno, framework complesso, API a pagamento, CDN, font remoto o dipendenza runtime da Internet.
- GitHub Pages e server HTTP locale devono restare compatibili. Usare URL relativi per le risorse e route hash.
- `src/components/`: componenti riutilizzabili; `src/styles/`: design system; `src/core/`: logica condivisa; `src/pages/`: viste; `src/labs/<id>/`: esperienze dei laboratori; `datasets/`: dati dimostrativi; `assets/`: grafica; `docs/`: documentazione.
- Registrare i laboratori in `src/labs/registry.js`; non duplicare titoli, ordine o percorsi nelle viste.
- LocalStorage solo per un bisogno esplicito, con chiavi versionate, gestione errori e possibilità di reset; mai per dati sensibili. Attualmente non è necessario.
- Non inserire stringhe non affidabili tramite `innerHTML`: usare DOM sicuro o escaping. I template attuali contengono esclusivamente contenuti statici interni.

## Design e accessibilità

- Palette blu notte, bianco, ardesia e verde petrolio. Riutilizzare i token in `src/styles/tokens.css`.
- Estetica universitaria moderna e minimale; evitare fantascienza, volti AI, gradienti e animazioni superflue.
- Conservare navigazione da tastiera, focus visibile, skip link, semantica, nomi accessibili e rispetto di `prefers-reduced-motion`.
- Ogni futura visualizzazione significativa deve avere descrizione testuale o tabella equivalente; il colore non deve essere l’unico veicolo informativo.
- Verificare mobile e desktop, zoom e assenza di overflow orizzontale.

## Processo

- Leggere lo stato corrente e preservare il lavoro esistente. Non modificare o pubblicare il PDF di appunti locali.
- Implementare le simulazioni solo quando richieste da prompt dedicati. La fase iniziale prepara esclusivamente lo scheletro.
- Stato attuale: tutti e cinque i laboratori sono implementati su richieste dedicate. Formule, regole e fonti sono nei corrispondenti `docs/*_LAB.md` e `docs/HUMAN_AGENCY.md`; la revisione del corso è in `docs/COURSE_COVERAGE.md` e `docs/SCIENTIFIC_REVIEW.md`.
- Il registry può esporre `render` e `mount`; il mount restituisce il cleanup. Al cambio route interrompere ogni prova, annullare i frame, rilasciare la pointer capture e rimuovere i listener. I risultati Human Agency restano solo in memoria fino al reset o al ricaricamento.
- Data Lab: mantenere il test set fisso, negativi e comuni di training invariati e sottoinsiemi rari annidati; non modificare i preset per ottenere metriche fittizie. Il modello categorico perde categorie solo tramite campionamento, non con penalità prescritte. Dichiarare i seed dimostrativi selezionati e non assumere entropia monotona. Il Data Lab non persiste tra route e usa cleanup con AbortController.
- Intelligence Lab: tenere separate premesse della regola e contesto rivelato; nessuna causa definitiva dedotta dal solo superamento di soglia. Black/White Box condividono il modello; controfattuali su dominio intero 0–100 e confronto esatto alla soglia. Rivelare l’origine effettiva dei testi; nessun LLM, interlocutore in diretta, punteggio umano o autentico Test di Turing. Stato locale, reset al rientro e cleanup dei listener.
- Digital Identity: nessuna preferenza di accesso o profilazione preselezionata; distinguere raccolta sintetica, eleggibilità pubblicitaria, stop, revoca e cancellazione. Mai usare retroattivamente le tracce create a profilazione spenta. Non accedere a dati/sensori reali. Twin solo concettuale, valori mancanti mai convertiti in zero. Trasformazioni non garantiscono anonimizzazione; mappa pseudonimi separata solo a scopo didattico. Stato in memoria e reset al rientro. Verifica normativa parziale dichiarata in `docs/DIGITAL_IDENTITY_LAB.md`: non estenderla a un’attestazione di conformità.
- Ethics & Governance: classificatore limitato alle fattispecie dichiarate; divieto e informazioni insufficienti bloccano “procedere” e avvio. Mai compensare divieti con checklist o oversight. Una misura predisposta non è validata e resta aperta; non marcare come esaminata un’evidenza mancante. Scenario/condizioni aprono dossier separati; finalità diversa non riusa documenti. Audit solo da azioni reali, criticità potenziali distinte da individuate; modifiche invalidano la decisione attuale. Timer e listener cancellati al cleanup, stop effettivo e ripristino esplicito, niente persistenza.
- Catalogo del corso: `src/course/catalog.js` conserva titoli/ordine dei 18 capitoli e 71 sottocapitoli, sintesi originali e destinazioni. Approfondimenti facoltativi distinti dalla demo. Non distribuire PDF o estrazioni grezze. Mantenere i quattro stati I/T/P/M e i casi non verificati in `docs/course-audit.json`; rigenerare `docs/COURSE_COVERAGE.md` con `node scripts/build-course-coverage.mjs`. Una menzione nel README non prova copertura; non presentare una tesi filosofica come risultato sperimentale.
- Route agli approfondimenti: `#/labs/<id>?topic=<capitolo.sottocapitolo>` e `#/?chapter=<numero>`; validare destinazione e laboratorio, aprire gli antenati disclosure e spostare il focus. Preservare route semplici, cronologia e cleanup.
- Presentation Mode: `#/presentation` e sette tappe via `?step=<id>`, definite in `src/presentation/model.js`. Explore conserva tutti i contenuti. Ogni ingresso o reset tappa ricrea il preset; i momenti della stessa tappa conservano lo stato ma arrestano i processi. Agency riceve una sessione separata e non cancella i risultati Explore. Preservare il contratto degli ID in `compact.js` e l’API facoltativa `cleanup.presentation` dei controller: nessun clic sintetico e nessuna duplicazione degli algoritmi.
- Timer di presentazione esplicito, monotono e separato dalle simulazioni: nessun avanzamento automatico, pausa uscendo o nascondendo la scheda, cleanup degli interval al cambio route. Escape rispetta dialoghi e fullscreen e arresta i processi; l’uscita da fullscreen deve arrestarli anche se il browser consuma il tasto. Le scorciatoie non agiscono su controlli, slider, input, summary, tab o SVG focalizzabili.
- Presentazione da proiettore: titoli e grafici leggibili, limiti scientifici visibili, equivalenti testuali/tabelle disponibili e scorrimento consentito. Il grafico categorico compatto può focalizzare le due categorie rare, con scala percentuale esplicita e conteggi delle otto categorie nella tabella: nessuna rinormalizzazione o alterazione dei risultati. Le sintesi originali non sono citazioni della docente. Copione e verifiche in `docs/PRESENTATION_MODE.md`.
- Per ogni laboratorio futuro separare modello, dati, rendering e interazioni; fornire reset riproducibile, limiti espliciti e scenario breve da demo.
- Aggiornare `ROADMAP.md`, README e documentazione quando cambiano architettura, comportamento o istruzioni.
- Eseguire controlli proporzionati: navigazione, route dirette, avanti/indietro, mobile, tastiera, console e richieste di rete. Dichiarare le verifiche non eseguibili.
- Prima di pubblicare, controllare che non siano inclusi appunti, dati personali o segreti. `.gitignore` non protegge file già tracciati.
