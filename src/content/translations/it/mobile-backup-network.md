---
{
  "articleId": "hc-mobile-backup-network",
  "locale": "it",
  "revision": 1,
  "title": "Scegli la rete per la copia di sicurezza",
  "summary": "Gestisci rete mobile, Wi-Fi, ricarica e batteria scarica, poi usa un’eccezione per una sola esecuzione senza cambiare le regole delle future copie automatiche.",
  "category": "files",
  "articleSlug": "mobile-backup-network",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Verificato localmente tramite apps/mobile/app/backup-settings.tsx, app/(tabs)/backup.tsx, src/backup/policy.ts, background.ts, orchestrator.ts, upload/pacing.ts e test mirati. Nessuna istanza di produzione è stata consultata; la pubblicazione è in attesa. Controllo mirato dell’etichetta il 2026-10-23: apps/mobile/src/backup/ui/CoverageRing.tsx usa common.action.startBackup (Start backup) per l’avvio manuale; comportamento invariato.",
  "related": [
    "hc-mobile-backup-setup",
    "hc-mobile-backup-settings"
  ],
  "keywords": [
    "rete per copia di sicurezza mobile",
    "copia di sicurezza foto Wi-Fi",
    "copia di sicurezza rete mobile",
    "spazio di archiviazione cloud",
    "copia di sicurezza file"
  ],
  "sourceRevision": 7,
  "sourceHash": "d34974b68d3e9fa0237616ab2b9afb76646ac08578b89246374440882eb69194"
}
---
Le regole della copia di sicurezza mobile decidono se un’esecuzione automatica può iniziare e quando un trasferimento attivo deve attendere. Un’esecuzione manuale può usare un’eccezione temporanea per rete mobile o ricarica senza modificare le future automazioni.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-backup-network-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-backup-network-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-backup-network-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-backup-network-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-backup-network-workflow-map-2026-10-14.webp" alt="Schema delle regole di rete: attesa automatica del Wi-Fi e conferma manuale dell’uso dei dati mobili." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Scegli la regola permanente nelle impostazioni della copia di sicurezza, poi decidi separatamente se un’esecuzione manuale può ignorarla una volta. <a class="workflow-map-full" href="/screenshots/mobile-backup-network-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-backup-network-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-backup-network-workflow-map-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Passaggi

1. Apri **Impostazioni → Copia di sicurezza** e trova **Quando salvare**.
2. Mantieni attivo **Solo Wi-Fi** per impedire gli avvii automatici sui dati mobili. Disattivalo solo se accetti l’uso ricorrente della rete mobile; la modifica viene salvata subito.
3. Attiva **Solo durante la ricarica** se le esecuzioni automatiche devono attendere l’alimentazione esterna. Anche con l’interruttore spento, un dispositivo scollegato sotto la soglia integrata del 20% di batteria non avvierà una nuova esecuzione.
4. Torna alla scheda Copia di sicurezza e controlla il testo di attenzione. **In attesa del Wi-Fi** indica che la copia automatica è in pausa sulla rete mobile; **Sei offline** indica che riprende al ritorno della connessione.
5. Per un’esecuzione singola su rete mobile mantenendo attivo **Solo Wi-Fi**, premi **Avvia la copia di sicurezza**, leggi **Usare i dati mobili stavolta?** e scegli **Usa i dati mobili**. La finestra spiega che l’eccezione vale solo per questa esecuzione.
6. Anche **Avvia la copia di sicurezza** manuale ignora **Solo durante la ricarica** per quell’esecuzione. L’arresto o il completamento della coda rimuove l’eccezione temporanea; le attività automatiche successive usano di nuovo gli interruttori salvati.

Se la connessione scompare, il Wi-Fi cade o il caricabatterie viene scollegato durante un’esecuzione soggetta alla regola, i caricamenti si fermano con **Offline**, **In attesa del Wi-Fi** o **Pausa: attesa del caricabatterie**. Lo scanner attende fino a 5 minuti. Se la condizione non si ripristina, l’esecuzione termina regolarmente, lascia in attesa le righe incomplete del registro e consente la ripresa in un’esecuzione successiva.

La regola del 20% di batteria viene verificata solo prima dell’avvio, se il dispositivo è scollegato. Non interrompe un trasferimento già in corso quando la batteria scende al 19%. Il sistema operativo può comunque ritardare o interrompere attività in background secondo le proprie regole di batteria e pianificazione.

Quando l’app è attiva, Android usa un servizio di sincronizzazione dati in primo piano per la copia di sicurezza. iPhone può affidare i caricamenti supportati al sistema nativo in background quando **Carica a schermo bloccato** è attivo. Expo Go non offre questa funzione nativa di iOS.

<figure class="help-screenshot"><a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp"><img src="/screenshots/app-choice-mobile-availability-2026-10-12.webp" alt="Schede delle piattaforme mobili dosya per scaricare l’app nativa con controlli di rete per la copia di sicurezza." width="900" height="766" loading="lazy" decoding="async" /></a><figcaption>L’app nativa fornisce le API di rete, batteria e background usate da questi controlli. <a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

Un’esecuzione automatica inizia solo con connessione e stato di alimentazione consentiti. Un’eccezione manuale confermata procede su rete mobile o senza caricabatterie, mentre **Solo Wi-Fi** e **Solo durante la ricarica** mantengono i valori salvati per la successiva esecuzione automatica.

Se **Avvia la copia di sicurezza** mostra **Consenti prima l’accesso alle foto. Vedi l’elenco in cima a questa schermata.**, correggi il permesso della libreria prima di provare le regole di rete. **Copia non riuscita: <message>** indica un problema a livello di richiesta; anche errori di spazio, appartenenza o permesso di caricamento possono mettere in pausa la copia automatica finché non vengono corretti e l’operazione viene riprovata.

## Guide correlate

- [Avviare la copia del telefono con priorità Wi-Fi](/files/mobile-photo-backup)
- [Controllare i comandi della copia di sicurezza](/files/mobile-backup-settings)
