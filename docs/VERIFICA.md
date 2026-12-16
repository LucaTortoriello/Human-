# Verifiche — 16 dicembre 2026

## Eseguite

- Backup locale/remoto full-version verificato allo stesso SHA del main iniziale, repository inizialmente pulito. Nessun PDF tracciato rilevato nel backup; nessun appunto locale modificato.
- `node --test tests/*.test.mjs`: 23 test superati. Geometria, controlli manuale/automatico/assistito, campionamento, stop, dataset annidati, test fisso, k-NN, metriche, eleggibilità, rettifica e transizioni della supervisione.
- Chrome headless via DevTools Protocol, server HTTP locale sotto `/human-plus/`: cinque route dirette, un h1 per pagina, risorse relative, nessun overflow a 1280×720, 1366×768, 1920×1080 e 390×844.
- Interazioni browser: automatico Agency completato, stop e reset; riequilibrio Data e ripristino delle metriche; contesto Intelligence e reset; Identity spenta inizialmente, attività escluse, riattivazione senza recupero retroattivo, rettifica/cancellazione/reset; Ethics approva/rifiuta/stop/reset.
- Homepage con cinque card, navigazione tra pagine, cronologia indietro/avanti, focus con Tab. Nessuna eccezione JavaScript, risposta HTTP fallita o richiesta esterna dal sito durante le prove.
- Screenshot delle cinque pagine ai tre viewport in `/tmp/simple-<larghezza>-<id>.png` (artefatti locali non distribuiti).

I test esclusivi di moduli eliminati sono rimossi. Le asserzioni di classificazione sono preservate; il test di rettifica usa direttamente il modello mantenuto. Il conteggio ridotto non confronta la copertura con quella della versione completa.

## Ancora necessarie

- Specifica ufficiale dell’esame: assente dai file del progetto esaminati. Nessuna attestazione di conformità.
- Prova cronometrata con persone, PowerPoint e proiettore finali: 45–60 secondi sono un obiettivo progettuale, non un tempo dimostrato.
- Screen reader, zoom manuale al 200%, dispositivi touch fisici e browser diversi da Chrome.
- Prova con Internet fisicamente disconnessa: le osservazioni di rete confermano l’assenza di richieste esterne del sito nel test, non sostituiscono la verifica sul dispositivo finale.

Nessuna pubblicazione della nuova versione su GitHub Pages.

## Collaudo di release

Ripetuti i 23 test e i controlli funzionali browser. Homepage inclusa a tutte e quattro le risoluzioni. Manuale/assistito verificati con input direzionale e slider 75%. Verificati i cinque link sul server Python già attivo :8000; un secondo avvio fallisce correttamente per porta occupata. Sei screenshot 1920×1080 salvati in docs/presentation-assets/. Nessuna modifica agli algoritmi o ai preset. Pubblicazione Pages bloccata dalla revisione automatica: conferma esplicita richiesta. Dettagli e limiti in FINAL_RELEASE.md.
