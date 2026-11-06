---
{
  "articleId": "hc-audio-artwork-metadata",
  "locale": "fr",
  "revision": 1,
  "title": "Vérifier la pochette et les métadonnées audio",
  "summary": "Examinez le titre, l’artiste, l’album, la pochette, le débit et la fréquence d’échantillonnage dans le navigateur. Comprenez la lecture de 256 Kio et les replis propres au format.",
  "category": "files",
  "articleSlug": "audio-artwork-metadata",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérifié localement dans apps/web/src/components/audio/use-audio-tags.ts, apps/web/src/components/audio/audio-player.tsx, packages/audio-player/src/tags/parse.ts, packages/audio-player/src/tags/id3.ts et packages/audio-player/src/tags/mp4.ts. Les médias en production n’ont pas été testés.",
  "related": [
    "hc-media-preview",
    "hc-audio-queue"
  ],
  "keywords": [
    "pochette et métadonnées audio",
    "Lecture audio avancée",
    "aide dosya",
    "stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "736e287fa587d9c4e7797e096acf69af7af479598d8cca20b4df172de4eb2c7a"
}
---
Le lecteur web lit une plage de 256 Kio au début du fichier audio et analyse les tags intégrés reconnus dans le navigateur. Il ne réécrit pas ces tags dans dosya.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/audio-artwork-metadata-help-workflow-2026-10-14.webp" data-light-href="/screenshots/audio-artwork-metadata-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/audio-artwork-metadata-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/audio-artwork-metadata-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/audio-artwork-metadata-help-workflow-2026-10-14.webp" alt="Processus de vérification audio : ouvrir le lecteur web, comparer le titre, l’artiste, l’album et la pochette, vérifier la lecture des 256 premiers Kio et confirmer les replis." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Processus de vérification audio : ouvrez le lecteur web, comparez le titre, l’artiste, l’album et la pochette, vérifiez la lecture des 256 premiers Kio et confirmez les replis. <a class="workflow-map-full" href="/screenshots/audio-artwork-metadata-help-workflow-2026-10-14.webp" data-light-href="/screenshots/audio-artwork-metadata-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/audio-artwork-metadata-help-workflow-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

### Sources de tags prises en charge

L’analyse MP3 reconnaît le titre, l’artiste, l’album, la pochette, les paroles, le débit et la fréquence d’échantillonnage des tags ID3v2.2, v2.3 et v2.4. Le MP4/M4A peut fournir le titre, l’artiste, l’album, la durée et la pochette, mais pas les paroles, le débit ni la fréquence d’échantillonnage dans ce lecteur. Dans la visionneuse web, les tags et la pochette doivent tenir entièrement dans les 256 premiers Kio récupérés du fichier. L’analyseur commun refuse aussi toute pochette JPEG ou PNG de plus de 2 Mio quand un appelant fournit davantage de données.

## Étapes

1. Ouvrez un fichier audio dans la visionneuse du navigateur et attendez la fin de la requête de plage de métadonnées.
2. Comparez le grand titre au nom du fichier dosya. Sans titre intégré, le lecteur retire l’extension et utilise le reste du nom.
3. Vérifiez les lignes d’artiste et d’album. Les valeurs absentes sont omises. dosya n’invente pas de libellés **Unknown artist** ou **Unknown album**.
4. Examinez la pochette. Une pochette intégrée valide apparaît ici. Sinon, la tuile de repli affiche un symbole audio et l’extension.
5. Lisez les puces sous l’identité. L’extension et la taille du fichier sont toujours disponibles. Le débit et la fréquence d’échantillonnage n’apparaissent que si l’analyseur les a extraits.


### Pourquoi des métadonnées valides semblent absentes

La visionneuse web ne demande que les octets `0–262143`. Une grande pochette au début peut occuper cette plage. Un bloc ID3 ou un atome MP4 `moov` placé après reste inaccessible. Le plafond distinct de 2 Mio par pochette n’élargit pas cette lecture de 256 Kio. Les conteneurs incompatibles déclenchent aussi un repli silencieux. Le lecteur n’affiche pas d’erreur d’analyse des métadonnées, car la lecture peut fonctionner.

Pour corriger les tags source, modifiez une copie locale avec un éditeur de tags de confiance, puis importez le média corrigé comme fichier ou version de votre choix. Cette importation change le contenu cloud et peut toucher les utilisateurs de la version actuelle. Revérifiez le titre et la pochette après traitement des nouveaux octets.

## Résultat attendu

Le lecteur affiche chaque champ pris en charge trouvé dans le début inspecté et utilise les replis de nom de fichier et de pochette pour le reste. Lire les métadonnées ne crée aucun objet cloud et ne modifie jamais le fichier audio.

## Guides associés

- [Afficher l’aperçu des médias](/files/media-preview-controls)
- [Résoudre des métadonnées audio absentes](/files/audio-troubleshoot-missing-metadata)
