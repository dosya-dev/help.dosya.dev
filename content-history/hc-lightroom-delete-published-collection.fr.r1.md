---
{
  "articleId": "hc-lightroom-delete-published-collection",
  "locale": "fr",
  "revision": 1,
  "title": "Comprendre la suppression d’une collection publiée Lightroom",
  "summary": "Supprimez une collection publiée Lightroom en notant ce qui reste en ligne, puis révoquez les liens ou retirez les ressources dosya séparément si nécessaire.",
  "category": "integrations",
  "articleSlug": "lightroom-delete-published-collection",
  "status": "published",
  "lastReviewed": "2026-10-30",
  "verification": "Vérifié dans apps/lightroom/dosya.lrdevplugin/DosyaGallery.lua, apps/lightroom/dosya.lrdevplugin/DosyaPublishServiceProvider.lua, apps/lightroom/README.md, apps/web/src/pages/shared.tsx et apps/api/src/pages/api/shares/[id]/revoke.ts le 14/10/2026. Aucun comportement en production testé ; cette révision attend sa publication.",
  "related": [
    "hc-lightroom-publish-gallery",
    "hc-lightroom-edit-gallery-options"
  ],
  "keywords": [
    "supprimer une collection publiée Lightroom",
    "cycle de vie des galeries Lightroom",
    "aide dosya",
    "intégration au stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "96485e37cac7e9f6b8f6ad472e2c313c089afa9207d70a14e39e7231f3458bc4"
}
---
Supprimer une collection publiée retire seulement son lien de publication local dans Lightroom. Le module conserve volontairement en ligne la galerie dosya, son dossier, ses fichiers et son lien de partage pour qu’une erreur de catalogue ne détruise pas la livraison au client.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-delete-published-collection-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-delete-published-collection-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-delete-published-collection-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-delete-published-collection-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-delete-published-collection-help-workflow-2026-10-14.webp" alt="Processus de suppression d’une collection publiée Lightroom : notez le lien de galerie, confirmez qu’elle reste en ligne, révoquez le lien dans Partagé → Par moi et retirez séparément les fichiers conservés si nécessaire." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Le schéma distingue la suppression de collection Lightroom, la révocation de son lien enregistré dans <strong>Partagé → Par moi</strong> et la suppression des fichiers cloud conservés. <a class="workflow-map-full" href="/screenshots/lightroom-delete-published-collection-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-delete-published-collection-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-delete-published-collection-help-workflow-2026-10-14-dark.webp">Agrandir la capture</a>.</figcaption></figure>

## Étapes

1. Avant de supprimer, sélectionnez la collection et utilisez **Library > Plug-in Extras > Copy gallery link**. Notez l’URL, le nom de la collection et le dossier dosya pour identifier les ressources conservées.
2. Vérifiez si vous voulez seulement retirer la collection Lightroom. Cette action ne révoque pas l’accès des destinataires et ne libère pas de stockage cloud.
3. Supprimez la collection publiée dans Lightroom. Lisez **The dosya gallery stays online**, qui indique que la galerie, les photos et le lien restent inchangés.
4. Ouvrez l’URL enregistrée en navigation privée. Il est normal qu’elle reste disponible, sous réserve du mot de passe, de l’expiration ou du contrôle des destinataires existants.
5. Pour mettre fin à l’accès, ouvrez **Partagé → Par moi** dans dosya, retrouvez l’URL ou le nom de galerie enregistré, choisissez **Révoquer** et confirmez la révocation irréversible. La page d’intégration Lightroom indique seulement l’état des galeries ; elle n’offre pas cette commande de révocation.
6. Pour libérer aussi du stockage, examinez les fichiers conservés dans dosya et supprimez-les ou mettez-les à la corbeille séparément. Révoquer seulement le lien laisse les octets du dossier dans le stockage cloud.

**Rupture irréversible.** La suppression dans Lightroom rompt la relation distante de collection enregistrée dans le catalogue. Recréer une collection de nom similaire crée un nouvel objet local ; ne supposez pas qu’il reprend l’ancienne galerie.

**Retirer une photo est différent.** Retirer une photo d’une collection publiée active la masque dans la galerie. Le réglage du service décide si son fichier cloud reste en place ou rejoint la corbeille dosya récupérable ; le module ne le supprime jamais définitivement.

## Résultat attendu

La collection Lightroom a disparu, mais l’URL dosya notée et les fichiers restent disponibles jusqu’à la révocation explicite du lien ou au retrait du contenu cloud dans dosya.

## Guides associés

- [Publier une galerie](/integrations/lightroom-publish-gallery)
- [Modifier les options de galerie](/integrations/lightroom-edit-gallery-options)