# Presentation Mode — HUMAN+

## Avvio

Avviare dalla radice del repository:

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Aprire `http://127.0.0.1:8000/#/presentation`, oppure usare **Presentation Mode** nella homepage o nel menu laterale. **Explore Mode** conserva homepage, cinque laboratori completi, esperimenti, fonti, limiti, mappa dei 18 capitoli e 71 approfondimenti. Nessun servizio remoto, build o pacchetto da installare; il server locale funziona anche senza Internet. Non aprire i moduli con `file://`.

## Percorso e controlli

Sette tappe, identificate nel frammento URL: `#/presentation`, poi `?step=agency`, `data`, `intelligence`, `identity`, `governance`, `conclusion`. Parametri non validi mostrano la pagina di recupero Explore. Reload e cronologia nativa restano disponibili.

La copertina riporta titolo, corso, università, docente, autore e principio guida. Il diagramma ordinato Agire → Conoscere → Comprendere → Relazionarsi → Decidere è concettuale, non un grafico di dati. **Inizia la presentazione** avvia esplicitamente il timer e apre le due brevi schede introduttive; il secondo uso del pulsante, o Avanti, conduce al primo laboratorio. Non si verifica un avanzamento automatico.

| Controllo | Effetto |
| --- | --- |
| Avanti / Indietro, oppure nome della tappa | Navigazione manuale; processo precedente interrotto e preset della destinazione ricreato |
| Pulsanti dei momenti | Mostrano una selezione delle vere interazioni del laboratorio; conservano i risultati della tappa ma arrestano processi attivi |
| Avvia timer / Pausa / Riprendi | Cronometro complessivo basato sul tempo monotono, distinto da durata e metriche degli esperimenti |
| Ripristina tappa | Distrugge la sessione del laboratorio e la ricrea al preset; conserva il tempo complessivo |
| Reset presentazione | Torna alla copertina, azzera il timer e richiede un nuovo avvio esplicito |
| Interrompi simulazione | Stop effettivo di Agency e Governance; in Identity ferma raccolta, profilazione e flusso Twin conservando lo storico. Mostrato solo nelle tre tappe con flussi controllabili; Data e Intelligence non hanno processi autonomi |
| Schermo intero | Fullscreen API, se disponibile; un rifiuto mantiene utilizzabile la finestra e mostra un messaggio |
| Explore Mode / Esci | Modalità completa del laboratorio corrente / homepage; timer in pausa, cleanup e uscita da fullscreen |

Timer e progresso sono distinti: la barra indica la tappa, non la percentuale di tempo usato. I tempi previsti sono 60/90/90/90/90/90/60 secondi, totale **570 secondi = 9:30**. Raggiungere 9:30 o superare 10:00 mostra un avviso testuale, senza cambiare tappa, fermare una decisione o imporre l’uscita. Il presentatore resta responsabile del rispetto del limite.

### Tastiera ed Escape

- Freccia destra / Page Down: avanti. Freccia sinistra / Page Up: indietro, **solo fuori dai controlli**.
- Le scorciatoie sono ignorate su pulsanti, link, slider, input, select, summary, elementi modificabili, tab e area SVG focalizzabile. Le frecce mantengono quindi le funzioni native e motorie.
- Tab/Shift+Tab, Invio e Spazio conservano il comportamento nativo dei controlli.
- Escape arresta la simulazione senza cambiare tappa. Con un dialogo aperto lascia la chiusura al browser. In fullscreen ne consente l’uscita; anche `fullscreenchange` arresta i processi, coprendo i browser che consumano il tasto prima di consegnarlo alla pagina.
- Nascondere la scheda mette il timer in pausa e arresta i processi attivi. Ripresa esplicita, senza recuperare automaticamente il tempo o gli eventi non eseguiti.

## Preset e politica dello stato

| Tappa | Preset all’ingresso | Interazioni selezionate |
| --- | --- | --- |
| Human Agency | Manuale, intensità 60%, risultati locali vuoti | Tre modalità, avvio/stop, percorso reale, deviazione/uscite/correzione; confronto delle prove completate comprimibile |
| Data | Matricola, 2 rari nel training, quota riferimento 25%, generazione 0 | Rappresentazioni; k-NN e riequilibrio a 80 rari; dieci generazioni effettive del modello categorico, seed 137 |
| Intelligence | Scenario ambientale, contesto chiuso, Black Box, scelte testuali vuote | Note contestuali; stessa formula Black/White Box; due messaggi Toy Story predefiniti e origine rivelabile |
| Digital Identity | Nessuna scelta di accesso, profilazione spenta, registro vuoto, Twin G0 | Profilazione scelta esplicitamente, attività sintetiche e inferenze, disattivazione; Twin e interruzione del flusso |
| Ethics & Governance | Caso HR, VAL-001, checklist non esaminata, HITL pronto | Rischio, due schede di requisiti, supervisione con stop/ripristino e decisione motivata |

Tornare a una tappa precedente **ricrea il preset**, anche usando la cronologia. I momenti all’interno della stessa tappa conservano lo stato; una modalità Agency diversa conserva i risultati completati nella sessione della tappa. Una prova parziale non diventa un risultato completato.

La sessione Agency di presentazione è isolata da quella Explore: visitare o ripristinare la demo non cancella i risultati Explore. Gli altri laboratori restano locali al mount come prima. Il timer complessivo sopravvive ai cambi di tappa nella stessa pagina, escludendo il passaggio fra viste; uscendo si mette in pausa e può essere ripreso esplicitamente al rientro. Ricaricare la pagina ricrea il timer a zero. Nessun LocalStorage o salvataggio automatico.

I parametri matematici non sono cambiati. Nessun risultato è sostituito da numeri narrativi. Profili, dati e scenari restano sintetici; il k-NN, la ricorsione categorica, i punteggi, le medie e le regole giuridiche dimostrative sono quelli della modalità completa.

Il grafico della ricorsione focalizza le due categorie rare R1/R2 con **frequenze sul totale dei 200 record**, senza rinormalizzare il sottogruppo. La scala percentuale esplicita si adatta al massimo mostrato, arrotondato per eccesso a intervalli di 5 punti percentuali con minimo 5%. Gli otto conteggi completi restano nella tabella apribile; la modalità Explore mantiene il grafico completo.

## Copione tecnico di 9 minuti e 30 secondi

| Tempo complessivo | Tappa e azioni | Messaggio da esporre |
| --- | --- | --- |
| 0:00–1:00 | Copertina, Inizia; cinque dimensioni e schede introduttive | Transizione è un passaggio tecnico; trasformazione coinvolge pratiche, relazioni e capacità. Finalità: Human Flourishing. |
| 1:00–2:30 | Agency: breve tentativo manuale e stop; automatica (5 s); assistita, gesto e correzione; leggere solo metriche essenziali | La precisione non dimostra lo sviluppo delle capacità. Una prova breve non è un protocollo di apprendimento. |
| 2:30–4:00 | Data: selezionare un dato; Casi rari, osservare il preset, Riequilibra; Dieci generazioni, Genera 10 | I valori cambiano perché il codice ricalcola. Il dato seleziona; aggregati e modelli non esauriscono il fenomeno. |
| 4:00–5:30 | Intelligence: 38 > 30, rivelare una o due note; Black/White Box; Due messaggi, scelta e rivelazione | Contesto e giustificazione sono diversi dalla plausibilità dell’output. Entrambi i testi Toy Story sono predefiniti. |
| 5:30–7:00 | Identity: attivare profilazione del personaggio, Aggiungi 4 tracce, poi disattivare; Twin, preset G4, Interrompi flusso e Avanza | Il profilo descrive aspetti; la persona non coincide con esso. Il modello diventa obsoleto senza nuovi dati. |
| 7:00–8:30 | Governance: alto rischio HR; esaminare una bozza e predisporre un piano; HITL, rifiuto e stop; Decisione motivata, “Riprogettare”, motivo e registra | Checklist ridotta e misura predisposta non sono conformità. La delega operativa non trasferisce responsabilità morale. |
| 8:30–9:30 | Conclusione: cinque impegni, sintesi originale; proporre accesso ai laboratori e alla mappa per le domande | Chiedersi quale possibilità di fioritura umana la tecnologia contribuisca a creare. |

I tempi sono un copione, non un vincolo imposto dal software. Se un gesto richiede più tempo, arrestarlo e discuterne il limite: non forzare un risultato. Provare prima sul dispositivo e sul proiettore finali. Le frasi di sintesi sono dichiarate originali del progetto, non citazioni della docente.

## Architettura e riuso

`src/presentation/` separa:

- `model.js`: sette tappe, route, navigazione delimitata, clock monotono testabile, politica delle scorciatoie e sessione del timer in memoria.
- `view.js`: copertina, diagramma, cornice editoriale, controlli, limiti e conclusione. I laboratori sono renderizzati dal registry con `{presentation:true}`; il titolo locale diventa H2, lasciando un solo H1 alla tappa.
- `compact.js`: contratto di momenti e ID semantici condivisi con le viste. La selezione preserva componenti e antenati nel DOM, rendendo non visibili le parti fuori dalla demo. Nessuna stringa proveniente dall’utente e nessun `click()` artificiale.
- `controller.js`: monta il laboratorio originale, usa `cleanup.presentation.select/stop/suspend`, gestisce timer, focus nativo, navigazione e fullscreen. Ripristinare richiama il cleanup prima del nuovo mount.
- `styles.css`: cornice da proiettore, tipografia, spazi, controlli persistenti, griglie responsive ed effetti limitati a quelli del design system.

I controller dei cinque laboratori restituiscono ancora una **funzione di cleanup** compatibile con Explore; vi associano l’API facoltativa `presentation`. Per Agency il mount accetta una sessione opzionale e conserva come default quella Explore. Non si duplicano algoritmi o dataset. Le parti omesse restano disponibili in Explore; grafici e risultati della demo mantengono equivalenti testuali o tabelle apribili, senza caricare gli approfondimenti nel percorso principale.

Al cambio di tappa o all’uscita sono cancellati interval del cronometro, timeout, animation frame, pointer capture e listener. Se il timer era in corso, viene ripreso soltanto entrando nella successiva **route valida** della presentazione; una route di errore o Explore lo lascia in pausa. Nessun processo del laboratorio precedente continua a lavorare.

## Verifiche e limiti

**96 test automatici superati**, inclusi tutti gli 84 precedenti e 12 in `tests/presentation.test.mjs`: sequenza, tempi, route valide/non valide, limiti della navigazione, clock, pausa/ripresa/reset, scorciatoie, contratti dei componenti, modalità Explore e limiti nelle viste.

Chrome headless su server locale e sottocartella `/human-plus/`: sette tappe e momenti verificati a **1280×720, 1366×768, 1920×1080**; 21 screenshot delle tappe e ulteriori screenshot dei momenti. Verificate interazioni, valori calcolati, reset, isolamento dei risultati Agency Explore, stop, DOM precedente congelato, fullscreen reale, Escape/dialogo, ricaricamento, 71 destinazioni teoriche e reflow a 320/390/768 px. Nessun errore JavaScript o richiesta esterna nei percorsi eseguiti. Dettagli aggiornati in `VERIFICA.md`.

Il layout consente lo scorrimento: tabelle, checklist e contenuti lunghi non vengono compressi in testo illeggibile per entrare tutti in una schermata. Non verificati: proiettore fisico, leggibilità dall’ultima fila, touch fisico, screen reader, Safari/Firefox, zoom manuale del browser al 200% e disconnessione fisica di Internet. Nessuna pubblicazione GitHub Pages eseguita. La matrice resta a 98 voci, con 10 trattamenti parziali e 9 mancanti; introdurre la presentazione non amplia automaticamente la copertura teorica o la verifica normativa.
