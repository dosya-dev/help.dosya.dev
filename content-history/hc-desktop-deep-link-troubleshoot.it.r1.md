---
{
  "articleId": "hc-desktop-deep-link-troubleshoot",
  "locale": "it",
  "revision": 1,
  "title": "Risolvere i problemi di un link a una destinazione nell’app desktop",
  "summary": "Diagnostica i link dosya per autenticazione e cartelle di sincronizzazione su macOS, Windows e Linux, rifiutando destinazioni non supportate, scadute o non sicure.",
  "category": "desktop",
  "articleSlug": "desktop-deep-link-troubleshoot",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Esaminati localmente apps/desktop/src/main/deep-link.ts, apps/desktop/src/main/deep-link-path.ts, apps/desktop/src/main/index.ts, apps/desktop/build/installer.nsh e apps/desktop/tests/e2e/deep-link-protocol.spec.ts. I ritorni OAuth e la registrazione del protocollo nel sistema operativo in produzione non sono stati provati.",
  "related": [
    "hc-desktop-system-tray",
    "hc-desktop-check-updates"
  ],
  "keywords": [
    "risolvere problemi link a destinazione interna desktop",
    "navigazione e notifiche desktop",
    "assistenza dosya",
    "spazio di archiviazione cloud desktop"
  ],
  "sourceRevision": 6,
  "sourceHash": "33c143526e88f88c16fab0c7462e0bd5972a78b69949bb8076dd8a5c5492ab75"
}
---
Usa il link canonico `dosya://auth/callback` per l’autenticazione e `dosya://sync?path=…` per una cartella di sincronizzazione locale. Le destinazioni non supportate non hanno un’alternativa nel browser: identifica prima il link con problemi.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-deep-link-troubleshoot-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-deep-link-troubleshoot-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-deep-link-troubleshoot-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-deep-link-troubleshoot-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-deep-link-troubleshoot-help-workflow-2026-10-14.webp" alt="Quattro riquadri: classificare il link, riprovare la consegna del sistema all’app installata, riavviare un ritorno scaduto e convalidare un percorso assoluto sicuro di sincronizzazione." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Distingui la consegna del protocollo dallo stato di autenticazione monouso e dalla convalida rigorosa del percorso di sincronizzazione. <a class="workflow-map-full" href="/screenshots/desktop-deep-link-troubleshoot-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-deep-link-troubleshoot-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-deep-link-troubleshoot-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

**Prima di iniziare**

- Mantieni privato il link completo: un ritorno di autenticazione può contenere un token.
- Verifica che dosya sia installato. Per l’attività di sincronizzazione serve accedere; il ritorno di autenticazione fa invece parte dell’accesso stesso.

## Procedura

1. Confronta il link con le forme canoniche `dosya://auth/callback?token=…&state=…` e `dosya://sync?path=…`. Il client gestisce destinazioni di autenticazione e sincronizzazione; usa queste forme documentate quando crei o riprovi un link.
2. Se non si avvia nulla, avvia dosya una volta e riprova. Le versioni installate registrano lo schema; Windows ripara anche la registrazione del client di protocollo all’avvio, mentre macOS usa `open-url` e Windows/Linux ricevono argomenti URL.
3. Per un ritorno di autenticazione, riavvia la procedura di accesso invece di riutilizzare un vecchio URL. Il ritorno richiede il parametro `state` monouso in attesa; uno stato mancante o non corrispondente viene rifiutato.
4. Dopo un ritorno valido, verifica che il client raggiunga la panoramica autenticata. Il cookie di sessione risultante viene impostato per 30 giorni; non incollare il token di ritorno in una segnalazione.
5. Per un link di sincronizzazione, verifica che `path` indichi una directory assoluta esistente. Il valore decodificato non deve superare 1.000 caratteri né contenere caratteri di controllo, NUL o segmenti `..`.
6. Riprova il link di sincronizzazione verificato e conferma che dosya apra `/sync?localPath=…`. I link all’avvio a freddo attendono il renderer. Se una destinazione non è supportata o è malformata, non c’è reindirizzamento alternativo al browser.

<figure class="help-screenshot"><a href="/screenshots/desktop-app-overview-2026-10-13.webp"><img src="/screenshots/desktop-app-overview-2026-10-13.webp" alt="Panoramica desktop dosya raggiunta dopo un ritorno di autenticazione valido o prima di aprire un link supportato a una cartella di sincronizzazione." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Usa lo stato autenticato risultante nell’app, non la scheda del browser, per verificare un link personalizzato supportato. <a href="/screenshots/desktop-app-overview-2026-10-13.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

Un ritorno valido completa l’accesso in attesa; un link di sincronizzazione valido apre la pagina Sync con la directory locale verificata. Una codifica ripetuta del percorso viene decodificata al massimo cinque volte prima del rifiuto.

Se il sistema operativo apre un altro programma o non fa nulla dopo che dosya è stato avviato una volta, ripara o reinstalla il client installabile per quel sistema operativo; non esiste nell’app una procedura di recupero “apri nel browser”.

## Guide correlate

- [Usare l’area di notifica desktop](/desktop/desktop-system-tray)
- [Verificare gli aggiornamenti desktop](/desktop/desktop-check-updates)
