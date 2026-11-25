---
{
  "articleId": "hc-file-choose-move-or-copy",
  "locale": "it",
  "revision": 1,
  "title": "Scegliere se spostare o copiare un file",
  "summary": "Scegli Sposta per cambiare cartella a un file o Copia per creare un elemento separato, verificando permessi, quota e identità.",
  "category": "files",
  "articleSlug": "file-choose-move-or-copy",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Verificato rispetto a apps/web/src/pages/files.tsx, apps/api/src/pages/api/files/[id]/move.ts, apps/api/src/pages/api/files/[id]/copy.ts e apps/api/src/lib/repo/file-copy.ts il 2026-10-14. Non sono state eseguite modifiche in produzione.",
  "related": [
    "hc-move-rename",
    "hc-copy-file"
  ],
  "keywords": [
    "scegliere se spostare o copiare file",
    "verifiche per spostare e copiare file",
    "guida dosya",
    "spazio di archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "64857593ac1bc76630062cb380f9a95619549760ee1efbe361103c906c636b16"
}
---
Scegli **Sposta in…** per spostare lo stesso file in un’altra cartella. Scegli **Copia** se ti serve un secondo elemento indipendente e hai spazio per un altro oggetto completo.

<figure class="help-screenshot"><a href="/screenshots/file-choose-move-or-copy-help-workflow-2026-10-14.webp"><img src="/screenshots/file-choose-move-or-copy-help-workflow-2026-10-14.webp" alt="Schema decisionale in quattro passaggi: Move per cambiare cartella, Copy per creare un secondo elemento separato, quindi verifica del numero di elementi." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Lo schema evidenzia la differenza di identità e numero di elementi tra spostamento e copia. <a href="/screenshots/file-choose-move-or-copy-help-workflow-2026-10-14.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

**Spostamento.** Lo spostamento mantiene ID, byte, versioni e spazio occupato del file, poi cambia il riferimento alla cartella. Il file non compare più nel vecchio percorso. Sul web l’azione apre **Sposta nella cartella**, dove puoi cercare cartelle, espandere l’albero, scegliere **Radice**, creare una cartella o premere **Annulla** o **Sposta**.

**Copia.** Sul web **Copia** agisce subito nella cartella corrente e assegna al risultato il nome `Copy of {filename}`. Crea un nuovo ID file e un nuovo oggetto di archiviazione, registra l’utente e il client correnti come autore del caricamento e origine della copia e riserva spazio per tutti i byte. L’originale non cambia.

## Passaggi

1. Decidi se link, commenti, versioni e identità devono continuare a riferirsi a un solo file. In tal caso usa **Sposta in…**. Se i due elementi devono poter essere rinominati, spostati o eliminati separatamente, usa **Copia**.
2. Verifica di avere `upload_files`. Controlla che la destinazione sia nello stesso spazio di lavoro, visibile, sbloccata e all’interno di eventuali limiti di confinamento.
3. Per spostare il file, apri il menu contestuale, scegli **Sposta in…**, scegli la cartella in **Sposta nella cartella** e scegli **Sposta**. In caso di successo compare **Spostato — Il file è stato spostato.**
4. Per copiare il file, rimani nella cartella di origine desiderata e scegli **Copia**. In caso di successo compare **Copiato — È stata aggiunta una copia a questa cartella.**
5. Verifica che nel nuovo percorso ci sia un elemento con lo stesso ID dopo lo spostamento, oppure due elementi con ID distinti e un maggiore spazio occupato dopo la copia.

<figure class="help-screenshot"><a href="/screenshots/move-file-picker-2026-10-12.webp"><img src="/screenshots/move-file-picker-2026-10-12.webp" alt="Finestra Move to folder sopra Files, con Search folders, Root, Projects, Brand assets, Client contracts, Cancel e Move." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>Lo screenshot mostra il selettore di destinazione usato per lo spostamento; l’azione di copia sul web non apre questa finestra. <a href="/screenshots/move-file-picker-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

**Limitazioni.** I file bloccati e le cartelle superiori bloccate impediscono entrambe le operazioni. Se sposti un file in una destinazione bloccata compare `Target folder is locked`. Puoi copiare da un backup WordPress protetto, ma non crearvi una copia; lo spostamento è rifiutato sia verso un backup attivo protetto sia fuori da esso. Nessuna delle due operazioni sovrascrive un elemento nella destinazione con lo stesso nome.

**Live Photos.** La copia sul web elabora separatamente la foto e il video associato. Se la foto viene copiata ma il video no, compare **Copiato — La foto è stata copiata, ma non è stato possibile copiare il video**. Controlla entrambi i componenti prima di considerare completa la coppia.

## Risultato previsto

Lo spostamento lascia un solo file con la sua identità originale in un’altra cartella, senza occupare spazio in più. La copia lascia l’originale e crea un nuovo elemento indipendente che occupa altro spazio pari alla dimensione del file.

## Guide correlate

- [Spostare o rinominare un elemento esistente](/files/move-and-rename)
- [Creare una copia indipendente di un file](/files/copy-file)
