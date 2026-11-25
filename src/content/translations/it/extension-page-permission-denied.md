---
{
  "articleId": "hc-extension-page-permission-denied",
  "locale": "it",
  "revision": 1,
  "title": "Risolvere un permesso della pagina negato",
  "summary": "Distingui una pagina non supportata dagli host di immagini bloccati, controlla ogni origine nel banner dei permessi e riprova in sicurezza le righe non riuscite corrispondenti.",
  "category": "extension",
  "articleSlug": "extension-page-permission-denied",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Esaminato localmente nel codice il 2026-10-14 rispetto a apps/extension/src/lib/permissions.ts, apps/extension/src/lib/capture/capture.ts, apps/extension/src/entrypoints/page.content.ts, apps/extension/src/entrypoints/popup/components/PermissionBanner.tsx, apps/extension/src/entrypoints/background.ts e apps/extension/wxt.config.ts. Il comportamento in produzione per la risoluzione di un permesso della pagina negato non è stato provato; questa revisione è in attesa di pubblicazione.",
  "related": [
    "hc-extension-reconnect",
    "hc-extension-permissions"
  ],
  "keywords": [
    "estensione permesso pagina negato",
    "risoluzione problemi estensione browser",
    "aiuto dosya",
    "caricamento file browser"
  ],
  "sourceRevision": 5,
  "sourceHash": "04326dc9061845992692949a72280339dd169a5510dbbe2bad4d57259afeb918"
}
---
L’errore di acquisizione della pagina e l’accesso bloccato alle immagini sono diversi. Solo il flusso delle immagini HTTP o HTTPS bloccate offre una richiesta di permesso per l’origine.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/extension-page-permission-denied-help-workflow-2026-10-14.webp" data-light-href="/screenshots/extension-page-permission-denied-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/extension-page-permission-denied-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/extension-page-permission-denied-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/extension-page-permission-denied-help-workflow-2026-10-14.webp" alt="Quattro riquadri mostrano la lettura dell’errore, il controllo di ogni host bloccato nel banner, l’autorizzazione dell’elenco completo e la verifica delle immagini riprovate." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Distingui le pagine non supportate dalle immagini bloccate, poi controlla l’elenco completo degli host prima che il popup richieda insieme tutte le origini HTTP mostrate. <a class="workflow-map-full" href="/screenshots/extension-page-permission-denied-help-workflow-2026-10-14.webp" data-light-href="/screenshots/extension-page-permission-denied-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/extension-page-permission-denied-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Procedura

1. Leggi la riga non riuscita o la notifica. **This page cannot be captured** indica che il browser corrente o la pagina interna non possono fornire contenuti all’estensione.
2. Per quel messaggio relativo a una pagina limitata, passa a una normale pagina HTTP o HTTPS se appropriato. Cambiare le impostazioni generali di accesso ai siti non rende acquisibili le pagine proprie del browser.
3. Se il salvataggio di un’immagine con il tasto destro è bloccato, riapri il popup e cerca **A site blocked saving an image. Allow dosya to read images from `<hosts>`?** Il banner può indicare più host salvati separati da virgole.
4. Verifica che ogni host mostrato appartenga a un’immagine che volevi salvare. **Consenti** richiede tutte le origini attualmente indicate nel banner con un’unica operazione di autorizzazione del browser; **Non ora** chiude l’intero elenco salvato e lascia non riuscite le relative righe.
5. Dopo aver concesso il permesso, lascia che l’estensione riprovi le righe bloccate le cui origini delle immagini corrispondono all’elenco approvato. Non ricaricare la pagina né concedere manualmente l’accesso a tutti i siti, a meno che il browser non lo richieda esplicitamente per il recupero.
6. Apri la riga completata risultante e verifica l’immagine prevista. Un URL `data:`, `blob:` o dell’estensione non può ricevere questa richiesta di permesso per l’origine HTTP.

<figure class="help-screenshot"><a href="/screenshots/extension-consent-2026-10-10.webp"><img src="/screenshots/extension-consent-2026-10-10.webp" alt="Schermata di autorizzazione dell’estensione dosya con funzioni di salvataggio e azioni sull’account escluse." width="448" height="554" loading="lazy" decoding="async" /></a><figcaption>L’autorizzazione dell’account è separata dal permesso facoltativo per l’origine del sito richiesto dopo un tentativo bloccato di recuperare un’immagine. <a href="/screenshots/extension-consent-2026-10-10.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

L’elenco di origini HTTP(S) mostrato viene richiesto solo dopo che l’utente sceglie **Consenti** e le righe corrispondenti possono essere riprovate. Una pagina browser non supportata resta identificata da **This page cannot be captured**.

L’estensione installata ha già `activeTab`, scripting e accesso agli host API e app dosya. L’accesso facoltativo a tutti i siti non viene richiesto durante l’installazione.

## Guide correlate

- [Riconnettere l’estensione browser](/extension/extension-reconnect)
- [Esaminare i permessi dell’estensione](/extension/extension-permissions)
