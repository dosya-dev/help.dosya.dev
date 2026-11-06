---
{
  "articleId": "hc-media-check-image-dimensions",
  "locale": "fr",
  "revision": 1,
  "title": "Vérifier les dimensions d’une image dans dosya",
  "summary": "Lisez les dimensions dans la visionneuse mobile, distinguez taille décodée et métadonnées serveur et ne prenez pas les pixels d’un dérivé HEIC pour ceux de l’original.",
  "category": "files",
  "articleSlug": "media-check-image-dimensions",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification du code local le 2026-10-14 avec apps/mobile/src/viewer/stages/ImageStage.tsx, apps/mobile/src/viewer/viewerModel.ts et apps/mobile/src/viewer/imageSource.ts. Le comportement en production n’a pas été testé ; cette révision attend sa publication.",
  "related": [
    "hc-preview-files",
    "hc-file-details"
  ],
  "keywords": [
    "vérifier les dimensions d’une image",
    "détails d’inspection des métadonnées média",
    "aide dosya",
    "stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "85954e39fac94848b819dddf4366e835e330475a5e1e826e74dba6de06b46938"
}
---
La visionneuse mobile dosya obtient les dimensions du décodeur natif après chargement de l’image. L’API des fichiers ne stocke ni ne renvoie la largeur et la hauteur pour cet affichage.

<figure class="help-screenshot"><a href="/screenshots/media-check-image-dimensions-help-workflow-2026-10-14.webp"><img src="/screenshots/media-check-image-dimensions-help-workflow-2026-10-14.webp" alt="Processus sombre en quatre étapes : Fichiers, aperçu d’image, dimensions affichées et vérification après actualisation." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>L’image du processus indique d’ouvrir un média, de comparer l’aperçu et les détails, de confirmer les dimensions affichées et de rouvrir la vue. <a href="/screenshots/media-check-image-dimensions-help-workflow-2026-10-14.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

**Choisissez un fichier test fiable**

Utilisez un JPEG ou PNG pour vérifier les dimensions d’origine en pixels. Sur mobile, un HEIC peut être affiché via une vignette générée : la largeur et la hauteur peuvent donc décrire ce dérivé décodé, pas l’original intact. Comparez au fichier d’origine avant impression, conception ou analyse d’investigation.

## Étapes

1. Ouvrez **Fichiers** dans l’application mobile dosya et choisissez l’image voulue. Vérifiez d’abord le nom et le dossier pour ne pas confondre un dérivé homonyme avec l’original.
2. Attendez la fin du chargement. La visionneuse adapte toute la photo à l’écran, sans la rogner pour le remplir.
3. Lisez les métadonnées sous le nom. Si le décodeur fournit la taille naturelle, dosya ajoute une valeur comme **4032 x 3024** près de la taille, du type et de la date de création.
4. Tournez l’appareil ou zoomez si utile, mais ne prenez pas la taille rendue à l’écran pour un nouveau nombre de pixels. Ces actions ne modifient pas le fichier.
5. Pour une mesure critique, téléchargez l’original par un client autorisé et comparez ses dimensions au résultat de la visionneuse.

<figure class="help-screenshot"><a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="Aperçu web de Campaign overview.png avec le panneau Détails ouvert." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>La capture montre l’interface d’aperçu commune et Détails ; pour cette tâche, lisez les dimensions décodées dans la visionneuse mobile dosya. <a href="/screenshots/preview-supported-image-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

**Si les dimensions n’apparaissent pas**

Le libellé dynamique reste absent tant que le chargeur natif ne fournit pas deux valeurs non nulles. Une erreur réseau, de décodage, d’accès ou de format peut donc ne laisser que les métadonnées serveur. Réessayez après reconnexion, vérifiez l’absence de masquage ou de verrou du fichier pour ce membre et testez un JPEG ou PNG connu.

La visionneuse web illustrée montre l’aperçu du fichier et **Détails** communs ; ce panneau contient des informations d’identité et de stockage, pas les dimensions décodées. Pour cette tâche, utilisez la ligne de métadonnées mobile.

## Résultat attendu

Après décodage d’une image compatible, la visionneuse mobile affiche la largeur et la hauteur en pixels. La consultation, la rotation et le zoom conservent les octets stockés et la version.

## Guides associés

- [Prévisualiser les fichiers](/files/preview-files)
- [Détails du fichier](/files/file-details)
