---
{
  "articleId": "hc-upload-confirm-workspace",
  "locale": "it",
  "revision": 1,
  "title": "Scegliere spazio di lavoro e cartella prima di caricare",
  "summary": "Passa allo spazio di lavoro dosya previsto, scegli una cartella cloud in cui puoi scrivere e verifica un caricamento di prova completato prima di trasferire file importanti.",
  "category": "uploading",
  "articleSlug": "upload-confirm-workspace",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Codice locale esaminato il 2026-10-14 rispetto a apps/web/src/components/layout/dashboard-sidebar.tsx, apps/web/src/router.tsx, apps/web/src/pages/uploads.tsx, apps/web/src/components/folder-picker-dialog.tsx, apps/web/src/hooks/use-permissions.ts, apps/api/src/lib/upload/init-gates.ts, apps/api/src/pages/api/upload/init.ts e apps/api/src/lib/access/scope.ts. Verificati la transizione di due secondi tra spazi di lavoro, l’instradamento allo spazio attivo, le etichette Uploads e Upload files, la destinazione Root, la ricerca e creazione di cartelle, i controlli access_upload e upload_files, la limitazione alla cartella, i messaggi di rifiuto esatti, le azioni dopo il completamento e la posizione dei caricamenti da un gruppo. Lo screenshot esistente della destinazione è stato esaminato ed è ancora corretto.",
  "related": [
    "hc-upload-files",
    "hc-switch-workspaces",
    "hc-upload-destination-locked",
    "hc-upload-test-one-file"
  ],
  "keywords": [
    "scegliere spazio di lavoro per caricamento cloud",
    "scegliere cartella di destinazione caricamento",
    "caricare file nello spazio di lavoro corretto",
    "caricamento nella radice",
    "caricare cartella nello spazio di archiviazione cloud",
    "destinazione caricamenti dosya"
  ],
  "sourceRevision": 3,
  "sourceHash": "3cd00f7e6eb42df2f1b0a4018ca99b88cd72c64d5d7a74ea7393129dd8670a12"
}
---
Ogni caricamento è legato allo spazio di lavoro attivo quando è stato creato l’elemento nella coda. Scegli lo spazio di lavoro prima dei file, poi imposta la **Cartella** in **Opzioni di caricamento**. Una cartella con lo stesso nome in un altro spazio di lavoro è una destinazione diversa.

## Prima di iniziare

- Accedi con l’account che appartiene allo spazio di lavoro destinatario.
- Se qualcun altro ha assegnato la destinazione, chiedi al proprietario il nome esatto dello spazio di lavoro e il percorso della cartella.
- Prepara un file piccolo, non riservato e dal nome riconoscibile, ad esempio `destination-check-2026-10-14.txt`.
- Verifica che il tuo ruolo possa aprire **Caricamenti** e aggiungere dati. Sono permessi distinti: `access_upload` dà accesso alla pagina, mentre `upload_files` consente il trasferimento.

## Passaggi

### Passa allo spazio di lavoro previsto

1. Leggi il nome dello spazio di lavoro nella parte superiore della barra laterale sinistra.
2. Apri il selettore degli spazi di lavoro e scegli quello previsto.
3. dosya mostra **Cambio spazio di lavoro…** per almeno due secondi, poi apre la panoramica dello spazio scelto.
4. Leggi di nuovo il nome nella barra laterale. I dati mostrati in **File**, **Caricamenti**, **Condivisi**, **Team** e nelle impostazioni appartengono ora allo spazio di lavoro attivo.
5. Se lo spazio di lavoro manca, controlla l’indirizzo email con cui hai effettuato l’accesso e se hai accettato l’invito. Chiedi al proprietario di confermare che sei membro, invece di caricare in uno spazio dal nome simile.

Il cambio ti porta fuori dalla pagina dello spazio precedente. Dopo la transizione, riapri **Caricamenti** invece di usare un controllo della destinazione rimasto aperto in un’altra scheda.

### Scegli la cartella di destinazione

1. Scegli **Caricamenti** nella barra laterale. Il titolo della pagina è **Carica file**.
2. In **Opzioni di caricamento**, trova il controllo **Cartella** prima di aggiungere file.
3. **Cartella principale** indica il livello più alto disponibile per il membro nello spazio di lavoro attivo. Per un membro limitato a una cartella, corrisponde alla cartella assegnata e non alla radice senza restrizioni dello spazio di lavoro.
4. Apri il controllo della cartella. Il titolo della finestra e l’azione di conferma sono **Seleziona cartella**.
5. Esplora l’albero delle cartelle o usa **Cerca cartelle…**. I risultati includono il percorso, utile per distinguere nomi ripetuti.
6. Scegli la cartella prevista e premi **Seleziona cartella**. dosya mostra **Caricamento in questa cartella** e indica che i nuovi file andranno nella cartella scelta.
7. Se hai il permesso di creare cartelle, usa **Crea una cartella alla radice** o **Crea una cartella in “_nome_”**, inserisci il nome e scegli **Crea**. Se l’operazione riesce, appare **Cartella creata**.

<figure class="help-screenshot">
  <a href="/screenshots/upload-destination-2026-10-10.webp"><img src="/screenshots/upload-destination-2026-10-10.webp" alt="Pagina Upload files di dosya con le opzioni per caricare file e cartelle e il controllo della destinazione impostato su Root (top level)." width="1160" height="570" loading="lazy" decoding="async" /></a>
  <figcaption>Controlla <strong>Folder</strong> prima di scegliere i file di origine; <strong>Root (top level)</strong> appartiene allo spazio di lavoro indicato nella barra laterale. <a href="/screenshots/upload-destination-2026-10-10.webp">Apri lo screenshot a dimensione intera</a>.</figcaption>
</figure>

### Verifica la destinazione con un file

1. Con lo spazio di lavoro e la cartella visibili, scegli **Seleziona file** e aggiungi il file di prova non riservato.
2. Osserva la sua riga in **Coda dei caricamenti**. **In coda** o una percentuale non dimostrano che la copia sia stata salvata.
3. Attendi **Completato**.
4. Scegli **Apri file** per aprire il risultato oppure **Apri la cartella** per aprire la cartella che lo contiene.
5. Confronta il nome esatto e la dimensione del file, poi torna in **Caricamenti** e scegli di nuovo la stessa destinazione per il trasferimento importante.

I file scelti dalla vista di un gruppo finiscono comunque in una cartella reale. Se l’intestazione indica che saranno collocati al livello principale e aggiunti a un gruppo, controlla sia la posizione nel cloud sia l’appartenenza al gruppo.

## Permessi e regole delle cartelle

- Un ruolo senza `access_upload` non ha accesso alla pagina Caricamenti né alla relativa voce nella barra laterale.
- Un ruolo che accede alla pagina ma non dispone di `upload_files` vede **Il tuo ruolo non consente di caricare file** e **Se devi aggiungere file qui, chiedi a un proprietario o a un amministratore dello spazio di lavoro.**
- Il server può restituire **You don't have access to the upload page** o **You don't have upload permission in this workspace** se il ruolo è cambiato dopo il caricamento dell’interfaccia.
- Un membro limitato a una cartella riceve **This folder is outside the folder you're confined to** se una richiesta indica una destinazione fuori dal sottoalbero assegnato.
- Una cartella nascosta, eliminata o appartenente a un altro spazio non è una destinazione utilizzabile. Un blocco completo restituisce lo stato di blocco della cartella e impedisce di scrivervi.
- Le regole su spazio di archiviazione, dimensione ed estensione dei file, spazio dei membri e caricamenti simultanei restano attive dopo la scelta della destinazione.

## Se hai scelto il posto sbagliato

Non avviare un’altra copia finché non sai se la prima è stata completata. Usa **Apri file** o **Apri la cartella** nella riga della coda, oppure cerca in **File** nello spazio di lavoro indicato nella riga. Sposta l’elemento completato se il tuo ruolo lo permette; altrimenti chiedi a un proprietario o amministratore. Eliminare la prima copia prima di verificare la correzione potrebbe rimuovere l’unico trasferimento riuscito.

## Risultato previsto

La riga di prova raggiunge **Completato** e il file compare una sola volta nella cartella prevista dello spazio di lavoro previsto. Il trasferimento importante viene avviato con la stessa destinazione verificata e ogni riga completata può essere aperta dalla posizione registrata.

## Risoluzione dei problemi

**Dopo il cambio è attivo lo spazio di lavoro sbagliato.** Attendi che **Cambio spazio di lavoro…** termini, poi leggi il nome nella barra laterale. Chiudi le schede non aggiornate se rischi di confondere due spazi di lavoro.

**La ricerca non trova la cartella.** Controlla lo spazio di lavoro attivo e l’ortografia. Il tuo ruolo potrebbe essere limitato a un altro sottoalbero oppure la cartella potrebbe essere stata nascosta, spostata o eliminata.

**Non riesci a creare la cartella.** Il tuo ruolo potrebbe non avere il permesso, la cartella superiore potrebbe essere bloccata oppure il nome potrebbe essere già in uso al suo interno. Scegli una destinazione esistente in cui puoi scrivere o chiedi a un amministratore di crearla.

**Il file completato non è dove previsto.** Prima di caricarlo di nuovo, controlla **Cartella principale**, lo spazio di lavoro indicato nella riga della coda e **Apri la cartella**. La prima copia potrebbe essere valida in un’altra cartella.

## Guide correlate

- [Caricare file e cartelle](/uploading/files-and-folders)
- [Passare da uno spazio di lavoro all’altro in sicurezza](/account/switch-workspaces)
- [Risolvere un caricamento bloccato dalla destinazione](/uploading/upload-destination-locked)
- [Verificare un caricamento di prova](/uploading/upload-test-one-file)
- [Scegliere tra download diretto e archivio ZIP](/uploading/download-choose-method)
