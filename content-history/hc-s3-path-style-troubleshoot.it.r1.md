---
{
  "articleId": "hc-s3-path-style-troubleshoot",
  "locale": "it",
  "revision": 1,
  "title": "Risolvere errori dell'indirizzo S3 e del percorso path-style",
  "summary": "Mantieni l'ID dello spazio di lavoro nel percorso della richiesta sotto l'indirizzo /s3, correggi le impostazioni virtual-host e riprova in sicurezza con una credenziale S3 consentita.",
  "category": "integrations",
  "articleSlug": "s3-path-style-troubleshoot",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Verificato localmente per “Risolvere errori dell'indirizzo S3 e del percorso path-style” rispetto all'implementazione rilasciata il 2026-10-14: `apps/web/src/lib/integrations.ts`, `apps/api/src/pages/s3/[...path].ts`, `packages/prod-smoke/src/rclone-config.ts`, `packages/prod-smoke/src/lanes/s3.ts`. La superficie in produzione resta instradata da `apps/web/src/router.tsx` e dai gestori API corrispondenti; non è descritto alcun comportamento non rilasciato.",
  "related": [
    "hc-s3-connect",
    "hc-s3-permissions"
  ],
  "keywords": [
    "S3 risolvere problemi path style",
    "operazioni client compatibile S3",
    "guida di dosya",
    "integrazione spazio di archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "0f5fc57a45d5cb7fdece13aacdc83a241fd2eb9fbcc8fba8587c5df5cf605164"
}
---
dosya è montato su `https://api.dosya.dev/s3`, quindi i client devono mantenere il contenitore dello spazio di lavoro nel percorso URL. Lo stile virtual-host cambia l'host e omette il segmento del contenitore atteso dal percorso del gateway.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/s3-path-style-troubleshoot-help-workflow-2026-10-14.webp" data-light-href="/screenshots/s3-path-style-troubleshoot-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/s3-path-style-troubleshoot-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/s3-path-style-troubleshoot-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/s3-path-style-troubleshoot-help-workflow-2026-10-14.webp" alt="Flusso in quattro passaggi per risolvere errori dell'indirizzo S3 e path-style: controlla /s3 e l'ID dello spazio di lavoro nel percorso, mantenendo entrambi i segmenti. Sostituisci l'indirizzo AWS o API senza percorso con https://api.dosya.dev/s3. Attiva path-style nel client, mantenendo il contenitore nel percorso. Riprova un elenco non ricorsivo e annota stato e codice di errore S3 esatti." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Lo schema mostra come risolvere gli errori dell'indirizzo S3 e path-style: controlla /s3 e l'ID dello spazio di lavoro nel percorso, mantenendo entrambi i segmenti; sostituisci l'indirizzo AWS o API senza percorso con https://api.dosya.dev/s3.” (escludi il punto e la virgoletta finali). Poi attiva path-style nel client mantenendo il contenitore nel percorso; riprova un elenco non ricorsivo e annota stato e codice di errore S3 esatti. <a class="workflow-map-full" href="/screenshots/s3-path-style-troubleshoot-help-workflow-2026-10-14.webp" data-light-href="/screenshots/s3-path-style-troubleshoot-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/s3-path-style-troubleshoot-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Prima di iniziare

Tieni il segreto S3 fuori da screenshot e log. Verifica che la chiave API principale includa S3 e non sia scaduta prima di modificare le impostazioni di rete.

Per il backend S3 di rclone, la configurazione funzionante rilasciata usa `provider = Other`, `endpoint = https://api.dosya.dev/s3`, `force_path_style = true` e `region = us-east-1`. La soglia testata per caricamenti grandi è `64Mi`.

## Passaggi

1. Esamina l'URL della richiesta fallita e verifica che debba essere `/s3/{workspace-id}/{object-key}` sull'host `api.dosya.dev`.
2. Sostituisci qualsiasi indirizzo AWS predefinito o valore `https://api.dosya.dev` senza percorso con `https://api.dosya.dev/s3`.
3. Attiva l'opzione path-style del client, chiamata `forcePathStyle`, `s3ForcePathStyle` o `force_path_style` a seconda dello strumento.
4. Imposta la regione su `us-east-1` e il contenitore sull'ID letterale dello spazio di lavoro dosya.
5. Riprova un `HEAD` del contenitore o un elenco non ricorsivo; se solo rclone restituisce **SignatureDoesNotMatch**, imposta `sign_accept_encoding = false` affinché una riscrittura delle intestazioni a monte non venga firmata.
6. Verifica che la richiesta riuscita raggiunga il contenitore desiderato, poi esegui un'operazione su oggetto entro l'ambito consentito ed esamina la sua chiave esatta.

<figure class="help-screenshot"><a href="/screenshots/developer-s3-overview-2026-10-13.webp"><img src="/screenshots/developer-s3-overview-2026-10-13.webp" alt="Riferimento per “Risolvere errori dell'indirizzo S3 e del percorso path-style”: panoramica dell'accesso compatibile S3 di dosya." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Riferimento per “Risolvere errori dell'indirizzo S3 e del percorso path-style”: panoramica dell'accesso compatibile S3 di dosya. <a href="/screenshots/developer-s3-overview-2026-10-13.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

Il client invia e firma il percorso reale del gateway, dosya interpreta lo spazio di lavoro come contenitore e la richiesta raggiunge l'instradamento S3 invece di un percorso API non correlato o un host virtuale.

Se l'autenticazione continua a fallire, distingui **InvalidAccessKeyId** da **SignatureDoesNotMatch**. Il primo richiede un ID di accesso valido; il secondo richiede di controllare segreto, percorso base, intestazioni firmate, orologio e canonicalizzazione del client.

## Guide correlate

- [Collegare un client S3](/integrations/s3-connect)
- [Limitare i permessi S3](/developers/s3-permissions)
