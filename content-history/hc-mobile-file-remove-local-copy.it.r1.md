---
{
  "articleId": "hc-mobile-file-remove-local-copy",
  "locale": "it",
  "revision": 1,
  "title": "Rimuovere in sicurezza un download indesiderato sul dispositivo mobile",
  "summary": "Cancella in sicurezza i dati dei file nella cache dell’app mobile, tenendo conto che il comando agisce sull’intera cache; distingui la cache dalle copie in Gallery o Files.",
  "category": "files",
  "articleSlug": "mobile-file-remove-local-copy",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Codice sorgente verificato localmente il 2026-10-14 rispetto a apps/mobile/app/(tabs)/settings.tsx, apps/mobile/src/files/cacheControl.ts, apps/mobile/src/files/fileCache.ts, apps/mobile/src/files/cachePolicy.ts, apps/mobile/src/upload/store.ts. Il comportamento in produzione non è stato testato; questa revisione è in attesa di pubblicazione.",
  "related": [
    "hc-mobile-browse",
    "hc-mobile-download-file"
  ],
  "keywords": [
    "rimuovere copia locale file su mobile",
    "gestione dettagli file su mobile",
    "assistenza dosya",
    "archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "794c5e7d25f8bb5081604cc28821239a6ec8349698650a75380b509e79e2af25"
}
---
L’app mobile non offre un’azione **Remove local copy** per un singolo file. Il comando disponibile è **Impostazioni** → **Spazio di archiviazione** → **Spazio usato dalla cache** → **Pulisci**, che cancella tutte insieme le cache ricostruibili dell’app.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-file-remove-local-copy-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-file-remove-local-copy-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-file-remove-local-copy-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-file-remove-local-copy-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-file-remove-local-copy-help-workflow-2026-10-14.webp" alt="Rimozione della cache: Storage used by cache, verifica che non ci siano righe in coda, in caricamento, preparate o con errori riprovabili, Clear, Cache cleared e verifica nel cloud." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Rimozione della cache: controlla **Storage used by cache**, completa o risolvi ogni riga di caricamento che puoi riprovare, tocca **Clear**, verifica **Cache cleared** e riapri il file nel cloud. <a class="workflow-map-full" href="/screenshots/mobile-file-remove-local-copy-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-file-remove-local-copy-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-file-remove-local-copy-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

Questa azione non rimuove le copie salvate esplicitamente in Downloads su Android, su una scheda SD, in Files su iOS, Photos o Gallery. Sono esterne alla cache privata di dosya: eliminale nell’app di sistema corrispondente.

## Passaggi

1. Apri **Impostazioni** e trova **Spazio usato dalla cache** sotto **Spazio di archiviazione**.
2. Controlla la dimensione della cache; comprende miniature, file aperti, copie temporanee, dati estratti dalle Live Photo e cache decifrata del Vault.
3. Prima di pulire, completa o risolvi ogni riga di caricamento `queued`, `uploading`, preparata o `error` riprovabile. dosya blocca la pulizia durante i trasferimenti attivi, ma una riga di errore da sola non la blocca.
4. Tocca **Pulisci** e attendi **Cache svuotata** senza uscire mentre il pulsante mostra **Svuotato…**.
5. Verifica che il valore misurato diminuisca; la pulizia avviene quando possibile, quindi un componente che il sistema operativo non rimuove può lasciare alcuni byte.
6. Riapri un file cloud senza restrizioni e verifica che venga scaricato di nuovo e che la copia sul server resti invariata.

### Cosa è protetto durante la pulizia

Una riga di caricamento incompleto può riferirsi all’unica copia preparata di un file condiviso da un’altra app. Se un elemento è attualmente `queued` o `uploading`, la pulizia si ferma con **Un caricamento è in corso. Aspetta che termini, quindi pulisci la cache.**

La pulizia generale della cache dei file riceve gli URI delle righe non completate, ma le pulizie precedenti di Live Photo, byte temporanei e Vault non usano quell’elenco di elementi da conservare. Una sorgente preparata o con errore riprovabile in una di queste aree può essere eliminata anche se la sua riga resta. Prima di toccare **Pulisci**, completa il caricamento, rimuovi la riga non riuscita dopo aver salvato l’originale altrove oppure assicurati che nessuna riga preparata o con errore riprovabile dipenda dalla cache di dosya. Ogni pulizia avviene quando possibile e un errore non ferma i passaggi successivi.

### Cosa è irreversibile

I download nella cache possono essere recuperati dal server. File cloud, commenti, versioni, link di condivisione e appartenenza allo spazio di lavoro non cambiano. Eliminare una copia esterna in Files/Downloads/Gallery è un’azione separata e può essere irreversibile secondo le regole del cestino di quell’app.

## Risultato previsto

I byte riutilizzabili e temporanei nella cache di dosya vengono rimossi dove possibile e i file cloud restano disponibili. Poiché dopo la verifica preliminare non restano righe preparate o con errore riprovabile che dipendono dalla cache, nessuna sorgente in attesa va persa. Le esportazioni esplicite restano nelle destinazioni di sistema finché non le rimuovi da lì.

## Guide correlate

- [Sfogliare i file su mobile](/files/mobile-browse-files)
- [Scaricare un file su mobile](/files/mobile-download-file)
