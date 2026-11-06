---
{
  "articleId": "hc-extension-edit-save-name",
  "locale": "fr",
  "revision": 1,
  "title": "Renommer un élément enregistré depuis le navigateur",
  "summary": "Enregistrez avec le nom généré par l’extension. Après l’importation, ouvrez le fichier dans dosya et renommez-le en conservant son extension.",
  "category": "extension",
  "articleSlug": "extension-edit-save-name",
  "status": "published",
  "lastReviewed": "2026-10-30",
  "verification": "Code source examiné localement le 2026-10-14 dans apps/extension/src/lib/capture/filename.ts, apps/extension/src/entrypoints/popup/components/RecentSaves.tsx, apps/web/src/pages/files.tsx, apps/api/src/pages/api/files/[id]/rename.ts. Le parcours « Renommer un élément enregistré depuis le navigateur » n’a pas été testé en production ; cette révision attend sa publication.",
  "related": [
    "hc-extension-save",
    "hc-extension-save-folder"
  ],
  "keywords": [
    "modifier nom enregistrement extension",
    "détails capture extension navigateur",
    "aide dosya",
    "importer fichier navigateur"
  ],
  "sourceRevision": 5,
  "sourceHash": "0903815c4e959d07599e1862bb3d3a46e2be8187d5b0f449cf8fcb10dac13038"
}
---
L’extension ne propose pas de champ de nom avant l’importation. Enregistrez l’élément avec son nom généré, ouvrez le fichier dans dosya depuis la confirmation de fin et renommez-le sur place.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/extension-edit-save-name-help-workflow-2026-10-14.webp" data-light-href="/screenshots/extension-edit-save-name-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/extension-edit-save-name-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/extension-edit-save-name-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/extension-edit-save-name-help-workflow-2026-10-14.webp" alt="Quatre panneaux : accepter le nom généré, ouvrir le fichier importé grâce à son identifiant, choisir Renommer dans dosya et vérifier le fichier renommé." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>L’extension génère le nom initial ; renommez le fichier terminé dans dosya, puis vérifiez son extension, son contenu et sa destination. <a class="workflow-map-full" href="/screenshots/extension-edit-save-name-help-workflow-2026-10-14.webp" data-light-href="/screenshots/extension-edit-save-name-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/extension-edit-save-name-help-workflow-2026-10-14-dark.webp">Agrandir la capture d’écran</a>.</figcaption></figure>

## Étapes

1. Choisissez la destination et enregistrez une seule fois la capture, la sélection ou l’image de page ; aucun champ de titre avant enregistrement n’existe.
2. Notez le nom généré dans **Recent saves**. Les captures incluent le titre de page et la date et l’heure locales ; les sélections utilisent le titre avec `.txt`, et les images privilégient le nom du fichier source.
3. Attendez la coche de fin, puis choisissez le corps de la ligne pour ouvrir le fichier exact dans dosya par son identifiant.
4. Ouvrez le menu du fichier et choisissez **Renommer**. Cette action exige le droit d’espace de travail `rename_files`.
5. Saisissez un nom utile en conservant l’extension voulue, puis validez la boîte de dialogue **Renommer**. L’application web indique **Renommé** ou **Impossible de renommer**.
6. Rouvrez le fichier et vérifiez le nouveau nom, l’extension, l’aperçu et la destination sans refaire de capture.

<figure class="help-screenshot"><a href="/screenshots/extension-save-controls-2026-10-10-r2.webp"><img src="/screenshots/extension-save-controls-2026-10-10-r2.webp" alt="Fenêtre Save to dosya sans champ de nom : destination et commandes de capture." width="360" height="560" loading="lazy" decoding="async" /></a><figcaption>La fenêtre génère les noms automatiquement ; utilisez donc Renommer dans dosya après l’importation. <a href="/screenshots/extension-save-controls-2026-10-10-r2.webp">Agrandir la capture d’écran</a>.</figcaption></figure>

## Résultat attendu

L’élément initialement importé par l’extension reste un seul fichier. dosya affiche le nom saisi une fois l’action **Renommer** réussie. Le contenu et la destination restent identiques.

Si **Renommer** manque ou si l’API refuse l’autorisation, demandez à un administrateur de l’espace de travail un rôle avec `rename_files`, ou gardez le nom généré.

## Guides associés

- [Enregistrer depuis un navigateur](/extension/save-from-browser)
- [Choisir un dossier d’enregistrement](/extension/extension-save-folder)