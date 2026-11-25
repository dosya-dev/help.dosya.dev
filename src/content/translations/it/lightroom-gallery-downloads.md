---
{
  "articleId": "hc-lightroom-gallery-downloads",
  "locale": "it",
  "revision": 1,
  "title": "Gestire i download a piena risoluzione da una galleria Lightroom",
  "summary": "Passa dai download a dimensione intera alla sola visualizzazione in una galleria Lightroom, verifica la gestione dei metadati e prova l’esperienza completa del destinatario.",
  "category": "integrations",
  "articleSlug": "lightroom-gallery-downloads",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Verificato rispetto a apps/lightroom/dosya.lrdevplugin/DosyaPublishServiceProvider.lua, apps/lightroom/dosya.lrdevplugin/DosyaGallery.lua, apps/api/src/lib/share/update.ts, apps/api/src/lib/share/visibility.ts il 2026-10-14. Il comportamento in produzione non è stato verificato; questa revisione è in attesa di pubblicazione.",
  "related": [
    "hc-lightroom-publish-gallery",
    "hc-password-link"
  ],
  "keywords": [
    "download galleria lightroom",
    "opzioni galleria Lightroom",
    "Guida di dosya",
    "integrazione spazio di archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "5353921e2e10ee33043933ab792a5684c70927d568512eeda8a957a3d7195a01"
}
---
Il menu **Download** controlla la modalità di blocco del link di condivisione della galleria. **Clients can download full size** usa `none`; **Solo lettura, senza download** usa `view_only`, che consente comunque l’anteprima pubblica ma blocca le azioni di download.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-gallery-downloads-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-gallery-downloads-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-gallery-downloads-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-gallery-downloads-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-gallery-downloads-help-workflow-2026-10-14.webp" alt="Schema in quattro passaggi per gestire i download a piena risoluzione da una galleria Lightroom: apri Edit Gallery per la raccolta e annota il link del cliente. Scegli se rimuovere i metadati dai download idonei. Prova la galleria in privato distinguendo anteprima e download. Leggi eventuali errori di aggiornamento e riprova solo dopo averne risolto la causa." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Lo schema inizia con “Apri Edit Gallery per la raccolta desiderata e annota il link del cliente” e termina con “Leggi eventuali errori di aggiornamento delle impostazioni e riprova solo dopo averne risolto la causa”. <a class="workflow-map-full" href="/screenshots/lightroom-gallery-downloads-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-gallery-downloads-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-gallery-downloads-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensioni originali</a>.</figcaption></figure>

## Passaggi

1. Fai clic con il tasto destro sulla raccolta pubblicata desiderata e scegli **Edit Gallery**, poi verifica il titolo della galleria e il link esistente per il cliente.
2. In **Download**, scegli **Clients can download full size** se i destinatari possono salvare gli originali oppure **Solo lettura, senza download** per la sola anteprima.
3. Se i download restano attivi, decidi se scegliere **Remove photo metadata from downloads**. Questa opzione modifica i file scaricabili quando il server può riscrivere il formato in sicurezza.
4. Salva le impostazioni della galleria. Le gallerie esistenti si aggiornano subito; una raccolta non pubblicata applica la scelta alla prima pubblicazione.
5. Apri il link in una finestra privata del browser e prova i comandi visibili al destinatario. La sola visualizzazione dovrebbe conservare le anteprime ma impedire i download dei file.
6. Se il comportamento non è cambiato, controlla in Lightroom la presenza di `Gallery settings were not updated: <error>`, risolvi il rifiuto dello spazio di lavoro o della connessione e salva di nuovo.

**Cosa significa dimensione intera.** Il download è il file completo salvato per la galleria. Con le impostazioni predefinite del servizio di pubblicazione è un JPEG elaborato a qualità 85 e fino a 2560 pixel sul lato lungo, non l’originale della fotocamera.

**Nessun blocco completo.** Questo menu Lightroom a due opzioni non imposta `full_lock`; la protezione della galleria con password si configura separatamente con **Set password...**. Il normale confronto della modalità di download non riduce il livello dei link già completamente bloccati.

**Ambito dei metadati.** La rimozione dei metadati si applica ai download, non al catalogo Lightroom né al record cloud già elaborato. I formati che il servizio non può riscrivere in sicurezza possono essere rifiutati invece di essere consegnati con una falsa garanzia di privacy.

## Risultato previsto

La galleria online continua a mostrare le anteprime e offre download a dimensione intera oppure impone la sola visualizzazione; la regola sui metadati scelta si applica ai download idonei.

## Guide correlate

- [Pubblicare una galleria Lightroom](/integrations/lightroom-publish-gallery)
- [Proteggere una condivisione con password](/sharing/password-link)
