---
{
  "articleId": "hc-api-usage-analytics",
  "locale": "it",
  "revision": 1,
  "title": "Esamina le analisi di utilizzo delle API dosya",
  "summary": "Filtra le analisi delle API dell'account per chiave e intervallo, controlla i totali di richieste ed errori e scorri i registri REST e S3 in pagine da 50 righe.",
  "category": "developers",
  "articleSlug": "api-usage-analytics",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Verificato localmente il 2026-10-15 rispetto a apps/web/src/pages/api-analytics.tsx, apps/api/src/pages/api/me/api-analytics/series.ts e apps/api/src/pages/api/me/api-analytics/logs.ts, e apps/api/src/lib/api-analytics.ts. Le analisi di produzione non sono state aperte.",
  "related": [
    "hc-rest-api-connect",
    "hc-webhook-deliveries"
  ],
  "keywords": [
    "analisi utilizzo API",
    "operazioni per sviluppatori",
    "guida dosya",
    "API di archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "339b2dfc32758b730c5c8875a7410c25cfb5a295e33b5d8beeb4e2081eca1898"
}
---
Le analisi delle API riguardano l'account e non si limitano all'area di lavoro attiva. Apri Analytics dalla scheda di una chiave API in Profile, poi scegli tutte le chiavi dell'account o una sola.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-usage-analytics-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-usage-analytics-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-usage-analytics-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-usage-analytics-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-usage-analytics-help-workflow-2026-10-14.webp" alt="Quattro riquadri mostrano come aprire API Analytics, scegliere una chiave dell'account, selezionare un intervallo, consultare i totali e scorrere le richieste recenti." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Il diagramma mostra come aprire API Analytics, scegliere una chiave dell'account, selezionare un intervallo, consultare i totali e scorrere le richieste recenti. <a class="workflow-map-full" href="/screenshots/api-usage-analytics-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-usage-analytics-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-usage-analytics-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Prima di iniziare

- Accedi dal browser; questa pagina usa la sessione web anziché una chiave API nella richiesta.
- Attendi uno o due minuti affinché l'attività recente venga visualizzata.
- Scegli l'intervallo da esaminare: 24 ore usa raggruppamenti di un'ora, 7 giorni di sei ore e 30 giorni di un giorno.

## Passaggi

1. Apri **Profilo**, trova la scheda della chiave API interessata e seleziona **Statistiche**. Quando apri la pagina per una sola chiave, il percorso include `?key=`.
2. Scegli **Tutte le chiavi** per una vista dell'intero account oppure seleziona una chiave dell'account. Cambiare area di lavoro non modifica questo filtro basato sulle chiavi dell'account.
3. Imposta **24 h**, **7d** o **30d** e consulta **Richieste** e **Errori**. Gli errori contano le risposte con stato pari o superiore a 400.
4. Esamina **Richieste nel tempo** usando la dimensione dei raggruppamenti prevista per l'intervallo. Confronta un picco con l'ora del deployment prima di attribuirlo a una singola route.
5. Controlla **Richieste recenti**. Le righe mostrano Time, Key facoltativa, Action, Source, Status, IP, Country e Client; evita di copiare gli indirizzi IP nei ticket pubblici.
6. Usa **Carica altro** per caricare altre 50 righe del registro. Conserva chiave, intervallo, timestamp, stati e azioni scelti come riferimento per l'indagine.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Panoramica per sviluppatori dosya con accesso ad API e SDK per esaminare le analisi di utilizzo delle API dosya." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>La panoramica per sviluppatori fornisce i punti di accesso ad API e SDK citati in “Esamina le analisi di utilizzo delle API dosya”. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

I totali, la serie temporale e le pagine delle richieste riflettono il filtro delle chiavi dell'account e l'intervallo scelti. Una chiamata recente può apparire dopo il normale ritardo di acquisizione di uno o due minuti.

## Risoluzione dei problemi

**La pagina mostra `Analytics temporarily unavailable`.** La richiesta sottostante ha restituito 502; riprova più tardi senza ruotare una chiave funzionante.

**Manca una richiesta.** Attendi due minuti, verifica che la chiave selezionata appartenga all'account, amplia l'intervallo e carica altre righe.

**I conteggi sembrano diversi da quelli di un'area di lavoro.** La dashboard mostra i dati delle chiavi dell'account in tutte le aree di lavoro; filtra per la chiave specifica usata da quell'area.

## Guide correlate

- [Guida rapida all'API REST](/developers/rest-api-quickstart)
- [Esamina le consegne dei webhook](/developers/webhook-deliveries)
