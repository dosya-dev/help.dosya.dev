---
{
  "articleId": "hc-extension-save-selection",
  "locale": "fr",
  "revision": 1,
  "title": "Enregistrer du texte sélectionné sur une page web",
  "summary": "Enregistrez la sélection dans un fichier texte avec titre et URL source, puis vérifiez dans dosya le résultat limité à un million de caractères.",
  "category": "extension",
  "articleSlug": "extension-save-selection",
  "status": "published",
  "lastReviewed": "2026-10-30",
  "verification": "Code source examiné localement le 2026-10-14 dans apps/extension/src/entrypoints/popup/components/Actions.tsx, apps/extension/src/lib/background/menus.ts, apps/extension/src/lib/capture/selection.ts, apps/extension/src/lib/capture/filename.ts, apps/extension/src/lib/config.ts, apps/extension/src/lib/background/handlers.ts. Le parcours « Enregistrer du texte sélectionné sur une page web » n’a pas été testé en production ; cette révision attend sa publication.",
  "related": [
    "hc-extension-connect",
    "hc-extension-save"
  ],
  "keywords": [
    "enregistrer sélection extension",
    "processus extension navigateur",
    "aide dosya",
    "stockage cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "a9ce9898daba4a2468f515579d5af46c88f6bb67dfbdf2122f99ebf1ecb3da54"
}
---
La capture de sélection conserve du texte brut, le titre de page et l’URL source. Elle ne conserve ni HTML, ni images, ni couleurs, ni mise en forme visuelle.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/extension-save-selection-workflow-map-2026-10-14.webp" data-light-href="/screenshots/extension-save-selection-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/extension-save-selection-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/extension-save-selection-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/extension-save-selection-workflow-map-2026-10-14.webp" alt="Quatre panneaux : sélectionner du texte, choisir Save selection, attendre le fichier généré, puis vérifier Title, Source et son contenu." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Enregistrez une sélection limitée de texte brut avec le contexte de la page, puis examinez le fichier texte généré dans dosya. <a class="workflow-map-full" href="/screenshots/extension-save-selection-workflow-map-2026-10-14.webp" data-light-href="/screenshots/extension-save-selection-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/extension-save-selection-workflow-map-2026-10-14-dark.webp">Agrandir la capture d’écran</a>.</figcaption></figure>

## Étapes

1. Sélectionnez précisément le texte non sensible à conserver. Une sélection composée uniquement d’espaces ne peut pas être enregistrée.
2. Ouvrez **Save to dosya**, vérifiez **Saving to** et choisissez **Save selection** ; l’aide indique **Select text on the page first**.
3. Sinon, faites un clic droit sur le texte sélectionné et choisissez **Save selection to dosya**. Le raccourci global enregistre aussi la sélection si elle n’est pas vide.
4. Si l’extension indique **Select some text first**, sélectionnez à nouveau du texte visible sur une page compatible et réessayez une fois.
5. Attendez la fin de l’importation du fichier `<page title>.txt` généré. La sélection est tronquée à 1 000 000 de caractères.
6. Ouvrez le fichier et vérifiez son format exact : `Title: <document title>`, `Source: <page URL>`, une ligne vide, puis le texte capturé.

<figure class="help-screenshot"><a href="/screenshots/extension-save-controls-2026-10-10-r2.webp"><img src="/screenshots/extension-save-controls-2026-10-10-r2.webp" alt="Fenêtre Save to dosya avec Save selection et la destination choisie." width="360" height="560" loading="lazy" decoding="async" /></a><figcaption>Save selection crée un fichier texte avec son contexte, sans étape distincte de mise en forme ou d’aperçu. <a href="/screenshots/extension-save-controls-2026-10-10-r2.webp">Agrandir la capture d’écran</a>.</figcaption></figure>

## Résultat attendu

dosya contient un fichier `.txt` dans la destination choisie, avec le titre de page, son URL et le texte sélectionné. Le contenu reste du texte brut et respecte la limite d’un million de caractères.

Si le raccourci global ne trouve aucune sélection, il capture la zone visible. Utilisez la commande **Save selection** pour éviter toute ambiguïté sur le résultat attendu.

## Guides associés

- [Connecter l’extension](/extension/install-and-connect)
- [Enregistrer depuis le navigateur](/extension/save-from-browser)