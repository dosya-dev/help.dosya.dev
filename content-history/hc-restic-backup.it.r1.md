---
{
  "articleId": "hc-restic-backup",
  "locale": "it",
  "revision": 1,
  "title": "Copia di sicurezza con restic su dosya",
  "summary": "Crea un repository restic cifrato in uno spazio di lavoro dosya tramite S3, esegui le copie, controlla il repository e ripristina i file.",
  "category": "integrations",
  "articleSlug": "restic-backup",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "Verificato localmente il 2026-12-18 sul codice sorgente, nei file apps/api/src/lib/s3/host-style.ts, apps/api/src/lib/s3/bucket-alias.ts, apps/api/src/pages/s3/[...path].ts, apps/api/src/lib/s3/router.ts, apps/api/src/lib/s3/operations/{subresources,delete-object,delete-objects,list-objects,put-object}.ts, apps/api/wrangler.jsonc, apps/web/src/pages/integrations/s3.tsx, apps/web/src/lib/integrations.ts, apps/web/src/i18n/messages/en.json e nelle guide esistenti s3-connect, nas-backup, duplicati e api-key-backup. I comandi restic seguono le opzioni S3 di restic e non sono stati eseguiti in produzione; non è stato provato se una chiave Copia di sicurezza riesca a completare una copia restic.",
  "related": [
    "hc-kopia-backup",
    "hc-s3-connect",
    "hc-api-key-scopes",
    "hc-trash-retention",
    "hc-s3-fix-signature-time-error"
  ],
  "keywords": [
    "restic",
    "restic s3",
    "backup restic su dosya",
    "repository restic",
    "restic init endpoint s3",
    "ripristino restic",
    "backup cifrato compatibile s3"
  ],
  "sourceRevision": 1,
  "sourceHash": "b4bbbb44e0b0b55fbe686b0ec9295bc92f5b51571761191c728f783fa7fe1529"
}
---
restic è un programma di copia di sicurezza a riga di comando che cifra i dati prima che lascino il computer. dosya conserva il repository come normali file in uno spazio di lavoro, raggiungibile tramite il nostro gateway S3. Password, snapshot e regole di conservazione restano in restic, quindi custodisci bene la password: senza di essa non possiamo aprire il repository.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/restic-backup-help-workflow-2026-12-18.webp" data-light-href="/screenshots/restic-backup-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/restic-backup-help-workflow-2026-12-18-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/restic-backup-help-workflow-2026-12-18-dark.webp" type="image/webp" /><img src="/screenshots/restic-backup-help-workflow-2026-12-18.webp" alt="Quattro riquadri mostrano la creazione delle credenziali S3, l’impostazione delle variabili d’ambiente di restic, l’esecuzione di una copia e il ripristino in una cartella di prova." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>restic comunica con s3.dosya.dev usando lo spazio di lavoro come bucket e una cartella a tua scelta come repository. <a class="workflow-map-full" href="/screenshots/restic-backup-help-workflow-2026-12-18.webp" data-light-href="/screenshots/restic-backup-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/restic-backup-help-workflow-2026-12-18-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Prima di iniziare

- In dosya apri **Integrazioni → S3** nello spazio di lavoro di destinazione. In **Impostazioni di connessione** copia il nome del bucket in minuscolo che inizia con `ws-`. Apre lo stesso spazio di lavoro dell’ID mostrato accanto a **Bucket**.
- Usa l’endpoint `s3.dosya.dev`, non `api.dosya.dev/s3`. restic interpreta la prima parte del percorso come bucket, quindi con la forma `/s3` cercherebbe un bucket chiamato `s3`.
- Controlla che l’orologio del computer sia corretto. Se è sfasato di qualche minuto, tutte le richieste firmate vengono rifiutate.

## Quale permesso dare alla chiave

restic elimina file durante il normale funzionamento. Dopo ogni comando rimuove i propri file di blocco, e `forget --prune` cancella i dati che nessuno snapshot usa più. Una chiave **Copia di sicurezza** non può eliminare nulla, quindi scegli **Accesso completo** e limitala: consenti solo **Gateway S3** e vincolala allo **Spazio di lavoro** di destinazione.

## Passaggi

1. Apri **Profilo → Chiavi API → Crea una chiave API**, scegli **Accesso completo** e in **Restrizioni e scadenza** seleziona **Solo quelli che scelgo**, **Gateway S3** e il tuo spazio di lavoro. Seleziona **Genera la chiave**.
2. Espandi la riga della chiave, seleziona **Attiva** accanto a **Credenziali S3** e salva **ID chiave di accesso** e **Chiave di accesso segreta**. La chiave segreta viene mostrata una sola volta.
3. In un terminale imposta i dati di connessione, sostituendo bucket e cartella con i tuoi:

   ```
   export AWS_ACCESS_KEY_ID="DOSYA..."
   export AWS_SECRET_ACCESS_KEY="your-secret"
   export AWS_DEFAULT_REGION="us-east-1"
   export RESTIC_REPOSITORY="s3:https://s3.dosya.dev/ws-yourbucketname/restic/laptop"
   ```

4. Crea il repository con `restic -o s3.bucket-lookup=path init`. Quando richiesto, scegli una password e conservala fuori da questo computer.
5. Copia una cartella con `restic -o s3.bucket-lookup=path backup ~/Documents`, poi esegui `restic -o s3.bucket-lookup=path check` per confermare che il repository è leggibile.
6. Ripristina in una cartella vuota con `restic -o s3.bucket-lookup=path restore latest --target ~/restic-restore-test` e apri alcuni dei file ripristinati.

## Conservazione e spazio

Per sfoltire i vecchi snapshot esegui, per esempio, `restic -o s3.bucket-lookup=path forget --keep-daily 7 --keep-weekly 4 --prune`. I file che restic elimina finiscono nel cestino dello spazio di lavoro e continuano a occupare spazio finché non vengono rimossi definitivamente, dopo sette giorni con il piano gratuito o dopo 30 giorni con un piano a pagamento. Tieni conto di questo margine.

Lascia che sia restic a gestire il repository. Rinominare, spostare o eliminare file nella cartella del repository in dosya può danneggiarlo. Se un’esecuzione non va a buon fine con `SlowDown` o con lo stato 429, attendi e riprova con meno processi in parallelo.

## Risultato previsto

`restic snapshots` elenca la tua copia, `restic check` non segnala errori e i file ripristinati si aprono normalmente. Nella sezione File la cartella del repository compare sotto `restic/laptop` nello spazio di lavoro.

## Guide correlate

- [Copia di sicurezza con Kopia su dosya](/integrations/kopia-backup)
- [Collegare un client compatibile con S3](/integrations/s3-connect)
- [Scegli il permesso di lettura, caricamento, copia di sicurezza o accesso completo per la chiave API](/developers/api-key-scopes)
- [Capire la conservazione automatica nel cestino](/files/trash-retention)
