---
{
  "articleId": "hc-desktop-audio-lyrics",
  "locale": "fr",
  "revision": 1,
  "title": "Afficher les paroles dans le lecteur audio de bureau",
  "summary": "Lisez les paroles intégrées dans un aperçu audio de bureau, suivez les lignes horodatées pendant la lecture et découvrez pourquoi l’onglet Paroles peut être indisponible.",
  "category": "desktop",
  "articleSlug": "desktop-audio-lyrics",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification de la source effectuée le 2026-10-14 avec apps/desktop/src/renderer/components/files/audio/AudioPlayer.tsx, apps/desktop/src/renderer/components/files/audio/LyricsPanel.tsx, apps/desktop/src/renderer/components/files/audio/useLyrics.ts, apps/desktop/src/renderer/components/files/audio/useAudioTags.ts, packages/audio-player/src/lyrics/lrc.ts, packages/audio-player/src/tags/parse.ts et apps/desktop/tests/e2e/audio-viewer.spec.ts. Vérification de la lecture des 256 KiB initiaux, de l’extraction des paroles depuis les tags ID3 uniquement, de l’affichage des paroles horodatées et non horodatées, du défilement de la ligne active et du comportement en l’absence d’onglet. Le comportement en production n’a pas été retesté.",
  "related": [
    "hc-media-preview",
    "hc-audio-queue"
  ],
  "keywords": [
    "paroles audio de bureau",
    "Lecture multimédia sur ordinateur",
    "Aide Dosya",
    "stockage cloud de bureau"
  ],
  "sourceRevision": 5,
  "sourceHash": "db1e6958d75fcfde8bcb6ffba1e0c376d18325fedbb3b492df56e8b53fa2aebe"
}
---
Dosya affiche les paroles trouvées dans une trame de paroles ID3 près du début d’un fichier audio. Il ne recherche pas de fichier `.lrc` associé, ne récupère pas les paroles auprès d’un service externe et n’extrait pas les paroles des métadonnées MP4/M4A.

<figure class="help-screenshot"><a href="/screenshots/desktop-audio-lyrics-help-workflow-2026-10-14.webp"><img src="/screenshots/desktop-audio-lyrics-help-workflow-2026-10-14.webp" alt="Onglet Lyrics du lecteur audio affichant des lignes horodatées intégrées qui suivent la progression de la lecture." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>L’onglet Lyrics lit la balise de paroles de la piste ; les entrées horodatées sont mises en évidence et défilent avec la lecture. <a href="/screenshots/desktop-audio-lyrics-help-workflow-2026-10-14.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Avant de commencer

Choisissez une piste avec une balise ID3 dont les données de paroles tiennent dans les 256 KiB initiaux. Le lecteur de bureau effectue une seule lecture de plage pour ces octets initiaux via l’URL brute autorisée ; une balise plus volumineuse tronquée par cette plage peut produire des métadonnées partielles ou vides. L’analyseur MP4/M4A peut renvoyer le titre, l’artiste, l’album et la pochette, mais pas les paroles. Aucune balise analysée n’est réécrite dans le stockage cloud.

## Étapes

1. Ouvrez la piste dans **Fichiers** et attendez le chargement de ses métadonnées.
2. Sélectionnez l’onglet **Paroles** à côté de **Up next**. L’onglet est proposé uniquement lorsque du texte de paroles intégré et non vide a été trouvé.
3. Lancez la lecture. Les lignes horodatées de style LRC présentes dans la balise de paroles sont mises en évidence lorsque leur horodatage est atteint et défilent vers le milieu du panneau.
4. Pour les paroles sans horodatage, lisez les lignes simples dans l’ordre. Le texte non horodaté ne suit pas la ligne active.

<figure class="help-screenshot"><a href="/screenshots/desktop-app-overview-2026-10-13.webp"><img src="/screenshots/desktop-app-overview-2026-10-13.webp" alt="Fichiers de l’application de bureau dosya permettant de choisir une piste contenant des métadonnées de paroles." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Choisissez ici la source qui contient la balise ; le panneau audio ne lit pas un fichier de paroles associé séparément. <a href="/screenshots/desktop-app-overview-2026-10-13.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

La ligne de paroles mise en évidence suit la position actuelle de la lecture ; si vous avancez ou reculez, la ligne active est recalculée. Les paramètres de réduction des animations remplacent le défilement automatique fluide par un défilement immédiat.

## Résultat attendu

Les paroles intégrées s’affichent sans modifier le fichier source. Les lignes synchronisées suivent la position actuelle de la lecture ; l’absence d’horodatage produit un affichage statique des paroles.

## Résoudre les problèmes

Si **Paroles** est absent, la lecture des 256 KiB initiaux n’a pas révélé de paroles ID3 exploitables. Ajoutez les paroles à un fichier compatible ID3 avec un éditeur de balises distinct, importez le fichier modifié, le cas échéant, puis rouvrez-le. Les paroles stockées dans un champ MP4/M4A ou dans un fichier `.lrc` adjacent ne s’afficheront pas dans ce panneau.

Une erreur de décodage du lecteur est distincte de l’analyse des paroles. Lorsque Dosya affiche **« This app can't decode this audio format. Download the file to play it in another app. »**, téléchargez la piste pour la lire dans un logiciel compatible avec son codec.

## Guides associés

- [Utiliser les aperçus multimédias](/files/media-preview-controls)
- [Gérer la file d’attente audio](/files/audio-queue)
