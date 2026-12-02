---
{
  "articleId": "hc-free-browser-tools",
  "locale": "fr",
  "revision": 2,
  "title": "Utiliser les outils gratuits de dosya dans le navigateur",
  "summary": "Six outils gratuits sur dosya.dev/tools : retirer les métadonnées des photos, vérifier une somme de contrôle, estimer un RAID, un transfert ou le poids d’une vidéo. Sans compte ni envoi.",
  "category": "files",
  "articleSlug": "free-browser-tools",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "Vérification locale dans le code source le 2026-11-27, d’après src/lib/tools/registry.ts, src/pages/tools/index.astro, src/pages/tools/exif-remover.astro, src/pages/tools/checksum-calculator.astro, src/pages/tools/raid-calculator.astro, src/pages/tools/download-time-calculator.astro, src/pages/tools/file-size-converter.astro, src/pages/tools/video-file-size-calculator.astro et src/components/tools/ToolInvite.astro. Les outils n’ont pas été lancés dans un navigateur pour ce guide, et le fonctionnement hors ligne n’a pas été testé.",
  "related": [
    "hc-create-link",
    "hc-large-upload",
    "hc-nas-backup"
  ],
  "keywords": [
    "outils gratuits pour fichiers",
    "supprimer les données EXIF",
    "calcul de somme de contrôle",
    "calculateur RAID",
    "convertisseur de taille de fichier"
  ],
  "sourceRevision": 2,
  "sourceHash": "b8b4f88823012de60087a39692245f1f1afd8678e167170a7ba7161e0f6db081"
}
---
Nous proposons quelques outils gratuits sur [dosya.dev/tools](https://dosya.dev/tools/). Ils répondent à des questions rapides sur les fichiers, les photos et le stockage. Vous pouvez les utiliser sans vous connecter, et sans limite quotidienne.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/free-browser-tools-help-workflow-2026-11-27.webp" data-light-href="/screenshots/free-browser-tools-help-workflow-2026-11-27.webp" data-dark-href="/screenshots/free-browser-tools-help-workflow-2026-11-27-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/free-browser-tools-help-workflow-2026-11-27-dark.webp" type="image/webp" /><img src="/screenshots/free-browser-tools-help-workflow-2026-11-27.webp" alt="Quatre volets : ouverture de dosya.dev/tools, utilisation d’un outil sur la même page, fichiers qui restent dans le navigateur, téléchargement du résultat." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Les outils ne demandent aucun compte, et les fichiers que vous déposez ne quittent jamais votre navigateur. <a class="workflow-map-full" href="/screenshots/free-browser-tools-help-workflow-2026-11-27.webp" data-light-href="/screenshots/free-browser-tools-help-workflow-2026-11-27.webp" data-dark-href="/screenshots/free-browser-tools-help-workflow-2026-11-27-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Vos fichiers restent sur votre appareil

Deux outils traitent un fichier : la suppression EXIF et le calcul de somme de contrôle. Tous deux lisent le fichier dans l’onglet de votre navigateur. Le fichier n’est jamais envoyé à dosya ni à qui que ce soit.

Les quatre autres sont des calculateurs. Vous saisissez des nombres, et rien n’est envoyé. Chaque calculateur indique aussi la formule utilisée, pour que vous puissiez vérifier le résultat.

## Les six outils

### Suppression EXIF (EXIF remover)

La [suppression EXIF](https://dosya.dev/tools/exif-remover/) montre ce qu’une photo révèle sur vous, puis vous en fournit une copie sans ces informations.

- Déposez une ou plusieurs photos JPEG, PNG ou WebP sur la page. Les photos HEIC de l’iPhone ne sont pas encore prises en charge : exportez-les d’abord en JPEG.
- Pour chaque photo, la page liste ce qui a été trouvé, comme l’appareil, la date et la position GPS. Quand une position est présente, **See the location on a map** l’ouvre sur un site de cartographie public.
- Sélectionnez **Download clean copy**. Le nouveau fichier garde le nom d’origine, suivi de **-clean**. Avec plusieurs photos, **Download all clean copies** les enregistre ensemble.
- L’image n’est pas réencodée, la qualité ne change donc pas. Le profil de couleur et l’orientation sont conservés. Les miniatures intégrées, les notes du fabricant et les données ajoutées après l’image, comme la vidéo d’une photo animée, sont supprimées.
- Une photo peut peser jusqu’à 200 Mo.

L’outil ne peut pas masquer ce qui est visible sur l’image elle-même, comme un panneau de rue.

### Calcul de somme de contrôle (Checksum calculator)

Le [calcul de somme de contrôle](https://dosya.dev/tools/checksum-calculator/) confirme qu’un téléchargement est complet et intact.

- Déposez n’importe quel fichier. La page calcule MD5, SHA-1, SHA-256 et SHA-512.
- Collez la valeur qui vous a été fournie dans **Compare with a checksum you were given**. Majuscules, minuscules et espaces n’ont pas d’importance.
- Au-delà de 2 Go, seul MD5 est calculé, car le calcul SHA nécessite de charger tout le fichier en mémoire.
- Préférez SHA-256 quand vous avez le choix. MD5 et SHA-1 détectent un téléchargement endommagé, mais peuvent être falsifiés volontairement.

### Calculateur RAID (RAID calculator)

Le [calculateur RAID](https://dosya.dev/tools/raid-calculator/) calcule l’espace que vous offre une grappe. Choisissez RAID 0, 1, 5, 6, 10 ou JBOD, le nombre de disques et la taille de chaque disque. Il indique l’espace utilisable, la part réservée à la protection et le nombre de pannes de disque tolérées. Les résultats s’affichent en To et en Tio.

Le RAID maintient un NAS en marche quand un disque lâche. Il ne remplace pas une sauvegarde hors site.

### Calcul du temps de téléchargement (Download time calculator)

Le [calcul du temps de téléchargement](https://dosya.dev/tools/download-time-calculator/) estime la durée d’un transfert. Saisissez la taille du fichier et le débit de votre connexion en kbit/s, Mbit/s, Gbit/s ou Mo/s. Il s’applique aux importations comme aux téléchargements, et compare les débits des connexions courantes.

### Convertisseur de taille de fichier (File size converter)

Le [convertisseur de taille de fichier](https://dosya.dev/tools/file-size-converter/) convertit les tailles en octets, Ko, Mo, Go, To et Po, ainsi qu’en unités binaires de Kio à Pio. Toutes les valeurs se mettent à jour pendant la saisie. Il explique aussi pourquoi un disque neuf de 1 To affiche environ 931 Go.

### Calcul de taille de fichier vidéo (Video file size calculator)

Le [calcul de taille de fichier vidéo](https://dosya.dev/tools/video-file-size-calculator/) estime le poids d’une vidéo. Choisissez la résolution, la fréquence d’images, le codec et la durée. Parmi les codecs proposés : H.264, H.265, AV1 et ProRes. Vous pouvez aussi saisir votre propre débit vidéo et audio pour un chiffre plus précis.

## Étapes : utiliser un outil

1. Allez sur [dosya.dev/tools](https://dosya.dev/tools/) et sélectionnez **Open tool** sur la carte voulue.
2. Déposez un fichier ou remplissez les champs. Les résultats s’affichent sur la même page.
3. Pour la suppression EXIF, téléchargez la copie nettoyée avant de quitter la page. Rien n’est conservé une fois l’onglet fermé.

## Résultat attendu

Vous obtenez la réponse ou le fichier nettoyé dans votre navigateur. Rien n’apparaît dans votre compte dosya : les outils en sont indépendants.

## Utiliser les résultats avec dosya

- **Stocker une photo nettoyée.** Importez la copie nettoyée comme n’importe quel autre fichier. Quand vous partagez des photos par lien, l’option **Remove photo metadata.** retire aussi ces détails pour les destinataires. Consultez [comment créer un lien de partage](/sharing/create-link).
- **Préparer une grosse importation.** Utilisez le calcul du temps de téléchargement, puis lisez [importer des fichiers volumineux](/uploading/large-files) pour savoir à quoi vous attendre.
- **Sauvegarder un NAS.** Après avoir dimensionné une grappe, suivez [le guide de sauvegarde NAS](/integrations/nas-backup) pour envoyer une copie hors site.

Chaque page d’outil se termine par une invitation à créer un compte gratuit. C’est facultatif, et les outils fonctionnent de la même façon sans compte.

## Guides associés

- [Créer un lien de partage de fichiers sécurisé](/sharing/create-link)
- [Importer un très gros fichier](/uploading/large-files)
- [Sauvegarder un NAS Synology, QNAP ou ASUSTOR](/integrations/nas-backup)
