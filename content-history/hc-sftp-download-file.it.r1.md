---
{
  "articleId": "hc-sftp-download-file",
  "locale": "it",
  "revision": 1,
  "title": "Scaricare un file tramite SFTP",
  "summary": "Scarica un file dosya tramite SFTP, verifica il numero di byte locali o il checksum e scopri letture con offset, permessi ed errori dovuti a percorsi non aggiornati.",
  "category": "integrations",
  "articleSlug": "sftp-download-file",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Codice verificato localmente il 2026-10-14 rispetto a apps/ftp-server/src/sftp.ts, apps/ftp-server/src/vfs.ts, apps/ftp-server/src/api.ts, apps/ftp-server/src/block-cache.ts e packages/test-harness/tests/sftp.int.test.ts. Nessun oggetto di produzione è stato scaricato.",
  "related": [
    "hc-sftp-connect",
    "hc-sftp-restricted-key"
  ],
  "keywords": [
    "scaricare file sftp",
    "operazioni client SFTP",
    "guida dosya",
    "integrazione archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "ec2badf29d6a0232f95ea9a453c1f0e8b8f0020fe8b3dbebebecf0a6d5706ea5"
}
---
SFTP di dosya supporta letture ordinarie e con offset. I file sotto 64 MiB usano un percorso di lettura in memoria; quelli da 64 MiB in su usano richieste a intervalli limitati, quindi un download grande può avviarsi più lentamente o procedere a velocità diversa. Non esiste un limite di dimensione del download SFTP, ma limiti di ruolo, chiave, traffico in uscita e concorrenza possono comunque rifiutare la richiesta.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/sftp-download-file-help-workflow-2026-10-14.webp" data-light-href="/screenshots/sftp-download-file-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/sftp-download-file-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/sftp-download-file-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/sftp-download-file-help-workflow-2026-10-14.webp" alt="Procedura in quattro passaggi: annotare percorso e dimensione remoti, scaricare in un nuovo percorso locale, confrontare byte e SHA-256 e riprendere solo se il file è invariato." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Procedura in quattro passaggi: annotare percorso e dimensione remoti, scaricare in un nuovo percorso locale, confrontare byte e SHA-256 e riprendere solo se il file è invariato. <a class="workflow-map-full" href="/screenshots/sftp-download-file-help-workflow-2026-10-14.webp" data-light-href="/screenshots/sftp-download-file-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/sftp-download-file-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

Usa una chiave API **Solo lettura** o **Accesso completo** che includa il protocollo SFTP e lo spazio di lavoro desiderato. Il nome utente deve coincidere esattamente con l’email del proprietario della chiave, incluse maiuscole e minuscole. In `/`, scegli un nome o slug dello spazio di lavoro elencato prima di accedere alle sue cartelle.

## Passaggi

1. Connettiti a `sftp.dosya.dev` sulla porta `2222`, esegui `ls` ed entra nello spazio di lavoro che contiene il file. Annota il percorso remoto e la dimensione indicata da `stat` o dall’elenco del client.
2. Scegli una nuova destinazione locale per non confondere una copia parziale precedente con questo tentativo. In OpenSSH usa `get "remote-name.ext" "./remote-name.ext"`; un client grafico può usare **Scarica**.
3. Attendi il completamento senza una risposta `read failed`, **Permission denied** o **No such file**. Se la cache della cartella segnalava un percorso mancante, questo viene controllato ancora una volta.
4. Confronta il numero di byte locali con l’elenco remoto. Per verificare l’integrità, calcola SHA-256 sul file scaricato e confrontalo con un checksum attendibile o una copia originale verificata separatamente.
5. Se il trasferimento si è fermato ma il file remoto non è cambiato, riprendilo con un client che esegue letture con offset. Ricomincia da zero se nome, dimensione o versione corrente del file remoto sono cambiati durante l’interruzione.
6. Apri il file locale completo, poi elenca di nuovo la cartella remota. Conserva il registro del client e l’operazione esatta se un secondo download restituisce byte diversi; SFTP non offre una shell né un comando hash sul server.

<figure class="help-screenshot"><a href="/screenshots/developer-sftp-overview-2026-10-13.webp"><img src="/screenshots/developer-sftp-overview-2026-10-13.webp" alt="Panoramica SFTP di dosya con una scheda Transfer che mostra i comandi put e get, incluso get per il download." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Panoramica SFTP di dosya con una scheda Transfer che mostra i comandi put e get, incluso get per il download. <a href="/screenshots/developer-sftp-overview-2026-10-13.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

**Permission denied** può indicare che il ruolo nello spazio di lavoro non consente SFTP o il download. **No such file** comprende percorsi assenti o nascosti e un file sostituito può rendere obsoleto un identificativo in cache; il gateway aggiorna il percorso una volta quando il vecchio oggetto restituisce 404. Le letture soggette a limiti di frequenza rispettano `Retry-After` per un massimo di tre nuovi tentativi, mentre gli errori temporanei di rete GET o 500/502/504 ricevono al massimo due nuovi tentativi.

Un download riuscito crea solo una copia locale. Non rimuove, condivide o modifica il file remoto dosya e un’eliminazione locale non può influire sullo spazio di archiviazione cloud, a meno che il client non invii un’eliminazione remota separata.

## Risultato previsto

Un file locale completo si trova nella destinazione scelta, la sua dimensione corrisponde all’elenco remoto attuale e l’eventuale confronto del checksum usa i byte effettivamente scaricati. L’originale resta nello stesso spazio di lavoro e nella stessa cartella dosya.

## Guide correlate

- [Connettere un client SFTP](/integrations/sftp-connect)
- [Connettersi con SFTP usando una chiave limitata](/integrations/sftp-restricted-key)
