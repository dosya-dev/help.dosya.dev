---
{
  "articleId": "hc-mobile-backup-charging",
  "locale": "it",
  "revision": 1,
  "title": "Mantieni attiva la copia di sicurezza durante la ricarica",
  "summary": "Usa Solo durante la ricarica per la copia automatica, scopri cosa viene ignorato nella copia manuale e come funziona la pausa di cinque minuti dopo lo scollegamento.",
  "category": "files",
  "articleSlug": "mobile-backup-charging",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Codice sorgente verificato localmente il 2026-10-14 con apps/mobile/app/backup-settings.tsx, apps/mobile/src/backup/policy.ts, apps/mobile/src/backup/orchestrator.ts e apps/mobile/app/(tabs)/backup.tsx. Il comportamento in produzione non è stato verificato; questa revisione è in attesa di pubblicazione. Controllo mirato dell’etichetta il 2026-10-23: apps/mobile/src/backup/ui/CoverageRing.tsx usa common.action.startBackup (Start backup) per l’avvio manuale; comportamento invariato.",
  "related": [
    "hc-mobile-backup-setup",
    "hc-mobile-backup-settings"
  ],
  "keywords": [
    "copia di sicurezza mobile ricarica",
    "comandi per la copia di sicurezza mobile",
    "assistenza dosya",
    "trasferimento file"
  ],
  "sourceRevision": 7,
  "sourceHash": "104db1ca23abb4f97bb0fc4328d0ac5272933a2fd3f10335132986f0939a86e0"
}
---
L’interruttore **Solo durante la ricarica** controlla gli avvii automatici e le pause durante la copia. Se tocchi **Avvia la copia di sicurezza**, il requisito di ricarica viene ignorato per quella copia.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-backup-charging-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-backup-charging-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-backup-charging-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-backup-charging-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-backup-charging-workflow-map-2026-10-14.webp" alt="Mappa in tema chiaro a quattro passaggi: impostazioni della copia mobile, regola di ricarica, verifica dello stato e aggiornamento." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>La procedura mostra l’apertura delle impostazioni della copia mobile, la modifica della regola di ricarica, il controllo dello stato che spiega le pause e la riapertura della vista. <a class="workflow-map-full" href="/screenshots/mobile-backup-charging-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-backup-charging-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-backup-charging-workflow-map-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

**Imposta la regola automatica**

La copia di sicurezza automatica controlla anche la connessione, **Solo Wi-Fi** e la soglia di batteria integrata del 20% quando il dispositivo è scollegato. La soglia è una condizione di avvio: una copia in corso non viene sospesa solo perché la carica scende dal 20% al 19%.

## Passaggi

1. Apri l’app mobile, scegli lo spazio di lavoro desiderato e vai a **Impostazioni della copia**.
2. In **Quando salvare**, attiva **Solo durante la ricarica**. Lascia attivo **Copia di sicurezza automatica** se vuoi che le operazioni programmate inizino secondo questa regola.
3. Scollega l’alimentazione prima dell’avvio automatico e verifica che la copia non inizi. Il motivo indicato dalla regola è **waiting-for-charge**, mentre l’interfaccia della copia in corso mostra **Pausa: attesa del caricabatterie**.
4. Collega un caricabatterie riconosciuto e assicurati che la rete sia disponibile e che l’app abbia accesso alla libreria foto. Il sistema operativo decide quando eseguire la prossima operazione in background, quindi la ricarica non garantisce un avvio immediato.
5. Durante una copia automatica in corso con pochi elementi, scollega l’alimentazione. La gestione dei caricamenti passa a **Pausa: attesa del caricabatterie** e attende fino a cinque minuti; se l’alimentazione non torna, la copia termina regolarmente e le righe incomplete del registro restano disponibili per una copia futura.


**Eccezione per l’esecuzione manuale**

Se tocchi **Avvia la copia di sicurezza**, il vincolo di sola ricarica viene ignorato per quella copia e l’impostazione salvata non cambia. Usa la copia manuale quando vuoi continuare anche senza alimentazione. Potrebbe esserti proposta anche un’eccezione una tantum per usare i dati mobili con Solo Wi-Fi: leggi il messaggio prima di procedere.

L’arresto o la scadenza del tempo non cancella i contenuti originali non ancora copiati. Verifica i byte copiati in **File** prima di usare un’opzione di eliminazione dopo la copia o di rimuovere gli originali manualmente.

## Risultato previsto

Le copie automatiche iniziano solo secondo la regola di ricarica salvata; una copia interrotta mostra l’attesa del caricabatterie e termina dopo cinque minuti, mentre la copia manuale resta un’eccezione esplicita.

## Guide correlate

- [Configurare la copia di sicurezza mobile](/files/mobile-photo-backup)
- [Modificare le impostazioni di copia](/files/mobile-backup-settings)
