# Revisione scientifica e normativa

Revisione del **15 dicembre 2026**. Ambito: homepage, cinque laboratori, modelli JavaScript, documentazione e lettura integrale dei 18 capitoli / 71 sottocapitoli del PDF locale di 62 pagine. L’estrazione è stata letta nel corpo delle lezioni, compresi esempi e note; il PDF e il testo grezzo non sono risorse del sito e non vengono modificati o pubblicati. Il documento contiene anche lezioni di dicembre benché il frontespizio riporti ottobre 2026.

## Metodo e copertura

[COURSE_COVERAGE.md](COURSE_COVERAGE.md) documenta 98 righe di concetti, distinguendo contenuto interattivo, teoria, trattamento parziale e assenza; conserva lo stato prima e dopo. Ogni riga rimanda a un sottocapitolo esatto, una sezione consultabile e un file sorgente. Nessuna presenza nel README vale come prova di copertura. I casi secondari non verificati restano P/M.

Le 71 sintesi originali in `src/course/catalog.js` sono consultabili in disclosure separate dalle simulazioni. La homepage ne mostra la mappa, con collegamenti diretti alle sezioni e ritorno al capitolo. I contenuti storici e filosofici sono etichettati come tali; nessun clic dimostra una tesi sulla coscienza.

## Formule, modelli e natura dei risultati

| Laboratorio | Controllo effettivo | Esito e limite |
| --- | --- | --- |
| Human Agency | `geometry.js`, `model.js`, `metrics.js`; deviazione minima dalla polilinea, campioni spaziali, uscite come transizioni, quota interna e correzione media | Coerenti con la UI e 8 test. Parametri del percorso costruiti; precisione automatica deriva dall’algoritmo. Nessun indice di autonomia, agency o efficacia riabilitativa. |
| Data | `knn.js`, `dataset.js`, `metrics.js`, `generative.js`; distanza euclidea e voto deterministico; accuratezza (TP+TN)/(TP+TN+FP+FN), sensibilità TP/(TP+FN), rara separata; H = −Σp log₂p; TV = ½Σabs(p−q) | 14 test. Denominatori nulli restituiscono null. Training/test separati e test invariato. Le metriche di classificazione sono riferite ai classificati; i preset non generano astensioni, ma il conteggio unclassified resta distinto. Nessuna validità clinica. |
| Data, ricorsione | Frequenze categoriche campionate a numerosità finita, riferimento fisso e seed esplicito, quota di riferimento | Estinzioni effettive e riproducibili, non penalità imposte. Entropia non necessariamente monotona; quota di riferimento non garantisce proprietà universali. Non vengono misurati significato, verità o “creatività”. |
| Intelligence | `decision.js`, `scoring.js`; confronto di soglie; score = Σwᵢxᵢ/Σwᵢ; normalizzazione/fallback; controfattuali enumerati nel dominio intero 0–100 | 14 test. Black/White Box condividono il modello; confronto alla soglia con interi. Nessun LLM o interpretazione automatica delle cause. Le affermazioni da verificare sono costruite, non allucinazioni osservate. |
| Digital Identity | `profiling.js`, `twin.js`, `transformations.js`; somme dei contributi degli eventi eleggibili, rettifiche, media sui valori finiti della finestra temporale | 16 test. Nessuna inferenza psicologica validata. Finestra sugli ultimi tre giorni rispetto all’ultima osservazione ricevuta, con conteggi separati e null mai trasformato in zero. Il Twin è concettuale. Le trasformazioni non provano anonimato. |
| Ethics & Governance | `classifier.js`, `assessment.js`, `oversight.js`, `state.js` | 21 test e regressioni aggiuntive. Classificazione solo delle fattispecie dichiarate; nessun punteggio etico o certificato. Numeri di eventi e conteggi della checklist derivano dallo stato. |

Tutti i valori di partenza e i dossier sono fittizi. “Calcolato” indica un risultato effettivo del modello su questi dati, non una misura empirica di persone. I test verificano formule e invarianti, non il loro valore scientifico fuori dallo scopo dichiarato. I quattro modelli precedenti sono preservati.

## Distinzioni e correzioni editoriali

| Tema degli appunti | Trattamento adottato nella UI |
| --- | --- |
| Etica/morale; eudaimonia; uomo naturalmente tecnico | Presentati come quadro antropologico del corso, senza fingere definizioni universalmente condivise o misurabili dalla demo. |
| Quattro A | Ampliate: automazione, accessibilità come partecipazione, accelerazione in tensione con tempi umani, autonomia relazionale distinta da indipendenza. Non è assunta una legge universale esponenziale/lineare. |
| Scegliere/selezionare e certezza/incertezza | Distinti criteri computazionali e giudizio sui fini; incertezza anche nei modelli fisici. Non viene ripresa l’etimologia impropria di choose/decidere. |
| Cherubini, Borges, Calvino e Leibniz | Massima didattica e metafore, senza spacciarle per teoremi. Calculemus distinto dal principio degli indiscernibili. Attribuzione indipendente della massima di Cherubini non verificata. |
| Explicability, affordance, affordability | Non equiparati. Affordance è possibilità di azione relativa alle capacità dell’agente; explicability riguarda comprensibilità e responsabilità. |
| Abduzione ed esempi familiari | Ipotesi fallibile, senza stereotipi su genere e capacità né prova di impossibilità universale di formalizzazione. |
| Simbolico/connessionista/neuro-simbolico | Famiglie distinte; nessuna garantisce causalità, trasparenza o comprensione. Il modello ponderato non viene chiamato rete neurale. |
| Backpropagation | Gradiente tramite regola della catena distinto dall’aggiornamento dei pesi. Contributo Rumelhart–Hinton–Williams del 1986, non invenzione del solo Hinton. |
| Neuroni specchio | Pubblicazione nel macaco già nel 1992; nessuna identificazione automatica fra neuroni specchio ed empatia né ripresa dell’aneddoto EEG come fatto accertato. |
| Rubber Hand Illusion | Body ownership distinto da sense of agency, senza garantire l’effetto in ogni persona o riprodurlo col cursore. |
| Husserl, Spinoza e Damasio | Körper/Leib e Lebenswelt come distinzioni fenomenologiche; dati neuroscientifici non presentati come confutazione definitiva di una metafisica. |
| Extended Mind | Ipotesi e criteri di integrazione; Otto/Inga spiegati. Non si generalizza “atrofia cognitiva” a ogni uso di AI. |
| Model collapse e dati sintetici | Meccanismo finito illustrativo; nessuna legge di degrado inevitabile e nessun aumento automatico di informazione indipendente o potenza statistica. |
| Cure, BCI e errori ingegneristici | Discussione di responsabilità e relazione, non terapia o protocollo neuroscientifico replicato. Il caso ferroviario e lo studio BCI specifico restano da verificare; non sono attribuite cause o cifre. |
| Reductive Frameworks e tre limiti | Esplicitati Ontological Misclassification, Ethical Blind Spots e Inadequate Epistemology. Nessun punteggio pretende di esaurire responsabilità e dignità. |

## Fonti filosofiche, storiche e scientifiche

Consultate il 15 dicembre 2026; sintesi e ambito, senza lunghe citazioni:

- [Dartmouth, proposta del 31 agosto 1955](https://www-formal.stanford.edu/jmc/history/dartmouth/dartmouth.html): distinta dal progetto estivo 1956. I sette ambiti storici non sono assunti come dimostrazione di riducibilità della mente.
- [M. Z. Naser, Topoi, 2025](https://link.springer.com/article/10.1007/s11245-025-10304-2): riscontro del titolo e dei tre limiti concettuali, senza attribuire al saggio la convalida dei modelli della demo.
- [Embodied Cognition, Stanford Encyclopedia of Philosophy](https://plato.stanford.edu/entries/embodied-cognition/): varietà del programma e controversie su corpo, cognizione ed enazione; non una singola teoria già dimostrata.
- [Clark e Chalmers, The Extended Mind (1998), archivio Università di Edimburgo](https://era.ed.ac.uk/bitstream/handle/1842/1312/TheExtendedMind.pdf?isAllowed=y&sequence=1): Otto, Inga e ruolo del supporto esterno.
- [di Pellegrino et al., Understanding motor events (1992), PubMed](https://pubmed.ncbi.nlm.nih.gov/1301372/): dati bibliografici riscontrati; accesso diretto temporaneamente bloccato, nessuna nuova analisi dei dati sperimentali.
- [Botvinick e Cohen, Nature 391, 756 (1998)](https://www.nature.com/articles/35784): fonte della Rubber Hand Illusion, non prova dell’efficacia del nostro esercizio.
- [Rumelhart, Hinton e Williams (1986), archivio Università di Toronto](https://www.cs.toronto.edu/~hinton/backprop.html): attribuzione della pubblicazione e apprendimento tramite error propagation.
- [W. Grey Walter e le tartarughe, IEEE Spectrum](https://spectrum.ieee.org/meet-roombas-ancestor-cybernetic-tortoise): riscontro storico di circuiti e comportamento; niente intenzionalità attribuita agli automi.

Le fonti già documentate in `HUMAN_AGENCY.md`, `DATA_LAB.md`, `INTELLIGENCE_LAB.md` e `DIGITAL_IDENTITY_LAB.md` restano applicabili al loro ambito. Non vengono attribuiti a un solo studio risultati universali su coscienza, sviluppo umano o uso degli LLM.

## Revisione normativa — ambito e calendario

Le dispense sono una fonte del programma, non un consolidato normativo. Consultazione ufficiale del 15 dicembre 2026:

| Quadro | Riscontro ufficiale e distinzione adottata | Limite |
| --- | --- | --- |
| GDPR (UE) 2016/679 | [EUR-Lex, metadati ufficiali](https://eur-lex.europa.eu/legal-content/ENG/ALL/?uri=celex%3A32016R0679) ed estratti, con riscontri EDPB. In vigore 24 maggio 2016, applicabile 25 maggio 2018. Dato personale, biometria, basi giuridiche e art. 22 distinti. | Accesso integrale diretto EUR-Lex bloccato; riscontri su estratti ufficiali e autorità, non audit giuridico completo di ogni norma. |
| Consent or Pay | [EDPB Opinion 08/2024 e corrigendum](https://www.edpb.europa.eu/documents/opinion-of-the-board-art-64/opinion-082024-on-valid-consent-in-the-context-of-consent-or_en): ambito grandi piattaforme e pubblicità comportamentale. | Non una sentenza di validità/invalidità su qualsiasi abbonamento o modello commerciale. |
| EHDS (UE) 2025/327 | [Commissione, quadro e timeline](https://health.ec.europa.eu/ehealth-digital-health-and-care/european-health-data-space-regulation-ehds_en); [art. 105 EUR-Lex](https://eur-lex.europa.eu/eli/reg/2025/327/oj). In vigore 26 marzo 2025; applicazione generale 26 marzo 2027, principali fasi 2029 e 2031, ulteriore passaggio 2035. | Testo diretto bloccato; calendario riscontrato su Commissione ed estratti. Uso secondario non sempre anonimo e non sempre basato sul consenso. Nessun accesso EHDS reale. |
| DGA (UE) 2022/868 | [Commissione, DGA explained](https://digital-strategy.ec.europa.eu/en/policies/data-governance-act-explained) e [EUR-Lex](https://eur-lex.europa.eu/eli/reg/2022/868). In vigore 23 giugno 2022, applicabile 24 settembre 2023. Altruismo distinto da vendita e da riuso EHDS; può riguardare dati personali o non personali, senza compenso oltre i costi. | Non si assume anonimizzazione preventiva universale. Nessuna organizzazione riconosciuta o servizio di intermediazione viene implementato. |
| AI Act e AI Omnibus | [Service Desk, art. 113](https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-113), [111](https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-111), [4](https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-4), [6](https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-6), [5](https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-5); [Commissione](https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai). Consolidato dichiarato 27 luglio 2026 e regolamento modificativo (UE) 2026/1744; alto rischio allegato III dal 2 dicembre 2027 e percorso allegato I dal 2 agosto 2028 per le disposizioni indicate in ETHICS_GOVERNANCE_LAB.md. | Verifiche puntuali sul Service Desk, non verifica integrale diretta EUR-Lex o certificazione di assenza di modifiche successive. Classificatore circoscritto alle condizioni descritte. |
| Digital Omnibus su dati/GDPR | [Consiglio, posizione del 21 ottobre 2026](https://www.consilium.europa.eu/en/press/press-releases/2026/10/21/digital-rulebook-council-agrees-position-to-simplify-data-protection-privacy-and-cyber-reporting-rules/): mandato negoziale distinto dall’AI Omnibus adottato. | La fonte attesta una fase negoziale, non l’entrata in vigore delle proposte GDPR. Non si dichiara completato un controllo esaustivo di ogni evento legislativo successivo. |

Principali cautele normative conservate o esplicitate: fotografia ≠ automaticamente categoria particolare biometrica; pseudonimi ≠ anonimato; art. 22 GDPR non riguarda ogni output; “presenza umana” da sola non risolve ogni obbligo; sandbox ≠ esenzione generale; bias ≠ automaticamente pratica vietata; codice volontario ≠ immunità; Literacy ≠ livello individuale garantito; regolamento ≠ applicazione immediata e uniforme di ogni disposizione; modello GPAI ≠ sistema AI.

Il classificatore ora verifica le condizioni cumulative del percorso prodotto anche quando la finalità non è etichettata “medica”: il titolo del settore non prevale sull’art. 6(1). Condizioni di prodotto parziali richiedono approfondimento, salvo sia già accertato un altro percorso ad alto rischio, per esempio selezione con profilazione dell’allegato III. Il report Ethics ora distingue criticità potenziali e individuate e non riusa evidenze per una nuova finalità. La predisposizione di un piano non chiude una criticità. Queste sono correzioni del comportamento del prototipo, non nuove pretese di conformità.

## Residui e decisioni da sottoporre alla docente

Dieci righe della matrice restano parziali e nove mancanti, soprattutto esempi secondari. Non sono riprodotte generalizzazioni non documentate su neurodivergenza e fallimenti commerciali, confronti linguistici culturali, incidenti, numeri di vittime, protocolli BCI o infrastrutture 6G. Gaia, dettagli della Mossa 37, quadro laterale DSA/DMA/NIS2, legge italiana AI, G7 e responsabilità da prodotto richiedono un’eventuale revisione dedicata.

Mancano convalida della docente, verifica legale esaustiva dei consolidati, test con screen reader e prova sul dispositivo/proiettore finale. Nessuna pubblicazione eseguita. Risultati tecnici effettivi in [VERIFICA.md](VERIFICA.md).
