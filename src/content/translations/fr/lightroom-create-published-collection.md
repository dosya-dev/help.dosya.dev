---
{
  "articleId": "hc-lightroom-create-published-collection",
  "locale": "fr",
  "revision": 1,
  "title": "Créer une collection publiée Lightroom",
  "summary": "Créez une collection publiée dosya, choisissez ses paramètres de galerie, ajoutez des photos compatibles et vérifiez leur mise en attente de première publication dans Lightroom.",
  "category": "integrations",
  "articleSlug": "lightroom-create-published-collection",
  "status": "published",
  "lastReviewed": "2026-10-30",
  "verification": "Vérifié dans apps/lightroom/dosya.lrdevplugin/DosyaPublishServiceProvider.lua, apps/lightroom/dosya.lrdevplugin/DosyaGallery.lua, apps/lightroom/README.md le 14/10/2026. Aucun comportement en production testé ; cette révision attend sa publication.",
  "related": [
    "hc-lightroom-connect-catalog",
    "hc-create-link"
  ],
  "keywords": [
    "créer une collection publiée Lightroom",
    "publication de galeries Lightroom",
    "aide dosya",
    "intégration au stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "d0e1454dc3c64e106ffee8e0aa1569e2d44dcae9c8341343db1b796fc87bb487"
}
---
À sa première publication, une collection publiée dosya devient un dossier cloud, une galerie client et un lien de partage. Créer la collection dans Lightroom est une préparation locale ; aucune galerie n’existe en ligne tant que **Publish** n’a pas réussi.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-create-published-collection-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-create-published-collection-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-create-published-collection-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-create-published-collection-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-create-published-collection-help-workflow-2026-10-14.webp" alt="Processus en quatre étapes pour créer une collection publiée Lightroom : créez une Gallery à partir du nom Client gallery. Réglez les paramètres d’accès avant publication, avec une expiration de 0 à 365. Vérifiez New Photos to Publish, l’ordre et la couverture prévue. Avant Publish, revérifiez le chemin du dossier et l’accès client." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Le schéma va de « Créez une Gallery à publier, avec Client gallery comme nom par défaut » à « Avant Publish, revérifiez le chemin du dossier et l’accès client ». <a class="workflow-map-full" href="/screenshots/lightroom-create-published-collection-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-create-published-collection-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-create-published-collection-help-workflow-2026-10-14-dark.webp">Agrandir la capture</a>.</figcaption></figure>

## Étapes

1. Sous le service **dosya.dev** configuré dans Publish Services, créez une **Gallery**. Le nom de collection par défaut dans Lightroom est **Client gallery**.
2. Donnez un nom interne clair à la collection. Renseignez **Gallery title** seulement si le titre visible par le client doit différer ; s’il reste vide, le nom de la collection est repris.
3. Avant la première publication, choisissez **Let clients pick favourites**, un mode **Downloads**, **Link expires after** de 0 à 365 jours, la suppression des métadonnées et un éventuel mot de passe.
4. Ajoutez les photos voulues du catalogue. Le service produit uniquement du JPEG en sRGB et ne publie pas de vidéo ; les éléments incompatibles ne peuvent pas fournir de rendus valides pour la galerie.
5. Vérifiez **New Photos to Publish** et l’ordre. Un tri personnalisé est possible ; le premier élément en ligne devient la couverture si aucune n’existe.
6. Ne cliquez pas sur **Publish** si le chemin du dossier ou les paramètres d’accès sont incorrects. La création de collection est réversible localement ; l’action suivante crée des fichiers distants et un lien de partage.

**Correspondance des dossiers.** La destination commence par **Folder in dosya**, soit `Lightroom` par défaut, suivi des noms des ensembles de collections puis de la collection. Les caractères de chemin non sûrs sont corrigés. Si le dossier visé sert déjà à une autre galerie, le module essaie des suffixes fondés sur des identifiants.

**Effet d’une suppression.** Supprimer cette nouvelle collection avant la première publication reste local. Après publication, supprimer la collection Lightroom laisse volontairement sa galerie dosya, ses fichiers et son lien en ligne.

## Résultat attendu

La nouvelle Gallery apparaît sous le service de publication dosya, ses options sont enregistrées et les photos compatibles ajoutées attendent dans **New Photos to Publish**, sans lien en ligne pour l’instant.

## Guides associés

- [Connecter un catalogue Lightroom](/integrations/lightroom-connect-catalog)
- [Créer un lien de partage](/sharing/create-link)