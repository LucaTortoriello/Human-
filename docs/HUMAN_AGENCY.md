# Human Agency Lab — Il paradosso dell’automazione

## Scopo e scenario da 90 secondi

Confrontare prestazione del cursore, partecipazione al compito e delega esecutiva. Il modello non misura autonomia, intelligenza, benessere, apprendimento o sense of agency. L’autovalutazione è facoltativa e non validata.

Copione suggerito:

| Tempo | Azione | Domanda |
| --- | --- | --- |
| 0–10 s | Presentare la curva e il corridoio | Un movimento preciso basta a descrivere l’agire umano? |
| 10–30 s | Avviare A e tracciare il percorso | Dove intervengono gesto, errore e correzione volontaria? |
| 30–40 s | Avviare B, lasciare completare il codice | Il risultato è preciso; chi ha eseguito il compito? |
| 40–65 s | Selezionare C, regolare l’intensità e tracciare | Quanto aiuto lascia ancora spazio all’azione personale? |
| 65–80 s | Leggere la tabella e mostrare lo stop | Le metriche descrivono il cursore, non l’autonomia. |
| 80–90 s | Conclusione sullo Human Flourishing | Quale assistenza è opportuna, e per quale finalità? |

La prova finale manuale e l’autovalutazione possono essere esplorate fuori dal copione breve. I tempi dipendono dal dispositivo e dalla familiarità; provare il percorso prima della presentazione.

## Uso

Aprire `#/labs/human-agency`, selezionare la modalità e premere **Avvia prova**.

- **Mouse/touch:** afferrare il cursore dal punto iniziale e trascinarlo lungo la curva; è possibile rilasciare e riprendere dal cursore attuale. Un clic lontano non sposta il cursore. I delta del puntatore aggiornano il comando originale, senza salti durante la ripresa del movimento assistito.
- **Tastiera:** dopo Avvia, l’area riceve il focus. Le frecce spostano il comando di 8 unità; con Shift il passo è di 3 unità. Sono disponibili anche quattro pulsanti direzionali, usabili con mouse, touch e tastiera.
- **Completamento:** attraversare in ordine gli otto riferimenti del percorso e raggiungere l’arrivo con il comando umano e il movimento risultante entro 12 unità. L’ultimo riferimento è all’arrivo. Non si può completare con un salto diretto dal punto iniziale.
- **Interruzione:** Interrompi subito o Escape arrestano la prova, annullano il frame e rilasciano il puntatore. Il cambio di modalità o pagina, l’apertura delle informazioni e il passaggio a una scheda nascosta interrompono la prova. Una prova interrotta non entra nel confronto.
- **Reset prova:** azzera solo il tentativo corrente; le prove completate restano nella tabella. **Reset tutti i risultati** ferma la prova, cancella il confronto e ripristina modalità manuale e intensità 60%.

## Architettura locale

| Modulo | Responsabilità |
| --- | --- |
| `index.js` | Metadati del registry e hook render/mount |
| `geometry.js` | Traiettoria, proiezione, checkpoint e correzione |
| `model.js` | Stato della prova, input, automazione e completamento |
| `metrics.js` | Accumulo campioni e riepiloghi numerici |
| `view.js` | Markup semantico, controlli, teoria e descrizioni |
| `controller.js` | Eventi, coordinate SVG, frame, feedback e cleanup |
| `session.js` | Ultimo risultato completato per modalità, solo in memoria |
| `styles.css` | Stili locali basati sui token condivisi |

Gli stati sono `ready`, `running`, `completed`, `interrupted`. Gli input sono accettati solo durante `running`; B ignora gli input motori. `result()` restituisce un risultato solo per `completed`.

Il router esegue il cleanup della pagina precedente prima di sostituire il DOM, poi chiama il mount della nuova pagina. Il controller restituisce il cleanup che interrompe il modello, cancella `requestAnimationFrame`, rilascia la pointer capture e rimuove i listener con `AbortController`. Nessun timer o listener parte durante l’import.

La sessione conserva in memoria l’ultima prova completata per modalità, l’intensità scelta e la modalità corrente. Cambiare pagina conserva il confronto ma non riprende una prova sospesa; ricaricare il browser cancella tutto. Non sono usati LocalStorage, backend, dataset personali o servizi AI.

## Modello deterministico e parametri

La traiettoria è una polilinea di 321 punti, ottenuti dalla curva `x = 60 + 680t`, `y = 180 − 94sin(2πt)`, con `t` fra 0 e 1. Non è un percorso clinicamente calibrato. Le coordinate appartengono al viewBox SVG 800 × 360: **u significa unità logiche SVG**, non pixel fisici, millimetri o misure del corpo.

Parametri dimostrativi fissati nel codice:

- Corridoio: distanza minima dall’ideale ≤18 u.
- Campionamento spaziale: ogni 4 u di spostamento del comando; in B ogni 4 u lungo l’ideale.
- Riferimenti: otto posizioni equidistanti per lunghezza d’arco, attraversate in ordine entro 18 u dal movimento risultante.
- Arrivo: comando originale e movimento risultante entro 12 u dal punto finale.
- B: durata nominale 5 s; il tempo riportato è quello effettivo fino al frame che rileva il completamento.
- Tastiera: passo ordinario 8 u, fine 3 u. Pulsanti direzionali: 8 u per attivazione.

### A — Manuale e prova finale

`output = raw`: la posizione risultante coincide con il comando umano. Nessuna correzione. La prova finale usa esattamente questo modello, con un risultato separato per evitare di sovrascrivere la prima prova manuale.

### B — Automazione totale

Ogni frame calcola la lunghezza percorsa `L × clamp(tempo / 5000, 0, 1)` e interpola il punto lungo la polilinea. I campioni sono generati dal codice e il percorso si costruisce progressivamente. La deviazione idealmente nulla deriva dalla costruzione dell’algoritmo: non è una misura di capacità umana. Non esiste un comando umano originale a cui riferire la correzione.

### C — Assistenza adattiva

Dato il comando originale `r`, si trova la proiezione più vicina `p` sulla polilinea. Con `d = distanza(r, p)` e intensità impostata `I`:

```text
g = 0,65 × I/100 × clamp((d − 5) / 36, 0, 1)
output = r + g × (p − r)
```

Il guadagno cresce con la deviazione ed è nullo nella zona libera di 5 u. Al massimo corregge il 65% dello scarto, mantenendo un residuo. Il parametro I è regolabile prima della prova; è bloccato durante l’esecuzione per rendere interpretabile il risultato e viene registrato nella riga del confronto.

La correzione viene applicata soltanto quando il partecipante muove il comando. Non esiste avanzamento autonomo, forza fisica, previsione delle intenzioni o modello di Machine Learning. Per concludere, anche il comando originale deve raggiungere l’arrivo. La traccia blu tratteggiata rappresenta il comando; quella verde continua il risultato.

## Misure derivate dalle interazioni

Fra gli input ricevuti si interpola linearmente, mantenendo un residuo di distanza per campionare ogni 4 u anche quando cambia la frequenza degli eventi. Si include un campione iniziale e, quando necessario, quello finale di completamento. Le curve fra eventi non osservate non possono essere ricostruite: i campioni interpolati rappresentano il modello della traccia, non nuove osservazioni corporee.

| Misura | Calcolo e significato |
| --- | --- |
| Tempo | `performance.now()` meno l’istante di avvio, fino al completamento o stop; include esitazioni e riprese |
| Deviazione media | Media delle distanze minime dei campioni risultanti dai segmenti della polilinea |
| Uscite | Numero di transizioni da distanza ≤18 u a distanza >18 u; restare fuori non aggiunge uscite |
| Campioni nel corridoio | 100 × campioni con distanza ≤18 u / numero totale di campioni |
| Correzione media | Media di `distanza(raw, output)` sugli stessi campioni; zero in A/finale, non applicabile in B |
| Deviazione originale | In C, media delle distanze del comando umano dall’ideale, mostrata separatamente |
| Autoria percepita | Risposta facoltativa da 1 a 5, mai derivata dalle misure geometriche |

Le quote sono **spaziali**, non percentuali del tempo. Il numero di campioni, il dispositivo, il passo dei controlli, il percorso e l’intensità possono differire: la tabella è una dimostrazione, non un confronto sperimentale controllato. Le misure parziali sono indicate come tali. Le modalità senza prova completa mostrano “Non eseguita”, senza numeri sostitutivi.

## Collegamenti teorici e fonti

Riferimento principale: appunti locali del corso, versione di ottobre 2026, consultati il **14 dicembre 2026**, senza modificarli né distribuirli. I testi dell’interfaccia sono brevi rielaborazioni didattiche, non citazioni della docente. I riferimenti ai capitoli permettono di risalire al contesto originale:

| Concetto | Appunti | Collegamento progettuale |
| --- | --- | --- |
| Quattro A | Cap. 3 | Distinguere automazione, accessibilità, accelerazione e autonomia |
| Controllo delegato, Ethics by Design | Cap. 6, §11.4 | Esecuzione delegabile; selezione e stop restano umani |
| Human Flourishing | Cap. 11, §11.5 | Finalità di sviluppo delle capacità oltre il risultato prestazionale |
| Cibernetica | §14.4, §15.1 | Azione e feedback sullo scarto osservato |
| Embodied Cognition | §14.5, §15.5 | Gesto e ambiente contribuiscono all’esperienza |
| Mente estesa | §15.6 | Strumento come sostegno, con domanda critica sulla sostituzione |
| Agency e frizione | §15.7 | Autoria soggettiva distinta dalla precisione; margine per l’errore |
| Ontologia del dato | Cap. 5, §7.3 | Il campione descrive una prospettiva del fenomeno |
| Phronesis | §8.2, Cap. 11 | Scelta contestuale del livello di supporto |

Verifiche bibliografiche complementari, consultate il **14 dicembre 2026**:

- Il sense of agency riguarda l’esperienza di controllo delle azioni e dei loro esiti; non si identifica con la sola precisione motoria. Moore, J. W. (2016), *What Is the Sense of Agency and Why Does it Matter?*, Frontiers in Psychology 7:1272, [articolo e DOI](https://www.frontiersin.org/journals/psychology/articles/10.3389/fpsyg.2016.01272/full). Il laboratorio non implementa gli strumenti sperimentali discussi nella review.
- L’Embodied Cognition è un programma di ricerca plurale sul contributo del corpo e dell’interazione con l’ambiente alla cognizione; le sue tesi non sono tutte equivalenti né prive di dibattito. [Stanford Encyclopedia of Philosophy, *Embodied Cognition*](https://plato.stanford.edu/entries/embodied-cognition/) (prima pubblicazione 2021; la pagina consultata indica revisione 21 novembre 2026), incluse le sezioni sulla cognizione estesa. L’esercizio è un collegamento didattico, non una verifica di queste tesi.
- Phronesis indica saggezza pratica e capacità di giudizio in contesto nell’etica delle virtù. [Stanford Encyclopedia of Philosophy, *Virtue Ethics*](https://plato.stanford.edu/entries/ethics-virtue/) (prima pubblicazione 2003; la pagina consultata indica revisione 3 maggio 2026), sezioni su practical wisdom ed eudaimonismo. Il legame con la regolazione dell’assistenza è un’interpretazione progettuale.

La frizione viene rappresentata con errore residuo e intervento volontario, **senza affermare che più errore produca necessariamente più apprendimento**. Non si riproducono interventi riabilitativi degli appunti e non si deducono conseguenze cliniche. Una prova singola, anche finale senza aiuto, non dimostra apprendimento motorio o efficacia riabilitativa. Le fonti esterne servono alla documentazione: l’app non le carica a runtime e continua a funzionare offline tramite server locale.

## Verifica ripetibile del modello

Con una versione recente di Node.js che supporti i moduli ES6 `.js` (usata in sviluppo: 26.8.2):

```sh
node --test tests/human-agency.test.mjs
```

Node è necessario solo per questi test, non per eseguire il sito. Le verifiche browser e i limiti residui sono descritti in `VERIFICA.md`.
