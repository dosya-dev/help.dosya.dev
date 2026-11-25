---
{
  "articleId": "hc-mobile-background",
  "locale": "it",
  "revision": 1,
  "title": "Riattivare la copia di sicurezza mobile in background sospesa",
  "summary": "Ripristina la copia di sicurezza delle foto dosya dopo interruzioni dovute a permessi, rete, energia, spazio di lavoro, archiviazione, arresto manuale o pianificazione del sistema.",
  "category": "troubleshooting",
  "articleSlug": "mobile-background-backup",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Codice verificato il 2026-10-14 rispetto a apps/mobile/src/backup/background.ts; apps/mobile/src/backup/policy.ts; apps/mobile/src/backup/settings.ts; apps/mobile/src/backup/runState.ts; apps/mobile/src/backup/ui/engineStatus.ts; apps/mobile/src/backup/ui/CoverageRing.tsx; apps/mobile/src/backup/orchestrator.ts; apps/mobile/src/backup/ledger.ts; apps/mobile/src/onboarding/permissions.ts; apps/mobile/src/upload/uploadBlock.ts. Nessuna esecuzione in background su dispositivo fisico. Solo evidenze del repository locale; nessuna richiesta in produzione.",
  "related": [
    "hc-mobile-permissions",
    "hc-mobile-backup-progress",
    "hc-storage-usage"
  ],
  "keywords": [
    "copia di sicurezza mobile sospesa",
    "copia di sicurezza foto in background",
    "in attesa del Wi-Fi",
    "copia di sicurezza dosya non eseguita"
  ],
  "sourceRevision": 6,
  "sourceHash": "b9f19b917a473df4c9550fb7df09671ff45a29d3b96d69246b9b0d71ba3d9e77"
}
---
Verifica prima che una foto possa essere caricata mentre dosya è aperto. Un errore in primo piano indica un problema di permessi, account, spazio di lavoro, archiviazione o regole sui file; se il caricamento riesce ma non prosegue ad app chiusa, considera la pianificazione o le restrizioni del sistema operativo.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-background-backup-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-background-backup-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-background-backup-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-background-backup-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-background-backup-workflow-map-2026-10-14.webp" alt="Percorso di recupero mobile: leggere lo stato Backup, correggere accesso alle foto e blocchi delle regole, completare un caricamento in primo piano e provare un successivo risveglio in background." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Distingui un rifiuto di trasferimento da un ritardo di pianificazione del sistema aprendo una copia cloud recente prima di provare il comportamento ad app chiusa. <a class="workflow-map-full" href="/screenshots/mobile-background-backup-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-background-backup-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-background-backup-workflow-map-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Passaggi

Apri **Copia di sicurezza** e verifica lo spazio di lavoro mostrato in alto. L’etichetta centrale indica il prossimo controllo:

- **Paused — waiting for Wi-Fi**: connettiti al Wi-Fi o disattiva l’impostazione che richiede solo Wi-Fi.
- **Paused — waiting for charger**: collega l’alimentazione o disattiva la copia solo in carica.
- **Paused — offline**: ripristina la rete prima di riprovare.
- **In raffreddamento…**: interrompi le attività pesanti e lascia raffreddare il telefono; l’esecuzione può continuare automaticamente.
- **In pausa** con **Tap to retry**: è stata salvata una condizione di errore grave del caricamento. Correggi il motivo visibile, poi tocca una volta per cancellare il blocco e riprovare.
- **Pronto**: la copia automatica è disattivata. Attivala o avviala manualmente.
- **Protetto**: il motore è abilitato ma non sta lavorando; controlla copertura e Activity recente senza aspettarti un indicatore di caricamento costante.

Se hai scelto **Stop**, gli avvii automatici restano sospesi finché non riavvii la copia di sicurezza. Riaprire l’app da solo non annulla quella scelta.

## Correggere accesso e selezione delle foto

dosya deve poter leggere la foto o il video prima di caricarli. Nelle impostazioni dell’app del sistema operativo, concedi accesso a foto e contenuti multimediali. Su iPhone, **Limited Access** copia solo gli elementi scelti per dosya; aggiungi quello mancante alla selezione consentita o concedi un accesso più ampio se è ciò che desideri.

Torna a **Copia di sicurezza → Cosa includere** e controlla i filtri per album, tipo di contenuto, data e dimensione. Un elemento escluso non rientra nel totale di copertura e non entrerà in attesa. Un elemento della libreria che non può essere recuperato, come un originale iCloud non disponibile o una foto con accesso appena limitato, verrà riprovato in un’esecuzione successiva e segnalato.

## Controllare le regole di alimentazione e rete

La configurazione predefinita usa solo Wi-Fi, non richiede il caricatore e, senza alimentazione collegata, parte solo con la batteria almeno al 20%. Il minimo di batteria è un requisito di avvio. Un caricamento già in corso viene sospeso se cambiano connessione, Wi-Fi o requisito di sola carica; scendere sotto la soglia durante l’esecuzione non sospende da solo quel trasferimento attivo.

I sistemi operativi decidono quando eseguire il lavoro in background. dosya richiede attività periodiche con intervallo minimo di 15 minuti, ma Android e iOS possono ritardarle per batteria, temperatura, rete o pianificazione. Considera 15 minuti un minimo richiesto, non una promessa di consegna.

Consenti attività e dati in background per dosya nelle impostazioni del dispositivo. Disattiva eventuali ottimizzazioni della batteria per l’app che impediscono le attività pianificate se una copia continua è importante. Su iPhone i caricamenti supportati possono continuare tramite il trasferimento nativo in background dopo il blocco del telefono; su Android l’app usa il servizio di copia in primo piano durante il trasferimento. Un arresto forzato o una restrizione del sistema può impedire risvegli successivi.

## Verificare il caricamento in primo piano

1. Tieni dosya aperto su **Copia di sicurezza** con una rete consentita ed energia sufficiente.
2. Scegli una foto recente non riservata inclusa dai filtri correnti.
3. Avvia o riprova la copia una volta. Osserva **Scansione…**, le attività in coda e lo stato del caricamento del singolo file.
4. Se appare un rifiuto per spazio, appartenenza, permesso di caricamento, estensione bloccata o dimensione del file, risolvi la condizione nello spazio di lavoro indicato. La pianificazione in background non può aggirare una regola del server.
5. Attendi che l’elemento esca dalle attività in attesa o in coda. Apri **File** nello stesso spazio di lavoro e apri la copia cloud.

Per ogni elemento illeggibile o con errori ripetuti sono previsti al massimo cinque tentativi automatici. Poi resta nel conteggio degli errori finché non apri la vista degli elementi falliti e non lo riprovi esplicitamente. Un elemento **too large** non viene riprovato finché non cambi il filtro di dimensione o l’origine; toccare riprova senza modificare il limite non rende accettabili gli stessi byte.

<figure class="help-screenshot"><a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp"><img src="/screenshots/app-choice-mobile-availability-2026-10-12.webp" alt="Pagina di disponibilità mobile dosya per identificare il client iPhone o Android installato prima di controllare le impostazioni in background specifiche della piattaforma." width="900" height="766" loading="lazy" decoding="async" /></a><figcaption>Usa le istruzioni del sistema operativo della piattaforma mobile installata; i permessi del browser non controllano la copia nativa delle foto. <a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

Dopo il successo della prova in primo piano, lascia attiva la copia automatica e crea una nuova foto innocua che rispetti i filtri. Blocca il telefono o lascia l’app normalmente; non forzarne l’arresto. Più tardi riapri dosya. Il ritorno in primo piano finalizza il lavoro in background completato ed esegue un controllo di recupero: controlla **Attività**, poi apri la nuova copia cloud in **File**.

Un’esecuzione in background viene saltata se l’account è disconnesso, la copia automatica è disattivata, non è scelto uno spazio di lavoro di destinazione, l’utente ha fermato il motore, una regola blocca l’esecuzione o un blocco grave del caricamento attende un nuovo tentativo manuale. Se la copia in primo piano funziona ma ripetute occasioni in background no, indica in una richiesta privata di assistenza modello del telefono, versioni di sistema e dosya, stato Backup mostrato, spazio scelto, regole di rete e alimentazione, ora approssimativa della prova e se l’app è stata arrestata forzatamente. Non allegare foto private a meno che l’assistenza non fornisca un metodo di trasferimento approvato.

## Guide correlate

- [Gestire i permessi mobile](/account/mobile-permissions)
- [Monitorare l’avanzamento della copia di sicurezza](/files/mobile-backup-progress)
- [Capire l’uso dello spazio di archiviazione](/uploading/storage-usage)
