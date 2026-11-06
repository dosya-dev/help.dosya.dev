---
{
  "articleId": "hc-audio-metadata",
  "locale": "fr",
  "revision": 1,
  "title": "Lire le titre et l’artiste dans les métadonnées audio",
  "summary": "Découvrez les tags audio lus par dosya sur le web, sur ordinateur et sur mobile, le repli sur le nom de fichier et les vérifications sûres en cas de métadonnées absentes.",
  "category": "files",
  "articleSlug": "audio-metadata",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérifié localement dans apps/web/src/components/audio/use-audio-tags.ts, packages/audio-player/src/tags/parse.ts, packages/audio-player/src/tags/id3.ts, packages/audio-player/src/tags/mp4.ts, apps/mobile/src/player/metadata/extract.ts et apps/mobile/src/player/metadata/metadataStore.ts le 14/10/2026. La lecture en production n’a pas été testée pour cette révision.",
  "related": [
    "hc-media-preview",
    "hc-preview-files"
  ],
  "keywords": [
    "métadonnées audio",
    "aperçus multimédias et de documents",
    "aide dosya",
    "stockage cloud",
    "gestion des fichiers"
  ],
  "sourceRevision": 6,
  "sourceHash": "013d33fbd81c62ae7e7ac336b1ef7c46bff92fee970d590471b1c89d51256d3c"
}
---
dosya lit les tags audio intégrés dans le client qui ouvre le fichier. Cette lecture ne modifie pas le fichier, n’écrit pas de tags corrigés et ne renvoie pas leurs valeurs à la fiche du fichier.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/audio-metadata-workflow-map-2026-10-14.webp" data-light-href="/screenshots/audio-metadata-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/audio-metadata-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/audio-metadata-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/audio-metadata-workflow-map-2026-10-14.webp" alt="Processus de métadonnées audio : piste ouverte, tags intégrés, nom de fichier de repli et limites de lecture selon la plateforme." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Suivez le titre, l’artiste, l’album et la pochette intégrés à une piste, puis les informations de repli affichées par dosya si un tag ne peut pas être lu. <a class="workflow-map-full" href="/screenshots/audio-metadata-workflow-map-2026-10-14.webp" data-light-href="/screenshots/audio-metadata-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/audio-metadata-workflow-map-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Ce que dosya peut lire

Sur le web et dans l’application de bureau, dosya ne demande que les 262 144 premiers octets (256 Kio). Il reconnaît les tags MP3 ID3v2.2, ID3v2.3 et ID3v2.4, ainsi que les métadonnées MP4 des fichiers `.m4a`, `.mp4` ou `.m4b`. Le MP3 peut fournir le titre, l’artiste, l’album, la pochette, les paroles, la durée, le débit et la fréquence d’échantillonnage. Le MP4 fournit le titre, l’artiste, l’album, la durée et la pochette. Les pochettes intégrées de plus de 2 Mio sont ignorées pour les MP3 avec tags ID3 comme pour la famille MP4.

L’application mobile lit la copie en cache local sans demander les tags au réseau. Elle accepte la famille MP4, ainsi que `.aac` et `.alac`, mais ignore les tags au-delà de 50 Mio en cache. Elle conserve les données extraites par identifiant de fichier, taille et date de modification. Une version modifiée ou réimportée est donc relue.

Sans titre intégré, tous les clients utilisent le nom du fichier sans extension. Le web et le bureau omettent les lignes d’artiste ou d’album manquantes. Sur mobile, le dossier contenant le fichier ou le nom de la source peut servir d’artiste de repli dans la file. L’aperçu mobile n’affiche la pochette et les tags en cache qu’après leur extraction par le lecteur.

## Étapes

1. Ouvrez **Fichiers** et choisissez un fichier audio lisible par votre rôle. Déverrouillez-le d’abord s’il utilise un verrouillage complet du fichier.
2. Ouvrez l’aperçu ou le lecteur audio. Comparez le titre, l’artiste et l’album aux tags du fichier source, pas seulement à son nom.
3. Sur le web ou le bureau, examinez les puces sous le titre : extension en majuscules, taille du fichier, débit ou fréquence d’échantillonnage trouvés dans le tag MP3.
4. Sur mobile, lisez une fois le fichier en cache si son aperçu montre encore seulement le nom ou une illustration audio générique. Revenez à l’aperçu après l’extraction.
5. Si un champ manque, vérifiez les limites ci-dessus. Un gros bloc ID3, des métadonnées MP4 après les 256 premiers Kio, une pochette de plus de 2 Mio ou un fichier mobile de plus de 50 Mio peuvent justifier le repli sur le nom.

<figure class="help-screenshot"><a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="Aperçu dosya servant à repérer la visionneuse et les détails du fichier avant de comparer les métadonnées audio affichées." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Ouvrez la visionneuse de fichiers par l’accès montré ici, puis comparez les tags du lecteur audio aux métadonnées source connues de la piste. <a href="/screenshots/preview-supported-image-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

Le lecteur affiche les valeurs intégrées prises en charge lorsqu’elles sont présentes et lisibles. Les tags absents ou illisibles déclenchent un repli sans modifier l’audio stocké. Le refus de décodage est distinct : le web affiche `Ce navigateur ne peut pas décoder ce format audio. Téléchargez le fichier pour le lire dans une autre application.` et le bureau `Ce format audio n’est pas pris en charge. Téléchargez le fichier pour le lire dans une autre application.`

## Dépannage

- **Le nom du fichier remplace le titre.** Vérifiez que la source contient bien un tag de titre pris en charge, situé dans la zone lisible par la plateforme.
- **La pochette manque, mais les tags texte apparaissent.** Vérifiez l’image intégrée et limitez-la à 2 Mio pour un MP3 avec tags ID3 ou un fichier de la famille MP4.
- **Le mobile affiche encore les anciennes métadonnées.** Vérifiez que la taille ou la date de modification du fichier importé a changé. Ces valeurs invalident le cache mobile.
- **Le fichier ne se lit pas.** Téléchargez-le et utilisez une autre application si le message de décodage ci-dessus apparaît. Changer les tags n’ajoute pas la prise en charge d’un codec.

## Guides associés

- [Commandes d’aperçu multimédia](/files/media-preview-controls)
- [Afficher l’aperçu des fichiers](/files/preview-files)
