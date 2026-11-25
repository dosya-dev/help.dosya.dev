---
{
  "articleId": "hc-upload-estimate-storage",
  "locale": "it",
  "revision": 1,
  "title": "Stimare lo spazio prima di un grande caricamento",
  "summary": "Somma i byte dei file sorgente, confrontali con lo spazio libero dello spazio di lavoro e considera versioni, cestino, caricamenti contemporanei e limiti di spazio.",
  "category": "uploading",
  "articleSlug": "upload-estimate-storage",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Codice sorgente verificato localmente il 2026-10-15; il comportamento in produzione non è stato provato per questa revisione. Verificato rispetto a: apps/web/src/components/layout/dashboard-sidebar.tsx; apps/web/src/lib/upload-limits.ts; apps/api/src/pages/api/workspaces/[id]/upload-limits.ts; apps/api/src/lib/quota.ts; apps/api/src/lib/upload/measured-quota.ts.",
  "related": [
    "hc-upload-files",
    "hc-upload-states"
  ],
  "keywords": [
    "caricamento stimare spazio di archiviazione",
    "preparazione e controllo caricamento",
    "guida di dosya",
    "caricamento file"
  ],
  "sourceRevision": 5,
  "sourceHash": "2f70b8a3502aed4652dc16cc742c8cc497f5a1af08eee15f77ad93c82705986b"
}
---
Il selettore degli spazi di lavoro mostra **free of** rispetto allo spazio totale, mentre la barra laterale mostra **Archiviazione** usato e totale. Il controllo preliminare legge anche un'indicazione `storage_remaining_bytes`, basata su una quota nella cache per 60 secondi: avverte, ma non garantisce che caricamenti contemporanei ci stiano.

Il controllo vincolante del server usa sia la quota totale del proprietario dell'account tra gli spazi di lavoro sia un eventuale limite inferiore dello spazio. I file nel cestino occupano spazio fino all'eliminazione definitiva e un caricamento omonimo può aggiungere una versione conservata invece di sostituire byte per byte lo spazio usato.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/upload-estimate-storage-help-workflow-2026-10-14.webp" data-light-href="/screenshots/upload-estimate-storage-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/upload-estimate-storage-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/upload-estimate-storage-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/upload-estimate-storage-help-workflow-2026-10-14.webp" alt="Schema in quattro passaggi: totale dei byte sorgente, spazio libero dello spazio di lavoro, margine per dati attivi e regola Storage per member valida per tutto lo spazio." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Somma le sorgenti, verifica lo spazio di lavoro di destinazione, riserva un margine e interpreta un rifiuto per membro come un'impostazione valida per tutti i membri dello spazio. <a class="workflow-map-full" href="/screenshots/upload-estimate-storage-help-workflow-2026-10-14.webp" data-light-href="/screenshots/upload-estimate-storage-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/upload-estimate-storage-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Passaggi

1. Nel sistema operativo, scegli i file sorgente e annota la dimensione totale in byte; conta ogni file nelle cartelle, non solo la voce della cartella.
2. Apri il selettore degli spazi di lavoro dosya e leggi il valore **free of** per quello di destinazione; verifica il nome prima di fare sottrazioni.
3. Controlla la visualizzazione usato/totale **Archiviazione** nella barra laterale e indaga eventuali differenze dovute ad altri trasferimenti attivi, a un altro spazio che usa la quota del proprietario o a un limite dello spazio.
4. Aggiungi un margine per caricamenti in altre schede o dispositivi e per elementi omonimi che diventeranno nuove versioni; il cestino resta conteggiato fino all'eliminazione definitiva.
5. Apri **Caricamenti**, imposta **Cartella** finale e aggiungi un piccolo elemento rappresentativo. Se un gruppo successivo supera l'indicazione attuale, dosya mostra **Potrebbe non esserci spazio per tutto.** e indica approssimativamente di quanto la supera.
6. Attendi che l'esempio raggiunga **Fatto**, aggiorna la vista dello spazio di archiviazione, poi aggiungi le sorgenti restanti e osserva ogni riga mentre il server riverifica i byte misurati.

<figure class="help-screenshot"><a href="/screenshots/files-upload-2026-10-10.webp"><img src="/screenshots/files-upload-2026-10-10.webp" alt="Vista Files di dosya con indicatore Storage usato/totale nella barra laterale e pulsante Upload evidenziato." width="1440" height="520" loading="lazy" decoding="async" /></a><figcaption>La barra laterale di File mostra l'utilizzo dello spazio di lavoro prima che l'azione evidenziata <strong>Upload</strong> avvii un trasferimento. <a href="/screenshots/files-upload-2026-10-10.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

Il totale sorgente previsto è inferiore allo spazio libero attuale indicato per lo spazio di lavoro, con margine sufficiente per modifiche contemporanee; l'elemento di prova viene completato nella cartella desiderata prima del gruppo principale.

Un rifiuto del server che inizia con **You've used ... across all your workspaces** indica che è stata raggiunta la quota dell'account del proprietario; svuota il cestino o passa a un piano superiore. **This workspace has a N GB storage limit and this doesn't fit** indica un limite inferiore dello spazio di lavoro; svuota lì il cestino o chiedi al proprietario o amministratore di aumentare il limite. Un rifiuto per membro dice **You've reached your N GB per-member storage limit**. È un'unica impostazione **Spazio per membro** dello spazio di lavoro applicata uniformemente ai membri; chiedi al proprietario o amministratore di aumentarla.

## Guide correlate

- [Caricare file e cartelle su dosya](/uploading/files-and-folders)
- [Seguire gli stati dei trasferimenti sensibili allo spazio](/uploading/progress-and-states)
