# Data Lab — Il dato non è la realtà

## Obiettivi e ambito

Esplorare tre scelte: che cosa rappresentare, quali casi includere nel training e quali dati conservare quando un modello viene riaddestrato. **Tutti i soggetti, valori e dataset sono fittizi.** Le metriche sono calcolate realmente dal codice sui dati sintetici, non sono evidenze empiriche su persone, popolazioni, capacità cliniche o LLM.

Il laboratorio utilizza il registry e gli hook render/mount esistenti. Non modifica il modello o il controller di Human Agency. Intelligence, Digital Identity ed Ethics & Governance restano placeholder.

## Esperimento A — Ontologia del dato

Una persona fittizia P-01 è rappresentata in sette modi: matricola, nome, peso, altezza, frequenza cardiaca, profilo metabolico e informazione genetica. Ogni scelta mostra valore dimostrativo, fenomeno, esclusioni, contesto, limite e relazione con il tempo. Matricola e nome sono segni convenzionali: non vengono spacciati per misurazioni fisiche.

Peso, altezza e frequenza sono valori inventati senza interpretazione sanitaria. M1/M2 non sono biomarcatori; G-DEMO non è una sequenza o variante genetica reale. Il “peso” è descritto come massa nell’uso comune, in kg. Non si raccolgono dati dell’utente.

I tre elementi della relazione triadica sono pulsanti selezionabili: **oggetto misurato ↔ segno/interfaccia ↔ soggetto interpretante**. Il dettaglio cambia con la rappresentazione selezionata. Un’identità o un processo dinamico non si riducono a un singolo segno statico.

Le metafore della mappa di Borges e delle pietre e dell’arco di Calvino sono rielaborazioni dei §§10.1–10.2 degli appunti, senza riprodurre i testi letterari. La prima richiama la selezione della scala, la seconda il rapporto tra dati e struttura del modello. Non si pretende che una metafora dimostri una tesi scientifica.

## Esperimento B — Dataset Bias

### Dati e separazione training/test

Il PRNG **Mulberry32** genera numeri in [0,1); Box–Muller produce scostamenti gaussiani. I punti sono limitati all’intervallo [0,02; 0,98] per restare nel grafico. X e Y sono caratteristiche astratte senza unità cliniche o rapporto con la persona dell’esperimento A. Le due scale sono entrambe [0,1]; non si apprende una normalizzazione dal test.

| Insieme | Gruppo | Numero | Centro (X,Y) | Deviazione standard per asse |
| --- | --- | --- | --- | --- |
| Training, seed 314159 | Negativi principali | 128 | (0,26; 0,30) | 0,085 |
| Training | Negativi vicini al raro | 32 | (0,73; 0,38) | 0,065 |
| Training | Positivi comuni | 80 | (0,30; 0,78) | 0,075 |
| Pool training | Positivi rari | 80 disponibili | (0,82; 0,22) | 0,04 |
| Test, seed 271828 | Negativi principali | 112 | (0,26; 0,30) | 0,085 |
| Test | Negativi vicini al raro | 32 | (0,73; 0,38) | 0,065 |
| Test | Positivi comuni | 84 | (0,30; 0,78) | 0,075 |
| Test | Positivi rari | 12 | (0,82; 0,22) | 0,04 |

Le etichette sono 0 per negativo e 1 per entrambi i sottotipi positivi. Il test di 240 punti è generato con uno stream distinto, conservato immutabile e mai usato come insieme di vicini. I test verificano anche assenza di ID e coppie di coordinate condivisi fra training e test per questi seed.

Lo slider sceglie i primi `n` record del pool raro, da 0 a 80. Sono sottoinsiemi annidati: i 160 negativi e gli 80 positivi comuni restano identici. La numerosità totale cambia da 240 a 320, dichiarata nell’interfaccia. **Riequilibra** usa 80 rari: positivi e negativi diventano 160/160 e i due sottotipi positivi 80/80. Non si tratta di un criterio generale di bilanciamento ottimale.

### Classificatore e pareggi

Il k-NN applica distanza euclidea `sqrt((x−xi)² + (y−yi)²)` e voto di maggioranza ai **k=5** vicini più prossimi, con pesi uniformi. Non usa librerie ML. La rappresentazione del training costituisce il modello basato sulle istanze: non c’è un addestramento tramite gradienti.

Regole esplicite: distanze identiche ordinate per ID lessicografico (indice come fallback se manca un ID); parità di voti risolta dalla somma minore delle distanze della classe; ulteriore parità risolta a favore della classe 0. Con k dispari e due classi i pareggi di voto normalmente non si verificano; la funzione gestisce anche k pari, training vuoto (`label=null`) e k maggiore dei campioni disponibili (si usano tutti). La scelta della classe 0 in parità è una convenzione di codice, non una scelta normativa o sanitaria.

Il selettore del caso di test permette di leggere etichetta, predizione, cinque vicini e voti, con evidenziazione nei grafici. La spiegazione descrive il calcolo locale, non una causa nel mondo reale o una garanzia di correttezza.

### Formule e preset verificato

TP: positivi previsti positivi; TN: negativi previsti negativi; FP: negativi previsti positivi; FN: positivi previsti negativi.

```text
accuratezza          = (TP + TN) / (TP + TN + FP + FN)
sensibilità          = TP / (TP + FN)
sensibilità sui rari = TP_rari / (TP_rari + FN_rari)
falsi negativi       = FN
```

Denominatore zero → `null`, mostrabile come “Non definita”, mai una percentuale sostitutiva. Il classificatore vuoto produce campioni non classificati, conteggiati separatamente nella funzione della matrice ed esclusi dai denominatori delle metriche definite sui classificati. L’interfaccia ordinaria conserva sempre almeno 240 campioni di training e classifica tutto il test.

Risultati **ricalcolati**, non costanti usate dalla UI:

| Training raro | Totale training | TP / TN / FP / FN | Accuratezza | Sensibilità | Sensibilità rara |
| --- | --- | --- | --- | --- | --- |
| 2, preset | 242 | 84 / 144 / 0 / 12 | 95,0% | 87,5% | 0/12 = 0,0% |
| 80, riequilibrio | 320 | 96 / 139 / 5 / 0 | 97,9% | 100,0% | 12/12 = 100,0% |

Questo preset mostra come un buon aggregato possa nascondere gli errori sul gruppo raro. Aumentare il gruppo comporta anche falsi positivi; non garantisce miglioramento monotono o universale. È una dimostrazione di **representation bias**, non una copertura di bias storici, sociali, di misura, valutazione o impiego. Prevalenze, separazione dei cluster e seed sono progettati per la demo; niente inferenze statistiche sulla popolazione né validazione clinica.

## Esperimento C — Model Collapse

### Riferimento iniziale simulato

Otto categorie astratte: C1–C6 e R1–R2. I conteggi `[70,44,28,20,16,12,6,4]` sommano a **200**. R1/R2 sono rare soltanto in relazione a questo riferimento (3% e 2%). La frequenza rara aggregata iniziale è 5%, l’entropia iniziale circa 2,540 bit. Non sono dati umani autentici o osservazioni di una popolazione reale.

Il riferimento è un array di indici di categoria con queste occorrenze, mescolato con Fisher–Yates e Mulberry32, seed **137**. Il riferimento viene conservato immutato; i conteggi iniziali dei due scenari sono identici.

### Ciclo generativo

Per generazione `t`, si stima `p_t(i)=conteggio_t(i)/200`. Il campionamento categorico usa la somma cumulativa delle probabilità, senza smoothing, floor sulle categorie rare o decremento prescritto.

- **A, solo generati:** estrarre 200 categorie da `p_t`; contare il dataset ottenuto e ristimare `p_(t+1)`.
- **B, riferimento preservato:** con quota `q`, mantenere `m=round(200q/100)` record del riferimento iniziale, scegliendo sempre il suo prefisso mescolato; estrarre gli altri `200−m` dalla distribuzione corrente di B. Contare e ristimare come in A.

I due scenari hanno sempre 200 record per generazione. È preservazione di un sottoinsieme reale **all’interno della simulazione**, non nuova informazione umana autentica. Non si accumulano generazioni: ogni nuovo dataset sostituisce il corrente salvo il riferimento mantenuto in B. La composizione preservata dipende dal prefisso: non si forza la presenza di ogni categoria. La tabella mostra per categoria anche il numero di record preservati.

Con quota predefinita **25%**, i 50 record preservati contengono `[16,12,10,6,2,1,2,1]` occorrenze delle categorie. Non coincidono esattamente con il 25% di ogni conteggio originale: il sottoinsieme è finito. A quota zero gli scenari coincidono; a quota 100 B conserva esattamente il riferimento.

Per accoppiare la casualità, alla generazione `t+1` si inizializza uno stream Mulberry32 con `(seed + imul(t+1, 0x9E3779B9)) mod 2³²`. Si generano gli stessi 200 uniformi per A e B; B usa quelli corrispondenti alle posizioni non preservate. A parità di seed, quota e passi, la sequenza è identica anche eseguendo dieci passi singoli o un blocco di dieci.

Cambiare quota **riavvia entrambi gli scenari a generazione 0** per evitare confronti con storie di intervento diverse. Reset C mantiene la quota selezionata e ripristina la sequenza; Ripristina percorso demo riporta anche quota 25%, A alla matricola e B ai 2 rari iniziali. Il limite operativo è 100 generazioni; non esiste animazione o generazione autonoma in background.

### Metriche

```text
categorie presenti = numero di categorie con conteggio > 0
frequenza rara     = (conteggio_R1 + conteggio_R2) / 200
H(p)               = −Σ p(i) log2 p(i), con 0 log2(0) = 0
TV(p, p0)          = ½ Σ |p(i) − p0(i)|
```

Le categorie restano allineate anche quando scompaiono. H è in bit (da 0 a log2(8)=3 per distribuzioni non vuote), TV è fra 0 e 1. Distribuzioni senza massa restituiscono metriche non definite (`null`), non NaN mostrati come risultati. Le categorie presenti e i rari sono calcolati sui conteggi correnti, non su soglie arbitrarie.

### Seed dimostrativo e interpretazione

Il seed 137 è stato scelto per rendere osservabile la perdita di una categoria rara entro dieci generazioni; questa scelta è dichiarata nella UI. Non rappresenta una media su molti seed e non permette di stimare una probabilità di collasso. A generazione 10 e quota 25% si ottengono realmente:

| Scenario | Conteggi | Categorie | Rari | H (bit) | TV |
| --- | --- | --- | --- | --- | --- |
| A | 61,44,56,20,3,12,4,0 | 7 | 4/200 = 2% | 2,297 | 0,140 |
| B | 69,58,36,18,5,8,5,1 | 8 | 6/200 = 3% | 2,296 | 0,110 |

R2 scompare in A per effetto del campionamento e rimane a probabilità zero senza apporto esterno. **L’entropia di B in questo punto è leggermente più bassa di A, anche se B ha più categorie:** le metriche descrivono aspetti diversi; non si costruisce una classifica unica. La sequenza include aumenti di entropia tra alcune generazioni. Nessuna diminuzione monotona è imposta e non si sostiene che tutti i dati sintetici causino collasso.

Il modello illustra perdita da campionamento finito e sostituzione ricorsiva, non semantica, architetture neurali, training degli LLM, filtering, acquisizione di dati nuovi o effetti di una strategia di accumulazione. “Decadimento semantico” è qui un collegamento agli appunti, **non una proprietà misurata dall’entropia delle categorie**.

## Collegamenti al corso

Appunti locali, versione ottobre 2026, consultati il **14 dicembre 2026** senza modificarli né pubblicarli. Testi dell’interfaccia rielaborati, senza attribuire alla docente validazione dei risultati del prototipo.

| Appunti | Concetti | Interazione |
| --- | --- | --- |
| Cap. 5 | Ontologia, non neutralità, dati e rappresentazioni | Sette rappresentazioni di P-01 |
| Cap. 6 | Controllo delegato, responsabilità umana, ricorsione | Parametri espliciti e possibilità di reset |
| §7.3 | Relazione triadica | Oggetto, interfaccia e interpretante selezionabili |
| §§9.3–9.4 | Dati sintetici, in silico, fenomeni rari | Distinguere opportunità da perdita di copertura |
| §§10.1–10.2 | Mappa/territorio, pietre/arco | Scala e struttura del modello |
| §§16.3–16.4 | Snapshot, fenomeno dinamico, esplicabilità e bias | Ispezione dei vicini, test fisso e metriche per gruppo |
| §4.2 (richiamo) | Certezza e incertezza | Regola definita ≠ conoscenza completa del fenomeno |

## Fonti scientifiche e documentali

Consultate il **14 dicembre 2026**. I link servono alla documentazione; il sito non li carica a runtime.

- Il k-NN classifica attraverso i vicini e richiede una gestione consapevole delle distanze uguali alla frontiera di selezione. [scikit-learn, *Nearest Neighbors*, §1.6](https://scikit-learn.org/stable/modules/neighbors.html). È una fonte metodologica: scikit-learn non è una dipendenza né il codice usato dal prototipo; le convenzioni di pareggio della nostra funzione sono documentate sopra.
- Bias e impatti non si esauriscono in un solo errore tecnico o nella composizione del dataset. Schwartz et al. (2022), [*Towards a Standard for Identifying and Managing Bias in Artificial Intelligence*, NIST SP 1270](https://www.nist.gov/publications/towards-standard-identifying-and-managing-bias-artificial-intelligence), DOI 10.6028/NIST.SP.1270. Il prototipo non implementa una valutazione completa di bias.
- Il riaddestramento ricorsivo su dati generati può perdere parti della distribuzione. Shumailov, Shumaylov, Zhao, Papernot, Anderson e Gal (2024), [*AI models collapse when trained on recursively generated data*, Nature 631, 755–759](https://www.nature.com/articles/s41586-024-07566-y), DOI 10.1038/s41586-024-07566-y. Il modello categorico è una nostra semplificazione, non una riproduzione degli esperimenti dell’articolo.
- La strategia di uso dei dati conta: accumulare dati originari e sintetici può avere dinamiche diverse dalla sostituzione ricorsiva. Gerstgrasser et al. (2024), [*Is Model Collapse Inevitable? Breaking the Curse of Recursion by Accumulating Real and Synthetic Data*](https://arxiv.org/abs/2404.01413), arXiv:2404.01413v2. Il nostro B mantiene un riferimento a dimensione costante: non implementa l’accumulazione studiata nel paper.
- Le 3R riguardano **Replacement, Reduction e Refinement nell’uso di animali per la ricerca**, non una generica sostituzione di tutti gli studi su persone. [NC3Rs, *The 3Rs*](https://nc3rs.org.uk/who-we-are/3rs). Modelli computazionali possono contribuire a questi scopi quando appropriati: non ogni dataset sintetico lo fa automaticamente.
- L’uso di modelli in silico richiede valutazione di credibilità per uno scopo definito. [FDA, *Assessing the Credibility of Computational Modeling and Simulation in Medical Device Submissions* (novembre 2023)](https://www.fda.gov/regulatory-information/search-fda-guidance-documents/assessing-credibility-computational-modeling-and-simulation-medical-device-submissions). Fonte per distinguere validazione e semplice generazione; nessuna conformità o capacità clinica del prototipo è rivendicata.

Il tema degli studi in silico è distinto dall’esperimento C: dati sintetici e modelli possono sostenere esplorazione e progettazione degli studi, ma generazione, anonimato, realismo, efficacia e adeguatezza regolatoria sono proprietà differenti da verificare separatamente. Non si trasferiscono al prototipo le affermazioni cliniche presenti negli esempi degli appunti.

## Architettura e accessibilità

| Modulo in `src/labs/data/` | Responsabilità |
| --- | --- |
| `index.js` | Metadati e hook render/mount |
| `ontology.js` | Sette schede di rappresentazione fittizia |
| `random.js` | PRNG, distribuzione normale, shuffle |
| `dataset.js` | Training fisso, pool raro, test separato |
| `knn.js` | Classificazione pura, selezione vicini e predizioni |
| `metrics.js` | Matrice, accuratezza, sensibilità, normalizzazione, H e TV |
| `generative.js` | Due scenari, campionamento, storico e reset |
| `view.js` | Markup semantico e teoria |
| `charts.js` | SVG con nomi accessibili e legenda; nessuna logica di modello |
| `controller.js` | Eventi, calcolo, aggiornamenti DOM e cleanup |
| `styles.css` | Stili locali basati sui token condivisi |

La logica matematica non importa il DOM. Gli aggiornamenti usano `textContent`, costruzione DOM e attributi SVG; nessun input è interpolato in HTML. Il mount crea uno stato locale, il cleanup rimuove i listener con `AbortController`; nessun timer, rete o LocalStorage. Cambiare route e rientrare **riporta il Data Lab ai preset iniziali**, senza modificare la sessione Human Agency.

Navigazione interna con tab semantici, `aria-selected`, focus mobile, frecce destra/sinistra e Home/End. I tab non modificano l’hash della route. I controlli sono etichettati; gli aggiornamenti di stato sono annunciati senza rendere live ogni cella. Simboli e marcatura degli errori integrano il colore. Tutti i punti e le distribuzioni hanno tabelle equivalenti, scorribili da tastiera; la persona ha una descrizione testuale. Nessuna animazione decorativa. Non si dichiara certificazione di accessibilità.

## Copione di circa 90 secondi

| Tempo | Azione | Messaggio |
| --- | --- | --- |
| 0–10 s | Aprire A sulla matricola | Il codice identifica in un registro, non esaurisce la persona. |
| 10–25 s | Passare a frequenza cardiaca/profilo e selezionare l’interpretante | Il segno è statico e richiede contesto; il fenomeno è dinamico. |
| 25–40 s | Aprire B sul preset 2 rari | Accuratezza 95%; sensibilità rara 0%. |
| 40–55 s | Premere Riequilibra e leggere anche FP | Stesso test, più rari nel training: migliora la sensibilità, compaiono altri errori. |
| 55–75 s | Aprire C e generare dieci generazioni, quota 25% | A perde R2; B conserva otto categorie. Non tutte le metriche si ordinano allo stesso modo. |
| 75–90 s | Richiamare la conclusione | Il dato rappresenta; il calcolo opera entro scelte; l’interpretazione e la responsabilità restano umane. |

Il seed è scelto per una dimostrazione, non per una valutazione statistica. Non occorre leggere tutta la teoria durante la demo. Provare il copione sul dispositivo di presentazione.

## Test e verifiche

```sh
node --test tests/data-lab.test.mjs tests/human-agency.test.mjs
```

Con Node 26.8.2: **22 test passati**, 14 Data Lab e 8 Human Agency. Coprono riproducibilità, separazione training/test, comuni invariati, k-NN e pareggi, matrice e metriche, preset verificato, normalizzazione, entropia/TV, categorie scomparse, denominatori nulli, condizioni iniziali, quote 0/100, generazioni e reset. I risultati numerici nelle tabelle sopra sono derivati da esecuzione dei moduli; la UI li ricalcola.

Le verifiche browser e i limiti residui sono riportati in `VERIFICA.md`. Le prove automatiche verificano il funzionamento del codice, non la validità scientifica o clinica delle semplificazioni.
