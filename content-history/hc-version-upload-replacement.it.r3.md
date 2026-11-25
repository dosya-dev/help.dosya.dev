---
{
  "articleId": "hc-version-upload-replacement",
  "locale": "it",
  "revision": 3,
  "title": "Caricare un file sostitutivo come nuova versione",
  "summary": "Carica un file sostitutivo con Carica nuova versione, controlla il pannello dei caricamenti, verifica l’ID e l’aumento del numero di versione e gestisci il rischio di conflitti tra versioni caricate contemporaneamente.",
  "category": "files",
  "articleSlug": "version-upload-replacement",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Verificato il 2026-10-14 rispetto a apps/web/src/pages/files.tsx, apps/web/src/lib/upload-runner.ts, apps/api/src/pages/api/upload/init.ts e apps/web/src/components/file-viewer.tsx. Il comportamento in produzione non è stato verificato; questa revisione è in attesa di pubblicazione.",
  "related": [
    "hc-version-history",
    "hc-file-details"
  ],
  "keywords": [
    "caricare file sostitutivo come versione",
    "cronologia delle versioni",
    "assistenza dosya",
    "archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "3181fad4f180153dc2db600034121cc973d0347c0e570af2b5da87da300c45ee"
}
---
Con **Carica nuova versione** puoi caricare un file locale come nuova versione di un file cloud esistente, usando lo stesso ID. Il nome del file locale non crea un secondo record cloud.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/version-upload-replacement-workflow-map-2026-10-14.webp" data-light-href="/screenshots/version-upload-replacement-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/version-upload-replacement-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/version-upload-replacement-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/version-upload-replacement-workflow-map-2026-10-14.webp" alt="Schema in quattro passaggi adattato al tema: scelta di Upload new version e di un file locale, controllo del pannello dei caricamenti e verifica della nuova riga Latest." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>La procedura di sostituzione conserva il record cloud aggiungendo i nuovi byte. <a class="workflow-map-full" href="/screenshots/version-upload-replacement-workflow-map-2026-10-14.webp" data-light-href="/screenshots/version-upload-replacement-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/version-upload-replacement-workflow-map-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Passaggi

1. In **File**, verifica che il file cloud sia quello giusto controllando nome, posizione, dettagli e versione attuale. Per visualizzare l'azione nel menu contestuale serve `upload_files`.
2. Apri il menu del file e scegli **Carica nuova versione**. Il selettore di file nascosto accetta un file locale per quella destinazione.
3. Scegli il file sostitutivo. dosya mostra subito **Caricamento della versione — Caricamento di [nome locale] in corso. Seguilo nel pannello dei caricamenti.**
4. Mantieni aperta l'app e usa il pannello dei caricamenti per controllare l'avanzamento, annullare o riprendere il caricamento. Il sistema condiviso usa il trasporto multipart sopra la soglia configurata e applica limiti relativi a piano, spazio, estensione, membro e concorrenza.
5. Al termine, riapri il file e scegli **Versioni**. La nuova riga con il numero più alto dovrebbe essere **Ultima**; il file cloud conserva l'ID e l'identità originali nell'elenco.
6. Apri l’anteprima della nuova versione e confronta la dimensione, il comportamento relativo al tipo MIME e il contenuto. Se il caricamento non va a buon fine, controlla il pannello prima di scegliere di nuovo il file locale, per evitare tentativi duplicati inutili.

<figure class="help-screenshot"><a href="/screenshots/file-versions-2026-10-10.webp"><img src="/screenshots/file-versions-2026-10-10.webp" alt="Dettagli delle versioni di un file cloud con v3 Latest e due versioni precedenti conservate." width="400" height="560" loading="lazy" decoding="async" /></a><figcaption>Una sostituzione riuscita aggiunge un'altra riga numerata alla cronologia dello stesso file. <a href="/screenshots/file-versions-2026-10-10.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

**Limite di concorrenza.** L'API di caricamento supporta `expected_version` e può rifiutare richieste da client che fanno riferimento a una versione non aggiornata, ma questa azione in File accoda solo l'ID dello spazio di lavoro, l'ID del file di destinazione e il file scelto. Non registra la versione visualizzata prima dell'apertura del selettore; se altri collaboratori potrebbero caricare contemporaneamente, controlla di nuovo la versione più recente al termine.

## Risultato previsto

Il file cloud esistente acquisisce una versione con un numero più alto, conserva quelle precedenti e resta accessibile tramite lo stesso ID. L'operazione non aggiunge una riga separata con lo stesso nome.

## Guide correlate

- [Esaminare tutte le versioni del file](/files/version-history)
- [Confermare l'identità nei dettagli del file](/files/file-details)
