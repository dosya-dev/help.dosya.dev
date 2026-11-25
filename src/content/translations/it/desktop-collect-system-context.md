---
{
  "articleId": "hc-desktop-collect-system-context",
  "locale": "it",
  "revision": 1,
  "title": "Raccogliere versione desktop e informazioni di sistema",
  "summary": "Raccogli versione dosya, canale, sistema, spazio di lavoro, riepilogo della sincronizzazione, riferimento dell’errore e ora dell’evento senza allegare dati privati inutili.",
  "category": "desktop",
  "articleSlug": "desktop-collect-system-context",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Esaminati localmente apps/desktop/src/renderer/pages/AboutPage.tsx, apps/desktop/src/renderer/lib/about-info.ts, apps/desktop/src/main/ipc.ts, apps/desktop/src/main/bug-report.ts e apps/desktop/src/renderer/lib/bug-report.ts. Nessuna segnalazione è stata trasmessa al servizio di assistenza in produzione.",
  "related": [
    "hc-desktop-sync-issues",
    "hc-desktop-problem-report"
  ],
  "keywords": [
    "raccogliere informazioni sistema desktop",
    "dettagli diagnostica e recupero desktop",
    "assistenza dosya",
    "spazio di archiviazione cloud desktop"
  ],
  "sourceRevision": 6,
  "sourceHash": "c34f7859a03a546570f173516996a8b320d2abefa9528d447c8a70e042ec7381"
}
---
Una registrazione utile del problema desktop identifica versione e macchina senza copiare il contenuto dei file. **Info dosya** fornisce un riepilogo riutilizzabile del client; la diagnostica di Report Problem aggiunge nome del sistema operativo e versione del kernel, ID dello spazio di lavoro, pagina ed errore acquisito.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-collect-system-context-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-collect-system-context-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-collect-system-context-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-collect-system-context-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-collect-system-context-help-workflow-2026-10-14.webp" alt="Quattro riquadri: annotare i dettagli di About dosya, usare Copy Details, esaminare Diagnostics e rimuovere informazioni inutili prima della condivisione." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Combina il blocco stabile delle informazioni con la diagnostica del problema, poi rimuovi dettagli dell’account o segreti che la sostituzione automatica dei percorsi non garantisce di eliminare. <a class="workflow-map-full" href="/screenshots/desktop-collect-system-context-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-collect-system-context-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-collect-system-context-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

**Prima di iniziare**

- Resta collegato all’account interessato e mantieni selezionato lo spazio di lavoro pertinente.
- Riproduci il problema una volta se non rischi di sovrascrivere dati, poi annota subito l’ora locale.

## Procedura

1. Apri **Info dosya** e annota `Version`, **Canale**, **Sistema** e **Motore**. **Sistema** include nome riconoscibile del sistema operativo, versione del kernel e architettura.
2. Scegli **Copia dettagli** e attendi che il pulsante mostri **Copiato**. La conferma dura 1,5 secondi e il blocco copiato include anche informazioni su account e sincronizzazione, se disponibili.
3. Apri **Aiuto → Segnala un problema…** o premi `Cmd/Ctrl+Shift+B`. Non inviare ancora; esamina prima la scheda Diagnostica.
4. Annota le righe **App**, **Sistema**, **Spazio di lavoro**, **Pagina**, **Riferimento errore**, **Errore** e **Sincronizzazione** che compaiono. Il valore **Sistema** della diagnostica include nome riconoscibile del sistema operativo e versione del kernel.
5. Aggiungi l’ora dell’evento e l’azione esatta che ha preceduto il problema. La diagnostica registra `captured_at` in secondi Unix, ma la scheda non sostituisce la cronologia dell’utente.
6. Copia nella conversazione con l’assistenza solo le informazioni necessarie. I percorsi comuni delle cartelle personali sono sostituiti con `<path>` e ogni stringa diagnostica è limitata a 300 caratteri, ma non è garantita la rimozione di tutti i segreti.

<figure class="help-screenshot"><a href="/screenshots/desktop-sync-activity-verified-2026-10-11.webp"><img src="/screenshots/desktop-sync-activity-verified-2026-10-11.webp" alt="Vista attività di sincronizzazione desktop per annotare l’ora dell’evento e il contesto corrente intorno al problema segnalato." width="1100" height="800" loading="lazy" decoding="async" /></a><figcaption>Usa lo stato di sincronizzazione visibile e l’ora locale dell’evento per contestualizzare i dettagli copiati dalle informazioni e dalla diagnostica. <a href="/screenshots/desktop-sync-activity-verified-2026-10-11.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

La registrazione distingue i dati della versione da quelli del problema: le informazioni indicano client e canale installati, mentre la diagnostica fornisce dettagli del sistema operativo, ID dello spazio attivo, percorso, riepilogo della sincronizzazione ed errore acquisito.

Se una riga manca, non inventarla. **Spazio di lavoro** richiede uno spazio di lavoro attivo e i campi di errore compaiono solo se la finestra è stata aperta con il relativo contesto.

## Guide correlate

- [Risolvere i problemi di sincronizzazione desktop](/desktop/sync-issues)
- [Creare una segnalazione di problema desktop](/desktop/desktop-problem-report)
