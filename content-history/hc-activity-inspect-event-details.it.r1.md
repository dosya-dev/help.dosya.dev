---
{
  "articleId": "hc-activity-inspect-event-details",
  "locale": "it",
  "revision": 1,
  "title": "Esaminare i dettagli di un evento del registro attività",
  "summary": "Espandi una riga delle attività dello spazio di lavoro per leggere data e ora, origine, esito, risorsa, dispositivo e identificativi disponibili senza esporre nomi nascosti.",
  "category": "workspaces",
  "articleSlug": "activity-inspect-event-details",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Verificato localmente il 2026-10-14 rispetto a apps/web/src/pages/activity.tsx, apps/api/src/pages/api/activity.ts e packages/test-harness/tests/activity.int.test.ts. Il comportamento in produzione non è stato modificato.",
  "related": [
    "hc-workspace-activity",
    "hc-workspace-roles"
  ],
  "keywords": [
    "esaminare dettagli evento registro attività",
    "registro attività spazio di lavoro",
    "assistenza dosya",
    "archiviazione cloud per team"
  ],
  "sourceRevision": 5,
  "sourceHash": "20f64e8ef9cbffc5afc868464a6ad5d312f0e346f8a16ef55885dd6ee1bd6d24"
}
---
Una riga del registro attività espansa fornisce informazioni utili per l’analisi. L’API non restituisce i campi e i nomi delle risorse che l’utente non è autorizzato a vedere.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/activity-inspect-event-details-help-workflow-2026-10-14.webp" data-light-href="/screenshots/activity-inspect-event-details-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/activity-inspect-event-details-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/activity-inspect-event-details-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/activity-inspect-event-details-help-workflow-2026-10-14.webp" alt="Schema in quattro passaggi per esaminare un’attività: permessi per i filtri, data e ora nella riga espansa, campi di analisi restituiti e confronto con lo stato attuale della risorsa." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Filtra l'elenco eventi, espandi la riga scelta, annota solo i campi restituiti da dosya e confronta la risorsa attuale senza riscrivere l'esito storico. <a class="workflow-map-full" href="/screenshots/activity-inspect-event-details-help-workflow-2026-10-14.webp" data-light-href="/screenshots/activity-inspect-event-details-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/activity-inspect-event-details-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Prima di iniziare

- Scegli lo spazio di lavoro corretto e apri **Registro attività**.
- Il tuo ruolo richiede **Visualizza il registro attività**; un membro confinato a una cartella non può aprire la pagina dell'intero spazio.
- Tieni a portata di mano l'ora approssimativa, l'autore, l'azione o il nome della risorsa. La pagina carica 30 righe per volta.

## Passaggi

1. Usa **Categoria**, **Membro** e **Azione** per restringere l’elenco degli eventi; quando cambi un filtro, la vista torna alla prima pagina.
2. Scegli la riga che corrisponde ad autore, tempo relativo, descrizione dell'azione e nome visibile della risorsa.
3. Espandi la riga e leggi **Quando**, che mostra la data e l’ora locali esatte e il tempo trascorso.
4. Annota **Dove**, **Dispositivo**, **Sorgente** e **Risultato** solo quando compaiono; il client non ricostruisce il contesto mancante.
5. Copia il valore **Risorsa** o **Sessione** effettivamente mostrato, mantenendo riservati gli indirizzi IP e i valori di sessione.
6. Apri la risorsa collegata quando disponibile e confronta lo stato attuale con l'esito registrato prima di trarre conclusioni.

<figure class="help-screenshot"><a href="/screenshots/workspace-activity-log-2026-10-12.webp"><img src="/screenshots/workspace-activity-log-2026-10-12.webp" alt="Registro Activity dello spazio di lavoro dosya con filtri per categoria, membro e azione: un riferimento per esaminare i dettagli di un evento." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Registro Activity dello spazio di lavoro dosya con filtri per categoria, membro e azione: un riferimento per esaminare i dettagli di un evento. <a href="/screenshots/workspace-activity-log-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Cosa può mostrare la riga espansa

**Dove** combina l'IP di origine registrato con dati approssimativi su città e paese, se disponibili. **Dispositivo** viene ricavato dalla stringa user agent. **Risultato** può includere un motivo; per errori e rifiuti compare anche un indicatore visibile. Non tutti gli eventi contengono tutti i campi.

Per l'evento di un altro membro, il server rimuove i campi di analisi sensibili a meno che l'utente non disponga dell'accesso alle attività richiesto. Il nome di una risorsa nascosta o bloccata può non comparire, anche se l’evento resta visibile. Una riga del registro documenta l'esito di una richiesta: non è un'istantanea del file, una traccia dei pacchetti o uno strumento di recupero.

## Risultato previsto

L'evento scelto è identificato da autore, azione, ora esatta e informazioni disponibili in base ai tuoi permessi. Nomi o valori di analisi riservati rimangono assenti e la risorsa attuale viene verificata separatamente.

## Risoluzione dei problemi

**Could not load the activity log.** Verifica **Visualizza il registro attività**, chiedi a un amministratore autorizzato di rimuovere eventuali limiti di cartella e usa **Riprova**.

**No activity found.** Scegli **Cancella filtri**, poi scorri le pagine per vedere i risultati meno recenti.

**Il nome di una risorsa è vuoto.** Un elemento attivo o nel cestino può essere nascosto o trovarsi in una cartella bloccata. Gli eventi di file e cartelle eliminati per sempre conservano i nomi registrati; le destinazioni non risolte di link o gruppi sono rimosse per cautela.

## Guide correlate

- [Leggere le attività dello spazio di lavoro](/workspaces/activity)
- [Capire i ruoli dello spazio di lavoro](/workspaces/roles)
