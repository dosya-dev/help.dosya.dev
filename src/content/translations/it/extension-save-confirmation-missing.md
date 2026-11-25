---
{
  "articleId": "hc-extension-save-confirmation-missing",
  "locale": "it",
  "revision": 1,
  "title": "Verificare un salvataggio dell’estensione senza conferma",
  "summary": "Usa Recent saves se manca una notifica, leggi lo stato esatto della coda e riprova la riga di salvataggio esistente senza creare un’altra acquisizione.",
  "category": "extension",
  "articleSlug": "extension-save-confirmation-missing",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Esaminato localmente nel codice il 2026-10-14 rispetto a apps/extension/src/entrypoints/popup/components/RecentSaves.tsx, apps/extension/src/entrypoints/popup/state.ts, apps/extension/src/lib/upload/one-shot.ts, apps/extension/src/lib/queue/runner.ts, apps/extension/src/lib/background/handlers.ts e apps/extension/src/entrypoints/background.ts. Il comportamento in produzione per la verifica di un salvataggio senza conferma non è stato provato; questa revisione è in attesa di pubblicazione.",
  "related": [
    "hc-extension-reconnect",
    "hc-extension-permissions"
  ],
  "keywords": [
    "conferma salvataggio estensione mancante",
    "risoluzione problemi estensione browser",
    "aiuto dosya",
    "caricamento file browser"
  ],
  "sourceRevision": 5,
  "sourceHash": "ebbb33fb36f9995721a42a8a20a3aebc65b8e1add16e0c727d6ddc7b3b14b86d"
}
---
Una notifica di sistema mancante non significa che il salvataggio sia fallito. Safari non ha un’API di notifica per le estensioni e altri browser possono sopprimere le notifiche mentre la conferma del caricamento resta in **Recent saves**.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/extension-save-confirmation-missing-help-workflow-2026-10-14.webp" data-light-href="/screenshots/extension-save-confirmation-missing-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/extension-save-confirmation-missing-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/extension-save-confirmation-missing-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/extension-save-confirmation-missing-help-workflow-2026-10-14.webp" alt="Quattro riquadri mostrano la ricerca del nome generato, la lettura dello stato in coda, il nuovo tentativo sulla riga esistente e l’apertura dell’ID del file completato." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Usa Recent saves come conferma quando manca una notifica e riprova il caricamento registrato invece di acquisire di nuovo la pagina. <a class="workflow-map-full" href="/screenshots/extension-save-confirmation-missing-help-workflow-2026-10-14.webp" data-light-href="/screenshots/extension-save-confirmation-missing-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/extension-save-confirmation-missing-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Procedura

1. Apri il popup e cerca il nome generato in **Recent saves** invece di un nome inserito dall’utente; l’estensione non consente di nominare il file prima del salvataggio.
2. Attendi mentre la riga mostra **Waiting for network**, **Rate limited** o **Finishing an earlier attempt**. Il popup aggiorna lo stato della coda circa ogni due secondi.
3. Se la riga mostra **Disconnesso**, accedi di nuovo e torna alla riga. Se indica **Capture is gone**, i byte salvati non sono più disponibili e l’operazione non può terminare.
4. Per un errore di caricamento riprovabile, scegli **Retry now** una volta affinché l’elemento mantenga la propria identità di idempotenza. Un nuovo tentativo per permesso negato su un’immagine riacquisisce la fonte e sostituisce la riga non riuscita; ripetere personalmente l’azione sulla pagina crea sempre un elemento separato.
5. Quando appare il segno di completamento, apri il corpo della riga. La riga apre direttamente `app.dosya.dev/files?view=<fileId>`.
6. Verifica file e destinazione esatti in dosya. Considera attendibile la riga del popup se non è apparsa la notifica del sistema operativo **Salvato in dosya**.

<figure class="help-screenshot"><a href="/screenshots/extension-consent-2026-10-10.webp"><img src="/screenshots/extension-consent-2026-10-10.webp" alt="Pagina di autorizzazione dell’estensione dosya, usata quando lo stato Signed out richiede un nuovo accesso." width="448" height="554" loading="lazy" decoding="async" /></a><figcaption>Dopo l’accesso, torna alla riga non riuscita esistente e scegli Retry now invece di acquisire di nuovo. <a href="/screenshots/extension-consent-2026-10-10.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

La riga originale della coda apre un file completato oppure mostra un motivo definitivo specifico. Una notifica soppressa, soprattutto su Safari, non causa più una seconda acquisizione inutile.

Il popup mostra solo le dieci righe locali più recenti. Le conferme più vecchie possono ancora esistere in dosya anche quando non compaiono più in questo elenco.

## Guide correlate

- [Riconnettere l’estensione browser](/extension/extension-reconnect)
- [Esaminare i permessi dell’estensione](/extension/extension-permissions)
