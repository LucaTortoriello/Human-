# Preparazione orale HUMAN+

## Human Agency — Automazione e autonomia

- **Concetto fondamentale:** automazione e autonomia non coincidono.
- **Spiegazione semplice:** un sistema può eseguire un movimento preciso mentre la persona partecipa meno all’esecuzione. La qualità del risultato non basta a descrivere il controllo umano.
- **Esperimento (45–60 s):** avvia il manuale e segui brevemente la curva; interrompi. Mostra l’automatico, che termina in cinque secondi. Passa all’assistito, regola l’intensità e mostra una correzione parziale. Confronta tempo e deviazione delle prove completate; usa reset se necessario.
- **Risultato atteso:** l’automatico segue l’ideale per costruzione; l’assistito corregge solo quando l’utente agisce. Manuale e assistito dipendono dal gesto.
- **Limiti:** misure geometriche del cursore, non autonomia, apprendimento o capacità cliniche. I tempi dipendono anche da dispositivo ed esitazioni.
- **Domanda 1: La deviazione misura l’autonomia?** No, misura una distanza in unità SVG. L’autonomia richiede una valutazione diversa.
- **Domanda 2: L’assistenza è AI?** È una correzione deterministica, senza Machine Learning.
- **Domanda 3: Perché l’automatico è perfetto?** Il codice percorre la linea ideale: è una proprietà del modello, non una scoperta sperimentale.

## Data Lab — Dati e rappresentatività

- **Concetto fondamentale:** un risultato aggregato può nascondere errori sui casi rari.
- **Spiegazione semplice:** il k-NN classifica un punto guardando la maggioranza dei cinque esempi più vicini. Se mancano esempi rappresentativi, può sbagliare proprio dove serve attenzione.
- **Esperimento (45–60 s):** mostra training e test sintetici, leggi accuratezza e sensibilità rara iniziali; premi «Riequilibra il dataset». Confronta entrambe le metriche e i simboli di errore. Ripristina il preset.
- **Risultato atteso:** con questi seed il riequilibrio migliora il riconoscimento dei rari. Il risultato è calcolato sul medesimo test, senza alterare negativi e comuni.
- **Limiti:** due caratteristiche astratte e seed dimostrativi selezionati; non prova equità né prestazioni su dati reali.
- **Domanda 1: Perché mantenere il test fisso?** Per confrontare la variazione del training senza cambiare contemporaneamente gli esempi di valutazione.
- **Domanda 2: Che cosa significa sensibilità rara?** Quota dei veri positivi rari riconosciuti tra tutti i positivi rari del test.
- **Domanda 3: Basta riequilibrare per eliminare i bias?** No. Qui esploriamo solo una forma di sottorappresentazione in un modello sintetico.

## Intelligence — Elaborazione e comprensione

- **Concetto fondamentale:** applicare una regola non esaurisce la valutazione di una situazione.
- **Spiegazione semplice:** il sistema confronta 38 °C con una soglia di 30 °C e segnala il superamento. Non sa per questo quale sia la causa o quale intervento sia opportuno.
- **Esperimento (45–60 s):** leggi la regola, rivela il contesto e mostra la fonte di calore vicina, il secondo sensore e lo spostamento recente. Seleziona «Richiedo ulteriori misure» e leggi il feedback.
- **Risultato atteso:** l’output della soglia resta corretto rispetto alla regola; il contesto rende necessarie verifiche prima di generalizzare o attribuire una causa.
- **Limiti:** scenario fittizio, nessun LLM e nessuna causa dimostrata.
- **Domanda 1: Il primo sensore è guasto?** Non possiamo dedurlo: occorrono verifiche dello strumento e della collocazione.
- **Domanda 2: Il secondo sensore smentisce il primo?** Misura un altro punto; possono esserci differenze locali.
- **Domanda 3: Il laboratorio dimostra che nessuna AI comprende?** No. Illustra i limiti di questa specifica regola e delle informazioni disponibili.

## Digital Identity — Identità e privacy

- **Concetto fondamentale:** il profilo digitale è una rappresentazione parziale della persona.
- **Spiegazione semplice:** alcune attività sintetiche aggiungono punti a interessi attribuiti. Cercare voli può però servire a un’altra persona: l’inferenza non coincide necessariamente con un interesse personale.
- **Esperimento (45–60 s):** attiva la profilazione, simula una ricerca voli e osserva i punti. Rettifica l’interesse; interrompi la profilazione e aggiungi un’attività, mostrando che non produce nuovi punti. Cancella tutte le informazioni.
- **Risultato atteso:** il profilo dipende dalle tracce eleggibili e può essere corretto; stop e cancellazione hanno effetti distinti.
- **Limiti:** persona, tracce e pesi fittizi; punti non probabilistici, nessun dato o sensore reale. Nuove attività pertinenti possono rigenerare un’inferenza rettificata.
- **Domanda 1: Lo stop cancella il passato?** No: blocca nuovi contributi. La cancellazione rimuove le informazioni raccolte.
- **Domanda 2: Le tracce create a profilazione spenta vengono usate dopo?** No, restano escluse anche quando la riattivi.
- **Domanda 3: Il profilo descrive la persona?** Descrive soltanto ciò che queste regole inferiscono dalle attività registrate.

## Ethics & Governance — Controllo e responsabilità

- **Concetto fondamentale:** la delega non elimina la responsabilità umana e organizzativa.
- **Spiegazione semplice:** una proposta automatica può sostenere una decisione, ma qualcuno deve valutarne limiti e conseguenze e poter fermare il processo.
- **Esperimento (45–60 s):** genera la proposta di colloquio per C-01: due competenze corrispondono alla regola. Approva oppure rifiuta. Ripristina, genera nuovamente e interrompi: i comandi decisionali restano bloccati fino al reset.
- **Risultato atteso:** nessuna decisione viene presa automaticamente; una proposta attende una scelta esplicita, mentre lo stop impedisce di proseguire.
- **Limiti:** candidatura e proposta fittizie, nessun sistema reale di selezione né controllo di conformità. Una competenza non documentata non è necessariamente assente.
- **Domanda 1: Approvare rende la decisione giusta?** No: il pulsante rende esplicita la scelta, non ne certifica la qualità.
- **Domanda 2: Chi risponde di una decisione delegata?** Le persone e le organizzazioni coinvolte mantengono le proprie responsabilità; questa demo non attribuisce responsabilità legali specifiche.
- **Domanda 3: Perché consentire il rifiuto e lo stop?** Per conservare una possibilità effettiva di intervento umano sulla proposta e sul processo.
