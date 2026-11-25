---
{
  "articleId": "hc-api-key-folder",
  "locale": "it",
  "revision": 1,
  "title": "Limitare una chiave API a una cartella dello spazio di lavoro",
  "summary": "Associa una credenziale a una cartella per WebDAV o S3, verifica la struttura montata e scopri cosa succede se sposti la cartella nel cestino o la elimini definitivamente.",
  "category": "developers",
  "articleSlug": "api-key-folder-access",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Verificato localmente il 2026-10-15 rispetto a apps/api/src/pages/webdav/[...path].ts, apps/api/src/pages/webdav/[...path].anchor-homes.unit.test.ts, apps/api/src/pages/s3/[...path].ts, apps/api/src/pages/s3/[...path].unit.test.ts, apps/api/src/pages/api/me/api-keys/s3-credentials.ts, apps/api/src/lib/access/gate.ts, apps/api/src/middleware.ts, apps/api/src/lib/access/folder-scoped-keys.ts, apps/ftp-server/src/sftp.ts e apps/web/src/components/api-keys/api-keys-section.tsx. Stato produzione: il comportamento dell'ancoraggio sul servizio attivo va ricontrollato dopo la pubblicazione.",
  "related": [
    "hc-api-key",
    "hc-api-key-scopes",
    "hc-workspace-folder-access"
  ],
  "keywords": [
    "chiave API limitata a una cartella",
    "chiave spazio di lavoro",
    "ancoraggio cartella",
    "credenziale limitata",
    "archiviazione cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "ec9e9d1aaa4740e5769171a4bfb75305bc80a2b3cc5a8cec62661e2a179c6404"
}
---
La cartella di ancoraggio diventa la radice visibile della credenziale, insieme al suo contenuto. La restrizione si applica ai gateway WebDAV e S3, non a REST o SFTP.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-key-folder-access-workflow-map-2026-10-14.webp" data-light-href="/screenshots/api-key-folder-access-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/api-key-folder-access-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-key-folder-access-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-key-folder-access-workflow-map-2026-10-14.webp" alt="Quattro pannelli mostrano scelta dell’ancoraggio a cartella, la preparazione di credenziali WebDAV o di quelle S3 visibili una volta, controllo del ruolo e il rifiuto di un percorso parallelo." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Quattro pannelli mostrano scelta dell’ancoraggio a cartella, la preparazione di credenziali WebDAV o di quelle S3 visibili una volta, controllo del ruolo e il rifiuto di un percorso parallelo. <a class="workflow-map-full" href="/screenshots/api-key-folder-access-workflow-map-2026-10-14.webp" data-light-href="/screenshots/api-key-folder-access-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/api-key-folder-access-workflow-map-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Combinazione supportata

Apri **Profilo → Chiavi API**, scegli **Crea una chiave API**, poi espandi **Restrizioni e scadenza**. In **Quale ambito di accesso ha?**, scegli uno spazio di lavoro e usa **Scegli cartella…**. Il titolo del selettore è **Limita la chiave a una cartella** e la conferma è **Seleziona cartella**.

Scegli **WebDAV** o **Gateway S3** in Protocolli. Il ruolo nello spazio di lavoro deve includere `access_webdav` per WebDAV o `access_s3` per S3. REST risponde in JSON con `This API key is anchored at a folder and can only be used over WebDAV or the S3 gateway`; un client SFTP segnala invece un errore di autenticazione o della richiesta al gateway.

## Passaggi

1. Crea una struttura di prova nello spazio di lavoro, con un file nella cartella di ancoraggio desiderata e un altro in una cartella allo stesso livello.
2. Nella finestra della chiave, scegli il permesso operativo necessario, limita l'accesso allo spazio di lavoro, scegli la cartella di ancoraggio tramite **Scegli cartella…** e consenti WebDAV o S3.
3. Genera il segreto `dos_…` per WebDAV. Per S3, espandi la chiave salvata, scegli **Attiva** in **Credenziali S3** e copia **ID chiave di accesso**, **Chiave di accesso segreta**, **Indirizzo del servizio** e **Regione** mostrati una sola volta.
4. Verifica che il ruolo del membro abbia il permesso per il protocollo corrispondente, poi monta WebDAV o accedi allo spazio di lavoro S3 e verifica che la radice sia la cartella scelta.
5. Leggi o scrivi l'elemento di prova nella struttura, secondo il permesso della chiave.
6. Richiedi il percorso parallelo e verifica che l'accesso sia negato, poi revoca la chiave di prova dopo aver registrato il limite verificato.

## Ciclo di vita dell'ancoraggio

Ambito, protocollo, ruolo attuale del membro, blocchi e altre condizioni della chiave continuano ad applicarsi. WebDAV restituisce messaggi come `This API key is not permitted to use WebDAV` o `This role is not permitted to use WebDAV`. S3 restituisce una risposta XML `AccessDenied` con il messaggio equivalente del gateway o del ruolo. La limitazione del membro a una cartella può restringere ulteriormente la credenziale; se le limitazioni sono incompatibili, viene restituito `This API key is anchored outside your permitted folder`.

Se sposti la cartella di ancoraggio nel cestino, WebDAV e S3 rispondono con `This API key's anchor folder is no longer available`. Se la ripristini, il suo ID può tornare utilizzabile. Se elimini definitivamente la cartella o una struttura che la contiene, vengono eliminate tutte le chiavi ancorate nella parte eliminata e svuotate le relative cache di autenticazione REST/S3; la rimozione delle chiavi è irreversibile.

Se sposti o rinomini una cartella di ancoraggio attiva, l'ID salvato resta invariato: i client vedono la stessa struttura nella nuova posizione o con il nuovo nome, senza ricevere una credenziale con un nuovo ambito.

## Risultato previsto

La radice del protocollo mostra la cartella scelta e il suo contenuto; i dati paralleli sono irraggiungibili. Se la cartella è nel cestino o è stata eliminata definitivamente, l'accesso viene negato senza ampliarne l'ambito.

<figure class="help-screenshot"><a href="/screenshots/api-key-restrictions-2026-10-10.webp"><img src="/screenshots/api-key-restrictions-2026-10-10.webp" alt="Controlli dosya per limitare una chiave API a uno spazio di lavoro, una cartella e alcuni protocolli." width="582" height="867" loading="lazy" decoding="async" /></a><figcaption>Combina l'ancoraggio alla cartella con un permesso operativo appropriato. <a href="/screenshots/api-key-restrictions-2026-10-10.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Guide correlate

- [Creare e gestire una chiave API](/developers/api-key)
- [Scegliere il permesso della chiave](/developers/api-key-scopes)
- [Limitare un membro a una cartella](/workspaces/folder-access)
