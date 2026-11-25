---
{
  "articleId": "hc-zapier-troubleshoot",
  "locale": "it",
  "revision": 1,
  "title": "Risolvere problemi di un’automazione Zapier dosya",
  "summary": "Segui uno Zap non riuscito attraverso invito, account, restrizioni della chiave, sottoscrizione, dati di prova, mappatura, caricamento e ripetizione.",
  "category": "troubleshooting",
  "articleSlug": "zapier",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Sorgenti esaminate il 2026-10-14 rispetto a apps/web/src/pages/integrations/zapier.tsx; apps/web/src/lib/integrations.ts; apps/zapier/src/authentication.js; apps/zapier/src/middleware.js; apps/zapier/src/lib/hooks.js; apps/zapier/src/lib/file-row.js; apps/zapier/src/triggers/new-file.js; apps/zapier/src/triggers/new-file-in-folder.js; apps/zapier/src/creates/upload-file.js; apps/zapier/src/creates/upload-file-from-url.js; apps/zapier/src/lib/files.js; apps/zapier/src/creates/create-share-link.js. Nessuno Zap reale è stato pubblicato o ripetuto. Solo prove dal repository locale; nessuna richiesta effettuata in produzione.",
  "related": [
    "hc-zapier-connect",
    "hc-api-key-scopes",
    "hc-api-key-revoke"
  ],
  "keywords": [
    "Zapier dosya non riuscito",
    "errore autenticazione Zapier",
    "Zapier New File non si attiva",
    "Zapier Upload File tempo scaduto"
  ],
  "sourceRevision": 6,
  "sourceHash": "bff738a742f115f1ed783e85515130708fd3f4a02cd29d1143a1ba893d361dc6"
}
---
Apri l’esecuzione non riuscita nella cronologia dello Zap e individua il primo passaggio dosya senza il risultato previsto. Annota ora, nome dell’account collegato, campi in ingresso, stato e risposta oscurata. Un evento di attivazione mancante, un’azione fallita e un’azione completata con mappatura errata richiedono soluzioni diverse.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/zapier-workflow-map-2026-10-14.webp" data-light-href="/screenshots/zapier-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/zapier-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/zapier-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/zapier-workflow-map-2026-10-14.webp" alt="Diagnosi Zapier: verifica invito all’app privata e connessione, esamina il primo passaggio fallito, correggi ambito o dati associati e prova un campione prima di pubblicare." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Usa la cronologia dello Zap per capire se dosya non si è attivato, ha rifiutato l’autenticazione, ha ricevuto un valore associato errato o ha completato l’operazione prima di un timeout dall’esito incerto. <a class="workflow-map-full" href="/screenshots/zapier-workflow-map-2026-10-14.webp" data-light-href="/screenshots/zapier-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/zapier-workflow-map-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Passaggi

dosya è attualmente un’app privata Zapier. Accedi all’account Zapier proprietario dello Zap, apri **Integrazioni → Zapier** in dosya, scegli **Apri l’invito Zapier** e accetta l’invito nello stesso account. La ricerca pubblica non trova l’integrazione privata. Un’organizzazione può richiedere l’approvazione di un amministratore.

L’account collegato usa una chiave API `dos_…` completa da **Profilo → Chiavi API**. Deve avere **Accesso completo**, consentire **API REST** e non avere vincoli a cartelle. È supportato il vincolo a uno spazio di lavoro. L’etichetta dell’account Zapier è l’email del proprietario della chiave: confrontala prima di sostituire qualcosa.

Usa il messaggio restituito:

- Un 401 chiede a Zapier di aggiornare l’autenticazione. Sostituisci una chiave scaduta, revocata o errata e riprova la connessione.
- **This key has “…” scope. dosya needs a key with full scope to subscribe to file events. Create a full-scope key and reconnect.** indica che Read only/Upload only non possono creare la sottoscrizione all’evento di attivazione.
- **This dosya API key is anchored to a folder, which cannot be used over the REST API. Create a key with no folder anchor and full scope, then reconnect.** indica un vincolo a cartella WebDAV/S3 incompatibile.
- Un 403 con altro messaggio può dipendere da protocollo, vincolo allo spazio, orari attivi, regola IP, appartenenza o ruolo. Correggi il limite indicato invece di riconnetterti ripetutamente.
- Un 429 appare come errore di limitazione Zapier e usa `Retry-After` della risposta o 60 secondi. Attendi invece di ripetere più esecuzioni.

Se lo Zap deve rimanere disponibile, crea una chiave sostitutiva dedicata prima di revocare la precedente. Rimuovere la connessione Zapier o revocarne la chiave ferma le richieste future, ma non elimina file o link di condivisione già creati.

## Se New File non si attiva

Quando attivi uno Zap, dosya crea una destinazione webhook per quello Zap e quell’evento. Per la sottoscrizione servono accesso completo e **manage_settings** nello spazio di lavoro. Limiti sulle destinazioni o rifiuti del ruolo possono quindi emergere all’attivazione anche se il test di connessione è riuscito.

Controlla **Spazio di lavoro** dell’evento di attivazione. Per **New File in Folder** verifica anche **Cartella**: se vuoto, viene controllata solo la radice dello spazio di lavoro. Poi carica un file davvero nuovo con nome unico e attendi il completamento in dosya.

`New File` e `New File in Folder` ignorano intenzionalmente una sovrascrittura o nuova versione (`is_new_version: true`). Ricaricare un percorso esistente non è una prova valida dell’evento di attivazione. Il caricamento dei campioni può restituire file recenti già esistenti; pubblicare non ripete quei vecchi campioni.

Se **Test trigger** non mostra un record utile, aggiungi un nuovo file innocuo nell’ambito scelto e richiedi di nuovo i campioni. Il campionamento dell’intero spazio raccoglie al massimo 25 file recenti esaminando la radice e fino a 12 cartelle: un elemento più vecchio può mancare anche se gli eventi futuri funzionano.

## Se un’azione punta all’elemento sbagliato

Esamina **Data in** del passaggio fallito. Associa **File ID** (`file_id`/`id`) o **Folder ID** dal risultato dell’evento di attivazione o della ricerca, non il nome visibile. I nomi possono ripetersi in cartelle diverse. Un elemento nella radice ha Folder ID null: è una posizione reale, non un dato mancante.

Per **Create Share Link**, scegli **Share a → File** o **Cartella** e associa l’ID corrispondente. **Choose a file to share.** o **Choose a folder to share.** indica che l’identificativo richiesto era vuoto. Il test crea un link pubblico reale: verificane destinazione e scadenza in dosya, poi revoca un link di prova indesiderato. **Access code** facoltativo protegge i destinatari e non è la password dell’account dosya.

## Se Upload File fallisce o scade il tempo

**File** deve essere un oggetto file Zapier o un URL scaricabile direttamente. Una pagina di anteprima o accesso può rispondere HTTP 200 ed essere caricata come HTML: verifica i byte salvati. Fornisci **Nome file** esplicitamente; il nome predefinito attuale è `upload` se il campo è vuoto.

L’azione **Upload File** accetta al massimo 52.428.800 byte (50 MiB) e ha un limite Zapier di 30 secondi. Usa il risultato esatto:

| Problema | Soluzione |
| --- | --- |
| **Could not fetch the file: the source at … answered with status …** | Aggiorna o autorizza il riferimento file di origine. Le credenziali dosya non vengono inviate a quell’host esterno. |
| **This file is larger than 50 MB…** | Usa **Upload File From URL** con un’origine HTTPS pubblica; dosya importa in modo asincrono. |
| **The app did not respond in-time. It may or may not have completed successfully.** | Controlla cartella e cronologia dello Zap prima di ripetere: il primo caricamento potrebbe essere già confermato. |
| File salvato come pagina web | Sostituisci l’URL di anteprima o accesso con un output di download diretto e usa un nuovo nome di prova. |
| Rifiuto per spazio, estensione o permesso | Risolvi la regola effettiva di spazio, chiave o ruolo e riprova con un piccolo elemento. |

La stessa esecuzione dello Zap deriva una chiave di idempotenza stabile per Upload File, quindi un nuovo tentativo può recuperare il risultato salvato. Una nuova esecuzione ha un’identità diversa. Caricare lo stesso nome visibile nella stessa cartella crea una versione dosya; usa nomi specifici dell’evento per file separati.

**Upload File From URL** attende la richiamata di dosya a Zapier. Una richiamata fallita appare come **dosya could not import that file: …**. Annota ID del processo e codice di errore. Durante il caricamento dei campi di esempio il test restituisce dati di esempio senza avviare un lungo download reale: verifica separatamente un’esecuzione pubblicata e reale.

## Ripeti senza duplicare gli effetti

Prima di ripetere un’attività, cerca in dosya il File ID, Share ID, ID richiesta o nome esatto specifico dell’evento restituito. Se la risorsa prevista esiste, continua dal passaggio successivo fallito quando Zapier lo consente. Ripetere un’azione di creazione può aggiungere una versione, un link, una cartella o una richiesta.

Dopo la correzione, prova il singolo passaggio dosya con un elemento non riservato. Conferma gli ID risultanti, controlla la risorsa effettiva, poi attiva lo Zap e genera un nuovo evento reale. Tienilo disattivato mentre correggi mappature che potrebbero influire su file o destinatari di produzione.

<figure class="help-screenshot"><a href="/screenshots/zapier-setup-2026-10-10.webp"><img src="/screenshots/zapier-setup-2026-10-10.webp" alt="Pagina di configurazione Zapier nelle integrazioni dosya con indicazioni sulla chiave API e azione Open the Zapier invite per ripristinare una connessione mancante." width="1160" height="800" loading="lazy" decoding="async" /></a><figcaption>Torna all’invito attuale se dosya manca dal selettore Zapier; dopo aver aggiunto l’app, esamina gli errori di connessione e attività in Zapier. <a href="/screenshots/zapier-setup-2026-10-10.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

Per problemi irrisolti, comunica privatamente all’assistenza nome del passaggio Zap, operazione, ora e fuso orario, etichetta dell’account, ID dello spazio di lavoro, nomi dei campi associati, stato o errore e identificativi non segreti di risorse o processi. Oscura chiavi API, URL privati, codici di accesso, URL esterni firmati e contenuto dei file.

## Risultato previsto

Lo Zap corretto usa account e spazio di lavoro dosya previsti, elabora un elemento di prova controllato e lascia un solo risultato corrispondente in Task history e dosya.

## Guide correlate

- [Collegare Zapier](/integrations/zapier)
- [Scegliere il permesso della chiave](/developers/api-key-scopes)
- [Revocare una chiave](/developers/revoke-api-key)
