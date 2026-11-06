---
{
  "articleId": "hc-audio-troubleshoot-seek-unavailable",
  "locale": "fr",
  "revision": 1,
  "title": "Résoudre un problème de navigation audio",
  "summary": "Retrouvez la navigation audio sans analyse de forme d’onde grâce au curseur simple. Vérifiez la durée connue et le plafond d’analyse de 80 Mio.",
  "category": "files",
  "articleSlug": "audio-troubleshoot-seek-unavailable",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérifié localement dans apps/web/src/components/audio/use-peaks.ts, apps/web/src/components/audio/waveform.tsx, apps/web/src/components/audio/audio-player.tsx et packages/audio-player/src/peaks/extract.ts. La navigation en production n’a pas été retestée.",
  "related": [
    "hc-audio-queue",
    "hc-audio-lyrics-troubleshoot"
  ],
  "keywords": [
    "dépannage de la navigation audio indisponible",
    "Détails du dépannage de lecture audio",
    "aide dosya",
    "stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "59308074c3c0b3f2feafd45d22b2fbd08952f68b69201eefa05544da99b243c9"
}
---
La forme d’onde et la navigation dans le média sont distinctes. Sans analyse des crêtes, dosya affiche un simple curseur **Position**, tant que le lecteur peut établir une durée exploitable.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/audio-troubleshoot-seek-unavailable-help-workflow-2026-10-14.webp" data-light-href="/screenshots/audio-troubleshoot-seek-unavailable-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/audio-troubleshoot-seek-unavailable-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/audio-troubleshoot-seek-unavailable-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/audio-troubleshoot-seek-unavailable-help-workflow-2026-10-14.webp" alt="Processus de reprise audio : distinguer la forme d’onde du curseur Position, confirmer la durée, tester un petit fichier et repérer la limite de 80 Mio ou le problème de décodage." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Processus de reprise audio : distinguez la forme d’onde du curseur Position, confirmez la durée, testez un petit fichier et repérez la limite de 80 Mio ou le problème de décodage. <a class="workflow-map-full" href="/screenshots/audio-troubleshoot-seek-unavailable-help-workflow-2026-10-14.webp" data-light-href="/screenshots/audio-troubleshoot-seek-unavailable-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/audio-troubleshoot-seek-unavailable-help-workflow-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

### Pourquoi la forme d’onde peut disparaître

Le navigateur télécharge le fichier brut entier pour analyser les crêtes seulement si sa taille stockée ne dépasse pas 80 Mio. Il décode à 8 kHz, réduit le résultat à 900 crêtes et les met en cache par identifiant de fichier et version. Un fichier trop grand, un échec de récupération du fichier brut ou de décodage fait apparaître le curseur de repli.

## Étapes

1. Ouvrez le fichier et attendez ses métadonnées. Repérez la forme d’onde ou le simple curseur **Position**.
2. Si le curseur simple apparaît, glissez sa poignée après l’affichage de la durée. La touche Flèche gauche ou Flèche droite utilisée seule déplace aussi la tête de lecture de 5 secondes lorsque le lecteur traite la touche.
3. Vérifiez que le temps écoulé change. La position reste entre zéro et la durée connue. Un flux déclarant une durée `0` ne peut donc pas avancer.
4. Testez un petit fichier audio valide connu. S’il affiche une forme d’onde, l’analyse fonctionne. L’original dépassait probablement 80 Mio ou n’a pas pu être décodé.
5. Si le lecteur affiche **Ce navigateur ne peut pas décoder ce format audio. Téléchargez le fichier pour le lire dans une autre application.**, utilisez un lecteur local compatible ou importez une copie de test transcodée séparément.


### Ce que change une nouvelle tentative

Les crêtes sont extraites dans le navigateur, sans file de traitement serveur à attendre. Rouvrir la même version peut résoudre un échec temporaire de récupération. Les crêtes valides en cache devraient réapparaître pour ce fichier et cette version. Importer des octets différents crée une cible d’analyse distincte.

Le curseur de repli peut exister sans crêtes de forme d’onde. S’il reste à zéro, vérifiez la compatibilité du navigateur et la durée source plutôt que d’attendre une tâche de fond inexistante. Les commandes de lecture et l’analyse ne modifient pas les octets cloud.

## Résultat attendu

La forme d’onde issue de 900 valeurs de crête ou le simple curseur **Position** permet d’atteindre un temps valide. Une limite de taille ou de décodage documentée explique les cas où l’affichage ou la navigation reste indisponible.

## Guides associés

- [Se déplacer dans l’audio avec la forme d’onde](/files/audio-waveform-seek)
- [Résoudre un problème de lecture audio](/files/audio-troubleshoot-no-playback)
