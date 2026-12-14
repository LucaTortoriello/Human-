# Verifica di navigazione e laboratori

## Human Agency Lab — verifica del 14 dicembre 2026

Oltre ai controlli iniziali descritti sotto, il primo laboratorio è stato verificato con:

- **8 test automatici del modello**, tramite `node --test tests/human-agency.test.mjs`: completamento manuale, automazione progressiva, assistenza parziale e deterministica senza avanzamento autonomo, riferimenti non saltabili, prova finale, campionamento indipendente dalla frequenza degli input sullo stesso segmento, formule delle metriche e congelamento allo stop.
- **Chrome headless tramite DevTools**, con eventi mouse e touch inviati dal browser e non chiamate dirette al modello: completamento A, C e prova finale con mouse; completamento manuale con touch su viewport mobile; B completata in tempo reale con campioni effettivamente generati dal codice.
- Frecce, passo fine con Shift, pulsanti direzionali, Escape, stop in B e verifica che traccia e tempo restino fermi dopo lo stop.
- Confronto aggiornato solo dopo completamento, autovalutazione facoltativa, conservazione dei risultati al reset della sola prova e cancellazione con reset totale.
- Uscita dalla pagina durante B e attesa superiore alla durata nominale: nessun risultato generato in background; rientro con confronto coerente. Apertura delle informazioni interrompe la prova.
- Panoramica aggiornata con un solo laboratorio interattivo, altri quattro placeholder preservati, route non valida recuperabile, H1 unico e voce attiva corretta.
- Nessun overflow orizzontale a 320, 360, 390, 540, 768, 800, 1024 e 1440 px; la tabella ampia scorre nel proprio contenitore.
- Caricamento diretto sotto `/human-plus/`: risorse relative funzionanti. Nessuna eccezione JavaScript, risposta HTTP di errore o richiesta esterna osservata.
- Ispezione degli screenshot desktop, mobile e confronto compilato. PDF originale invariato e ancora escluso da Git.

I test del modello sono nel repository e non richiedono librerie esterne. Gli script di controllo del browser e gli screenshot sono temporanei, fuori dal repository. La simulazione touch nel browser non sostituisce la prova su un dispositivo fisico. Restano da verificare Safari/Firefox, screen reader, zoom manuale 200%, disconnessione fisica di Internet e tempi sul dispositivo di presentazione. Il campionamento, le formule e le fonti sono documentati in `HUMAN_AGENCY.md`.

## Esito dei controlli eseguiti il 14 dicembre 2026

Verifica automatizzata tramite Chrome headless, con profilo temporaneo isolato e protocollo DevTools, su server HTTP locale. Esito positivo:

- Apertura di tutti i cinque laboratori dalle card, ritorno, titolo H1 unico, stato attivo e focus del contenuto.
- Percorso completo successivo, collegamento precedente, route diretta, ricaricamento e cronologia avanti/indietro.
- Pagina non trovata e recupero alla panoramica.
- Skip link senza modifica della route; dialogo aperto, chiusura con Escape e ripristino del focus.
- Layout panoramica e cinque laboratori a 320, 360, 390, 540, 768, 800, 1024 e 1440 px, senza overflow orizzontale.
- Apertura menu mobile, chiusura con Escape, ripristino del focus e chiusura selezionando un laboratorio.
- Hosting sotto `/human-plus/` con route diretta e risorse relative funzionanti.
- Nessuna eccezione JavaScript, risposta HTTP di errore o richiesta verso domini esterni rilevata durante il percorso.
- Ispezione visiva degli screenshot desktop e mobile; verifica di `.gitignore` per il PDF locale.

Gli strumenti di verifica sono stati eseguiti temporaneamente fuori dal repository e non introducono dipendenze nell’applicazione. Restano da eseguire sul dispositivo finale una prova con screen reader, zoom manuale al 200% e disconnessione fisica di Internet; la verifica di rete automatizzata conferma l’assenza di richieste esterne.

## Controlli ripetibili prima della demo

Avviare il server dal README e aprire il browser senza estensioni che alterino il DOM.

1. Aprire la panoramica: cinque card, menu e stato di sviluppo leggibili.
2. Aprire ogni laboratorio sia dalla card sia dal menu; verificare titolo, contenuto, URL e voce attiva.
3. Percorrere tutti i collegamenti precedente/successivo e tornare alla panoramica.
4. Aprire direttamente `#/labs/data`, ricaricare, poi utilizzare avanti/indietro del browser.
5. Aprire `#/inesistente`: verificare pagina non trovata e link di recupero. Nessun errore JavaScript deve apparire in console.
6. Usare solo Tab, Shift+Tab, Invio ed Escape: controllare focus, skip link, menu e dialogo informazioni. Lo skip link deve preservare il laboratorio corrente.
7. Provare larghezze di 360, 768 e 1440 px e zoom 200%: nessuna sovrapposizione o scroll orizzontale; menu mobile apribile e richiudibile.
8. Aprire e chiudere «Il progetto» da panoramica, sidebar e barra superiore; Escape deve chiudere il dialogo e ripristinare il focus.
9. Disconnettere Internet, lasciando attivo il server locale, e ricaricare: tutte le viste devono funzionare. In rete devono comparire solo richieste verso il server locale.
10. Servire il progetto da una sottocartella e verificare risorse, moduli e route dirette, riproducendo l’hosting GitHub Pages.

## Limiti della verifica iniziale

La fase 1 originaria non conteneva simulazioni; il successivo Human Agency Lab è documentato nella sezione dedicata sopra. Queste verifiche non sostituiscono una revisione scientifica con la docente, un audit di accessibilità o la prova del dispositivo usato in aula. I contenuti normativi attuali sono soltanto indicazioni dei temi futuri; fonti e dettagli andranno verificati prima di implementarli.
