# HUMAN+ — Beyond Automation

**Human & AI Interactive Lab** è un prototipo didattico per la presentazione finale del corso *Il Fattore Umano nelle Trasformazioni Digitali*, tenuto dalla Prof.ssa Marta Bertolaso presso l’Università Campus Bio-Medico di Roma.

La tecnologia deve potenziare l’essere umano. Il progetto traduce temi filosofici, antropologici, epistemologici, ingegneristici ed etici in un percorso di cinque laboratori, pensato per una demo di massimo **10 minuti**.

## Stato attuale

Sono disponibili tutti e cinque i laboratori interattivi:

- **Human Agency Lab — Il paradosso dell’automazione**: percorso SVG controllabile con mouse, touch, tastiera e pulsanti direzionali, modalità manuale, automazione totale e assistenza deterministica parziale. Include misure geometriche della traccia, confronto delle prove completate, stop/reset e prova finale manuale facoltativa.
- **Data Lab — Il dato non è la realtà**: sette rappresentazioni di una persona fittizia e relazione triadica; k-NN implementato in JavaScript su dataset riproducibili, con test fisso e sensibilità sui rari; modello generativo categorico con riaddestramento ricorsivo, due scenari paralleli e metriche calcolate. Include preset, grafici SVG, tabelle equivalenti e reset.
- **Intelligence Lab — Elaborare, comprendere, decidere**: scenari deterministici con contesto rivelabile e ipotesi da verificare; stesso modello ponderato in Black/White Box, pesi normalizzati e controfattuali calcolati; messaggi predefiniti e template con origine rivelata, fonti locali fittizie, teoria e timeline comprimibili.
- **Digital Identity Lab — La persona oltre il profilo**: eventi sintetici e profilazione deterministica con rettifiche/eliminazione, tre modalità di accesso collegate al motore pubblicitario, Digital Twin concettuale con media mobile e flusso interrompibile, quattro trasformazioni di dati sanitari fittizi e scenari di governance.
- **Ethics & Governance Lab — Engineering Responsibility**: sei scenari con classificazione deterministica, checklist ispirata ad ALTAI senza punteggio etico, HITL/HOTL/HIC con stop e ripristino, ciclo di vita, decisione motivata, audit e report JSON locale. I divieti non sono compensabili dalle altre misure.

La **Mappa del corso** sulla homepage collega 18 capitoli e 71 sottocapitoli ad approfondimenti comprimibili nei laboratori. La demo principale resta separata dalla consultazione teorica. Non vengono eseguiti LLM o servizi remoti: modelli e regole operano interamente nel browser, senza librerie esterne.

I risultati Human Agency restano nella memoria della scheda anche cambiando laboratorio, fino al reset o al ricaricamento; le metriche del cursore non misurano autonomia, apprendimento, benessere o sense of agency. Data, Intelligence e Digital Identity Lab usano dati fittizi e si ripristinano ai preset quando si cambia route e si rientra. Non vengono raccolti dati identificativi né usato LocalStorage. Digital Identity non accede a posizione, contatti o sensori reali e parte senza una modalità di accesso selezionata, con profilazione spenta.

I documenti [HUMAN_AGENCY.md](docs/HUMAN_AGENCY.md), [DATA_LAB.md](docs/DATA_LAB.md), [INTELLIGENCE_LAB.md](docs/INTELLIGENCE_LAB.md) e [DIGITAL_IDENTITY_LAB.md](docs/DIGITAL_IDENTITY_LAB.md) descrivono modelli, formule, parametri, fonti e copioni di circa 90 secondi. Le route dirette includono `#/labs/data`, `#/labs/intelligence` e `#/labs/digital-identity`. I riferimenti normativi di Digital Identity hanno una verifica delimitata, dichiarata nel documento: nessuna trasformazione o schermata certifica anonimizzazione o conformità.

[ETHICS_GOVERNANCE_LAB.md](docs/ETHICS_GOVERNANCE_LAB.md) completa la documentazione del quinto laboratorio. Ethics mantiene tutto in memoria e si ripristina al cambio route: nessun audit viene inviato o conservato automaticamente. La revisione del 15 dicembre 2026 è documentata in [COURSE_COVERAGE.md](docs/COURSE_COVERAGE.md), con 98 righe prima/dopo, e [SCIENTIFIC_REVIEW.md](docs/SCIENTIFIC_REVIEW.md), con correzioni, fonti ufficiali e limiti. Restano 10 righe parziali e 9 mancanti, soprattutto casi secondari; nessuna percentuale inventata di copertura.

| Laboratorio | Temi |
| --- | --- |
| Human Agency Lab | Automazione, autonomia, embodiment, sense of agency, frizione cognitiva |
| Data Lab | Ontologia del dato, bias, dati sintetici, model collapse |
| Intelligence Lab | Limiti dell’AI, black box, ragionamento umano, controllo delegato |
| Digital Identity Lab | Privacy, profilazione, monetizzazione, Digital Twin |
| Ethics & Governance Lab | AI Act, ALTAI, Ethics by Design, responsabilità umana |

## Avvio locale, anche senza Internet

Sono disponibili due modalità: **Explore Mode** per la consultazione completa e **Presentation Mode** per una demo guidata in sette tappe, con interazioni reali, timer manuale, stop, reset e fullscreen. Dalla homepage usare il pulsante dedicato oppure aprire `#/presentation`. Copione di **9:30**, controlli, preset e politica dello stato in [PRESENTATION_MODE.md](docs/PRESENTATION_MODE.md).

Prerequisiti: Python 3 e un browser moderno con supporto ai moduli ES6 e a `<dialog>`.

Dalla cartella del repository:

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Aprire **http://127.0.0.1:8000**. Arrestare il server con `Ctrl+C`.

Non aprire `index.html` con `file://`: i moduli ES6 richiedono un server HTTP. Il funzionamento offline significa che, mentre il server locale è attivo, l’app non richiede Internet. Non è prevista l’installazione come PWA né una cache per l’hosting remoto.

Non occorrono `npm install`, build, chiavi API o configurazioni esterne. Font, icone e risorse sono locali; LocalStorage non viene usato in questa fase.

## Architettura

```text
index.html                 Shell HTML e dialogo del progetto
src/
  app.js                   Bootstrap e interazioni dell’interfaccia
  core/router.js           Router hash, titolo, focus, stato navigazione
  components/              Navigazione, icone SVG, card, schema concettuale
  pages/                   Panoramica, template laboratorio, pagina non trovata
  styles/
    tokens.css             Variabili del design system
    base.css               Reset, tipografia, accessibilità
    layout.css             Struttura responsive
    components.css         Componenti visivi
  labs/
    registry.js            Elenco e ordine dei cinque laboratori
    human-agency/          Modello, geometria, metriche, vista, controller, sessione
    data/                  Ontologia, dataset, k-NN, modello categorico, metriche, UI
    intelligence/          Scenari, regole, punteggi, controfattuali, testi e UI
    digital-identity/       Eventi, profilazione, preferenze, Twin e trasformazioni
    ethics-governance/     Scenari, diritto, classificatore, checklist, oversight e audit
  course/catalog.js        18 capitoli e 71 sintesi originali collegate alle viste
  presentation/            Tappe, clock, selezione compatta, vista, controller e stili
datasets/                  Schede di provenienza dei dataset sintetici generati
assets/graphics/           Risorse SVG locali
docs/                      Architettura, design e verifica della demo
tests/                     Test del modello con Node, senza librerie esterne
scripts/                   Rigenerazione della matrice di copertura (solo sviluppo)
AGENTS.md                  Contesto permanente e regole di implementazione
ROADMAP.md                 Stato di sviluppo e criteri di completamento
```

Le route sono `#/` e `#/labs/<id>`. Il frammento resta nel browser: aggiornamento, link diretto e cronologia non richiedono riscritture del server. Il registry fornisce hook opzionali di render/mount; il router esegue il cleanup prima del cambio pagina. I percorsi delle risorse sono relativi per funzionare anche sotto una sottocartella GitHub Pages. I template contengono stringhe statiche interne; input e risultati sono aggiornati tramite API DOM sicure.

Link alle sezioni: `#/labs/human-agency?topic=15.3` apre l’approfondimento su Husserl; `#/?chapter=15` apre il capitolo nella mappa. Il router valida gli identificativi e apre le disclosure con focus sulla sezione. Cambiare route per consultare un’altra sezione esegue il normale cleanup e ricrea lo stato dei laboratori locali.

## Verifica del modello

Solo per gli sviluppatori, con Node.js recente (verificato con 26.8.2):

```sh
node --test tests/*.test.mjs
```

Non occorrono librerie di test o installazioni npm. Per usare il sito basta il server locale indicato sopra; Node non è una dipendenza runtime.

Stato corrente: **96 test superati**, inclusi tutti gli 84 precedenti e 12 della presentazione. Per aggiornare la matrice dopo una revisione editoriale di `src/course/catalog.js` e `docs/course-audit.json`: `node scripts/build-course-coverage.mjs`. Le classificazioni di copertura richiedono verifica umana della UI, non solo il superamento dei test.

In presentazione ogni accesso a una tappa ricrea il preset; i momenti della stessa tappa conservano lo stato e arrestano i processi attivi. Agency usa risultati locali separati da Explore. Il timer parte esplicitamente, resta distinto dalle simulazioni, si mette in pausa uscendo e non impone avanzamenti. Nessun dato viene salvato automaticamente. La mappa dei 18 capitoli e tutti i 71 link restano disponibili in Explore, anche dalla conclusione.

## Pubblicazione su GitHub Pages

1. Verificare con `git status --short` e `git diff --cached` che i file destinati alla pubblicazione non contengano appunti o informazioni personali.
2. Pubblicare il codice nel repository GitHub desiderato.
3. In **Settings → Pages**, selezionare la pubblicazione dal branch contenente il progetto e la cartella **/ (root)**.
4. Visitare l’URL del sito e verificare anche una route diretta come `#/labs/data`.

`.nojekyll` permette di servire il sito statico senza elaborazione Jekyll. Il PDF universitario trovato nella cartella iniziale è conservato localmente ed escluso da `.gitignore`, insieme alle cartelle di appunti e file privati. `.gitignore` non rimuove file già tracciati: controllare sempre lo staging prima di pubblicare. Nessuna pubblicazione è stata eseguita in questa fase.

## Qualità e principi

- Interfaccia italiana, terminologia scientifica consolidata in inglese.
- Navigazione semantica, focus visibile, skip link, menu mobile e rispetto di `prefers-reduced-motion`.
- Elaborazione algoritmica distinta dall’interpretazione e dalla responsabilità umane.
- Dati futuri sempre sintetici o con provenienza esplicita; risultati simulati identificati e privi di pretese empiriche.
- Nessuna antropomorfizzazione, capacità clinica validata o conformità normativa certificata attribuita al prototipo.

Le verifiche manuali sono descritte in [docs/VERIFICA.md](docs/VERIFICA.md). Per le scelte tecniche e visive consultare [docs/ARCHITETTURA.md](docs/ARCHITETTURA.md) e [docs/DESIGN_SYSTEM.md](docs/DESIGN_SYSTEM.md).
