# Screenshot della release accademica finale

Cinque PNG reali a 1920×1080, ottenuti dalla stessa sequenza deterministica e senza alterare dati o risultati:

1. [Dashboard iniziale](01-initial-dashboard.png): obiettivo, confini predefiniti e stato prima delle proposte.
2. [Decisioni del firewall](02-firewall-decisions.png): richieste ALLOW/REVIEW/BLOCK e relative regole.
3. [Autorizzazione umana](03-human-authorization.png): comandi di approvazione/rifiuto sulle REVIEW; nessuna approvazione diretta di BLOCK.
4. [Ripianificazione adattiva](04-adaptive-replanning.png): nuove richieste R1/R2 dopo il rifiuto del cliente, con decisioni indipendenti.
5. [Confronto finale](05-final-outcome-comparison.png): ipotesi senza confini separata dagli esiti autorizzati della simulazione.

Rigenerazione: `node scripts/check-academic-release.mjs`, con Chrome DevTools locale sulla porta 9223. Istruzioni complete in [FINAL_RELEASE.md](../../FINAL_RELEASE.md). Nessuna pubblicazione o servizio esterno.
