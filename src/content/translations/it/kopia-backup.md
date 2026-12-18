---
{
  "articleId": "hc-kopia-backup",
  "locale": "it",
  "revision": 1,
  "title": "Copia di sicurezza con Kopia su dosya",
  "summary": "Crea un repository Kopia cifrato in uno spazio di lavoro dosya tramite S3, acquisisci snapshot, verificali e ripristina i file.",
  "category": "integrations",
  "articleSlug": "kopia-backup",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "Verificato localmente il 2026-12-18 sul codice sorgente, nei file apps/api/src/lib/s3/host-style.ts, apps/api/src/lib/s3/bucket-alias.ts, apps/api/src/pages/s3/[...path].ts, apps/api/src/lib/s3/router.ts, apps/api/src/lib/s3/operations/{subresources,delete-object,delete-objects,list-objects,put-object}.ts, apps/api/src/lib/s3/operations/list-objects.bounded-reads.unit.test.ts, apps/api/wrangler.jsonc, apps/web/src/pages/integrations/s3.tsx, apps/web/src/lib/integrations.ts, apps/web/src/i18n/messages/en.json e nelle guide esistenti s3-connect, nas-backup, duplicati e api-key-backup. I comandi Kopia seguono le opzioni S3 di Kopia e non sono stati eseguiti in produzione; non è stato provato se una chiave Copia di sicurezza riesca a completare uno snapshot Kopia.",
  "related": [
    "hc-restic-backup",
    "hc-s3-connect",
    "hc-api-key-scopes",
    "hc-trash-retention",
    "hc-s3-fix-signature-time-error"
  ],
  "keywords": [
    "kopia",
    "kopia s3",
    "backup kopia su dosya",
    "creare repository kopia s3",
    "ripristino kopia",
    "manutenzione kopia",
    "backup cifrato compatibile s3"
  ],
  "sourceRevision": 1,
  "sourceHash": "9c13f7e47a6a7fd05130eb7b5ec47640e6be6be4e5478a39f78c6baf2eb33772"
}
---
Kopia crea snapshot cifrati e deduplicati delle tue cartelle e funziona dalla riga di comando o con l’app KopiaUI. dosya conserva il repository come normali file in uno spazio di lavoro, raggiungibile tramite il nostro gateway S3. La password del repository e i criteri degli snapshot restano in Kopia: se perdi la password, non possiamo recuperare il repository.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/kopia-backup-help-workflow-2026-12-18.webp" data-light-href="/screenshots/kopia-backup-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/kopia-backup-help-workflow-2026-12-18-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/kopia-backup-help-workflow-2026-12-18-dark.webp" type="image/webp" /><img src="/screenshots/kopia-backup-help-workflow-2026-12-18.webp" alt="Quattro riquadri mostrano la creazione delle credenziali S3, la creazione del repository Kopia, l’acquisizione di uno snapshot e il suo ripristino in una cartella di prova." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Kopia si collega a s3.dosya.dev usando lo spazio di lavoro come bucket e un prefisso che tiene ogni repository nella propria cartella. <a class="workflow-map-full" href="/screenshots/kopia-backup-help-workflow-2026-12-18.webp" data-light-href="/screenshots/kopia-backup-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/kopia-backup-help-workflow-2026-12-18-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Prima di iniziare

- Nello spazio di lavoro di destinazione apri **Integrazioni → S3**. In **Impostazioni di connessione** copia il nome del bucket in minuscolo che inizia con `ws-`. Porta allo stesso spazio di lavoro dell’ID accanto a **Bucket**.
- Indica a Kopia l’host `s3.dosya.dev` come endpoint. Kopia accetta solo il nome dell’host, quindi `api.dosya.dev/s3` qui non funziona.
- Controlla che l’orologio del computer sia preciso: le richieste firmate non vanno a buon fine se l’ora si discosta.
- Non impostare `--retention-mode` né `--retention-period`. Richiedono S3 Object Lock, che il nostro gateway non offre.

## Quale permesso dare alla chiave

Kopia elimina oggetti come parte del lavoro ordinario: la manutenzione, che avvia anche da sola dopo gli snapshot, rimuove i blob di indice e di dati non più necessari. Una chiave **Copia di sicurezza** rifiuta qualsiasi eliminazione, quindi usa **Accesso completo**, consentita solo per **Gateway S3** e vincolata allo **Spazio di lavoro** delle copie.

## Passaggi

1. Apri **Profilo → Chiavi API → Crea una chiave API**, scegli **Accesso completo**, poi in **Restrizioni e scadenza** seleziona **Solo quelli che scelgo**, **Gateway S3** e lo spazio di lavoro. Seleziona **Genera la chiave**.
2. Espandi la nuova chiave, seleziona **Attiva** accanto a **Credenziali S3** e copia **ID chiave di accesso** e **Chiave di accesso segreta** prima di chiudere la finestra.
3. Crea il repository sostituendo bucket e credenziali con i tuoi:

   ```
   kopia repository create s3 \
     --bucket=ws-yourbucketname \
     --prefix=kopia/laptop/ \
     --endpoint=s3.dosya.dev \
     --region=us-east-1 \
     --access-key=DOSYA... \
     --secret-access-key=your-secret
   ```

4. Quando richiesto, scegli una password per il repository e conservane una copia lontano da questo computer.
5. Acquisisci uno snapshot con `kopia snapshot create ~/Documents`, poi esegui `kopia snapshot verify` per rileggerlo.
6. Trova l’ID dello snapshot con `kopia snapshot list ~/Documents`, ripristinalo con `kopia restore <snapshot-id> ~/kopia-restore-test` e apri alcuni file.

Su un altro computer usa `kopia repository connect s3` con le stesse opzioni e la stessa password per raggiungere il repository.

## Conservazione e spazio

Kopia applica un proprio criterio di conservazione, impostato con `kopia policy set`. Quando la manutenzione rimuove dei blob, questi finiscono nel cestino dello spazio di lavoro e continuano a occupare spazio finché non vengono eliminati definitivamente: dopo sette giorni se il proprietario ha il piano gratuito, dopo 30 giorni con un piano a pagamento. Alcuni piccoli file di Kopia vengono riscritti spesso, e ogni riscrittura conserva una copia precedente nella cronologia delle versioni di quel file.

Lascia la cartella del repository a Kopia. Spostare, rinominare o eliminare i suoi file in dosya può rendere illeggibili gli snapshot. Se i comandi non vanno a buon fine con `SlowDown` o con lo stato HTTP 429, fai una pausa ed esegui meno processi alla volta.

## Risultato previsto

`kopia snapshot list` mostra lo snapshot, `kopia snapshot verify` termina senza errori e i file ripristinati si aprono. Nella sezione File il repository compare sotto `kopia/laptop` nello spazio di lavoro.

## Guide correlate

- [Copia di sicurezza con restic su dosya](/integrations/restic-backup)
- [Collegare un client compatibile con S3](/integrations/s3-connect)
- [Scegli il permesso di lettura, caricamento, copia di sicurezza o accesso completo per la chiave API](/developers/api-key-scopes)
- [Capire la conservazione automatica nel cestino](/files/trash-retention)
