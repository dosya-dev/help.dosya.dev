---
{
  "articleId": "hc-mobile-photo-map",
  "locale": "fr",
  "revision": 1,
  "title": "Explorer les photos géolocalisées sur la carte mobile",
  "summary": "Utilisez les repères et groupes de la carte photo mobile limités à l’espace de travail. Comprenez le cache de cinq minutes et ouvrez le bon fichier ou dossier depuis un lieu.",
  "category": "files",
  "articleSlug": "mobile-photo-map",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Sources vérifiées localement le 2026-10-14 : apps/mobile/app/map.tsx, apps/mobile/src/map/api.ts, apps/mobile/src/map/map-page/main.js, apps/mobile/src/map/mapHtml.generated.ts. Comportement en production non testé ; révision en attente de publication.",
  "related": [
    "hc-mobile-browse",
    "hc-review-duplicates"
  ],
  "keywords": [
    "carte photo mobile",
    "outils de fichiers mobiles",
    "aide dosya",
    "stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "f36fd3ad8acff0c2c94f5658dd4770913f8b5a1349e71fcb5959f6ca1e92b823"
}
---
La **Carte** mobile place les fichiers et dossiers géolocalisés de l’espace de travail. Seuls l’identifiant, la longitude, la latitude et le type sont transmis à la page cartographique locale. Les repères ne contiennent ni nom de fichier ni miniature.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-photo-map-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-photo-map-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-photo-map-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-photo-map-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-photo-map-help-workflow-2026-10-14.webp" alt="Processus de carte photo : choix d’espace, déploiement d’un groupe ou ouverture de son premier élément selon son type, repère individuel et vérification du fichier ou dossier." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Processus de carte photo : vérifiez l’espace de travail, déployez un groupe de repères ou ouvrez son premier élément renvoyé, puis vérifiez la destination, fichier ou dossier, selon le type enregistré du repère. <a class="workflow-map-full" href="/screenshots/mobile-photo-map-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-photo-map-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-photo-map-help-workflow-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

Le cache des repères est considéré comme à jour pendant 5 minutes : il est réutilisable, sans actualisation programmée. La carte cadre les repères une fois par espace de travail, puis conserve vos déplacements et votre zoom lors des nouvelles récupérations.

## Étapes

1. Vérifiez l’espace de travail actif, puis ouvrez **Paramètres** → **Carte**.
2. Attendez la carte et la requête de repères. Lisez **_N_ localisés** si des points existent.
3. Déplacez la carte et zoomez sur la zone attendue. Touchez un groupe pour vous rapprocher, même sans libellés ni fond cartographique.
4. Si un groupe ne peut dépasser le plafond de regroupement, touchez-le pour ouvrir son premier élément renvoyé, fichier ou dossier.
5. Touchez un repère pour l’ouvrir. dosya choisit la route de fichier ou dossier selon son type enregistré.
6. Pour un fichier, vérifiez le nom, l’aperçu et les détails. Pour un dossier, vérifiez le titre et le contenu avant d’agir.

### Fonctionnement des groupes de repères

MapLibre regroupe les coordonnées proches dans un rayon de 60 pixels. À fort zoom, des éléments aux mêmes coordonnées ne peuvent se séparer. Un toucher ouvre alors le premier élément du groupe selon son type enregistré, vers une destination de type visionneuse de fichier ou dossier. Revenez à la carte ou utilisez la liste de fichiers pour inspecter les autres.

L’écran compte les repères placés, sans détail serveur GPS/approximatif/en attente. **Pas encore de photos géolocalisées** signifie que la requête réussie n’a renvoyé aucun repère. **Impossible de charger la carte.** indique un échec de requête d’espace de travail ou de réseau et propose **Réessayer**.

### Fond cartographique ou importations récentes absents

dosya teste le fond cartographique séparément. Sans tuiles, il dessine un fond uni clair ou sombre et place toujours les coordonnées. Les nouveaux lieux importés ou analysés ne déclenchent aucun minuteur de cinq minutes. Une fois le cache périmé, une ouverture ultérieure de Carte peut relancer la récupération. Après une erreur de requête, **Réessayer** relance immédiatement celle des repères.

## Résultat attendu

La carte affiche les éléments localisés de l’espace de travail actif, déploie les groupes ordinaires et ouvre le fichier ou dossier correspondant au repère touché. L’absence de libellés, de miniatures ou de tuiles n’empêche pas cette navigation.

## Guides associés

- [Parcourir les fichiers sur mobile](/files/mobile-browse-files)
- [Examiner les doublons](/files/review-duplicates)
