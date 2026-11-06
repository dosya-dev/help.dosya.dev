---
{
  "articleId": "hc-lightroom-remove-gallery-photo",
  "locale": "fr",
  "revision": 1,
  "title": "Retirer une photo d’une galerie Lightroom",
  "summary": "Retirez une photo publiée, choisissez de conserver son fichier ou de le mettre à la corbeille récupérable et vérifiez qu’elle n’apparaît plus dans la galerie client.",
  "category": "integrations",
  "articleSlug": "lightroom-remove-gallery-photo",
  "status": "published",
  "lastReviewed": "2026-10-30",
  "verification": "Sources vérifiées localement le 14/10/2026 dans apps/lightroom/dosya.lrdevplugin/DosyaPublishServiceProvider.lua, apps/lightroom/dosya.lrdevplugin/DosyaGallery.lua, apps/lightroom/tests/delete_sort_test.lua et apps/api/src/pages/api/galleries/[id]/items/remove.ts. Aucun changement dans Lightroom ni dans une galerie de production. Vérification ciblée le 23/10/2026 : apps/web/src/components/files-sidebar.tsx utilise common.label.deleted pour le filtre des fichiers cloud récupérables. Seul le contrôle cité côté propriétaire a été corrigé, de Trash à Deleted ; le fonctionnement de la corbeille et les commandes anglaises du module Lightroom sont inchangés. Aucune modification en production.",
  "related": [
    "hc-lightroom-publish-gallery",
    "hc-lightroom-edit-gallery-options"
  ],
  "keywords": [
    "retirer une photo de galerie Lightroom",
    "cycle de vie des galeries Lightroom",
    "aide dosya",
    "intégration au stockage cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "5e8e8691c62324c69e90d43e9ea089c006d7941282d7e58b22ce54c8c707c2af"
}
---
Retirer une photo d’une collection publiée la retire d’abord de la galerie client. Le paramètre **When a photo is removed:** du service de publication décide si le fichier dosya reste dans le dossier de galerie ou rejoint la corbeille récupérable ; aucun des deux choix ne le supprime définitivement.


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-remove-gallery-photo-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-remove-gallery-photo-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-remove-gallery-photo-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-remove-gallery-photo-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-remove-gallery-photo-help-workflow-2026-10-14.webp" alt="Processus en quatre étapes : ouvrir la collection publiée, retirer sa photo, tester la galerie sans session connectée et retrouver le fichier conservé ou mis à la corbeille." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Processus en quatre étapes : ouvrir la collection publiée, retirer sa photo, tester la galerie sans session connectée et retrouver le fichier conservé ou mis à la corbeille. <a class="workflow-map-full" href="/screenshots/lightroom-remove-gallery-photo-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-remove-gallery-photo-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-remove-gallery-photo-help-workflow-2026-10-14-dark.webp">Agrandir la capture</a>.</figcaption></figure>

## Étapes

1. Ouvrez le module **Library** de Lightroom Classic et sélectionnez la collection publiée dans **Publish Services → dosya.dev**.
2. Ouvrez les paramètres de ce service de publication et lisez **When a photo is removed:** avant de modifier la collection. **Hide it from the gallery (keep the file)** est la valeur par défaut ; **Hide it and move the file to dosya trash** ajoute une demande de mise à la corbeille.
3. Sélectionnez la photo publiée voulue et retirez-la de cette collection. Lightroom met ce retrait en attente de publication.
4. Choisissez **Publish** pour la collection. Si le retrait de l’élément de galerie échoue pour une raison autre qu’un élément introuvable, le module le garde en attente sans annoncer une réussite.
5. Ouvrez le lien de galerie dans un navigateur sans session connectée et vérifiez l’absence de la photo. Les sélections existantes de cet élément sont aussi supprimées lorsque le serveur le retire.
6. Vérifiez **Fichiers** ou **Supprimé le** dans dosya, selon le réglage enregistré. Un échec de mise à la corbeille peut laisser la photo masquée pour les clients, avec un avertissement indiquant que son fichier reste dans le dossier de galerie.

La demande de retrait de galerie accepte au plus 1 000 identifiants de fichiers à la fois. Le module confirme chaque retrait Lightroom réussi avant les éventuels déplacements vers la corbeille : leur échec ne réinscrit donc pas la photo à la publication suivante.


<figure class="help-screenshot"><a href="/screenshots/lightroom-integration-overview-2026-10-13.webp"><img src="/screenshots/lightroom-integration-overview-2026-10-13.webp" alt="Référence « Retirer une photo d’une galerie Lightroom » : carte de titre de l’intégration Lightroom Classic illustrée d’un diaphragme photo." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Référence « Retirer une photo d’une galerie Lightroom » : carte de titre de l’intégration Lightroom Classic illustrée d’un diaphragme photo. <a href="/screenshots/lightroom-integration-overview-2026-10-13.webp">Agrandir la capture</a>.</figcaption></figure>

## Résultat attendu

La photo choisie disparaît de la galerie publique. Par défaut, son fichier dosya reste en ligne dans le dossier de galerie ; avec l’option corbeille, il rejoint la corbeille récupérable, sauf échec du déplacement signalé par le module. Ce processus n’effectue aucune suppression définitive.

Si le module affiche **photos were removed from the gallery but their files could not be moved to the dosya trash**, ne relancez pas sans cesse la publication. Vérifiez le retrait côté client, puis résolvez l’erreur indiquée de droits, de verrouillage, de stockage ou de connexion avant de déplacer séparément le fichier.

## Guides associés

- [Publier une galerie](/integrations/lightroom-publish-gallery)
- [Modifier les options de galerie](/integrations/lightroom-edit-gallery-options)