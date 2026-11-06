---
{
  "articleId": "hc-map-open-marker-file",
  "locale": "fr",
  "revision": 1,
  "title": "Ouvrir un fichier depuis son repère sur la carte",
  "summary": "Identifiez les repères de photos, fichiers et dossiers sur Carte, ouvrez l’élément voulu dans chaque client et gérez les groupes et les positions approximatives.",
  "category": "files",
  "articleSlug": "map-open-marker-file",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérifié localement le 2026-10-14 dans apps/web/src/pages/map.tsx, apps/desktop/src/renderer/pages/MapPage.tsx, apps/mobile/app/map.tsx et apps/api/src/pages/api/map/pins.ts ; le routage des repères en production n’a pas été testé dans cette révision.",
  "related": [
    "hc-file-map",
    "hc-preview-files"
  ],
  "keywords": [
    "ouvrir un fichier depuis un repère",
    "processus de carte photo",
    "aide dosya",
    "stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "f4d19c633fd9321ee6ec1d31376d94855b26f9dddc5e6dfd423afc99685a40a7"
}
---
Un repère peut représenter une image matricielle, un autre type de fichier ou un dossier. Vérifiez sa forme et l’origine de sa position avant de l’ouvrir, surtout si plusieurs importations partagent des coordonnées approximatives.

<figure class="help-screenshot"><a href="/screenshots/map-open-marker-file-help-workflow-2026-10-14.webp"><img src="/screenshots/map-open-marker-file-help-workflow-2026-10-14.webp" alt="Processus d’ouverture des repères : vignettes de photos, icônes de fichiers et dossiers, repères approximatifs et groupes numérotés." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Associez la vignette ou l’icône au type d’élément, puis vérifiez la visionneuse ou le dossier ouvert au lieu de vous fier aux seules coordonnées. <a href="/screenshots/map-open-marker-file-help-workflow-2026-10-14.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Étapes

1. Ouvrez **Carte** dans le bon espace de travail et appliquez les filtres de dossier ou de date nécessaires.
2. Sur le web ou sur ordinateur, identifiez le repère : les images matricielles compatibles peuvent avoir une vignette, les autres fichiers une icône de fichier et les dossiers une icône de dossier. Un repère approximatif a aussi un aspect distinctif.
3. Si le repère porte un nombre, sélectionnez-le pour déplier le groupe avant de choisir un élément. Sur le web ou sur ordinateur, un groupe impossible à déplier ouvre le premier fichier de l’échantillon ; il peut différer de sa couverture visible.
4. Sélectionnez un repère individuel. Le web et l’application de bureau ouvrent le fichier dans la visionneuse ou **Fichiers** avec le dossier choisi.
5. Sur mobile, choisissez le repère simple : l’application ouvre l’écran du fichier ou du dossier selon son type.
6. Vérifiez le nom, le dossier et l’aperçu après la navigation. Fermez la visionneuse ou revenez à Carte si l’élément n’est pas celui voulu.

<figure class="help-screenshot"><a href="/screenshots/mobile-app-overview-2026-10-13.webp"><img src="/screenshots/mobile-app-overview-2026-10-13.webp" alt="Référence mobile dosya : suivre un repère simple vers la route du fichier ou dossier correspondant sur iPhone ou Android." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>La carte mobile envoie l’identifiant et le type du repère à l’application, qui choisit la route de fichier ou de dossier. <a href="/screenshots/mobile-app-overview-2026-10-13.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

Un repère individuel de fichier ouvre exactement ce fichier ; un repère de dossier ouvre le dossier correspondant. Ouvrir un repère ne déplace, ne modifie, ne télécharge ni ne partage l’élément stocké.

Seuls les éléments renvoyés pour les droits du membre actuel deviennent des repères. Les fichiers supprimés, masqués ou entièrement verrouillés sont omis. Un membre limité à un dossier ne voit que les coordonnées de la sous-arborescence attribuée.

## Dépannage

- **La vignette diffère du fichier ouvert.** Vous avez probablement choisi un groupe impossible à déplier plutôt qu’un repère individuel. Sur le web ou sur ordinateur, sa couverture utilise un des six éléments échantillonnés au maximum, et il ouvre le premier fichier échantillonné.
- **Un groupe composé uniquement de dossiers ne réagit pas sur le web ou sur ordinateur.** Zoomez ou changez les filtres pour séparer les repères, puis choisissez une icône de dossier individuelle.
- **Un fichier n’a pas de repère.** Vérifiez ses coordonnées GPS EXIF ou son origine d’importation, attendez les analyses en cours et confirmez qu’il n’est ni masqué, ni supprimé, ni verrouillé.
- **La position semble fausse.** Un repère approximatif décrit le réseau d’importation. Traitez-le comme un contexte approximatif et vérifiez les détails du fichier ouvert.

## Guides associés

- [Explorer les fichiers sur la carte](/files/file-map)
- [Prévisualiser les fichiers](/files/preview-files)
