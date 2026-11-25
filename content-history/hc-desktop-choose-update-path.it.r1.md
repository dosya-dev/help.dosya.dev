---
{
  "articleId": "hc-desktop-choose-update-path",
  "locale": "it",
  "revision": 1,
  "title": "Scegliere la procedura di aggiornamento desktop corretta",
  "summary": "Abbina il canale desktop dosya installato alla procedura diretta, Microsoft Store, Mac App Store, Snap o Linux AppImage senza mescolare le origini.",
  "category": "desktop",
  "articleSlug": "desktop-choose-update-path",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Verificati localmente apps/desktop/src/main/distribution.ts, apps/desktop/src/main/updater.ts, apps/desktop/src/main/update-install.ts, apps/desktop/src/renderer/pages/ProfilePage.tsx, apps/desktop/src/renderer/pages/AboutPage.tsx, apps/desktop/src/renderer/lib/about-info.ts, apps/desktop/src/renderer/lib/store-surfaces.ts e apps/desktop/src/main/menu-template.ts. Esaminati i comandi di aggiornamento diretto in Profile → About, le azioni degli store in About dosya, il comportamento di Snap, il controllo prima dell’uscita e le procedure specifiche per piattaforma. Pagine degli store, feed di aggiornamento live e programmi di installazione in produzione non sono stati aperti.",
  "related": [
    "hc-desktop-install",
    "hc-desktop-check-updates"
  ],
  "keywords": [
    "scegliere procedura aggiornamento desktop",
    "dettagli ciclo di vita app desktop",
    "assistenza dosya",
    "spazio di archiviazione cloud desktop"
  ],
  "sourceRevision": 7,
  "sourceHash": "0bdc90ef1551c5206957cf7f1d80f3ec3bed671a7dc3c0066b1a85d7378a30e2"
}
---
dosya sceglie la procedura di aggiornamento in base alla distribuzione installata. Leggi prima **Canale** in **Info dosya**: le versioni dirette possono usare l’aggiornamento dosya, quelle Microsoft Store e Mac App Store usano i rispettivi store e Snap usa il proprio ambiente di installazione.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-choose-update-path-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-choose-update-path-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-choose-update-path-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-choose-update-path-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-choose-update-path-help-workflow-2026-10-14.webp" alt="Quattro riquadri: leggere Version e Channel in About dosya, controllare una versione Direct download, sostituire un’AppImage Linux e aprire lo store richiesto." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Leggi prima il canale installato, poi usa la procedura corrispondente: diretta, AppImage o gestita dallo store. <a class="workflow-map-full" href="/screenshots/desktop-choose-update-path-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-choose-update-path-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-choose-update-path-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

**Prima di iniziare**

- Apri **Info dosya** e leggi **Canale**. Il valore è **Download diretto**, **Microsoft Store**, **Mac App Store** o **Snap Store**.
- Salva il lavoro non salvato prima di ogni riavvio per installazione diretta su Windows o macOS. Per controllare o aggiornare il client desktop non serve un ruolo nello spazio di lavoro né un piano a pagamento.

## Procedura

1. Apri **Info dosya** dal menu dell’applicazione e annota **Versione** e **Canale**. Identificano la distribuzione installata, non lo spazio di lavoro o l’account.
2. Per **Download diretto**, apri **Profilo → Informazioni** e scegli **Cerca aggiornamenti**. Attendi il controllo e il download dell’aggiornamento.
3. Nelle versioni dirette Windows o macOS, salva il lavoro nell’editor, poi scegli **Installa e riavvia** e segui la conferma sul lavoro non salvato. L’app si chiude e si riapre al termine dell’installazione.
4. Per un’AppImage Linux scaricata direttamente, scegli **Mostra file scaricato** quando l’aggiornamento è pronto. Sostituisci manualmente la vecchia AppImage, conserva il permesso di esecuzione e avvia la nuova.
5. Per **Microsoft Store** o **Mac App Store**, usa **Info dosya** e scegli **Open Microsoft Store** o **Open Mac App Store**. Lo store gestisce la propria versione; Profilo → Informazioni nasconde i comandi di aggiornamento diretto.
6. Per **Snap Store**, esegui `snap refresh dosya` nell’ambiente di installazione Snap. Snap non ha un’azione di aggiornamento nell’app.

<figure class="help-screenshot"><a href="/screenshots/desktop-app-overview-2026-10-13.webp"><img src="/screenshots/desktop-app-overview-2026-10-13.webp" alt="Panoramica desktop dosya usata dopo l’aggiornamento per verificare la riapertura di account e spazio di lavoro previsti." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Dopo l’aggiornamento specifico del canale, riapri dosya e verifica che il client torni a uno spazio di lavoro utilizzabile. <a href="/screenshots/desktop-app-overview-2026-10-13.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

**Canale** in **Info dosya** identifica la distribuzione installata. Le versioni dirette Windows e macOS si riaprono aggiornate, Linux esegue l’AppImage sostitutiva e ogni store riporta il proprio risultato.

Se il comando previsto manca, controlla sia **Info dosya** sia **Profilo → Informazioni**. Le versioni Microsoft Store e Mac App Store mostrano i pulsanti dello store in **Info dosya**, mentre **Profilo** nasconde l’aggiornamento diretto. Snap non ha un’azione di aggiornamento nell’app.

## Guide correlate

- [Installare l’app desktop e accedere](/desktop/install-and-sign-in)
- [Verificare gli aggiornamenti desktop](/desktop/desktop-check-updates)
