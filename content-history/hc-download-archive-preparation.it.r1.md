---
{
  "articleId": "hc-download-archive-preparation",
  "locale": "it",
  "revision": 1,
  "title": "Avvia un download ZIP in streaming",
  "summary": "Avvia il download di uno ZIP in streaming da File, attendi che il browser lo accetti e verifica che sia iniziato senza inviare richieste duplicate.",
  "category": "uploading",
  "articleSlug": "download-archive-preparation",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Codice sorgente esaminato localmente il 2026-10-15; il comportamento in produzione non è stato provato per questa revisione. Verificato rispetto a: apps/web/src/pages/files.tsx; apps/web/src/lib/archive-download.ts; apps/api/src/pages/api/files/download-archive.ts; apps/api/src/lib/archive-stream.ts. Controllo circoscritto del sorgente il 2026-10-23: verificati apps/api/src/pages/api/files/download-archive.ts, apps/api/src/lib/archive-entries.ts e apps/api/src/lib/workspace-do/repo/gates.ts: lo ZIP rispetta i permessi personali sulle cartelle superiori ma esclude sempre un file con modalità propria view_only/full_lock; lo sblocco dell'anteprima del file non modifica tale modalità salvata. Conservata la data originale della revisione completa; nessun download in produzione.",
  "related": [
    "hc-download-files",
    "hc-verify-downloaded-archive"
  ],
  "keywords": [
    "preparazione download archivio",
    "preparazione e verifica download",
    "assistenza dosya",
    "caricamento file"
  ],
  "sourceRevision": 6,
  "sourceHash": "ce43a3e599b5bf191776bd4e74bc34abf07bb6f70e6b9115def432f6eb1983de"
}
---
dosya non crea un'operazione di archivio con una schermata separata che ne indichi la disponibilità. **Scarica ZIP** indirizza il browser alla risposta in streaming dell'archivio e la pagina File mostra subito **Download avviato** con **Il browser sta preparando il tuo ZIP.** Mantieni aperta la nuova scheda dell'archivio o il download nel browser mentre inizia lo streaming.

Una singola richiesta può includere al massimo 10.000 file e 5 GiB di dati originali. L'archivio si chiama `dosya-download.zip`. Servono accesso a File e permesso `download_files`; un ruolo non autorizzato riceve **You don't have download permission**.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/download-archive-preparation-help-workflow-2026-10-14.webp" data-light-href="/screenshots/download-archive-preparation-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/download-archive-preparation-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/download-archive-preparation-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/download-archive-preparation-help-workflow-2026-10-14.webp" alt="Schema di avvio dell’archivio in quattro passaggi: disponibilità di Download ZIP, risposta diretta in streaming, dosya-download.zip nel browser e verifica finale dello ZIP." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Verifica <strong>Download ZIP</strong>, avvia un solo streaming diretto, controlla che <code>dosya-download.zip</code> sia nel browser ed esamina i nomi al livello principale. <a class="workflow-map-full" href="/screenshots/download-archive-preparation-help-workflow-2026-10-14.webp" data-light-href="/screenshots/download-archive-preparation-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/download-archive-preparation-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Passaggi

1. Apri **File** nello spazio di lavoro che contiene gli elementi originali e verifica che il tuo ruolo consenta il download.
2. Scegli i file o le cartelle necessari; la barra della selezione indica il numero di elementi selezionati e mostra **Scarica ZIP**.
3. Scegli **Scarica ZIP** una sola volta. dosya apre in una nuova scheda l'indirizzo del servizio per lo streaming dell'archivio e mostra **Download avviato**.
4. Lascia aperta la nuova scheda o il trasferimento nel browser mentre il server percorre le cartelle e avvia lo streaming dello ZIP; non esiste una scheda di avanzamento di dosya da attendere.
5. Apri l'elenco dei download del browser e cerca `dosya-download.zip`; se vedi una pagina di errore JSON, l'archivio è stato rifiutato prima del download.
6. Al termine del trasferimento, apri lo ZIP e confronta i nomi al livello principale con la selezione prima di eliminare o spostare gli originali.

<figure class="help-screenshot"><a href="/screenshots/download-multi-select-2026-10-12.webp"><img src="/screenshots/download-multi-select-2026-10-12.webp" alt="Elenco File di dosya con due righe selezionate e l’azione Download ZIP visibile nella barra della selezione." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>La barra della selezione in File mostra l'azione esatta <strong>Download ZIP</strong> usata per un archivio combinato. <a href="/screenshots/download-multi-select-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

Il browser avvia un download chiamato `dosya-download.zip`. dosya registra il trasferimento dell'archivio prima dello streaming, mentre file e cartelle originali restano invariati.

Se la nuova scheda indica **Too many files to archive at once (max 10000)** o **Archive too large (max 5 GiB)**, riduci la cartella o la selezione e avvia archivi separati. **This folder is empty - there's nothing to download** significa che la cartella scelta non contiene file scaricabili. Il messaggio neutro **No items found** può anche indicare che tutti gli elementi candidati sono nascosti o bloccati; torna in File e controlla la visibilità, i blocchi dei file e le cartelle superiori. Può essere utile sbloccare una cartella superiore idonea protetta da password; affinché un file sia incluso nello ZIP, un responsabile autorizzato deve rimuovere intenzionalmente la modalità **Password** o **Solo lettura** impostata sul file. Sbloccare solo l'anteprima del file non lo include nell'archivio.

## Guide correlate

- [Scegliere file e cartelle per scaricare un archivio](/uploading/download-files)
- [Verificare un archivio ZIP dosya scaricato](/uploading/verify-downloaded-archive)
