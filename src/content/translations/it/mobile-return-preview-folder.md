---
{
  "articleId": "hc-mobile-return-preview-folder",
  "locale": "it",
  "revision": 1,
  "title": "Tornare dall’anteprima alla cartella su mobile",
  "summary": "Torna dall’anteprima mobile con Indietro nativo, verifica il titolo della cartella o la schermata Cerca e riprendi in sicurezza se la cronologia non contiene un percorso di cartella.",
  "category": "files",
  "articleSlug": "mobile-return-preview-folder",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Codice sorgente verificato localmente il 2026-10-14 con apps/mobile/src/viewer/ViewerChrome.tsx, apps/mobile/app/(tabs)/(files)/file/[id].tsx, apps/mobile/src/files/FileBrowser.tsx, apps/mobile/app/search.tsx. Il comportamento in produzione non è stato verificato; questa revisione è in attesa di pubblicazione.",
  "related": [
    "hc-mobile-browse",
    "hc-mobile-switch-account"
  ],
  "keywords": [
    "tornare alla cartella da anteprima mobile",
    "navigazione e ricerca su mobile",
    "assistenza dosya",
    "spazio di archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "3a16da1c53949830eb75299cf5657db5f439709e727254076aebb292981c0c8b"
}
---
Il comando **Indietro** in alto a sinistra nel visualizzatore mobile usa la cronologia di navigazione. Torna alla cartella solo se hai aperto il file da quella cartella; se lo hai aperto da **Cerca**, torna invece a **Cerca**.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-return-preview-folder-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-return-preview-folder-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-return-preview-folder-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-return-preview-folder-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-return-preview-folder-help-workflow-2026-10-14.webp" alt="Procedura su mobile per tornare dall’anteprima: annota il titolo della cartella o la schermata di ricerca, apri un file, usa Indietro sul dispositivo e controlla il percorso e lo spazio di lavoro." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>La procedura usa il titolo della cartella corrente e la cronologia del comando Indietro nativo perché l’elenco File su mobile non mostra un percorso di navigazione. <a class="workflow-map-full" href="/screenshots/mobile-return-preview-folder-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-return-preview-folder-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-return-preview-folder-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

Quando visualizzi contenuti multimediali a schermo intero, i comandi del visualizzatore possono scomparire. Tocca una volta l’anteprima per mostrarli, poi usa la freccia **Indietro**. Scorrere tra i file cambia l’anteprima attiva, ma non crea una nuova voce nella cronologia per ogni file.

## Passaggi

1. Prima di aprire il file, annota il nome dello spazio di lavoro attivo e il titolo della cartella corrente, oppure verifica che la schermata visibile sia **Cerca**.
2. Apri il file dall’elenco e, se necessario, scorri fino al file vicino che vuoi esaminare.
3. Se i comandi in alto sono nascosti, tocca una volta l’anteprima, poi premi la freccia **Indietro** in alto a sinistra.
4. Verifica che, se hai aperto l’anteprima da una cartella, torni a quella cartella e che, se l’hai aperta dalla ricerca, torni ai risultati.
5. Dopo essere tornato dall’anteprima, controlla il nome dello spazio di lavoro prima di modificare un file; Indietro non cambia intenzionalmente lo spazio di lavoro.
6. Se la destinazione è sbagliata, riapri **File**, seleziona lo spazio di lavoro desiderato e raggiungi di nuovo la cartella partendo dalla radice corrente di File.

Il comando Indietro di Android segue la stessa cronologia di navigazione. Il visualizzatore non garantisce una posizione di scorrimento precisa dopo il ricaricamento dell’elenco sottostante e un deep link potrebbe non avere una pagina della cartella nella cronologia precedente. FileBrowser mobile riceve internamente dati sul percorso di navigazione per altre funzioni, ma non lo mostra: orientati con il titolo visibile della cartella e la cronologia del comando Indietro nativo.

## Risultato previsto

Indietro chiude il visualizzatore e mostra la schermata da cui lo hai aperto. Il titolo visibile della cartella o l’intestazione **Cerca** conferma la destinazione; un deep link segue la cronologia effettiva del dispositivo, senza creare un percorso di cartella.

## Guide correlate

- [Sfogliare i file da dispositivo mobile](/files/mobile-browse-files)
- [Cambiare account su mobile](/account/mobile-switch-account)
