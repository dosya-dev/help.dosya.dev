---
{
  "articleId": "hc-duplicates-troubleshoot-scan",
  "locale": "it",
  "revision": 1,
  "title": "Risolvere problemi dei risultati della scansione duplicati",
  "summary": "Diagnostica risultati mancanti o bloccati tramite stato della scansione, regole di corrispondenza esatta, limiti di dimensione, tentativi e visibilità nello spazio di lavoro.",
  "category": "files",
  "articleSlug": "duplicates-troubleshoot-scan",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Esaminato rispetto a apps/api/src/pages/api/duplicates.ts, apps/api/src/pages/api/internal/duplicate-hash-scan.ts, apps/api/src/lib/duplicates/plan.ts, apps/web/src/pages/duplicates.tsx, apps/cron/src/index.ts e apps/cron/wrangler.jsonc il 2026-10-14. Le code di produzione non sono state esaminate.",
  "related": [
    "hc-review-duplicates",
    "hc-restore-deleted"
  ],
  "keywords": [
    "risoluzione problemi scansione duplicati",
    "pulizia file duplicati",
    "aiuto dosya",
    "spazio di archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "2c871c0a5dfeda73a717e19614bfc9fae9f513dc1480d4e752b07bed9cd9c911"
}
---
I risultati dei duplicati appaiono solo dopo che i file idonei ricevono gli hash del contenuto. La pagina può quindi essere vuota mentre la scansione è ancora in corso o restare vuota perché i file sospetti non sono identici byte per byte.

<figure class="help-screenshot"><a href="/screenshots/duplicates-troubleshoot-scan-help-workflow-2026-10-14.webp"><img src="/screenshots/duplicates-troubleshoot-scan-help-workflow-2026-10-14.webp" alt="Schema in quattro passaggi: aprire Duplicates, attendere la scansione, controllare l’identità esatta dei file sospetti e aggiornare i risultati." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Lo schema distingue il ritardo della scansione da un risultato valido in cui file apparentemente simili non sono duplicati esatti. <a href="/screenshots/duplicates-troubleshoot-scan-help-workflow-2026-10-14.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

**Riconosci lo stato della pagina.** Finché restano candidati, dosya mostra **Scansione dei file** e indica che i risultati appaiono durante la scansione. La pagina web richiede aggiornamenti ogni 15 secondi. Un errore di richiesta mostra **Impossibile caricare i duplicati** con **Riprova**. Non considerare **Nessun duplicato trovato** una prova di per sé: la scansione duplicati va attivata per ogni spazio di lavoro e la pagina mostra lo stesso messaggio vuoto quando l’API riporta `scan_enabled: false`.

## Procedura

1. Verifica lo spazio di lavoro attivo e il tuo ambito. Servono appartenenza e `access_files`; l’accesso limitato a una cartella restringe i risultati al relativo sottoalbero e i file nascosti vengono filtrati.
2. Verifica che la scansione duplicati sia attiva per lo spazio. È inizialmente disattivata finché qualcuno con il permesso `change_duplicate_scan` non la attiva. Se la pagina non offre l’impostazione, chiedi al proprietario dello spazio o all’assistenza di esaminare la risposta `/api/duplicates?workspace_id=...`: `scan_enabled: false` indica che non esiste ancora un esito sui duplicati.
3. Se appare **Scansione dei file**, lascia aperta la pagina per almeno un aggiornamento di 15 secondi, poi aggiornala. Il processo pianificato è configurato ogni due minuti, quindi i file appena accodati potrebbero non iniziare subito.
4. Confronta i file sospetti oltre l’anteprima visiva. Un gruppo richiede dimensioni in byte e hash del contenuto uguali; immagini simili, esportazioni o documenti con metadati diversi non sono corrispondenze esatte.
5. Controlla la dimensione. Una scansione accetta fino a 100 candidati e un limite complessivo di 384 MiB. Un singolo file oltre 256 MiB è segnato come troppo grande per questo scanner. I candidati non riusciti smettono di essere riprovati dopo tre tentativi.
6. Se esistono più di 100 gruppi, la pagina mostra solo i 100 più grandi ma i totali includono tutti i gruppi. Ripulire quelli visibili porta in vista i gruppi successivi.
7. Usa **Riprova** solo se il caricamento della pagina fallisce. Ripetere i tentativi nel browser non supera i limiti dei file né azzera i tentativi di hash esauriti.

<figure class="help-screenshot"><a href="/screenshots/duplicate-groups-2026-10-12.webp"><img src="/screenshots/duplicate-groups-2026-10-12.webp" alt="Pagina Duplicates con due gruppi identici e totale di 55 MB recuperabili." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Lo screenshot mostra lo stato popolato che appare quando gli hash producono gruppi; è distinto dagli stati di scansione e vuoto. <a href="/screenshots/duplicate-groups-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

**Limite attuale di archiviazione.** Lo scanner pianificato legge le righe di file supportate su D1. Il processo non elabora gli spazi di lavoro i cui record di file o code di oggetti si trovano solo nel percorso di archiviazione Durable Object, quindi un risultato vuoto può riflettere l’implementazione attuale anziché contenuti unici.

**Dettagli per l’assistenza.** Annota l’ID dello spazio di lavoro, gli ID dei file interessati, le dimensioni in byte, gli orari di caricamento, se **Scansione dei file** persiste e l’errore esatto di caricamento. Non ricaricare ripetutamente file grandi solo per attivare l’hash: così consumeresti più spazio senza cambiare la soglia per file dello scanner.

## Risultato previsto

I file idonei identici byte per byte appaiono insieme oppure l’indagine individua come motivo della loro assenza scansione disattivata, ambito, visibilità, dimensione, tentativi esauriti, archiviazione non supportata o differenze effettive nei byte.

## Guide correlate

- [Interpretare i risultati dei duplicati esatti](/files/review-duplicates)
- [Recuperare file dopo la diagnosi dei duplicati](/files/restore-deleted)
