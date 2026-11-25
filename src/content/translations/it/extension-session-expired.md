---
{
  "articleId": "hc-extension-session-expired",
  "locale": "it",
  "revision": 1,
  "title": "Correggere una sessione browser scaduta di Save to dosya",
  "summary": "Accedi di nuovo se il rinnovo del token fallisce, ripristina la destinazione desiderata e riprova la riga Signed out esistente senza scartare le acquisizioni locali.",
  "category": "extension",
  "articleSlug": "extension-session-expired",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Esaminato localmente nel codice il 2026-10-14 rispetto a apps/extension/src/lib/api/client.ts, apps/extension/src/lib/auth/refresh.ts, apps/extension/src/lib/auth/sign-in.ts, apps/extension/src/lib/store/prefs.ts, apps/extension/src/entrypoints/popup/components/SignedOut.tsx e apps/web/src/pages/connect/extension.tsx. Il comportamento in produzione per una sessione browser scaduta di Save to dosya non è stato provato; questa revisione è in attesa di pubblicazione.",
  "related": [
    "hc-extension-reconnect",
    "hc-extension-permissions"
  ],
  "keywords": [
    "sessione estensione scaduta",
    "risoluzione problemi estensione browser",
    "aiuto dosya",
    "caricamento file browser"
  ],
  "sourceRevision": 6,
  "sourceHash": "9788e478399dbeb2c2bbe328ab6ea4a7b6b86c6c1a35b547f11ecec974c56477"
}
---
L’estensione riprova una richiesta dopo aver rinnovato un token di accesso scaduto. Se il rinnovo stesso viene rifiutato, i token salvati vengono cancellati e il popup torna a **Sign in with dosya**.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/extension-session-expired-help-workflow-2026-10-14.webp" data-light-href="/screenshots/extension-session-expired-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/extension-session-expired-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/extension-session-expired-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/extension-session-expired-help-workflow-2026-10-14.webp" alt="Quattro riquadri mostrano Signed out, la scelta di Sign in with dosya, il ripristino di Account e Saving to e il nuovo tentativo sulla riga originale." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Ripristina l’autenticazione senza scartare l’acquisizione non riuscita, poi usa Retry now sulla riga di coda esistente. <a class="workflow-map-full" href="/screenshots/extension-session-expired-help-workflow-2026-10-14.webp" data-light-href="/screenshots/extension-session-expired-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/extension-session-expired-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Procedura

1. Apri il popup e distingui la schermata disconnessa o una riga **Disconnesso** dagli stati temporanei come **Waiting for network**.
2. Scegli **Sign in with dosya**. Il browser apre il normale accesso dosya; password, passkey e verifiche a due fattori restano sulla pagina dosya.
3. In **Collega Salva su dosya per `<browser>`**, controlla le capacità elencate di salvataggio, creazione cartelle e condivisione di un singolo file, poi scegli **Consenti**.
4. Torna al popup e verifica email dell’account e destinazione **Saving to**. L’estensione non può eliminare, rinominare o spostare file né gestire impostazioni di account, team o fatturazione.
5. Trova la riga originale non riuscita e scegli **Retry now**. Un precedente errore **Disconnesso** non riprende automaticamente solo perché l’autenticazione è riuscita.
6. Apri la riga completata e verifica che punti a un solo file nella destinazione desiderata prima di cancellare altri dati locali.

<figure class="help-screenshot"><a href="/screenshots/extension-consent-2026-10-10.webp"><img src="/screenshots/extension-consent-2026-10-10.webp" alt="Pagina di autorizzazione Connect Save to dosya con Allow, Cancel e le capacità limitate dell’estensione." width="448" height="554" loading="lazy" decoding="async" /></a><figcaption>La normale autenticazione dosya termina prima dell’approvazione dell’autorizzazione limitata dell’estensione browser. <a href="/screenshots/extension-consent-2026-10-10.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

Il popup mostra account e destinazione desiderati e la riga originale non riuscita si completa dopo **Retry now**. Non occorrono una durata di scadenza inventata né un controllo **Ricollega** inesistente.

Evita di disconnetterti esplicitamente come ripristino diagnostico: vengono cancellati token, impostazioni della destinazione, cache, dati di accesso in attesa, righe in coda e blob acquisiti. I file caricati restano in dosya.

## Guide correlate

- [Riconnettere l’estensione browser](/extension/extension-reconnect)
- [Esaminare i permessi dell’estensione](/extension/extension-permissions)
