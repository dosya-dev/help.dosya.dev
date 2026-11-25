---
{
  "articleId": "hc-share-export-analytics-details",
  "locale": "it",
  "revision": 1,
  "title": "Acquisire le statistiche di condivisione per una verifica",
  "summary": "Controlla le statistiche disponibili di 7, 30 o 90 giorni e acquisisci la tabella visibile di 25 eventi, tenendo presente che l’esportazione CSV sul web non è disponibile.",
  "category": "sharing",
  "articleSlug": "share-export-analytics-details",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Comportamento del codice corrente verificato localmente il 2026-10-14; la distribuzione in produzione non è stata verificata. Fonti: apps/web/src/pages/share-analytics.tsx, apps/api/src/pages/api/shares/[id]/analytics.ts. Controllo mirato del codice il 2026-10-23 rispetto a apps/web/src/pages/share-analytics.tsx e apps/api/src/pages/api/shares/[id]/analytics.ts: non esiste un’azione di esportazione per singolo link; il titolo descrive ora la registrazione o acquisizione manuale delle prove visibili limitate. Istruzioni e data originale della revisione completa conservate; nessuna esportazione tentata in produzione.",
  "related": [
    "hc-share-analytics",
    "hc-link-activity"
  ],
  "keywords": [
    "condivisione esportare dettagli statistiche",
    "dettagli statistiche di condivisione",
    "Guida di dosya",
    "condivisione file"
  ],
  "sourceRevision": 6,
  "sourceHash": "a2468fb54251226414d4c38c970ad372681c6d146e0910154cc77a4ff37928b0"
}
---
La pagina web attuale delle statistiche non ha un comando CSV o di esportazione. Puoi controllare intervallo, conteggi, copertura, destinatari e 25 eventi più recenti, poi conservare le prove visibili.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/share-export-analytics-details-help-workflow-2026-10-14.webp" data-light-href="/screenshots/share-export-analytics-details-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/share-export-analytics-details-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/share-export-analytics-details-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/share-export-analytics-details-help-workflow-2026-10-14.webp" alt="Schema in quattro passaggi: apri le statistiche del link esatto, filtra i 25 eventi più recenti, annota le colonne visibili e acquisisci la pagina senza esportazione CSV." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Conserva le statistiche web con intervallo scelto, limite delle righe caricate e significato del paese sconosciuto, perché il client attuale non offre l’esportazione. <a class="workflow-map-full" href="/screenshots/share-export-analytics-details-help-workflow-2026-10-14.webp" data-light-href="/screenshots/share-export-analytics-details-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/share-export-analytics-details-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensioni originali</a>.</figcaption></figure>

## Passaggi

1. Apri **Condivisi** → **Da me**, scegli il link e verifica URL esatto e stato nella pagina delle statistiche.
2. Scegli **7d**, **30d** o **90d**. La cronologia mostra prime aperture e download per giorno; un IP già visto e sottoposto a hash non conta come un’altra prima apertura.
3. Usa **Tutto**, **Aperture** o **Download** sopra il registro accessi. Il filtro riguarda solo le righe già caricate; la pagina web richiede i 25 eventi più recenti e mostra **Visualizzati N eventi su totale**.
4. Annota le colonne visibili: **Quando**, **Evento**, **Visitatore**, **Paese** e **Dispositivo**. Il visitatore è un frammento di otto caratteri di un hash unidirezionale dell’IP; il paese **Sconosciuto** comprende posizioni del nodo periferico mancanti e righe precedenti alla registrazione del paese.
5. Se serve un documento per la verifica, acquisisci la pagina con gli strumenti di stampa o screenshot del browser. Il client web attuale non ha azioni **Export**, CSV o di download delle statistiche.
6. Aggiungi alla nota di verifica intervallo scelto, ora dell’acquisizione, numero di righe caricate e totale degli eventi. Non suggerire che il conteggio visibile per paese copra eventi oltre i 25 caricati.

<figure class="help-screenshot"><a href="/screenshots/share-activity-overview-2026-10-12.webp"><img src="/screenshots/share-activity-overview-2026-10-12.webp" alt="Panoramica delle attività di condivisione con righe di accesso e download usate per la verifica." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Acquisisci la panoramica delle attività insieme all’intervallo scelto e alla riga **Visualizzati N eventi su totale**, perché il client web non ha un pulsante di esportazione. <a href="/screenshots/share-activity-overview-2026-10-12.webp">Apri lo screenshot a dimensioni originali</a>.</figcaption></figure>

## Risultato previsto

Hai un’acquisizione con ambito chiaro delle statistiche effettivamente mostrate dall’app web, con intervallo e limite delle righe, senza attribuirle un’esportazione inesistente.

**La copertura conta dispositivi e browser da un massimo di 5.000 righe di visitatori distinti e segnala il troncamento.**
**Gli eventi dei link riservati non possono essere attribuiti ai singoli destinatari.**

## Guide correlate

- [Vedere le statistiche di condivisione](/sharing/analytics)
- [Vedere l’attività del link](/sharing/link-activity)
