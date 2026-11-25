---
{
  "articleId": "hc-folder-set-password-safely",
  "locale": "it",
  "revision": 1,
  "title": "Impostare in sicurezza una password per una cartella",
  "summary": "Imposta una password rispettando la regola degli otto caratteri, scopri come funziona lo sblocco di un’ora e verifica elementi discendenti, condivisioni, sincronizzazione e tentativi.",
  "category": "files",
  "articleSlug": "folder-set-password-safely",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Codice verificato localmente il 2026-10-14 rispetto a apps/web/src/components/lock-modal.tsx, apps/api/src/pages/api/folders/[id]/lock.ts, apps/api/src/pages/api/folders/[id]/unlock.ts e apps/api/src/lib/folder-lock-gate.unit.test.ts. Il comportamento in produzione non è stato provato; questa revisione attende la pubblicazione. Verifica circoscritta del codice il 2026-10-23: verificate le autorizzazioni attive per cartella specifiche del visualizzatore in apps/api/src/lib/download-guard.ts filesBlockedByFolderLock/folderBlocksNewContent e apps/api/src/lib/workspace-do/repo/gates.ts, incluso folder-lock-write-gate.unit.test.ts. Precisata la prova di scrittura dopo lo sblocco: l’autorizzazione soddisfa il controllo di quella cartella superiore, ma restano validi altri blocchi e permessi; condivisioni pubbliche e sincronizzazione non ereditano l’autorizzazione personale. Mantenuta la data originale della revisione completa; nessuna modifica ai blocchi in produzione.",
  "related": [
    "hc-lock-folder",
    "hc-folder-restriction-inheritance"
  ],
  "keywords": [
    "impostare password cartella in sicurezza",
    "protezione cartelle e dettagli di accesso",
    "guida dosya",
    "spazio di archiviazione cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "ae18c83a81e124f78067bf663d6c21457fe1a508dcc5a997b6d0466c29ed1ca2"
}
---
Un blocco con password chiude una cartella e i suoi discendenti finché un visualizzatore autorizzato non inserisce il segreto. Tratta la password come credenziale di accesso condivisa e distribuiscila fuori da dosya.

<figure class="help-screenshot"><a href="/screenshots/folder-set-password-safely-help-workflow-2026-10-14.webp"><img src="/screenshots/folder-set-password-safely-help-workflow-2026-10-14.webp" alt="Schema in quattro passaggi per la password della cartella: aprire le impostazioni, scegliere una password robusta, provarla e aggiornare." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>L’immagine mostra la sequenza per scegliere una password approvata, salvarla, provarla da un altro account e riaprire la cartella. <a href="/screenshots/folder-set-password-safely-help-workflow-2026-10-14.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

**Regole da conoscere**

Per impostare o sostituire una password di cartella serve la capacità **Lock files** nello spazio di lavoro. La password deve contenere almeno otto caratteri dopo la rimozione degli spazi iniziali e finali; gli spazi interni contano. Il modulo web indica **Use at least 8 characters.** e l’API può restituire **Password must be at least 8 characters**.

## Passaggi

1. Apri la cartella desiderata e verificane il percorso completo. Controlla che nessun caricamento, spostamento, consegna tramite condivisione o processo di sincronizzazione dipenda attualmente dalla struttura.
2. Apri la finestra di blocco, scegli **Password** e inserisci un segreto univoco di almeno otto caratteri, esclusi gli spazi iniziali e finali. Conservalo nel gestore di password approvato, non in un commento, nome file, screenshot o messaggio di condivisione.
3. Applica il blocco. Un nuovo blocco mostra **Protetto da password**; sostituire una password esistente mostra **Password aggiornata**. La nuova password controlla subito i tentativi di sblocco successivi.
4. Aggiorna e apri la cartella come membro normale. Inserisci la nuova password e verifica che la cartella si apra. Lo sblocco riuscito del visualizzatore è legato all’utente e dura 3.600 secondi.
5. Dopo lo sblocco, prova un file nella struttura e una scrittura consentita. L’autorizzazione personale della cartella può soddisfare il controllo sulla navigazione e sui nuovi contenuti di quella cartella superiore; restano validi il blocco dell’elemento, le altre cartelle superiori e i permessi specifici dell’operazione. Un membro senza autorizzazione valida resta bloccato dalla navigazione e dalla scrittura nella struttura. Prova separatamente condivisioni e sincronizzazione: i link esistenti non ereditano la tua autorizzazione personale e le strutture bloccate restano escluse dalla sincronizzazione.

<figure class="help-screenshot"><a href="/screenshots/file-lock-modes-2026-10-12.webp"><img src="/screenshots/file-lock-modes-2026-10-12.webp" alt="Esempio di blocco file dosya con Password accanto a Unlocked e View only per Launch review.pdf." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>La finestra del file nell’immagine distingue Password dalle altre modalità; quella della cartella usa la stessa scelta per proteggere l’intera struttura. <a href="/screenshots/file-lock-modes-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

**Limiti per password errata**

Cinque password errate bloccano in modo persistente ulteriori tentativi per 15 minuti. Il quinto inserimento errato restituisce ancora **Password errata**; quelli successivi restituiscono **Too many attempts, try again later.** Un limite separato per isolate consente cinque richieste per la stessa cartella e IP in 900 secondi, poi risponde **Too many requests** con un’intestazione `Retry-After`. Attendi l’intervallo indicato invece di riprovare ripetutamente.

Cambiare password non elimina i file, ma può interrompere ogni accesso alla struttura. Assicurati che sia disponibile un proprietario per il recupero. Un responsabile autorizzato può scegliere **Sbloccato** senza conoscere la vecchia password, quindi l’assegnazione dei ruoli resta parte del limite di sicurezza.

## Risultato previsto

La cartella e i discendenti richiedono la nuova password; la password corretta concede a quel visualizzatore un’ora di accesso dal browser. Condivisioni, scritture, download e accesso tramite sincronizzazione non autorizzati restano bloccati.

## Guide correlate

- [Bloccare una cartella](/files/lock-folder)
- [Capire le restrizioni ereditate delle cartelle](/files/folder-restriction-inheritance)
