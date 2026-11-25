---
{
  "articleId": "hc-video-editor",
  "locale": "it",
  "revision": 1,
  "title": "Modificare e salvare un video nel browser",
  "summary": "Apri un video nell’editor web, taglialo, ritaglialo o annotalo, esporta il risultato come nuova versione e controllalo prima di condividerlo.",
  "category": "files",
  "articleSlug": "video-editor",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Codice verificato localmente il 2026-11-08 rispetto a apps/web/src/components/file-viewer.tsx, apps/web/src/lib/helpers.ts, apps/web/src/i18n/messages/en.json, apps/api/src/pages/api/upload/init.ts, apps/desktop/src/renderer/components/files/FileViewer.tsx, apps/web/node_modules/@pqina/pintura/locale/en_GB/core/en_GB.js, apps/web/node_modules/@pqina/pintura/locale/en_GB/trim/en_GB.js, apps/web/node_modules/@pqina/pintura/locale/en_GB/crop/en_GB.js, apps/web/node_modules/@pqina/pintura/locale/en_GB/annotate/en_GB.js e apps/web/node_modules/@pqina/pintura-video/pinturavideo.js. Non sono stati provati riproduzione nel browser, compatibilità dei codec, esportazione, caricamento o prestazioni con video grandi. L’editor inglese installato chiama Done il comando di esportazione; il formato risultante dipende dal supporto del browser.",
  "related": [
    "hc-media-preview",
    "hc-version-history",
    "hc-storage-usage"
  ],
  "keywords": [
    "editor video",
    "tagliare video",
    "disattivare audio video",
    "ritagliare video",
    "esportare video",
    "salvare versione video"
  ],
  "sourceRevision": 1,
  "sourceHash": "694aab65afb389d2cbd75ad5bfa66ea1d1f25141df98ae68a3f4a1f31ca37d2b"
}
---
L’editor video web può tagliare, disattivare l’audio, ritagliare e annotare un video salvato in dosya. Completare la modifica salva il risultato come nuova versione dello stesso file.

## Passaggi: aprire l’editor

1. Apri dosya nel browser e scegli lo spazio di lavoro del video.
2. Apri **File** e scegli il video per [aprirne l’anteprima](/files/media-preview-controls).
3. Verifica il nome del file, poi scegli **Modifica** nella barra superiore dell’anteprima.
4. Attendi che il video si carichi nell’editor.

Usa l’app web per questa procedura. Il visualizzatore desktop non include l’editor video. Un video può comparire in dosya anche se il browser non riesce a decodificarlo o esportarlo.

Il salvataggio richiede il permesso di caricare una nuova versione e sufficiente [spazio disponibile](/uploading/storage-usage). I blocchi di file e cartelle possono impedirlo.

## Apportare le modifiche

Scegli **Trim** e trascina le maniglie iniziale e finale per scegliere la parte da mantenere. Usa **Play** e **Pause** per controllare il risultato. Usa **Mute** per esportare la clip senza audio originale o **Unmute** per ripristinarlo prima dell’esportazione.

Usa **Crop** per cambiare l’inquadratura. Usa **Annotate** per aggiungere testo o segni al video. Controlla la clip dopo ogni modifica, soprattutto inizio e fine del taglio.

Comandi disponibili e formati riproducibili dipendono dal browser e dal video. Se l’editor non carica il file, prova un browser che supporti il formato o modifica una copia scaricata in un’altra app video.

## Esportare e salvare

1. Scegli **Done**, il comando di esportazione dell’editor.
2. Mantieni aperti l’editor e la scheda del browser durante l’elaborazione e il caricamento.
3. Attendi **Salvato** con **Video salvato come nuova versione.** L’editor si chiude.
4. Riproduci il video più recente e controlla taglio, immagine e audio.
5. Apri i dettagli dell’anteprima e scegli **Versioni** per verificare la presenza della nuova versione.

L’esportazione aggiorna il file esistente e non crea una copia separata con un altro nome. Nome e cartella restano invariati e il contenuto precedente rimane nella cronologia delle versioni finché le regole di conservazione lo consentono.

Usa **Scarica** nell’anteprima dopo il salvataggio se vuoi il video modificato anche sul computer. Per recuperare una modifica precedente, segui [cronologia delle versioni e ripristino](/files/version-history).

## Se esportazione o salvataggio non riescono

**Editor non disponibile** indica che l’editor non si è aperto. Torna all’anteprima e prova ad aprirlo di nuovo. Se il video continua a non caricarsi, verifica che il browser lo riproduca e che la connessione funzioni.

In caso di errore di elaborazione o di memoria del browser, il video potrebbe superare le capacità del dispositivo. Prova un video sorgente più breve o piccolo, oppure usa un’altra app video.

Per **Impossibile caricare** o **Impossibile salvare.**, controlla connessione, permessi dello spazio di lavoro e spazio disponibile. Se possibile, lascia aperto l’editor. Prima di riprovare, controlla **Versioni** per vedere se è già apparsa una nuova versione: ripetere un salvataggio completato può crearne un’altra.

Chiudere l’editor prima di un salvataggio riuscito non conferma che le modifiche siano state archiviate. Usa il messaggio **Salvato** e la nuova versione come verifica prima di condividere il file modificato.

## Risultato previsto

Salvato conferma che il video modificato è stato caricato come nuova versione. L’anteprima più recente mostra taglio, immagine e audio desiderati e Versioni elenca la modifica salvata.

## Guide correlate

- [Usare i controlli di anteprima di immagini, audio e video](/files/media-preview-controls)
- [Usare la cronologia delle versioni e ripristinare una versione precedente](/files/version-history)
- [Uso dello spazio e verifiche della quota](/uploading/storage-usage)
