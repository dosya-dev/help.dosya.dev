---
{
  "articleId": "hc-lock-folder",
  "locale": "it",
  "revision": 1,
  "title": "Bloccare una cartella con password",
  "summary": "Imposta una password per la cartella di almeno otto caratteri, comprendi i blocchi ereditati e prova lo sblocco personale di un’ora senza condividere il segreto.",
  "category": "files",
  "articleSlug": "lock-folder",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Verifica del codice il 2026-10-14 rispetto a apps/web/src/components/lock-modal.tsx, apps/web/src/lib/lock-mode.ts, apps/web/src/pages/files.tsx, apps/web/src/components/folder-locked-panel.tsx, apps/api/src/pages/api/folders/[id]/lock.ts, apps/api/src/pages/api/folders/[id]/unlock.ts, apps/api/src/lib/rate-limit.ts, apps/api/src/lib/unlock-throttle.ts, apps/api/src/lib/repo/repo-d1/folders.ts, apps/api/src/lib/download-guard.ts, apps/api/src/lib/folder-lock-gate.unit.test.ts e apps/api/src/lib/folder-lock-write-gate.unit.test.ts. Verificati etichette, minimo di otto caratteri dopo la rimozione degli spazi esterni, permesso lock_files, limitazioni separate per isolato e persistenti, comportamento ereditato del blocco completo, token personale di un’ora ed effetti su condivisione e sincronizzazione. Solo codice locale e test mirati; nessuna cartella di produzione bloccata.",
  "related": [
    "hc-lock-hide",
    "hc-workspace-policies"
  ],
  "keywords": [
    "bloccare cartella",
    "protezione file e cartelle",
    "guida di dosya",
    "spazio di archiviazione cloud",
    "gestione file"
  ],
  "sourceRevision": 6,
  "sourceHash": "2ddf1a0899ca82d02e91934f0d25ea591ad780cc07c2b95cfaf63cc53fabccb6"
}
---
La password di una cartella protegge questa e i suoi discendenti dai membri che non hanno sbloccato quella cartella superiore. Agisce insieme ad appartenenza, permessi del ruolo, confinamento alle cartelle e regole di occultamento; conoscere la password non crea appartenenza né aggiunge capacità mancanti al ruolo.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lock-folder-workflow-map-2026-10-14.webp" data-light-href="/screenshots/lock-folder-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/lock-folder-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lock-folder-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lock-folder-workflow-map-2026-10-14.webp" alt="Flusso password cartella con menu Lock, modalità Password, minimo di otto caratteri e sblocco dosya di un’ora per membro." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Applica <strong>Password</strong> a una cartella nota, poi prova sia il blocco sia lo sblocco personale di un’ora prima di affidarti alla protezione. <a class="workflow-map-full" href="/screenshots/lock-folder-workflow-map-2026-10-14.webp" data-light-href="/screenshots/lock-folder-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/lock-folder-workflow-map-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Passaggi

1. In **File**, fai clic destro sulla cartella e scegli **Blocca**. Il menu è disponibile solo se l’elenco indica che il tuo ruolo può bloccare elementi; l’API richiede **Blocca file** e altrimenti restituisce `You don't have permission to lock folders`.
2. Controlla l’etichetta della cartella in **Blocca cartella**: indica nome, numero di file e dimensione totale nota. Se esiste già un blocco, lo stato può mostrare **Attualmente protetto da password** oppure il membro e il tempo trascorso dall’impostazione.
3. Scegli **Password**. La descrizione indica che la cartella si apre solo con password, non si può aggiungere nulla mentre è bloccata, i link ai contenuti smettono di funzionare e lo sblocco dura un’ora.
4. Inserisci una password di almeno otto caratteri dopo la rimozione degli spazi iniziali e finali. Gli spazi interni contano. Il client indica **Use at least 8 characters.** e il server rifiuta un valore ripulito più corto con `Password must be at least 8 characters`.
5. Conserva il segreto in un gestore di password approvato, poi scegli **Proteggi con password**. Il successo appare come **Protetto da password** e indica che ora serve una password per aprire la cartella.
6. Esci dalla cartella e riaprila. La pagina mostra **“_Folder_” is locked** o **Questa cartella è bloccata**, un campo **Password della cartella**, **Sblocca** e **Indietro**.
7. Inserisci la password corretta. Quel membro riceve un token personale valido 3.600 secondi. Prova separatamente un secondo membro: il token di un’altra persona non apre la cartella per lui.

<figure class="help-screenshot"><a href="/screenshots/file-lock-modes-2026-10-12.webp"><img src="/screenshots/file-lock-modes-2026-10-12.webp" alt="Finestra Lock folder dosya con opzioni Unlocked, View only e Password e campi per la password." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>La stessa finestra offre anche <strong>View only</strong>, che consente navigazione e anteprima bloccando i download, e <strong>Unlocked</strong>, che rimuove il blocco. <a href="/screenshots/file-lock-modes-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

Un blocco completo si propaga in tutte le sottocartelle. Finché la persona non sblocca la cartella superiore protetta, letture ordinarie, operazioni sui metadati, spostamenti, eliminazioni e nuovi contenuti nel sottoalbero sono soggetti al controllo. Le istantanee di sincronizzazione attuali escludono i sottoalberi con password e quelli in sola visualizzazione. Creazione e accesso ai link pubblici non usano il token personale di un membro: i link ai discendenti protetti restano bloccati finché la cartella superiore mantiene la password.

Un membro che ha già **Blocca file** non deve fornire la password per cambiare la protezione nella finestra. Scegliere di nuovo **Password** su un blocco con password richiede **Nuova password** e **Aggiorna la password**; il nuovo valore sostituisce il precedente. **Sblocca** cambia la modalità salvata in **Sbloccato**, operazione diversa dall’inserire la password per accesso temporaneo.

L’endpoint di sblocco applica prima un limite per isolato di cinque richieste per la stessa cartella e IP in 900 secondi. Questo livello può rispondere `Too many requests` con HTTP 429 e intestazione `Retry-After`; poiché i contatori non sono condivisi tra isolati Worker, è separato dal blocco persistente seguente.

Ogni password errata incrementa anche il conteggio degli errori salvato per la cartella, indipendentemente dal tempo tra tentativi o dall’indirizzo IP. La quinta imposta un blocco di 900 secondi, ma risponde ancora `Incorrect password`; le richieste successive che raggiungono il controllo salvato restituiscono `Too many attempts, try again later.` Una password corretta, la sostituzione della password o la rimozione del blocco azzera questo conteggio persistente. `Folder not found` può invece indicare che la cartella è fuori dal sottoalbero assegnato o nascosta a te.

## Risultato previsto

La cartella mantiene la modalità **Password**, i membri non verificati non possono entrare nel suo albero e una credenziale corretta lo apre solo al membro richiedente per un’ora. Rimuovere o sostituire il blocco resta un’azione esplicita separata.

## Guide correlate

- [Bloccare e nascondere file](/files/lock-and-hide)
- [Regole dello spazio di lavoro](/workspaces/policies)
