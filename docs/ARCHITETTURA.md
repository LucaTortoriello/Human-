# Architettura

## Applicazione statica modulare

`index.html` contiene shell, landmark e dialogo. `src/app.js` inizializza navigazione e interazioni condivise; il router risolve il frammento URL senza chiamate di rete e rende la vista nel contenuto principale.

Il registry importa cinque moduli di metadati. Panoramica, menu e template dei laboratori consumano lo stesso elenco: numero, ordine e percorsi hanno un’unica fonte. Tutti e cinque i laboratori espongono `render` e `mount` e sono interattivi; il template placeholder rimane disponibile per eventuali moduli futuri.

```text
index.html → app.js → componenti condivisi
                  → router → panoramica / laboratorio / non trovato
                                     ↓
                              labs/registry.js
                                     ↓
                            cinque moduli laboratorio
```

Non ci sono stato persistente, richieste API o raccolta di dati identificativi. Human Agency Lab conserva in memoria misure del cursore e un’eventuale autovalutazione fino al reset o ricaricamento. I template usano HTML di contenuti statici affidabili; risultati e valori dei controlli sono aggiornati mediante `textContent` e API DOM, senza interpolare input nei template.

Il Data Lab mantiene uno stato locale al mount: tab, rappresentazione, composizione del training, generazioni e quota di riferimento. Cambiare route lo elimina e rientrare ripristina i preset. Generazione del dataset, k-NN, modello categorico e metriche sono moduli puri senza DOM; viste, grafici SVG e controller sono separati. I tab interni non alterano la route hash. Il cleanup rimuove i listener con `AbortController`; non ci sono timer o generazioni in background. Vedere `DATA_LAB.md` per moduli, formule e verifiche.

Intelligence Lab riutilizza gli stessi hook senza modificare il router: scenari e contesti separati, regole, modello ponderato/controfattuali e testi sono indipendenti dal DOM. `IntelligenceSession` conserva solo stato locale e reset; vista e controller aggiornano i contenuti tramite API DOM sicure. Black/White Box differiscono nella visibilità, non nell’algoritmo. Tab interni, nessun timer o persistenza, cleanup con `AbortController` e preset ricreati al rientro. Vedere `INTELLIGENCE_LAB.md` per formule, origini testuali e fonti storiche.

Digital Identity usa `IdentitySession`, con registro, eleggibilità degli eventi, preferenze, rettifiche e Twin indipendente. Il flusso pubblicitario è separato da raccolta e aggiornamento temporale: disattivare non cancella; revocare non rende anonimo; cancellare rimuove effettivamente i dati sintetici. Generatore sequenziale, profiler, media mobile e trasformazioni sono indipendenti dal DOM. La mappa dei pseudonimi è un oggetto separato, mostrato per didattica nello stesso browser: nessuna segregazione di sicurezza rivendicata. Stato solo al mount, cleanup con AbortController, nessuna API di dispositivo o rete, nessun timer; reset al cambio route. Vedere `DIGITAL_IDENTITY_LAB.md`.

## Route e ciclo di navigazione

Ethics & Governance usa `EthicsSession` e moduli separati per scenari, diritto, classificatore, requisiti, valutazione, oversight, audit e ciclo di vita. I modelli non dipendono dal DOM. Ogni cambio di scenario/condizioni archivia una copia e crea un dossier indipendente. Una nuova finalità rende indisponibili le vecchie evidenze; il report JSON è generato con Blob locale. Nessuna persistenza. Un solo timeout da 900 ms e AbortController; stop e cleanup cancellano ogni avanzamento pendente. Modifiche pertinenti invalidano la decisione attuale. Dettagli in `ETHICS_GOVERNANCE_LAB.md`.

- `#/`: panoramica.
- `#/labs/human-agency`, `#/labs/data`, `#/labs/intelligence`, `#/labs/digital-identity`, `#/labs/ethics-governance`: laboratori.
- Route non riconosciuta: pagina di recupero con ritorno alla panoramica.
- `#/labs/<id>?topic=15.3`: approfondimento identificato nel catalogo e coerente con il laboratorio; parametri non validi non diventano selettori.
- `#/?chapter=15`: capitolo nella Mappa del corso (numeri validi 1–18).

Al cambio di route si esegue il cleanup della vista precedente, poi si aggiornano contenuto, titolo documento, breadcrumb e `aria-current` e si chiama il mount opzionale della nuova vista. Il menu mobile si chiude e il focus va al contenuto principale. Il primo caricamento mantiene il focus del browser. La cronologia nativa gestisce avanti/indietro; ricaricare un link con hash restituisce la stessa vista.

Il menu mobile è una disclosure non modale; Escape lo chiude e ripristina il focus sul pulsante. Le informazioni progetto usano un dialogo nativo, con confinamento del focus ed Escape gestiti dal browser. Lo skip link sposta il focus senza cambiare la route.

## Estensione futura

### Catalogo e tracciabilità

`src/course/catalog.js` è la fonte delle 18 intestazioni, 71 sottocapitoli, sintesi e destinazioni. `course-map.js` costruisce la sezione secondaria della homepage; `course-notes.js` aggiunge approfondimenti facoltativi dopo ogni esperienza, fuori dai pannelli interattivi. `src/styles/course.css` usa i token esistenti, disclosure native e griglia responsive. I contenuti vengono sottoposti a escaping, non derivano da input utente o dal caricamento del PDF.

I parametri restano nel frammento hash, senza query al server. Per una destinazione valida il router apre scheda e antenati `<details>`, sposta il focus sul summary e la porta in vista, anche al primo caricamento. La voce attiva usa il solo percorso del laboratorio. Cambiare sezione tramite route esegue il normale unmount/mount; la cronologia conserva anche queste destinazioni.

L’audit editoriale prima/dopo è separato in `docs/course-audit.json`. `scripts/build-course-coverage.mjs`, eseguito solo durante lo sviluppo con Node, produce `docs/COURSE_COVERAGE.md` e conteggi con denominatore esplicito; nessuna dipendenza runtime. I test verificano integrità, corrispondenza delle destinazioni e presenza delle prove citate. La classificazione scientifica resta un giudizio revisionabile, non un risultato automatico del test. PDF ed estrazione restano esclusi dal sito.

Ogni laboratorio può introdurre moduli locali per modello, rendering, interazioni e reset. Il ciclo di mount/unmount è già presente: il mount restituisce una funzione di cleanup che il router esegue prima della sostituzione del DOM. Non avviare timer o listener durante il solo import dei metadati.

Human Agency separa geometria, modello, metriche, vista, controller, sessione e CSS nella propria cartella. Il controller usa `AbortController` per i listener e cancella `requestAnimationFrame` durante lo stop e il cleanup. Il modello impedisce gli input fuori dallo stato `running`; i risultati parziali non vengono salvati. Vedere `HUMAN_AGENCY.md` per lo stato della prova, le formule e le condizioni di completamento.

Le visualizzazioni SVG/Canvas devono offrire equivalenti testuali. Le schede di provenienza dei dati dimostrativi appartengono a `datasets/`; i generatori matematici possono restare nella cartella del laboratorio per essere testati senza DOM, senza duplicare dataset statici. Documentare formule, ipotesi e limiti prima di presentare risultati. Non occorre aggiungere infrastruttura o dipendenze per predisporre funzionalità ancora non richieste.

## Modalità presentazione

Il router riconosce `/presentation` nel frammento hash e valida la tappa tramite `presentationTarget`. I percorsi Explore e i 71 link di approfondimento restano invariati. Durante la presentazione la sidebar è non visibile e `inert`; all’uscita viene ripristinata. La shell mantiene main e skip link. Un solo H1 per tappa; il rendering dei laboratori accetta `{presentation:true}` e usa un titolo locale H2.

`src/presentation/model.js` definisce tappe, URL, clock e scorciatoie senza DOM; `view.js` fornisce cornice/copertina/conclusione; `compact.js` dichiara gli ID dei componenti mostrati; `controller.js` coordina mount, momenti, timer e fullscreen; `styles.css` contiene l’adattamento editoriale. Il registry rimane l’unica fonte dei laboratori e dei loro hook.

Il return del mount resta una funzione di cleanup, con proprietà facoltativa `presentation` per selezionare un esperimento o interromperlo. Le chiamate invocano funzioni del controller esistente, non eventi o clic artificiali. Agency può ricevere una sessione locale separata; Data accetta l’opzione visuale per il focus sulle categorie rare, senza modificare il modello. Componenti non selezionati restano nel DOM per il contratto dei controller ma sono esclusi dalla visualizzazione; equivalenti accessibili rimangono disponibili nella demo e contenuti completi in Explore.

Ogni ingresso tappa o reset locale richiama cleanup e ricrea il preset; i momenti conservano lo stato ma fermano processi attivi. Il clock globale è soltanto in memoria: interval cancellato a ogni unmount, pausa al cambio vista, ripresa nelle sole tappe valide se prima in corso, pausa uscendo/nascondendo la pagina. Nessun accumulo di frame/listener o attività nelle viste rimosse. Fullscreen non viene abbandonato al normale cambio tappa; viene chiuso uscendo dalla modalità. Dettagli e limiti in `PRESENTATION_MODE.md`.

## Hosting e offline — conferma

Tutti i moduli, stili e SVG sono locali. I percorsi relativi supportano hosting nella radice o in una sottocartella. Non servono riscritture, build o backend. È necessario HTTP per i moduli ES6. Offline è supportato mediante server locale; l’hosting remoto non dispone di service worker.
