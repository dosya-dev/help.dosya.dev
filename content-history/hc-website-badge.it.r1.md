---
{
  "articleId": "hc-website-badge",
  "locale": "it",
  "revision": 1,
  "title": "Aggiungere al tuo sito il badge Backed up with dosya.dev",
  "summary": "Scegli un badge chiaro, scuro o automatico in Integrazioni, copia il codice HTML e incollalo nel footer di un sito WordPress, Squarespace, Wix, Webflow, Shopify o in HTML semplice.",
  "category": "integrations",
  "articleSlug": "website-badge",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "Verificato localmente il 2026-12-18 sul codice sorgente, nei file apps/web/src/pages/integrations/badge.tsx, apps/web/src/lib/integrations.ts (badgeSnippet, BADGE_FILES, BADGE_SIZE), apps/web/src/components/layout/dashboard-sidebar.tsx e apps/web/src/i18n/messages/en.json. I passaggi per i singoli creatori di siti sono ripresi dal testo della pagina e non sono stati ripetuti all’interno di ciascuno di essi.",
  "related": [
    "hc-wordpress-connect",
    "hc-wordpress-backups",
    "hc-rclone-copy",
    "hc-s3-connect"
  ],
  "keywords": [
    "badge per il sito",
    "badge backed up with dosya",
    "badge copia di sicurezza nel footer",
    "codice HTML badge dosya",
    "aggiungere un badge al footer di WordPress",
    "badge di fiducia per i backup",
    "incorporare il badge dosya"
  ],
  "sourceRevision": 1,
  "sourceHash": "10250519dc2e244d5b8596434c2f7f9c52fbcb94b6256935271ea2e3d50f18bd"
}
---
Il badge per il sito è una piccola immagine con la scritta “Backed up with dosya.dev” da inserire nel footer del tuo sito. Comunica ai visitatori che le copie di sicurezza del sito sono conservate su dosya. È pensato per i siti le cui copie di sicurezza sono davvero archiviate qui, tramite il plugin WordPress, rclone, S3 o un altro strumento.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/website-badge-help-workflow-2026-12-18.webp" data-light-href="/screenshots/website-badge-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/website-badge-help-workflow-2026-12-18-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/website-badge-help-workflow-2026-12-18-dark.webp" type="image/webp" /><img src="/screenshots/website-badge-help-workflow-2026-12-18.webp" alt="Quattro riquadri mostrano l’apertura di Badge per il sito in Integrazioni, la scelta di uno stile, la copia del codice e il badge nel footer di un sito." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>L’immagine viene caricata da dosya.dev, quindi il badge incollato resta aggiornato senza che tu debba modificare nulla. <a class="workflow-map-full" href="/screenshots/website-badge-help-workflow-2026-12-18.webp" data-light-href="/screenshots/website-badge-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/website-badge-help-workflow-2026-12-18-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Prima di iniziare

Le copie di sicurezza del tuo sito devono già arrivare su dosya. Se non è così, configurale prima. Per WordPress, consulta [Collegare un sito WordPress](/integrations/wordpress-connect).

Ti serve un modo per aggiungere un frammento di HTML al footer. La maggior parte dei creatori di siti ha un blocco di codice o di incorporamento per questo.

## Scegli uno stile

La pagina offre tre stili. L’anteprima mostra il badge su una pagina chiara e su una pagina scura.

- **Automatico:** segue l’impostazione chiara o scura del visitatore. Usalo se il tuo sito ha entrambe le modalità.
- **Chiaro:** per i footer chiari.
- **Scuro:** per i footer scuri.

Il badge misura 213 × 32 pixel e rimanda a dosya.dev. Non cambiarne i colori e non ridisegnarlo.

## Passaggi

1. Nell’app web di dosya, apri **Integrazioni** nella barra laterale e seleziona la scheda **Badge per il sito**.
2. In **Scegli uno stile**, scegli **Automatico**, **Chiaro** o **Scuro** e controlla entrambe le anteprime.
3. In **Copia il codice**, copia l’intero frammento HTML.
4. In **Aggiungilo al tuo sito**, seleziona la scheda del tuo creatore di siti: WordPress, Squarespace, Wix, Webflow, Shopify o **Sito HTML**.
5. Segui le tre brevi istruzioni di quella scheda per incollare il codice nel footer, poi salva o pubblica.
6. Apri il sito pubblicato, trova il badge nel footer e fai clic su di esso per verificare che apra dosya.dev.

## Note sui creatori di siti

- **WordPress:** un tema a blocchi usa la parte di template Footer con un blocco “HTML personalizzato”. Un tema classico usa un widget “HTML personalizzato” in un’area del footer.
- **Squarespace:** aggiungi un blocco Codice al footer e, dopo aver incollato il codice, disattiva l’opzione Display Source.
- **Wix:** dopo aver incollato il codice, trascina il riquadro incorporato nel footer e ridimensionalo a 213 × 32.
- **Sito HTML:** incolla il codice dentro il footer, subito prima del tag di chiusura del footer, poi carica o pubblica la modifica.

Se il badge non compare, controlla di aver incollato l’intero frammento, compresi i tag di apertura e di chiusura del link. Se il tuo sito blocca le immagini di altri domini, consenti le immagini provenienti da dosya.dev.

## Risultato previsto

Il badge compare nel footer del sito nello stile scelto e, facendo clic su di esso, dosya.dev si apre nel browser.

## Guide correlate

- [Collegare un sito WordPress](/integrations/wordpress-connect)
- [Gestire le copie di sicurezza WordPress](/integrations/wordpress-backups)
- [Copiare file con rclone tramite WebDAV](/integrations/rclone)
- [Collegare un client compatibile con S3](/integrations/s3-connect)
