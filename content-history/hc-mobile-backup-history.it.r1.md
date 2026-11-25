---
{
  "articleId": "hc-mobile-backup-history",
  "locale": "it",
  "revision": 1,
  "title": "Controlla la cronologia della copia di sicurezza mobile",
  "summary": "Consulta l’attività locale della copia di sicurezza, interpreta le righe dei file salvati, già salvati, non riusciti e senza novità e scopri come si conservano le voci e cosa succede quando esci.",
  "category": "files",
  "articleSlug": "mobile-backup-history",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Sorgente verificata localmente il 2026-10-14 rispetto a apps/mobile/src/backup/history.ts, apps/mobile/src/backup/ui/ActivityFeed.tsx, apps/mobile/src/backup/orchestrator.ts e apps/mobile/app/(tabs)/backup.tsx. Il comportamento in produzione non è stato verificato; questa revisione è in attesa di pubblicazione.",
  "related": [
    "hc-mobile-backup-progress",
    "hc-mobile-background"
  ],
  "keywords": [
    "cronologia copia di sicurezza mobile",
    "stato e widget copia di sicurezza mobile",
    "assistenza dosya",
    "spazio di archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "a2f06799bb6da3ddd18ad2f94a64fe420446422b3d53e8c4a31a8cc73116536e"
}
---
Il registro mobile **Attività** riepiloga sul dispositivo le esecuzioni recenti della copia di sicurezza. Usalo per trovare un’esecuzione, poi verifica i file importanti in **File** nel cloud: la riga non è una ricevuta dei singoli byte.

<figure class="help-screenshot"><a href="/screenshots/mobile-backup-history-help-workflow-2026-10-14.webp"><img src="/screenshots/mobile-backup-history-help-workflow-2026-10-14.webp" alt="Schermata scura in quattro fasi: Activity della copia di sicurezza mobile, conteggi dell’ultima esecuzione, verifica e aggiornamento." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Le schede visibili aprono la copia di sicurezza mobile, controllano l’ultima esecuzione, confrontano elementi trasferiti, saltati e non riusciti e riaprono la vista attività. <a href="/screenshots/mobile-backup-history-help-workflow-2026-10-14.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

**Cosa mostra una riga della cronologia**

Ogni riga inizia con l’ora dell’esecuzione e il nome dello spazio di lavoro. La seconda riga inizia con **_N_ backed up**, seguita da **_N_ already backed up** e **_N_ failed** quando i rispettivi conteggi sono diversi da zero. Se tutti e tre sono zero, compare **Nessuna novità**. La riga non mostra il numero di elementi saltati perché troppo grandi.

## Passaggi

1. Apri la scheda **Copia di sicurezza** e scorri fino a **Attività**. Durante l’esecuzione possono comparire **Scansione della raccolta…**, percentuali dei singoli caricamenti, un conteggio degli elementi in coda e fino a cinque righe di errori correnti seguite da **_N_ more failed**.
2. Trova la riga più recente per lo spazio di lavoro desiderato. La cronologia è ordinata dalla più recente e suddivisa in pagine da sei esecuzioni.
3. Confronta i conteggi con lo stato corrente e la schermata **Non riusciti**. Un’esecuzione può segnalare errori, mentre gli elementi troppo grandi restano una categoria separata per limite di dimensione.
4. Apri **File** e verifica diversi file cloud attesi, inclusi cartella di destinazione, dimensione e contenuto leggibile.
5. Se il registro indica **Ancora nessuna copia**, verifica che un’esecuzione abbia effettivamente eseguito operazioni. Un avvio manuale senza operazioni può aggiornare lo stato Last run senza aggiungere una riga vuota alla cronologia.


**Conservazione e privacy**

La tabella SQLite locale conserva le 100 esecuzioni più recenti e rimuove le voci più vecchie. Il registro è salvato su questo dispositivo, non sincronizzato come cronologia dell’account. Quando esci, la tabella viene cancellata interamente perché le righe non sono separate per consentire a un altro account di riutilizzarle in sicurezza sulla stessa installazione.

La rimozione di una riga per effetto della conservazione o dell’uscita non elimina i file caricati nel cloud. Allo stesso modo, un conteggio nella cronologia non garantisce che il file non sia stato rinominato, spostato, bloccato o eliminato in seguito.

## Risultato previsto

Il registro Activity descrive l’esecuzione recente con conteggi salvati sul dispositivo. La paginazione mostra le esecuzioni precedenti conservate e Files nel cloud conferma separatamente i risultati importanti.

## Guide correlate

- [Monitora la copia di sicurezza mobile](/files/mobile-backup-progress)
- [Risolvi una copia di sicurezza in background sospesa](/troubleshooting/mobile-background-backup)
