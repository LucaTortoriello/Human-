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
- Stato attuale: Human Agency Lab è implementato su richiesta dedicata; gli altri quattro laboratori restano placeholder. Formula, metriche e fonti sono in `docs/HUMAN_AGENCY.md`. Conservare questa distinzione nell’interfaccia e nella documentazione.
- Il registry può esporre `render` e `mount`; il mount restituisce il cleanup. Al cambio route interrompere ogni prova, annullare i frame, rilasciare la pointer capture e rimuovere i listener. I risultati Human Agency restano solo in memoria fino al reset o al ricaricamento.
- Per ogni laboratorio futuro separare modello, dati, rendering e interazioni; fornire reset riproducibile, limiti espliciti e scenario breve da demo.
- Aggiornare `ROADMAP.md`, README e documentazione quando cambiano architettura, comportamento o istruzioni.
- Eseguire controlli proporzionati: navigazione, route dirette, avanti/indietro, mobile, tastiera, console e richieste di rete. Dichiarare le verifiche non eseguibili.
- Prima di pubblicare, controllare che non siano inclusi appunti, dati personali o segreti. `.gitignore` non protegge file già tracciati.
