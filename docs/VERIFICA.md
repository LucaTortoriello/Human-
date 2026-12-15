# Verifica di navigazione e laboratori

## Presentation Mode — verifica del 15 dicembre 2026

`node --test tests/*.test.mjs`: **96 test superati**, 0 falliti, 0 saltati. Tutti gli **84 test precedenti** restano eseguiti. I 12 test in `presentation.test.mjs` coprono tappe, budget 570 s, route valide/non valide, limiti avanti/indietro, clock avviato esplicitamente, pausa/ripresa/reset, nessun avanzamento allo scadere, scorciatoie protette, ID dei componenti e compatibilità Explore.

Prima degli interventi sono state aperte e ispezionate nel browser homepage e cinque laboratori a 1366×768. Dopo gli interventi, Chrome headless su server locale e sotto `/human-plus/`:

- Sette tappe e relativi momenti verificati a **1280×720, 1366×768 e 1920×1080**, senza overflow orizzontale. Acquisiti 21 screenshot delle tappe e 9 dei momenti; ispezione visiva di copertina, cinque laboratori, conclusione e dettagli interattivi.
- Timer inizialmente fermo, avvio, pausa congelata, ripresa e continuità fra tappe; reset globale a zero con nuovo avvio necessario. Il superamento del budget senza autoavanzamento è verificato nel modello.
- k-NN sul preset e dopo riequilibrio, dieci generazioni confrontate con l’esecuzione del modulo, contesto rivelato, Black/White Box, origine dei messaggi, tracce/profilazione, Twin fermo e obsoleto, requisiti, supervisione, stop e decisione motivata: interazioni reali e valori ricalcolati.
- Frecce su slider modificano il parametro senza cambiare tappa; frecce su pulsanti non navigano; fuori dai controlli navigano. Dialogo nativo chiuso con Escape senza cambiare tappa.
- Fullscreen API realmente esercitata; uscita da fullscreen arresta Agency e conserva la tappa. Fallimenti dell’API sono gestiti con messaggio, senza rendere inutilizzabile la finestra.
- Cambio tappa durante automazione: il vecchio cursore non avanza dopo l’attesa. Rientro/reset ricreano il preset. Una prova automatica Explore completata resta identica dopo visita e reset della presentazione: sessioni separate.
- Ricaricamento diretto della tappa, percorso non valido, ritorno Explore e **tutti i 71 link teorici** verificati. La sidebar torna disponibile e perde `inert` all’uscita.
- Controlli mirati: coordinate del cursore aggiornate dalle frecce senza cambiare tappa; route di errore mette il timer in pausa senza ripresa implicita; indietro della cronologia ricrea il preset; fullscreen conservato fra tappe; configurazione HIC e condizione obbligatoria ancora utilizzabili nella vista compatta.
- Reflow di tutte le sette tappe a 320/390/768 px senza overflow; stop verificato all’interno della viewport anche a 320 px. Lo scorrimento resta disponibile.
- Nel percorso funzionale principale: **159 risposte locali osservate, 0 errori JavaScript e 0 richieste esterne**. Anche i percorsi di layout e isolamento non hanno rilevato errori o servizi remoti. Strumenti e screenshot sono temporanei, fuori dal repository.
- Ripetuto inoltre il percorso di regressione Explore: cinque laboratori e homepage a 320/390/768/1024/1440 px, 71 link, cronologia, tastiera e oversight, senza overflow, errori JavaScript o richieste esterne.

Non eseguiti: prova sul proiettore, leggibilità dall’ultima fila, esecuzione orale cronometrata, screen reader, touch fisico, Safari/Firefox, zoom manuale 200% e distacco fisico della rete. Restano i limiti scientifici/normativi già documentati e le 10 voci parziali / 9 mancanti della matrice. Nessun PDF modificato o pubblicato; nessuna pubblicazione GitHub Pages.

Per il copione, le istruzioni e le regole dello stato vedere `PRESENTATION_MODE.md`. Le sezioni seguenti documentano le verifiche delle fasi precedenti.

## Revisione complessiva ed Ethics & Governance — 15 dicembre 2026

Suite `node --test tests/*.test.mjs`: **84 test superati, 0 falliti, 0 saltati**. Ripartizione: Human Agency 8, Data 14, Intelligence 14, Digital Identity 16, Ethics & Governance 21, copertura e regressioni della revisione 11. Sono preservati e rieseguiti tutti i 73 test precedenti.

Ethics: sei classificazioni e limiti, informazioni insufficienti, trasparenza sovrapposta, divieti non compensabili, schede coerenti, stati/evidenze mancanti, dossier separati, tre modalità di controllo, stop/ripristino, nessun avanzamento dopo stop, fasi, audit da azioni reali, decisione/motivazione, invalidazione, export di copie e reset. La revisione aggiunge controllo di evidenze non riutilizzabili per una nuova finalità, distinzione fra criticità potenziale/individuata e permanenza delle criticità con piani non validati.

Catalogo: 18 capitoli, 71 sottocapitoli nell’ordine previsto, identificativi unici, corrispondenza con l’audit di 98 righe, file sorgente esistenti, collegamenti a sezioni reali e gestione sicura di query non valide. La matrice è rigenerabile con `node scripts/build-course-coverage.mjs`.

Controlli reali con Chrome headless locale e protocollo DevTools, sito servito sotto `/human-plus/` per verificare anche la sottocartella GitHub Pages:

- Tutti i **71 link** della Mappa del corso raggiungono laboratorio e scheda corretti; disclosure e antenati aperti, focus sul summary, voce attiva unica.
- Ritorno al capitolo, caricamento diretto, reload, cronologia avanti/indietro e tastiera sulle disclosure; frecce nei tab Ethics con focus e pannello coerenti.
- Homepage e tutti i cinque laboratori a **320, 390, 768, 1024 e 1440 px**, con tutte le nuove schede aperte: nessun overflow orizzontale. Ulteriore controllo con viewport CSS 720 px e device scale factor 2; non equivale a una prova manuale di zoom nativo al 200%.
- HITL fermo in attesa, rifiuto/conferma effettivi; HOTL automatico; HIC con condizioni e limite; stop congelato oltre l’intervallo del timer, blocco anche cambiando modalità, ripristino esplicito.
- Cambio route mentre il processo è attivo: nessun aggiornamento del vecchio DOM dopo l’attesa; rientro con sessione nuova.
- Selezione fase, decisione motivata, riepilogo, blocco “procedere” e avvio per pratica vietata, reset completo. Export attivato con download negato dal browser di test, senza scrivere nella cartella Downloads.
- **149 risposte locali osservate, 0 errori JavaScript, 0 risposte HTTP di errore, 0 richieste esterne** nel percorso automatizzato. Nessun servizio remoto richiesto all’avvio o nelle interazioni.
- Screenshot desktop/reflow e mobile ispezionati; corretto il contrasto del pulsante reset sulla fascia blu notte. PDF locale ignorato da Git e nessun PDF tracciato.
- Controllo browser mirato successivo: condizioni di prodotto fuori dal settore medico, dossier incompleto e percorso alto rischio dell’allegato III già accertato; esiti coerenti. Verificato anche il colore bianco effettivo del reset su fondo blu, senza errori o richieste esterne.

Il primo passaggio del controllo browser ha richiesto la correzione della simulazione del tasto Enter nel driver CDP; non un cambiamento del comportamento nativo delle disclosure. Il passaggio completo successivo è positivo.

Gli strumenti e gli screenshot temporanei restano fuori dal repository. Non eseguiti: screen reader, audit WCAG completo, zoom nativo manuale, distacco fisico della rete, prova su proiettore e convalida della docente. L’assenza di richieste esterne verifica il percorso locale osservato, non ogni futura modifica. La revisione normativa è delimitata: vedere `SCIENTIFIC_REVIEW.md` e `ETHICS_GOVERNANCE_LAB.md`. Nessuna pubblicazione effettuata.

Le sezioni successive conservano la cronologia delle verifiche precedenti, con i conteggi della rispettiva fase.

## Digital Identity Lab — verifica del 15 dicembre 2026

- `node --test tests/*.test.mjs`: **52 test passati**, 16 Digital Identity e 36 di regressione. Eventi deterministici, pesi/contributi, eliminazione, rettifiche, stop raccolta/profilazione, preferenze/revoca, eleggibilità non retroattiva, annuncio contestuale, cancellazione, Twin/mancanti, trasformazioni/mappa, aggregati e reset.
- Chrome headless con profilo isolato e server locale sotto `/human-plus/`: nessuna preferenza o profilazione preselezionata; eventi effettivi, preset, rettifiche reversibili, eliminazione con focus visibile e stop della raccolta.
- Passaggio ad abbonamento: nuovi eventi nel registro senza aggiornamento del profilo; nessun annuncio personalizzato. Modalità contestuale indipendente dallo storico; revoca senza cancellazione; riattivazione senza eleggibilità retroattiva. Cancellazione azzera tracce, profilo, preferenza e ferma raccolta.
- Twin preset G4, campo mancante esplicito, stop e avanzamento G5/G6: stime congelate e stato non aggiornato. Ripresa a G7 senza recuperare giorni persi. Quattro trasformazioni con numero corretto di righe; nessun nome diretto nei record pseudonimizzati e sei corrispondenze nella mappa separata; aggregati a due gruppi. Scenari EHDS selezionabili.
- Freccia destra e End gestiscono focus e selezione dei tab; H1 unico. Nessun overflow di pagina su ciascun pannello a 320, 360, 390, 540, 768, 800, 1024 e 1440 px, anche con governance espansa. Screenshot desktop/mobile ispezionati.
- Reset completo, cronologia, ricaricamento e rientro ai preset senza listener duplicati. Controlli di regressione: score Intelligence 59, riequilibrio Data operativo, avvio/stop Agency funzionante. Panoramica con cinque card, quattro interattive; Ethics & Governance placeholder.
- Nessuna eccezione JavaScript, errore HTTP o richiesta esterna osservata. Risorse e route diretta funzionanti in sottocartella. Nessuna modifica al codice dei tre laboratori precedenti; PDF locale invariato ed escluso da Git.

Non eseguite prove su Safari/Firefox, screen reader, touch fisico, zoom manuale 200%, disconnessione fisica di Internet o audit di anonimizzazione/conformità. La verifica normativa è parziale: Commissione/EDPB ed estratti EUR-Lex consultati, accesso ai testi integrali EUR-Lex bloccato; verifica articolo per articolo non eseguita. Dettagli e fonti in `DIGITAL_IDENTITY_LAB.md`. Script browser e screenshot restano fuori dal repository.

## Intelligence Lab — verifica del 15 dicembre 2026

- Eseguito `node --test tests/*.test.mjs`: **36 test passati**, 14 Intelligence, 14 Data, 8 Human Agency. Regole, separazione del contesto, riproducibilità, normalizzazione/fallback, soglie e limiti, stesso modello Black/White, controfattuali minimi/non ottenibili, origini dei testi, fonti fittizie e reset. Nessuna modifica al codice dei due laboratori precedenti.
- Chrome headless, profilo isolato e server locale sotto `/human-plus/`: regola 38>30, note rivelate senza cambio dell’output, quattro decisioni, tre ipotesi, scenari rete/accademico e ritorno al preset ambientale.
- Black/White con punteggio e raccomandazione invariati; tre contributi nella tabella; A=82 porta il preset alla soglia 60. Soglia zero segnala controfattuale non ottenibile; pesi tutti zero ripristinano esplicitamente 50/30/20.
- C1 rivela stringhe predefinite; C2 mostra il template effettivo e la provenienza A/B; documenti fittizi consultabili e riscontro del contenuto non supportato. Reset completo nasconde le rivelazioni e ripristina parametri, scenario e contesto.
- Tastiera: freccia destra e End selezionano i tab e ne spostano il focus. Un solo pannello visibile e H1 unico. Nessun overflow di pagina su ciascun pannello a 320, 360, 390, 540, 768, 800, 1024 e 1440 px; tabelle con scorrimento proprio. Ispezionati screenshot desktop e mobile.
- Link contestuale al Data Lab funzionante, riequilibrio k-NN e dieci generazioni ancora operativi; avvio/stop automatico Human Agency funzionante. Rientro, cronologia e ricaricamento ricreano il preset senza duplicazione delle azioni. Panoramica con cinque card, tre interattive; due laboratori ancora placeholder.
- Nessuna eccezione JavaScript, errore HTTP o richiesta esterna osservata. Risorse relative e route diretta funzionanti in sottocartella. PDF locale invariato ed escluso da Git.

I test matematici sono nel repository; script browser e screenshot sono temporanei. Non sono state eseguite prove su Safari/Firefox, screen reader, touch fisico, zoom manuale 200% o disconnessione fisica di Internet. La verifica di rete conferma l’assenza di dipendenze esterne; resta la prova sul dispositivo di presentazione. Formule, fonti, limiti e copione in `INTELLIGENCE_LAB.md`.

## Data Lab — verifica del 14 dicembre 2026

- Eseguito `node --test tests/data-lab.test.mjs tests/human-agency.test.mjs`: **22 test passati**, 14 del nuovo laboratorio e 8 di regressione Human Agency. Riproducibilità, train/test separati, comuni invariati, k-NN/pareggi, matrice e metriche, comportamento effettivo del preset, probabilità, entropia, TV, quote 0/100, perdita delle categorie, denominatori nulli e reset. Formule e risultati numerici in `DATA_LAB.md`.
- Chrome headless con profilo temporaneo isolato e server HTTP locale sotto `/human-plus/`: sette rappresentazioni, tre elementi della relazione triadica, tab navigabili con freccia destra e aggiornamento di stato/focus.
- Preset B realmente calcolato: 95% accuratezza e 0% sensibilità rara con 2 rari su 242. Riequilibrio a 320 punti e 100% sensibilità rara. Confrontati tutti gli ID e le coordinate del test e dei primi 240 record di training prima e dopo la modifica: invariati. Verificati slider a zero, reset, lista dei cinque vicini e tabelle complete.
- C: generazioni singole e blocchi di dieci, risultato riproducibile dopo reset, sette categorie in A e otto in B al preset di dieci generazioni; quota zero produce distribuzioni identiche, quota 100 mantiene B uguale al riferimento. Modificare la quota riavvia entrambi gli scenari; il reset del percorso ripristina tutti i preset.
- Nessun overflow di pagina per ciascuno dei tre pannelli a 320, 360, 390, 540, 768, 800, 1024 e 1440 px. Tabelle con scorrimento proprio. Ispezionati screenshot desktop e mobile dei grafici e delle sezioni.
- Verificati ricaricamento della route diretta, avanti/indietro e rientro ai preset senza listener duplicati. Human Agency ancora navigabile, avvio/stop automatico funzionante; gli altri tre laboratori restano placeholder. Panoramica con cinque card, due interattive.
- Nessuna eccezione JavaScript, risposta HTTP di errore o richiesta esterna osservata. PDF universitario invariato e ancora escluso dalla pubblicazione.

Lo script di verifica browser e gli screenshot sono temporanei, fuori dal repository; i test matematici sono nel repository. In questa fase non sono state eseguite prove del Data Lab su Safari/Firefox, screen reader, touch su dispositivo fisico, zoom manuale 200% o disconnessione fisica di Internet. La verifica di rete conferma l’assenza di richieste esterne; resta necessaria la prova sul dispositivo della presentazione. La verifica del codice non sostituisce revisione scientifica o validazione clinica.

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

La fase 1 originaria non conteneva simulazioni. Queste verifiche storiche non sostituiscono revisione con la docente, audit di accessibilità o prova in aula. Per i contenuti normativi ora implementati valgono fonti e limiti delle revisioni del 15 dicembre 2026 indicate all’inizio di questo documento.
