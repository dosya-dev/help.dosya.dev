---
{
  "articleId": "hc-lightroom-publish-gallery",
  "locale": "fr",
  "revision": 1,
  "title": "Publier une collection Lightroom en galerie dosya",
  "summary": "Publiez une collection Lightroom en dossier et galerie client dosya, suivez sa progression et comparez le bilan final aux files de photos restant à publier.",
  "category": "integrations",
  "articleSlug": "lightroom-publish-gallery",
  "status": "published",
  "lastReviewed": "2026-10-30",
  "verification": "Vérifié dans apps/lightroom/dosya.lrdevplugin/DosyaGallery.lua, apps/lightroom/dosya.lrdevplugin/DosyaPublishServiceProvider.lua, apps/lightroom/dosya.lrdevplugin/DosyaUploader.lua le 14/10/2026. Aucun comportement en production testé ; cette révision attend sa publication.",
  "related": [
    "hc-lightroom-connect-catalog",
    "hc-create-link"
  ],
  "keywords": [
    "publier une galerie Lightroom",
    "publication de galeries Lightroom",
    "aide dosya",
    "intégration au stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "02bca18885d48a4ae9b753943861ae4ad24a83447e99847677596b10bdce4cb7"
}
---
La publication produit des JPEG, assure la présence d’un dossier de galerie et d’un lien de partage, importe de nouveaux octets ou versionne les fichiers existants et enregistre les éléments de galerie. Une retouche réussie crée une version dosya, sans doublon, si le fichier distant mémorisé existe encore dans le dossier de galerie.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-publish-gallery-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-publish-gallery-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-publish-gallery-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-publish-gallery-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-publish-gallery-help-workflow-2026-10-14.webp" alt="Processus de publication d’une collection Lightroom en galerie dosya : vérifiez les deux files de publication et l’espace de travail. Cliquez sur Publish, suivez la progression avec 1 à 4 importations simultanées. Comparez les nombres de réussites et de reprises, gardez les échecs en attente. Ouvrez la galerie en privé, comparez l’ordre, la couverture et l’accès." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Le schéma va de « Vérifiez les deux files de publication Lightroom et l’espace de travail » à « Ouvrez la galerie en privé, comparez l’ordre, la couverture et l’accès ». <a class="workflow-map-full" href="/screenshots/lightroom-publish-gallery-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-publish-gallery-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-publish-gallery-help-workflow-2026-10-14-dark.webp">Agrandir la capture</a>.</figcaption></figure>

## Étapes

1. Sélectionnez la collection publiée dosya et vérifiez **New Photos to Publish** et **Modified Photos to Re-Publish**. Confirmez que le service actif vise le bon espace de travail.
2. Ouvrez **Edit Gallery** et vérifiez le titre, les favoris, les téléchargements, l’expiration, la suppression des métadonnées et le mot de passe ; la première publication applique ces paramètres en créant le lien.
3. Cliquez sur **Publish**. Lightroom affiche **Publishing N photos to dosya** et actualise `Uploading X of N (Y in flight)` pendant les importations, limitées au nombre configuré de 1 à 4.
4. Gardez Lightroom et le catalogue ouverts jusqu’à la fin du rendu, de l’importation et de l’enregistrement dans la galerie. Annuler peut laisser des fichiers déjà importés en ligne et des rendus suivants non traités.
5. Lisez tout bilan `Published N, failed N, not attempted N.` et ses motifs regroupés. Les photos en échec ou sans tentative restent dans les files Lightroom pour un prochain **Publish**.
6. Ouvrez la galerie en navigation privée et comparez le titre, l’ordre, la couverture, le nombre de photos, l’accès et le fonctionnement des téléchargements. Le premier élément en ligne devient la couverture si aucune n’a été définie.

**Enregistrement partiel.** Si des fichiers importés n’ont pas encore pu être ajoutés à la galerie, Lightroom indique leur importation et leur ajout à la prochaine publication. Ces photos passent dans **Modified Photos to Re-Publish** si l’écriture dans le catalogue réussit.

**Reprise après suppression.** Si un fichier cloud mémorisé a été supprimé ou déplacé hors du dossier de galerie, la publication importe un nouveau fichier au bon endroit au lieu de versionner l’enregistrement absent ou déplacé.

## Résultat attendu

Les photos publiées avec succès sont marquées comme telles, le dossier et la galerie dosya contiennent les éléments en ligne voulus et chaque photo en échec ou sans tentative reste visiblement en attente de reprise.

## Guides associés

- [Connecter un catalogue Lightroom](/integrations/lightroom-connect-catalog)
- [Créer un lien de partage](/sharing/create-link)