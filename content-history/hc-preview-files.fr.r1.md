---
{
  "articleId": "hc-preview-files",
  "locale": "fr",
  "revision": 1,
  "title": "Prévisualiser des fichiers sans les télécharger",
  "summary": "Ouvrez les images, PDF, médias, documents, textes, livres et archives compatibles dans le navigateur, puis utilisez la solution de repli sûre si un format n’a pas d’aperçu.",
  "category": "files",
  "articleSlug": "preview-files",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Visionneuse Fichiers anglaise et code web/API actuels vérifiés le 2026-10-14. Les captures utilisent un espace local isolé avec compte propriétaire, données API maîtrisées et fichiers fictifs. La vérification confirme visionneuse d’images, panneaux de détails et versions, navigation suivant/précédent, message de format incompatible, replis Ouvrir en tant que texte et Télécharger, échec de codec vidéo, limite de taille du texte, limite de conversion Office, lecteur PDF et branches d’archives. Les services de conversion en production, tous les codecs et tous les cas limites d’archives n’ont pas été testés. Ajout d’un schéma d’interface issu des commandes vérifiées, propre à la tâche.",
  "related": [
    "hc-search-files",
    "hc-download-files",
    "hc-version-history",
    "hc-contact-support"
  ],
  "keywords": [
    "aperçu de fichier",
    "visionneuse de fichiers",
    "aperçu PDF",
    "aperçu d’image",
    "aperçu vidéo",
    "aperçu audio",
    "aperçu d’archive",
    "fichier incompatible",
    "ouvrir en tant que texte"
  ],
  "sourceRevision": 2,
  "sourceHash": "a21f991a75807b9d3225f3667593f48a52164195530ee781f4c4cdc7768f3032"
}
---
Ouvrez **Fichiers** dans l’espace voulu, puis choisissez un nom de fichier ou son menu → **Voir**. Si dosya dispose d’une visionneuse web, le fichier s’ouvre en superposition. Il reste dans l’espace ; l’aperçu ne crée pas de téléchargement et ne modifie pas le fichier stocké.

<figure class="help-screenshot"><a href="/screenshots/file-preview-controls-map-2026-10-14.webp"><img src="/screenshots/file-preview-controls-map-2026-10-14.webp" alt="Schéma en quatre étapes : visionneuse de fichier, panneau de détails, navigation et téléchargement de secours." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Schéma d’interface : ouvrez la visionneuse, utilisez les commandes du format, vérifiez les détails et téléchargez seulement si nécessaire. <a href="/screenshots/file-preview-controls-map-2026-10-14.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Avant de commencer

- Vérifiez l’espace actif et choisissez un fichier d’essai sans risque.
- Vérifiez que votre rôle donne accès au fichier et au dossier. Un verrouillage complet peut exiger son mot de passe avant l’ouverture.
- Laissez le premier aperçu se préparer. Les visionneuses PDF et Office peuvent charger du code ou convertir un document avant de l’afficher.
- Gardez **Télécharger** comme repli pour les formats ou codecs non rendus par le navigateur.
- Considérez l’aperçu comme une vue de lecture, sans garantie de représenter toutes les fonctions de l’application d’origine.

## Étapes : ouvrez et parcourez un aperçu

1. Ouvrez **Fichiers** et trouvez le fichier.
2. Choisissez son nom, ou son menu puis **Voir**.
3. Examinez le fichier au centre. Le panneau **Détails** à droite indique la taille, le type, la région, l’auteur d’importation, les dates, l’origine et les nombres de liens de partage et de commentaires.
4. Les flèches gauche et droite parcourent les fichiers de la liste actuelle. La bande de vignettes en bas suit le même ordre.
5. Pour une image, utilisez le zoom dans l’en-tête ; pour une vidéo ou un fichier audio, les commandes multimédias. PDF, archives, livres, CSV, Markdown et texte ont leurs propres commandes.
6. Choisissez l’icône de téléchargement si une application locale doit lire les octets originaux.
7. Choisissez **×** ou appuyez sur Échap pour fermer.

<figure class="help-screenshot">
  <a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="Visionneuse web dosya affichant l’image fictive Campaign overview, avec zoom, navigation de fichiers et panneau Détails." width="1440" height="1000" loading="lazy" decoding="async" /></a>
  <figcaption>Une image compatible s’ouvre au centre de la visionneuse. La navigation, le zoom, le téléchargement et les détails du fichier restent accessibles autour. Les noms et les illustrations sont des données locales fictives. <a href="/screenshots/preview-supported-image-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption>
</figure>

## Formats gérés par la visionneuse actuelle

| Famille de fichiers | Comportement actuel du navigateur |
| --- | --- |
| Images | PNG, JPEG, GIF, WebP, AVIF, BMP, SVG, ICO et HEIC/HEIF ont un aperçu ; HEIC/HEIF peut recourir au décodage côté navigateur. |
| PDF | S’ouvre dans le lecteur PDF dosya avec pages, vignettes et recherche. |
| Vidéo et audio | Lecture intégrée si le navigateur reconnaît le codec. Une extension connue ne garantit pas le décodage dans tous les navigateurs. |
| Documents Office | DOCX, XLSX, PPTX et les autres formats Office/OpenDocument répertoriés peuvent préparer un aperçu PDF intégré et proposer **Ouvrir dans l’éditeur**. |
| Texte et code | Les formats compatibles s’ouvrent en texte, avec coloration syntaxique pour les petits fichiers. Markdown, CSV et TSV ont des vues structurées. |
| Livres et contacts | EPUB, MOBI, AZW3, FB2, CBZ et vCard ont des lecteurs dédiés. |
| Archives et images disque | ZIP, ISO et IMG compatibles ouvrent un navigateur d’entrées. Les autres formats peuvent proposer le téléchargement en repli. |


Ici, la compatibilité signifie que la visionneuse actuelle a un parcours pour ce format. L’aperçu dépend encore de la validité des octets du fichier, des médias pris en charge par le navigateur, de la conversion, de la taille et des droits.

## Étapes : utilisez le repli pour un fichier incompatible

1. Ouvrez le fichier dans la visionneuse.
2. Lisez la carte centrale : pour un type inconnu, elle indique l’absence d’aperçu.
3. Choisissez **Ouvrir en tant que texte** seulement si du texte brut est plausible. Le binaire peut produire des caractères illisibles, sans modifier le fichier.
4. Choisissez **Télécharger** pour ouvrir l’original dans une application compatible.
5. Si un fichier normalement compatible passe au repli, comparez l’extension et le type réel du contenu, puis essayez un autre navigateur actuel avant de signaler le problème.

<figure class="help-screenshot">
  <a href="/screenshots/preview-unsupported-file-2026-10-12.webp"><img src="/screenshots/preview-unsupported-file-2026-10-12.webp" alt="Visionneuse dosya avec Preview isn't available for this file type pour un fichier PSD fictif, et actions Open as text et Download." width="1440" height="1000" loading="lazy" decoding="async" /></a>
  <figcaption>Pour un format incompatible, les détails du fichier restent visibles et l’interface propose explicitement l’ouverture en tant que texte et le téléchargement en repli, sans visionneuse vide. <a href="/screenshots/preview-unsupported-file-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption>
</figure>

## Résultat attendu

Un fichier compatible apparaît dans la visionneuse web sans téléchargement séparé. Celle-ci identifie le fichier actuel, propose les commandes de lecture adaptées et permet de parcourir la liste courante.

Sans aperçu intégré, dosya propose clairement **Télécharger** et, pour les formats inconnus, éventuellement **Ouvrir en tant que texte**.

## Limites des aperçus et droits d’accès

- Les aperçus texte, Markdown, CSV et TSV sont limités à 2 Mo. Les fichiers textuels plus gros passent au téléchargement. La coloration syntaxique est limitée aux contenus plus petits, même si l’aperçu en texte brut fonctionne encore.
- Une conversion Office de plus de 20 Mo passe au repli au lieu d’ouvrir le PDF intégré. Le service de documents peut aussi ne pas pouvoir préparer le fichier.
- La lecture vidéo/audio dépend des codecs du navigateur. Une extension MP4, MOV, MKV ou audio décrit un conteneur ou une famille, sans garantir le décodage des flux internes.
- Le navigateur d’archives gère ZIP, ISO et les images disque compatibles. Les formats de livres proches de ZIP utilisent leur lecteur. Ce guide ne revendique pas le parcours de RAR, 7z, TAR ou GZ.
- L’aperçu respecte les règles de visibilité, les restrictions au dossier et les verrous, sans contourner les droits.
- Un aperçu n’est pas une conversion : télécharger ou renommer ne change pas le format sous-jacent.

## Dépannage

**La visionneuse indique que l’aperçu est indisponible.** Utilisez **Télécharger** puis l’application native du fichier. S’il peut contenir du texte, **Ouvrir en tant que texte** tente une lecture seule et peut afficher du binaire illisible.

**Un fichier texte est trop volumineux.** La visionneuse texte web s’arrête à 2 Mo. Téléchargez-le et utilisez un éditeur adapté aux gros fichiers.

**Une vidéo s’ouvre sans se lire.** Le navigateur ne prend pas en charge son codec. Téléchargez-la et utilisez un lecteur aux codecs plus variés, comme VLC.

**Un fichier Office reste sur Préparation de l’aperçu puis passe au repli.** Attendez un peu et réessayez une fois. Si cela persiste, utilisez **Ouvrir dans l’éditeur** ou **Télécharger**. Donnez à l’assistance le type, la taille approximative, l’heure et l’erreur expurgée.

**L’aperçu diffère de l’application d’origine ou semble incomplet.** Utilisez l’application d’origine pour valider une mise en page critique, modifier, utiliser des macros, objets intégrés ou fonctions propres à l’application.

**La visionneuse demande le mot de passe du verrou.** Saisissez le mot de passe reçu pour le fichier ou le dossier selon le processus de votre espace. Ne l’envoyez pas dans une demande d’assistance.

## Questions fréquentes

### Un aperçu télécharge-t-il le fichier dans mon dossier Downloads ?

Non. Le navigateur récupère les données nécessaires au rendu, mais ne crée pas de téléchargement local normal sauf si vous choisissez **Télécharger**.

### Puis-je prévisualiser des PDF, vidéos et archives ZIP ?

Oui. Les PDF utilisent le lecteur dosya, les vidéos compatibles avec le navigateur se lisent en place et les ZIP utilisent le navigateur d’archives. Les codecs et le contenu des archives peuvent imposer le repli.

### Puis-je modifier depuis l’aperçu ?

La visionneuse sert surtout à lire. Certaines images, vidéos, textes et fichiers Office compatibles proposent l’édition, mais c’est un processus distinct enregistrant une nouvelle version.

## Guides associés

- [Rechercher des fichiers dans le bon espace](/files/search-files)
- [Télécharger un ou plusieurs fichiers](/uploading/download-files)
- [Restaurer une ancienne version de fichier](/files/version-history)
- [Contacter l’assistance avec des informations utiles](/troubleshooting/contact-support)
