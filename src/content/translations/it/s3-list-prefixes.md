---
{
  "articleId": "hc-s3-list-prefixes",
  "locale": "it",
  "revision": 1,
  "title": "Elencare cartelle e prefissi tramite S3",
  "summary": "Elenca uno spazio di lavoro dosya per prefisso e delimitatore barra, segui ogni pagina da 1.000 chiavi e distingui gli oggetti file dai prefissi comuni delle cartelle.",
  "category": "integrations",
  "articleSlug": "s3-list-prefixes",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Verificato localmente per “Elencare cartelle e prefissi tramite S3” rispetto all'implementazione rilasciata il 2026-10-14: `apps/api/src/lib/s3/operations/list-buckets.ts`, `apps/api/src/lib/s3/operations/list-objects.ts`, `apps/api/src/pages/s3/[...path].ts`. La superficie in produzione resta instradata da `apps/web/src/router.tsx` e dai gestori API corrispondenti; non è descritto alcun comportamento non rilasciato.",
  "related": [
    "hc-s3-connect",
    "hc-s3-permissions"
  ],
  "keywords": [
    "S3 elencare prefissi",
    "operazioni client compatibile S3",
    "guida di dosya",
    "integrazione spazio di archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "15d9bc46f354a22e3e8cea0fa790f6b8600c7f3b6884266d307bdefec36a46b4"
}
---
dosya associa ogni spazio di lavoro a un contenitore S3 denominato con il suo ID. I nomi di file e cartelle diventano chiavi; un delimitatore barra restituisce i file immediati come oggetti e le cartelle immediate come `CommonPrefixes`.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/s3-list-prefixes-help-workflow-2026-10-14.webp" data-light-href="/screenshots/s3-list-prefixes-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/s3-list-prefixes-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/s3-list-prefixes-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/s3-list-prefixes-help-workflow-2026-10-14.webp" alt="Flusso in quattro passaggi per elencare cartelle e prefissi tramite S3: usa l'ID esatto dello spazio di lavoro come contenitore, non il nome visualizzato. Elenca con delimitatore barra e limite di pagina, richiedendo al massimo 1.000 chiavi. Restringi a un prefisso figlio rispettando maiuscole e barra finale. Segui i token di continuazione pagina per pagina e fermati quando IsTruncated è false." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Lo schema mostra come elencare cartelle e prefissi tramite S3: usa l'ID esatto dello spazio di lavoro come contenitore, non il nome visualizzato; elenca con delimitatore barra e limite di pagina, richiedendo al massimo 1.000 chiavi; restringi a un prefisso figlio rispettando maiuscole e barra finale; segui i token di continuazione pagina per pagina e fermati quando IsTruncated è false. <a class="workflow-map-full" href="/screenshots/s3-list-prefixes-help-workflow-2026-10-14.webp" data-light-href="/screenshots/s3-list-prefixes-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/s3-list-prefixes-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Prima di iniziare

Usa una chiave API con permesso di lettura o accesso completo e S3 consentito. Una chiave per il solo caricamento può elencare i contenitori per avviare il client, ma l'elenco degli oggetti restituisce **AccessDenied: API key scope 'upload' cannot list files**. Il ruolo del membro deve consentire sia S3 sia l'accesso ai file.

Una chiave ancorata a una cartella parte da questa come radice logica. I prefissi sono relativi all'ancoraggio: non anteporre il percorso superiore nascosto.

## Passaggi

1. Elenca i contenitori e scegli il valore `wks_…` esatto dello spazio di lavoro; non sostituirlo con il nome visualizzato.
2. Richiedi la radice con `delimiter=/` e `max-keys` pari o inferiore a `1000`.
3. Separa le voci `Contents` restituite da `CommonPrefixes`; un prefisso comune termina con `/` e rappresenta una cartella dosya.
4. Scegli un prefisso figlio, ad esempio `photos/`, e invia la richiesta successiva rispettando maiuscole e barra finale.
5. Quando `IsTruncated` è true, passa `NextContinuationToken` alla richiesta V2 successiva; i client V1 devono continuare con `NextMarker`.
6. Fermati solo quando l'ultima pagina indica che non ci sono risultati troncati, poi confronta l'insieme completo con la cartella consentita in dosya.

<figure class="help-screenshot"><a href="/screenshots/developer-s3-overview-2026-10-13.webp"><img src="/screenshots/developer-s3-overview-2026-10-13.webp" alt="Riferimento per “Elencare cartelle e prefissi tramite S3”: panoramica dell'accesso compatibile S3 di dosya." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Riferimento per “Elencare cartelle e prefissi tramite S3”: panoramica dell'accesso compatibile S3 di dosya. <a href="/screenshots/developer-s3-overview-2026-10-13.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

Il client percorre l'albero dosya accessibile senza saltare voci dopo i primi 1.000 risultati. I prefissi corrispondenti a un file esatto restituiscono solo quel file, i prefissi parziali filtrano gli elementi allo stesso livello e un prefisso inesistente dà un risultato vuoto senza estendere la ricerca alla radice del contenitore.

Se il contenitore appare ma non il contenuto, controlla ambito della chiave API, permesso del membro per i file, regole sui file nascosti ed eventuale ancoraggio a una cartella. Una chiave vincolata elenca solo lo spazio di lavoro associato.

## Guide correlate

- [Collegare un client S3](/integrations/s3-connect)
- [Limitare i permessi S3](/developers/s3-permissions)
