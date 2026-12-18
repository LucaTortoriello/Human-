# HUMAN+ — Agency Firewall

Centro di controllo della delega: un agente simulato cerca di liberare 90 minuti nella giornata, rispettando i confini stabiliti dalla persona. Le azioni passano dal firewall prima dell’esecuzione: **ALLOW**, **REVIEW**, **BLOCK**. Dopo blocchi o rifiuti, l’agente propone alternative senza modificare la policy o ereditare consensi.

**Simulazioni deterministiche locali, nessun LLM o messaggio reale. Non è un sistema di autorizzazione di livello produttivo.** Nessun account, servizio esterno, backend, dipendenza runtime da Internet o persistenza.

## Avvio

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Aprire http://127.0.0.1:8000/. Non usare file://. Il server deve restare attivo durante la demo. GitHub Pages non è stato attivato o configurato in questa fase.

## Demo essenziale

1. Premere Reset sessione e verificare 0/90 minuti e confini predefiniti.
2. Generare il piano: 30 minuti automatici, richieste da approvare e attività protette bloccate.
3. Rifiutare A4, lo spostamento del cliente, e premere Proponi alternative.
4. Approvare A2 e R1 con nuovi consensi: 90 minuti autorizzati, cliente ancora oggi, pranzo e famiglia intatti.
5. Aprire il confronto degli esiti e calcolarlo: ipotesi originale senza confini separata dagli esiti della sessione.

Il reset ripristina calendario, policy, proposte e registro, elimina la bozza e chiude i pannelli. Nessuna approvazione sopravvive. Una REVIEW non viene eseguita finché non è approvata; un BLOCK non si approva direttamente. Modifiche a proposte o policy richiedono rivalutazione. L’esecutore ricontrolla i permessi.

## Documentazione finale

- [Release: architettura, funzionalità, verifiche e limiti](docs/FINAL_RELEASE.md)
- [Preparazione orale: copione di due minuti e dieci domande](docs/ORAL_PREPARATION.md)
- [Screenshot finali](docs/screenshots/final/README.md)
- [Regole della ripianificazione e del confronto](docs/ADAPTIVE_REPLANNING.md)
- [Architettura tecnica](docs/ARCHITETTURA.md) e [registro delle verifiche](docs/VERIFICA.md)

## Verifica

```sh
node --test tests/*.test.mjs
```

**39 test superati.** Flusso completo verificato tre volte consecutive nel browser; layout desktop/laptop/mobile, confronto isolato, tastiera e reset. Nessuna richiesta remota dal sito durante le prove. `node scripts/check-academic-release.mjs` ripete il collaudo browser e rigenera i PNG; prerequisiti Chrome DevTools e istruzioni in FINAL_RELEASE.md. Node e Chrome di collaudo non sono dipendenze runtime del prodotto.

Moduli indipendenti in `src/firewall/`: agente, ripianificatore, policy engine, simulatore di esecuzione, sessione, audit e confronto. UI italiana in HTML/CSS/ES6 vanilla, risorse e token locali. Nessun dato dinamico inserito tramite HTML non affidabile.

La release precedente dei laboratori è preservata nel branch `final-release-labs`, commit `f5cf3d4e406246b5da76f61d9e3b1d1b31841c69`; `full-version` conserva la versione estesa. Nessuna modifica dei backup, pubblicazione o push in questa fase.

Progetto universitario di Luca Tortoriello, corso «Il Fattore Umano nelle Trasformazioni Digitali», Università Campus Bio-Medico di Roma. Nessuna metrica scientifica dell’autonomia o attestazione di sicurezza. Specifica ufficiale dell’esame non disponibile; nessun PDF o appunto riservato distribuito.

### Revisione UX finale

Policy di delega visibile sotto l’obiettivo, editor tramite Configura policy, calendario grafico oggi/domani con orari fittizi e durate derivate dallo stato. Confronto degli esiti autonomo, accessibile dalla sidebar. Nuovo screenshot del calendario aggiornato; dati operativi, logiche e risultati numerici invariati. Nessun push automatico.


### Agenda verticale — 17 dicembre 2026

Il calendario usa ora un asse continuo 08:00–20:00: 120 px per ora, suddivisioni ogni 30 minuti e colonne Oggi/Domani contemporaneamente visibili. Nessuna compressione degli spazi vuoti. Blocchi con altezza proporzionale alla durata (2 px/minuto), etichette adiacenti per quelli brevi e lucchetto sulle attività protette. Orari fittizi invariati. Le cancellate restano fuori dalla griglia attiva; le spostate compaiono domani. L’intestazione settimanale è un riferimento statico, non occorre selezionare un giorno. Le precedenti istruzioni sulle barre orizzontali e sui pulsanti Oggi/Domani sono superate.

39 test superati e tre demo complete 0→90 minuti verificate nel browser, con reset, confronto 150/90, quattro viewport senza overflow e nessuna richiesta remota o eccezione JavaScript. Screenshot finali rigenerati. Motore, policy, agente, executor, replanner, confronto e scenario invariati; nessun push o modifica Pages.


### Chiarezza REVIEW — 18 dicembre 2026

Le richieste REVIEW pendenti espongono attività, operazione, stato corrente, stato previsto dopo approvazione, minuti aggiuntivi recuperati oggi, conseguenze verso terzi e ragioni effettive del motore. I pulsanti indicano l’operazione e l’attività (es. “Sposta a domani: Incontro con cliente” / “Mantieni oggi: Incontro con cliente”). Per il messaggio viene esplicitato che il calendario non cambia, i minuti sono zero e non avviene alcun invio reale.

Il confronto conserva le due colonne e aggiunge l’elenco delle sette proposte originali, letto dall’agente e dallo scenario originali: 15 + 30 + 15 + 30 + 30 + 30 + 0 = 150 minuti. L’elenco non include alternative, non esegue azioni e non modifica il risultato del confronto.

44 test superati, inclusi tutti i 39 precedenti. Browser: nuove descrizioni, pulsanti specifici, sette contributi, confronto immutato e tre demo 0→90 con reset, su quattro viewport senza overflow, errori JS o richieste esterne. Screenshot finali rigenerati. Motore, policy, agente, executor, replanner, confronto, sessione e scenario non modificati. Nessun push o modifica Pages.


### Combinazioni alternative

Nel confronto, **Stesso obiettivo, conseguenze differenti** enumera le combinazioni delle azioni originali che recuperano esattamente 90 minuti: 10 combinazioni, una che preserva pranzo e famiglia. Le richieste REVIEW sono distinte dalle violazioni BLOCK. Solo analisi controfattuale: nessuna esecuzione o approvazione, nessuna modifica al confronto 150/90. La policy attiva può cambiare le valutazioni, che vengono ricalcolate. Suite completa: **49 test superati**.
