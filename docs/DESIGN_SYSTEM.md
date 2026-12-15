# Design system

## Direzione visiva

Dashboard di ricerca universitaria, sobria e leggibile. Il blu notte struttura la navigazione, il verde petrolio evidenzia le azioni e il fondo chiaro separa gli spazi di lettura. Nessuna risorsa remota o immagine antropomorfa. Lo schema SVG in apertura è concettuale e decorativo: non rappresenta dati o risultati.

## Token

Fonte: `src/styles/tokens.css`.

| Token | Valore | Uso |
| --- | --- | --- |
| `--color-navy` | `#142a36` | Sidebar, principio guida |
| `--color-teal` | `#146b61` | CTA, link, icone |
| `--color-canvas` | `#f5f7f8` | Fondo applicazione |
| `--color-text` | `#1b303c` | Testo principale |
| `--color-muted` | `#596973` | Testo secondario |
| `--color-border` | `#dce3e6` | Separazione delle superfici |
| `--color-focus` | `#167cbe` | Focus tastiera |

Font di sistema sans-serif per testo e titoli; monospace per identificativi e piccole etichette. Titoli fluidi con `clamp()`, testo ordinario con interlinea 1.6, spaziatura basata su multipli di 4 e 8 px. Raggi di 6, 12 e 18 px; ombre discrete.

## Componenti e adattamento

### Explore e Presentation Mode

Explore mantiene la sidebar e tutte le esperienze. La gerarchia editoriale è affinata con superfici più sobrie, card senza ombre e titoli più leggibili, preservando palette e font di sistema. Un’etichetta esplicita identifica la modalità; homepage e menu consentono l’accesso alla presentazione.

Presentation Mode usa la larghezza della finestra: cornice superiore con tempo e controlli, indice delle sette tappe, progressione di tappa distinta dal cronometro, titolo/domanda, momenti interattivi, limiti sempre espliciti e comandi inferiori. Copertina blu notte, titolo HUMAN+ e diagramma ordinato delle cinque dimensioni; conclusione con cinque impegni e accesso a laboratori/mappa. Le frasi di sintesi sono dichiarate originali.

Fonte degli stili: `src/presentation/styles.css`; gutter fluido 20–80 px, titoli con `clamp()`, testi brevi e griglie affiancate per controlli e risultati. I momenti selezionano i componenti originali tramite ID dichiarati: non sono screenshot. A 1280×720, 1366×768 e 1920×1080 il percorso resta leggibile e scorribile. Non si impongono altezza fissa o overflow nascosto all’intera pagina; a mobile i gruppi si ricompongono. Lo stop è raggiungibile nella barra inferiore anche su viewport stretta.

Il diagramma delle cinque dimensioni è una lista ordinata accessibile, senza dati o misure. I grafici mantengono descrizioni e tabelle equivalenti apribili. Nel ricampionamento, la presentazione focalizza R1/R2 con scala percentuale dichiarata e frequenze originali, mentre tutte le categorie restano nella tabella. Non vengono ritoccati dati per ottenere una scena più incisiva.

Il clock non è un’animazione decorativa: avvio esplicito e tempo aggiornato senza annuncio vocale ogni secondo. Nessun autoavanzamento; niente transizioni di slide o effetti luminosi. Le disclosure native e gli annunci di stato mantengono accessibilità e rispetto di `prefers-reduced-motion`. La verifica su proiettore fisico e con screen reader resta da eseguire.

- Sidebar fissa su desktop, menu espandibile fino a 800 px.
- Griglia a tre colonne, due fino a 1180 px, una fino a 540 px.
- Card con icona, numero, descrizione, stato esplicito e collegamento all’intera superficie.
- Un solo titolo H1 per vista; hero e sezioni con H2, card con H3.
- CTA primarie piene e secondarie con bordo. Nessun controllo fittizio o pulsante disabilitato usato per simulare funzionalità assenti.
- Transizioni di 160 ms limitate a colore, bordo e ombra; disattivate quando è richiesta riduzione del movimento.

## Accessibilità

Link e pulsanti semantici, stato corrente via `aria-current`, pulsante menu con `aria-expanded`, nomi accessibili per i controlli iconici e icone decorative escluse dall’albero accessibile. Lo stato dei laboratori è sempre testuale. Skip link e focus visibile accompagnano la navigazione.

Queste scelte sono una base di accessibilità, non una certificazione. Le future esperienze dovranno includere verifica con tastiera, screen reader, zoom e contrasto delle nuove visualizzazioni. Consultare `VERIFICA.md` per la checklist.

## Human Agency Lab

Gli stili locali in `src/labs/human-agency/styles.css` riutilizzano i token condivisi. Il selettore di modalità è un gruppo di pulsanti con stato `aria-pressed`; lo slider è etichettato come parametro impostato. Il percorso SVG mostra ideale, corridoio e riferimenti numerati. Comando originale tratteggiato e risultato continuo restano distinguibili senza affidarsi soltanto al colore.

Posizione corrente e prossimo riferimento hanno un equivalente testuale; un dettaglio espandibile descrive la curva e le coordinate di tutti i riferimenti. Risultati in tabella semantica, scorribile nel proprio contenitore e accessibile da tastiera. Il feedback di stato è annunciato senza rendere tutte le metriche live, per limitare ripetizioni durante il movimento.

La barra di avvio/stop resta visibile durante lo scorrimento dell’esercizio; Escape è sempre disponibile come interruzione. Il movimento automatico è una parte funzionale del compito, avviata esplicitamente dall’utente e interrompibile, non un’animazione decorativa. Le transizioni CSS restano soggette a `prefers-reduced-motion`.

## Data Lab

Gli stili di `src/labs/data/styles.css` sono limitati ai componenti Data Lab e riutilizzano i token condivisi. Tre tab con `aria-selected` organizzano gli esperimenti, con focus gestito da frecce e Home/End. Le rappresentazioni e gli elementi della relazione triadica sono pulsanti semantici con `aria-pressed`.

Scatter plot con forme diverse per gruppi reali, anelli per predizione e croci per errori; vicini ispezionabili tramite selettore e lista. Il confronto delle distribuzioni usa riferimento chiaro, A tratteggiato e B pieno, con sigle e frequenze scritte. Ogni grafico ha titolo accessibile e tabella equivalente. Le tabelle ampie scorrono nel proprio contenitore, accessibile da tastiera; i risultati sono distinti dai parametri e dalle interpretazioni. Non sono presenti animazioni decorative o generazioni automatiche.

## Intelligence Lab

Stili locali in `src/labs/intelligence/styles.css`, tre tab coerenti con Data Lab, card separate per input/output e contesto. Note con `aria-expanded`, scelte con `aria-pressed` e feedback testuale senza punteggi dell’utente. Diagramma SVG con descrizione accessibile ed equivalente nelle card.

Punteggio tecnico in una superficie blu notte; White Box con formula, pesi, contributi SVG e tabella equivalente. In Black Box tutti i controlli interni e le spiegazioni del modello sono nascosti tramite il contenitore `hidden`. Messaggi come documenti di testo, senza avatar o interfaccia di chat dal vivo. Teoria, timeline e verifica delle fonti sono comprimibili. Reset espliciti e nessuna animazione decorativa.

## Digital Identity Lab

Stili locali in `src/labs/digital-identity/styles.css`, tre tab coerenti con Data e Intelligence. Tre superfici distinguono dichiarato, osservato e inferito; grafico e tabella mostrano punteggi e rettifiche. Modalità economiche con pari evidenza e nessuna preselezione, prezzo sempre dichiarato inventato. Preferenze, stop raccolta e cancellazione hanno effetti distinti e descritti.

Il Twin mostra osservazioni e media mobile con linee distinguibili e tabella equivalente, stato obsoleto testuale e diagramma descritto. Le quattro viste del dataset hanno intestazioni reali aggiornate, con mappa separata espandibile. Governance e teoria restano comprimibili; nessun avatar AI o animazione decorativa. Focus ripristinato dopo rimozione o ricostruzione dei controlli; tabelle ampie con scorrimento proprio.
