---
{
  "articleId": "hc-extension-save-page-image",
  "locale": "fr",
  "revision": 1,
  "title": "Enregistrer une image précise d’une page web dans dosya",
  "summary": "Choisissez la destination, utilisez Save image to dosya sur la page, autorisez une origine seulement à l’invite, puis vérifiez l’image enregistrée.",
  "category": "extension",
  "articleSlug": "extension-save-page-image",
  "status": "published",
  "lastReviewed": "2026-10-30",
  "verification": "Code source examiné localement le 2026-10-14 dans apps/extension/src/lib/background/menus.ts, apps/extension/src/lib/capture/capture.ts, apps/extension/src/entrypoints/page.content.ts, apps/extension/src/lib/capture/filename.ts, apps/extension/src/lib/config.ts, apps/extension/src/entrypoints/popup/components/PermissionBanner.tsx. Le parcours « Enregistrer une image précise d’une page web dans dosya » n’a pas été testé en production ; cette révision attend sa publication.",
  "related": [
    "hc-extension-save",
    "hc-extension-save-folder"
  ],
  "keywords": [
    "enregistrer image page extension",
    "détails capture extension navigateur",
    "aide dosya",
    "importer fichier navigateur"
  ],
  "sourceRevision": 5,
  "sourceHash": "058be25f21659fed0234c32be4ea70a47baafd291fb0bd0bdf0483bbc22ef655"
}
---
Une image de page s’enregistre par clic droit, vers la destination déjà mémorisée dans la fenêtre de l’extension. Cette action de menu ne présente ni aperçu d’image ni sélecteur de destination.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/extension-save-page-image-help-workflow-2026-10-14.webp" data-light-href="/screenshots/extension-save-page-image-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/extension-save-page-image-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/extension-save-page-image-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/extension-save-page-image-help-workflow-2026-10-14.webp" alt="Quatre panneaux : régler Saving to, choisir Save image to dosya, examiner chaque hôte de la bannière de permission et comparer l’image enregistrée." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Choisissez la destination avant l’action du menu contextuel, examinez tous les hôtes bloqués affichés ensemble et vérifiez l’image obtenue. <a class="workflow-map-full" href="/screenshots/extension-save-page-image-help-workflow-2026-10-14.webp" data-light-href="/screenshots/extension-save-page-image-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/extension-save-page-image-help-workflow-2026-10-14-dark.webp">Agrandir la capture d’écran</a>.</figcaption></figure>

## Étapes

1. Ouvrez **Save to dosya** et réglez **Saving to** sur la destination voulue avant de revenir à la page.
2. Faites un clic droit sur l’image précise et choisissez **Save image to dosya**. Le navigateur demande aussitôt au processus en arrière-plan de récupérer cette source et de la mettre en attente.
3. Si la récupération directe est bloquée, rouvrez la fenêtre et examinez chaque hôte séparé par une virgule dans **A site blocked saving an image**. **Allow** demande toutes les origines HTTP(S) de cette bannière ensemble ; masquez-la avec **Not now** si un hôte est inattendu.
4. Laissez l’importation correspondant à la ligne existante se terminer. Au-delà de la limite de 50 Mio, l’importation s’arrête avec **Larger than 50 MB** ; **Not now** laisse une ligne bloquée en échec.
5. Lisez le nom généré. dosya privilégie un dernier segment utilisable de l’URL d’image ; sinon, il associe le titre de page à une extension déduite du type de contenu.
6. Ouvrez la ligne terminée dans **Recent saves** et comparez les dimensions et le contenu visible de l’image à la source choisie.

<figure class="help-screenshot"><a href="/screenshots/extension-save-controls-2026-10-10-r2.webp"><img src="/screenshots/extension-save-controls-2026-10-10-r2.webp" alt="Fenêtre Save to dosya avec la destination choisie avant l’enregistrement d’image par menu contextuel." width="360" height="560" loading="lazy" decoding="async" /></a><figcaption>La fenêtre fournit la destination mémorisée ; le menu contextuel de la page fournit la source de l’image. <a href="/screenshots/extension-save-controls-2026-10-10-r2.webp">Agrandir la capture d’écran</a>.</figcaption></figure>

## Résultat attendu

Un fichier image s’ouvre depuis la ligne terminée dans la destination choisie au préalable. L’éventuelle permission couvre seulement les hôtes examinés dans la bannière, pas tous les sites à l’installation.

Si le fichier enregistré diffère de l’élément visible sur la page, le site utilise peut-être une source adaptative ou protégée. Comparez le fichier terminé avant toute suppression ou nouvelle capture.

## Guides associés

- [Enregistrer depuis un navigateur](/extension/save-from-browser)
- [Choisir un dossier d’enregistrement](/extension/extension-save-folder)