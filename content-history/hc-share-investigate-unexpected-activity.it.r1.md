---
{
  "articleId": "hc-share-investigate-unexpected-activity",
  "locale": "it",
  "revision": 1,
  "title": "Esaminare attività inattese su un link di condivisione",
  "summary": "Conserva le prove degli eventi più recenti, interpreta correttamente i campi relativi a visitatori anonimi e paesi, revoca il link e verifica che l’accesso sia bloccato.",
  "category": "sharing",
  "articleSlug": "share-investigate-unexpected-activity",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Comportamento del codice corrente verificato localmente il 2026-10-14; la distribuzione in produzione non è stata verificata. Fonti: apps/web/src/pages/share-analytics.tsx, apps/api/src/pages/api/shares/[id]/analytics.ts, apps/api/src/pages/api/shares/[id]/revoke.ts, src/components/share/ShareShell.astro, src/pages/report-abuse.astro.",
  "related": [
    "hc-share-analytics",
    "hc-link-activity"
  ],
  "keywords": [
    "condivisione indagare attività inattesa",
    "dettagli statistiche di condivisione",
    "Guida di dosya",
    "condivisione file"
  ],
  "sourceRevision": 5,
  "sourceHash": "6352ed92c09cfd4da5a2beeff25bdaefefb66ed78bb83667fb02845a2ace05ee"
}
---
Statistiche inattese possono mostrare che un link è stato aperto o scaricato, ma non da chi. Conserva le prove visibili e revoca il link prima di cercare altrove chi sia stato.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/share-investigate-unexpected-activity-help-workflow-2026-10-14.webp" data-light-href="/screenshots/share-investigate-unexpected-activity-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/share-investigate-unexpected-activity-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/share-investigate-unexpected-activity-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/share-investigate-unexpected-activity-help-workflow-2026-10-14.webp" alt="Schema in quattro passaggi: annota i controlli del link e le prove degli eventi, revoca definitivamente l’URL e verifica in una finestra privata che il link sia revocato." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Acquisisci prima le prove dell’attività disponibili nel rispetto della privacy, poi blocca il token interessato e verifica la risposta di revoca permanente. <a class="workflow-map-full" href="/screenshots/share-investigate-unexpected-activity-help-workflow-2026-10-14.webp" data-light-href="/screenshots/share-investigate-unexpected-activity-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/share-investigate-unexpected-activity-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensioni originali</a>.</figcaption></figure>

## Passaggi

1. Apri il link da **Condivisi** → **Da me** e verifica URL, regola di accesso, stato della password, scadenza e impostazione **Download** in **Controlli del link**.
2. Scegli l’intervallo pertinente di 7, 30 o 90 giorni e filtra le righe più recenti del registro per **Aperture** o **Download**. Annota data e ora, identificativo opaco del visitatore, dispositivo e paese o **Sconosciuto**.
3. Per i link riservati, confronta separatamente le righe dei destinatari in **Verificato**. Un indirizzo verificato dimostra il controllo della casella di posta, ma nessuna singola riga del registro accessi può essere attribuita a quella persona.
4. Tieni presenti i limiti delle prove: la tabella carica i 25 eventi più recenti, le visite ripetute non aggiungono righe di prima apertura, i visitatori pubblici sono anonimi e la copertura può essere troncata oltre 5.000 visitatori distinti.
5. Scegli **Revoca**, conferma **Revoca link** e conserva data e ora di **Revocato**. La revoca è permanente, chiude subito l’URL e conserva le statistiche.
6. Prova l’URL in una finestra privata per verificare **Link revocato**. Contatta separatamente i destinatari previsti; se il contenuto o l’URL è abusivo, il link **Segnala un abuso** nella pagina pubblica apre un modulo con l’URL di condivisione già inserito.

<figure class="help-screenshot"><a href="/screenshots/share-activity-overview-2026-10-12.webp"><img src="/screenshots/share-activity-overview-2026-10-12.webp" alt="Attività di condivisione con eventi di accesso e download dei destinatari." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Usa la panoramica delle attività per conservare ora dell’evento, identificativo del visitatore, disponibilità della posizione e dispositivo prima di revocare definitivamente l’URL interessato. <a href="/screenshots/share-activity-overview-2026-10-12.webp">Apri lo screenshot a dimensioni originali</a>.</figcaption></figure>

## Risultato previsto

L’URL sospetto è chiuso definitivamente, le prove disponibili degli eventi restano nelle statistiche e ogni conclusione sull’identità rispetta i limiti dei dati registrati da dosya.

**Nell’editor mobile puoi cambiare la password, ma la revoca è la risposta decisiva quando non è accettabile che l’accesso continui.**
**Gli altri link attivi agli stessi contenuti richiedono una verifica separata.**

## Guide correlate

- [Vedere le statistiche di condivisione](/sharing/analytics)
- [Vedere l’attività del link](/sharing/link-activity)
