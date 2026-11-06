---
{
  "articleId": "hc-audio-lyrics",
  "locale": "fr",
  "revision": 1,
  "title": "Afficher les paroles synchronisées ou intégrées",
  "summary": "Affichez les paroles intégrées aux MP3 dans dosya. Distinguez les repères LRC du texte simple et diagnostiquez un onglet Paroles absent sans modifier l’audio.",
  "category": "files",
  "articleSlug": "audio-lyrics",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérifié localement dans apps/web/src/components/audio/use-audio-tags.ts, apps/web/src/components/audio/use-lyrics.ts, apps/web/src/components/audio/lyrics-panel.tsx et packages/audio-player/src/tags/id3.ts. Aucun tag audio n’a été modifié en production et aucune action n’y a été effectuée.",
  "related": [
    "hc-media-preview",
    "hc-preview-files"
  ],
  "keywords": [
    "paroles audio",
    "aperçus multimédias et de documents",
    "aide dosya",
    "stockage cloud",
    "gestion des fichiers"
  ],
  "sourceRevision": 6,
  "sourceHash": "feee6348c42ad140f27efec00dc51234bcacce4e51269d6235d4a66420826579"
}
---
Le lecteur web lit les 262 144 premiers octets de l’audio stocké en une requête de plage. Pour les MP3, il extrait un bloc ID3 USLT ou un bloc TXXX marqué comme paroles. dosya ne cherche pas de fichier LRC distinct dans le dossier.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/audio-lyrics-workflow-map-2026-10-14.webp" data-light-href="/screenshots/audio-lyrics-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/audio-lyrics-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/audio-lyrics-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/audio-lyrics-workflow-map-2026-10-14.webp" alt="Processus des paroles intégrées : lecture des 256 premiers Kio, onglet Paroles conditionnel, surlignage synchronisé et repli en texte simple." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Utilisez l’onglet Paroles lorsqu’il apparaît pour le fichier actif. dosya le masque si aucun tag de paroles pris en charge n’a été trouvé. <a class="workflow-map-full" href="/screenshots/audio-lyrics-workflow-map-2026-10-14.webp" data-light-href="/screenshots/audio-lyrics-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/audio-lyrics-workflow-map-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Avant de commencer

- Utilisez un MP3 avec des paroles intégrées. L’analyseur commun reconnaît ID3 au début du fichier ou grâce à l’extension MP3. L’analyse MP4 et M4A renvoie actuellement le titre, l’artiste, l’album, la durée et la pochette, sans paroles.
- Le bloc de paroles doit être dans l’en-tête de tags du fichier. La visionneuse web ne charge pas un fichier voisin tel que song.lrc.
- Ouvrir les paroles reste en lecture seule. Aucun texte n’est importé, modifié ni envoyé à un service de recherche externe.

## Étapes

1. Ouvrez le MP3 dans **Fichiers** et attendez la fin de la requête de tags. Sans titre intégré, le lecteur utilise encore le nom du fichier.
2. Cherchez **Paroles** près de **À suivre**. L’onglet n’apparaît que si le tag analysé contient au moins une ligne de paroles non vide.
3. Choisissez **Paroles**, puis lancez la lecture. Les repères initiaux acceptent **[mm:ss]**, **[mm:ss.xx]** ou **[mm:ss:xxx]**, avec plusieurs horodatages possibles en début de ligne.
4. Vérifiez que la ligne s’affiche en gras lorsque la lecture atteint son repère. Le panneau la centre en douceur, ou sans animation si les animations sont réduites.
5. Pour du texte sans horodatage, vérifiez chaque ligne source non vide dans l’ordre. Ces lignes restent fixes, sans repère de lecture exploitable.
6. Changez de piste et revérifiez l’onglet. Paroles se ferme automatiquement si la nouvelle piste n’en contient pas.

<figure class="help-screenshot"><a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="Visionneuse dosya servant à vérifier le nom du fichier audio actif avant de lire ses paroles intégrées." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Vérifiez que les paroles correspondent au nom du fichier actif : les tags sont récupérés et analysés séparément pour chaque piste. <a href="/screenshots/preview-supported-image-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Si les paroles n’apparaissent pas

Sans onglet, les 256 premiers Kio ne contenaient pas de paroles non vides prises en charge, la requête de tags a échoué ou l’analyseur du conteneur n’expose pas de paroles. Les en-têtes tels que **[ar:...]** et les lignes horodatées vides sont écartés. Un horodatage après du texte ordinaire reste du texte, pas un repère.

Le panneau possède un état **Aucune parole dans ce fichier**, mais le lecteur masque normalement l’onglet Paroles si l’analyse ne renvoie aucune ligne. La lecture et la file continuent sans paroles. Téléchargez l’original et examinez ses tags dans un éditeur dédié pour vérifier ou ajouter des métadonnées. Toute modification externe doit être importée comme nouvelle version pour apparaître ici.

## Résultat attendu

Un tag intégré pris en charge fait apparaître Paroles pour cette piste. Les lignes horodatées suivent la lecture, le texte simple reste lisible et l’absence de métadonnées n’interrompt pas l’audio et ne modifie pas le fichier stocké.

## Guides associés

- [Commandes d’aperçu multimédia](/files/media-preview-controls)
- [Afficher l’aperçu des fichiers](/files/preview-files)
