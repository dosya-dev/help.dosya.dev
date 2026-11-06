---
{
  "articleId": "hc-media-verify-video-duration",
  "locale": "fr",
  "revision": 1,
  "title": "Vérifier la durée vidéo et les détails du fichier",
  "summary": "Vérifiez la durée vidéo après chargement du lecteur mobile, comparez-la à la chronologie et distinguez métadonnées du décodeur et détails du fichier stockés.",
  "category": "files",
  "articleSlug": "media-verify-video-duration",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification du code local le 2026-10-14 avec apps/mobile/src/viewer/stages/VideoStage.tsx, apps/mobile/src/viewer/stages/VlcVideoStage.tsx, apps/mobile/src/viewer/viewerModel.ts et apps/mobile/src/files/download.ts. Le comportement en production n’a pas été testé ; cette révision attend sa publication.",
  "related": [
    "hc-preview-files",
    "hc-file-details"
  ],
  "keywords": [
    "vérifier la durée d’une vidéo",
    "détails d’inspection des métadonnées média",
    "aide dosya",
    "stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "746921cfdecbab37258c5914ce9eda6002e15f6aa0068fdee8f82233006c737a"
}
---
La durée vidéo dans la visionneuse mobile dosya vient du lecteur actif après chargement de l’état média. Ce n’est pas un champ stocké dans la fiche générale du fichier.

<figure class="help-screenshot"><a href="/screenshots/media-verify-video-duration-help-workflow-2026-10-14.webp"><img src="/screenshots/media-verify-video-duration-help-workflow-2026-10-14.webp" alt="Processus sombre en quatre étapes : fichier vidéo, commandes, comparaison de durée, confirmation de lecture et actualisation." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Suivez les cartes : ouvrez une vidéo, comparez sa durée, la taille et le format du fichier, lisez un passage contrôlé et rouvrez le résultat. <a href="/screenshots/media-verify-video-duration-help-workflow-2026-10-14.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

**Avant de comparer les valeurs**

Vérifiez le nom exact, la taille et la version actuelle. Les dates de création et de modification ne sont pas des durées. La visionneuse mobile obtient une URL signée et laisse le lecteur natif, ou son repli VLC, fournir la durée si la plateforme choisie décode le contenu.

## Étapes

1. Ouvrez la vidéo depuis **Fichiers** dans l’application mobile dosya. Attendez la première image et les commandes, sans lire l’état de chargement initial.
2. Lisez la durée ajoutée aux métadonnées dès qu’elle devient positive. Comparez-la à la fin de la chronologie de lecture.
3. Allez près de la fin et lisez un court passage : la durée et la chronologie lisible doivent décrire la même version actuelle.
4. Revenez aux détails et comparez le nom, la taille stockée en octets, le type et la version. La vue générale ne doit pas nécessairement reproduire une durée dérivée du décodeur.
5. Si la plateforme ne décode pas le fichier, utilisez l’enregistrement autorisé et examinez la copie locale avec un lecteur compatible. L’enregistrement crée une copie distincte sur l’appareil sans changer le fichier cloud.

<figure class="help-screenshot"><a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="Aperçu web de Campaign overview.png avec son panneau Détails ouvert." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Cette capture montre l’aperçu et les Détails généraux ; le lecteur mobile fournit la durée vidéo après le début du décodage. <a href="/screenshots/preview-supported-image-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

**Si la durée n’apparaît jamais**

Une connexion lente, une autorisation média expirée, un codec incompatible ou une erreur de décodage peuvent empêcher le chargement. Le mobile attend 15 secondes la première image avant d’afficher **Chargement…**. Réessayez avec une connexion stable et vérifiez l’accès à la version actuelle déverrouillée.

Une extension reconnue ne garantit pas la compatibilité du codec avec l’appareil. L’aperçu web illustré affiche les métadonnées courantes ; pour cette tâche, la durée doit venir du lecteur mobile.

## Résultat attendu

Le lecteur fournit une durée finie cohérente avec la chronologie de la vidéo actuelle. La vérification ne change pas le fichier cloud et ne crée pas de version.

## Guides associés

- [Prévisualiser les fichiers](/files/preview-files)
- [Détails du fichier](/files/file-details)
