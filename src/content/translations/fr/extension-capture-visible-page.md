---
{
  "articleId": "hc-extension-capture-visible-page",
  "locale": "fr",
  "revision": 1,
  "title": "Capturer la zone visible de la page avec l’extension",
  "summary": "Capturez la zone visible, reconnaissez le refus exigeant une importation reprenable au-delà de 50 Mio et vérifiez le PNG terminé dans Recent saves.",
  "category": "extension",
  "articleSlug": "extension-capture-visible-page",
  "status": "published",
  "lastReviewed": "2026-10-30",
  "verification": "Code source examiné localement le 2026-10-14 dans apps/extension/src/entrypoints/popup/components/Actions.tsx, apps/extension/src/lib/background/handlers.ts, apps/extension/src/lib/capture/screenshot.ts, apps/extension/src/lib/capture/filename.ts, apps/extension/src/lib/config.ts, apps/extension/src/entrypoints/background.ts, apps/api/src/pages/api/upload/file.ts. Le parcours « Capturer la zone visible de la page avec l’extension » n’a pas été testé en production ; cette révision attend sa publication.",
  "related": [
    "hc-extension-save",
    "hc-extension-save-folder"
  ],
  "keywords": [
    "capture zone visible extension",
    "détails capture extension navigateur",
    "aide dosya",
    "importer fichier navigateur"
  ],
  "sourceRevision": 5,
  "sourceHash": "2dfa8bd9f4f17e039104da1de783b5621a53f1e6c4ed1f13785ff39552dcd2c6"
}
---
Une capture enregistre exactement la zone visible au moment où vous choisissez **Save visible screenshot**. L’extension met aussitôt le PNG en attente : préparez la page avant de lancer l’enregistrement.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/extension-capture-visible-page-help-workflow-2026-10-14.webp" data-light-href="/screenshots/extension-capture-visible-page-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/extension-capture-visible-page-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/extension-capture-visible-page-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/extension-capture-visible-page-help-workflow-2026-10-14.webp" alt="Quatre panneaux : préparer la zone visible exacte, vérifier Saving to, choisir Save visible screenshot et lire le refus exigeant une importation reprenable au-delà de 50 Mio." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Préparez la zone visible et la destination, capturez une seule fois, puis distinguez un refus pour taille excessive en un envoi d’un PNG terminé. <a class="workflow-map-full" href="/screenshots/extension-capture-visible-page-help-workflow-2026-10-14.webp" data-light-href="/screenshots/extension-capture-visible-page-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/extension-capture-visible-page-help-workflow-2026-10-14-dark.webp">Agrandir la capture d’écran</a>.</figcaption></figure>

## Étapes

1. Fermez les menus, avis de cookies, détails du compte ou éléments privés à exclure de l’image, puis faites défiler jusqu’à la zone exacte à conserver.
2. Ouvrez **Save to dosya** et lisez l’adresse e-mail du compte ainsi que l’espace de travail et le dossier sous **Saving to**. Modifiez **Choose a folder** avant la capture si la destination ne convient pas.
3. Choisissez **Save visible screenshot**. La fenêtre affiche **Cmd Shift S** sur macOS et **Ctrl Shift S** ailleurs, mais ce raccourci enregistre d’abord le texte sélectionné ; utilisez le bouton si une sélection est active.
4. Laissez l’importation en attente se terminer au lieu de capturer à nouveau la même zone. La route d’importation en un envoi refuse un PNG de plus de 50 Mio avec **Files over 50 MB use /api/upload/init and the resumable upload** ; une page protégée indique **This page cannot be captured**.
5. Trouvez le PNG généré sous **Recent saves**. Son nom suit `<page title> YYYY-MM-DD HH.MM.png` ; les caractères de nom interdits deviennent des traits d’union et un titre inutilisable devient `untitled`.
6. Ouvrez la ligne terminée et comparez le PNG stocké à la zone préparée. Une notification peut aussi indiquer **Saved to dosya**, mais dans Safari, la vérification se fait dans la fenêtre de l’extension.

<figure class="help-screenshot"><a href="/screenshots/extension-save-controls-2026-10-10-r2.webp"><img src="/screenshots/extension-save-controls-2026-10-10-r2.webp" alt="Fenêtre Save to dosya avec destination Saving to et commande de capture visible." width="360" height="560" loading="lazy" decoding="async" /></a><figcaption>La fenêtre met directement la zone visible en attente ; elle n’affiche pas d’aperçu distinct de la capture. <a href="/screenshots/extension-save-controls-2026-10-10-r2.webp">Agrandir la capture d’écran</a>.</figcaption></figure>

## Résultat attendu

Un PNG terminé s’ouvre depuis **Recent saves** dans la destination choisie avant capture. Il contient uniquement la zone visible, porte le nom horodaté généré et possède une seule confirmation dans la file.

Si la ligne indique **Waiting for network**, laissez la capture en attente. Après un échec définitif, utilisez **Retry now** sur cette ligne plutôt que de créer une autre capture.

## Guides associés

- [Enregistrer depuis un navigateur](/extension/save-from-browser)
- [Choisir un dossier d’enregistrement](/extension/extension-save-folder)