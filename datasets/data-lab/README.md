# Dataset sintetici del Data Lab

Nessun file contiene dati personali reali. I dati sono generati localmente dai moduli del prototipo, senza download, API o dipendenze esterne.

- `src/labs/data/ontology.js`: persona P-01 e sette rappresentazioni fittizie. I valori M1/M2 e G-DEMO sono codici inventati, senza significato clinico.
- `src/labs/data/dataset.js`: training seed 314159, test distinto seed 271828, PRNG Mulberry32 e cluster gaussiani su caratteristiche astratte X/Y. Il test di 240 record è invariato. Si selezionano da 0 a 80 rari da un pool annidato, mantenendo fissi gli altri 240 record di training.
- `src/labs/data/generative.js`: riferimento simulato di 200 categorie, conteggi `[70,44,28,20,16,12,6,4]`, seed dimostrativo 137. Le generazioni sono effettivamente campionate da un modello categorico ristimato.

Non si duplicano i dati in file JSON statici: i moduli sono l’unica fonte operativa. Tutti i record e le predizioni sono consultabili nelle tabelle del laboratorio. Parametri, formule, provenienza, scopi, risultati dei preset e limiti sono documentati in [docs/DATA_LAB.md](../../docs/DATA_LAB.md).

I campioni rappresentano geometrie e categorie scelte per la demo. Non corrispondono a casi clinici o distribuzioni di una popolazione reale, né costituiscono evidenze sull’efficacia dei modelli. Il riferimento di C è già sintetico e non è una fonte di dati umani autentici.
