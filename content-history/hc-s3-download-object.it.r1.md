---
{
  "articleId": "hc-s3-download-object",
  "locale": "it",
  "revision": 1,
  "title": "Scaricare un oggetto con un client S3",
  "summary": "Scarica un oggetto dosya tramite il gateway S3 con AWS CLI, usando endpoint, regione, bucket dello spazio di lavoro e permessi di lettura documentati.",
  "category": "integrations",
  "articleSlug": "s3-download-object",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Codice verificato localmente il 2026-10-14 rispetto a apps/web/src/pages/integrations/s3.tsx, apps/web/src/lib/integrations.ts, apps/api/src/pages/s3/[...path].ts, apps/api/src/lib/s3/auth.ts, apps/api/src/lib/s3/operations/get-object.ts, apps/api/src/lib/s3/operations/head-object.ts e ai test dei percorsi S3 e delle cartelle di ancoraggio. Nessun oggetto di produzione è stato scaricato. Correzione circoscritta verificata sulle fonti il 2026-10-22 rispetto al riferimento AWS CLI configure (https://docs.aws.amazon.com/cli/latest/reference/configure/), alla configurazione AWS S3 (https://docs.aws.amazon.com/cli/latest/topic/s3-config.html) e alla guida sul profilo dedicato in apps/help/src/content/articles/s3-aws-cli-connect.md: sostituiti argomenti contenenti segreti e scritture sul profilo predefinito con configurazione interattiva di un profilo nominato, indirizzamento path locale al profilo e scelta esplicita del profilo in ogni comando remoto. La data di revisione dell’intero articolo e le immagini mantengono l’ambito originale. Non sono state inserite credenziali né eseguite richieste remote.",
  "related": [
    "hc-s3-connect",
    "hc-s3-permissions"
  ],
  "keywords": [
    "scaricare oggetto s3",
    "download archiviazione cloud AWS CLI",
    "endpoint dosya S3",
    "credenziali S3 sola lettura"
  ],
  "sourceRevision": 6,
  "sourceHash": "321e5d15247163ff15fb636625c038fa5e4b1a1b788a83f6a724261da0f34c0a"
}
---
dosya espone ogni spazio di lavoro tramite un bucket compatibile con S3. L’endpoint è `https://api.dosya.dev/s3`, la regione di firma è `us-east-1` e il nome del bucket è l’ID dello spazio di lavoro mostrato in **Integrazioni → S3**.

<figure class="help-screenshot"><a href="/screenshots/s3-download-object-help-workflow-2026-10-14.webp"><img src="/screenshots/s3-download-object-help-workflow-2026-10-14.webp" alt="Procedura AWS CLI per scaricare un oggetto con endpoint S3 di dosya, regione us-east-1, bucket con ID dello spazio di lavoro, chiave dell’oggetto e percorso locale." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Individua il bucket dello spazio di lavoro e la chiave relativa dell’oggetto, controllane la lunghezza e copia i byte in un percorso locale scelto. <a href="/screenshots/s3-download-object-help-workflow-2026-10-14.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Preparare credenziali e permessi

Il ruolo nello spazio di lavoro deve consentire **Gateway S3**, accesso ai file e download. Se S3 è negato, la pagina mostra **Il tuo ruolo non consente di usare il gateway S3**. Un proprietario o amministratore deve modificare il ruolo.

In **Profilo → Chiavi API**, crea una chiave **Solo lettura** e limita i protocolli a **Gateway S3** se la credenziale serve solo per i download. Associa credenziali S3 alla chiave API. dosya mostra la chiave di accesso segreta una sola volta: copiala in un archivio sicuro delle credenziali al momento della creazione.

Un vincolo allo spazio di lavoro può limitare la credenziale al bucket previsto. È supportata anche una cartella di ancoraggio: diventa `/` per la vista S3, quindi le chiavi degli oggetti sono relative a essa e i percorsi superiori o adiacenti non sono raggiungibili.

Scegli un nuovo profilo AWS CLI dedicato a questo download. Controlla prima `aws configure list-profiles`; se `dosya-download-test` esiste già, usa sempre un altro nome inutilizzato nei comandi seguenti.

Inserisci in modo interattivo l’ID di accesso S3 e il segreto mostrati:

```sh
aws configure --profile dosya-download-test
```

Alle richieste inserisci ID di accesso S3, relativo segreto, `us-east-1` e `json`. Non inserire il segreto come argomento di un comando e non usare una sessione di terminale registrata: la richiesta evita la cronologia della shell ma non garantisce che le credenziali digitate siano nascoste. Per impostazione predefinita AWS CLI salva le credenziali in `~/.aws/credentials` e le impostazioni in `~/.aws/config`. Sono file locali, non un archivio password cifrato; mantienili privati e fuori da trascrizioni condivise o repository.

Imposta l’indirizzamento path solo per questo profilo:

```sh
aws configure set s3.addressing_style path --profile dosya-download-test
```

Mantieni `--profile dosya-download-test` in ogni comando remoto affinché la procedura non usi né modifichi il profilo predefinito.

## Passaggi

1. Copia l’ID dello spazio di lavoro da **Integrazioni → S3** e individua la chiave esatta dell’oggetto elencando un prefisso limitato:

   ```sh
   aws --profile dosya-download-test --endpoint-url https://api.dosya.dev/s3 --region us-east-1 \
     s3api list-objects-v2 --bucket WORKSPACE_ID --prefix 'path/to/'
   ```

2. Controlla `ContentLength` dell’oggetto S3 senza scaricarne il contenuto:

   ```sh
   aws --profile dosya-download-test --endpoint-url https://api.dosya.dev/s3 --region us-east-1 \
     s3api head-object --bucket WORKSPACE_ID --key 'path/to/object.bin'
   ```

3. Scegli un nuovo nome di file locale o crea una copia di sicurezza del percorso attuale. `aws s3 cp` può sostituire la destinazione locale indicata nel comando.
4. Scarica l’oggetto:

   ```sh
   aws --profile dosya-download-test --endpoint-url https://api.dosya.dev/s3 --region us-east-1 \
     s3 cp 's3://WORKSPACE_ID/path/to/object.bin' './object.bin'
   ```

5. Confronta il numero di byte locali con `ContentLength` di `head-object`. Se la fonte originale ha un checksum attendibile ottenuto separatamente, calcola lo stesso algoritmo in locale e confrontalo; non presumere che ogni ETag S3 sia un hash del contenuto portabile.

<figure class="help-screenshot"><a href="/screenshots/developer-s3-overview-2026-10-13.webp"><img src="/screenshots/developer-s3-overview-2026-10-13.webp" alt="Pagina integrazione S3 di dosya con creazione delle credenziali, endpoint del gateway, regione us-east-1 e ID del bucket dello spazio di lavoro attivo." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>L’integrazione S3 fornisce i tre dati di connessione richiesti da AWS CLI: endpoint, regione di firma e bucket con ID dello spazio di lavoro. <a href="/screenshots/developer-s3-overview-2026-10-13.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risoluzione dei problemi

- `AccessDenied: API key scope 'upload' cannot download files` indica che la chiave consente solo il caricamento; crea invece una chiave di sola lettura o con accesso completo.
- `AccessDenied: Access denied` indica che il ruolo non ha accesso generale ai file. `AccessDenied: Download not allowed` identifica il permesso separato di download.
- `NoSuchBucket` indica di solito che l’ID dello spazio di lavoro è errato, la chiave è vincolata altrove o l’utente non appartiene più allo spazio di lavoro.
- `NoSuchKey` indica che il percorso relativo non corrisponde a un file visibile e attivo. Anche i contenuti nascosti risultano assenti e una chiave vincolata a una cartella deve omettere ogni segmento sopra la cartella di ancoraggio.
- `AccessDenied: Object is locked` indica che il file o una cartella superiore ha un blocco completo. Lo sblocco personale nell’app web non rende consentito il download tramite richiesta S3.
- `SignatureDoesNotMatch` richiede di controllare coppia di chiavi di accesso, endpoint e regione di firma `us-east-1`. Non puoi rigenerare solo il segreto, perché è mostrato una sola volta; se lo perdi, associa una nuova coppia di credenziali S3.
- Un intervallo di byte non soddisfacibile restituisce HTTP `416` con `Content-Range: bytes */SIZE`; dopo aver controllato la dimensione attuale dell’oggetto, riprova senza l’intervallo non più valido.

Il download è di sola lettura per dosya: non rimuove, sposta o modifica l’oggetto nel cloud. Sostituire un percorso di output locale esistente ha effetto in locale e non è recuperabile da dosya, a meno che non esista un’altra copia locale.

## Risultato previsto

AWS CLI termina correttamente, la dimensione del file locale coincide con `ContentLength` S3 e un checksum noto indipendentemente corrisponde, quando disponibile. L’oggetto di origine resta nello stesso percorso dello spazio di lavoro dosya senza modifiche nel cloud.

## Guide correlate

- [Connettere un client S3](/integrations/s3-connect)
- [Limitare i permessi S3](/developers/s3-permissions)
