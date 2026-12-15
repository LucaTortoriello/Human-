# Dati fittizi di Digital Identity Lab

Tutte le persone, attività, fonti, prezzi, osservazioni e righe sanitarie sono inventate. Nessun file contiene dati personali dell’utente o casi clinici reali.

- `data.js`: P-001, sette attività con pesi espliciti; generatore sequenziale di eventi EV-nnn e T+5 minuti per evento. Fonti `.invalid` non aperte. Sei record con ID/nomi e fasce/zone fittizie.
- `preferences.js`: prezzi 0 € e 5,50 €/mese, scelti esclusivamente per la demo, senza collegamento a servizi reali.
- `twin.js`: 14 giorni sintetici predefiniti, con riposo mancante G4 e passi mancanti G6; nessuna lettura da sensori o dispositivi.
- `transformations.js`: copie trasformate del dataset e tabella di corrispondenza separata a fini illustrativi. Nessuna garanzia di anonimizzazione.

I moduli operativi sono in `src/labs/digital-identity/`; non si duplicano dataset statici. Specifiche, formule, provenienza e limiti in [docs/DIGITAL_IDENTITY_LAB.md](../../docs/DIGITAL_IDENTITY_LAB.md). Lo stato resta solo in memoria e si azzera al ricaricamento o al rientro nella route.
