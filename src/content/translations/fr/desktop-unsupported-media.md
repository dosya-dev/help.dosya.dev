---
{
  "articleId": "hc-desktop-unsupported-media",
  "locale": "fr",
  "revision": 1,
  "title": "Gérer les fichiers multimédias non pris en charge dans l’application de bureau",
  "summary": "Si l’aperçu de bureau ne peut pas afficher un fichier multimédia, utilisez Télécharger, ouvrez la copie dans une application compatible et vérifiez que l’objet dans le cloud reste inchangé.",
  "category": "desktop",
  "articleSlug": "desktop-unsupported-media",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification locale le 15/10/2026 à partir de la source apps/desktop/src/renderer/components/files/FileViewer.tsx et des fichiers apps/desktop/src/renderer/components/files/OfficePreview.tsx et apps/desktop/src/renderer/components/files/audio/AudioPlayer.tsx ; les téléchargements de fichiers multimédias en production n’ont pas été répétés.",
  "related": [
    "hc-media-preview",
    "hc-audio-queue"
  ],
  "keywords": [
    "fichiers multimédias non pris en charge sur ordinateur",
    "lecture de fichiers multimédias sur ordinateur",
    "aide dosya",
    "stockage cloud sur ordinateur"
  ],
  "sourceRevision": 6,
  "sourceHash": "4cb1bc7daa4c61cc3881f8c0c65e5f860f90a0913c6fcf70263980930638be8c"
}
---
Un aperçu intégré peut échouer même si le fichier stocké est intact. Téléchargez l’objet depuis dosya, puis ouvrez la copie enregistrée dans une application compatible avec son codec ou son format.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-unsupported-media-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-unsupported-media-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-unsupported-media-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-unsupported-media-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-unsupported-media-help-workflow-2026-10-14.webp" alt="Carte en quatre étapes pour les médias non pris en charge sur ordinateur : lire le message, choisir de télécharger, enregistrer le fichier, puis l’ouvrir et le vérifier ailleurs." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Si l’aperçu n’est pas pris en charge, considérez qu’il s’agit d’une limite d’affichage et utilisez le fichier téléchargé pour vos vérifications. <a class="workflow-map-full" href="/screenshots/desktop-unsupported-media-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-unsupported-media-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-unsupported-media-help-workflow-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Avant de commencer

Vérifiez le nom, l’extension, la taille et l’espace de travail du fichier sélectionné. Vous devez avoir l’autorisation `download_files` ; sans cette autorisation, l’action de téléchargement n’est pas disponible, même si vous pouvez voir les métadonnées du fichier.

La visionneuse peut afficher **Ce type de fichier ne peut pas être prévisualisé. Téléchargez-le plutôt.** La conversion Office, le décodage vidéo et le décodage audio affichent également leurs propres messages de repli. Les fichiers texte de plus de 2 Mio ne sont pas prévisualisés dans la page, et la coloration syntaxique est limitée à 300 × 1 024 unités de code UTF-16.

## Étapes

1. Ouvrez le fichier multimédia dans la visionneuse et notez le message exact d’aperçu ou de décodage, sans supposer que les octets sont corrompus.
2. Comparez l’extension et la taille du fichier multimédia non pris en charge avec la source attendue ou le reçu d’importation de dosya.
3. Sélectionnez **Télécharger** dans la visionneuse de bureau, puis choisissez une destination locale fiable dans la boîte de dialogue d’enregistrement.
4. Attendez la notification **Téléchargé**, notez le chemin affiché et utilisez **Voir dans le dossier** si nécessaire.
5. Ouvrez la copie enregistrée avec une application locale compatible et testez son contenu multimédia, documentaire ou textuel.
6. Revenez dans dosya et vérifiez que le chemin dans le cloud et les métadonnées d’origine restent inchangés après le téléchargement.

<figure class="help-screenshot"><a href="/screenshots/desktop-app-overview-2026-10-13.webp"><img src="/screenshots/desktop-app-overview-2026-10-13.webp" alt="Référence pour « Gérer les médias non pris en charge sur ordinateur » : présentation de l’application de bureau dosya." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Référence pour « Gérer les fichiers multimédias non pris en charge dans l’application de bureau » : page de présentation de l’application de bureau dosya. <a href="/screenshots/desktop-app-overview-2026-10-13.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

Un téléchargement réussi est non destructif : il crée une copie locale et ne modifie pas l’objet dans le cloud. L’application de bureau ne propose pas d’action **Open with** pour ce cas de figure ; ouvrez le fichier dans une autre application après l’avoir enregistré.

## Résultat attendu

La copie locale enregistrée s’ouvre dans une application compatible et correspond au fichier attendu. L’élément dans le cloud reste à son emplacement d’origine, car le téléchargement ne le déplace pas, ne le renomme pas et ne le supprime pas.

Si la notification indique **Téléchargement impossible**, vérifiez `download_files`, l’espace disque disponible et la connectivité. Un fichier qui échoue également dans une application indépendante peut nécessiter une nouvelle importation depuis une source fiable.

## Guides associés

- [Utiliser les aperçus multimédias](/files/media-preview-controls)
- [Gérer la file d’attente audio](/files/audio-queue)
