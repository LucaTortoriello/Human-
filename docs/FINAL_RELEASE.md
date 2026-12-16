# Final release — HUMAN+

## Stato

Versione semplificata su main. Backup full-version locale e remoto invariato a `0fde0f7b1aa6e7f48ab0604e86f030ee698a424e`. Repository pulito all’inizio del collaudo, main iniziale `2e59c8b`. Nessuna funzionalità o dipendenza aggiunta, nessun risultato modificato.

Pubblicazione non ancora verificata: GET dell’API Pages restituisce 404. L’attivazione da main/root è stata respinta dalla revisione automatica perché l’autorizzazione nel file allegato non è stata considerata verificabile. Richiesta conferma esplicita nella conversazione. Gli URL pubblici sotto sono destinazioni previste, non attestazioni di raggiungibilità.

Homepage prevista: https://lucatortoriello.github.io/Human-/
Homepage locale verificata: http://127.0.0.1:8000/

| Laboratorio | Pubblico previsto, da verificare | Locale verificato |
| --- | --- | --- |
| Human Agency | https://lucatortoriello.github.io/Human-/#/labs/human-agency | http://127.0.0.1:8000/#/labs/human-agency |
| Data Lab | https://lucatortoriello.github.io/Human-/#/labs/data | http://127.0.0.1:8000/#/labs/data |
| Intelligence | https://lucatortoriello.github.io/Human-/#/labs/intelligence | http://127.0.0.1:8000/#/labs/intelligence |
| Digital Identity | https://lucatortoriello.github.io/Human-/#/labs/digital-identity | http://127.0.0.1:8000/#/labs/digital-identity |
| Ethics & Governance | https://lucatortoriello.github.io/Human-/#/labs/ethics-governance | http://127.0.0.1:8000/#/labs/ethics-governance |

## Avvio prima dell’esame e piano offline

1. Aprire un terminale nella cartella del repository.
2. Eseguire `python3 -m http.server 8000 --bind 127.0.0.1` e lasciare il terminale aperto.
3. Aprire http://127.0.0.1:8000/ e provare i link locali della tabella, anche in una nuova finestra. Non usare file://.
4. Se appare “Address already in use”, verificare se il sito è già servito sulla porta 8000; non avviare un secondo server. Nel collaudo era già attivo un server Python e i cinque link sono stati verificati su quello.
5. Prima dell’esposizione azzerare Agency con “Reset tutti i risultati”; gli altri laboratori ripartono al rientro. Preparare i link locali nel PowerPoint come alternativa ai pubblici.
6. Provare il copione sul proiettore, dimensioni testo e scorrimento. Le durate di 45–60 secondi sono obiettivi da cronometrare.
7. Tenere disponibili i PNG di emergenza; arrestare il server con Ctrl+C al termine.

Il sito non richiede Internet quando il server locale è attivo. Verificata l’assenza di richieste esterne del sito nel browser; non è stata disconnessa fisicamente Internet. Prima dell’esame eseguire anche questa prova sul computer definitivo.

## Collaudo eseguito

- 23 test Node superati con `node --test tests/*.test.mjs`.
- Homepage e cinque laboratori senza overflow orizzontale a 1280×720, 1366×768, 1920×1080 e 390×844, Chrome headless.
- Link diretti tramite navigazioni complete, navigazione tra pagine, cronologia e focus con Tab; nessuna eccezione JavaScript o risorsa mancante.
- Agency: manuale e assistito con input direzionale, slider 75%, metriche, stop/reset; automatico completato. Geometria e completamento manuale/assistito verificati anche dai test.
- Data: k-NN, accuratezza e sensibilità rara, riequilibrio e ripristino del preset.
- Intelligence: soglia, contesto, scelta e reset.
- Identity: attiva/stop, eventi esclusi non retroattivi, rettifica/cancellazione/reset.
- Ethics: proposta, approva/rifiuta, stop effettivo e reset.
- File tracciati esaminati: nessun PDF, appunto riservato o file di credenziali individuato; gli screenshot contengono l’interfaccia e soli scenari sintetici. Nessuna garanzia assoluta di assenza di segreti derivata da una scansione.

## Screenshot

Sei PNG, 1920×1080, in `docs/presentation-assets/`:

- homepage.png: homepage con le cinque card.
- human-agency.png: percorso automatico completato.
- data.png: dataset riequilibrato e metriche calcolate.
- intelligence.png: contesto rivelato e richiesta di verifiche.
- digital-identity.png: profilo da due attività sintetiche.
- ethics-governance.png: proposta approvata dall’utente dimostrativo.

Sono immagini di schermate reali, non mockup. Per i risultati Agency sotto la piega è disponibile lo scorrimento nella demo live.

## Attivazione manuale Pages, se necessaria

Aprire https://github.com/LucaTortoriello/Human-/settings/pages → Build and deployment → Source: Deploy from a branch → Branch: main → Folder: / (root) → Save. `.nojekyll` è presente; risorse con percorsi relativi. Attendere il completamento del deployment, quindi verificare homepage e tutti i link pubblici della tabella in nuove finestre. Non dichiarare la pubblicazione riuscita prima di queste verifiche.

## Limiti residui

Specifica ufficiale dell’esame non disponibile: nessuna attestazione di conformità. Restano prova orale cronometrata, proiettore, screen reader, zoom manuale 200%, dispositivi touch fisici e browser alternativi. Nessun PowerPoint creato. La sola osservazione di contrasto e leggibilità a schermo non certifica l’accessibilità o la leggibilità in aula.
