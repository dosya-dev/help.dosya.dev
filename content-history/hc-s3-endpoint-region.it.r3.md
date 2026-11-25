---
{
  "articleId": "hc-s3-endpoint-region",
  "locale": "it",
  "revision": 3,
  "title": "Impostare indirizzo del servizio e regione in un client S3",
  "summary": "Configura un client S3 con l’indirizzo esatto del servizio dosya, la regione di firma us-east-1, l’indirizzamento per percorso, il contenitore dello spazio di lavoro e le credenziali mostrate una sola volta.",
  "category": "integrations",
  "articleSlug": "s3-endpoint-region",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Verificato localmente per “Set the endpoint and region in an S3 client” rispetto all’implementazione rilasciata il 2026-10-14: `apps/web/src/components/api-keys/api-keys-section.tsx`, `apps/api/src/pages/api/me/api-keys/s3-credentials.ts`, `apps/web/src/lib/integrations.ts`, `packages/prod-smoke/src/lanes/s3.ts`. L’interfaccia di produzione resta instradata da `apps/web/src/router.tsx` e dai corrispondenti gestori API; non è descritto comportamento non rilasciato.",
  "related": [
    "hc-webdav-connect",
    "hc-api-key-protocols"
  ],
  "keywords": [
    "s3 indirizzo del servizio regione",
    "flussi client protocolli",
    "Guida di dosya",
    "spazio di archiviazione cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "f1f555a6fd12f833865536ea57845157e74b37346d92811015404c374c095045"
}
---
Crea credenziali S3 da una chiave API dosya esistente, poi configura i valori esatti del gateway mostrati dalla finestra disponibile nell’app. Il segreto S3 non può essere recuperato dopo l’uscita dalla finestra.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/s3-endpoint-region-workflow-map-2026-10-14.webp" data-light-href="/screenshots/s3-endpoint-region-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/s3-endpoint-region-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/s3-endpoint-region-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/s3-endpoint-region-workflow-map-2026-10-14.webp" alt="Schema in quattro passaggi per configurare l’indirizzo del servizio e la regione di un client S3: abilita S3 nelle impostazioni della chiave API, con la restrizione obbligatoria al gateway S3. Copia l’ID di accesso e il segreto mostrato una sola volta, quindi salvali entrambi prima di chiudere la finestra. Configura l’indirizzo del servizio /s3 e la regione us-east-1 e scegli l’indirizzamento basato sul percorso. Elenca un prefisso di chiave consentito: l’operazione deve essere permessa sia dall’ambito API sia dal ruolo del membro." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Lo schema illustra la configurazione dell’indirizzo del servizio e della regione S3: abilita S3 nelle impostazioni della chiave API con la restrizione al gateway; copia l’ID e il segreto mostrato una sola volta, quindi salvali entrambi prima di chiudere la finestra; configura l’indirizzo del servizio /s3, la regione us-east-1 e l’indirizzamento basato sul percorso; elenca un prefisso consentito rispettando l’ambito API e il ruolo del membro. <a class="workflow-map-full" href="/screenshots/s3-endpoint-region-workflow-map-2026-10-14.webp" data-light-href="/screenshots/s3-endpoint-region-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/s3-endpoint-region-workflow-map-2026-10-14-dark.webp">Apri lo screenshot a dimensioni originali</a>.</figcaption></figure>

## Prima di iniziare

In **Profilo → Chiavi API**, usa una chiave senza restrizioni sui protocolli o che includa esplicitamente **Gateway S3**. Una chiave vincolata a uno spazio di lavoro richiede anche l’appartenenza attuale e un ruolo autorizzato a usare S3. Le chiavi scadute non possono essere abilitate.

Scegli **Solo lettura**, **Solo caricamento** o **Accesso completo** in base all’attività e limita lo spazio di lavoro o la cartella quando possibile. Una cartella di ancoraggio diventa la radice S3 visibile a quella credenziale.

## Passaggi

1. Espandi la riga della chiave API desiderata e scegli **Attiva** nella sezione S3; se non esiste una chiave, creane una e includi **Gateway S3** nelle restrizioni dei protocolli.
2. In **Credenziali S3**, copia **ID chiave di accesso** e **Chiave di accesso segreta** in un profilo client protetto prima di uscire dalla finestra.
3. Imposta **Indirizzo del servizio** su `https://api.dosya.dev/s3` e **Regione** su `us-east-1`, esattamente come mostrato.
4. Abilita l’indirizzamento basato sul percorso e usa l’ID esatto dello spazio di lavoro come nome del contenitore.
5. Elenca, senza modificarli, gli elementi del contenitore o del prefisso consentito dall’ambito della chiave e dal ruolo; una chiave di solo caricamento non può elencare i file esistenti.
6. Verifica che compaia lo spazio di lavoro previsto e che sia restituita una chiave nota e consentita, poi rimuovi le credenziali dalla cronologia del terminale o dai file temporanei.

## Risultato previsto

Il client raggiunge dosya tramite AWS Signature V4 a `/s3/{workspace-id}/…`. La chiave di accesso resta visibile nella riga della chiave API; riaprendo **Credenziali S3** si vede che il segreto non è recuperabile e che la rotazione richiede una nuova chiave API.

Se **Attiva** manca, controlla la restrizione dei protocolli e la scadenza della chiave. Il server rifiuta di creare credenziali S3 per chiavi che escludono S3, chiavi scadute, account che non appartengono più allo spazio di lavoro e ruoli senza accesso S3.

## Guide correlate

- [Collegarsi con WebDAV](/integrations/webdav)
- [Limitare l’accesso ai protocolli](/developers/api-key-protocols)
