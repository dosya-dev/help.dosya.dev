---
{
  "articleId": "hc-folder-test-inherited-restriction",
  "locale": "fr",
  "revision": 1,
  "title": "Tester une restriction de dossier héritée",
  "summary": "Testez un enfant avec le compte du membre concerné pour prouver quel verrou parent, masquage, rôle d’espace ou racine attribuée contrôle l’accès.",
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
Le menu propre d’un enfant peut sembler sans protection alors qu’un parent le contrôle. Testez la règle effective avec un compte membre distinct, pas seulement le paramètre stocké de l’enfant.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/folder-test-inherited-restriction-help-workflow-2026-10-14.webp" data-light-href="/screenshots/folder-test-inherited-restriction-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/folder-test-inherited-restriction-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/folder-test-inherited-restriction-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/folder-test-inherited-restriction-help-workflow-2026-10-14.webp" alt="Schéma de test clair : examiner les parents, tester l’accès par mot de passe, la lecture seule et les écritures, puis vérifier le partage et la synchronisation séparément." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Le schéma garde chaque test visible : relevez les parents, testez les mots de passe, la lecture seule et les écritures, puis vérifiez séparément le partage et la synchronisation. <a class="workflow-map-full" href="/screenshots/folder-test-inherited-restriction-help-workflow-2026-10-14.webp" data-light-href="/screenshots/folder-test-inherited-restriction-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/folder-test-inherited-restriction-help-workflow-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

**Préparez un test sans risque**

Choisissez un fichier enfant non sensible et notez tous les dossiers de son chemin. Notez le rôle d’espace de travail du membre, sa racine attribuée et tout parent masqué ou protégé par **Lecture seule** ou **Mot de passe**. Propriétaires et membres aux droits élevés sur les éléments masqués voient plus que les utilisateurs ordinaires : ils conviennent mal à ce test.

## Étapes

1. Connectez-vous comme membre concerné dans une fenêtre privée ou un autre profil. Partez de sa racine visible vers l’enfant, sans utiliser l’état en cache d’un propriétaire.
2. Pour un dossier parent **Mot de passe**, vérifiez l’indisponibilité de l’enfant avant déverrouillage. Saisissez le bon secret sur le parent et réessayez ; l’accès personnel dure une heure pour ce membre.
3. Pour un parent **Lecture seule**, vérifiez que la navigation et l’aperçu sont possibles, mais que le téléchargement est refusé. Un enfant **Déverrouillé** ne doit pas contourner le parent.
4. Testez une écriture, comme importer ou déplacer, avant de déverrouiller le parent à mot de passe. Le verrou refuse cette écriture même si le rôle l’autorise normalement. Après saisie du secret, répétez : l’autorisation personnelle peut satisfaire ce contrôle du parent, mais le verrou propre, la destination, les autres parents et les droits du rôle s’appliquent encore.
5. Testez séparément le lien de partage utile et le client de synchronisation. Le partage n’utilise pas le jeton personnel ; les sous-arborescences en verrouillage complet et en lecture seule sont exclues de la synchronisation.

<figure class="help-screenshot"><a href="/screenshots/file-lock-modes-2026-10-12.webp"><img src="/screenshots/file-lock-modes-2026-10-12.webp" alt="Verrou du fichier Launch review.pdf dans dosya : Déverrouillé, Lecture seule et Mot de passe." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Le fichier illustre les trois mêmes modes stockés que les dossiers ; examinez encore les parents, car choisir Déverrouillé sur l’enfant ne les supplante pas. <a href="/screenshots/file-lock-modes-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

**Interprétez un élément manquant**

Un enfant manquant ne prouve pas que le verrou seul est en cause. Le masquage s’hérite séparément et peut renvoyer **Folder not found** ou omettre des lignes. Une racine de dossier attribuée peut rendre le chemin inaccessible. Le membre peut aussi manquer d’un droit d’espace, comme la page Fichiers ou le téléchargement. Changez un contrôle à la fois, actualisez et répétez le même test.

Si le bon mot de passe ne fonctionne plus, vérifiez l’expiration de l’heure d’accès ou un changement par un gestionnaire. Ne devinez pas en boucle : cinq erreurs peuvent créer un blocage persistant de 15 minutes ; une limite de requêtes distincte par isolate peut renvoyer **Too many requests** avec `Retry-After`.

## Résultat attendu

Le test identifie le parent ou la limite d’espace déterminants ; l’enfant respecte cette règle en navigation, aperçu, téléchargement, écriture, partage et synchronisation.

## Guides associés

- [Verrouiller un dossier](/files/lock-folder)
- [Comprendre les restrictions héritées des dossiers](/files/folder-restriction-inheritance)
