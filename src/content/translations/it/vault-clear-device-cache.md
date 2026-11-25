---
{
  "articleId": "hc-vault-clear-device-cache",
  "locale": "it",
  "revision": 1,
  "title": "Svuotare in sicurezza la cache Vault obsoleta del dispositivo",
  "summary": "Cancella in sicurezza solo lo stato Vault locale: termina i trasferimenti, usa il blocco, comprendi i dati sugli spazi conservati ed evita il comando irreversibile di distruzione.",
  "category": "files",
  "articleSlug": "vault-clear-device-cache",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Verificato rispetto a apps/web/src/stores/e2ee.ts, apps/web/src/components/e2ee/unlock-gate.tsx, apps/web/src/components/e2ee/encrypted-browser.tsx, apps/api/src/pages/api/e2ee/user-keys.ts e packages/e2ee-client/src/file.ts il 2026-10-14. Il comportamento in produzione non è stato verificato; questa revisione è in attesa di pubblicazione.",
  "related": [
    "hc-vault-recovery",
    "hc-vault-unlock-troubleshooting"
  ],
  "keywords": [
    "vault svuotare cache dispositivo",
    "recupero e diagnostica Vault",
    "Guida di dosya",
    "spazio di archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "9eee254bd96f13bfc97434a972d99714ec673adcb98c8d69a86c886ca5898de1"
}
---
I segreti Vault esistono solo in memoria. L’archivio persistente browser conserva dati non segreti sugli spazi: ID, nomi, riferimenti di proprietà, raggruppamento per spazio di lavoro e stato condiviso. Non conserva password del Vault, chiave di recupero, chiave privata, sessione o byte dei file.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/vault-clear-device-cache-workflow-map-2026-10-14.webp" data-light-href="/screenshots/vault-clear-device-cache-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/vault-clear-device-cache-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/vault-clear-device-cache-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/vault-clear-device-cache-workflow-map-2026-10-14.webp" alt="Schema in quattro passaggi adattato al tema: termina i trasferimenti Vault, scegli il blocco, cancella i dati del sito dosya e scarica un file noto dallo spazio previsto." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>La procedura usa i controlli esistenti del browser e del Vault senza inventare un pulsante di ripristino nell’app. <a class="workflow-map-full" href="/screenshots/vault-clear-device-cache-workflow-map-2026-10-14.webp" data-light-href="/screenshots/vault-clear-device-cache-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/vault-clear-device-cache-workflow-map-2026-10-14-dark.webp">Apri lo screenshot a dimensioni originali</a>.</figcaption></figure>

## Passaggi

1. Attendi che il Vault non mostri più la schermata di caricamento e che ogni caricamento abbia prodotto **Caricato** o **Impossibile caricare**. Non esiste una coda di trasferimento persistente da riprendere dopo la cancellazione dello stato del browser.
2. Scegli **Blocca** nell’intestazione del Vault. Questo elimina subito dalla memoria sessione, spazio aperto, elementi decifrati, elenco dei membri ed errore corrente.
3. Ricarica il Vault e sbloccalo di nuovo. Usa prima questo ripristino supportato: conserva l’elenco locale dei dati non segreti sugli spazi e recupera lo stato cifrato con una nuova sessione.
4. Se restano nomi di spazi obsoleti, esci e cancella i dati del sito dosya nelle impostazioni del browser. Questo rimuove il record localStorage `dosya_e2ee` e gli altri dati del sito, quindi dovrai accedere di nuovo.
5. Torna a **Vault** e sbloccalo di nuovo usando la password del Vault o **Usa chiave di recupero**. Lascia che dosya elenchi gli spazi disponibili per l’identità sul server.
6. Apri lo spazio e la cartella desiderati, poi scarica un piccolo file noto. Una decifratura riuscita dimostra che i dati cloud e l’identità corrente corrispondono ancora.

<figure class="help-screenshot"><a href="/screenshots/vault-recovery-unlock-2026-10-12.webp"><img src="/screenshots/vault-recovery-unlock-2026-10-12.webp" alt="Schermata di sblocco Vault con chiave di recupero, comandi di sblocco, uso della password del Vault e distruzione del Vault per ricominciare." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Dopo aver cancellato lo stato locale, usa la password del Vault o la chiave di recupero salvata per ricreare la sessione in memoria. <a href="/screenshots/vault-recovery-unlock-2026-10-12.webp">Apri lo screenshot a dimensioni originali</a>.</figcaption></figure>

**Evita il comando sbagliato.** **Elimina il Vault e ricomincia** non svuota la cache. Elimina definitivamente identità Vault, autorizzazioni e appartenenze agli spazi dell’utente dopo la conferma della password dell’account. Gli altri membri mantengono identità e accesso ai dati degli spazi condivisi. La 2FA con app di autenticazione richiede anche un codice corrente; un account con 2FA via email deve passare a un’app di autenticazione prima che la distruzione sia disponibile.

## Risultato previsto

Una nuova sessione in memoria carica metadati e file cifrati degli spazi senza eliminare contenuti dal server. Se cancelli i dati del sito, perdi solo i dati non segreti conservati nel browser; l’identità Vault resta intatta.

## Guide correlate

- [Recuperare l’accesso al Vault con le credenziali salvate](/files/vault-recovery)
- [Risolvere gli errori di sblocco del Vault](/troubleshooting/vault-unlock)
