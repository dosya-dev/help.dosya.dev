---
{
  "articleId": "hc-desktop-map-clusters",
  "locale": "fr",
  "revision": 1,
  "title": "Déployer un groupe de repères de photos sur ordinateur",
  "summary": "Déployez les groupes denses sur la carte de bureau, comprenez le plafond de regroupement au zoom 16 et les compteurs, puis gérez les fichiers aux coordonnées identiques.",
  "category": "desktop",
  "articleSlug": "desktop-map-clusters",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Sources locales examinées le 2026-10-14 : apps/desktop/src/renderer/pages/MapPage.tsx, apps/desktop/src/renderer/lib/map/map-cluster.ts, apps/desktop/src/renderer/lib/map/map-pins.ts et apps/desktop/tests/e2e/map.spec.ts. Points vérifiés : rayon de 60 pixels, zoom maximal de regroupement de 16, déploiement, repli pour les points confondus, six échantillons représentatifs, compteurs abrégés et repères limités à la zone visible. Le comportement en production n’a pas été testé à nouveau.",
  "related": [
    "hc-file-map",
    "hc-review-duplicates"
  ],
  "keywords": [
    "groupes de repères sur la carte de bureau",
    "Carte de bureau, doublons et médias",
    "Aide dosya",
    "stockage cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "0c2661b46c2555955bba403bacd92d5ba237361fe1d69994e05b6f431aedbf1c"
}
---
La carte de bureau regroupe les repères proches pour garder les zones denses utilisables. Le regroupement utilise un **rayon de 60 pixels** jusqu’au niveau de zoom **16** et se recalcule sur la zone visible à chaque déplacement ou zoom.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-map-clusters-workflow-map-2026-10-14.webp" data-light-href="/screenshots/desktop-map-clusters-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/desktop-map-clusters-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-map-clusters-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-map-clusters-workflow-map-2026-10-14.webp" alt="Groupe sur la carte de bureau se déployant en repères distincts, avec un repli pour les coordonnées identiques." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>La sélection d’un groupe augmente le zoom jusqu’à séparer les repères ou, si leurs coordonnées sont identiques, à ouvrir un fichier comme solution de repli. <a class="workflow-map-full" href="/screenshots/desktop-map-clusters-workflow-map-2026-10-14.webp" data-light-href="/screenshots/desktop-map-clusters-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/desktop-map-clusters-workflow-map-2026-10-14-dark.webp">Ouvrez la capture en taille réelle</a>.</figcaption></figure>

## Avant de commencer

Ouvrez **Carte** avec au moins deux éléments géolocalisés proches et visibles. Un groupe de repères peut inclure des positions EXIF exactes et des positions IP d’importation approximatives si **Afficher les positions approximatives** est activé.

## Étapes

1. Repérez un groupe numéroté. Jusqu’à 999, le nombre s’affiche en entier. Au-delà, il est abrégé en milliers : 1 000 s’affiche **1k**.
2. Sélectionnez le groupe. La carte effectue une transition fluide vers le niveau de zoom de déploiement de Supercluster si ses membres peuvent se séparer.
3. Répétez jusqu’à voir des repères distincts. Sélectionnez un repère de fichier pour ouvrir sa visionneuse, ou un repère de dossier pour ouvrir le dossier.
4. Déplacez la carte : seuls les repères de la zone visible sont affichés. Un groupe peut donc changer selon la zone visible ou le zoom.

<figure class="help-screenshot"><a href="/screenshots/desktop-app-overview-2026-10-13.webp"><img src="/screenshots/desktop-app-overview-2026-10-13.webp" alt="Vue de l’espace de travail dosya sur ordinateur, avec la carte et ses groupes de repères." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>La sélection d’un repère individuel quitte la carte pour ouvrir la visionneuse du fichier ou la liste du dossier correspondant. <a href="/screenshots/desktop-app-overview-2026-10-13.webp">Ouvrez la capture en taille réelle</a>.</figcaption></figure>

Un groupe de repères peut utiliser en interne jusqu’à six éléments représentatifs et privilégie une photo matricielle comme couverture si possible. Ces échantillons ne limitent pas le nombre indiqué sur sa pastille.

## Résultat attendu

Un groupe standard se déploie en repères distincts sans modifier les coordonnées ni les métadonnées des fichiers. La navigation sur la carte reste en lecture seule.

## Dépannage

Les éléments aux coordonnées identiques ne peuvent pas être séparés dans l’espace, même au niveau maximal de regroupement. Si ce groupe de repères contient un fichier, sélectionnez-le au niveau maximal pour ouvrir le premier fichier de l’échantillon comme solution de repli.

Si un groupe de repères disparaît après un zoom ou un déplacement, revenez à la zone précédente ou retirez les filtres actifs de dossier et de date. Désactiver les positions approximatives peut aussi retirer tous les membres d’un groupe fondé sur l’IP d’importation.

## Guides associés

- [Explorez la carte](/files/file-map)
- [Examinez les doublons](/files/review-duplicates)
