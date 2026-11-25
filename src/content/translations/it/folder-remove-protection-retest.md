---
{
  "articleId": "hc-folder-remove-protection-retest",
  "locale": "it",
  "revision": 1,
  "title": "Rimuovere la protezione di una cartella e riprovare l’accesso",
  "summary": "Rimuovi solo il blocco desiderato, poi riprova accesso ereditato, regole sugli elementi nascosti, permessi, radice assegnata, condivisioni e sincronizzazione.",
  "category": "files",
  "articleSlug": "folder-remove-protection-retest",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Codice verificato localmente il 2026-10-14 rispetto a apps/web/src/components/lock-modal.tsx, apps/api/src/pages/api/folders/[id]/lock.ts e apps/api/src/lib/folder-lock-gate.unit.test.ts. Il comportamento in produzione non è stato provato; questa revisione attende la pubblicazione.",
  "related": [
    "hc-lock-folder",
    "hc-folder-restriction-inheritance"
  ],
  "keywords": [
    "rimuovere protezione cartella riprovare accesso",
    "protezione cartelle e dettagli di accesso",
    "guida dosya",
    "spazio di archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "85ccd72b08b143ebf905179ed232240c073e65c10ba5739b7c10e0cb87bd1112"
}
---
Scegliere **Sbloccato** rimuove il blocco della cartella. Non elimina altri controlli di accesso, quindi verifica ogni percorso che la persona interessata usa realmente.

<figure class="help-screenshot"><a href="/screenshots/folder-remove-protection-retest-help-workflow-2026-10-14.webp"><img src="/screenshots/folder-remove-protection-retest-help-workflow-2026-10-14.webp" alt="Schema in quattro passaggi per rimuovere la protezione: annotare, rimuovere, riprovare e aggiornare." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>L’immagine indica di annotare l’accesso corrente, rimuovere un controllo, riprovare come membro interessato e riaprire la vista. <a href="/screenshots/folder-remove-protection-retest-help-workflow-2026-10-14.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

**Cosa cambia**

Rimuovere **Solo lettura** ripristina i download per i membri i cui ruoli li consentono. Rimuovere **Password** ripristina la normale navigazione e scrittura per i membri con le capacità richieste dal ruolo. Gli elementi discendenti non ereditano più quel blocco, a meno che non si applichi il blocco di un’altra cartella superiore. Restano in vigore le regole sugli elementi nascosti, il confinamento alla radice assegnata, i blocchi sui file e i permessi dei ruoli.

## Passaggi

1. Annota il percorso della cartella, la modalità di blocco e lo stato nascosto, oltre al ruolo e alla radice assegnata di un membro rappresentativo.
2. Apri la finestra di blocco della cartella. Scegli **Sbloccato** e applica la modifica. Lo stato di successo mostra **Blocco rimosso** e indica che la cartella è aperta a tutti nello spazio di lavoro, nel rispetto delle altre regole di accesso.
3. Aggiorna **File** e riapri la cartella. Prova anteprima, download, caricamento e spostamento con il membro rappresentativo anziché con un account proprietario.
4. Se la cartella era protetta da password, apri separatamente un link di condivisione esistente. L’accesso tramite condivisione non ha mai ereditato il token di sblocco del visualizzatore valido un’ora; dopo la rimozione, il link dovrebbe seguire le proprie impostazioni di scadenza, revoca, destinatario e download.
5. Se un client di sincronizzazione dipende da questa struttura, avvia una sincronizzazione controllata e verifica un file di prova innocuo. Le strutture bloccate sono escluse dalla sincronizzazione, quindi la rimozione può rendere idonei contenuti prima assenti.

<figure class="help-screenshot"><a href="/screenshots/file-lock-modes-2026-10-12.webp"><img src="/screenshots/file-lock-modes-2026-10-12.webp" alt="Esempio di blocco file dosya con Unlocked, View only e Password per Launch review.pdf." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>L’esempio sul file mostra le stesse modalità di blocco usate per le cartelle; scegli Sbloccato nella finestra della cartella effettiva per rimuoverne il blocco. <a href="/screenshots/file-lock-modes-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

**Se l’accesso è ancora bloccato**

Risalendo il percorso, cerca un’altra cartella superiore **Password** o **Solo lettura**. Controlla poi se l’elemento stesso è bloccato, nascosto al membro, fuori dalla radice assegnata o non consentito dal suo ruolo nello spazio di lavoro. Una destinazione nascosta può apparire come **Folder not found**, per non rivelarne intenzionalmente l’esistenza.

Rimuovere la protezione amplia subito l’accesso e non è un’operazione del cestino. Non esiste una voce per ripristinare la vecchia impostazione, ma un responsabile autorizzato può applicare un nuovo blocco. Reimpostare una password crea una nuova decisione di accesso; non dare per scontato che un precedente segreto o sblocco del browser sia ancora appropriato.

## Risultato previsto

Il blocco rimosso non impedisce più l’azione verificata, mentre continuano ad applicarsi tutte le altre restrizioni su ruolo, elementi nascosti, radice assegnata, condivisione e cartelle superiori.

## Guide correlate

- [Bloccare una cartella](/files/lock-folder)
- [Capire le restrizioni ereditate delle cartelle](/files/folder-restriction-inheritance)
