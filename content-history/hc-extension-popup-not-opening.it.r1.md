---
{
  "articleId": "hc-extension-popup-not-opening",
  "locale": "it",
  "revision": 1,
  "title": "Correggere un popup dell’estensione che non si apre",
  "summary": "Ripristina il popup Save to dosya con controlli specifici per il browser, proteggendo le acquisizioni locali non ancora caricate completamente.",
  "category": "extension",
  "articleSlug": "extension-popup-not-opening",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Esaminato localmente nel codice il 2026-10-14 rispetto a src/lib/extension-stores.ts, apps/extension/README.md, apps/extension/wxt.config.ts, apps/extension/src/entrypoints/popup/App.tsx e apps/extension/src/lib/auth/sign-in.ts. Il comportamento in produzione per un popup dell’estensione che non si apre non è stato provato; questa revisione è in attesa di pubblicazione.",
  "related": [
    "hc-extension-reconnect",
    "hc-extension-permissions"
  ],
  "keywords": [
    "popup estensione non si apre",
    "risoluzione problemi estensione browser",
    "aiuto dosya",
    "caricamento file browser"
  ],
  "sourceRevision": 5,
  "sourceHash": "9d4337cd7126a3af71c4264dc82bfdb77b141ec60c5e403a40e94f8a934a01e5"
}
---
Un popup che non viene mai visualizzato non può mostrare una diagnosi dosya. Controlla prima il browser per cui è installata l’estensione e il profilo, e proteggi le acquisizioni locali non completate prima di reimpostare l’estensione.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/extension-popup-not-opening-help-workflow-2026-10-14.webp" data-light-href="/screenshots/extension-popup-not-opening-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/extension-popup-not-opening-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/extension-popup-not-opening-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/extension-popup-not-opening-help-workflow-2026-10-14.webp" alt="Quattro riquadri mostrano la verifica del profilo browser, l’attivazione e il fissaggio dell’estensione, i requisiti Safari e la protezione delle acquisizioni in coda prima del ripristino." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Ripristina il popup con i controlli specifici del browser e annota il contesto prima di un ripristino che rimuoverebbe le acquisizioni locali. <a class="workflow-map-full" href="/screenshots/extension-popup-not-opening-help-workflow-2026-10-14.webp" data-light-href="/screenshots/extension-popup-not-opening-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/extension-popup-not-opening-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Procedura

1. Verifica che il profilo browser attivo contenga **Salva su dosya** versione 0.1.3 dalla rispettiva pagina pubblicata per Chrome, Edge, Firefox o Safari.
2. In Chrome apri il menu delle estensioni nella barra degli strumenti, attiva l’estensione e fissala; in Edge attivala in Estensioni e fissa l’icona sulla barra.
3. In Firefox usa la versione 140 o successiva, attiva il componente aggiuntivo e fissalo. Chrome ed Edge non hanno una versione minima dichiarata localmente.
4. Su Safari usa macOS 13 o successivo, apri una volta l’app contenitore installata e poi attiva **Salva su dosya** in Impostazioni Safari → Estensioni.
5. Torna a una scheda ordinaria e scegli l’icona nella barra degli strumenti. Un’installazione funzionante apre il popup configurato da 360 × 560 con **Salva su dosya** in alto.
6. Se ancora non appare, annota browser, versione e profilo prima di disattivare o reinstallare. Evita un ripristino se il badge o il popup precedente indicavano salvataggi non completati.

<figure class="help-screenshot"><a href="/screenshots/extension-consent-2026-10-10.webp"><img src="/screenshots/extension-consent-2026-10-10.webp" alt="Pagina di connessione dosya mostrata dopo che l’estensione browser apre correttamente il flusso di accesso." width="448" height="554" loading="lazy" decoding="async" /></a><figcaption>Raggiungere la pagina di connessione dimostra che l’estensione installata può aprire il flusso di autorizzazione supportato. <a href="/screenshots/extension-consent-2026-10-10.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

L’azione nella barra degli strumenti apre il popup nel profilo desiderato. L’attivazione nel browser o i requisiti della piattaforma spiegano i problemi senza inventare un errore nel popup che non potrebbe essere mostrato.

La disconnessione cancella le righe in coda locali e i blob acquisiti. I file dosya già completati restano disponibili nell’app web.

## Guide correlate

- [Riconnettere l’estensione browser](/extension/extension-reconnect)
- [Esaminare i permessi dell’estensione](/extension/extension-permissions)
