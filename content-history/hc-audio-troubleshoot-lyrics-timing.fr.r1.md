---
{
  "articleId": "hc-audio-troubleshoot-lyrics-timing",
  "locale": "fr",
  "revision": 1,
  "title": "Corriger des paroles décalées par rapport à la lecture",
  "summary": "Corrigez le surlignage des paroles : syntaxe d’horodatage acceptée, repères triés, position de lecture et repli sans horodatage dans le navigateur.",
  "category": "files",
  "articleSlug": "audio-troubleshoot-lyrics-timing",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérifié localement dans packages/audio-player/src/lyrics/lrc.ts, apps/web/src/components/audio/use-lyrics.ts, apps/web/src/components/audio/lyrics-panel.tsx et leurs tests unitaires. La synchronisation des paroles en production n’a pas été retestée.",
  "related": [
    "hc-audio-queue",
    "hc-audio-lyrics-troubleshoot"
  ],
  "keywords": [
    "dépannage du rythme des paroles audio",
    "Détails du dépannage de lecture audio",
    "aide dosya",
    "stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "15c38616a6d99924550b3c85e62b6fa8d9855da65232150ad67ab32125a2ec6f"
}
---
Le lecteur web surligne le dernier repère de paroles analysé dont le temps précède ou égale la position de lecture. Il le fait défiler vers le centre, ou le déplace sans animation si les animations sont réduites.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/audio-troubleshoot-lyrics-timing-help-workflow-2026-10-14.webp" data-light-href="/screenshots/audio-troubleshoot-lyrics-timing-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/audio-troubleshoot-lyrics-timing-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/audio-troubleshoot-lyrics-timing-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/audio-troubleshoot-lyrics-timing-help-workflow-2026-10-14.webp" alt="Processus de correction : comparer le temps de lecture aux repères valides, vérifier la syntaxe, importer un fichier de test corrigé distinct, puis franchir les limites des repères." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Processus de correction : comparez le temps de lecture aux repères valides, vérifiez la syntaxe, importez un fichier de test corrigé distinct, puis franchissez les limites des repères. <a class="workflow-map-full" href="/screenshots/audio-troubleshoot-lyrics-timing-help-workflow-2026-10-14.webp" data-light-href="/screenshots/audio-troubleshoot-lyrics-timing-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/audio-troubleshoot-lyrics-timing-help-workflow-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

### Syntaxe d’horodatage acceptée

Une ligne horodatée commence par `[mm:ss]`, `[mm:ss.xx]` ou `[mm:ss:xx]`. Les minutes ont un à trois chiffres, les secondes exactement deux. Plusieurs horodatages peuvent précéder une ligne : dosya crée un repère par horodatage et les trie par temps. Dès qu’un repère est analysé, les lignes sans horodatage initial valide et les en-têtes de métadonnées sont omis.

## Étapes

1. Ouvrez le MP3 dans le navigateur et choisissez **Paroles**. Lancez la lecture à une ligne facile à reconnaître.
2. Comparez le temps écoulé affiché à la ligne active. Placez-vous juste avant puis après le repère pour distinguer un mauvais horodatage d’un décalage dans l’encodage audio.
3. Inspectez les paroles intégrées d’une copie locale. Cherchez des crochets manquants, des secondes à un chiffre, des heures non prises en charge, des virgules décimales ou des horodatages après le texte.
4. Vérifiez que les paroles occupent un bloc ID3 `USLT`/`ULT` pris en charge ou une description `TXXX`/`TXX` reconnue, dans les 256 premiers Kio.
5. Corrigez les horodatages localement et importez un fichier de test distinct. Rouvrez-le et franchissez plusieurs repères avant de remplacer la version originale.


### Texte sans horodatage et décalages

Le repli en texte simple est global. Si aucun repère temporel n’est analysé, toute ligne brute non vide s’affiche au temps zéro sans surlignage, même malformée ou semblable à un en-tête. Dès qu’un seul repère est analysé, seuls les repères valides restent. Le texte sans horodatage ne les accompagne pas. L’analyseur trie les repères désordonnés. Il ne déduit pas de décalage global et ne compense pas le silence encodé avant la musique.

Si tous les repères sont en avance ou en retard, ajustez leurs horodatages dans les paroles source. dosya n’a pas d’éditeur de paroles intégré. Importer le média corrigé change les octets cloud et peut affecter les partages du fichier actuel. Conservez donc l’original jusqu’à la vérification du test.

## Résultat attendu

Avec des horodatages, chaque repère valide devient actif quand la lecture atteint son temps, sans les autres lignes. Sans repère analysé, toute ligne non vide reste lisible sans synchronisation. Les tests et déplacements dans la lecture ne modifient pas l’audio stocké.

## Guides associés

- [Afficher les paroles audio synchronisées](/files/audio-lyrics)
- [Résoudre des paroles absentes](/files/audio-lyrics-troubleshoot)
