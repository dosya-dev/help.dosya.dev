---
{
  "articleId": "hc-audio-keyboard-controls",
  "locale": "fr",
  "revision": 1,
  "title": "Commander la lecture audio au clavier",
  "summary": "Pilotez l’audio du navigateur avec Espace, K, J, L, M et les flèches : déplacements précis, navigation dans la file et exceptions quand un champ a le focus.",
  "category": "files",
  "articleSlug": "audio-keyboard-controls",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérifié localement dans apps/web/src/components/audio/use-audio-keys.ts, apps/web/src/components/audio/audio-player.tsx et apps/web/src/components/audio/audio-player.test.tsx. Le comportement du clavier en production n’a pas été retesté.",
  "related": [
    "hc-media-preview",
    "hc-audio-queue"
  ],
  "keywords": [
    "commandes audio au clavier",
    "Lecture audio avancée",
    "aide dosya",
    "stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "196dd68c30b2038e337251464d09381ebec05d69407811513e59fdcaa5e3a5c6"
}
---
La visionneuse audio du navigateur active des raccourcis tant que le lecteur est ouvert. Elle ignore les touches venant des champs de texte, listes de sélection et zones modifiables, afin que la saisie ne change pas la lecture.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/audio-keyboard-controls-help-workflow-2026-10-14.webp" data-light-href="/screenshots/audio-keyboard-controls-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/audio-keyboard-controls-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/audio-keyboard-controls-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/audio-keyboard-controls-help-workflow-2026-10-14.webp" alt="Processus clavier audio : autoriser la lecture, quitter les champs modifiables, tester la navigation et la coupure du son, puis vérifier une seule réponse du lecteur par touche." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Processus clavier audio : autorisez la lecture, quittez les champs modifiables, testez la navigation et la coupure du son, puis vérifiez une seule réponse du lecteur par touche. <a class="workflow-map-full" href="/screenshots/audio-keyboard-controls-help-workflow-2026-10-14.webp" data-light-href="/screenshots/audio-keyboard-controls-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/audio-keyboard-controls-help-workflow-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

### Raccourcis disponibles

- Espace ou K alterne lecture et pause.
- J recule de 15 secondes et L avance de 15 secondes.
- Flèche gauche et Flèche droite déplacent la tête de lecture de 5 secondes.
- Maj+Flèche gauche choisit la piste précédente de la file, Maj+Flèche droite la suivante.
- M coupe ou rétablit le son.

## Étapes

1. Ouvrez un fichier audio lisible dans la visionneuse web et sélectionnez **Lire** une fois pour que le navigateur autorise la lecture.
2. Retirez le focus de tout champ de texte, liste de sélection ou commentaire modifiable.
3. Appuyez sur Espace ou K. Vérifiez que l’icône lecture/pause et le temps écoulé réagissent ensemble.
4. Testez J et L pour des déplacements de 15 secondes. Près des extrémités, la position reste entre 0 et la durée connue.
5. Testez les flèches seules pour des pas de 5 secondes. dosya empêche ces flèches prises en charge de naviguer dans la visionneuse de fichiers qui entoure le lecteur.
6. Si **À suivre** contient des pistes voisines, utilisez Maj+Gauche et Maj+Droite. Maj+Gauche demande toujours la ligne précédente. Contrairement au bouton **Piste précédente**, il ne redémarre pas d’abord une piste lue depuis plus de 3 secondes.
7. Appuyez sur M et vérifiez que l’icône de volume indique le son coupé ou rétabli.


### Si un raccourci ne fait rien

Les touches accompagnées de Meta, Contrôle ou Alt sont ignorées, comme toute commande quand le focus est dans un champ de saisie, une zone de texte, une liste de sélection ou un élément modifiable. Cliquez sur le fond du lecteur et réessayez. Précédent et Suivant s’arrêtent aux limites de la file.

Si le lecteur affiche **Ce navigateur ne peut pas décoder ce format audio. Téléchargez le fichier pour le lire dans une autre application.**, les raccourcis ne peuvent pas rendre la source décodable par ce navigateur. Le téléchargement crée une copie locale. Il ne répare pas le fichier cloud.

## Résultat attendu

Le temps écoulé, la lecture, le son coupé ou la ligne active change exactement une fois par raccourci pris en charge. Le fichier et l’ordre de la file restent inchangés.

## Guides associés

- [Gérer la file d’attente audio](/files/audio-queue)
- [Se déplacer dans l’audio avec la forme d’onde](/files/audio-waveform-seek)
