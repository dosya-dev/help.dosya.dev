---
{
  "articleId": "hc-lightroom-export-to-dosya",
  "locale": "fr",
  "revision": 1,
  "title": "Exporter des photos de Lightroom directement vers dosya",
  "summary": "Exportez les rendus Lightroom vers un dossier dosya choisi, réglez les transferts simultanés et le partage, puis vérifiez le bilan d’importation et les fichiers cloud.",
  "category": "integrations",
  "articleSlug": "lightroom-export-to-dosya",
  "status": "published",
  "lastReviewed": "2026-10-30",
  "verification": "Vérifié dans apps/lightroom/dosya.lrdevplugin/DosyaPublishServiceProvider.lua, apps/lightroom/dosya.lrdevplugin/DosyaGallery.lua, apps/lightroom/dosya.lrdevplugin/DosyaUploader.lua le 14/10/2026. Aucun comportement en production testé ; cette révision attend sa publication.",
  "related": [
    "hc-lightroom-configure-publish-service",
    "hc-upload-states"
  ],
  "keywords": [
    "exporter de Lightroom vers dosya",
    "exportation et archivage Lightroom",
    "aide dosya",
    "intégration au stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "864e01bcd51401e93bc35a26cb7fcd6632ed9ef1581db760a6fe6a96bd16b6ca"
}
---
Le service d’exportation **dosya.dev** importe les rendus JPEG dans un dossier cloud sans créer de collection publiée Lightroom persistante. Vous pouvez demander un lien de partage du dossier si la création de galerie client est désactivée.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-export-to-dosya-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-export-to-dosya-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-export-to-dosya-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-export-to-dosya-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-export-to-dosya-help-workflow-2026-10-14.webp" alt="Processus d’exportation Lightroom vers dosya : ouvrez Export avec dosya.dev, vérifiez l’espace connecté. Choisissez une simple importation dans un dossier, demandez un lien de partage si nécessaire. Suivez Uploading X of N, gardez Lightroom ouvert jusqu’à la fin. Comparez le bilan d’importation aux noms et tailles des fichiers cloud." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Le schéma va de « Ouvrez Export avec dosya.dev, vérifiez l’espace de travail connecté » à « Comparez le bilan d’importation aux noms et tailles des fichiers cloud ». <a class="workflow-map-full" href="/screenshots/lightroom-export-to-dosya-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-export-to-dosya-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-export-to-dosya-help-workflow-2026-10-14-dark.webp">Agrandir la capture</a>.</figcaption></figure>

## Étapes

1. Sélectionnez les photos dans Lightroom et ouvrez Export avec le service **dosya.dev**. Vérifiez le compte et l’espace de travail connectés avant le rendu des fichiers.
2. Dans **dosya options**, définissez **Upload to folder**. Dans la valeur par défaut `Lightroom Exports/<date>`, le champ de date est remplacé au démarrage de l’exportation.
3. Laissez **Create a client gallery from this export** désactivé pour une simple importation dans un dossier. Activez **Otherwise, create a share link for the folder** seulement si les destinataires ont besoin d’un lien.
4. Vérifiez les paramètres JPEG, sRGB, les dimensions et les métadonnées, puis réglez **Uploads at once** de 1 à 4 ; la valeur par défaut est 3.
5. Sélectionnez **Export** et suivez `Uploading X of N (Y in flight)`. Les noms existants à destination sont vérifiés pour ne pas versionner silencieusement un fichier homonyme sans rapport.
6. Lisez tout bilan `Uploaded N, failed N, not attempted N.`, puis ouvrez le dossier cible dans dosya et comparez les noms, les tailles et le nombre de fichiers à la sélection exportée.

**Protection des noms.** Si la liste de destination est inaccessible sans que l’erreur arrête le lot, Lightroom avertit qu’il n’a pu comparer les noms qu’au lot courant et aux photos connues de la galerie ; un fichier cloud homonyme peut avoir reçu une nouvelle version.

**Nouvelles tentatives.** Un export simple n’a pas de file **New Photos to Publish**. Pour les éléments en échec ou sans tentative, corrigez la cause et réexportez ces originaux, en vérifiant d’abord le dossier cloud pour éviter une opération en doublon.

## Résultat attendu

Chaque rendu réussi apparaît dans le dossier dosya résolu, le partage facultatif fournit un lien et les totaux de fin précisent les éléments nécessitant une nouvelle tentative séparée.

## Guides associés

- [Configurer la publication Lightroom](/integrations/lightroom-configure-publish-service)
- [Reprendre une importation interrompue](/uploading/progress-and-states)