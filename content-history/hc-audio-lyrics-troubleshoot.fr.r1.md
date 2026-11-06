---
{
  "articleId": "hc-audio-lyrics-troubleshoot",
  "locale": "fr",
  "revision": 1,
  "title": "Résoudre un problème de paroles audio absentes",
  "summary": "Retrouvez l’onglet Paroles : vérifiez les blocs ID3 MP3, leur position dans les 256 premiers Kio, l’encodage et l’absence de prise en charge MP4/M4A, sans les modifier dans dosya.",
  "category": "files",
  "articleSlug": "audio-lyrics-troubleshoot",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérifié localement dans apps/web/src/components/audio/use-audio-tags.ts, apps/web/src/components/audio/use-lyrics.ts, packages/audio-player/src/tags/id3.ts, packages/audio-player/src/tags/mp4.ts et packages/audio-player/src/lyrics/lrc.ts. Les tags en production n’ont pas été testés.",
  "related": [
    "hc-media-preview",
    "hc-audio-queue"
  ],
  "keywords": [
    "dépannage des paroles audio",
    "Lecture audio avancée",
    "aide dosya",
    "stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "c63137cff10462c3e91772a5af787c35047f4ac6d5f4df72db35ac992241ff67"
}
---
Le lecteur web n’affiche **Paroles** que si l’analyse des métadonnées trouve du texte de paroles non vide. Paroles ne peut pas être ouvert manuellement si aucun bloc pris en charge n’a été lu.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/audio-lyrics-troubleshoot-help-workflow-2026-10-14.webp" data-light-href="/screenshots/audio-lyrics-troubleshoot-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/audio-lyrics-troubleshoot-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/audio-lyrics-troubleshoot-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/audio-lyrics-troubleshoot-help-workflow-2026-10-14.webp" alt="Processus de diagnostic : inspecter un bloc de paroles MP3 pris en charge dans les 256 premiers Kio, importer une copie de test distincte et rouvrir Paroles." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Processus de diagnostic : inspectez un bloc de paroles MP3 pris en charge dans les 256 premiers Kio, importez une copie de test distincte et rouvrez Paroles. <a class="workflow-map-full" href="/screenshots/audio-lyrics-troubleshoot-help-workflow-2026-10-14.webp" data-light-href="/screenshots/audio-lyrics-troubleshoot-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/audio-lyrics-troubleshoot-help-workflow-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

### Avant de commencer

- Utilisez le lecteur du navigateur pour ce test. Les fonctions peuvent différer entre clients.
- dosya ne lit que les 256 premiers Kio du fichier audio pour ses tags.
- Les paroles proviennent des blocs ID3 MP3. L’analyseur MP4/M4A actuel n’en renvoie pas et le lecteur ne cherche pas de fichier `.lrc` voisin.

## Étapes

1. Ouvrez le MP3 concerné dans dosya et cherchez **Paroles** près de **À suivre** et des autres sections du lecteur.
2. Inspectez une copie locale avec un éditeur de tags de confiance. Cherchez un bloc ID3 `USLT`/`ULT`, ou un champ `TXXX`/`TXX` décrit par `USLT`, `LYRICS` ou `UNSYNCEDLYRICS`.
3. Vérifiez que le bloc et son texte tiennent dans les tags accessibles parmi les 262 144 premiers octets. Une grande pochette au début peut repousser les blocs suivants hors de cette plage.
4. Enregistrez une petite copie de test avec du texte UTF et un bloc de paroles pris en charge. Importez-la sous un nom clairement distinct avant de remplacer une version existante.
5. Rouvrez ce fichier de test. Si **Paroles** apparaît, corrigez les tags source localement et importez les octets corrigés seulement après avoir préservé tout original nécessaire.


### Interprétation des horodatages

Les lignes commençant par `[mm:ss]`, `[mm:ss.xx]` ou `[mm:ss:xx]` peuvent devenir des repères temporels. Les minutes ont un à trois chiffres, les secondes exactement deux. Dès qu’un repère est analysé, seuls les repères valides sont affichés : le texte non horodaté, les horodatages malformés et les en-têtes sont omis. Sans aucun repère analysable, toutes les lignes brutes non vides s’affichent comme texte simple, même celles ressemblant à des en-têtes.

dosya n’a pas d’éditeur de tags audio intégré. Réimporter un fichier ou une version corrigés change le contenu cloud et peut toucher les destinataires du partage. Supprimer ensuite l’original est une action distincte.

## Résultat attendu

Un bloc ID3 de paroles pris en charge et accessible rend **Paroles** disponible dans le navigateur. Un texte absent ou incompatible laisse la section masquée, sans forcément empêcher la lecture ni le repli sur le nom.

## Guides associés

- [Afficher les paroles audio synchronisées](/files/audio-lyrics)
- [Vérifier la pochette et les métadonnées audio](/files/audio-artwork-metadata)
