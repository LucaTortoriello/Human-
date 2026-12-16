# HUMAN+ — Beyond Automation

**Cinque esperimenti sul rapporto tra essere umano e tecnologia.**

Come possiamo progettare tecnologie che migliorino le prestazioni senza compromettere l’autonomia e la centralità della persona?

Prototipo universitario di **Luca Tortoriello** per «Il Fattore Umano nelle Trasformazioni Digitali», Prof.ssa Marta Bertolaso, Università Campus Bio-Medico di Roma. Cinque concetti selezionati, ciascuno con una dimostrazione progettata per 45–60 secondi, da alternare a un PowerPoint esterno.

| Laboratorio | Esperimento | Route stabile |
| --- | --- | --- |
| Human Agency | Percorso manuale, automatico e assistito; confronto tempo/deviazione | `#/labs/human-agency` |
| Data Lab | k-NN e rappresentatività dei casi rari, test fisso | `#/labs/data` |
| Intelligence | Soglia di temperatura e contesto rivelabile | `#/labs/intelligence` |
| Digital Identity | Tracce sintetiche, inferenze, stop, rettifica e cancellazione | `#/labs/digital-identity` |
| Ethics & Governance | Proposta di colloquio, approvazione/rifiuto e stop | `#/labs/ethics-governance` |

I dati sono sintetici e i risultati simulati; le metriche effettivamente calcolate non costituiscono evidenze sulla popolazione. La precisione geometrica non misura autonomia. Nessun LLM, capacità clinica validata o certificazione normativa.

## Avvio locale

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Aprire http://127.0.0.1:8000. Per PowerPoint aggiungere una route della tabella all’URL. Servono un server HTTP e un browser moderno: non aprire con `file://`. Nessuna installazione, dipendenza runtime da Internet, CDN, backend o LocalStorage. Funziona anche sotto una sottocartella statica.

## Sviluppo e documentazione

```sh
node --test tests/*.test.mjs
```

Node recente è necessario soltanto per i test. Modelli, viste e controller sono separati; il registry definisce ordine e metadati dei cinque laboratori. Ogni mount restituisce il cleanup. I risultati Agency restano nella memoria della scheda fino al reset o al ricaricamento; gli altri laboratori ripartono al rientro.

- [Release finale e screenshot](docs/FINAL_RELEASE.md)
- [Preparazione orale](docs/ORAL_PREPARATION.md)
- [Architettura](docs/ARCHITETTURA.md)
- [Verifiche e limiti residui](docs/VERIFICA.md)
- [Perimetro e requisiti](docs/SIMPLIFICATION.md)

La versione completa è conservata nel branch remoto `full-version` al commit `0fde0f7b1aa6e7f48ab0604e86f030ee698a424e`. Su main sono rimossi mappa del corso, approfondimenti, Presentation Mode e relativi esperimenti secondari. Stato della pubblicazione, link PowerPoint e piano offline in [FINAL_RELEASE.md](docs/FINAL_RELEASE.md).

La specifica ufficiale dell’esame non è presente nei file di progetto esaminati. Gli appunti locali non sono una specifica e non vengono distribuiti: la conformità ai requisiti obbligatori dell’esame resta da verificare con il testo ufficiale.
