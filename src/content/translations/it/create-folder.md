---
{
  "articleId": "hc-create-folder",
  "locale": "it",
  "revision": 1,
  "title": "Creare una cartella nello spazio di lavoro giusto",
  "summary": "Crea una cartella o un percorso annidato nello spazio di lavoro dosya corretto, rispettando i limiti dei nomi ed evitando posizioni bloccate, nascoste o soggette a limitazioni.",
  "category": "files",
  "articleSlug": "create-folder",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Esaminati localmente apps/web/src/pages/files.tsx, apps/mobile/src/files/mutations.ts, apps/desktop/src/renderer/pages/FileBrowserPage.tsx, apps/api/src/pages/api/folders/index.ts e packages/shared/src/validation/policy.ts. Il comportamento in produzione non è stato provato durante questo aggiornamento. Verifica circoscritta del codice il 2026-10-23: in apps/web/src/pages/files.tsx, handleCreateFolder aggiorna l’elenco corrente dopo il successo senza aprire automaticamente la cartella finale; l’aggiunta al gruppo usa l’ID finale restituito anche per percorsi annidati. Creazione annidata confermata in apps/api/src/pages/api/folders/index.ts. Data della revisione completa originale mantenuta; nessuna azione in produzione.",
  "related": [
    "hc-organize-files",
    "hc-move-rename"
  ],
  "keywords": [
    "creare cartella",
    "gestione cartelle",
    "assistenza dosya",
    "spazio di archiviazione cloud"
  ],
  "sourceRevision": 7,
  "sourceHash": "a53654e2124088e061e5ce60de52fbdab9087e2511b34ee4391278ecdbe667f8"
}
---
**Crea una nuova cartella** può creare una cartella o più livelli annidati in una sola richiesta. Lo spazio di lavoro attivo e la cartella corrente determinano dove viene inserito il primo segmento mancante.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/create-folder-workflow-map-2026-10-14.webp" data-light-href="/screenshots/create-folder-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/create-folder-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/create-folder-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/create-folder-workflow-map-2026-10-14.webp" alt="Finestra Create new folder di dosya con il percorso annidato Projects Q2 Designs sotto il percorso di navigazione corrente." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Il campo di creazione interpreta il testo separato da barre come un percorso e inserisce solo i segmenti mancanti. <a class="workflow-map-full" href="/screenshots/create-folder-workflow-map-2026-10-14.webp" data-light-href="/screenshots/create-folder-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/create-folder-workflow-map-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Prima di iniziare

- Scegli lo spazio di lavoro desiderato e apri la cartella superiore. Un membro con accesso limitato a una cartella che crea alla radice viene reindirizzato alla cartella a cui è vincolato.
- Il tuo ruolo deve avere il permesso `create_folders`; altrimenti **Nuova cartella** è nascosto su web e mobile oppure l’API restituisce **You don’t have permission to create folders**.
- L’intero percorso inserito è limitato a 500 caratteri. Ogni segmento conservato è limitato a 100 caratteri, non può essere `.` o `..` né contenere caratteri di controllo; le parti vuote tra separatori vengono ignorate.
- Sia `/` sia `\` separano i livelli. Per esempio, `Projects/Q2/Designs` crea fino a tre cartelle annidate.

## Procedura

1. In **File**, verifica il selettore degli spazi di lavoro e il percorso di navigazione, poi scegli **Nuova cartella**.
2. In **Crea una nuova cartella**, inserisci un nome singolo o un percorso annidato. Sul web compare il testo segnaposto **es. Risorse brand o Progetti/Q2/Design**.
3. Premi **Crea** o Invio. dosya parte dalla cartella superiore corrente, riutilizza i segmenti attivi esistenti e crea quelli mancanti.
4. Attendi **Cartella creata**. Nella vista di un gruppo la creazione parte dalla radice dello spazio di lavoro e la cartella finale restituita viene aggiunta al gruppo se la richiesta separata successiva riesce. Per un percorso annidato, può trovarsi diversi livelli sotto la radice.
5. Apri la cartella finale restituita e controlla il percorso di navigazione. Per un percorso annidato, verifica ogni livello intermedio una volta.

<figure class="help-screenshot"><a href="/screenshots/move-file-picker-2026-10-12.webp"><img src="/screenshots/move-file-picker-2026-10-12.webp" alt="Gerarchia di cartelle dosya usata per verificare la cartella superiore e i livelli annidati dopo la creazione." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>Il percorso di navigazione e l’albero confermano dove è iniziato il primo segmento e quale cartella finale è stata restituita. <a href="/screenshots/move-file-picker-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

La cartella finale esiste nella cartella superiore richiesta; aprila seguendo la gerarchia. I segmenti esistenti e il loro contenuto rimangono invariati. Le nuove cartelle superiori contengono le sottocartelle richieste, mentre quella finale non contiene ancora file. Ripetere la richiesta per lo stesso percorso completo può riuscire con `created_count: 0` e restituisce la cartella finale esistente senza crearne un duplicato.

## Risoluzione dei problemi

- **“Path too long (max 500 chars).”** Accorcia l’intero percorso annidato, separatori inclusi.
- **“Folder name ‘…’ is too long (max 100 chars)” o “Folder name ‘…’ contains invalid characters.”** Correggi il segmento indicato e invia di nuovo.
- **“Parent folder not found.”** La cartella superiore mostrata è stata eliminata o non è più disponibile. Torna a un percorso di navigazione attivo e riapri la finestra.
- **Compare una richiesta di sblocco o un rifiuto `folder_locked`.** Sblocca la catena di cartelle superiori. Non puoi creare contenuti in una cartella con blocco completo senza uno stato di sblocco valido.
- **La cartella esiste ma manca da un gruppo.** La creazione è riuscita anche se la richiesta separata di aggiunta al gruppo è fallita. Segui il percorso creato dalla radice dello spazio di lavoro alla cartella finale restituita, poi aggiungila di nuovo al gruppo.

## Guide correlate

- [Organizzare i file](/files/organize-files)
- [Spostare e rinominare i file](/files/move-and-rename)
