---
{
  "articleId": "hc-webdav-map-windows",
  "locale": "it",
  "revision": 1,
  "title": "Mappa WebDAV di dosya su Windows",
  "summary": "Mappa l’URL HTTPS WebDAV copiato in Esplora file di Windows e verifica i limiti di WebClient e la struttura corretta delle cartelle remote, senza presumere che la compatibilità sia stata testata.",
  "category": "integrations",
  "articleSlug": "webdav-map-windows",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Sorgente locale verificata il 2026-10-14: apps/web/src/pages/integrations/webdav.tsx; apps/web/src/components/api-keys/create-key-dialog.tsx; apps/api/src/lib/webdav/auth.ts; apps/api/src/pages/webdav/[...path].ts; apps/api/src/lib/webdav/path-resolver.ts; apps/api/src/lib/webdav/methods/propfind.ts; apps/api/src/lib/webdav/methods/put.ts; apps/api/src/lib/webdav/methods/get.ts; apps/api/src/lib/webdav/methods/delete.ts; apps/api/src/lib/webdav/views.ts; apps/api/src/lib/usage/plan-limits.ts; apps/api/src/lib/versioned-write.ts; apps/api/src/lib/folder-trash.ts; apps/api/src/pages/api/internal/files/purge-trash.ts; apps/api/src/pages/api/internal/files/trim-versions.ts; apps/api/src/lib/repo/repo-d1/files.ts. Mappatura nativa Windows non testata; lo schema illustra i passaggi documentati, non l’interfaccia Windows. Riferimenti ufficiali: https://learn.microsoft.com/en-us/iis/publish/using-webdav/using-the-webdav-redirector; https://support.microsoft.com/en-us/windows/experience/connectivity-networking/file-sharing-over-a-network-in-windows; https://learn.microsoft.com/en-us/windows/whats-new/deprecated-features; https://docs.cyberduck.io/cyberduck/bookmarks/.",
  "related": [
    "hc-webdav-connect",
    "hc-webdav-cyberduck"
  ],
  "keywords": [
    "mappare WebDAV Windows",
    "operazioni su unità montata WebDAV",
    "assistenza dosya",
    "integrazione archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "789ec750f0aa2b2340257ab1da427195fe6aca27acc04f0c35a3d3ba5b275708"
}
---
Esplora file di Windows può mappare un indirizzo HTTPS WebDAV quando il servizio **WebClient** e il relativo redirector sono disponibili. Usa l’URL di montaggio completo di dosya e una chiave API come password. Microsoft ha dichiarato WebClient deprecato, quindi questa opzione integrata dipende dall’installazione e dalle regole di Windows; [Cyberduck](/integrations/webdav-cyberduck) è un’alternativa se il redirector non è disponibile.

Questa procedura combina la mappatura WebDAV documentata da Microsoft con i comandi attuali di Esplora file di Windows. Non è stata provata con dosya su un computer Windows. Il diagramma seguente illustra la procedura e non riproduce una schermata di Windows.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/webdav-map-windows-process-2026-10-14.webp" data-light-href="/screenshots/webdav-map-windows-process-2026-10-14.webp" data-dark-href="/screenshots/webdav-map-windows-process-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/webdav-map-windows-process-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/webdav-map-windows-process-2026-10-14.webp" alt="Procedura WebDAV in Windows: verifica WebClient, mappa l’URL HTTPS copiato, autenticati con email e chiave API e verifica l’albero All." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>La mappatura crea una connessione a un’unità remota; prova la destinazione All prima di aprire file cloud importanti. <a class="workflow-map-full" href="/screenshots/webdav-map-windows-process-2026-10-14.webp" data-light-href="/screenshots/webdav-map-windows-process-2026-10-14.webp" data-dark-href="/screenshots/webdav-map-windows-process-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Prepara la connessione in Windows

Apri **Integrations → WebDAV** di dosya nello spazio di lavoro corretto. Copia l’intero URL sotto **Indirizzo del servizio e credenziali**, inclusi percorso di montaggio e barra finale. Usa `https://api.dosya.dev/…`, non una pagina promozionale, un link di condivisione o il solo nome host.

Crea una chiave dedicata in **Profilo → Chiavi API → Crea una chiave API**. Per navigare scegli **Read only**; per caricare e gestire scegli **Accesso completo**. Scegli **Restrictions and expiry → Protocols → Only the ones I pick → WebDAV** e vincola lo **Spazio di lavoro** desiderato. Copia l’intero segreto dopo **Genera la chiave**. Il tuo ruolo nello spazio di lavoro deve consentire separatamente WebDAV e le operazioni richieste sui file.

In Windows apri **Servizi** e controlla **WebClient**. Se è presente ma arrestato, un amministratore può avviarlo quando le regole dell’organizzazione lo consentono. Se il servizio è assente o disabilitato dalle regole, usa un altro client HTTPS WebDAV invece di presumere che sia disponibile in ogni edizione attuale di Windows. Microsoft indica WebClient come deprecato nell’[avviso sulle funzionalità Windows](https://learn.microsoft.com/en-us/windows/whats-new/deprecated-features).

## Mappa un’unità di rete in Esplora file

1. Apri **File Explorer → This PC**. Scegli **More (…) → Map network drive** oppure fai clic destro su **This PC** per trovare il comando. I comandi attuali sono descritti nelle [istruzioni Microsoft per le unità di rete](https://support.microsoft.com/en-us/windows/experience/connectivity-networking/file-sharing-over-a-network-in-windows).
2. Scegli una lettera **Drive** non utilizzata. In **Cartella**, incolla l’URL HTTPS WebDAV copiato con il percorso completo. La [procedura Microsoft per il redirector WebDAV](https://learn.microsoft.com/en-us/iis/publish/using-webdav/using-the-webdav-redirector) documenta esplicitamente un URL web in questa procedura guidata.
3. Usa **Connect using different credentials** se disponibile. Decidi se richiedere **Reconnect at sign-in**; l’opzione chiede a Windows di riconnettersi in seguito, ma chiavi scadute, rete non disponibile o regole possono impedirlo.
4. Scegli **Concludi**. Quando richiesto, inserisci l’email esatta del proprietario della chiave come nome utente e la chiave API `dos_…` completa come password. Non usare la password dell’account Windows o di accesso a dosya. Evita di memorizzare la credenziale su un computer condiviso.
5. Apri l’unità risultante. In un montaggio normale, entra in **All** per raggiungere l’albero reale dei file. **Documents**, **Videos**, **Images**, **Shared** e **Deleted** sono viste di sola lettura. Una chiave con ancoraggio mostra invece direttamente gli elementi nella cartella consentita.

**Add a network location** crea una posizione con nome invece di questa mappatura con lettera di unità. Non è necessaria per la procedura **Map network drive** documentata; non passare dall’una all’altra presumendo che sia stata assegnata una lettera. Se la procedura guidata Windows non accetta l’URL HTTPS copiato, fermati e usa Cyberduck invece di tentare un indirizzo di condivisione SMB.

## Verifica la posizione remota

Apri prima un piccolo file noto e scaricane una copia in una directory locale separata. Confronta dimensione in byte e contenuto. Con accesso completo e permesso di caricamento, copia un file di testo temporaneo con nome univoco in **All** o in una cartella consentita. Attendi la fine della copia, aggiorna **File** nello spazio di lavoro dosya corrispondente e verifica nome, dimensione e contenuto scaricato.

Esplora file accede ai file nel cloud. Una sola unità mappata non garantisce la sincronizzazione offline. Aprire un editor e salvare un file remoto esistente può sostituirne il contenuto; prova prima il comportamento di salvataggio dell’app su un file temporaneo. Le versioni hanno limiti di conservazione: mantieni originali indipendenti per il recupero. Eliminare elementi nel cloud può spostarli nel cestino dosya e revocarne i link di condivisione; le copie eliminate definitivamente non sono recuperabili.

## Limiti ed errori di Windows

Microsoft documenta il valore predefinito **FileSizeLimitInBytes** di WebClient come **50.000.000 byte** per i trasferimenti e **FileAttributesLimitInBytes** come **1.000.000 byte** per le proprietà di una raccolta. Sono impostazioni del client Windows, non quote di archiviazione dosya. Il funzionamento con un piccolo file di prova non garantisce che funzionino file o elenchi grandi. In questi casi usa Cyberduck prima di considerare modifiche al registro gestite da un amministratore.

Il valore predefinito documentato **1** di **BasicAuthLevel** consente l’autenticazione Basic solo su HTTPS; **0** la disabilita. Mantieni HTTPS per l’autenticazione dosya con email e chiave API. Il valore **2** consentirebbe anche HTTP non cifrato e non è necessario per questo indirizzo. Le regole locali possono differire dai valori predefiniti documentati.

| Sintomo | Cosa controllare |
| --- | --- |
| **System error 67** / **The network name cannot be found** | Controlla la disponibilità di WebClient e l’URL HTTPS completo; il messaggio non dimostra che la chiave sia errata. |
| **System error 5** / **Access is denied** o accesso ripetuto | Reinserisci email del proprietario e chiave completa, poi verifica scadenza, permesso del protocollo WebDAV e accesso del ruolo. |
| Funziona solo con file piccoli | Controlla i limiti Windows di trasferimento e raccolta e riprova la stessa operazione con un client dedicato. |
| Puoi navigare ma non copiare nella radice dell’unità | Entra in All o nella destinazione vincolata; le viste di sola lettura rifiutano le scritture. |
| **429**, **413**, **423** o **507** da dosya | Rispetta il ritardo prima di riprovare, le regole sulle dimensioni, i blocchi o il rifiuto per spazio anziché cambiare le impostazioni di autenticazione Windows. |

La documentazione Microsoft sul redirector riguarda versioni precedenti di Windows. I nomi attuali dei comandi di Esplora file e l’avviso di deprecazione hanno fonti separate; nessuno dei due dimostra che la compatibilità di dosya sul tuo dispositivo sia stata testata. Se serve un’ulteriore diagnosi, annota l’errore locale esatto e l’ora.

## Disconnetti senza eliminare file dal cloud

In This PC disconnetti l’unità mappata quando hai finito; `net use Z: /delete` è un’alternativa per una mappatura creata come Z:. Se Windows ha salvato l’accesso, rimuovi la voce pertinente tramite **Credential Manager → Windows Credentials**. Revoca la chiave dedicata in dosya per impedirne l’uso futuro. Queste operazioni non cancellano i file caricati; tieni separata l’eliminazione dal cloud.

## Guide correlate

- [Configura WebDAV in Cyberduck](/integrations/webdav-cyberduck)
- [Guida completa ai limiti e al ripristino di WebDAV](/integrations/webdav)
