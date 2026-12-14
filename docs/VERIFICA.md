# Verifica della fase 1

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

## Limiti della verifica

La fase 1 non contiene simulazioni da validare. Non sostituisce una revisione scientifica con i materiali del corso, un audit di accessibilità o la prova del dispositivo usato in aula. I contenuti normativi attuali sono soltanto indicazioni dei temi futuri; fonti e dettagli andranno verificati prima di implementarli.
