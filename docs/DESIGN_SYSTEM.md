# Design system

Token condivisi in src/styles/tokens.css: blu notte per struttura e titoli, bianco e ardesia per superfici/testo, verde petrolio per azioni e risultati. Font di sistema locali; nessun gradiente, volto AI o animazione decorativa.

Homepage con cinque card generate dal registry. Ogni laboratorio apre direttamente domanda, spiegazione breve e interazione. Pattern condiviso in src/core/experiment.js; Agency conserva la superficie SVG e i controlli originali. Stili compatti in src/styles/experiments.css e stili geometrici locali.

Nessun menu di esperimenti, timer o presentazione sequenziale. Scorrimento consentito e dettagli tecnici facoltativi per tabelle e descrizioni equivalenti. Grafici con forme, etichette e segnali di errore, senza affidarsi al solo colore. I punti del profilo sono leggibili come testo.

Focus visibile, skip link, navigazione mobile esplicita, controlli nativi con nomi accessibili e rispetto di prefers-reduced-motion. La rettifica ripristina il focus sul controllo ricreato. Verifiche effettive e limiti in VERIFICA.md.
