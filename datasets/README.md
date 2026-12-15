# Dataset dimostrativi

Questa cartella contiene le schede di provenienza e i limiti dei dataset dimostrativi. Il [Data Lab](data-lab/README.md) genera localmente dataset sintetici riproducibili e calcola realmente predizioni e generazioni: i generatori risiedono in `src/labs/data/` per evitare duplicazioni di dati statici. [Intelligence Lab](intelligence-lab/README.md) usa scenari, parametri e documenti fittizi, con origine dei testi dichiarata. Non sono presenti dati personali reali.

[Digital Identity Lab](digital-identity/README.md) usa eventi e tempi simulati, prezzi inventati, una serie temporale predefinita e sei record sanitari interamente sintetici; le trasformazioni non garantiscono anonimizzazione.

Ogni dataset dovrà includere una scheda con scopo, provenienza, natura sintetica o reale, significato dei campi, unità, limiti, licenza e modalità di generazione quando applicabile. Non aggiungere dati personali reali o materiali universitari non destinati alla pubblicazione.

I parametri arbitrari di un modello didattico vanno etichettati come scelte illustrative. Qualsiasi metrica simulata dovrà essere distinguibile da una misura empirica. Conservare generazione e trasformazioni riproducibili, evitando dipendenze di rete.
