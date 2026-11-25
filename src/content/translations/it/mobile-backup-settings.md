---
{
  "articleId": "hc-mobile-backup-settings",
  "locale": "it",
  "revision": 1,
  "title": "Modificare le impostazioni di copia di sicurezza mobile",
  "summary": "Scegli quali contenuti del telefono copiare, quando consentire i trasferimenti e quali spazi di lavoro ricevono nuove copie, senza spostare o sostituire quelle precedenti.",
  "category": "files",
  "articleSlug": "mobile-backup-settings",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Verificato dal codice locale in apps/mobile/app/backup-settings.tsx, apps/mobile/src/backup/settings.ts, filters.ts, policy.ts, folders.ts, cleanup.ts e relativi test. Il comportamento in produzione non è stato interrogato; questa revisione attende la pubblicazione. Verifica circoscritta dell’etichetta il 2026-10-23: apps/mobile/src/backup/ui/CoverageRing.tsx usa common.action.startBackup (Start backup) per l’avvio manuale; comportamento invariato.",
  "related": [
    "hc-mobile-backup-setup",
    "hc-upload-states",
    "hc-mobile-backup-network"
  ],
  "keywords": [
    "impostazioni copia di sicurezza mobile",
    "copia di sicurezza Wi-Fi",
    "copia di sicurezza video",
    "spazio di archiviazione cloud",
    "copia di sicurezza file"
  ],
  "sourceRevision": 7,
  "sourceHash": "833378a181d1c13eae346ecc53aa7f1f0f77156400b31f2bbcfaef49c82c70e7"
}
---
Le **Impostazioni della copia** mobile controllano scansioni e trasferimenti futuri. Non spostano file già nel cloud né ripristinano gli originali rimossi dal telefono.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-backup-settings-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-backup-settings-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-backup-settings-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-backup-settings-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-backup-settings-workflow-map-2026-10-14.webp" alt="Impostazioni di copia di sicurezza con scelte per contenuti, data, dimensione, rete, alimentazione, eliminazione e spazio di lavoro." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Imposta prima le regole di idoneità, poi verifica la prossima copia nella cartella fissa Mobile Backup. <a class="workflow-map-full" href="/screenshots/mobile-backup-settings-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-backup-settings-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-backup-settings-workflow-map-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Passaggi

1. Nell’app mobile, apri **Impostazioni** e scegli **Copia di sicurezza** per raggiungere **Impostazioni della copia**.
2. In **Cosa includere**, lascia attivi **Foto**, **Video** o entrambi. L’app impedisce di disattivare l’ultimo tipo di contenuto attivo.
3. Apri **Cartelle** per usare **Ogni cartella** o un insieme selezionato. Un elenco di inclusione senza cartelle scelte non copia nulla.
4. Scegli **Inizia da**: **Tutto nella mia raccolta**, **Solo da oggi in poi**, **Ultimi 30 giorni** o **Ultimo anno**.
5. Imposta **Ignora i file grandi** su **Senza limiti**, **Ignora i file oltre 200 MB**, **Ignora i file oltre 1 GB** o **Ignora i file oltre 5 GB**. La regola si applica dopo che l’originale è disponibile localmente e la sua dimensione in byte è nota.
6. In **Quando salvare**, imposta **Copia di sicurezza automatica**, **Solo Wi-Fi** e **Solo durante la ricarica**. Su iPhone, **Carica a schermo bloccato** consente al trasferimento nativo in background di continuare dopo la sospensione.
7. Se l’account ha più spazi di lavoro, usa **Salva in** per sceglierne uno o più. Senza selezione esplicita si usa quello attivo. Una singola esecuzione elabora le destinazioni scelte in sequenza.
8. Esamina con attenzione **Elimina gli originali dopo la copia di sicurezza**. Dopo i caricamenti confermati, il sistema operativo chiede una volta di rimuovere gli originali di quell’esecuzione. Un’eliminazione rifiutata o fallita non viene ripetuta automaticamente e dosya non offre un ripristino nell’app per le copie sul dispositivo.

Non c’è un pulsante Salva: ogni modifica viene salvata subito. Cambiare i filtri per contenuto, data, cartella o dimensione cancella solo le righe di scansione non ancora iniziate e i marcatori di avanzamento. Trasferimenti in coda, record completati, errori ed esclusioni precedenti per dimensione restano registrati.

Le copie cloud vanno sempre in `Mobile Backup/<device name>/Camera Roll/YYYY/MM`, in base al mese di acquisizione secondo l’ora locale del telefono. Le impostazioni offrono la scelta dello spazio di lavoro, non di una cartella di destinazione arbitraria. Il tuo ruolo deve consentire il caricamento dei file e la creazione delle cartelle mancanti nella catena.

<figure class="help-screenshot"><a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp"><img src="/screenshots/app-choice-mobile-availability-2026-10-12.webp" alt="Opzioni di download mobile dosya per installare il client iPhone o Android che contiene le impostazioni Backup." width="900" height="766" loading="lazy" decoding="async" /></a><figcaption>Installa il client mobile corrente per la piattaforma di cui stai configurando i controlli in background. <a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

Il prossimo elemento idoneo segue le regole salvate per contenuto, data, dimensione, rete, alimentazione e spazio di lavoro. Cambiare destinazione crea le copie future nel nuovo spazio di lavoro; i file cloud precedenti restano dove sono stati caricati.

Se una nuova regola sembra ignorata, attendi il termine delle attività già in coda, poi esegui **Avvia la copia di sicurezza** con una nuova foto di prova idonea. Un errore di limite di spazio, appartenenza o permesso di caricamento sospende le esecuzioni automatiche finché non risolvi la causa e non rimuovi la pausa con un nuovo tentativo manuale.

Gli elementi già contrassegnati **Esclusi per il limite di dimensione** restano righe storiche `skipped_large` nell’attuale versione mobile, anche dopo l’aumento del limite. Il nuovo limite vale per gli elementi valutati successivamente; usa il normale caricamento da File per un originale già escluso se deve essere copiato subito.

## Guide correlate

- [Preparare copie automatiche del telefono](/files/mobile-photo-backup)
- [Controllare i trasferimenti del telefono in corso](/files/mobile-backup-progress)
- [Scegliere trasferimenti su rete cellulare o Wi-Fi](/files/mobile-backup-network)
