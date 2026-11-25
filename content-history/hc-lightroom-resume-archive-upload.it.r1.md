---
{
  "articleId": "hc-lightroom-resume-archive-upload",
  "locale": "it",
  "revision": 1,
  "title": "Riprendere un caricamento di archivio Lightroom interrotto",
  "summary": "Riprendi l’archiviazione di originali Lightroom interrotta entro la finestra di 23 ore, salta le parti completate e verifica dimensione archiviata e conteggi.",
  "category": "integrations",
  "articleSlug": "lightroom-resume-archive-upload",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Verifica locale del codice il 2026-10-14 rispetto a apps/lightroom/dosya.lrdevplugin/DosyaArchive.lua, apps/lightroom/dosya.lrdevplugin/DosyaUploader.lua, apps/lightroom/tests/archive_test.lua e apps/lightroom/tests/upload_test.lua. Il comportamento in produzione di “Resume an interrupted Lightroom archive upload” non è stato provato; revisione in attesa di pubblicazione. Controllo mirato il 2026-10-23: apps/lightroom/dosya.lrdevplugin/Info.lua chiama il servizio dosya Archive (originals) e apps/lightroom/dosya.lrdevplugin/DosyaArchiveServiceProvider.lua chiama il campo radice Folder in dosya. Corretti solo questi comandi citati; comportamento della sessione invariato. Nessun caricamento in produzione.",
  "related": [
    "hc-lightroom-configure-publish-service",
    "hc-upload-states"
  ],
  "keywords": [
    "riprendere caricamento archivio Lightroom",
    "esportazione e archivio Lightroom",
    "guida di dosya",
    "integrazione spazio di archiviazione cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "fe86fac8e362a6705bcc11c6f2d4ec93dcc05ddbcca4ee1f4acf88ee4a696135"
}
---
L’esportazione **dosya Archive (originals)** legge direttamente i file originali senza elaborarli. Gli originali oltre il limite per richiesta singola usano una sessione multipart identificata da percorso sorgente, dimensione in byte e ora di modifica, così un’esportazione successiva identica può continuare con le parti mancanti.


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-resume-archive-upload-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-resume-archive-upload-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-resume-archive-upload-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-resume-archive-upload-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-resume-archive-upload-help-workflow-2026-10-14.webp" alt="Flusso in quattro passaggi: conserva la sorgente interrotta, riparti entro 23 ore, leggi il riepilogo e verifica nome e dimensione." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Flusso in quattro passaggi: conserva la sorgente interrotta, riparti entro 23 ore, leggi il riepilogo e verifica nome e dimensione. <a class="workflow-map-full" href="/screenshots/lightroom-resume-archive-upload-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-resume-archive-upload-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-resume-archive-upload-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Passaggi

1. Conserva l’originale interrotto nello stesso percorso con dimensione e ora di modifica identiche. Cambiare uno di questi valori avvia intenzionalmente un’identità di caricamento diversa.
2. Riapri **Export** in Lightroom Classic, scegli il servizio **dosya Archive (originals)** e mantieni gli stessi **Folder in dosya** e scelta dei file XMP associati.
3. Riavvia l’esportazione prima che la sessione salvata resti inattiva per 23 ore. Il plugin chiede a dosya lo stato e salta le parti già accettate.
4. Lascia Lightroom attivo finché ogni originale segnala successo o un errore specifico. Se mancano byte locali, appare **Could not read the local file (…)** invece di un caricamento vuoto.
5. Leggi il riepilogo **dosya archive**: **Archived _ files, skipped _ already in dosya, failed _.** Riporta separatamente copie virtuali e foto non tentate.
6. In dosya verifica nome esatto e dimensione in byte dell’originale archiviato. La conclusione rifiuta il risultato con **Size check failed** se le dimensioni sul server e in locale differiscono.

I file fino a 50 MiB inclusi usano normalmente una sola richiesta; una sessione Lightroom con buffer può ridurre quel limite a 8 MiB. I file più grandi usano multipart. Un originale già presente con stesso nome e dimensione viene saltato; un file XMP associato solo se coincide anche lo SHA-256 archiviato, perché le modifiche possono lasciarne invariata la dimensione.


<figure class="help-screenshot"><a href="/screenshots/lightroom-integration-overview-2026-10-13.webp"><img src="/screenshots/lightroom-integration-overview-2026-10-13.webp" alt="Riferimento per “Riprendere un caricamento Lightroom interrotto”: scheda dell’integrazione Lightroom Classic con illustrazione del diaframma." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Riferimento per “Riprendere un caricamento Lightroom interrotto”: scheda dell’integrazione Lightroom Classic con illustrazione del diaframma. <a href="/screenshots/lightroom-integration-overview-2026-10-13.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

Un caricamento multipart interrotto compatibile continua senza reinviare le parti accettate e cancella la sessione salvata al completamento. Gli originali completati invariati vengono saltati, i file sorgente locali restano intatti e il riepilogo rende conto di ogni foto selezionata.

Una sessione scaduta, non riuscita, mancante o non corrispondente avvia un nuovo caricamento. Ripetere non aggira errori di quota, autenticazione o arresto del gruppo; risolvi la causa indicata prima di esportare di nuovo.

## Guide correlate

- [Configurare la pubblicazione Lightroom](/integrations/lightroom-configure-publish-service)
- [Riprendere un caricamento interrotto](/uploading/progress-and-states)
