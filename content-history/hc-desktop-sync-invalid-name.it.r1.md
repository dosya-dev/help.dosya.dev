---
{
  "articleId": "hc-desktop-sync-invalid-name",
  "locale": "it",
  "revision": 1,
  "title": "Correggere un errore di nome non valido nella sincronizzazione desktop",
  "summary": "Usa l’errore esatto della sincronizzazione desktop per decidere se cambiare un nome, riprova l’elemento e verifica che il percorso corretto arrivi nel cloud.",
  "category": "desktop",
  "articleSlug": "desktop-sync-invalid-name",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Esaminato localmente nel codice il 2026-10-15 rispetto a apps/desktop/src/main/sync/index.ts, apps/desktop/src/renderer/pages/SyncPage.tsx, apps/api/src/pages/api/upload/init.ts, apps/api/src/pages/api/sync/commit.ts, apps/api/src/lib/entity-name.ts e apps/api/src/lib/validation-policy.generated.ts; la gestione dei nomi non validi non è stata riprovata in produzione.",
  "related": [
    "hc-desktop-sync-issues",
    "hc-desktop-sync-conflicts"
  ],
  "keywords": [
    "nome non valido sincronizzazione desktop",
    "dettagli errori sincronizzazione desktop",
    "aiuto dosya",
    "spazio di archiviazione cloud desktop"
  ],
  "sourceRevision": 6,
  "sourceHash": "1593ca1d3e90265e18e0c668f2da80557da33bda9f6b934a147ec7747f23be81"
}
---
Un nome insolito non è automaticamente non valido. Prima di rinominare qualsiasi elemento, usa il messaggio esatto in **Problemi**: il servizio di caricamento corregge alcuni caratteri e i sistemi operativi applicano regole locali diverse.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-sync-invalid-name-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-sync-invalid-name-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-sync-invalid-name-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-sync-invalid-name-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-sync-invalid-name-help-workflow-2026-10-14.webp" alt="Schema in quattro passaggi: trovare il file non riuscito, abbreviare un nome oltre 255 caratteri, usare Retry per la coppia e verificare il risultato cloud." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Correggi l’errore di nome registrato, prepara tutti gli errori elencati, poi usa Riprova per la coppia e verifica questo percorso. <a class="workflow-map-full" href="/screenshots/desktop-sync-invalid-name-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-sync-invalid-name-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-sync-invalid-name-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Prima di iniziare

Apri **Sincronizzazione** ed espandi l’indicatore **N file non sincronizzati**. L’elenco espanso è intitolato **Impossibile sincronizzare N file** e mostra percorso, errore del server o del sistema operativo e **si riprova** oppure **non si riprova**. Conserva una copia prima di rinominare un percorso usato da un’altra applicazione.

Il caricamento diretto di dosya elimina gli spazi iniziali e finali, sostituisce `/` e `\` con `_`, rimuove i caratteri di controllo e cambia un nome formato da `.` o `..` in `_`. Se la correzione lascia il nome vuoto, restituisce **file_name is required**. Un nome oltre 255 caratteri restituisce **Nome troppo lungo (max 255)**. Caratteri come `<`, `>`, virgolette doppie e apostrofi non sono universalmente rifiutati dalla regola del server.

## Procedura

1. Espandi l’elenco dei file non riusciti della coppia e trova l’elemento non sincronizzato; **Riprova** agisce su tutti gli errori elencati per la coppia.
2. Copia il percorso completo e il testo esatto dell’errore prima di decidere se rinominare.
3. Se il messaggio è **Nome troppo lungo (max 255)**, abbrevia il nome finale a 255 caratteri o meno, mantenendo l’eventuale estensione utile.
4. Se il file system locale rifiuta il nome, rimuovi solo il carattere o la forma del percorso indicati dall’errore del sistema operativo e mantieni il nome corretto unico nella cartella.
5. Torna alla coppia e scegli il suo unico controllo **Riprova** solo dopo aver preparato tutti gli errori elencati a un nuovo tentativo; evita **Pulisci**, che cancella solo le segnalazioni registrate.
6. Verifica che la riga scompaia dopo il trasferimento e controlla il percorso cloud corretto, le dimensioni del file e la leggibilità del contenuto.

Normalmente un elemento non riuscito viene riprovato fino a cinque volte prima che il registro lo segni come **non si riprova**. Rinominare molti file in base a un elenco generico di portabilità può creare modifiche o collisioni inutili: correggi prima un percorso rappresentativo.

## Risultato previsto

L’elemento corretto viene caricato con il nome unico previsto e non compare più nell’elenco dei file non riusciti. L’originale locale resta disponibile con il nuovo nome e gli altri file restano invariati.

Se la sincronizzazione di un elemento rinominato non riesce ancora, annota il nuovo errore esatto. Un separatore potrebbe essere già stato corretto, mentre errori di permesso, collisione, lunghezza del percorso o file bloccato richiedono un altro rimedio.

## Guide correlate

- [Diagnosticare problemi di sincronizzazione](/desktop/sync-issues)
- [Risolvere i conflitti](/desktop/sync-conflicts)
