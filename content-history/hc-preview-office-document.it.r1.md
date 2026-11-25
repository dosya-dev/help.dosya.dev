---
{
  "articleId": "hc-preview-office-document",
  "locale": "it",
  "revision": 1,
  "title": "Visualizzare l’anteprima di un documento Office in dosya",
  "summary": "Apri i documenti Office supportati come PDF convertiti nel visualizzatore web, usa l’editor quando consentito e scopri i limiti di dimensione dell’originale e del PDF.",
  "category": "files",
  "articleSlug": "preview-office-document",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Codice esaminato localmente il 2026-10-14 rispetto a apps/web/src/components/office-preview.tsx, apps/web/src/components/file-viewer.tsx, apps/api/src/pages/api/files/[id]/preview-pdf.ts, apps/api/src/lib/onlyoffice/formats.ts. Il comportamento in produzione non è stato verificato; questa revisione è in attesa di pubblicazione.",
  "related": [
    "hc-preview-files",
    "hc-archive-preview"
  ],
  "keywords": [
    "anteprima documento Office",
    "anteprime di documenti e dati",
    "assistenza dosya",
    "spazio di archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "4ac983cd0765d0bcd0c8604b813ab5dc0fc5471bfb144bb0c9d378b81e426c0e"
}
---
Il visualizzatore web di File converte su richiesta i documenti Office supportati in PDF. DOCX, XLSX e PPTX sono modificabili in ONLYOFFICE; anche DOC, XLS, PPT, ODT, ODS, ODP e RTF usano l’anteprima convertita in sola lettura. I file CSV si aprono prima nell’anteprima tabellare di dosya.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/preview-office-document-help-workflow-2026-10-14.webp" data-light-href="/screenshots/preview-office-document-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/preview-office-document-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/preview-office-document-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/preview-office-document-help-workflow-2026-10-14.webp" alt="Flusso dell’anteprima Office sul web: apri un file supportato, attendi Loading o Preparing preview, leggi il PDF convertito e scegli Open in editor o Download se opportuno." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Flusso dell’anteprima Office sul web: apri un file supportato, attendi <strong>Caricamento dell’anteprima…</strong> o <strong>Preparing preview...</strong>, leggi il PDF convertito e scegli <strong>Apri nell’editor</strong> o <strong>Scarica</strong> quando opportuno. <a class="workflow-map-full" href="/screenshots/preview-office-document-help-workflow-2026-10-14.webp" data-light-href="/screenshots/preview-office-document-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/preview-office-document-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a grandezza naturale</a>.</figcaption></figure>

Il limite dell’originale per la conversione è 50 MB e il componente web non incorpora un PDF convertito più grande di 20 MB. L’anteprima corrisponde alla versione selezionata. La conversione della versione corrente viene conservata nella cache; una versione precedente viene convertita temporaneamente.

## Passaggi

1. Apri il file Office da **File** e verifica nome e versione nel visualizzatore.
2. Attendi mentre appare **Caricamento dell’anteprima…** e, se la conversione è già in corso, **Preparing preview...**.
3. Nell’anteprima Office, leggi un’intestazione, un valore del foglio di calcolo o un titolo della diapositiva per confermare la versione desiderata.
4. Usa la barra degli strumenti PDF per spostarti tra le pagine; l’anteprima non modifica il documento originale.
5. Scegli **Apri nell’editor** quando il tipo di file e i tuoi permessi consentono la modifica, tenendo presente che il salvataggio crea una nuova versione.
6. Se il visualizzatore mostra invece la scheda del file, scegli **Scarica** e apri l’originale in un’applicazione Office compatibile.

L’anteprima web riprova due volte dopo una risposta 503, usando il valore **Retry-After** del server o, per impostazione predefinita, 3 secondi. Un errore di recupero, una risposta non riuscita, un originale oltre 50 MB o un PDF convertito oltre 20 MB fanno comparire la scheda del file. Un originale in sola visualizzazione o bloccato non viene convertito in un derivato conservato.

## Risultato previsto

Un documento supportato e accessibile appare come PDF leggibile per la versione scelta. La modifica è un’azione separata ed esplicita; problemi di dimensione, accesso o conversione lasciano disponibile il download dell’originale.

## Guide correlate

- [Visualizzare l’anteprima dei file](/files/preview-files)
- [Esaminare un archivio](/files/archive-preview)
