---
{
  "articleId": "hc-audio-queue-wrong-track",
  "locale": "fr",
  "revision": 1,
  "title": "Corriger une file d’attente audio sur la mauvaise piste",
  "summary": "Corrigez un décalage dans la file d’attente audio web : pistes chargées, barres de la ligne active, sélection directe et règles distinctes du bouton Précédent et de son raccourci.",
  "category": "files",
  "articleSlug": "audio-queue-wrong-track",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérifié localement dans apps/web/src/components/audio/audio-player.tsx, apps/web/src/components/audio/queue-panel.tsx, apps/web/src/components/audio/use-audio-keys.ts et leurs tests ciblés. La lecture de la file en production n’a pas été retestée.",
  "related": [
    "hc-audio-queue",
    "hc-audio-lyrics-troubleshoot"
  ],
  "keywords": [
    "mauvaise piste dans la file d’attente audio",
    "Détails du dépannage de lecture audio",
    "aide dosya",
    "stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "193b4c3656751a5e21c7e03a48ab0d2333878f05c5b35e5cd79ac49f49421181"
}
---
La visionneuse web crée **À suivre** à partir des pistes audio voisines déjà chargées dans sa liste de fichiers. Elle ne charge pas les pages absentes et ne cherche pas dans d’autres dossiers pour compléter la file.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/audio-queue-wrong-track-help-workflow-2026-10-14.webp" data-light-href="/screenshots/audio-queue-wrong-track-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/audio-queue-wrong-track-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/audio-queue-wrong-track-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/audio-queue-wrong-track-help-workflow-2026-10-14.webp" alt="Processus de reprise de la file d’attente audio : vérifier les trois barres actives, choisir la piste voisine chargée, tester les sauts séquentiels et vérifier l’identité du lecteur." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Processus de reprise de la file d’attente audio : vérifiez les trois barres actives, choisissez la piste voisine chargée, testez les sauts séquentiels et vérifiez l’identité du lecteur. <a class="workflow-map-full" href="/screenshots/audio-queue-wrong-track-help-workflow-2026-10-14.webp" data-light-href="/screenshots/audio-queue-wrong-track-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/audio-queue-wrong-track-help-workflow-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

### Avant de commencer

- Revenez au dossier, notez sa liste active, puis rouvrez le fichier voulu.
- La file web ne contient que les éléments audio fournis à la visionneuse. Un fichier ailleurs dans l’espace de travail n’est pas ajouté automatiquement.
- Les opérations de file commandent seulement la lecture. Elles ne déplacent ni ne dupliquent les fichiers cloud.

## Étapes

1. Ouvrez **À suivre**. La ligne actuelle remplace son numéro par trois barres, animées pendant la lecture et fixes en pause.
2. Comparez le nom sans extension et la taille de cette ligne au grand titre. Les tags intégrés peuvent afficher un titre différent du nom du fichier cloud.
3. Sélectionnez la ligne exacte voulue. Ce choix ouvre le fichier dans la visionneuse et réinitialise la boucle A-B de la piste précédente.
4. Testez **Piste suivante**. La fin naturelle de lecture avance aussi dans l’ordre. La dernière ligne n’a pas de piste suivante.
5. Testez le bouton visible **Piste précédente** : après plus de 3 secondes, il redémarre la piste à zéro. À 3 secondes ou moins, il passe à la ligne précédente.
6. Avec Maj+Gauche, le raccourci demande toujours la ligne précédente. Il n’applique pas la règle de redémarrage à 3 secondes du bouton.


### Si la ligne attendue manque

Fermez la visionneuse, chargez le bon dossier et la bonne page, puis rouvrez la piste pour fournir les pistes voisines voulues. La file du navigateur ne permet ni l’ajout ou le retrait de lignes, ni leur réorganisation par glissement. Ses boutons visibles **Lecture aléatoire** et **Répéter la liste** n’ont actuellement aucune action au clic et ne peuvent donc pas corriger l’ordre.

En cas de refus de décodage, dosya affiche **Ce navigateur ne peut pas décoder ce format audio. Téléchargez le fichier pour le lire dans une autre application.** La piste peut rester sélectionnée sans produire de son dans le navigateur. Identifiez-la par son nom de fichier et son état d’erreur, pas seulement au son.

## Résultat attendu

La ligne à barres, l’identité principale du lecteur et le son désignent le même fichier. Les changements de piste suivants respectent l’ordre affiché. Aucun objet cloud n’est modifié.

## Guides associés

- [Gérer la file d’attente audio](/files/audio-queue)
- [Commander l’audio au clavier](/files/audio-keyboard-controls)
