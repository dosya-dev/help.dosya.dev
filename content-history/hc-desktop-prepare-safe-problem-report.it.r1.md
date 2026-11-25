---
{
  "articleId": "hc-desktop-prepare-safe-problem-report",
  "locale": "it",
  "revision": 1,
  "title": "Preparare una segnalazione desktop sicura",
  "summary": "Prepara una segnalazione utile per dosya desktop controllando screenshot, diagnostica, nomi nei registri recenti, lunghezza del testo ed esposizione di dati sensibili.",
  "category": "desktop",
  "articleSlug": "desktop-prepare-safe-problem-report",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Esaminati localmente apps/desktop/src/renderer/components/ReportProblemDialog.tsx, apps/desktop/src/renderer/components/ReportProblemDialog.test.tsx, apps/desktop/src/renderer/lib/bug-report.ts, apps/desktop/src/main/bug-report.ts e apps/desktop/src/main/bug-report.test.ts. Il servizio di assistenza in produzione non ha ricevuto richieste.",
  "related": [
    "hc-desktop-sync-issues",
    "hc-desktop-problem-report"
  ],
  "keywords": [
    "preparare segnalazione desktop sicura",
    "diagnostica e recupero desktop",
    "assistenza dosya",
    "spazio di archiviazione cloud desktop"
  ],
  "sourceRevision": 5,
  "sourceHash": "f647628b48405173cbc82b3da66fa733510615be015beb6359a4174fda150ef8"
}
---
Il modulo desktop invia una richiesta di assistenza autenticata. Screenshot e diagnostica sono inizialmente attivi; il registro recente richiede una scelta esplicita perché può rivelare nomi di file nelle cartelle sincronizzate.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-prepare-safe-problem-report-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-prepare-safe-problem-report-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-prepare-safe-problem-report-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-prepare-safe-problem-report-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-prepare-safe-problem-report-help-workflow-2026-10-14.webp" alt="Quattro riquadri: aprire Report a bug, descrivere un problema riproducibile, esaminare Diagnostics attiva e decidere se includere il registro recente con nomi di file." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Descrivi il problema riproducibile ed esamina ogni fonte di informazioni prima di inviare la richiesta legata all’account. <a class="workflow-map-full" href="/screenshots/desktop-prepare-safe-problem-report-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-prepare-safe-problem-report-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-prepare-safe-problem-report-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

**Prima di iniziare**

- Accedi prima. Altrimenti la finestra chiede di accedere e riaprire **Aiuto → Segnala un problema…**.
- Disponi la finestra in modo che il contenuto visibile sia sicuro prima dell’invio: lo screenshot viene acquisito al momento dell’invio e non ha anteprima.

## Procedura

1. Apri **Aiuto → Segnala un problema…** o premi `Cmd/Ctrl+Shift+B`. La finestra si intitola **Segnala un bug** e crea una richiesta legata all’account.
2. In **Cosa non ha funzionato? Cosa ti aspettavi?**, descrivi la sequenza riproducibile minima, il comportamento previsto ed effettivo e l’ora approssimativa. Se il testo è vuoto, **Invia** rimane disabilitato.
3. Controlla **Allega uno screenshot di questa finestra**, attivo per impostazione predefinita. Nascondi nomi o contenuti non pertinenti prima dell’invio. L’immagine viene acquisita solo dopo aver premuto **Invia**.
4. Esamina le righe di **Diagnostica** attiva: **App**, **Sistema**, **Spazio di lavoro**, **Pagina**, **Riferimento errore**, **Errore** e **Sincronizzazione** compaiono quando i valori esistono. Deseleziona **Includi** se non servono.
5. Lascia disattivato **Includi il registro recente (ultime 200 righe)**, a meno che non serva all’assistenza. Il lettore acquisisce al massimo 64 KiB dalla fine del registro e le righe possono contenere nomi di file sincronizzati.
6. Scegli **Invia**. Il testo inserito e il registro facoltativo insieme sono limitati a 9.500 caratteri. Se lo screenshot supera 4.500.000 byte o non può essere acquisito, viene escluso e la richiesta viene comunque inviata.

<figure class="help-screenshot"><a href="/screenshots/desktop-sync-activity-verified-2026-10-11.webp"><img src="/screenshots/desktop-sync-activity-verified-2026-10-11.webp" alt="Vista attività di sincronizzazione desktop per raccogliere solo tempi ed errori necessari a una segnalazione sicura." width="1100" height="800" loading="lazy" decoding="async" /></a><figcaption>Raccogli una riproduzione minima e i tempi pertinenti prima di aprire il modulo; evita dettagli di file non correlati. <a href="/screenshots/desktop-sync-activity-verified-2026-10-11.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

Se l’invio riesce, compare **Inviato** e viene indicato che le risposte arrivano all’email dell’account. Se disponibili, vengono mostrati i primi otto caratteri dell’ID della richiesta. **Screenshot ignorato** spiega se l’acquisizione è fallita o l’immagine era troppo grande.

In caso di **Segnalazione non inviata**, mantieni aperta la finestra, controlla la descrizione restituita e riprova più tardi. I percorsi comuni delle cartelle personali vengono oscurati nella diagnostica, ma il filtro non garantisce la rimozione di ogni segreto da testo, screenshot o registri.

## Guide correlate

- [Risolvere i problemi di sincronizzazione desktop](/desktop/sync-issues)
- [Creare una segnalazione di problema desktop](/desktop/desktop-problem-report)
