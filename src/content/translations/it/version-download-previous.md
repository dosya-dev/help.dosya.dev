---
{
  "articleId": "hc-version-download-previous",
  "locale": "it",
  "revision": 1,
  "title": "Scaricare una versione precedente di un file",
  "summary": "Scarica una versione precedente dai dettagli in File, verifica metadati e byte della copia locale ed evita il link nell'intestazione del visualizzatore, che porta alla versione più recente.",
  "category": "files",
  "articleSlug": "version-download-previous",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Verificato rispetto a apps/web/src/components/file-detail-panel.tsx, apps/web/src/components/file-viewer.tsx e apps/api/src/pages/api/files/[id]/download.ts il 2026-10-14. Il comportamento in produzione non è stato verificato; questa revisione è in attesa di pubblicazione.",
  "related": [
    "hc-version-history",
    "hc-file-details"
  ],
  "keywords": [
    "scaricare versione precedente",
    "cronologia delle versioni",
    "assistenza dosya",
    "archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "cf8a4a231540ff0e79ad7e16b2b68af389b9be9e63d7844e143462630a5650d1"
}
---
Scegli la riga di un file per aprire il pannello dei dettagli. In **Versioni** trovi un'icona di download per ogni revisione. È il percorso supportato nell'interfaccia per scaricare i byte di una versione precedente.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/version-download-previous-workflow-map-2026-10-14.webp" data-light-href="/screenshots/version-download-previous-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/version-download-previous-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/version-download-previous-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/version-download-previous-workflow-map-2026-10-14.webp" alt="Schema in quattro passaggi, adattato al tema: scelta di un file, ricerca della riga Versions necessaria, download di una revisione storica idonea e verifica della copia locale." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>La mappa segue il comando di download storico per un file non protetto da blocco completo. <a class="workflow-map-full" href="/screenshots/version-download-previous-workflow-map-2026-10-14.webp" data-light-href="/screenshots/version-download-previous-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/version-download-previous-workflow-map-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Passaggi

1. In **File**, fai clic una volta sulla riga desiderata per aprire il pannello dei dettagli. Controlla il nome del file, l'indicatore della versione attuale, la cartella e l'anteprima prima di scaricare.
2. Trova **Versioni** nel pannello. Ogni riga mostra `vN`, la dimensione, chi ha caricato il file o **Sconosciuto**, il tempo trascorso e un'icona di download; la riga attuale è evidenziata in verde.
3. Se il file non ha `full_lock`, scegli l'icona di download nella riga della versione precedente desiderata. Il link include `?version=N` e richiede quella versione invece di quella attuale.
4. Mantieni aperta la scheda mentre dosya controlla l'appartenenza, l'accesso a File, le limitazioni della cartella, il permesso di download, i blocchi nascosti o delle cartelle superiori e la modalità di blocco del file. Il link della riga non include il token di sblocco `ut`, quindi non puoi scaricare una versione precedente con `full_lock` neanche dopo aver sbloccato l'anteprima.
5. Salva la risposta con un nome locale diverso. Il server usa il nome del file cloud, quindi aggiungi un suffisso come `-v2` per evitare di sovrascrivere un altro download.
6. Confronta la dimensione in byte della copia locale con quella della riga scelta e apri il file in un'applicazione affidabile. Se l'API restituisce `Version not found`, aggiorna il pannello e verifica che la revisione esista ancora.

<figure class="help-screenshot"><a href="/screenshots/file-versions-2026-10-10.webp"><img src="/screenshots/file-versions-2026-10-10.webp" alt="Pannello Versions del file con v3 Latest e righe storiche v2 e v1 selezionabili." width="400" height="560" loading="lazy" decoding="async" /></a><figcaption>Lo screenshot mostra le righe numerate della cronologia usate per scegliere la revisione precedente desiderata. <a href="/screenshots/file-versions-2026-10-10.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

**Avviso sull'intestazione del visualizzatore.** Nel visualizzatore completo puoi scegliere una riga precedente ed esaminarne i byte grezzi, ma il link **Scarica** nell'intestazione viene creato senza parametro di versione e recupera la versione più recente. Per scaricare una versione precedente, usa l'icona della riga nel pannello dei dettagli di File.

**Limite del blocco completo.** Se sei autorizzato a gestire la protezione, rimuovi o modifica il blocco completo del file, scarica la versione precedente desiderata e poi ripristina la protezione. Senza quel permesso, l'interfaccia del browser non offre un link supportato per scaricare una versione precedente che includa il token di sblocco.

**Cosa cambia.** I byte della revisione scaricata vengono conteggiati nella quota di traffico in uscita applicabile. Il download non ripristina la revisione, non crea una versione e non modifica il file cloud.

## Risultato previsto

Se il file è idoneo, la copia locale salvata corrisponde per contenuto e dimensione alla versione precedente scelta. Il file cloud resta alla versione più recente e la cronologia rimane invariata. Un file con blocco completo resta bloccato finché un utente autorizzato non ne cambia la protezione.

## Guide correlate

- [Esaminare la cronologia delle versioni prima del download](/files/version-history)
- [Trovare i metadati del file per la verifica](/files/file-details)
