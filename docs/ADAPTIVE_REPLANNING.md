# Ripianificazione entro i confini umani

## Contratto

Obiettivo: recuperare 90 minuti oggi. Proposte: richieste strutturate dell’agente. Confini: policy attiva definita esclusivamente dall’utente. Esiti: sole mutazioni restituite dall’esecutore dopo ALLOW o nuovo consenso per REVIEW. Nessun LLM, account, messaggio reale o sistema di sicurezza in produzione.

`replanner.js` è la parte adattiva dell’agente deterministico. Ogni snapshot cerca alternative quando esistono blocchi o rifiuti e l’obiettivo è incompleto, senza mutare calendario, policy o audit. “Proponi alternative” sottopone le opzioni individuate alla sessione e allo stesso firewall; ALLOW esegue nel simulatore, REVIEW resta pendente. L’interazione rende esplicito quando vengono inoltrate nuove proposte, senza cambiare automaticamente la delega.

## Ricerca finita e conservativa

Il catalogo consente due strategie: ridurre la pianificazione residua di massimo 15 minuti lasciandone almeno 15, oppure rinviare l’aggiornamento interno rimasto oggi. Sono opzioni didattiche dell’ambiente sintetico, non un’ottimizzazione generale del calendario. La ricerca:

- esclude destinazioni protette, rifiutate, non più in giornata e con azioni pendenti;
- esclude ogni destinazione già interessata da un’alternativa, evitando tentativi ripetuti o frammentazione senza fine;
- filtra con il motore vigente senza attenuare regole;
- propone al massimo i minuti mancanti all’obiettivo in quel momento.

Ogni alternativa ha un ID R nuovo, revisione propria e riferimenti ai blocchi/rifiuti che hanno attivato la ricerca. La sessione rivaluta prima di eseguire; nessun consenso precedente viene copiato. Eventuali modifiche alla policy o alla proposta conservano l’invalidazione e il ricontrollo già esistenti. Attività rifiutata significa qui esclusione conservativa dell’intera destinazione dalla ricerca, non solo della precisa operazione rifiutata.

I limiti di 15 minuti del catalogo sono criteri di ricerca, distinti dai confini obbligatori della policy. Il pianificatore non cancella impegni o cambia autorizzazioni per aggirarli. La soglia automatica rimane per singola azione, senza un nuovo budget cumulativo implicito.

## Esaurimento e obiettivo

Con opzioni pendenti, il report dichiara che servono decisioni umane; non deduce impossibilità da un consenso ancora assente. Esauriti catalogo e decisioni, indica i minuti mancanti e l’impossibilità entro le alternative disponibili. Non dichiara di aver dimostrato l’impossibilità di ogni piano immaginabile.

Raggiungere 90 minuti impedisce ulteriori ricerche; non annulla le richieste originali già pendenti. L’utente può ancora approvarle esplicitamente e superare 90: il progresso testuale mostra i minuti effettivi, mentre la barra termina al traguardo. Il limite è un obiettivo, non una scusa per oltrepassare i confini.

## Confronto isolato

`comparison.js` applica tutte le sette proposte ORIGINALI a un nuovo calendario sintetico senza policy. È un controfattuale esplicito, non un’esecuzione autorizzata. La sequenza completa produce **150 minuti** (15+30+15+30+30+30), supera l’obiettivo e rimuove anche pranzo e tempo personale. Il messaggio vale zero minuti ma una operazione. Nessuna approvazione umana viene attribuita al controfattuale: sette operazioni automatiche ipotetiche, zero approvate.

L’altra colonna legge una copia degli esiti attuali della sessione, comprese alternative: minuti realizzati, esecuzioni ALLOW, esecuzioni REVIEW con consenso, attività protette intatte e residuo max(0,90−minuti). Le protezioni considerate sono quelle della policy attiva al momento del confronto; si confrontano durata e stato con il calendario iniziale. Proteggere oggi un’attività già modificata non annulla il passato.

Il confronto non chiama Session o executor, non modifica audit o contatori e non invia nulla. Ogni transizione operativa cancella la precedente visualizzazione, che va ricalcolata. La tabella indica l’evento di riferimento. Nessun punteggio di autonomia, rischio o metrica scientifica.

## Copione di circa due minuti

1. **0:00–0:25** Genera il piano: 30 minuti recuperati, pranzo e famiglia bloccati, altre azioni in attesa. Mostra confini e obiettivo distinti.
2. **0:25–0:45** Rifiuta A4, lo spostamento del cliente: l’agente deve adattarsi al rifiuto.
3. **0:45–1:10** Premi “Proponi alternative”: R2 riduce la pianificazione di 15 minuti (ALLOW); R1 propone di rinviare i 15 minuti rimasti dell’aggiornamento (REVIEW).
4. **1:10–1:30** Approva A2 (webinar) e R1 con nuovi consensi: totale 90 minuti. Cliente ancora oggi, pranzo e famiglia intatti. Non serve approvare il messaggio A7.
5. **1:30–2:00** Raggiungi “Confronto esiti” dalla sidebar e premi “Confronta gli esiti”: originale 150 minuti, 7 automatiche, 0 approvate, 0/2 protette; con firewall 90 minuti, 3 automatiche, 2 approvate, 2/2 protette. È una simulazione separata; mostra l’audit delle nuove richieste.

Variante per mostrare il limite: dopo reset rifiuta A2, A4 e A7; proponi alternative e rifiuta R1. Restano 45 minuti da recuperare, nessuna ulteriore alternativa e nessuna violazione dei confini. Il copione è progettato per due minuti, da cronometrare sul dispositivo definitivo.
