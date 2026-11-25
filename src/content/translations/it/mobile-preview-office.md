---
{
  "articleId": "hc-mobile-preview-office",
  "locale": "it",
  "revision": 1,
  "title": "Visualizzare un documento Office su mobile",
  "summary": "Visualizza file Office su mobile tramite la conversione PDF sul server, scopri il limite di 50 MiB per il file sorgente e risolvi errori di preparazione o accesso.",
  "category": "files",
  "articleSlug": "mobile-preview-office",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Sorgente verificata localmente il 2026-10-14 rispetto a apps/mobile/src/viewer/stages/OfficeStage.tsx, apps/mobile/src/viewer/officePreview.ts, apps/mobile/src/viewer/useFilePreview.ts, apps/api/src/pages/api/files/[id]/preview-pdf.ts. Il comportamento in produzione non è stato testato; questa revisione è in attesa di pubblicazione. Controllo mirato del codice il 2026-10-23: verificato che apps/mobile/src/files/fileUrl.ts e apps/mobile/src/viewer/useFilePreview.ts richiedono preview-pdf senza un parametro di versione storica; la schermata mobile delle versioni offre il ripristino, non la selezione per l’anteprima. Confermati i limiti di 50 * 1024 * 1024 byte per sorgente e PDF in apps/api/src/pages/api/files/[id]/preview-pdf.ts e apps/api/src/lib/onlyoffice/convert.ts. Rimossa l’illustrazione generica del flusso esaminata che ripeteva l’unità obsoleta di 50 MB; passaggi conservati. Mantenuta la data originale di revisione dell’intero articolo; nessuna conversione in produzione.",
  "related": [
    "hc-mobile-browse",
    "hc-mobile-download-file"
  ],
  "keywords": [
    "anteprima Office mobile",
    "anteprime documenti su mobile",
    "assistenza dosya",
    "archiviazione cloud"
  ],
  "sourceRevision": 7,
  "sourceHash": "c4433b46cb759bd6e9a96b6c617534e33f7bbe2246273024a8ec649a2f6c5994"
}
---
dosya mobile mostra l’anteprima dei file Office supportati facendo convertire al server la versione corrente in PDF. Il visualizzatore è in sola lettura: le modifiche restano nell’editor web e i file completamente bloccati, in sola visualizzazione, nascosti o comunque inaccessibili non vengono convertiti.

I formati Office supportati includono DOCX, XLSX, PPTX e le famiglie precedenti DOC, XLS e PPT accettate dal servizio di conversione. Il file sorgente deve essere al massimo di 50 MiB (52.428.800 byte) e il PDF convertito ha lo stesso limite di 50 MiB. La conversione della versione corrente può essere conservata nella cache. L’anteprima Office su mobile richiede la versione corrente; dalla cronologia delle versioni su mobile non è possibile selezionare una versione precedente per l’anteprima.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-preview-office-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-preview-office-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-preview-office-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-preview-office-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-preview-office-help-workflow-2026-10-14.webp" alt="Quattro passaggi per aprire un documento Office, attendere la conversione e risolvere errori di dimensione o preparazione." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Apri il file Office corrente, attendi la conversione in PDF e, se la preparazione si interrompe, segui le indicazioni specifiche per scaricare o riprovare. <a class="workflow-map-full" href="/screenshots/mobile-preview-office-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-preview-office-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-preview-office-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Passaggi

1. Apri **File** nello spazio di lavoro desiderato e scegli il documento Office dal nome completo.
2. Se dosya mostra un indicatore di blocco, usa un metodo di download consentito; la conversione in PDF non accetta il contenuto dei file completamente bloccati o in sola visualizzazione, neppure dopo aver superato la richiesta di password su mobile.
3. Attendi mentre compare **Preparazione anteprima…**; l’app mobile controlla ogni 3 secondi e consente 20 tentativi di preparazione.
4. Quando appare il PDF, scorri le pagine e verifica un titolo o un valore del documento sorgente.
5. Se compare **Questo file è troppo grande per l’anteprima. Scaricalo.**, usa l’azione di download; il file sorgente o il PDF convertito ha superato 50 MiB.
6. Per **This file type cannot be previewed** o **Impossibile preparare l’anteprima di questo file.**, verifica accesso e formato, poi scarica l’originale o riprova quando il servizio torna disponibile.

Una risposta 503 indica che la conversione è ancora in corso, non che il documento è danneggiato. Dopo 20 controlli, circa un minuto più il tempo delle richieste, il client mobile smette di controllare e segnala che l’anteprima richiede troppo tempo. I formati non supportati mostrano indicazioni proprie per il download; file mancanti, nascosti, bloccati e altri errori usano il messaggio generico di preparazione.

## Risultato previsto

Il documento supportato si apre come PDF leggibile della versione corrente. Se la conversione non riesce a produrlo, il visualizzatore mostra uno stato specifico per dimensione, tipo, tempo di attesa scaduto o preparazione e lascia l’originale disponibile per il download.

## Guide correlate

- [Sfogliare i file su mobile](/files/mobile-browse-files)
- [Scaricare su mobile](/files/mobile-download-file)
