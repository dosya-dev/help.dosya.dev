---
{
  "articleId": "hc-desktop-find-installed-version",
  "locale": "it",
  "revision": 1,
  "title": "Trovare la versione desktop dosya installata",
  "summary": "Trova la versione desktop esatta di dosya, canale di distribuzione, architettura del sistema, versioni dei motori, account connesso e riepilogo corrente della sincronizzazione.",
  "category": "desktop",
  "articleSlug": "desktop-find-installed-version",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Verificato nel codice locale in apps/desktop/src/renderer/pages/AboutPage.tsx, apps/desktop/src/renderer/lib/about-info.ts, apps/desktop/src/main/about-window.ts e apps/desktop/src/main/menu-template.ts. I pacchetti desktop pubblicati non sono stati avviati in produzione.",
  "related": [
    "hc-desktop-install",
    "hc-desktop-check-updates"
  ],
  "keywords": [
    "trovare versione desktop installata",
    "dettagli ciclo di vita app desktop",
    "assistenza dosya",
    "spazio di archiviazione cloud desktop"
  ],
  "sourceRevision": 5,
  "sourceHash": "5c0c19c101223a82fa57786f36a1b582ea2c0dfd51eee5292fa0ee8f7ceb30f6"
}
---
**Info dosya** è la vista di riferimento nell’app per il client in esecuzione. Distingue la versione dell’applicazione dal canale di distribuzione e offre un blocco copiabile per l’assistenza.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-find-installed-version-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-find-installed-version-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-find-installed-version-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-find-installed-version-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-find-installed-version-help-workflow-2026-10-14.webp" alt="Quattro riquadri: aprire About dosya, leggere Version, identificare Channel e confermare Copy Details con Copied." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Usa About dosya per identificare l’eseguibile e chi gestisce gli aggiornamenti, poi copia privatamente il blocco per l’assistenza. <a class="workflow-map-full" href="/screenshots/desktop-find-installed-version-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-find-installed-version-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-find-installed-version-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

**Prima di iniziare**

- Apri il client desktop in esecuzione di cui ti serve la versione; non affidarti al nome di un programma di installazione o a un vecchio download.
- Questa verifica è locale e non richiede un ruolo nello spazio, verificare aggiornamenti o modifiche in produzione.

## Procedura

1. Apri il menu dell’applicazione e scegli **Info dosya**. Il pannello dedicato misura 400 per 540 pixel e si apre sopra la finestra principale se presente.
2. Leggi la prima riga, `Version _version_`. Il valore identifica l’eseguibile attualmente in esecuzione, anche dopo un aggiornamento completato.
3. Leggi **Canale**: **Download diretto**, **Mac App Store**, **Microsoft Store** o **Snap Store**. La riga fa parte dei dati caricati nelle informazioni, non è una dicitura facoltativa della versione.
4. Annota **Sistema**, che riporta piattaforma e architettura CPU, e **Motore**, che riporta le versioni Electron e Chromium. Usa la diagnostica di segnalazione problemi se l’assistenza richiede la versione del kernel del sistema operativo.
5. Controlla **Accesso come** e **Sincronizzazione** per associare la versione alla sessione osservata. La sincronizzazione può riportare **Nessuna**, **In pausa**, errori, sincronizzazione attiva, file non sincronizzati o **Tutto sincronizzato**.
6. Scegli **Copia dettagli**. Verifica che **Copiato** compaia per 1,5 secondi, poi incolla il blocco in una nota privata o in una segnalazione e rimuovi i dettagli dell’account non necessari.

<figure class="help-screenshot"><a href="/screenshots/desktop-app-overview-2026-10-13.webp"><img src="/screenshots/desktop-app-overview-2026-10-13.webp" alt="Panoramica desktop dosya dietro il pannello About del client installato da identificare." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Apri le informazioni dal client in esecuzione, così la versione registrata appartiene all’eseguibile attualmente in uso. <a href="/screenshots/desktop-app-overview-2026-10-13.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

Il blocco copiato identifica versione dosya in esecuzione, canale, architettura del sistema, motori, account e riepilogo della sincronizzazione. Una riga facoltativa **Posizione nel Finder** può indicare anche la posizione dell’app macOS.

Se le informazioni non si caricano, annota ciò che resta visibile e usa **Aiuto → Segnala un problema…** per la diagnostica; non sostituire la versione dell’eseguibile attivo con quella di un programma di installazione scaricato.

## Guide correlate

- [Installare l’app desktop e accedere](/desktop/install-and-sign-in)
- [Verificare gli aggiornamenti desktop](/desktop/desktop-check-updates)
