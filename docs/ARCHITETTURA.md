# Architettura

## Applicazione statica modulare

`index.html` contiene shell, landmark e dialogo. `src/app.js` inizializza navigazione e interazioni condivise; il router risolve il frammento URL senza chiamate di rete e rende la vista nel contenuto principale.

Il registry importa cinque moduli di metadati. Panoramica, menu e template dei laboratori consumano lo stesso elenco: numero, ordine e percorsi hanno un’unica fonte. I laboratori implementati espongono hook opzionali `render` e `mount`; le altre pagine usano il template placeholder comune. Human Agency, Data, Intelligence e Digital Identity Lab sono interattivi; Ethics & Governance resta placeholder.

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

- `#/`: panoramica.
- `#/labs/human-agency`, `#/labs/data`, `#/labs/intelligence`, `#/labs/digital-identity`, `#/labs/ethics-governance`: laboratori.
- Route non riconosciuta: pagina di recupero con ritorno alla panoramica.

Al cambio di route si esegue il cleanup della vista precedente, poi si aggiornano contenuto, titolo documento, breadcrumb e `aria-current` e si chiama il mount opzionale della nuova vista. Il menu mobile si chiude e il focus va al contenuto principale. Il primo caricamento mantiene il focus del browser. La cronologia nativa gestisce avanti/indietro; ricaricare un link con hash restituisce la stessa vista.

Il menu mobile è una disclosure non modale; Escape lo chiude e ripristina il focus sul pulsante. Le informazioni progetto usano un dialogo nativo, con confinamento del focus ed Escape gestiti dal browser. Lo skip link sposta il focus senza cambiare la route.

## Estensione futura

Ogni laboratorio può introdurre moduli locali per modello, rendering, interazioni e reset. Il ciclo di mount/unmount è già presente: il mount restituisce una funzione di cleanup che il router esegue prima della sostituzione del DOM. Non avviare timer o listener durante il solo import dei metadati.

Human Agency separa geometria, modello, metriche, vista, controller, sessione e CSS nella propria cartella. Il controller usa `AbortController` per i listener e cancella `requestAnimationFrame` durante lo stop e il cleanup. Il modello impedisce gli input fuori dallo stato `running`; i risultati parziali non vengono salvati. Vedere `HUMAN_AGENCY.md` per lo stato della prova, le formule e le condizioni di completamento.

Le visualizzazioni SVG/Canvas devono offrire equivalenti testuali. Le schede di provenienza dei dati dimostrativi appartengono a `datasets/`; i generatori matematici possono restare nella cartella del laboratorio per essere testati senza DOM, senza duplicare dataset statici. Documentare formule, ipotesi e limiti prima di presentare risultati. Non occorre aggiungere infrastruttura o dipendenze per predisporre funzionalità ancora non richieste.

## Hosting e offline

Tutti i moduli, stili e SVG sono locali. I percorsi relativi supportano hosting nella radice o in una sottocartella. Non servono riscritture, build o backend. È necessario HTTP per i moduli ES6. Offline è supportato mediante server locale; l’hosting remoto non dispone di service worker.
