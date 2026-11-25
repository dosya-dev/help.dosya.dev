---
{
  "articleId": "hc-preview-office-processing",
  "locale": "it",
  "revision": 1,
  "title": "Attendere l’elaborazione dell’anteprima Office",
  "summary": "Interpreta l’elaborazione dell’anteprima Office, attendi due nuovi tentativi sul web o venti verifiche su mobile e scegli Scarica se la conversione non può terminare.",
  "category": "files",
  "articleSlug": "preview-office-processing",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Codice esaminato localmente il 2026-10-14 rispetto a apps/web/src/components/office-preview.tsx, apps/mobile/src/viewer/officePreview.ts, apps/api/src/pages/api/files/[id]/preview-pdf.ts, apps/api/src/lib/onlyoffice/convert.ts. Il comportamento in produzione non è stato verificato; questa revisione è in attesa di pubblicazione.",
  "related": [
    "hc-preview-files",
    "hc-preview-unsupported-download"
  ],
  "keywords": [
    "elaborazione anteprima Office",
    "dettagli problemi anteprima file",
    "assistenza dosya",
    "spazio di archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "cb99cf9863553b3f2d8c9bbbbb4749a161c2165e47069041fffe31044bf7b177"
}
---
**Preparing preview...** indica che un’altra conversione detiene il blocco della versione del file. Finché il blocco è presente, il server restituisce 503 con **Retry-After: 3**; è uno stato temporaneo, non una richiesta di caricare di nuovo il documento.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/preview-office-processing-help-workflow-2026-10-14.webp" data-light-href="/screenshots/preview-office-processing-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/preview-office-processing-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/preview-office-processing-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/preview-office-processing-help-workflow-2026-10-14.webp" alt="Procedura di elaborazione Office: lascia aperta la versione scelta durante i tentativi limitati, riapri dopo la scadenza del blocco di conversione, poi scarica e segnala il ripiego esatto se si ripete." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Lascia aperta la versione scelta durante i tentativi limitati, riaprila dopo la scadenza del blocco di conversione, poi scarica e segnala il ripiego esatto se si ripete. <a class="workflow-map-full" href="/screenshots/preview-office-processing-help-workflow-2026-10-14.webp" data-light-href="/screenshots/preview-office-processing-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/preview-office-processing-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a grandezza naturale</a>.</figcaption></figure>

Il visualizzatore web effettua la prima richiesta e due tentativi successivi. Su mobile viene effettuata una verifica ogni 3 secondi per un massimo di 20 tentativi, pari alla durata di 60 secondi del blocco di conversione sul server. Sostituire ripetutamente il file in questo intervallo crea una nuova versione e una diversa chiave di conversione.

## Passaggi

1. Lascia aperto il visualizzatore sulla versione desiderata mentre è visibile **Preparing preview...**.
2. Non caricare un altro file con lo stesso nome solo per riavviare l’elaborazione: creeresti un’altra versione.
3. Sul web attendi la richiesta iniziale e i due tentativi a intervalli; su mobile lascia terminare il ciclo di verifica ogni 3 secondi.
4. Quando appare l’anteprima PDF di Office, verifica la versione e un contenuto noto del documento.
5. Se sul web riappare la scheda del file o su mobile viene indicato che l’anteprima richiede troppo tempo, chiudi e riapri una volta dopo la scadenza del blocco di conversione.
6. Usa **Scarica** se un altro tentativo porta allo stesso ripiego, poi segnala versione, dimensione e formato del file e il messaggio esatto visualizzato.

Un originale oltre 50 MB restituisce `too_large` senza conversione. Un input non supportato restituisce 415. Gli errori del servizio di conversione restituiscono 502 e l’interfaccia usa un ripiego invece di verificare senza fine. Il PDF della versione attuale viene salvato nella cache solo dopo una conversione riuscita, quindi un tentativo non riuscito non sostituisce l’originale Office.

## Risultato previsto

L’elaborazione produce un PDF della versione invariata del file oppure si ferma a un ripiego dopo tentativi limitati, con l’originale ancora scaricabile. La procedura non crea una versione sostitutiva solo per eliminare un blocco di conversione temporaneo.

## Guide correlate

- [Visualizzare l’anteprima dei file](/files/preview-files)
- [Gestire le anteprime non supportate](/files/preview-unsupported-download)
