---
{
  "articleId": "hc-preview-pdf-load-failure",
  "locale": "it",
  "revision": 1,
  "title": "Risolvere i problemi di anteprima di un PDF",
  "summary": "Diagnostica un problema di anteprima PDF usando il messaggio esatto del visualizzatore e Scarica, distinguendo problemi di accesso o rete da una struttura PDF danneggiata.",
  "category": "files",
  "articleSlug": "preview-pdf-load-failure",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Codice esaminato localmente il 2026-10-14 rispetto a apps/web/src/components/pdf-viewer/pdf-viewer.tsx, apps/web/src/components/file-viewer.tsx, apps/web/src/lib/file-url.ts, apps/api/src/pages/api/files/[id]/raw.ts. Il comportamento in produzione non è stato verificato; questa revisione è in attesa di pubblicazione.",
  "related": [
    "hc-preview-files",
    "hc-preview-unsupported-download"
  ],
  "keywords": [
    "errore caricamento anteprima PDF",
    "dettagli problemi anteprima file",
    "assistenza dosya",
    "spazio di archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "b86367bbc7ca3ef505247aebd3b4db866e7d63fd90579dec0b3bfbaedf870ceb"
}
---
Il visualizzatore PDF sul web legge il file richiedendo intervalli di byte da 1 MiB e visualizza solo le pagine vicine a quella corrente. Anche i PDF grandi si aprono così senza scaricare l’intero documento prima di mostrare la prima pagina.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/preview-pdf-load-failure-help-workflow-2026-10-14.webp" data-light-href="/screenshots/preview-pdf-load-failure-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/preview-pdf-load-failure-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/preview-pdf-load-failure-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/preview-pdf-load-failure-help-workflow-2026-10-14.webp" alt="Procedura per recuperare l’anteprima PDF: verifica la versione, riprova con una sessione stabile, usa Download dalla scheda di errore e prova gli stessi byte in un lettore PDF affidabile." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Per recuperare l’anteprima PDF, verifica la versione selezionata, riprova con una sessione stabile, usa <strong>Scarica</strong> dalla scheda di errore e prova gli stessi byte in un lettore PDF affidabile. <a class="workflow-map-full" href="/screenshots/preview-pdf-load-failure-help-workflow-2026-10-14.webp" data-light-href="/screenshots/preview-pdf-load-failure-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/preview-pdf-load-failure-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a grandezza naturale</a>.</figcaption></figure>

Quando pdf.js non riesce a caricare il documento, il visualizzatore mostra **Impossibile visualizzare questo PDF.** e **Il file potrebbe essere danneggiato o usare funzioni non supportate.** La stessa scheda offre **Scarica**. Il messaggio da solo non indica se la causa siano i byte, la rete, l’accesso o la struttura del PDF.

## Passaggi

1. Controlla il nome del file e la versione attiva prima di cercare la causa, per non confondere una revisione precedente con il PDF più recente.
2. Dopo un errore di caricamento del PDF, ricarica una volta il visualizzatore con una sessione attiva e una connessione stabile.
3. Se l’anteprima PDF mostra la prima pagina, vai alla pagina segnalata e attendi che venga visualizzata nella finestra di rendering delle pagine vicine.
4. Quando appare **Impossibile visualizzare questo PDF.**, scegli l’azione **Scarica**.
5. Usa **Scarica**, apri i byte del PDF in un lettore desktop affidabile e prova la stessa pagina.
6. Segnala ID o nome del file, versione, dimensione, pagina che presenta il problema e se il file scaricato si apre; lascia invariato l’originale.

Se il file scaricato si apre normalmente, il problema riguarda il rendering nel browser, la consegna per intervalli o una funzionalità PDF non supportata da pdf.js. Se anche un altro lettore rifiuta lo stesso file scaricato, procurati una nuova copia dell’originale o riparala fuori da dosya, poi caricala come nuova versione solo dopo aver conservato l’originale.

## Risultato previsto

Il PDF viene visualizzato e raggiunge la pagina provata, oppure la scheda di errore offre un download integro per il confronto. La diagnosi distingue il comportamento dell’anteprima dai danni all’originale archiviato.

## Guide correlate

- [Visualizzare l’anteprima dei file](/files/preview-files)
- [Gestire le anteprime non supportate](/files/preview-unsupported-download)
