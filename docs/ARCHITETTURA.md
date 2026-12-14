# Architettura

## Applicazione statica modulare

`index.html` contiene shell, landmark e dialogo. `src/app.js` inizializza navigazione e interazioni condivise; il router risolve il frammento URL senza chiamate di rete e rende la vista nel contenuto principale.

Il registry importa cinque moduli autonomi di metadati. Panoramica, menu e template dei laboratori consumano lo stesso elenco: numero, ordine e percorsi hanno un’unica fonte. Le pagine placeholder sono viste separate tramite route, con un template comune per mantenere coerenza.

```text
index.html → app.js → componenti condivisi
                  → router → panoramica / laboratorio / non trovato
                                     ↓
                              labs/registry.js
                                     ↓
                            cinque moduli laboratorio
```

Non ci sono stato persistente, richieste API, raccolta dati o simulazioni. I template usano HTML di contenuti statici affidabili. Un futuro input utente richiederà assegnazione tramite `textContent` o costruzione DOM sicura, non interpolazione nei template.

## Route e ciclo di navigazione

- `#/`: panoramica.
- `#/labs/human-agency`, `#/labs/data`, `#/labs/intelligence`, `#/labs/digital-identity`, `#/labs/ethics-governance`: laboratori.
- Route non riconosciuta: pagina di recupero con ritorno alla panoramica.

Al cambio di route si aggiornano contenuto, titolo documento, breadcrumb e `aria-current`. Il menu mobile si chiude e il focus va al contenuto principale. Il primo caricamento mantiene il focus del browser. La cronologia nativa gestisce avanti/indietro; ricaricare un link con hash restituisce la stessa vista.

Il menu mobile è una disclosure non modale; Escape lo chiude e ripristina il focus sul pulsante. Le informazioni progetto usano un dialogo nativo, con confinamento del focus ed Escape gestiti dal browser. Lo skip link sposta il focus senza cambiare la route.

## Estensione futura

Ogni laboratorio potrà introdurre moduli locali per modello, rendering, interazioni e reset. Se una vista aggiunge timer, listener globali o animazioni, introdurre un ciclo di mount/unmount nel router e rimuoverli prima di cambiare route. Non avviare timer o listener durante il solo import dei metadati.

Le future visualizzazioni SVG/Canvas devono offrire equivalenti testuali. I dati dimostrativi appartengono a `datasets/`, con schede di provenienza. Documentare formule, ipotesi e limiti prima di presentare risultati. Non occorre aggiungere infrastruttura o dipendenze per predisporre funzionalità ancora non richieste.

## Hosting e offline

Tutti i moduli, stili e SVG sono locali. I percorsi relativi supportano hosting nella radice o in una sottocartella. Non servono riscritture, build o backend. È necessario HTTP per i moduli ES6. Offline è supportato mediante server locale; l’hosting remoto non dispone di service worker.
