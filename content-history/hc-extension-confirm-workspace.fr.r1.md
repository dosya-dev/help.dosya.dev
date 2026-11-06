---
{
  "articleId": "hc-extension-confirm-workspace",
  "locale": "fr",
  "revision": 1,
  "title": "Vérifier le compte et l’espace de travail de l’extension",
  "summary": "Vérifiez l’adresse e-mail du compte connecté et la destination Saving to avant la capture, puis l’espace de travail et le dossier utilisés par l’élément en attente.",
  "category": "extension",
  "articleSlug": "extension-confirm-workspace",
  "status": "published",
  "lastReviewed": "2026-10-30",
  "verification": "Code source examiné localement le 2026-10-14 dans apps/extension/src/entrypoints/popup/components/Header.tsx, apps/extension/src/entrypoints/popup/components/DestinationRow.tsx, apps/extension/src/entrypoints/popup/components/FolderPicker.tsx, apps/extension/src/entrypoints/popup/state.ts, apps/extension/src/lib/store/prefs.ts, apps/extension/src/lib/background/handlers.ts, apps/extension/src/lib/api/routes.ts. Le parcours « Vérifier le compte et l’espace de travail de l’extension » n’a pas été testé en production ; cette révision attend sa publication.",
  "related": [
    "hc-extension-save",
    "hc-extension-save-folder"
  ],
  "keywords": [
    "vérifier espace de travail extension",
    "détails capture extension navigateur",
    "aide dosya",
    "importer fichier navigateur"
  ],
  "sourceRevision": 5,
  "sourceHash": "6e3de61f49598016215fec4a7ffc7b1f33ad5be4b9405b0ff7bd8fa558def376"
}
---
L’extension indique l’identité et la destination à deux endroits : le bouton de compte de l’en-tête contient l’adresse e-mail du compte connecté, et **Saving to** désigne l’espace de travail et le dossier de la prochaine capture.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/extension-confirm-workspace-help-workflow-2026-10-14.webp" data-light-href="/screenshots/extension-confirm-workspace-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/extension-confirm-workspace-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/extension-confirm-workspace-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/extension-confirm-workspace-help-workflow-2026-10-14.webp" alt="Quatre panneaux : lire l’adresse e-mail Account, examiner Saving to, choisir la destination voulue et vérifier la ligne du test terminé." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Vérifiez la correspondance entre le profil du navigateur et l’adresse e-mail Account, puis que la capture en attente utilise bien l’espace de travail et le dossier vérifiés. <a class="workflow-map-full" href="/screenshots/extension-confirm-workspace-help-workflow-2026-10-14.webp" data-light-href="/screenshots/extension-confirm-workspace-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/extension-confirm-workspace-help-workflow-2026-10-14-dark.webp">Agrandir la capture d’écran</a>.</figcaption></figure>

## Étapes

1. Ouvrez **Save to dosya** dans le profil du navigateur qui doit détenir la capture et lisez l’adresse e-mail indiquée par le bouton **Account**.
2. Lisez la valeur sous **Saving to**, au format `<workspace> / <folder>`. Sans destination mémorisée, le bouton indique **Choose a folder**.
3. Choisissez la ligne de destination. Dans **Choose a folder**, changez d’espace de travail si le sélecteur apparaît, cherchez dans les dossiers et choisissez celui voulu.
4. Sans choix mémorisé, vérifiez bien la racine sélectionnée automatiquement. L’extension choisit le premier espace de travail non chiffré admissible ; les espaces de travail Vault sont exclus.
5. Capturez un élément de test non sensible. Modifier **Saving to** ensuite concerne les captures suivantes et ne déplace pas le test déjà en attente.
6. Ouvrez sa ligne terminée dans **Recent saves** et vérifiez que le dossier indiqué correspond à l’espace de travail et au dossier choisis à l’étape 3.

<figure class="help-screenshot"><a href="/screenshots/extension-save-controls-2026-10-10-r2.webp"><img src="/screenshots/extension-save-controls-2026-10-10-r2.webp" alt="Fenêtre Save to dosya avec compte connecté, ligne Saving to et commandes de capture." width="360" height="560" loading="lazy" decoding="async" /></a><figcaption>L’adresse e-mail identifie le compte dosya ; le libellé combiné Saving to identifie la destination. <a href="/screenshots/extension-save-controls-2026-10-10-r2.webp">Agrandir la capture d’écran</a>.</figcaption></figure>

## Résultat attendu

La fenêtre affiche l’adresse e-mail voulue et `<workspace> / <folder>`, et le test terminé s’ouvre à cette destination. Le choix persiste après fermeture et réouverture de la fenêtre.

Seules cinq destinations récentes sont conservées. Avec un seul espace de travail admissible, le sélecteur de dossier n’a pas besoin d’afficher un sélecteur d’espace de travail.

## Guides associés

- [Enregistrer depuis un navigateur](/extension/save-from-browser)
- [Choisir un dossier d’enregistrement](/extension/extension-save-folder)