---
{
  "articleId": "hc-s3-correct-endpoint-region",
  "locale": "it",
  "revision": 1,
  "title": "Correggere endpoint o regione S3 non corrispondenti",
  "summary": "Correggi il percorso di base S3 di dosya, l’indirizzamento path, il bucket dello spazio di lavoro e i dati di firma; usa us-east-1 come valore client pubblicato e verificato.",
  "category": "integrations",
  "articleSlug": "s3-correct-endpoint-region",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Revisione locale di “Correggere endpoint o regione S3 non corrispondenti” rispetto all’implementazione rilasciata il 2026-10-14: `apps/web/src/lib/integrations.ts`, `apps/api/src/pages/s3/[...path].ts`, `apps/api/src/lib/s3/auth.ts`, `packages/prod-smoke/src/lanes/s3.ts`. L’interfaccia di produzione è instradata da `apps/web/src/router.tsx` e dai relativi gestori API; non sono descritti comportamenti non rilasciati.",
  "related": [
    "hc-s3-connect",
    "hc-s3-troubleshoot"
  ],
  "keywords": [
    "correggere endpoint regione s3",
    "dettagli affidabilità connessione compatibile S3",
    "guida dosya",
    "integrazione archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "909e6bdd86b59a7acf99eb0ca92ae73b7fc47305d0ddbbecd73c307b9fc8ab5f"
}
---
Il gateway S3 di dosya si trova sotto l’host API. La configurazione client rilasciata usa l’endpoint `https://api.dosya.dev/s3`, la regione pubblicata `us-east-1`, l’indirizzamento path e un nome di bucket uguale all’ID dello spazio di lavoro, ad esempio `wks_…`. La regione soddisfa un campo obbligatorio del client; il gateway non impone una sola regione di firma.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/s3-correct-endpoint-region-help-workflow-2026-10-14.webp" data-light-href="/screenshots/s3-correct-endpoint-region-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/s3-correct-endpoint-region-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/s3-correct-endpoint-region-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/s3-correct-endpoint-region-help-workflow-2026-10-14.webp" alt="Mappa S3 in quattro passaggi: imposta l’endpoint https://api.dosya.dev/s3 mantenendo il percorso base /s3. Usa il valore pubblicato us-east-1; è accettata anche un’altra regione firmata in modo coerente. Attiva l’indirizzamento path del bucket e invia /s3/{workspace-id}/{key}. Elenca un prefisso consentito dopo la correzione e verifica le chiavi degli oggetti restituiti." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>La mappa mostra come correggere endpoint o regione S3: imposta l’endpoint https://api.dosya.dev/s3, mantieni il percorso base /s3; usa il valore pubblicato us-east-1, oppure un’altra regione firmata in modo coerente; attiva l’indirizzamento path del bucket e invia /s3/{workspace-id}/{key}; infine elenca un prefisso consentito e verifica le chiavi degli oggetti restituiti. <a class="workflow-map-full" href="/screenshots/s3-correct-endpoint-region-help-workflow-2026-10-14.webp" data-light-href="/screenshots/s3-correct-endpoint-region-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/s3-correct-endpoint-region-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Prima di iniziare

Usa una credenziale S3 la cui chiave API principale consenta il **Gateway S3**. L’utente deve ancora appartenere allo spazio di lavoro del bucket e il suo ruolo deve consentire l’accesso S3; per elencare gli oggetti serve anche l’accesso ai file.

La regione del firmatario è una configurazione del protocollo, non la posizione fisica in cui sono salvati i byte caricati. dosya salva i nuovi oggetti nella regione configurata per lo spazio di lavoro. Le istruzioni per il client e la risposta di compatibilità indicano `us-east-1`, mentre la verifica della firma deriva la chiave di firma dalla regione e dal servizio riportati nell’ambito delle credenziali di ogni richiesta.

## Passaggi

1. Apri il profilo del client senza esporne il segreto e confronta l’endpoint carattere per carattere con `https://api.dosya.dev/s3`.
2. Usa `us-east-1` per la configurazione client pubblicata e verificata in produzione. Una regione diversa non è di per sé un errore se il client usa lo stesso valore in modo coerente nell’ambito delle credenziali e nella chiave di firma.
3. Attiva l’indirizzamento path affinché la richiesta abbia la forma `/s3/{workspace-id}/{key}` invece di un sottodominio dello spazio di lavoro.
4. Imposta come bucket l’ID esatto dello spazio di lavoro restituito da dosya, non il nome visualizzato, lo slug o il nome di una cartella.
5. Riprova con un elenco limitato della radice o una richiesta `HEAD`. Per **SignatureDoesNotMatch**, controlla insieme segreto, percorso canonico, query, intestazioni firmate, hash del corpo, data, regione e servizio; cambiare solo la regione non corregge un altro errore di firma.
6. Se la richiesta riesce, elenca un prefisso di prova consentito e verifica i nomi delle chiavi restituite prima di riprendere il normale carico di lavoro del client.

<figure class="help-screenshot"><a href="/screenshots/developer-s3-overview-2026-10-13.webp"><img src="/screenshots/developer-s3-overview-2026-10-13.webp" alt="Riferimento per correggere endpoint o regione S3: pagina panoramica dell’accesso compatibile con S3 di dosya." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Riferimento per correggere endpoint o regione S3: pagina panoramica dell’accesso compatibile con S3 di dosya. <a href="/screenshots/developer-s3-overview-2026-10-13.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

Il client firma il percorso reale della richiesta `/s3` e raggiunge il bucket dello spazio di lavoro previsto. Un elenco valido restituisce solo spazi di lavoro e oggetti consentiti da chiave API, ruolo del membro ed eventuale cartella di ancoraggio.

**InvalidAccessKeyId** indica un ID di accesso S3 sconosciuto o revocato. **SignatureDoesNotMatch** indica che client e gateway hanno calcolato richieste canoniche o chiavi di firma diverse; non prova che il problema sia causato da una regione diversa da `us-east-1`. **NoSuchBucket** indica che l’ID dello spazio di lavoro è errato o non disponibile per questo utente.

## Guide correlate

- [Connettersi con strumenti compatibili con S3](/integrations/s3-connect)
- [Risolvere i problemi di accesso S3](/troubleshooting/s3)
