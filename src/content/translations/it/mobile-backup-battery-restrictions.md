---
{
  "articleId": "hc-mobile-backup-battery-restrictions",
  "locale": "it",
  "revision": 1,
  "title": "Controllare le restrizioni della batteria che sospendono la copia",
  "summary": "Diagnostica i problemi della copia su mobile distinguendo le condizioni di avvio di dosya dalla pianificazione del sistema operativo, dalle pause durante l’esecuzione e dalle eccezioni manuali.",
  "category": "files",
  "articleSlug": "mobile-backup-battery-restrictions",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Codice sorgente verificato localmente il 2026-10-14 con apps/mobile/src/backup/policy.ts, apps/mobile/src/backup/background.ts, apps/mobile/app/(tabs)/backup.tsx e apps/mobile/app/backup-settings.tsx. Il comportamento in produzione non è stato verificato; questa revisione è in attesa di pubblicazione. Controllo mirato dell’etichetta il 2026-10-23: apps/mobile/src/backup/ui/CoverageRing.tsx usa common.action.startBackup (Start backup) per l’avvio manuale; comportamento invariato.",
  "related": [
    "hc-mobile-backup-retry-failed",
    "hc-mobile-background"
  ],
  "keywords": [
    "restrizioni batteria copia di sicurezza su mobile",
    "dettagli recupero copia di sicurezza su mobile",
    "assistenza dosya",
    "spazio di archiviazione cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "3234a32dda9b4011bc477ae54bea863dd1f537f2e58eb4c1c5230f5c1baac20c"
}
---
dosya controlla le proprie regole di alimentazione, mentre iOS e Android decidono autonomamente quando eseguire attività in background. Esamina questi aspetti separatamente: un solo interruttore della batteria non avvia subito la copia di sicurezza.

<figure class="help-screenshot"><a href="/screenshots/mobile-backup-battery-restrictions-help-workflow-2026-10-14.webp"><img src="/screenshots/mobile-backup-battery-restrictions-help-workflow-2026-10-14.webp" alt="Schermata scura: procedura in quattro passaggi: impostazioni della copia, permesso per il background, prova con app aperta e in carica e verifica della coda." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>La procedura mostra come aprire le impostazioni della copia, consentire l’attività in background, tenere l’app aperta con il dispositivo in carica e verificare che le operazioni in coda riprendano. <a href="/screenshots/mobile-backup-battery-restrictions-help-workflow-2026-10-14.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

**Condizioni di alimentazione di dosya**

Un’esecuzione automatica non inizia se il dispositivo non è collegato all’alimentazione e la batteria è sotto il 20%. La soglia non è modificabile. **Solo durante la ricarica** aggiunge un requisito di ricarica separato. Una volta avviata, l’esecuzione non si sospende se la batteria scende sotto il 20%; durante l’attività, le sospensioni dipendono dalla connessione e dalle impostazioni Solo Wi-Fi e Solo durante la ricarica.

## Passaggi

1. Apri la scheda **Copia di sicurezza** e leggi lo stato corrente prima di modificare le impostazioni di sistema. Verifica lo spazio di lavoro attivo e controlla se l’app attende il caricabatterie, il Wi-Fi o una connessione.
2. In **Impostazioni della copia** su mobile, controlla **Copia di sicurezza automatica**, **Solo Wi-Fi**, **Solo durante la ricarica** e **Carica a schermo bloccato**. Annota i valori originali.
3. Controlla le impostazioni di background e batteria del sistema operativo per dosya. I nomi dei controlli variano in base al sistema e al produttore, quindi usa le etichette del sistema installato senza presumere un percorso universale.
4. Per una prova controllata, tieni aperto dosya, collega il dispositivo all’alimentazione e copia un elemento non riservato. **Avvia la copia di sicurezza** avvia un’esecuzione manuale: ignora il vincolo di sola ricarica per quella esecuzione e, confermando l’uso dei dati mobili, puoi ignorare temporaneamente Solo Wi-Fi senza modificare le preferenze salvate.
5. Verifica la copia nel cloud in **File** prima di eliminare qualsiasi cosa dal telefono. Riattiva le restrizioni desiderate dopo la prova.


**Limiti in background**

dosya richiede una frequenza minima di 15 minuti per le attività in background, ma il sistema operativo sceglie quando eseguirle. iOS concede all’attività pianificata circa 120 secondi per la preparazione. **Carica a schermo bloccato** abilita il trasferimento nativo con il dispositivo bloccato, dove supportato; non è disponibile in Expo Go. Android usa un servizio in primo piano mentre è in corso un’attività.

Non promettere una ripresa immediata dopo aver modificato le impostazioni della batteria. Servono una finestra consentita, una rete, accesso alla libreria foto e allo spazio di lavoro e spazio di archiviazione.

## Risultato previsto

La copia di prova procede con l’app aperta e il dispositivo alimentato; le attività automatiche successive riprendono quando lo consentono sia le regole salvate di dosya sia la pianificazione del sistema operativo.

## Guide correlate

- [Riprovare gli elementi non riusciti della copia](/files/mobile-backup-retry-failed)
- [Risolvere i problemi della copia in background](/troubleshooting/mobile-background-backup)
