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

- Sidebar fissa su desktop, menu espandibile fino a 800 px.
- Griglia a tre colonne, due fino a 1180 px, una fino a 540 px.
- Card con icona, numero, descrizione, stato esplicito e collegamento all’intera superficie.
- Un solo titolo H1 per vista; hero e sezioni con H2, card con H3.
- CTA primarie piene e secondarie con bordo. Nessun controllo fittizio o pulsante disabilitato usato per simulare funzionalità assenti.
- Transizioni di 160 ms limitate a colore, bordo e ombra; disattivate quando è richiesta riduzione del movimento.

## Accessibilità

Link e pulsanti semantici, stato corrente via `aria-current`, pulsante menu con `aria-expanded`, nomi accessibili per i controlli iconici e icone decorative escluse dall’albero accessibile. Lo stato dei laboratori è sempre testuale. Skip link e focus visibile accompagnano la navigazione.

Queste scelte sono una base di accessibilità, non una certificazione. Le future esperienze dovranno includere verifica con tastiera, screen reader, zoom e contrasto delle nuove visualizzazioni. Consultare `VERIFICA.md` per la checklist.
