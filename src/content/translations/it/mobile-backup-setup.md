---
{
  "articleId": "hc-mobile-backup-setup",
  "locale": "it",
  "revision": 1,
  "title": "Configurare la copia di sicurezza automatica delle foto",
  "summary": "Consenti l’accesso alle foto, scegli l’intervallo iniziale della libreria, avvia la copia automatica e verifica che gli originali a piena risoluzione arrivino nello spazio di lavoro corretto.",
  "category": "files",
  "articleSlug": "mobile-photo-backup",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Verificato localmente rispetto a apps/mobile/src/onboarding/OnboardingFlow.tsx, steps/PhotoAccessStep.tsx, ChooseStep.tsx, FirstBackupStep.tsx, backup/orchestrator.ts e folders.ts. La produzione non è stata usata come evidenza; la distribuzione è ancora in attesa. Controllo circoscritto delle etichette il 2026-10-23: apps/mobile/src/backup/ui/CoverageRing.tsx usa common.action.startBackup (Start backup) per l’avvio manuale; comportamento invariato.",
  "related": [
    "hc-mobile-permissions",
    "hc-mobile-backup-settings",
    "hc-storage-usage",
    "hc-mobile-backup-albums",
    "hc-mobile-backup-attention"
  ],
  "keywords": [
    "copia di sicurezza automatica delle foto",
    "copia di sicurezza del telefono",
    "copia di sicurezza del rullino",
    "archiviazione cloud",
    "copia di sicurezza dei file"
  ],
  "sourceRevision": 7,
  "sourceHash": "f75c4750042baa00b46ef7abc035aed6b9c3cc9b05529777463d325d5e379556"
}
---
La prima configurazione attiva la copia automatica e tenta subito un trasferimento a piena risoluzione. Servono accesso alla libreria foto, spazio di archiviazione nello spazio di lavoro e un ruolo che possa caricare file e creare cartelle.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-photo-backup-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-photo-backup-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-photo-backup-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-photo-backup-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-photo-backup-workflow-map-2026-10-14.webp" alt="Sequenza iniziale della copia sul telefono: scelta dello spazio di lavoro, permesso per le foto e primo caricamento nel cloud." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Crea o scegli lo spazio di lavoro, autorizza l’accesso alla libreria, scegli cosa includere e segui la prima copia. <a class="workflow-map-full" href="/screenshots/mobile-photo-backup-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-photo-backup-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-photo-backup-workflow-map-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Passaggi

1. Accedi all’app mobile. Se l’account non ha uno spazio di lavoro, **Dai un nome al tuo spazio di lavoro**, scegli la **Posizione** di archiviazione e premi **Continua**. La posizione dello spazio di lavoro si sceglie una sola volta.
2. Nella schermata **Attiva la copia di sicurezza delle foto**, premi **Continua**. La finestra di sistema successiva è la vera richiesta di permesso di iOS o Android. dosya copia gli originali a piena risoluzione, senza ridimensionarli.
3. Concedi **Accesso completo** per includere tutto. Sono supportati anche l’accesso limitato di iOS e l’accesso alle foto selezionate su Android, ma si possono esaminare solo gli elementi resi accessibili dal sistema operativo.
4. In **Scegli cosa includere nella copia di sicurezza**, attiva **Foto**, **Video** o entrambi. Scegli **Da sempre**, **12 mesi** o **Da oggi**. La schermata stima elementi e byte selezionati e avvisa **Supera lo spazio incluso nel tuo piano** se la stima supera lo spazio totale dello spazio di lavoro.
5. Premi **Avvia la copia di sicurezza**. La configurazione attiva la sola rete Wi-Fi, disattiva l’opzione solo durante la ricarica, applica la scelta predefinita delle cartelle della piattaforma, attiva la copia automatica e avvia la prima esecuzione.
6. Mantieni visibile questa schermata finché **Copia di sicurezza in corso** mostra l’avanzamento o l’operazione termina. Premi **Fatto** quando vuoi usare il resto dell’app; la scheda **Copia di sicurezza** resta disponibile per controllare l’avanzamento e riprovare.
7. Apri **File** nello stesso spazio di lavoro e segui `Mobile Backup/<device name>/Camera Roll/YYYY/MM`. Anno e mese si basano sull’ora di acquisizione dell’elemento nel fuso orario locale del telefono.

Su una nuova configurazione Android, dosya prova a scegliere le cartelle Camera o DCIM riconoscibili. Se non riesce a identificarne una con certezza, include tutte le cartelle e poi chiede di verificare la scelta. Su iPhone parte dall’intera libreria accessibile perché gli album si sovrappongono e alcuni elementi non appartengono a un album.

Se neghi il permesso, l’app mostra **Accesso alle foto disattivato**. Usa **Apri Impostazioni** oppure segui `Settings → dosya.dev → Photos → Full Access` su iPhone e `Settings → Apps → dosya.dev → Permissions → Photos and videos` su Android. Con **Continua senza copia di sicurezza** restano disponibili caricamento, esplorazione, condivisione e Vault, ma la copia automatica delle foto non può essere eseguita.

Le operazioni automatiche dipendono dalla pianificazione del sistema operativo. dosya richiede un intervallo minimo di 15 minuti, ma Android WorkManager e iOS BGTaskScheduler decidono quando avviare. Con l’app attiva, i nuovi eventi multimediali vengono raggruppati per circa 2 secondi. Le finestre di attività in background di iOS prevedono circa 120 secondi per la preparazione, quindi le librerie grandi proseguono nelle occasioni successive.

<figure class="help-screenshot"><a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp"><img src="/screenshots/app-choice-mobile-availability-2026-10-12.webp" alt="Schede di installazione per iPhone e Android dell’app dosya, necessaria per configurare la copia automatica delle foto." width="900" height="766" loading="lazy" decoding="async" /></a><figcaption>Usa la versione mobile per la tua piattaforma: permessi e attività in background funzionano diversamente su iOS e Android. <a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

Dopo il salvataggio delle impostazioni appare **Copia di sicurezza automatica attiva** e gli originali idonei vengono copiati nello spazio di lavoro scelto. I file sul dispositivo restano intatti, a meno che tu non attivi poi **Elimina gli originali dopo la copia di sicurezza** e accetti la richiesta di eliminazione del sistema operativo.

Se al primo avvio appare **Impossibile avviare la copia di sicurezza.**, termina la configurazione con **Fatto**, correggi accesso, spazio di archiviazione, appartenenza o permessi del ruolo e usa **Avvia la copia di sicurezza** nella scheda **Copia di sicurezza**. Il sistema ricorda le impronte per ogni spazio di lavoro, quindi la copia successiva può collegare un elemento già caricato senza inviarne i dati.

## Guide correlate

- [Consentire l’accesso alla libreria del telefono](/account/mobile-permissions)
- [Modificare le impostazioni delle copie future](/files/mobile-backup-settings)
- [Controllare l’uso dello spazio di lavoro](/uploading/storage-usage)
- [Scegliere gli album idonei sul dispositivo](/files/mobile-backup-albums)
- [Risolvere gli avvisi nella panoramica](/files/mobile-backup-attention)
