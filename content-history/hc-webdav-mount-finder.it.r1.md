---
{
  "articleId": "hc-webdav-mount-finder",
  "locale": "it",
  "revision": 1,
  "title": "Monta WebDAV di dosya nel Finder di macOS",
  "summary": "Monta lo spazio di lavoro attivo nel Finder di macOS con l’URL WebDAV di dosya, l’email come nome utente e una chiave API limitata, poi risolvi eventuali errori di montaggio.",
  "category": "integrations",
  "articleSlug": "webdav-mount-finder",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Sorgente verificata localmente il 2026-10-14 rispetto a apps/web/src/pages/integrations/webdav.tsx, apps/web/src/lib/integrations.ts, apps/web/src/components/api-keys/create-key-dialog.tsx, apps/api/src/lib/webdav/auth.ts, apps/api/src/pages/webdav/[...path].ts e ai gestori dei metodi WebDAV. Nessun montaggio Finder o credenziale di produzione è stato usato.",
  "related": [
    "hc-webdav-connect",
    "hc-webdav-cyberduck"
  ],
  "keywords": [
    "montare WebDAV Finder",
    "montaggio archiviazione cloud macOS",
    "URL WebDAV dosya",
    "chiave WebDAV limitata"
  ],
  "sourceRevision": 5,
  "sourceHash": "b70ebd1815f6ec8eeff1d55c6c73bccd463dc9c678d91e695bb0a9fcb597b626"
}
---
Finder può montare uno spazio di lavoro dosya come volume di rete. Usa l’indirizzo mostrato per quello spazio in **Integrations → WebDAV**: contiene l’ID dello spazio di lavoro, un’etichetta codificata e una barra finale. L’ID identifica lo spazio di lavoro. Il nome finale serve solo a identificare il volume montato, quindi rinominare lo spazio non invalida un montaggio esistente.

<figure class="help-screenshot"><a href="/screenshots/webdav-mount-finder-help-workflow-2026-10-14.webp"><img src="/screenshots/webdav-mount-finder-help-workflow-2026-10-14.webp" alt="Sequenza WebDAV nel Finder: indirizzo dello spazio di lavoro dosya, email dell’account come nome utente, chiave API come password e volume montato." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Usa l’indirizzo HTTPS specifico dello spazio di lavoro e le credenziali HTTP Basic, poi verifica che Finder mostri l’albero dosya previsto. <a href="/screenshots/webdav-mount-finder-help-workflow-2026-10-14.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Prima di iniziare

Il ruolo nello spazio di lavoro deve includere **WebDAV access**. In caso contrario la pagina dell’integrazione indica **Il tuo ruolo non consente di usare WebDAV** e spiega che le credenziali saranno rifiutate. Chiedi a un proprietario o amministratore di cambiare il ruolo prima di risolvere i problemi di Finder.

Crea una chiave separata in **Profilo → Chiavi API**. In **Restrizioni e scadenza → Quale ambito di accesso ha?**, scegli **Solo quelli che scelgo** e attiva **WebDAV**. Una chiave **Read only** consente di elencare e scaricare i file; usa **Accesso completo** solo se Finder deve caricare, spostare, rinominare o eliminare. Puoi vincolare la chiave a questo spazio di lavoro. Puoi anche ancorarla a una cartella, che diventa la radice del montaggio: tutto ciò che si trova sopra o accanto viene nascosto, incluse le viste intelligenti `Documents`, `Videos`, `Images`, `Shared` e `Deleted`.

Copia la chiave quando viene mostrata e conservala al sicuro. Finder usa l’email dosya del proprietario della chiave come nome utente e l’intera chiave `dos_…` come password.

## Passaggi

1. In dosya, passa allo spazio di lavoro da montare e apri **Integrations → WebDAV**.
2. Copia l’indirizzo sotto **Indirizzo del servizio e credenziali**. Ha la forma `https://api.dosya.dev/webdav/mount/WORKSPACE_ID/WORKSPACE_LABEL/`; mantieni la barra finale.
3. Nel Finder, scegli **Vai → Connessione al server…** o premi <kbd>Command</kbd>+<kbd>K</kbd>.
4. Incolla l’indirizzo HTTPS copiato e seleziona **Collega**.
5. Quando Finder lo richiede, scegli l’autenticazione come utente registrato. Inserisci l’email dell’account del proprietario della chiave API in **Nome** e incolla la chiave `dos_…` in **Password**.
6. Completa la connessione e apri il nuovo volume nel Finder. Controlla una cartella nota e scarica un piccolo file di prova. Con una chiave che consente la scrittura, crea una cartella temporanea ed eliminala dopo la verifica.

<figure class="help-screenshot"><a href="/screenshots/developer-webdav-overview-2026-10-13.webp"><img src="/screenshots/developer-webdav-overview-2026-10-13.webp" alt="Pagina di integrazione WebDAV di dosya con indirizzo dello spazio di lavoro e istruzioni di connessione per Finder su macOS." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>La pagina dell’integrazione fornisce l’indirizzo esatto dello spazio di lavoro attivo e indica l’autenticazione con email e chiave API. <a href="/screenshots/developer-webdav-overview-2026-10-13.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risoluzione dei problemi

- Le richieste ripetute di credenziali indicano di solito che la coppia per l’autenticazione Basic è stata rifiutata. Verifica che il nome utente sia l’email del proprietario della chiave, che la password inizi con `dos_`, che la chiave sia attiva e che l’elenco dei protocolli includa WebDAV. Una coppia malformata o non valida restituisce `Unauthorized`.
- **This API key is pinned to a different workspace** indica che indirizzo e chiave fanno riferimento a spazi di lavoro diversi. Copia di nuovo l’indirizzo dopo essere passato allo spazio di lavoro vincolato.
- **This role is not permitted to use WebDAV** indica un problema di permessi del ruolo; modificare le impostazioni del Finder non può concedere l’accesso.
- **This API key's anchor folder is no longer available** indica che la cartella della credenziale è stata cestinata o rimossa. Ripristinala o crea una chiave sostitutiva con un ancoraggio disponibile.
- Una chiave con ancoraggio viene deliberatamente rifiutata da REST e SFTP, ma resta valida per WebDAV e S3. Se Finder mostra la radice dello spazio di lavoro invece della cartella prevista, fermati e controlla le restrizioni **Spazio di lavoro** e **Cartella** della chiave.
- Una chiave `Read only` rifiuta le scritture; Finder può mostrare normalmente il volume mentre le operazioni di creazione, rinomina o eliminazione non riescono. Non ampliare l’ambito solo per superare un test di lettura.

Disconnettere il volume dal Finder non modifica i dati nel cloud. L’eliminazione tramite un montaggio con accesso completo modifica i contenuti dosya ed è soggetta ai permessi di eliminazione e alle regole di blocco del membro.

## Risultato previsto

Finder mostra un volume con il nome indicato dall’etichetta finale dell’indirizzo ed elenca solo lo spazio di lavoro o il sottoalbero vincolato consentito dalla credenziale. Il piccolo test di lettura riesce; ogni tentativo di scrittura rispetta sia l’ambito della chiave sia i permessi del ruolo sui file.

## Guide correlate

- [Connettiti con WebDAV](/integrations/webdav)
- [Usa Cyberduck](/integrations/webdav-cyberduck)
