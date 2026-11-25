---
{
  "articleId": "hc-rename-folder",
  "locale": "it",
  "revision": 1,
  "title": "Rinominare una cartella senza perderne il contenuto",
  "summary": "Rinomina una cartella dosya senza spostare o ricaricare il contenuto, rispettando i limiti del nome e risolvendo conflitti con altre cartelle o permessi.",
  "category": "files",
  "articleSlug": "rename-folder",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Verificato localmente rispetto a apps/web/src/pages/files.tsx, apps/mobile/src/files/mutations.ts, apps/desktop/src/renderer/pages/FileBrowserPage.tsx, apps/api/src/pages/api/folders/[id]/rename.ts, packages/shared/src/validation/policy.ts e ai test sui conflitti di ridenominazione. Il comportamento in produzione non è stato provato durante questo aggiornamento.",
  "related": [
    "hc-organize-files",
    "hc-move-rename"
  ],
  "keywords": [
    "rinominare cartella",
    "gestione cartelle",
    "Guida di dosya",
    "spazio di archiviazione cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "47f2ec9de66b02a2d2d2779163851f64e174d1844004d321e8529a5292b7c4da"
}
---
La ridenominazione cambia il nome di una cartella nella stessa cartella superiore. ID, elementi contenuti, byte dei file salvati e spazio di lavoro occupato restano invariati.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/rename-folder-workflow-map-2026-10-14.webp" data-light-href="/screenshots/rename-folder-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/rename-folder-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/rename-folder-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/rename-folder-workflow-map-2026-10-14.webp" alt="Finestra dosya per rinominare una cartella, mantenendo invariati la cartella superiore e gli elementi contenuti." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>La ridenominazione scrive un nuovo nome nella stessa riga e aggiorna gli elenchi basati sul percorso della cartella superiore. <a class="workflow-map-full" href="/screenshots/rename-folder-workflow-map-2026-10-14.webp" data-light-href="/screenshots/rename-folder-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/rename-folder-workflow-map-2026-10-14-dark.webp">Apri lo screenshot a dimensioni originali</a>.</figcaption></figure>

## Prima di iniziare

- Il ruolo corrente richiede `rename_folders`. Web, mobile e desktop nascondono **Rinomina** se il ruolo non dispone di tale permesso.
- Il nome di una cartella è un singolo segmento del percorso da 1 a 100 caratteri dopo la rimozione degli spazi esterni. `/`, `\`, caratteri di controllo, `.` e `..` non sono validi.
- Controlla che nella cartella superiore non esista una cartella attiva con il nome proposto. Il server rifiuta i conflitti invece di unire le cartelle.
- Una cartella dentro una copia di sicurezza WordPress bloccata o contenente un rapporto di copia protetto non può essere rinominata finché il blocco non lo consente.

## Passaggi

1. Apri il menu contestuale o delle azioni della cartella e scegli **Rinomina**.
2. Nella finestra **Rinomina**, sostituisci il nome della cartella. Non inserire un percorso annidato; usa **Sposta in…** per cambiare cartella superiore.
3. Premi **Rinomina** o Invio.
4. Attendi **Rinominato** o **The folder has been renamed**.
5. Aggiorna la cartella superiore corrente e apri quella rinominata.
6. Controlla il percorso di navigazione e un file contenuto per verificare che la struttura interna resti disponibile.

<figure class="help-screenshot"><a href="/screenshots/move-file-picker-2026-10-12.webp"><img src="/screenshots/move-file-picker-2026-10-12.webp" alt="Albero delle cartelle dosya con la cartella rinominata nella stessa posizione superiore." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>La voce rinominata resta allo stesso livello dell’albero; per i client di sincronizzazione e di protocollo cambia solo il segmento del percorso. <a href="/screenshots/move-file-picker-2026-10-12.webp">Apri lo screenshot a dimensioni originali</a>.</figcaption></figure>

## Risultato previsto

Lo stesso ID della cartella appare nella stessa cartella superiore con il nuovo nome. Cartelle e file contenuti non vengono riscritti. La condivisione basata sull’ID continua a riferirsi alla stessa cartella; WebDAV, S3, sincronizzazione desktop o segnalibri locali che usano il vecchio percorso devono aggiornarsi al nuovo.

## Risoluzione dei problemi

- **“Inserisci un nome.”** Inserisci almeno un carattere diverso da uno spazio.
- **“Nome troppo lungo (max 100).”** Accorcia il nome della cartella; il limite conta i caratteri dopo la rimozione degli spazi esterni.
- **“Il nome contiene caratteri non validi.”** Rimuovi separatori, caratteri di controllo o un nome composto interamente da `.` o `..`.
- **“A folder with this name already exists in this folder.”** Scegli un nome univoco nella cartella superiore. La richiesta rifiutata lascia invariati nome originale e contenuto.
- **“You don’t have permission to rename folders.”** Chiedi a un amministratore dello spazio di lavoro `rename_folders`.
- **Il vecchio nome rimane su un altro dispositivo.** Aggiorna la cartella o attendi la prossima istantanea di sincronizzazione del client. Non creare una seconda cartella mentre l’elenco non è aggiornato.

## Guide correlate

- [Organizzare i file](/files/organize-files)
- [Spostare e rinominare i file](/files/move-and-rename)
