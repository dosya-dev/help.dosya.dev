---
{
  "articleId": "hc-mobile-file-save-destination",
  "locale": "it",
  "revision": 1,
  "title": "Salvare un file su mobile in una cartella scelta sul dispositivo",
  "summary": "Salva un file dosya nella destinazione corretta sul dispositivo in base al tipo e alla piattaforma, tenendo conto della soglia Android di 64 MiB per la scrittura diretta e degli annullamenti.",
  "category": "files",
  "articleSlug": "mobile-file-save-destination",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Sorgente verificata localmente il 2026-10-14 rispetto a apps/mobile/app/(tabs)/(files)/file/[id].tsx, apps/mobile/src/files/saveToDevice.ts, apps/mobile/src/files/downloadModel.ts, apps/mobile/src/files/downloadControl.ts. Il comportamento in produzione non è stato testato; questa revisione è in attesa di pubblicazione. Controllo mirato dell’etichetta nel piè di pagina il 2026-10-23: apps/mobile/src/viewer/ViewerActions.tsx:61 usa ringLabel da apps/mobile/src/files/downloadModel.ts:171; l’azione a riposo è Download, distinta dall’alternativa Save del video. Comportamento invariato.",
  "related": [
    "hc-mobile-browse",
    "hc-mobile-download-file"
  ],
  "keywords": [
    "destinazione salvataggio file su mobile",
    "dettagli gestione file su mobile",
    "assistenza dosya",
    "archiviazione cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "da0773e67259cb3f7d16630dadef373ef5dbb93d974830139ccb27592ddf144d"
}
---
L’azione **Scarica** del visualizzatore scarica prima il file completo nella cache di dosya, poi sceglie la destinazione sul dispositivo in base al tipo, alla piattaforma e alla dimensione.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-file-save-destination-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-file-save-destination-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-file-save-destination-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-file-save-destination-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-file-save-destination-help-workflow-2026-10-14.webp" alt="Flusso di salvataggio su mobile: avanzamento del download, scrittura completata in Gallery o in una cartella Android, passaggio al pannello di sistema per file non multimediali su iOS o file Android oltre 64 MiB e verifica esterna." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Flusso di salvataggio su mobile: avvia **Download**, segui il percorso della piattaforma, distingui la scrittura completata in Gallery o in una cartella Android dal passaggio al pannello di sistema e verifica la copia esterna. <a class="workflow-map-full" href="/screenshots/mobile-file-save-destination-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-file-save-destination-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-file-save-destination-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

Foto e video vanno nella libreria multimediale su entrambe le piattaforme. Su Android, gli altri file fino a 64 MiB usano il selettore di cartelle; i file Android più grandi e quelli non multimediali su iOS usano il pannello di condivisione del sistema.

## Passaggi

1. Apri il file e verifica nome, dimensione, tipo e indicatore di blocco.
2. Tocca **Scarica** nella riga delle azioni del visualizzatore; per un file in sola visualizzazione il comando resta disattivato.
3. Segui l’anello durante la preparazione, il download e il salvataggio; tocca un anello attivo per riaprire l’avanzamento senza avviare un trasferimento duplicato.
4. Per immagini o video, consenti l’accesso alla libreria foto e cerca in Photos o Gallery.
5. Per gli altri file, scegli la cartella Android quando viene proposta, oppure **Save to Files** o un’altra destinazione nel pannello di iOS o del sistema.
6. Verifica i salvataggi completati fuori da dosya. Se appare **Scegli dove salvarlo**, completa il pannello di sistema prima di controllare la destinazione.

### Il percorso Android da 64 MiB

La scrittura tramite Storage Access Framework di Android richiede che dosya mantenga una rappresentazione base64 nella memoria JavaScript. Per evitare un arresto per memoria insufficiente, i file oltre 64 × 1024 × 1024 byte saltano la scrittura diretta nella cartella e aprono il pannello di condivisione del sistema in streaming con **File troppo grande da salvare direttamente. Scegli dove salvarlo.**

Su Android, se annulli il selettore di cartelle viene mostrato **Nessuna cartella selezionata.** e la riga del trasferimento viene cancellata. Per i contenuti multimediali, se neghi il permesso viene mostrato **dosya deve avere il permesso di aggiungere foto alla galleria.**

### Controlli del trasferimento

Se annulli mentre i byte vengono scaricati, interrompi l’attività registrata. Tocca uno stato di errore per riavviare il trasferimento. Lo stato completato resta visibile brevemente, poi torna la normale azione **Scarica**. Se un file senza restrizioni è già nella cache, può non essere necessario scaricarlo di nuovo dalla rete.

La copia esportata è indipendente dall’elemento nello spazio di lavoro. Se la rinomini, la modifichi o la elimini sul dispositivo, dosya non viene aggiornato; se sposti il file nel cloud nel cestino, la copia esportata resta sul dispositivo.

## Risultato previsto

Il contenuto multimediale selezionato raggiunge la galleria, oppure un file Android fino a 64 MiB raggiunge la cartella scelta. Per i file non multimediali su iOS e i file Android oltre 64 MiB, dosya conferma solo il passaggio al pannello di sistema; verifica il completamento nella destinazione esterna. L’originale nel cloud resta invariato e disponibile secondo i permessi dello spazio di lavoro.

## Guide correlate

- [Sfogliare i file su mobile](/files/mobile-browse-files)
- [Scaricare un file su mobile](/files/mobile-download-file)
