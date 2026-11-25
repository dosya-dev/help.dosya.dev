---
{
  "articleId": "hc-desktop-office-preview",
  "locale": "it",
  "revision": 1,
  "title": "Visualizzare un documento Office nell’app desktop",
  "summary": "Visualizza i file Office come PDF convertiti dal server nell’app desktop, scopri il limite di 50 MiB del file di origine e risolvi errori di conversione o rete.",
  "category": "desktop",
  "articleSlug": "desktop-office-preview",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Fonti verificate localmente il 2026-10-14 rispetto a apps/desktop/src/renderer/components/files/OfficePreview.tsx, apps/desktop/src/renderer/lib/file-type.ts, apps/api/src/pages/api/files/[id]/preview-pdf.ts, apps/api/src/lib/onlyoffice/convert.ts e apps/desktop/tests/e2e/office-preview.spec.ts. Verificati formati, limiti di 50 MiB, intervallo di ripetizione di 3 secondi, timeout dopo 20 tentativi, gestione delle versioni e messaggi di errore esatti. Il comportamento in produzione non è stato riprovato.",
  "related": [
    "hc-desktop-install",
    "hc-preview-files"
  ],
  "keywords": [
    "anteprima Office desktop",
    "visualizzatore file desktop",
    "assistenza dosya",
    "spazio di archiviazione cloud desktop"
  ],
  "sourceRevision": 5,
  "sourceHash": "7fdcd5371b128691fc7b5cc81f968b257ba8c24d4bcf615a9bbc45161ec08a58"
}
---
L’app desktop richiede una conversione PDF sul server e mostra il PDF restituito in un visualizzatore incorporato di sola lettura. Il documento non viene convertito solo sul dispositivo e l’anteprima non modifica l’originale.

<figure class="help-screenshot"><a href="/screenshots/desktop-office-preview-help-workflow-2026-10-14.webp"><img src="/screenshots/desktop-office-preview-help-workflow-2026-10-14.webp" alt="Flusso dell’anteprima Office dallo stato di conversione sul server a un PDF in sola lettura nella finestra desktop." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>dosya converte sul server un file Office idoneo e incorpora il PDF temporaneo per la lettura. <a href="/screenshots/desktop-office-preview-help-workflow-2026-10-14.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Prima di iniziare

Usa un file DOCX, XLSX, PPTX, DOC, XLS, PPT, ODT, ODS, ODP, RTF o CSV non superiore a **50 MiB**. Devi aver effettuato l’accesso ed essere autorizzato a visualizzare il file scelto; non esiste un controllo separato del ruolo per l’anteprima desktop.

## Procedura

1. Apri il file Office da **File**.
2. Mentre il server lo converte, lascia aperto il visualizzatore su **Preparazione anteprima…**. Se la conversione è ancora in corso, il tentativo si ripete ogni **3 secondi**, fino a **20 tentativi**.
3. Leggi il PDF con i comandi incorporati. Questa vista serve alla lettura; usa la procedura separata dell’editor se devi modificare il contenuto.
4. Se hai scelto una versione precedente prima di aprire il visualizzatore, verifica le pagine di quella versione; la versione corrente è memorizzata nella cache separatamente dalle richieste per versioni specifiche.

<figure class="help-screenshot"><a href="/screenshots/desktop-app-overview-2026-10-13.webp"><img src="/screenshots/desktop-app-overview-2026-10-13.webp" alt="Area Files desktop dosya con il file Office di origine prima della conversione PDF sul server." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Il PDF è una rappresentazione per la lettura; il file Office originale rimane l’oggetto archiviato di riferimento. <a href="/screenshots/desktop-app-overview-2026-10-13.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

L’URL blob del PDF temporaneo viene revocato quando il componente si chiude. La pulizia riguarda solo la risorsa di anteprima locale, non il documento Office salvato.

## Risultato previsto

Le pagine convertite diventano leggibili nella finestra desktop mentre l’oggetto cloud originale e la cronologia delle versioni restano invariati.

## Risoluzione dei problemi

Dopo il periodo di tentativi, l’app mostra **“L’anteprima sta impiegando troppo tempo. Scarica il file.”** Un file oltre il limite mostra **“Questo file è troppo grande per l’anteprima. Scaricalo.”**

**“Impossibile visualizzare l’anteprima di questo tipo di file. Scaricalo.”** indica un tipo di conversione non supportato. **“Impossibile raggiungere il server.”** indica un problema di connessione, mentre **“Impossibile preparare l’anteprima di questo file.”** indica altri errori di conversione. Scarica l’originale se riprovare non produce un’anteprima.

## Guide correlate

- [Installare l’app desktop](/desktop/install-and-sign-in)
- [Visualizzare l’anteprima dei file](/files/preview-files)
