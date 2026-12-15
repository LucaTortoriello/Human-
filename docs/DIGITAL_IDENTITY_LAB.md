# Digital Identity Lab — La persona oltre il profilo

## Obiettivo e perimetro

Domanda guida: **Quanto può conoscere di noi una macchina senza conoscere realmente chi siamo?** Si distinguono identità personale, tracce, inferenze, scelta economica e modello dinamico. La persona non coincide con la sua rappresentazione.

P-001/P-002, attività, domini `.invalid`, prezzi, osservazioni e record sanitari sono interamente fittizi. Nessun accesso a posizione, contatti, sensori o informazioni del dispositivo, nessun servizio remoto, cookie pubblicitario, analytics, backend o LocalStorage. Il sito non registra la navigazione reale: solo i pulsanti dell’esperimento creano eventi sintetici, con orario simulato. Tutto resta nella memoria della pagina.

L’implementazione non è un Digital Twin clinico, una piattaforma pubblicitaria reale o uno strumento di conformità. Non formula diagnosi, terapie, previsioni di salute, punteggi morali o valutazioni psicologiche. Ethics & Governance rimane placeholder.

## A — Costruire il profilo

### Eventi e livelli di rappresentazione

La scheda dichiarata contiene il codice P-001, una fascia fittizia 20–29 e il percorso “Demo”, tutti dati predefiniti. I pulsanti generano sette attività: lettura tecnologica, contenuti sportivi, voli, cataloghi commerciali, itinerari turistici, corsi e servizi digitali.

`createEvent(attività, sequenza, eleggibilità)` produce ID `EV-001…`, categoria, timestamp `T+005 min…`, tipo di interazione e fonte dimostrativa, oltre a persona e attività di origine. Ogni evento registrato incrementa il tempo convenzionale di cinque minuti; non si usa l’orologio reale. Eliminarne uno non rinumera gli altri. I domini `.invalid` sono etichette: non si aprono siti o risorse di rete.

Tre livelli visibili:

1. **Dichiarato:** scheda fittizia e rettifiche attribuite a P-001.
2. **Osservato nella simulazione:** eventi sintetici del registro, senza conoscere le motivazioni.
3. **Inferito:** punteggi convenzionali prodotti dalla regola, non interessi reali accertati.

La quantità di dati è il numero effettivo di record presenti, con distinzione degli eventi eleggibili. Non si inventano dimensioni in byte o prezzi del singolo dato.

### Motore deterministico

Ordine delle dimensioni: Tecnologia, Sport, Viaggi, Acquisti, Studio.

| Attività | Tecnologia | Sport | Viaggi | Acquisti | Studio |
| --- | --- | --- | --- | --- | --- |
| Tecnologia | 3 | 0 | 0 | 0 | 1 |
| Sport | 0 | 3 | 0 | 0 | 0 |
| Voli | 0 | 0 | 4 | 1 | 0 |
| Catalogo | 0 | 0 | 0 | 3 | 0 |
| Itinerari | 0 | 1 | 3 | 0 | 0 |
| Corsi | 1 | 0 | 0 | 0 | 4 |
| Servizi | 1 | 0 | 0 | 1 | 0 |

```text
rawScore_j = Σ w(attività_e, j), per gli eventi eleggibili ancora presenti
score_j    = 0 se la rettifica esclude j, altrimenti rawScore_j
```

I pesi sono scelte illustrative, mai probabilità calibrate, previsioni o indici psicologici. Formula e contributi per evento sono consultabili. Il grafico mostra i punteggi e ha una tabella equivalente con valori prima/dopo rettifica.

Quando la personalizzazione è attiva, l’annuncio fittizio corrisponde al massimo punteggio positivo; in parità prevale l’ordine delle dimensioni sopra. Nessun punteggio positivo → nessun annuncio personalizzato. Il catalogo degli annunci è statico, senza aste, invii, prezzi di vendita o ottimizzazione dell’engagement.

### Controlli e uso delle tracce

All’avvio la raccolta **sintetica** è disponibile, ma non c’è una modalità di accesso scelta e la profilazione è spenta. La casella di attivazione è vuota: selezionarla sceglie esplicitamente l’accesso personalizzato del personaggio, non acquisisce un consenso per trattare dati reali dell’utente.

- Interrompere la raccolta impedisce davvero di creare nuovi eventi; conserva le tracce e il profilo precedenti.
- Disattivare la profilazione o scegliere una modalità senza di essa congela lo storico e impedisce aggiornamenti con nuove attività. Le nuove tracce, se la raccolta sintetica è attiva, sono marcate **non eleggibili**.
- Riattivare la profilazione non rende retroattivamente eleggibili quelle tracce. Il profilo usa solo gli eventi che erano eleggibili al momento della creazione.
- Eliminare un evento ricalcola il profilo dagli eleggibili rimasti, anche se la profilazione è ferma: è una rettifica/cancellazione dello storico, non un aggiornamento da nuovi comportamenti.
- Correggere un’inferenza imposta la dimensione a zero senza cancellare la traccia; la rettifica è reversibile. È attribuita a P-001, non un’autodichiarazione dell’utente reale.
- Cancellare tracce e profilo elimina registro, inferenze, rettifiche e sequenza; revoca la scelta e ferma anche la raccolta. Non modifica il Twin, che è un esperimento indipendente. Reset completo ripristina invece tutto il laboratorio.

Il preset aggiunge Tecnologia, Voli, Itinerari, Corsi senza cambiare preferenze. Se creati con profilazione attiva e registro inizialmente vuoto, i punteggi sono `[4,1,7,1,5]`: valori calcolati dalla formula. Se la profilazione è spenta, gli stessi eventi non generano interessi.

Un esempio confronta una ricerca voli di P-001 per sé e di P-002 per un’altra persona: tracce e contributi possono coincidere, motivazioni no. Il programma non deduce quale motivazione sia vera.

## B — Privacy, monetizzazione e Pay or Consent

La piattaforma “Spazio Demo” presenta tre opzioni con pari evidenza e nessuna selezione iniziale:

| Modalità | Prezzo inventato | Dati del modello | Pubblicità |
| --- | --- | --- | --- |
| Gratuita personalizzata | 0 € | Tracce eleggibili e interessi | Dal profilo, solo mentre attivo |
| Abbonamento | 5,50 €/mese | ID e stato di accesso fittizi | Nessuna |
| Gratuita contestuale | 0 € | Tema della pagina scelto | Dal tema, indipendente dallo storico |

Non ci sono pagamenti o servizi reali. Il prezzo non deriva da un’offerta esistente. La tabella dinamica mostra scelta, finalità, dati, stato effettivo della profilazione, pubblicità e implicazioni. Disattivarla manualmente può lasciare selezionata la modalità personalizzata, ma il pannello segnala **profilazione ferma** e non seleziona annunci personali. Revocare azzera la scelta, non il registro.

Le due prospettive del corso — dato come espressione della dignità e come risorsa valorizzabile — sono poste in relazione con sostenibilità, accessibilità, libertà della scelta ed equità. Nessuna opzione riceve un punteggio morale. Le tre opzioni didattiche non certificano la validità di un consenso né la liceità di un modello Pay or Consent concreto.

## C — Digital Twin concettuale

### Dati e aggiornamento

Serie deterministica di 14 giorni G0–G13, con minuti di attività, ore di riposo e passi simulati. Riposo G4 e passi G6 sono `null`. Il modello parte da G0; il pulsante avanza un giorno. Non esiste un flusso reale o un avanzamento autonomo.

Dato l’ultimo giorno ricevuto `t`, per ogni variabile `v`:

```text
finestra = osservazioni ricevute nei giorni t−2, t−1, t
validi_v = valori finiti della variabile v nella finestra
media_v  = somma(validi_v) / numerosità(validi_v)
```

Ogni variabile ha un denominatore distinto. Nessun valore valido → `null`, mostrato come non disponibile; mai zero o NaN sostitutivi. Nel preset G4, l’attività è `(20+60+35)/3 ≈ 38,3 min`, il riposo `(8+7,5)/2 = 7,75 ore`, i passi `(2800+8000+4500)/3 = 5100`. Non sono valutazioni dello stato di salute.

Con flusso interrotto, avanzare cambia il giorno corrente ma non aggiunge osservazioni: media e data dell’ultimo aggiornamento rimangono ferme e lo stato diventa **non aggiornato**. Riattivare il flusso acquisisce solo al prossimo avanzamento; non recupera i giorni persi. Il grafico non collega con linee giorni senza osservazioni. La tabella distingue osservazione non ricevuta, singolo campo mancante e stima disponibile.

La catena Persona → Acquisizione → Modello → Aggiornamento → Output → Interpretazione umana è uno schema, con descrizione testuale equivalente. Motivazioni, contesto, qualità del riposo e altre dimensioni non osservate restano fuori. Una media aggiornata non replica una persona: il rapporto mappa/territorio e la distinzione suggerire/prescrivere sono collegamenti filosofici, non capacità sanitarie implementate.

## Governance: trasformazioni effettive

Sei record sanitari sintetici con ID/nomi inventati, fasce di età, zone D1–D4, giorni fittizi e variabili dimostrative. Le trasformazioni non mutano l’origine:

1. **Diretta:** mostra tutte le colonne, con identificativi esplicitamente fittizi.
2. **Pseudonimizzata:** sostituisce ID/nome con PS-01…PS-06; restituisce separatamente `{data, mapping}`. La corrispondenza è consultabile in un pannello distinto. È nello stesso browser: non implementa una segregazione di sicurezza reale.
3. **Generalizzata:** rimuove ID, nome, zona, giorno e riposo; amplia le fasce 20–29/30–39 a 20–39, 60–69 a 60–79; attività in intervalli di 20 minuti e passi nelle fasce 0–4999/5000–9999.
4. **Aggregata:** raggruppa nelle fasce ampie; calcola numerosità e medie su valori finiti, con denominatore per variabile. Per i quattro record 20–39: attività media 35 min, riposo medio 7 ore su 3 valori, passi medi 4500 su 4.

Nessuna vista viene chiamata automaticamente anonima. La combinazione di fascia, zona e giorno può essere identificativa in un dataset reale; anche piccoli aggregati richiedono attenzione. Sostituzione degli identificativi, generalizzazione e aggregazione **non dimostrano anonimizzazione o conformità**. I dati pseudonimizzati riferibili a persone reali restano personali: la tabella di corrispondenza rende visibile il motivo nel nostro esempio.

Due scenari EHDS mostrano finalità, accesso, minimizzazione e responsabilità differenti: assistenza della persona (primario) e finalità autorizzate quali ricerca/salute pubblica (secondario). Non si autorizzano accessi reali né si simula una procedura legale completa. Il riferimento al Data Lab distingue uso dei dati sintetici per studi in silico/3R dalla media mobile del Twin.

## Fonti normative: stato della verifica al 15 dicembre 2026

**Verifica parziale e delimitata:** consultate fonti ufficiali Commissione/EDPB, il PDF dell’Opinion e corrigendum EDPB, e gli estratti indicizzati EUR-Lex. I tentativi di aprire i testi integrali EUR-Lex hanno restituito il controllo JavaScript/anti-bot. **Verifica integrale articolo per articolo non eseguita**, né ricognizione completa di tutte le disposizioni nazionali/attuative. La UI dichiara questo limite. Nessuna schermata è consulenza giuridica o attestazione di conformità.

- **GDPR, Reg. (UE) 2016/679:** entrata in vigore **24 maggio 2016**, applicazione **25 maggio 2018**, riscontrate su [EDPB, Legal Framework](https://www.edpb.europa.eu/about-edpb/legal-framework_en) e [Commissione, quadro della protezione dei dati](https://commission.europa.eu/law/law-topic/data-protection/legal-framework-eu-data-protection_en). [Testo ufficiale EUR-Lex](https://eur-lex.europa.eu/eli/reg/2016/679): accesso integrale bloccato. Per la pseudonimizzazione consultata anche [EDPB, comunicazione del 17 gennaio 2025](https://www.edpb.europa.eu/news/edpb-adopts-pseudonymisation-guidelines-and-paves-the-way-to-improve-cooperation-with_en): la riconducibilità tramite informazioni aggiuntive impedisce di confonderla con anonimizzazione. Non si presenta la consultazione delle linee guida come un audit del dataset.
- **Decisioni automatizzate:** gli estratti ufficiali dell’art. 22 riguardano decisioni unicamente automatizzate con effetti giuridici o analogamente significativi, con condizioni, eccezioni e garanzie; non ogni output software. [EUR-Lex, estratto del regolamento](https://eur-lex.europa.eu/legal-content/EN/TXT/?qid=1772981449498&uri=CELEX%3A32016R0679). La scheda è descrittiva e non determina l’applicabilità a casi reali.
- **DGA, Reg. (UE) 2022/868:** in vigore **23 giugno 2022**, applicabile **24 settembre 2023**, riscontrati su [Commissione, Data Governance Act](https://digital-strategy.ec.europa.eu/en/policies/data-governance-act) e [comunicazione sull’applicazione](https://digital-strategy.ec.europa.eu/en/news/european-strategy-data-data-governance-act-becomes-applicable). Gli estratti degli artt. 37–38 indicano disposizioni transitorie, tra cui il termine 24 settembre 2025 per gli intermediari già attivi al 23 giugno 2022. [Testo ufficiale](https://eur-lex.europa.eu/eli/reg/2022/868), accesso integrale bloccato. L’altruismo è condivisione volontaria per interesse generale, con consenso/permesso secondo il tipo di dati; non coincide con il riuso EHDS. [Sintesi ufficiale EUR-Lex disponibile negli estratti](https://eur-lex.europa.eu/legal-content/EN/LSU/?uri=CELEX%3A32022R0868).
- **EHDS, Reg. (UE) 2025/327:** [testo ufficiale](https://eur-lex.europa.eu/eli/reg/2025/327/oj/eng), accesso integrale bloccato. La [Commissione, pagina EHDS](https://health.ec.europa.eu/ehealth-digital-health-and-care/european-health-data-space-regulation-ehds_en) riscontra **26 marzo 2025** come entrata in vigore; il calendario generale indica **26 marzo 2027**, fasi principali **2029/2031** e specifiche disposizioni nel **2035**. Entrata in vigore non significa piena operatività nel 2026. Non si afferma che ogni disposizione si applichi nella stessa data.
- Per l’uso secondario, la [presentazione ufficiale Commissione, “EHDS in a Nutshell”, slide 10](https://health.ec.europa.eu/document/download/35765914-903c-4f22-9171-50f8838e1401_en?filename=ncd_20250624_co04_en.pdf) distingue finalità, condizioni, accessi autorizzati e garanzie; il consenso non è la base dell’accesso da parte degli organismi previsti. Il riuso non è un’adesione altruistica automaticamente fondata sul consenso. La demo non implementa permessi, ambienti sicuri o diritti/deroghe previsti dalle norme.
- **Pay or Consent:** [EDPB Opinion 08/2024, adottata 17 aprile 2024](https://www.edpb.europa.eu/documents/opinion-of-the-board-art-64/opinion-082024-on-valid-consent-in-the-context-of-consent-or_en), [PDF consultato](https://www.edpb.europa.eu/system/files/documents/2024-04/edpb_opinion_202408_consentorpay_en.pdf) e [corrigendum](https://www.edpb.europa.eu/system/files/documents/2024-10/corrigendum-to-edpb-opinion-08_2024_en.pdf). Ambito: consenso alla pubblicità comportamentale delle grandi piattaforme online. Richiama scelta effettiva e alternative senza pubblicità comportamentale; non è un divieto o un’autorizzazione generale per ogni modello. Le tre opzioni del prototipo non certificano un consenso valido e non coprono l’intero quadro giuridico.

## Collegamenti al corso, fonti scientifiche e schede sociali

Appunti locali, versione ottobre 2026, consultati il **15 dicembre 2026** senza modificarli né distribuirli. Testi rielaborati, non affermazioni validate dalla docente sul prototipo.

| Appunti | Collegamento |
| --- | --- |
| Cap. 9 | Governance sanitaria, dati sintetici, uso primario/secondario, 3R |
| Cap. 10 | Scala del modello e mappa/territorio |
| Cap. 11 | Dignità, autonomia e Human Flourishing oltre la prestazione |
| §16.3 e §16.5 | Opacità dei sistemi e limiti del Digital Twin |
| Cap. 17 | Profilazione, sorveglianza, lavoro, microtargeting, monetizzazione e altruismo |

- Zuboff (2019), [*The Age of Surveillance Capitalism*, scheda dell’editore](https://www.hachettebookgroup.com/titles/shoshana-zuboff/the-age-of-surveillance-capitalism/9781610395700/?lens=publicaffairs): riferimento critico alla valorizzazione delle tracce, non prova empirica prodotta dal laboratorio.
- Pasquale (2015), [*The Black Box Society*, scheda bibliografica](https://books.google.com/books/about/The_Black_Box_Society.html?id=TumaBQAAQBAJ): riferimento degli appunti alle asimmetrie informative; i nostri pesi espliciti non riproducono l’intera analisi sociale.
- Jones, Snider, Nassehi, Yon e Hicks (2020), [*Characterising the Digital Twin: A systematic literature review*](https://www.sciencedirect.com/science/article/pii/S1755581720300110), CIRP Journal of Manufacturing Science and Technology 29, 36–52, DOI 10.1016/j.cirpj.2020.02.002. Riferimento sul rapporto fra entità, modelli e flussi: la nostra media mobile è una semplificazione concettuale, non un’implementazione completa o validata della letteratura.
- Per COMPAS, riscontrati gli estratti della [sentenza ufficiale *State v. Loomis*, Wisconsin Supreme Court, 2016, caso 2015AP157-CR](https://www.wicourts.gov/sc/opinion/DisplayDocument.pdf?content=pdf&seqNo=171690). La corte discute limiti e uso insieme ad altri fattori: non si riproduce l’affermazione semplificata degli appunti come se la pena fosse stata decisa soltanto dall’algoritmo.

Le sei schede secondarie coprono biometria/sorveglianza, COMPAS, lavoro, microtargeting politico, protezione dei dati e decisioni automatizzate. Ognuna separa applicazione, beneficio potenziale, rischio e responsabilità umana. Non implementano riconoscimento biometrico, sorveglianza, valutazione di recidiva o targeting politico. Non si generalizza che ogni fotografia costituisca dato biometrico particolare o che ogni automazione ricada nell’art. 22.

Il richiamo agli studi in silico e alle 3R rinvia alle fonti del Data Lab: il possibile sostegno alla ricerca non è garantito dalla natura sintetica del dato e non valida il nostro Twin. Suggerire una rappresentazione non significa prescrivere azioni sulla persona.

## Architettura e flussi

| Modulo in `src/labs/digital-identity/` | Responsabilità |
| --- | --- |
| `data.js` | Attività, pesi, generatore di eventi e sei record sintetici |
| `profiling.js` | Somme, rettifiche e selezione esplicita degli annunci |
| `preferences.js` | Tre modalità, attivazione/disattivazione e revoca |
| `twin.js` | Serie deterministica, flusso, media mobile e reset |
| `transformations.js` | Pseudonimizzazione/mappa, generalizzazione e aggregazione |
| `session.js` | Stato in memoria, invarianti dei flussi e reset completo |
| `content.js` | Schede teoriche, sociali e scenari di governance |
| `view.js` / `charts.js` | Markup semantico, grafici SVG e testi equivalenti |
| `controller.js` | Eventi, calcolo, aggiornamenti DOM e cleanup |
| `styles.css` / `index.js` | Design locale, metadati e hook render/mount |

Flusso A/B: attività → eventuale evento → registro → filtro eleggibilità → somma/rettifica → profilo → eventuale annuncio. Preferenze determinano eleggibilità dei nuovi eventi e uso pubblicitario; la raccolta ha un interruttore distinto. Flusso C: orologio simulato → eventuale osservazione → finestra di valori disponibili → media → lettura umana. Governance trasforma una copia del dataset sanitario, senza passarlo al motore pubblicitario.

La matematica non importa il DOM. I valori dinamici usano `textContent` e API DOM/SVG; nessun input libero dell’utente. Il controller restituisce il cleanup `AbortController.abort()`. Nessun timer, persistenza o azione in background. Cambio route e rientro ripristinano il preset senza interferire con le sessioni dei laboratori precedenti.

Tre tab con frecce/Home/End, etichette, stato selezionato, focus visibile, tabelle scorribili da tastiera, SVG descritti e equivalenti tabellari. Dopo eliminazione il focus va al titolo del registro; dopo rettifica rimane sul controllo ricreato. Non si dichiara certificazione di accessibilità.

## Copione da circa 90 secondi

| Tempo | Azione | Messaggio |
| --- | --- | --- |
| 0–10 s | Mostrare i tre livelli e attivare esplicitamente la profilazione di P-001 | Non è il consenso dell’utente reale: il soggetto è fittizio. |
| 10–30 s | Aggiungere quattro tracce demo; osservare formula/annuncio e rettificare un interesse | La regola inferisce; non conosce la motivazione. |
| 30–50 s | Aprire B, scegliere contestuale o abbonamento | Il motore pubblicitario si ferma; storico e cancellazione sono distinti. |
| 50–70 s | Aprire C, preset G4, fermare flusso e avanzare | La media resta ferma, il modello diventa obsoleto. |
| 70–85 s | Aprire governance, passare da diretti a pseudonimi e generalizzati | Cambiano davvero le colonne; non è anonimato garantito. |
| 85–90 s | Conclusione | La persona eccede il profilo; finalità e responsabilità restano umane. |

EHDS, aggregazione e schede sociali possono essere approfonditi fuori dal percorso breve. Provare il copione sul dispositivo di presentazione.

## Test e verifiche

```sh
node --test tests/*.test.mjs
```

Con Node 26.8.2: **52 test passati**, 16 Digital Identity e 36 di regressione. Eventi deterministici, pesi/contributi, eliminazione, rettifica, raccolta/profilazione ferme, preferenze/revoca, eleggibilità non retroattiva, annuncio contestuale, cancellazione, aggiornamento Twin, dati mancanti, pseudonimi/mappa, generalizzazione, aggregati e reset. I test verificano il codice, non anonimizzazione o conformità.

Verifiche browser e limiti residui in `VERIFICA.md`. Touch fisico, screen reader, Safari/Firefox, zoom manuale 200%, disconnessione fisica di Internet e audit giuridico completo non eseguiti.
