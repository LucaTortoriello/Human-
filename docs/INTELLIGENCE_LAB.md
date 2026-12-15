# Intelligence Lab — Elaborare, comprendere, decidere

## Obiettivo e ambito

Domanda guida: **Un risultato plausibile è sufficiente per giustificare una decisione?** Il laboratorio distingue elaborazione algoritmica, comprensione del significato, interpretazione del contesto, simulazione del comportamento intelligente, intenzionalità e responsabilità.

Tutti i dati e gli scenari sono fittizi. Le regole e il punteggio sono realmente calcolati; i feedback sono testi didattici predisposti, non diagnosi della situazione o valutazioni della persona. Nessun LLM, interlocutore in diretta, servizio remoto, backend, LocalStorage o dato personale. Nessuna azione è eseguita su sistemi reali. Digital Identity ed Ethics & Governance rimangono placeholder.

## A — Elaborare non significa comprendere

### Regola e premesse

Lo scenario ambientale parte da S1=38 °C e soglia dimostrativa 30 °C:

```text
anomalia = valore > soglia
38 > 30 → vero → “Anomalia rilevata: temperatura oltre la soglia.”
```

È un confronto deterministico, non un’inferenza causale. Il codice non identifica il motivo della lettura né stabilisce che l’intero ambiente sia più caldo. La soglia è inventata per la demo, non è un limite di sicurezza o uno standard industriale.

Le note rivelabili sono separate dalle premesse della regola: S1 vicino a una fonte di calore; S2 a 24 °C in un punto diverso; recente riposizionamento senza verifica documentata. Rivelarle **non cambia l’output numerico**: informa la valutazione umana. Non prova da sola né un guasto né una causa certa.

Quattro scelte riguardano l’uso dell’output e una **conclusione estesa esplicitamente da valutare**: accettare direttamente, sospendere e verificare, rifiutare, esplorare un’ipotesi alternativa. Rifiutare una conclusione non cancella la correttezza aritmetica di 38>30. Ogni scelta mostra conseguenze e limiti senza punteggio morale e senza una causa obbligatoria.

Le ipotesi sono aumento reale della temperatura ambientale, riscaldamento localizzato del sensore e problema di posizionamento/misurazione. Ciascuna mostra verifiche possibili e resta non dimostrata. Il feedback tiene conto del numero di note effettivamente consultate; non presume che l’utente abbia letto il contesto nascosto.

### Deduzione, induzione e abduzione

- **Deduzione:** applicazione della regola a premesse definite. La validità del confronto non certifica l’adeguatezza o verità delle misure nel mondo.
- **Induzione:** generalizzazione fallibile da osservazioni. Una lettura locale non descrive tutta la distribuzione spaziale o temporale.
- **Abduzione:** proposta di una spiegazione possibile, da confrontare con alternative e verificare. Non è sinonimo di intuizione infallibile o causa dimostrata.

Nel lessico del corso, **Problem Solving** riguarda l’esecuzione di un compito definito; **Problem Owning** riguarda significato, scopo, verifiche e responsabilità del suo uso. La scelta umana non è ridotta a un’etichetta “corretto/sbagliato” assegnata dal software.

### Scenari facoltativi

| Scenario | Regola realmente eseguita | Limite della conclusione |
| --- | --- | --- |
| Rete | Perdita pacchetti 8% > soglia 3% | Non localizza un guasto del router; contesto su Wi-Fi, carico e percorso |
| Risultato accademico | Esito fittizio 18/30 ≥ soglia 18/30 | Non descrive l’intera comprensione; contesto su ambito, formato e condizioni non documentate |

Cambiare scenario azzera note consultate, decisione e ipotesi dello scenario corrente. Il percorso iniziale resta ambientale; non sono trattati voti o caratteristiche di persone reali. Questi esempi non sono sistemi di monitoraggio o valutazione validati.

## B — Black Box ed esplicabilità

### Stesso modello, due modalità di presentazione

Tre input tecnici astratti di un banco prova: A=carico, B=indice di latenza, C=segnale di errore. Input, pesi relativi e soglia sono **interi fra 0 e 100**. I parametri non sono caratteristiche personali, misure cliniche o criteri di valutazione degli individui.

Preset:

```text
input = [80, 50, 20]
pesi relativi = [50, 30, 20]
pesi normalizzati = [0,5; 0,3; 0,2]
score = 0,5 × A + 0,3 × B + 0,2 × C = 59
raccomandazione = score ≥ 60
```

Sopra soglia si suggerisce una verifica tecnica; sotto soglia la regola non la suggerisce. Non si aziona nulla e l’assenza di suggerimento non certifica sicurezza. Score è un punteggio convenzionale, **non probabilità, intelligenza, rischio calibrato o indice scientificamente validato**.

Black Box mostra input, punteggio e raccomandazione. White Box rivela formula, soglia, pesi, contributi, grafico e tabella equivalente. Cambiare visibilità non modifica input o modello: entrambe chiamano esattamente `scoreModel()`. La formula è nascosta solo nell’interfaccia, non protetta dal sorgente; non si riproduce la complessità delle reti neurali profonde.

### Normalizzazione e calcolo

Per pesi relativi `r_i`, `w_i=r_i/Σr`. I contributi sono `w_i×x_i`. Se tutti i pesi sono zero si ripristinano esplicitamente 50/30/20: la UI aggiorna slider e stato, il modello puro offre lo stesso fallback. Non si divide per zero.

Il punteggio è calcolato come `(Σr_i×x_i)/Σr`. Essendo il dominio intero, la raccomandazione confronta esattamente gli interi `Σr_i×x_i ≥ soglia×Σr`, evitando ambiguità da arrotondamento alla soglia. La formula visualizzata arrotonda i coefficienti a tre decimali, la tabella a sei; il calcolo usa i valori completi. Valori finiti fuori dominio sono limitati a [0,100] e arrotondati; non finiti o vettori di dimensione diversa da tre sono rifiutati.

### Controfattuale

Si sceglie un solo input j e si enumerano i 101 valori interi da 0 a 100, mantenendo gli altri input, pesi e soglia invariati. Fra i valori che cambiano la raccomandazione si sceglie quello con minima distanza assoluta dall’input corrente. Nessun candidato → `null`, mostrato come “Non ottenibile”.

Nel preset, A da 80 a **82** (+2) porta score a **60** e attiva la raccomandazione; A=81 non basta. Da [100,100,100], soglia 100, ridurre A a 99 basta a disattivarla. Un input con peso nullo non cambia l’esito; con soglia zero non si può disattivare la raccomandazione nel dominio non negativo.

È un controfattuale della **regola**, non un’analisi causale o un intervento consigliato sul mondo. Non implica fattibilità fisica, costi, correttezza o equità. La White Box può usare dati distorti: il link al Data Lab rende esplicita questa distinzione. Reset parametri ripristina i numeri del preset e mantiene la visibilità corrente; Reset intero laboratorio ripristina anche Black Box.

## C — Simulare non significa essere

### C1: formulazione funzionale e relazionale

Due messaggi comunicano backup in corso, tempo stimato 12 minuti e nessuna azione richiesta. Una formulazione è neutra; l’altra invita a prendersi una pausa. A/B/nessuna preferenza rivelano che **entrambi sono stringhe predefinite**. Non si attribuiscono emozioni o comprensione al programma.

“Toy Story Effect” è l’espressione del corso usata per discutere attribuzioni a enti non umani. Questa pagina non è uno studio, non verifica l’esistenza dell’effetto e non misura empatia, attaccamento, personalità o altri stati psicologici. Nessuna persuasione affettiva, interlocuzione continuativa o raccolta di dati identificativi.

### C2: origine della risposta

Una risposta A è scritta manualmente e memorizzata. B è composta a runtime dalla funzione deterministica:

```js
function templateResponse({ sensor, temperature }) {
  return `Il sensore ${sensor} misura ${temperature} °C. Prima di attribuire una causa, controlla il contesto di misura.`;
}
```

Si usano dati fittizi `{sensor:'S1', temperature:38}`. Dopo A/B/Non distinguibile si rivela l’origine effettiva, il codice (`toString()` della funzione eseguita) e i suoi dati. L’origine non cambia in base alla risposta dell’utente. Nessun testo proviene da un LLM, da un autore in diretta o da una scelta casuale nascosta.

L’esperienza è ispirata all’Imitation Game, **non è un autentico Test di Turing**. Non assegna un punteggio alla capacità del partecipante di identificare il testo e non dimostra presenza/assenza di coscienza in sistemi artificiali in generale. Mostra che una risposta osservabile non rivela da sola come sia stata prodotta né giustifica automaticamente attribuzioni di stati mentali.

## Interazione facoltativa — Affermazioni e fonti

Un’affermazione deliberatamente predisposta combina due dati documentati e una conclusione non supportata: guasto irreversibile del sensore. I documenti fittizi D1/D2 sono testo locale nel modulo, consultabile in pannelli espandibili. Non citano ricercatori reali o pubblicazioni inventate.

Scegliendo una parte dell’affermazione si mostra il suo supporto documentale, o l’assenza di esso. “Non supportato” non significa necessariamente falso. L’esempio **non è un’allucinazione effettivamente prodotta da un modello**. Bias (distorsione sistematica), allucinazione (contenuto generato non supportato/errato) e incertezza (informazioni insufficienti) restano distinti; non se ne deduce un’equivalenza con ogni errore numerico o ogni lacuna nelle fonti.

## Collegamenti al corso e limiti filosofici

Appunti locali, versione ottobre 2026, consultati il **15 dicembre 2026**, senza modificarli né pubblicarli. Testi rielaborati, non citazioni della docente o risultati empirici validati.

| Appunti | Concetti | Interazione |
| --- | --- | --- |
| Cap. 4–5 | Disambiguazione dell’AI, certezza/incertezza e rappresentazioni | Separazione tra regola e conclusione |
| Cap. 6 | Controllo delegato e responsabilità | Nessuna decisione reale automatizzata |
| §7.2 | Processing/Understanding, Problem Solving/Owning, abduzione e intelligenza emotiva | Ipotesi verificabili e messaggi simulati |
| §8.1 | Toy Story Effect e antropomorfizzazione | Origine dei testi rivelata, nessuna attribuzione emotiva al codice |
| §8.2 | Context Dependency e phronesis | Adeguatezza dell’uso nel contesto |
| Cap. 12 | Limiti concettuali e responsabilità epistemologica dell’ingegnere | Dichiarare obiettivi, pesi, soglie e limiti |
| §14.2–14.4 | Dartmouth, Turing e cibernetica | Timeline e distinzione simulare/essere |
| §16.3–16.4 | Pasquale, esplicabilità, bias e allucinazioni | White Box e verifica documentale |

Le distinzioni ontologiche del corso fra elaborazione, comprensione e intenzionalità sono esposte come **posizioni filosofiche**, non come conclusioni sperimentali dimostrate da tre interazioni. Abduzione e comprensione non vengono dichiarate impossibili in ogni architettura computazionale sulla base del solo fatto che questo prototipo usi regole semplici. La trasparenza tecnica non dimostra giustificazione, equità o responsabilità morale del modello.

## Fonti e date verificate

Consultate il **15 dicembre 2026**; link solo nella documentazione, nessun caricamento runtime.

- Deduzione, induzione e abduzione hanno forme di giustificazione differenti; un’ipotesi esplicativa non è garantita dalle premesse. [Stanford Encyclopedia of Philosophy, *Abduction*, §1.1](https://plato.stanford.edu/entries/abduction/). La scelta delle tre ipotesi ambientali è didattica, non derivata da uno studio sui sensori.
- Turing, A. M. (1950), [*Computing Machinery and Intelligence*, Mind LIX(236), 433–460](https://academic.oup.com/mind/article/LIX/236/433/986238), DOI 10.1093/mind/LIX.236.433. Per varianti, interpretazioni e controversie: [Stanford Encyclopedia of Philosophy, *The Turing Test*](https://plato.stanford.edu/entries/turing-test/). Il gioco di identificazione di due testi statici non implementa il protocollo originale né risolve le controversie filosofiche.
- McCarthy, Minsky, Rochester e Shannon, [*A Proposal for the Dartmouth Summer Research Project on Artificial Intelligence*](https://www-formal.stanford.edu/jmc/history/dartmouth/dartmouth.html): documento datato **31 agosto 1955**, che propone il progetto dell’estate **1956**. L’ipotesi di simulabilità è una congettura programmatica, non una dimostrazione. La timeline distingue le due date, precisando la formulazione riassuntiva degli appunti.
- Wiener (1948), *Cybernetics: Or Control and Communication in the Animal and the Machine*. [Scheda MIT Libraries](https://libraries.mit.edu/150books/2011/04/04/1948/) per anno e ambito controllo/feedback/comunicazione. Non si trasferiscono al prototipo proprietà dei sistemi biologici.
- Rosenblatt (1958), [*The Perceptron: A Probabilistic Model for Information Storage and Organization in the Brain*, Psychological Review 65(6)](https://web.stanford.edu/class/psych209a/ReadingsByDate/01_30/Rosenblatt58Perceptron.pdf). La data si riferisce all’articolo; non si attribuisce al 1958 l’inizio assoluto di tutte le reti neurali.
- Rumelhart, Hinton e Williams (1986), *Learning representations by back-propagating errors*, Nature 323, 533–536, DOI 10.1038/323533a0; [bibliografia dell’autore all’Università di Toronto](https://www.cs.toronto.edu/~hinton/backprop.html). La timeline segnala una tappa del rilancio connessionista, non l’invenzione di ogni forma di backpropagation.
- Pasquale, F. (2015), [*The Black Box Society: The Secret Algorithms That Control Money and Information*, Harvard University Press — scheda bibliografica](https://books.google.com/books/about/The_Black_Box_Society.html?id=TumaBQAAQBAJ). La riflessione sull’opacità istituzionale è richiamata dagli appunti §16.3; nascondere una formula nella UI non ne riproduce l’ampiezza sociale.
- Epley, Waytz e Cacioppo (2007), [*On Seeing Human: A Three-Factor Theory of Anthropomorphism*, Psychological Review 114(4), 864–886](https://static1.squarespace.com/static/51e3f4ede4b053e5f0062efd/t/51f7e119e4b0021e844852cc/1375199513450/on-seeing-human.pdf), DOI 10.1037/0033-295X.114.4.864. Riferimento teorico sull’attribuzione di caratteristiche umane a enti non umani, non validazione di C1 e non fonte per presentare “Toy Story Effect” come etichetta psicometrica standardizzata.

La mini-timeline è secondaria e comprimibile: 1948 Wiener, 1950 Turing, 1955/56 Dartmouth, 1958 Perceptron, 1986 backpropagation e connessionismo. Non è una storia completa dell’AI. Nessuna fonte è inventata o attribuita ai documenti fittizi D1/D2.

## Architettura, stato e accessibilità

| File in `src/labs/intelligence/` | Responsabilità |
| --- | --- |
| `index.js` | Metadati del registry e hook render/mount |
| `scenarios.js` | Premesse, contesti separati e ipotesi fittizie |
| `decision.js` | Confronto deterministico e feedback sulle scelte |
| `scoring.js` | Normalizzazione, punteggio, soglia e controfattuali puri |
| `text-experiments.js` | Stringhe, template eseguito, origini e fonti locali fittizie |
| `session.js` | Stato locale e reset delle interazioni |
| `view.js` | Markup semantico, testi e timeline |
| `charts.js` | Diagramma SVG dei contributi, senza logica decisionale |
| `controller.js` | Eventi, aggiornamenti DOM e cleanup |
| `styles.css` | Stili locali con i token condivisi |

Modello indipendente dal DOM. I valori dinamici e il codice rivelato vengono inseriti con `textContent`/API DOM; nessun input libero dell’utente è interpolato nei template HTML. Il mount crea una nuova sessione; il cleanup usa `AbortController` per rimuovere i listener. Nessun timer, richiesta di rete o processo in background.

I tab interni non cambiano l’hash: `aria-selected`, focus e navigazione con frecce/Home/End sono coerenti con Data Lab. Contesto con pulsanti `aria-expanded` e testo associato; scelte con `aria-pressed`. Il diagramma input/output/interpretazione ha titolo accessibile e i contenuti equivalenti nelle card; i contributi hanno tabella equivalente. Colore e forme testuali sono complementari. Sezioni teoriche e timeline comprimibili, focus visibile, controlli con etichette e `prefers-reduced-motion` ereditato. Non è un audit o una certificazione di accessibilità.

Reset intero laboratorio azzera contesti, decisioni, ipotesi, input, pesi, soglia, scelte testuali e verifica delle fonti; chiude gli approfondimenti e torna ad A. Cambiare route e rientrare crea lo stesso preset iniziale. La sessione Human Agency e i modelli del Data Lab non sono modificati.

## Copione da circa 90 secondi

| Tempo | Azione | Messaggio |
| --- | --- | --- |
| 0–10 s | Mostrare S1=38 °C e soglia 30 °C | La regola rileva il superamento, non la causa. |
| 10–30 s | Rivelare posizione e secondo sensore; sospendere e scegliere un’ipotesi | Il contesto cambia le domande, non il confronto aritmetico. |
| 30–45 s | Passare a B, osservare Black Box e rivelare White Box | Stesso risultato, diversa visibilità. |
| 45–60 s | Leggere contributi e controfattuale A=82; portare A a 82 | La formula giustifica il calcolo, non ogni uso del risultato. |
| 60–72 s | C1: scegliere il messaggio relazionale e rivelarne l’origine | Il tono non dimostra emozioni del programma. |
| 72–85 s | C2: scegliere o non distinguere; mostrare il template | Il comportamento osservabile non prova da solo stati mentali. |
| 85–90 s | Conclusione | Verifica, interpretazione e responsabilità restano umane. |

Scenari rete/accademico, verifica delle fonti e timeline sono facoltativi, fuori dal percorso breve. Provare il copione sul dispositivo di presentazione; i tempi non sono metriche sperimentali.

## Test e verifica

```sh
node --test tests/*.test.mjs
```

Con Node 26.8.2: **36 test passati**, 14 Intelligence, 14 Data, 8 Human Agency. Verifiche su regole, soglie, riproducibilità e separazione del contesto, normalizzazione/fallback, valori limite, coerenza Black/White, controfattuali minimi e non ottenibili, origini effettive dei testi, fonti fittizie e reset. L’enumerazione dei controfattuali è verificata anche su più configurazioni confrontando tutte le variazioni più piccole.

Le verifiche browser e quelle non eseguite sono riportate in `VERIFICA.md`. I test controllano le proprietà implementate, non validano tesi su comprensione, coscienza o efficacia di un sistema decisionale reale.
