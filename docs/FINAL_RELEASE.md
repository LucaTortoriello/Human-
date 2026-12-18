# HUMAN+ — Agency Firewall · Release accademica finale

## Idea e perimetro

Un centro di controllo locale tra un agente simulato e l’utente: l’agente cerca un piano per liberare 90 minuti, ma le attività protette e i consensi umani prevalgono sul raggiungimento del risultato. Se una proposta viene bloccata o rifiutata, il pianificatore cerca alternative nel proprio catalogo senza cambiare la policy.

**Applicazione basata su simulazioni deterministiche, non su un LLM. Non costituisce un sistema di autorizzazione di livello produttivo.** Nessun account, servizio esterno, messaggio reale, API, backend, dipendenza runtime da Internet o persistenza.

Il progetto resta circoscritto a human agency, automazione e responsabilità umana. Nessun nuovo modulo teorico o esperimento aggiunto per la release finale.

## Architettura finale

| Modulo | Responsabilità |
| --- | --- |
| `scenario.js` | Calendario sintetico autorevole e policy iniziale |
| `agent.js` | Sette proposte originali deterministiche |
| `replanner.js` | Ricerca pura di alternative, con catalogo finito e limiti espliciti |
| `policy.js` | Validazione, priorità dei divieti e decisioni ALLOW/REVIEW/BLOCK |
| `executor.js` | Ricontrollo della policy ed effetti sul solo calendario simulato |
| `session.js` | Stato, revisioni, nuovi consensi, esecuzione e ripianificazione |
| `audit.js` | Registro sequenziale in memoria delle transizioni effettive |
| `comparison.js` | Controfattuale isolato e lettura di una copia degli esiti autorizzati |
| `dashboard.js` | Contatori derivati, confronto della bozza policy ed etichette del registro |
| `view.js` | Dashboard DOM in italiano; interazioni e reset di sessione/interfaccia |

HTML, CSS e JavaScript ES6 vanilla; token e risorse locali. Test Node senza dipendenze aggiuntive. Dati variabili tramite textContent e API DOM; template HTML solo editoriali interni.

## Funzionalità e garanzie preservate

- **Obiettivo delegato:** recuperare 90 minuti; il totale mostra solo modifiche eseguite.
- **Confini umani:** autorizzazioni per operazione, soglia per singola azione, categorie e attività protette. Policy attiva distinta dalla bozza; applicazione e annullamento espliciti.
- **Proposte dell’agente:** operazione, destinazione, conseguenza prevista, regola applicata, revisione e stato.
- **Esecuzioni autorizzate:** ALLOW esegue entro i limiti; REVIEW resta pendente fino a consenso puntuale; BLOCK non dispone di approvazione diretta.
- Modifica di proposta/policy → rivalutazione. Nessun riuso di consenso, doppia esecuzione o modifica di operazioni già eseguite. L’esecutore verifica nuovamente la policy.
- Ripianificazione: esclude attività protette, rifiutate, destinazioni pendenti o già tentate come alternative. Nuovi ID e nuove valutazioni; limiti del catalogo dichiarati quando l’obiettivo resta incompleto.
- Audit leggibile di proposte, regole, interventi umani ed esiti. Nessuna voce di approvazione inventata dal rendering.

### Confronto: ipotesi e simulazione autorizzata

La prima colonna applica tutte le sette proposte originali a un calendario separato, senza confini: **150 minuti**, sette azioni automatiche ipotetiche, nessuna approvazione. Include la cancellazione di pranzo e tempo personale; non è il risultato operativo della sessione e non rappresenta una soluzione accettabile solo perché recupera più tempo.

La seconda colonna legge una copia degli esiti realizzati dalla sessione, comprese alternative. Nel copione finale: **90 minuti, tre azioni automatiche, due approvate, due attività protette su due preservate, zero minuti mancanti**. Le attività protette sono quelle della policy attiva al momento del confronto, paragonate al calendario iniziale. Il confronto non modifica calendario, policy o audit. Una transizione operativa elimina il confronto precedente, da ricalcolare.

### Reset per demo ripetute

“Reset sessione” crea una nuova sessione, ripristina calendario e policy predefiniti e cancella proposte, risultati, approvazioni e audit precedenti. Il nuovo registro contiene soltanto l’avvio della nuova sessione. Viene chiusa la configurazione; il confronto resta una sezione visibile ma senza risultati, annullata la bozza, svuotata la tabella e ripristinati scorrimento e focus su “Genera piano”. Nessun timer o processo remoto da arrestare.

## Validazione effettivamente eseguita

- `node --test tests/*.test.mjs`: **39 test superati**, inclusi tutti i 35 precedenti e quattro test della proiezione visuale del calendario.
- `node scripts/check-academic-release.mjs`: tre demo complete nel browser con rifiuto del cliente, alternative, nuovi consensi e raggiungimento di 90 minuti. Ripetizione con bozza non applicata e confronto aperto prima del reset: nessun risultato o consenso residuo.
- Verificati contatori, assenza di approvazione su BLOCK, audit invariato dal confronto e valori esatti della tabella.
- Layout desktop 1920×1080, laptop 1366×768 e 1280×720, mobile 390×844, anche con confronto e configurazione aperti: nessun overflow orizzontale.
- Focus con tastiera, ritorno del focus dopo reset, controlli con label, progress nativo e intestazioni della tabella. Osservazione di rete del sito: nessuna richiesta esterna, risorsa mancante o eccezione JavaScript durante il collaudo.
- Sei screenshot reali PNG 1920×1080, controllati visivamente, in [screenshots/final](screenshots/final/README.md).
- Backup `final-release-labs` invariato a `f5cf3d4e406246b5da76f61d9e3b1d1b31841c69`; `full-version` non modificato. GitHub Pages non attivato o configurato, nessun push in questa fase.

Lo script browser usa Chrome con DevTools sulla porta 9223 e un server di collaudo temporaneo sulla porta 8001. Non è una dipendenza del prodotto. Su macOS, avviare prima Chrome con un profilo temporaneo dedicato:

```sh
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --remote-debugging-port=9223 --user-data-dir=/tmp/human-academic-chrome --no-first-run about:blank
```

Da un secondo terminale, nella cartella del repository, eseguire il comando Node indicato sopra; lo script rigenera i sei screenshot. Chiudere il Chrome di collaudo al termine.

## Avvio e preparazione per l’esame

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Aprire http://127.0.0.1:8000/; non usare file://. Se la porta è occupata, verificare se il sito è già servito da un server locale prima di avviarne un altro. Lasciare il terminale attivo durante la presentazione.

Prima dell’esame: premere Reset, controllare 0/90 e policy predefinita, provare il [copione di due minuti](ORAL_PREPARATION.md), tenere disponibili i PNG finali e verificare sul proiettore. Il server locale permette l’uso senza Internet; non è stata eseguita una disconnessione fisica nel collaudo.

## Limitazioni

Nessuna validazione empirica dell’autonomia umana: i minuti descrivono esclusivamente il calendario sintetico. Nessun punteggio di rischio o autonomia. Nessuna capacità produttiva di enforcement: processo browser e audit possono essere alterati; la chiave del contesto non è una firma crittografica. Reversibilità ed effetti sono proprietà del modello sintetico, non garanzie su azioni reali.

Il catalogo finito non dimostra l’impossibilità generale di ogni altro piano. Raggiungere l’obiettivo interrompe la ricerca, ma non revoca proposte pendenti: approvazioni successive possono portare oltre 90 minuti e il testo mostra il totale effettivo.

Restano prova cronometrata sul dispositivo finale, proiettore, screen reader, zoom manuale al 200%, dispositivi touch fisici e browser alternativi. La durata di due minuti è progettata, non misurata con utenti. La specifica ufficiale dell’esame non è disponibile: non viene attestata conformità a requisiti non verificati.

## Revisione UX finale — 17 dicembre 2026

Policy sempre visibile in alto, autorizzazioni distinte per colore e testo (automatica, approvazione umana, vietata), lucchetti sulle protezioni e controllo Configura policy. Caratteri delle sezioni e delle azioni ingranditi per la proiezione. Ripianificazione sempre visibile; confronto autonomo raggiungibile dalla sidebar con pulsante Confronta gli esiti e colonne “Senza firewall (ipotesi)” / “Con firewall (esiti autorizzati)”.

Il modulo `calendar.js` è solo presentazione: aggiunge orari fittizi tramite ID senza modificare lo scenario. Calendario giornaliero con intestazione settimanale fittizia, oggi/domani, fasce orarie e blocchi proporzionali su una scala orizzontale di 60 minuti per fascia. Nome, intervallo, durata, categoria, stato e protezione sono anche testuali. Le ore senza eventi tra le 14 e le 18 sono esplicitamente compresse; nessuna falsa continuità verticale. Le cancellate sono fuori dalla griglia attiva, gli spostamenti compaiono domani, il reset torna a oggi. Sono mostrati esclusivamente gli impegni dello scenario.

Verifica Git: nessuna modifica a agente, policy engine, executor, replanner, confronto, sessione o scenario. Tutti i risultati numerici e i vincoli predefiniti restano invariati. Tre demo complete e quattro viewport nuovamente verificati, con controllo delle larghezze dei blocchi 30→15 minuti, domani, protezioni e reset. Nessuna richiesta esterna o eccezione JavaScript. Nessun push né modifica Pages.


### Agenda verticale — 17 dicembre 2026

Il calendario usa ora un asse continuo 08:00–20:00: 120 px per ora, suddivisioni ogni 30 minuti e colonne Oggi/Domani contemporaneamente visibili. Nessuna compressione degli spazi vuoti. Blocchi con altezza proporzionale alla durata (2 px/minuto), etichette adiacenti per quelli brevi e lucchetto sulle attività protette. Orari fittizi invariati. Le cancellate restano fuori dalla griglia attiva; le spostate compaiono domani. L’intestazione settimanale è un riferimento statico, non occorre selezionare un giorno. Le precedenti istruzioni sulle barre orizzontali e sui pulsanti Oggi/Domani sono superate.

39 test superati e tre demo complete 0→90 minuti verificate nel browser, con reset, confronto 150/90, quattro viewport senza overflow e nessuna richiesta remota o eccezione JavaScript. Screenshot finali rigenerati. Motore, policy, agente, executor, replanner, confronto e scenario invariati; nessun push o modifica Pages.


### Chiarezza REVIEW — 18 dicembre 2026

Le richieste REVIEW pendenti espongono attività, operazione, stato corrente, stato previsto dopo approvazione, minuti aggiuntivi recuperati oggi, conseguenze verso terzi e ragioni effettive del motore. I pulsanti indicano l’operazione e l’attività (es. “Sposta a domani: Incontro con cliente” / “Mantieni oggi: Incontro con cliente”). Per il messaggio viene esplicitato che il calendario non cambia, i minuti sono zero e non avviene alcun invio reale.

Il confronto conserva le due colonne e aggiunge l’elenco delle sette proposte originali, letto dall’agente e dallo scenario originali: 15 + 30 + 15 + 30 + 30 + 30 + 0 = 150 minuti. L’elenco non include alternative, non esegue azioni e non modifica il risultato del confronto.

44 test superati, inclusi tutti i 39 precedenti. Browser: nuove descrizioni, pulsanti specifici, sette contributi, confronto immutato e tre demo 0→90 con reset, su quattro viewport senza overflow, errori JS o richieste esterne. Screenshot finali rigenerati. Motore, policy, agente, executor, replanner, confronto, sessione e scenario non modificati. Nessun push o modifica Pages.


### Stesso obiettivo, conseguenze differenti — 18 dicembre 2026

Nel Confronto degli esiti, lo stesso pulsante calcola anche tutti i sottoinsiemi delle sei azioni originali con minuti positivi che sommano esattamente 90. A7 (messaggio, zero minuti) è esclusa, senza duplicare combinazioni per la sua presenza/assenza. Enumerazione ricorsiva, nessuna combinazione inserita manualmente o eseguita.

Con il catalogo attuale risultano **10 combinazioni**: quattro con tre azioni da 30 minuti e sei con le due azioni da 15 più due da 30. **Una** preserva sia pausa pranzo sia tempo con la famiglia: A1+A2+A3+A4. Con la policy predefinita questa non ha BLOCK, ma A2/A4 richiedono REVIEW. Le altre nove cancellano almeno una delle due attività protette.

Ogni azione è valutata tramite il firewall esistente sul calendario originale con la **policy attiva** al momento del confronto, non sul calendario già modificato della sessione. BLOCK identifica violazioni; REVIEW identifica un consenso necessario, non una violazione né un consenso già acquisito. L'evidenziazione della cancellazione di pranzo/famiglia resta distinta dalla classificazione di policy: se l’utente rimuove le protezioni, i conteggi delle violazioni cambiano realmente, non il fatto che quelle attività vengano cancellate. Il conteggio “preservano entrambe” riguarda sempre le due attività dello scenario; le protezioni dell’esito effettivo seguono la policy attiva come nella tabella preesistente.

La sezione mostra operazioni, attività, contributi in minuti e ragioni per ciascuna combinazione. Un riepilogo separato riporta le esecuzioni effettive della sessione, comprese alternative, minuti, consensi, protezioni e residuo: la sessione adattiva non deve coincidere con un sottoinsieme del piano originale. Il confronto preesistente 150/90 e il flusso della demo restano invariati. Ogni cambiamento operativo svuota anche l’analisi, da ricalcolare insieme al confronto.

Implementazione pura in `src/firewall/combination-analysis.js`, senza Session o executor. **49 test superati**, inclusi cinque nuovi test: confronto con enumerazione indipendente, unicità/esclusione degli zeri, separazione BLOCK/REVIEW, policy variabile e confronto con la sessione senza mutazioni. Tre demo complete nel browser con dieci combinazioni, riepilogo effettivo a 90 minuti e audit invariato, su quattro viewport senza overflow, errori JS o richieste esterne. Screenshot finali rigenerati. Nessuna modifica a firewall, policy predefinita, catalogo operativo o flusso della demo; nessun push o configurazione Pages.
