# Verifica Agency Firewall

- Stato iniziale pulito su main, commit f5cf3d4. Creato e verificato il branch locale final-release-labs allo stesso SHA prima delle modifiche. full-version non modificato.
- 19 test Node: agente riproducibile, precedenza BLOCK/REVIEW/ALLOW, autorizzazioni, categorie protette, soglia, reversibilità ed effetti esterni; richieste invalide; ricontrollo nell’esecutore; invalidazione del consenso per azione/policy/attività; rifiuto, doppia esecuzione, copie di stato, audit, reset e sequenza completa fino a 90 minuti.
- Chrome headless, server locale in sottocartella: sette proposte, 30 minuti automatici, 90 dopo due approvazioni, rifiuto, modifica a destinazione protetta che produce BLOCK, reset. Nessuna eccezione JavaScript, risorsa mancante o richiesta esterna dal sito.
- Layout a 1280×720, 1920×1080 e 390×844: nessun overflow orizzontale. Screenshot di controllo in /tmp/firewall-<larghezza>.png, non distribuiti.
- Test del vecchio prodotto rimossi insieme ai rispettivi moduli; recuperabili dal branch di backup. Nessun algoritmo dei laboratori riutilizzato o risultato alterato.

Comando: `node --test tests/*.test.mjs`. Node è necessario soltanto per i test, non per il sito.

Limiti: nessun collaudo con agente, calendario o account reale; nessuna prova con screen reader, touch fisico o proiettore. Osservazione di rete locale distinta da disconnessione fisica di Internet. Nessuna attestazione di sicurezza, conformità o validazione scientifica. Specifica ufficiale dell’esame non disponibile. GitHub Pages non attivato e nessun push in questa fase.
