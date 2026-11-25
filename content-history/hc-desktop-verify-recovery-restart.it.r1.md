---
{
  "articleId": "hc-desktop-verify-recovery-restart",
  "locale": "it",
  "revision": 1,
  "title": "Verificare il recupero desktop dopo un riavvio",
  "summary": "Dopo aver riavviato dosya, lascia riprendere la coda salvata, controlla Attività e Problemi e verifica un risultato cloud o acquisisci l’errore ripetuto.",
  "category": "desktop",
  "articleSlug": "desktop-verify-recovery-restart",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Esaminato localmente nel codice il 2026-10-15 rispetto a apps/desktop/src/main/sync/index.ts, apps/desktop/src/main/sync/index-db.ts, apps/desktop/src/main/sync/ops-queue.test.ts, apps/desktop/src/main/sync/restart-policy.ts, apps/desktop/src/main/sync/remote-client.ts e apps/desktop/src/renderer/pages/SyncPage.tsx; il recupero in produzione non è stato forzato.",
  "related": [
    "hc-desktop-sync-issues",
    "hc-desktop-problem-report"
  ],
  "keywords": [
    "verifica recupero desktop riavvio",
    "diagnostica e recupero desktop",
    "aiuto dosya",
    "spazio di archiviazione cloud desktop"
  ],
  "sourceRevision": 5,
  "sourceHash": "6a0665dc1efd8a833f600c23956b87577d2c26d8e94d1866205992db35feb377"
}
---
dosya salva in SQLite le operazioni di sincronizzazione non completate. Dopo un riavvio, quelle segnate come in corso tornano in attesa e possono riprendere; attendi che la coda riprenda prima di riprovare manualmente un file.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-verify-recovery-restart-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-verify-recovery-restart-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-verify-recovery-restart-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-verify-recovery-restart-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-verify-recovery-restart-help-workflow-2026-10-14.webp" alt="Schema in quattro passaggi: annotare il lavoro in attesa, riavviare dosya, lasciare riprendere le operazioni salvate e verificare un risultato o acquisire l’errore ripetuto." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Usa Attività, Problemi e una prova concreta nel cloud per distinguere un recupero riuscito da un errore stabile e ripetibile. <a class="workflow-map-full" href="/screenshots/desktop-verify-recovery-restart-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-verify-recovery-restart-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-verify-recovery-restart-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Prima di iniziare

Annota la coppia interessata, il percorso, lo stato, la data e l’ora e l’errore senza informazioni riservate. Evita di modificare lo stesso file locale durante il riavvio: una modifica manuale duplicata può rendere poco chiaro se l’operazione salvata sia stata recuperata.

## Procedura

1. In **Sincronizzazione**, acquisisci la voce attuale **Attività** e ogni riga in **N file non sincronizzati** prima di uscire da dosya.
2. Riavvia l’app una volta, riapri Sincronizzazione e cerca **Ripresa di N operazioni…** prima di fare altro.
3. Lascia funzionare la coda di sincronizzazione desktop e i controlli sullo stato multipart; non creare un caricamento duplicato per lo stesso percorso.
4. Se rimangono righe, leggi ogni stato **si riprova** o **non si riprova**, correggi le cause e usa l’unico controllo **Riprova** della coppia per riprovare tutti gli errori elencati.
5. Usa **Sincronizza ora** se la coppia richiede una nuova scansione invece di riprovare un errore registrato.
6. Verifica percorso cloud, versione e dimensione del file oppure acquisisci lo stesso errore ripetuto con la nuova data e ora.

<figure class="help-screenshot"><a href="/screenshots/desktop-sync-activity-verified-2026-10-11.webp"><img src="/screenshots/desktop-sync-activity-verified-2026-10-11.webp" alt="Riferimento per il recupero dopo il riavvio: attività di sincronizzazione desktop dosya verificata con stati dei trasferimenti." width="1100" height="800" loading="lazy" decoding="async" /></a><figcaption>Riferimento per il recupero dopo il riavvio: attività di sincronizzazione desktop dosya verificata con stati dei trasferimenti. <a href="/screenshots/desktop-sync-activity-verified-2026-10-11.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

I record delle operazioni completate vengono conservati per sette giorni; la pulizia di questi record non rimuove il lavoro non riuscito o in attesa. I caricamenti multipart possono interrogare lo stato remoto e continuare con le parti mancanti invece di ricominciare l’intero file alla cieca.

Se il renderer non raggiunge il motore, mostra **Impossibile leggere lo stato di sincronizzazione** e **L’app non riesce a contattare il motore di sincronizzazione. Prova a riavviare dosya.**, con **Riprova**. Il motore si riavvia subito dopo il primo arresto anomalo, attende un secondo dopo un secondo arresto entro 60 secondi e si ferma dopo il terzo; 60 secondi di funzionamento regolare azzerano la sequenza.

## Risultato previsto

L’operazione salvata termina e la prova nel cloud corrisponde al file previsto, oppure lo stesso errore specifico ritorna con dati sufficienti per la diagnosi. L’assenza di un problema senza un risultato cloud corrispondente non prova il successo.

Se il motore si è fermato dopo arresti anomali ripetuti, riavvia l’app e conserva i dati acquisiti per una segnalazione di problema invece di usare continuamente Riprova.

## Guide correlate

- [Risolvere problemi di sincronizzazione desktop](/desktop/sync-issues)
- [Creare una segnalazione di problema desktop](/desktop/desktop-problem-report)
