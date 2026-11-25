---
{
  "articleId": "hc-folder-test-inherited-restriction",
  "locale": "fr",
  "revision": 3,
  "title": "Tester une restriction de dossier héritée",
  "summary": "Testez un élément contenu dans le dossier avec le compte du membre concerné pour déterminer quel verrou parent, quelle règle de masquage, quel rôle dans l’espace de travail ou quelle racine attribuée contrôle l’accès.",
  "category": "files",
  "articleSlug": "folder-test-inherited-restriction",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification du code local le 2026-10-14 avec apps/api/src/lib/folder-lock-gate.unit.test.ts, apps/api/src/lib/folder-lock-write-gate.unit.test.ts, apps/api/src/lib/hidden/rest-gate.ts et apps/api/src/lib/download-guard.ts. Le comportement en production n’a pas été testé ; révision en attente de publication. Contrôle ciblé le 2026-10-23 : déverrouillage de dossier propre au lecteur dans folderBlocksNewContent/filesBlockedByFolderLock de apps/api/src/lib/workspace-do/repo/gates.ts et apps/api/src/lib/repo/file-move.ts ; test de refus d’écriture précisé pour l’état avant que ce lecteur déverrouille le parent. Date de revue de l’article complet conservée ; aucun accès de production modifié.",
  "related": [
    "hc-lock-folder",
    "hc-folder-restriction-inheritance"
  ],
  "keywords": [
    "tester une restriction de dossier héritée",
    "détails de protection et d’accès des dossiers",
    "aide dosya",
    "stockage cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "8ae7eafcc6ff71003cb18efc1024a9da3e68e21237c66afbb57a9974e77c0c4c"
}
---
Le menu d’un élément contenu dans un dossier peut laisser penser qu’il n’est pas protégé, alors qu’un dossier parent en contrôle l’accès. Testez la règle effective avec un compte membre distinct, au lieu de vous fier uniquement au paramètre enregistré pour cet élément.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/folder-test-inherited-restriction-help-workflow-2026-10-14.webp" data-light-href="/screenshots/folder-test-inherited-restriction-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/folder-test-inherited-restriction-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/folder-test-inherited-restriction-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/folder-test-inherited-restriction-help-workflow-2026-10-14.webp" alt="Schéma de test clair : examiner les parents, tester l’accès par mot de passe, la lecture seule et les écritures, puis vérifier le partage et la synchronisation séparément." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Le schéma garde chaque test visible : relevez les parents, testez les mots de passe, la lecture seule et les écritures, puis vérifiez séparément le partage et la synchronisation. <a class="workflow-map-full" href="/screenshots/folder-test-inherited-restriction-help-workflow-2026-10-14.webp" data-light-href="/screenshots/folder-test-inherited-restriction-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/folder-test-inherited-restriction-help-workflow-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

**Préparez un test sans risque**

Choisissez un fichier enfant non sensible et notez tous les dossiers de son chemin. Notez le rôle d’espace de travail du membre, sa racine attribuée et tout parent masqué ou protégé par **Lecture seule** ou **Mot de passe**. Propriétaires et membres aux droits élevés sur les éléments masqués voient plus que les utilisateurs ordinaires : ils conviennent mal à ce test.

## Étapes

1. Connectez-vous avec le compte du membre concerné dans une fenêtre privée ou un autre profil. Partez de la racine visible par ce membre et accédez à l’élément, sans utiliser l’état en cache d’un propriétaire.
2. Pour un dossier parent en mode **Mot de passe**, vérifiez l’indisponibilité de cet élément avant déverrouillage. Saisissez le bon secret sur le parent et réessayez ; l’accès personnel dure une heure pour ce membre.
3. Pour un parent en mode **Lecture seule**, vérifiez que la navigation et l’aperçu sont possibles, mais que le téléchargement est refusé. Un élément **Déverrouillé** ne doit pas contourner le parent.
4. Testez une écriture, comme importer ou déplacer, avant de déverrouiller le parent à mot de passe. Le verrou refuse cette écriture même si le rôle l’autorise normalement. Après saisie du secret, répétez le test : l’autorisation personnelle peut satisfaire ce contrôle du parent, mais le verrou propre à l’élément, les règles de destination, celles des autres parents et les droits du rôle s’appliquent toujours.
5. Testez séparément le lien de partage concerné et le client de synchronisation. Le partage n’utilise pas le jeton personnel ; les sous-arborescences en verrouillage complet et en lecture seule sont exclues de la synchronisation.

<figure class="help-screenshot"><a href="/screenshots/file-lock-modes-2026-10-12.webp"><img src="/screenshots/file-lock-modes-2026-10-12.webp" alt="Verrou du fichier Launch review.pdf dans dosya : Déverrouillé, Lecture seule et Mot de passe." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Les trois modes enregistrés pour le fichier illustré sont les mêmes que pour les dossiers ; vérifiez aussi les dossiers parents, car choisir Déverrouillé sur l’enfant ne remplace pas leurs règles. <a href="/screenshots/file-lock-modes-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

**Interprétez un élément manquant**

Un élément manquant ne prouve pas que le verrou seul est en cause. Les règles de masquage sont héritées séparément et peuvent renvoyer **Folder not found** ou omettre des lignes. Une racine de dossier attribuée peut rendre le chemin inaccessible. Il peut aussi manquer au membre un droit dans l’espace de travail, comme l’accès à la page Fichiers ou le téléchargement. Changez un contrôle à la fois, actualisez et répétez le même test.

Si le bon mot de passe ne fonctionne plus, vérifiez l’expiration de l’heure d’accès ou un changement par un gestionnaire. Ne devinez pas en boucle : cinq erreurs peuvent créer un blocage persistant de 15 minutes ; une limite de requêtes distincte par instance de traitement isolée peut renvoyer **Too many requests** avec `Retry-After`.

## Résultat attendu

Le test identifie le parent ou la limite d’espace qui détermine l’accès ; cette règle s’applique à l’élément lors de la navigation, de l’aperçu, du téléchargement, de l’écriture, du partage et de la synchronisation.

## Guides associés

- [Verrouiller un dossier](/files/lock-folder)
- [Comprendre les restrictions héritées des dossiers](/files/folder-restriction-inheritance)
