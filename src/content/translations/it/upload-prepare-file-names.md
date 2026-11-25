---
{
  "articleId": "hc-upload-prepare-file-names",
  "locale": "it",
  "revision": 1,
  "title": "Preparare i nomi dei file prima del caricamento",
  "summary": "Prepara i nomi tenendo conto della normalizzazione dosya, del limite di 255 caratteri, delle regole sulle estensioni e delle versioni omonime prima di un caricamento di molti file.",
  "category": "uploading",
  "articleSlug": "upload-prepare-file-names",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Codice sorgente verificato localmente il 2026-10-15; il comportamento in produzione non è stato provato per questa revisione. Verificato rispetto a: apps/web/src/lib/upload-limits.ts; apps/web/src/lib/validation-policy.generated.ts; apps/web/src/lib/dropped-entries.ts; apps/api/src/pages/api/upload/init.ts; apps/api/src/lib/workspace-do/durable-object.ts.",
  "related": [
    "hc-upload-files",
    "hc-upload-states"
  ],
  "keywords": [
    "caricamento preparare nomi file",
    "preparazione e controllo caricamento",
    "guida di dosya",
    "caricamento file"
  ],
  "sourceRevision": 5,
  "sourceHash": "4d4cdaab75b1c862bf45c7ed9e22c8636e4f0f6383d02b10fca6cbdabac42411"
}
---
Il sistema web normalizza i nomi in ingresso prima di verificarli. Elimina gli spazi iniziali e finali, converte `/` e `\\` in `_`, rimuove i caratteri di controllo ASCII e converte i nomi completi `.` o `..` in `_`. Il risultato può contenere al massimo 255 caratteri.

Le regole di caricamento dello spazio di lavoro possono consentire o bloccare estensioni. dosya ricava l'estensione dal suffisso finale in minuscolo. Un file con lo stesso nome nella stessa destinazione diventa normalmente una nuova versione del file esistente; rinomina prima una sorgente se entrambi devono restare elementi attivi separati.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/upload-prepare-file-names-help-workflow-2026-10-14.webp" data-light-href="/screenshots/upload-prepare-file-names-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/upload-prepare-file-names-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/upload-prepare-file-names-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/upload-prepare-file-names-help-workflow-2026-10-14.webp" alt="Controllo dei nomi dei file in quattro passaggi: conflitti, limite di 255 caratteri, regole sulle estensioni dello spazio di lavoro e verifica del nome salvato di un esempio." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Controlla conflitti, lunghezza ed estensioni prima del gruppo di caricamenti, poi carica un esempio e verifica il nome salvato tramite <strong>View file</strong>. <a class="workflow-map-full" href="/screenshots/upload-prepare-file-names-help-workflow-2026-10-14.webp" data-light-href="/screenshots/upload-prepare-file-names-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/upload-prepare-file-names-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Passaggi

1. Apri la cartella dosya di destinazione e confronta i nomi sorgente con i file attivi esistenti; scegli nuovi nomi se non vuoi creare una nuova versione.
2. Mantieni ogni nome a 255 caratteri o meno dopo la rimozione degli spazi, inclusa l'estensione; risultati più lunghi vengono rifiutati con **Name too long (max 255)**.
3. Sostituisci tu i separatori di percorso e i caratteri di controllo ASCII quando la grafia esatta salvata è importante, perché il caricamento altrimenti li normalizza automaticamente.
4. Lascia intatti virgolette ordinarie, apostrofi, `<` e `>` quando la piattaforma locale lo consente; l'attuale regola dosya per un singolo segmento non rifiuta questi caratteri.
5. Verifica che ogni suffisso finale rispetti l'elenco di estensioni consentite o bloccate dello spazio di lavoro; i file senza estensione sono segnalati come **(no extension)** quando l'elenco delle estensioni consentite ne richiede una.
6. Carica un esempio, attendi **Fatto** e scegli **Apri file** per esaminare il nome salvato; rinomina il file sorgente locale prima del gruppo più grande se la normalizzazione ha cambiato il nome desiderato.

<figure class="help-screenshot"><a href="/screenshots/files-upload-2026-10-10.webp"><img src="/screenshots/files-upload-2026-10-10.webp" alt="Vista Files di dosya con nomi esistenti e pulsante Upload evidenziato, da usare dopo il controllo dei conflitti." width="1440" height="520" loading="lazy" decoding="async" /></a><figcaption>Controlla i nomi esistenti nella destinazione prima di usare <strong>Upload</strong>, perché una corrispondenza esatta crea una versione. <a href="/screenshots/files-upload-2026-10-10.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

Ogni riga accettata nella coda ha un nome valido e riconoscibile e un'estensione consentita. Nomi sorgente distinti creano elementi attivi distinti; una corrispondenza esatta intenzionale aggiorna la cronologia delle versioni dell'elemento esistente.

I caricamenti di cartelle saltano automaticamente `.DS_Store`, `Thumbs.db`, `desktop.ini` e i nomi AppleDouble che iniziano con `._`. Un suffisso bloccato resta come riga di errore con **File type .ext is not allowed in this workspace**; per un'estensione non inclusa nell'elenco consentito appare **is not in the allowed list**. Correggi il nome locale, rimuovi la riga rifiutata e aggiungi il file rinominato come nuovo caricamento invece di premere Retry sull'input invariato.

## Guide correlate

- [Caricare file e cartelle su dosya](/uploading/files-and-folders)
- [Leggere gli stati di rifiuto e completamento dei file rinominati](/uploading/progress-and-states)
