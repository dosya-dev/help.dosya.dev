---
{
  "articleId": "hc-preview-unsupported-download",
  "locale": "it",
  "revision": 2,
  "title": "Gestire un tipo di file che dosya non può mostrare",
  "summary": "Se l'anteprima non è disponibile, usa Apri come testo e Scarica, tieni conto che i dati binari possono essere illeggibili e lascia intatto l'originale nel cloud.",
  "category": "files",
  "articleSlug": "preview-unsupported-download",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Codice sorgente esaminato localmente il 2026-10-14 rispetto a apps/web/src/components/file-viewer.tsx, apps/web/src/lib/helpers.ts, apps/web/src/lib/file-url.ts, apps/api/src/pages/api/files/[id]/download.ts. Il comportamento in produzione non è stato provato; questa revisione è in attesa di pubblicazione.",
  "related": [
    "hc-preview-files",
    "hc-archive-preview"
  ],
  "keywords": [
    "anteprima non supportata download",
    "anteprime documenti e dati",
    "assistenza dosya",
    "archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "9951ffc6d16988d48aa3d9a9e0316ab5235ce216be1b92ae552040fc85131c10"
}
---
Quando nessun visualizzatore specializzato gestisce un file, dosya ne mostra l'estensione e indica **L’anteprima non è disponibile per questo tipo di file. Puoi aprirlo come testo non formattato, ma i dati binari appariranno illeggibili.**

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/preview-unsupported-download-help-workflow-2026-10-14.webp" data-light-href="/screenshots/preview-unsupported-download-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/preview-unsupported-download-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/preview-unsupported-download-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/preview-unsupported-download-help-workflow-2026-10-14.webp" alt="Procedura per un file non supportato: controlla i dettagli del file, riconosci i dati binari illeggibili, verifica un file scaricato che non conosci e apri la copia invariata in un'app compatibile." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Per un file non supportato, controlla i dettagli del file, riconosci i dati binari illeggibili, verifica un file scaricato che non conosci e apri la copia invariata in un'app compatibile. <a class="workflow-map-full" href="/screenshots/preview-unsupported-download-help-workflow-2026-10-14.webp" data-light-href="/screenshots/preview-unsupported-download-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/preview-unsupported-download-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

**Apri come testo** è un'opzione diagnostica facoltativa e non converte il file. Il visualizzatore di testo rifiuta contenuti superiori a 2 MB e di solito avvisa se i byte sembrano binari; scegliendo questa opzione, accetti che i dati binari possano essere illeggibili. **Scarica** mantiene invariati i byte salvati, se le impostazioni di blocco e i permessi lo consentono.

## Passaggi

1. Controlla nome, estensione, tipo MIME e versione selezionata nei dettagli del visualizzatore.
2. Scegli **Apri come testo** solo se il formato può contenere testo leggibile o se vuoi esaminare i dati grezzi a scopo diagnostico.
3. Se nella vista testo compaiono caratteri binari illeggibili, non significa che l'originale sia danneggiato.
4. Scegli **Scarica** per ottenere l'originale intatto e aprirlo con l'applicazione prevista.
5. Prima di aprire un eseguibile o un archivio sconosciuto, esegui una scansione o verifica del file scaricato secondo le regole della tua organizzazione.
6. Apri la copia in un'app compatibile e verificane il contenuto; lascia invariato l'originale nel cloud finché non hai confermato il formato.

Per leggere i byte di un file con blocco completo, devi prima sbloccarlo. Un file in sola visualizzazione può essere mostrato solo con le funzioni integrate consentite e potrebbe non essere scaricabile come allegato. Se nessuna delle due azioni è disponibile, controlla lo stato del blocco e i tuoi permessi di accesso, senza rinominare l'estensione.

## Risultato previsto

Puoi esaminare il file non supportato come testo oppure scaricarlo senza modificarne i byte e aprirlo con un'applicazione compatibile. L'anteprima non modifica l'originale e non garantisce che i dati binari siano leggibili.

## Guide correlate

- [Anteprima dei file](/files/preview-files)
- [Ispezionare un archivio](/files/archive-preview)
