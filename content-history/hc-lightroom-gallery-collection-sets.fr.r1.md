---
{
  "articleId": "hc-lightroom-gallery-collection-sets",
  "locale": "fr",
  "revision": 1,
  "title": "Organiser les galeries Lightroom par ensembles de collections",
  "summary": "Organisez les ensembles de collections Lightroom en une arborescence de dossiers dosya prévisible, respectez la limite de quatre niveaux et vérifiez le chemin de la galerie publiée.",
  "category": "integrations",
  "articleSlug": "lightroom-gallery-collection-sets",
  "status": "published",
  "lastReviewed": "2026-10-30",
  "verification": "Vérifié dans apps/lightroom/dosya.lrdevplugin/DosyaPublishServiceProvider.lua, apps/lightroom/dosya.lrdevplugin/DosyaGallery.lua, apps/lightroom/dosya.lrdevplugin/DosyaUtil.lua le 14/10/2026. Aucun comportement en production testé ; cette révision attend sa publication.",
  "related": [
    "hc-lightroom-connect-catalog",
    "hc-create-link"
  ],
  "keywords": [
    "ensembles de collections de galeries Lightroom",
    "publication de galeries Lightroom",
    "aide dosya",
    "intégration au stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "8fbcbfb67660b1657e5ad91575e57f079cc11eb697a149c2dd354ad755417e04"
}
---
Les ensembles de collections deviennent des dossiers parents sous la racine **Folder in dosya** du service de publication. La collection publiée finale devient le dossier de galerie. Lightroom limite l’imbrication des ensembles de ce module à quatre niveaux.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-gallery-collection-sets-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-gallery-collection-sets-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-gallery-collection-sets-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-gallery-collection-sets-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-gallery-collection-sets-help-workflow-2026-10-14.webp" alt="Processus d’organisation des galeries Lightroom : vérifiez Folder in dosya dans le service, avec Lightroom comme racine par défaut. Limitez les ensembles de collections à quatre niveaux imbriqués. Publiez la Gallery enfant et laissez dosya corriger les segments non sûrs. Vérifiez toute l’arborescence de dossiers et notez les suffixes ajoutés en cas de collision." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Le schéma va de « Vérifiez Folder in dosya dans le service, avec Lightroom comme racine par défaut » à « Vérifiez toute l’arborescence de dossiers et notez les suffixes ajoutés en cas de collision ». <a class="workflow-map-full" href="/screenshots/lightroom-gallery-collection-sets-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-gallery-collection-sets-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-gallery-collection-sets-help-workflow-2026-10-14-dark.webp">Agrandir la capture</a>.</figcaption></figure>

## Étapes

1. Modifiez le service de publication dosya et vérifiez **Folder in dosya**, soit `Lightroom` par défaut. Tous les chemins de collections commencent par cette valeur.
2. Créez un ensemble de collections **Gallery folder** et donnez-lui un nom durable de projet ou de client. N’imbriquez des ensembles que si chaque niveau aide les destinataires ou les opérateurs à trouver le contenu.
3. Restez à quatre niveaux d’ensembles de collections au maximum. Le fournisseur déclare `maxCollectionSetDepth = 4` ; une arborescence plus profonde n’est pas prise en charge.
4. Créez une **Gallery** enfant et définissez son nom de collection, puis son éventuel **Gallery title** visible par les clients. Le titre ne remplace pas les segments du chemin.
5. Ajoutez des photos compatibles et choisissez **Publish**. dosya corrige les caractères de chemin non sûrs pour les différents clients avant d’assurer l’existence de l’arborescence.
6. Ouvrez dosya et vérifiez `<root>/<set>/<nested set>/<collection>` ainsi que le lien de galerie. Si une autre galerie possède déjà ce dossier, un suffixe d’identifiant est ajouté au lieu de le réutiliser.

**Effet d’un changement de nom.** Renommer une collection publiée peut modifier le titre de galerie si aucun titre personnalisé n’est défini, mais ne déplace pas le dossier dosya existant. Prévoyez l’arborescence avant la première publication si le chemin cloud compte.

**Protection de l’identité.** Une référence source propre au catalogue, au service et à la collection empêche un autre catalogue de reprendre silencieusement la galerie au seul motif que le dossier et les noms correspondent.

## Résultat attendu

La collection enfant est publiée dans un chemin de dossier corrigé sous la racine configurée. Les niveaux d’ensembles de collections apparaissent dans l’ordre et sa galerie client s’ouvre indépendamment.

## Guides associés

- [Connecter un catalogue Lightroom](/integrations/lightroom-connect-catalog)
- [Créer un lien de partage](/sharing/create-link)