---
{
  "articleId": "hc-desktop-map-filters",
  "locale": "fr",
  "revision": 1,
  "title": "Filtrer la carte photo de bureau",
  "summary": "Filtrez la carte de bureau par sous-arborescence de dossiers ou plage de dates locales inclusives, observez la mise à jour immédiate des repères et réinitialisez les critères avec Effacer.",
  "category": "desktop",
  "articleSlug": "desktop-map-filters",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification locale du 14/10/2026 d’après les sources apps/desktop/src/renderer/components/map/MapFilterPanel.tsx, apps/desktop/src/renderer/pages/MapPage.tsx, apps/desktop/src/renderer/lib/map/map-pins.ts et apps/desktop/tests/e2e/map.spec.ts. Les contrôles Everywhere/folder, la portée récursive des dossiers, les bornes inclusives des jours en heure locale, le repli sur l’heure d’importation sans date de prise de vue, les requêtes immédiates, le comportement d’Effacer et l’indépendance vis-à-vis de l’emplacement approximatif ont été vérifiés. Le comportement en production n’a pas été retesté.",
  "related": [
    "hc-file-map",
    "hc-review-duplicates"
  ],
  "keywords": [
    "filtres de la carte de bureau",
    "Carte de bureau, doublons et contenus multimédias",
    "Assistance dosya",
    "stockage cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "4258fc5e2ec132db0ce48be460a97e5ecd66f37eaa8f63e78ed43d4a052834da"
}
---
Dans l’application de bureau, filtrez la carte par dossier et plage de dates **De**/**À**. Il n’y a ni filtre de type de fichier ni bouton Apply : chaque modification lance une requête immédiate et cadre les repères correspondants.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-map-filters-workflow-map-2026-10-14.webp" data-light-href="/screenshots/desktop-map-filters-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/desktop-map-filters-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-map-filters-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-map-filters-workflow-map-2026-10-14.webp" alt="Filtres de la carte de bureau : Everywhere ou une sous-arborescence de dossiers autorisée, dates « From » et « To » incluses." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Effacer réinitialise le dossier et les dates sélectionnés, tandis qu’un rôle limité à un dossier restreint la vue à la sous-arborescence qui lui est attribuée. <a class="workflow-map-full" href="/screenshots/desktop-map-filters-workflow-map-2026-10-14.webp" data-light-href="/screenshots/desktop-map-filters-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/desktop-map-filters-workflow-map-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Avant de commencer

Ouvrez **Carte** dans l’espace de travail voulu. Le sélecteur de dossiers répertorie les dossiers disponibles dans la zone à laquelle vous avez accès. **Partout** supprime le choix facultatif d’un dossier plus précis ; pour un membre limité à un dossier, l’API limite cette requête au dossier attribué et à ses descendants. Les filtres ne modifient que la requête de la carte actuelle.

## Étapes

1. Ouvrez le sélecteur de dossiers et choisissez un dossier. Ses descendants sont inclus récursivement : les éléments localisés des dossiers imbriqués restent éligibles.
2. Définissez **De** pour inclure les enregistrements à partir de 00:00:00 ce jour-là dans le calendrier local.
3. Définissez **À** pour inclure les enregistrements jusqu’à 23:59:59 ce jour-là, selon le calendrier local. La date de prise de vue est utilisée lorsqu’elle est disponible ; sinon, le filtrage utilise l’heure d’importation.
4. Observez la mise à jour des repères après chaque changement. Utilisez séparément **Afficher les positions approximatives** pour inclure les repères associés à l’adresse IP d’importation.
5. Sélectionnez **Effacer** pour effacer le dossier choisi et les deux dates. Le bouton apparaît uniquement lorsqu’au moins un de ces trois contrôles est actif. Un membre limité à un dossier revient à la sous-arborescence attribuée, sans obtenir une vue de l’ensemble de l’espace de travail.

<figure class="help-screenshot"><a href="/screenshots/desktop-app-overview-2026-10-13.webp"><img src="/screenshots/desktop-app-overview-2026-10-13.webp" alt="Contexte de l’espace de travail dosya utilisé pour choisir la sous-arborescence de dossiers que la carte doit interroger." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>L’espace de travail actif détermine à la fois les dossiers proposés et les résultats de localisation auxquels les filtres s’appliquent. <a href="/screenshots/desktop-app-overview-2026-10-13.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

Le filtrage ne réécrit aucune métadonnée enregistrée. Les limites de jour local signifient qu’une même date sélectionnée peut représenter des horodatages Unix différents selon le fuseau horaire du système.

## Résultat attendu

Seuls les repères de la sous-arborescence sélectionnée et de l’intervalle de dates inclusif restent affichés. Effacer rétablit la requête la plus large autorisée par votre rôle, en conservant le réglage actuel de l’emplacement approximatif ; l’accès limité à un dossier reste ancré dans sa sous-arborescence.

## Résolution des problèmes

Si une photo apparaît en dehors de la date attendue, vérifiez si elle possède un horodatage de prise de vue ; à défaut, l’heure d’importation est utilisée. Vérifiez également le fuseau horaire actuel de l’ordinateur avant de comparer les limites de la journée.

Si un élément imbriqué manque après le choix d’un parent, effacez les dates et vérifiez qu’il a des coordonnées GPS utilisables ou un emplacement approximatif. **Aucune épingle à afficher** peut indiquer que tous les repères restants sont approximatifs et que leur affichage est désactivé.

## Guides associés

- [Explorer la carte](/files/file-map)
- [Examiner les doublons](/files/review-duplicates)
