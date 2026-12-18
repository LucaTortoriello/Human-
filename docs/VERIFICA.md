# Verifica Agency Firewall

- Stato iniziale pulito su main, commit f5cf3d4. Creato e verificato il branch locale final-release-labs allo stesso SHA prima delle modifiche. full-version non modificato.
- 19 test Node: agente riproducibile, precedenza BLOCK/REVIEW/ALLOW, autorizzazioni, categorie protette, soglia, reversibilità ed effetti esterni; richieste invalide; ricontrollo nell’esecutore; invalidazione del consenso per azione/policy/attività; rifiuto, doppia esecuzione, copie di stato, audit, reset e sequenza completa fino a 90 minuti.
- Chrome headless, server locale in sottocartella: sette proposte, 30 minuti automatici, 90 dopo due approvazioni, rifiuto, modifica a destinazione protetta che produce BLOCK, reset. Nessuna eccezione JavaScript, risorsa mancante o richiesta esterna dal sito.
- Layout a 1280×720, 1920×1080 e 390×844: nessun overflow orizzontale. Screenshot di controllo in /tmp/firewall-<larghezza>.png, non distribuiti.
- Test del vecchio prodotto rimossi insieme ai rispettivi moduli; recuperabili dal branch di backup. Nessun algoritmo dei laboratori riutilizzato o risultato alterato.

Comando: `node --test tests/*.test.mjs`. Node è necessario soltanto per i test, non per il sito.

Limiti: nessun collaudo con agente, calendario o account reale; nessuna prova con screen reader, touch fisico o proiettore. Osservazione di rete locale distinta da disconnessione fisica di Internet. Nessuna attestazione di sicurezza, conformità o validazione scientifica. Specifica ufficiale dell’esame non disponibile. GitHub Pages non attivato e nessun push in questa fase.

## Collaudo centro di controllo

- Tutti i test precedenti preservati. **24 test superati**: aggiunti contatori dopo approvazione/rifiuto, confronto semantico attiva/bozza, esiti dell’audit, protezione puntuale delle attività e invalidazione di una REVIEW dopo cambio policy.
- Browser Chrome headless, risorse relative sotto una sottocartella: piano con 2 ALLOW, 3 pendenti, 2 BLOCK; approvazione webinar/incontro fino a 90 minuti; rifiuto messaggio; modifica proposta verso pranzo → BLOCK; reset; nuova protezione webinar → BLOCK.
- Verificati bozza con policy attiva ancora a 15 minuti e differenza 15 → 20, sospensione coda, annullamento e applicazione. Nessun pulsante di approvazione per BLOCK. Calendario aggiornato solo dalle esecuzioni.
- Nessuna eccezione JavaScript, risorsa mancante o richiesta esterna dal sito. Nessun overflow a 1280×720, 1366×768, 1920×1080 e 390×844.
- Screenshot reali in docs/screenshots/: quattro viewport del piano iniziale e configurazione policy con bozza non applicata. Controllo visivo di desktop e mobile.
- Backup final-release-labs verificato invariato a f5cf3d4e406246b5da76f61d9e3b1d1b31841c69. Nessun push né modifica Pages.

Restano verifiche su screen reader, touch fisico, zoom manuale e browser alternativi. Gli screenshot documentano il rendering locale, non una certificazione di accessibilità o sicurezza.

## Ripianificazione adattiva

- **34 test superati**, con tutti i 24 precedenti conservati. Dieci nuovi test verificano ricerca pura, nuova valutazione delle alternative, REVIEW pendente, nuovi consensi, esclusione destinazioni rifiutate/pendenti/protette, policy invariata, esaurimento senza cicli, impossibilità circoscritta, invalidazione dopo cambio confini e isolamento del confronto.
- Browser Chrome su server locale: confronto iniziale 150/30 minuti senza modifiche all’audit; rifiuto cliente, nuove alternative e approvazioni fino a 90; cliente ancora oggi; pranzo/famiglia protetti; rifiuti ripetuti fino a esaurimento con 45 minuti mancanti; reset.
- Tabella finale governata: 90 minuti, 3 operazioni automatiche, 2 approvate, 2/2 protette preservate, zero minuti mancanti. Valori letti dall’interfaccia durante il collaudo.
- Nessuna eccezione JavaScript, risorsa mancante o richiesta esterna. Nessun overflow, anche a confronto aperto, a 1280×720, 1366×768, 1920×1080 e 390×844.
- Screenshot reali: docs/screenshots/adaptive-dashboard.png e outcome-comparison.png. Backup final-release-labs invariato. Nessuna attivazione Pages.

Durata di due minuti non misurata con utenti; necessario collaudo sul dispositivo della demo. Il catalogo finito non prova impossibilità generale, né la simulazione valida una misura scientifica di autonomia o sicurezza.

## Release accademica finale

- Suite completa: **35 test superati**; tutti i test precedenti preservati. Nuova regressione: tre cicli di demo/cambio policy/nuova sessione producono lo stato iniziale esatto e nessuna approvazione residua.
- Browser: `node scripts/check-academic-release.mjs`, tre demo complete consecutive, reset da bozza policy non applicata e confronto aperto. Verificati ripristino 0/90, policy 15 min, registro con solo avvio, nessuna proposta, tabella e bozza vuote, pannelli chiusi, focus su Genera piano.
- Confronto esatto: colonne ipotetica/autorizzata 150/90 min, 7/3 automatiche, 0/2 approvate, 0/2 contro 2/2 protette preservate, residuo 0/0. Audit invariato dal confronto.
- Quattro viewport: 1920×1080, 1366×768, 1280×720, 390×844; nessun overflow anche con policy/confronto aperti. Focus Tab verificato. Nessuna eccezione JS, risorsa mancante o richiesta esterna dal sito.
- Cinque screenshot finali reali 1920×1080 in docs/screenshots/final/. Controllo visivo delle schermate di autorizzazione e confronto.
- Una prima esecuzione dello script ripetuto ha rilevato una variabile del test dichiarata nello scope globale del browser; corretta nello script, poi il collaudo completo è passato. Nessuna modifica al motore o ai risultati per superare la prova.

Risultati, architettura e limiti consolidati in FINAL_RELEASE.md; copione e dieci risposte in ORAL_PREPARATION.md. Restano le prove manuali già dichiarate. Nessuna attivazione Pages.

## Revisione UX finale — 17 dicembre 2026

- **39 test superati**: tutti i 35 precedenti più quattro per orari visuali, assenza di mutazioni, durate originali, richieste pendenti senza effetto, cancellazioni/spostamenti, protezioni e reset.
- Script browser aggiornato per il confronto autonomo e il calendario: tre flussi completi fino a 90 minuti; rifiuto cliente, alternative, approvazione A2/R1, entrambe le protezioni preservate e confronto 150/90.
- Verificate larghezze temporali: standup 50% iniziale (30/60), 25% dopo riduzione (15/60); pianificazione 50% dopo esecuzione (30/60). A fine demo, standup di 15 minuti solo domani e webinar fuori dalla griglia attiva. Reset torna a oggi e alle durate iniziali.
- Policy attiva visibile, confronto non espandibile e tabella invariata. Nessuna eccezione JS, risorsa mancante o richiesta esterna. Nessun overflow a 1920×1080, 1366×768, 1280×720 e 390×844, anche con editor aperto. Controllo visivo di desktop, laptop e calendario aggiornato.
- Screenshot finali rigenerati, più 06-updated-calendar.png. Verificato con git diff che i moduli funzionali vincolati e lo scenario sono invariati. Nessun push e nessuna attivazione Pages.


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
