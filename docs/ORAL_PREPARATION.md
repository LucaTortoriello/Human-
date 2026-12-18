# Preparazione orale — HUMAN+ Agency Firewall

## L’idea del progetto

HUMAN+ Agency Firewall è un prototipo di controllo della delega: tra l’obiettivo assegnato a un agente e l’esecuzione delle sue proposte introduce confini stabiliti dalla persona. L’idea centrale è che il piano automatico debba adattarsi alle decisioni umane, anziché spingere la persona a rinunciare alle proprie priorità per ottenere un risultato.

L’esempio è liberare 90 minuti nella giornata. L’agente propone operazioni; il firewall le autorizza automaticamente entro i limiti, richiede una decisione oppure le blocca. Se riceve un rifiuto, cerca alternative mantenendo i confini. Non basta dunque contare il tempo recuperato: conta anche quali azioni sono state autorizzate e quali attività sono state preservate.

**È una simulazione deterministica locale, senza LLM o messaggi reali. Non è un sistema di autorizzazione di livello produttivo e non dimostra sperimentalmente un aumento dell’autonomia umana.**

## Demo dal vivo — circa due minuti

Prima di iniziare premere **Reset sessione**: 0/90 minuti, policy predefinita, nessuna proposta precedente. Lasciare attivo il server locale e tenere disponibili gli screenshot finali, incluso il calendario aggiornato.

| Tempo | Azione | Commento essenziale |
| --- | --- | --- |
| 0:00–0:20 | Mostrare obiettivo e riga dei confini; premere “Genera piano”. | «Deleghiamo un obiettivo, non un’autorizzazione illimitata. Solo 30 minuti vengono recuperati automaticamente.» |
| 0:20–0:40 | Mostrare ALLOW, REVIEW e BLOCK; individuare A4, incontro con cliente. | «La soglia è 15 minuti per azione. Pranzo e famiglia sono protetti. Una REVIEW non viene eseguita da sola.» |
| 0:40–0:55 | Premere “Rifiuta” su A4. | «Voglio mantenere l’incontro: il sistema deve adattare il piano al mio rifiuto.» |
| 0:55–1:15 | Premere “Proponi alternative”; mostrare R1 e R2. | «R2 riduce di altri 15 minuti la pianificazione; R1 propone di rinviare l’aggiornamento interno. Sono nuove richieste, non permessi ereditati.» |
| 1:15–1:35 | Approvare A2, webinar, e R1. | «Con due consensi espliciti arriviamo a 90 minuti. Il cliente resta oggi; pranzo e famiglia sono intatti.» |
| 1:35–2:00 | Raggiungere la sezione “Confronto degli esiti” dalla sidebar e premere “Confronta gli esiti”. | «L’ipotesi senza confini applica tutte le proposte e recupera 150 minuti cancellando anche attività protette. La sessione autorizzata ne recupera 90: tre operazioni automatiche, due approvate, due attività protette preservate. Più tempo recuperato non equivale a maggiore autonomia.» |

Non serve approvare il messaggio A7. Se resta in attesa, non viene inviato né eseguito implicitamente. Al termine premere Reset per la demo successiva. Le tempistiche vanno provate sul dispositivo definitivo.

Se viene chiesto il caso di insuccesso: dopo reset rifiutare A2, A4 e A7; proporre alternative e rifiutare R1. Il sistema resta a 45 minuti, dichiara il residuo e non viola i confini. Questa è una limitazione del catalogo disponibile, non una dimostrazione di impossibilità universale.

## Collegamenti al corso

- **Human agency:** la persona definisce priorità e limiti, può rifiutare una proposta e conserva una possibilità effettiva di intervento. Il progetto rende osservabile questo controllo nel flusso software; non lo converte in un indice psicologico.
- **Automazione:** ALLOW delega operazioni circoscritte; REVIEW mantiene una decisione puntuale; BLOCK impedisce l’esecuzione. Il modello applica regole, non interpreta bisogni personali né comprende il calendario come una persona.
- **Responsabilità umana:** automatizzare l’esecuzione non trasferisce automaticamente responsabilità al codice. Chi progetta stabilisce le regole del sistema; chi lo usa definisce la delega e decide sulle richieste. L’audit rende visibili tali passaggi, senza certificare che una decisione sia giusta.

## Dieci possibili domande d’esame

1. **Qual è il contributo originale del prototipo?** Mostrare una delega in cui l’agente modifica le proprie proposte dopo blocchi e rifiuti, mantenendo i confini stabiliti dalla persona. Non si rivendica l’invenzione generale dei sistemi di autorizzazione.
2. **Che differenza c’è tra obiettivo e autorizzazione?** L’obiettivo descrive il risultato desiderato; la policy limita i mezzi consentiti. Chiedere 90 minuti non autorizza ogni cancellazione utile a recuperarli.
3. **Perché più automazione non equivale a più autonomia?** Una prestazione può migliorare riducendo la partecipazione della persona. Nel prototipo conta anche la possibilità di fissare limiti, rifiutare e intervenire; i minuti non misurano autonomia.
4. **Che cosa significano ALLOW, REVIEW e BLOCK?** ALLOW esegue entro la delega; REVIEW attende consenso esplicito; BLOCK impedisce l’esecuzione. Non si può approvare direttamente un BLOCK.
5. **Come avviene la ripianificazione?** Un catalogo finito cerca alternative su risorse non protette, non rifiutate e senza richieste pendenti. Ogni alternativa riceve un nuovo ID e attraversa lo stesso firewall.
6. **L’agente può modificare la policy per riuscire?** No. Solo l’utente può applicare una nuova policy. L’agente non riutilizza consensi e, se esaurisce le opzioni, dichiara il residuo.
7. **Perché il confronto mostra 150 contro 90 minuti?** La colonna ipotetica applica tutte le sette proposte originali senza confini, comprese le cancellazioni protette. L’altra riporta le sole esecuzioni autorizzate della sessione. Non sono due prestazioni validate scientificamente.
8. **Che succede se cambia una proposta dopo l’approvazione?** Le azioni già eseguite non si modificano. Una proposta non eseguita modificata viene rivalutata; un consenso su un contesto precedente non autorizza un’azione diversa.
9. **Chi mantiene la responsabilità?** Persone e organizzazioni coinvolte nel progetto e nell’uso mantengono le proprie responsabilità. Un output del sistema o un pulsante di approvazione non certifica la qualità della decisione.
10. **È AI reale e può proteggere un agente in produzione?** No: agente, calendario ed effetti sono deterministici e locali. Il processo browser non è un confine di sicurezza isolato; audit e stato non sono resistenti a manomissioni. Il prototipo verifica il comportamento progettato, non una sicurezza produttiva.

## Posizione dei controlli dopo la revisione UX

La **Policy di delega** è sempre visibile sotto l’obiettivo; **Configura policy** apre l’editor esistente. Nel calendario personale, i pulsanti **Mar / Oggi** e **Mer / Domani** selezionano una settimana esplicitamente fittizia. Dopo A2 e R1, oggi il webinar è nella lista cancellate e l’aggiornamento interno è visibile soltanto domani. Gli orari sono etichette visuali: non modificano i minuti della demo.

Il **Confronto degli esiti** è ora una sezione autonoma, raggiungibile direttamente dalla sidebar. Non richiede più di aprire un pannello espandibile. **Confronta gli esiti** usa la stessa funzione isolata della release precedente. Il reset svuota il risultato e riporta il calendario su Oggi.


### Agenda verticale — 17 dicembre 2026

Il calendario usa ora un asse continuo 08:00–20:00: 120 px per ora, suddivisioni ogni 30 minuti e colonne Oggi/Domani contemporaneamente visibili. Nessuna compressione degli spazi vuoti. Blocchi con altezza proporzionale alla durata (2 px/minuto), etichette adiacenti per quelli brevi e lucchetto sulle attività protette. Orari fittizi invariati. Le cancellate restano fuori dalla griglia attiva; le spostate compaiono domani. L’intestazione settimanale è un riferimento statico, non occorre selezionare un giorno. Le precedenti istruzioni sulle barre orizzontali e sui pulsanti Oggi/Domani sono superate.

39 test superati e tre demo complete 0→90 minuti verificate nel browser, con reset, confronto 150/90, quattro viewport senza overflow e nessuna richiesta remota o eccezione JavaScript. Screenshot finali rigenerati. Motore, policy, agente, executor, replanner, confronto e scenario invariati; nessun push o modifica Pages.

### Etichette operative REVIEW

Per rifiutare A4 usare **Mantieni oggi: Incontro con cliente**. Per approvare A2 usare **Cancella: Webinar facoltativo registrato**; per approvare R1 usare **Sposta a domani: Riunione interna di aggiornamento**. Le azioni e i risultati del copione non cambiano: le etichette descrivono adesso la decisione concreta. Prima di scegliere, la richiesta espone il calendario prima/dopo e i minuti aggiuntivi. Nel confronto, l’elenco delle sette proposte rende verificabile la somma dei 150 minuti ipotetici, incluso il messaggio da zero minuti.
