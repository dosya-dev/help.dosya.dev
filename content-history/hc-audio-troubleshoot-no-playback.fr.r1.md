---
{
  "articleId": "hc-audio-troubleshoot-no-playback",
  "locale": "fr",
  "revision": 1,
  "title": "Résoudre une lecture audio qui ne démarre pas",
  "summary": "Diagnostiquez l’audio qui ne démarre pas dans le navigateur : lecture automatique, accès, transfert, décodage, file ou fichier source. Vérifiez précisément la reprise.",
  "category": "files",
  "articleSlug": "audio-troubleshoot-no-playback",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérifié localement dans apps/web/src/components/audio/audio-player.tsx, apps/web/src/components/audio/use-audio-keys.ts, apps/mobile/src/player/controller.ts et les tests ciblés du lecteur. La lecture et la transmission réseau en production n’ont pas été retestées.",
  "related": [
    "hc-audio-queue",
    "hc-audio-lyrics-troubleshoot"
  ],
  "keywords": [
    "dépannage de l’audio qui ne démarre pas",
    "Détails du dépannage de lecture audio",
    "aide dosya",
    "stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "823a715fa87531a2282a5ce192a947b85642f553c5e0cef56edf2b05080117b3"
}
---
Un navigateur peut refuser l’audio avant l’autorisation de lecture, pendant la récupération des octets ou leur décodage. dosya affiche un message précis pour le décodage, sans classer chaque promesse `play()` rejetée par le navigateur.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/audio-troubleshoot-no-playback-help-workflow-2026-10-14.webp" data-light-href="/screenshots/audio-troubleshoot-no-playback-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/audio-troubleshoot-no-playback-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/audio-troubleshoot-no-playback-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/audio-troubleshoot-no-playback-help-workflow-2026-10-14.webp" alt="Processus de diagnostic audio : appuyer sur Lire, vérifier le son et le temps écoulé, lire l’erreur de décodage, comparer un MP3 valide connu et vérifier la ligne active de la file." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Processus de diagnostic audio : appuyez sur Lire, vérifiez le son et le temps écoulé, lisez l’erreur de décodage, comparez un MP3 valide connu et vérifiez la ligne active de la file. <a class="workflow-map-full" href="/screenshots/audio-troubleshoot-no-playback-help-workflow-2026-10-14.webp" data-light-href="/screenshots/audio-troubleshoot-no-playback-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/audio-troubleshoot-no-playback-help-workflow-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

### Avant de commencer

- Baissez le volume de l’appareil et utilisez une piste de test non sensible.
- Vérifiez l’accès au fichier et à tous ses dossiers parents dans l’espace de travail voulu.
- Gardez un petit MP3 valide connu au même endroit pour comparer.

## Étapes

1. Ouvrez l’audio concerné dans la visionneuse web et appuyez une fois sur **Lire**. Le navigateur peut exiger un geste direct avant d’émettre du son.
2. Vérifiez que le temps écoulé avance, que **Couper** est désactivé et que le volume dépasse zéro. Appuyez une seule fois sur M, uniquement si l’icône indique un son coupé.
3. Recherchez le message **Ce navigateur ne peut pas décoder ce format audio. Téléchargez le fichier pour le lire dans une autre application.** Il indique que le navigateur a refusé le format ou les octets fournis.
4. Ouvrez le MP3 valide connu avec les mêmes compte et dossier. S’il se lit, téléchargez la source concernée et inspectez-la localement. Si les deux échouent, réessayez la session du navigateur et le chemin réseau.
5. Si **À suivre** surligne une autre ligne, sélectionnez directement la piste voulue. Le nom de fichier, le titre intégré et le son peuvent diverger si les tags proviennent d’un autre fichier.
6. Au besoin, comparez avec un client mobile pris en charge. Les décodeurs de plateforme et la construction de la file diffèrent.


### Reprise et effets sur les fichiers

En cas de refus de décodage, utilisez **Télécharger** et lisez la copie locale dans une application compatible, ou transcodez une copie distincte dans un format pris en charge par le navigateur. Importer un remplacement change le contenu cloud. Gardez l’original jusqu’à la fin des vérifications. Tester les commandes ne répare ni ne réécrit le média.

Si le téléchargement échoue aussi, examinez l’accès au fichier ou sa transmission plutôt que les métadonnées du codec. L’interface d’erreur web n’a pas de message de délai dédié à chaque échec réseau. Un fichier valide connu et une session actualisée permettent la comparaison.

## Résultat attendu

La cause est isolée : autorisation de lecture, son coupé ou volume, mauvaise ligne, accès ou transfert, décodage du navigateur ou octets source. Toute correction réussie est d’abord vérifiée sur une copie de test distincte.

## Guides associés

- [Afficher l’aperçu des médias](/files/media-preview-controls)
- [Corriger une file d’attente audio sur la mauvaise piste](/files/audio-queue-wrong-track)
