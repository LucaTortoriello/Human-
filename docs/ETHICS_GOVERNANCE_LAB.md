# Ethics & Governance Lab — Engineering Responsibility

## Obiettivo e ambito

Quinto laboratorio interattivo di HUMAN+, dedicato alla responsabilità prima e durante l’introduzione di un sistema AI. Domanda guida: «Possiamo realizzare una tecnologia. Ma abbiamo anche la responsabilità di domandarci se sia giusto realizzarla?». Scenari, dossier, persone, documenti ed eventi sono fittizi. Classificazione deterministica didattica, non consulenza, valutazione di conformità, certificazione ALTAI o validazione clinica.

## Esperimento A — AI Risk Assessment

Sei scenari: antispam ML, chatbot informativo, selezione del personale, dispositivo diagnostico soggetto a valutazione di terzi, social scoring sfavorevole qualificato e inferenza biometrica di emozioni sul lavoro fuori dalle eccezioni. Il preset è la selezione del personale.

Il motore `classifier.js` usa **finalità e caratteristiche**, non il titolo del dossier:

| Condizioni modellate | Esito |
| --- | --- |
| Social scoring nel tempo + trattamento sfavorevole + contesto estraneo oppure ingiustificato/sproporzionato | Pratica vietata, art. 5(1)(c) |
| Inferenza biometrica di emozioni sul lavoro senza finalità medica/sicurezza | Pratica vietata, art. 5(1)(f) |
| Funzione diagnostica/sicurezza in prodotto dell’allegato I + valutazione di terzi per rischi di salute/sicurezza | Alto rischio, art. 6(1), precisazioni 6(1a–1c) |
| Valutazione delle candidature | Alto rischio, art. 6(2), allegato III 4(a) |
| Compito procedurale circoscritto, senza influenza materiale/rischio significativo e senza profilazione | Ipotesi di deroga art. 6(3–4), da documentare e verificare; non basta chiamare un sistema “ausiliario” |
| Interazione diretta con persone senza natura AI già evidente | Trasparenza art. 50(1), anche sovrapposta all’alto rischio |
| Dossier incompleto, finalità non documentata, percorso prodotto incompleto o eccezione da approfondire | Informazioni insufficienti |

Un divieto già accertato nel modello non viene nascosto da altre informazioni mancanti. Rimuovere una sua condizione non produce automaticamente un’autorizzazione: per social scoring ed emozioni il risultato diventa da approfondire. “Minimo” è limitato ai due casi semplici modellati o all’ipotesi stretta di deroga; non significa assenza di altri obblighi. Non è un motore completo dell’art. 5 o di tutti gli allegati. Piramide senza percentuali o aree statistiche.

La revisione verifica le condizioni del percorso prodotto anche fuori dal dossier medico. Un percorso prodotto incompleto richiede approfondimento, salvo che sia già dimostrato un altro percorso ad alto rischio, per esempio selezione con profilazione dell’allegato III: quel risultato resta valido. Un divieto conserva sempre la precedenza.

Ogni cambio di scenario o condizione archivia il dossier corrente e apre un nuovo ID, azzerando revisioni, valutazione e decisione. Una finalità diversa rende indisponibili le evidenze del vecchio ambito. Cambiare finalità non dimostra che il sistema sia stato davvero riprogettato.

## Esperimento B — Trustworthy AI e ALTAI

Lawful, Ethical e Robust restano distinti. Il quadro bioetico del corso (beneficenza, non maleficenza, autonomia, giustizia, con esplicabilità aggiunta) non è confuso con i quattro principi delle Guidelines 2019: autonomia, prevenzione del danno, equità, esplicabilità.

Sette schede ispirate ad ALTAI, con domanda, evidenza sintetica, criticità potenziale, piano correttivo e responsabile fittizio. Stati: non esaminato, criticità individuata, evidenza insufficiente, misura predisposta, non applicabile con motivazione predefinita. Il dossier non contiene i documenti di sicurezza ed equità: non possono essere marcati come esaminati. “Misura predisposta” richiede il piano; **resta una criticità aperta anche dopo aver esaminato una bozza**, perché l’efficacia non è validata. N/A è una dichiarazione motivata, non una conferma automatica.

Conteggi: esaminati = stati diversi da “non esaminato”; criticità aperte = stati criticità, insufficiente o predisposta; evidenze mancanti/non esaminate = documenti indisponibili o non revisionati. Nessun punteggio etico, media o percentuale di affidabilità.

### Human Oversight

Tre schemi illustrativi combinabili in un progetto, non livelli universali di conformità:

- HITL: ogni proposta resta pendente fino a conferma o rifiuto; il tempo non la approva.
- HOTL: azioni fittizie automatiche con monitoraggio e stop.
- HIC: limite 1–3 eventi e condizione esplicita “solo copie dimostrative, nessuna decisione/invio su persone”.

Le azioni riguardano schede A/B/C, non candidature reali. Un solo timeout da 900 ms pianifica il prossimo passo. Stop cancella timeout e proposta pendente; cambiare modalità non aggira il blocco: occorre ripristino esplicito. Cambio esperimento, scheda non visibile e cambio route arrestano il processo; il cleanup rimuove listener e timer. Pratica vietata e dossier insufficiente bloccano l’avvio. Collegamento al Human Agency Lab.

## Esperimento C — Catena della responsabilità

Otto fasi selezionabili: definizione del problema, progettazione, raccolta dati, sviluppo, validazione, introduzione, utilizzo, monitoraggio. Ogni fase ha titolare tecnico fittizio, decisioni, evidenze, criticità e conseguenze. Queste mansioni non determinano automaticamente i ruoli giuridici di fornitore/deployer.

La trinità del capitolo 12 distingue Design, Epistemologia ed Ethics. Quattro collegamenti richiamano autonomia/controllo, rappresentazione/bias, interpretazione/verifica, privacy/dignità. Il finale registra una decisione e una motivazione predefinita. “Procedere subordinatamente a ulteriori verifiche” è bloccato per pratiche vietate e casi non classificabili; non è un’autorizzazione a un impiego reale. La simulazione deve essere terminata o arrestata prima della decisione.

## Registro, report e reset

`AuditTrail` registra in ordine progressivo azioni effettive e ID di valutazione: apertura/condizioni, schede revisionate, evidenze, criticità individuate distinte da quelle potenziali, piani, supervisione, fasi e decisione/motivo. Operazioni senza cambiamenti non creano eventi fittizi. Modificare la valutazione rende da riesaminare una decisione precedente, conservandone la traccia storica.

**Engineering Responsibility Report — Simulazione didattica**: riepilogo corrente, archivi separati, condizioni, stato dei requisiti e audit. Esportazione JSON mediante Blob locale, nessuna trasmissione. Copie indipendenti dello stato. Reset completo elimina archivi, decisioni e registro e ricrea il preset HR; uscire e rientrare ricrea la sessione. Nessun LocalStorage.

## Fonti normative ufficiali — consultazione 15 dicembre 2026

Il [Service Desk della Commissione](https://ai-act-service-desk.ec.europa.eu/en) dichiara di riprodurre il consolidato **27 luglio 2026**, con modifiche del [regolamento (UE) 2026/1744](https://eur-lex.europa.eu/eli/reg/2026/1744/oj). Il [testo EUR-Lex 2024/1689](https://eur-lex.europa.eu/eli/reg/2024/1689) e il consolidato diretto hanno opposto una verifica automatica anti-bot: non si dichiara un esame integrale diretto della Gazzetta ufficiale né l’assenza certificata di ogni modifica successiva.

Riferimenti consultati sul Service Desk:

- [Art. 3](https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-3): definizioni; [art. 5](https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-5): condizioni dei divieti; [art. 6](https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-6): alto rischio e deroghe, allegati I/III.
- [Art. 9](https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-9), [10](https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-10), [11](https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-11), [12](https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-12), [13](https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-13), [14](https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-14), [15](https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-15): requisiti, non verificati da un semplice report didattico.
- [Art. 16](https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-16) e [26](https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-26): ruoli; [50](https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-50): trasparenza; [4](https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-4): Literacy nel testo modificato, senza garantire livelli individuali.
- [Art. 53](https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-53), [55](https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-55), [56](https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-56), [57](https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-57), [95](https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-95), [99](https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-99): GPAI, codici, sandbox, sanzioni; nessuna immunità automatica.
- [Art. 113](https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-113) e [111](https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-111): applicazione e regimi transitori. Riepilogo distinto dall’entrata in vigore: AI Act 1 agosto 2024; applicazione generale 2 agosto 2026; alto rischio allegato III, sezioni 1–3 capo III salvo art. 6(5), 2 dicembre 2027; percorso allegato I, 2 agosto 2028. I sistemi preesistenti hanno condizioni specifiche, non un rinvio indistinto.

La [panoramica Commissione AI Act](https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai) riscontra il quadro aggiornato. Il [Consiglio, 21 ottobre 2026](https://www.consilium.europa.eu/en/press/press-releases/2026/10/21/digital-rulebook-council-agrees-position-to-simplify-data-protection-privacy-and-cyber-reporting-rules/) distingue il percorso legislativo Digital Omnibus su dati/GDPR dall’atto AI già adottato. Non si trasformano proposte e mandati negoziali in norme vigenti.

Fonti etiche: [Ethics Guidelines, 8 aprile 2019](https://digital-strategy.ec.europa.eu/en/library/ethics-guidelines-trustworthy-ai) e [ALTAI, 17 luglio 2020](https://digital-strategy.ec.europa.eu/en/library/assessment-list-trustworthy-artificial-intelligence-altai-self-assessment). Adattamento ridotto, non riproduzione integrale dello strumento ufficiale.

## Appunti e limiti interpretativi

Capitoli 1–2: responsabilità, dignità, etica/morale ed eudaimonia; 4 e 6: esplicabilità e controllo delegato; 9: governance; 11: cura e fiorimento; 12: schemi riduttivi e trinità; 13: nichilismo; 18: norme e strumenti etici. I riferimenti precisi e le lacune sono in [COURSE_COVERAGE.md](COURSE_COVERAGE.md). Le posizioni del corso non sono presentate come risultati sperimentali né usate per aggiornare il diritto. La frase conclusiva del progetto è esplicitamente una sintesi originale, non una citazione della docente.

Il modello non copre tutti i divieti, casi di alto rischio, deroghe, standard, regimi settoriali o adempimenti. Le evidenze fittizie non convalidano un requisito. Restano necessari revisione della docente, approfondimenti giuridici e prova in aula.

## Copione di circa 90 secondi

1. **0–20 s:** preset HR, finalità, alto rischio e obblighi; mostrare che il nome del settore non basta.
2. **20–45 s:** tab 02, aprire il primo requisito, esaminare la scheda e predisporre un piano: la criticità resta aperta. Ricordare che non esiste un punteggio etico.
3. **45–65 s:** avviare HITL, rifiutare una proposta, arrestare e mostrare il blocco fino a ripristino.
4. **65–90 s:** tab 03, fase di validazione, scegliere “Riprogettare” e una motivazione, registrare e leggere il report. Concludere con la sintesi originale. Il controesempio vietato e gli approfondimenti restano per le domande.

## Verifiche

Il modello Ethics dispone di 21 test; la suite completa e i controlli browser della revisione sono riportati in [VERIFICA.md](VERIFICA.md). Comando: `node --test tests/*.test.mjs`. Moduli separati in `src/labs/ethics-governance/`: scenari, legal, classifier, requirements, assessment, oversight, audit, lifecycle, state, content, view, controller e CSS. Nessuna dipendenza runtime esterna.
