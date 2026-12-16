# Architettura

Sito statico HTML5/CSS/ES6, senza build o dipendenze runtime esterne. `index.html` carica token, stili e `src/app.js`. Il router hash gestisce homepage, cinque laboratori e pagina non trovata; query pregresse non aprono approfondimenti. La route /presentation è rimossa.

`src/labs/registry.js` importa i cinque index e definisce ordine, metadati, render e mount. Le viste contengono esclusivamente template editoriali interni. I controller aggiornano i risultati con textContent e API DOM. `src/core/experiment.js` raccoglie il guscio editoriale e i binding con AbortController.

Agency mantiene geometria, motore e campionamento originali; sessione in memoria tra route, reset esplicito, frame annullati e pointer capture rilasciata al cleanup. Dati/k-NN rimangono moduli puri; scatter SVG, forme e tabella forniscono equivalenti accessibili. Intelligence ha un solo scenario a regola esplicita. Identity usa eventi con eleggibilità fissata alla creazione e profilazione additiva; rettifiche azzerano inferenze, nuove attività pertinenti possono rigenerarle. Cancellazione elimina tracce e correzioni, senza cambiare l’interruttore; reset spegne anche profilazione. Ethics usa transizioni pure: ready → review → decided, stop blocca sino a reset.

Nessun timer nella nuova interfaccia. Nessuna persistenza. Le risorse relative funzionano da server locale o sottocartella statica. I vecchi moduli del corso e presentazione sono disponibili solo in full-version.
