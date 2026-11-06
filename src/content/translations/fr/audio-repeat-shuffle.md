---
{
  "articleId": "hc-audio-repeat-shuffle",
  "locale": "fr",
  "revision": 1,
  "title": "Choisir les modes de répétition et de lecture aléatoire",
  "summary": "Sur le web, Lecture aléatoire et Répéter la liste sont inactifs. Utilisez les commandes fonctionnelles de lecture séquentielle et de boucle A-B en connaissance de cause.",
  "category": "files",
  "articleSlug": "audio-repeat-shuffle",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérifié localement dans apps/web/src/components/audio/audio-player.tsx, apps/web/src/components/audio/audio-modes.ts, apps/web/src/components/audio/queue-panel.tsx et les tests unitaires correspondants. Les commandes de lecture en production n’ont pas été retestées.",
  "related": [
    "hc-media-preview",
    "hc-audio-queue"
  ],
  "keywords": [
    "répétition et lecture audio aléatoire",
    "Lecture audio avancée",
    "aide dosya",
    "stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "10b3d621e45010ddb0c7450d3916ae526374440a5161e73ada5755a8a16e1394"
}
---
Le lecteur du navigateur affiche **Lecture aléatoire** et **Répéter la liste**, mais ces commandes n’ont actuellement aucune action au clic et ne changent pas la lecture. La file web reste séquentielle.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/audio-repeat-shuffle-help-workflow-2026-10-14.webp" data-light-href="/screenshots/audio-repeat-shuffle-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/audio-repeat-shuffle-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/audio-repeat-shuffle-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/audio-repeat-shuffle-help-workflow-2026-10-14.webp" alt="Processus audio : constater l’inactivité de Lecture aléatoire et Répéter la liste sur le web, utiliser la sélection séquentielle ou A-B, puis vérifier que l’ordre affiché reste inchangé." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Processus audio : constatez l’inactivité de Lecture aléatoire et Répéter la liste sur le web, utilisez la sélection séquentielle ou A-B, puis vérifiez que l’ordre affiché reste inchangé. <a class="workflow-map-full" href="/screenshots/audio-repeat-shuffle-help-workflow-2026-10-14.webp" data-light-href="/screenshots/audio-repeat-shuffle-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/audio-repeat-shuffle-help-workflow-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

### Ce qui fonctionne actuellement

**À suivre** permet de choisir une ligne. **Piste précédente** et **Piste suivante** parcourent la liste. En fin de piste, la lecture passe à la suivante. La dernière ne reboucle pas sur la première. La boucle A-B dans un fichier fonctionne séparément de la répétition de la file.

## Étapes

1. Ouvrez un fichier audio avec au moins deux pistes audio voisines chargées et développez **À suivre**.
2. Notez l’ordre des lignes. Choisissez une ligne au milieu et vérifiez son indicateur actif à trois barres.
3. Appuyez sur **Lecture aléatoire**. Constatez que ni l’ordre, ni l’état actif, ni le mode ne changent. L’icône ne confirme pas une lecture aléatoire.
4. Appuyez sur **Répéter la liste**. Cette commande n’active pas non plus la répétition de la piste ou de la file dans le lecteur web.
5. Pour répéter un passage, utilisez **A-B** : appuyez au début, à la fin, puis une troisième fois pour effacer la boucle. dosya impose au moins 2 secondes et déplace la fin au moins deux secondes après A si nécessaire.
6. Pour une écoute ordinaire, choisissez directement une ligne ou utilisez les commandes de changement de piste. La progression reste séquentielle.


### Détails des modes

Ouvrir une autre piste efface les bornes A-B, car les positions ne se transposent pas fiablement entre fichiers. Une minuterie de veille réglée reste indépendante et peut survivre au changement. La vitesse passe par 0,5×, 0,75×, 1×, 1,25×, 1,5×, 1,75× et 2×, sans changer l’ordre de la file.

Les commandes de file ne modifient pas les objets importés. Aucune récupération des données cloud n’est donc nécessaire après leur test. Si votre session semble mélanger ou répéter les pistes, comparez la ligne active à la liste affichée et rechargez avant de le signaler : le code source actuel ne prévoit aucun changement d’état web pour ces icônes.

## Résultat attendu

La lecture web suit l’ordre affiché des pistes voisines. Les icônes inactives de mélange et de répétition ne le changent pas. A-B ne répète que le passage choisi de la piste en cours.

## Guides associés

- [Gérer la file d’attente audio](/files/audio-queue)
- [Corriger une file qui lit la mauvaise piste](/files/audio-queue-wrong-track)
