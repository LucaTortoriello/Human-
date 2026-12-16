# HUMAN+ — Agency Firewall

Centro di controllo per uno strato di autorizzazione tra un agente simulato e l’utente: **ALLOW**, **REVIEW**, **BLOCK**. L’agente propone come liberare 90 minuti nella giornata. Il motore applica la policy; il calendario cambia solo quando l’esecuzione è autorizzata.

Tutto è sintetico e locale: nessun LLM, account esterno, messaggio reale, API, backend, dipendenza runtime da Internet o persistenza. Non è un sistema di sicurezza pronto per agenti reali.

## Avvio

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Aprire http://127.0.0.1:8000/. Non usare file://. GitHub Pages non è stato attivato o configurato in questa fase.

1. Configurare autorizzazioni per tipo, categorie protette e limite automatico per singola azione; applicare la policy.
2. Generare le proposte: con la policy iniziale due riduzioni liberano automaticamente 30 minuti. Webinar e incontro richiedono revisione; pranzo e famiglia sono bloccati.
3. Approvare webinar e spostamento dell’incontro per raggiungere 90 minuti. Il messaggio è una proposta separata e non libera tempo.
4. Rifiutare, modificare e rivalutare le altre richieste. Consultare le ragioni e l’audit. Il reset ripristina calendario e policy e cancella il registro.

Una policy in modifica blocca le interazioni con le proposte fino all’applicazione. Le azioni già eseguite non vengono annullate da cambi successivi. La nuova valutazione ALLOW esegue automaticamente, anche dopo un cambio di policy o proposta; REVIEW attende sempre una nuova approvazione.

## Architettura e verifiche

- `src/firewall/agent.js`: proposte deterministiche strutturate.
- `policy.js`: valutazione pura, precedenza dei divieti, chiave del contesto.
- `executor.js`: ricontrollo della policy ed effetti sul solo calendario sintetico.
- `audit.js`: registro ordinato in memoria.
- `session.js`: stato e transizioni, approvazioni puntuali, protezione dalla doppia esecuzione.
- `scenario.js`: dati autorevoli sintetici e policy iniziale.
- `dashboard.js`: contatori derivati, confronto policy ed etichette del registro.
- `view.js`: dashboard DOM in italiano; stili e token locali.

```sh
node --test tests/*.test.mjs
```

Risultati e limiti in [docs/VERIFICA.md](docs/VERIFICA.md); decisioni architetturali in [docs/ARCHITETTURA.md](docs/ARCHITETTURA.md).

La piattaforma precedente è preservata nel branch locale **final-release-labs**, commit `f5cf3d4e406246b5da76f61d9e3b1d1b31841c69`. `full-version` conserva la versione estesa. I cinque laboratori non fanno parte del nuovo prodotto.

Progetto universitario di Luca Tortoriello, corso «Il Fattore Umano nelle Trasformazioni Digitali», Università Campus Bio-Medico di Roma. Nessuna pretesa di validazione scientifica, clinica o normativa. Nessun PDF o appunto riservato distribuito.

## Dashboard di controllo

Interfaccia unica con stato agente, obiettivo e progresso, contatori, coda azioni, calendario effettivo, policy attiva e audit cronologico leggibile. Ogni richiesta mostra conseguenza prevista, regola applicata, revisione e stato di esecuzione. ALLOW conta le decisioni automatiche; le REVIEW approvate aumentano le esecuzioni ma non diventano ALLOW.

La configurazione distingue policy attiva e bozza con confronto esplicito, applicazione e annullamento. È possibile proteggere categorie o singole attività. Modifiche non applicate sospendono generazione e decisioni sulle richieste; annullare la bozza non cambia lo stato o l’audit. Il reset ripristina tutto.

Screenshot reali della dashboard in [docs/screenshots](docs/screenshots/README.md). Verificati 24 test automatici e flusso browser completo; nessuna attivazione Pages o integrazione esterna.

## Ripianificazione adattiva

Blocchi e rifiuti attivano una ricerca deterministica di alternative, visibile nella dashboard. “Proponi alternative” le inoltra allo stesso firewall: nessuna modifica della policy, nessun accesso alle attività protette, nessun consenso ereditato. Le opzioni esaurite producono un report con i minuti mancanti, non un allentamento dei vincoli.

È possibile rifiutare lo spostamento del cliente e raggiungere comunque 90 minuti mediante nuove alternative e approvazioni. Un confronto isolato mette il piano originale senza confini accanto agli esiti autorizzati attuali, con valori calcolati e nessun impatto sul calendario operativo.

[Architettura adattiva, limiti e copione di due minuti](docs/ADAPTIVE_REPLANNING.md). Test automatici: **34 superati**, inclusi tutti i 24 precedenti. Nessuna attivazione GitHub Pages.
