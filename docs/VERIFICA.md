# Verifica Agency Firewall

- Stato iniziale pulito su main, commit f5cf3d4. Creato e verificato il branch locale final-release-labs allo stesso SHA prima delle modifiche. full-version non modificato.
- 19 test Node: agente riproducibile, precedenza BLOCK/REVIEW/ALLOW, autorizzazioni, categorie protette, soglia, reversibilità ed effetti esterni; richieste invalide; ricontrollo nell’esecutore; invalidazione del consenso per azione/policy/attività; rifiuto, doppia esecuzione, copie di stato, audit, reset e sequenza completa fino a 90 minuti.
- Chrome headless, server locale in sottocartella: sette proposte, 30 minuti automatici, 90 dopo due approvazioni, rifiuto, modifica a destinazione protetta che produce BLOCK, reset. Nessuna eccezione JavaScript, risorsa mancante o richiesta esterna dal sito.
- Layout a 1280×720, 1920×1080 e 390×844: nessun overflow orizzontale. Screenshot di controllo in /tmp/firewall-<larghezza>.png, non distribuiti.
- Test del vecchio prodotto rimossi insieme ai rispettivi moduli; recuperabili dal branch di backup. Nessun algoritmo dei laboratori riutilizzato o risultato alterato.

Comando: `node --test tests/*.test.mjs`. Node è necessario soltanto per i test, non per il sito.

Limiti: nessun collaudo con agente, calendario o account reale; nessuna prova con screen reader, touch fisico o proiettore. Osservazione di rete locale distinta da disconnessione fisica di Internet. Nessuna attestazione di sicurezza, conformità o validazione scientifica. Specifica ufficiale dell’esame non disponibile. GitHub Pages non attivato e nessun push in questa fase.

## Collaudo centro di controllo

- Tutti i test precedenti preservati. **24 test superati**: aggiunti contatori dopo approvazione/rifiuto, confronto semantico attiva/bozza, esiti dell’audit, protezione puntuale delle attività e invalidazione di una REVIEW dopo cambio policy.
- Browser Chrome headless, risorse relative sotto una sottocartella: piano con 2 ALLOW, 3 pendenti, 2 BLOCK; approvazione webinar/incontro fino a 90 minuti; rifiuto messaggio; modifica proposta verso pranzo → BLOCK; reset; nuova protezione webinar → BLOCK.
- Verificati bozza con policy attiva ancora a 15 minuti e differenza 15 → 20, sospensione coda, annullamento e applicazione. Nessun pulsante di approvazione per BLOCK. Calendario aggiornato solo dalle esecuzioni.
- Nessuna eccezione JavaScript, risorsa mancante o richiesta esterna dal sito. Nessun overflow a 1280×720, 1366×768, 1920×1080 e 390×844.
- Screenshot reali in docs/screenshots/: quattro viewport del piano iniziale e configurazione policy con bozza non applicata. Controllo visivo di desktop e mobile.
- Backup final-release-labs verificato invariato a f5cf3d4e406246b5da76f61d9e3b1d1b31841c69. Nessun push né modifica Pages.

Restano verifiche su screen reader, touch fisico, zoom manuale e browser alternativi. Gli screenshot documentano il rendering locale, non una certificazione di accessibilità o sicurezza.
