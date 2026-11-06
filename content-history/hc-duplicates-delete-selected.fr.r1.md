---
{
  "articleId": "hc-duplicates-delete-selected",
  "locale": "fr",
  "revision": 1,
  "title": "Supprimer les copies en doublon sélectionnées",
  "summary": "Choisissez les copies exactes, gardez le bon fichier cloud, interprétez le total récupérable de dosya et ne mettez que les doublons autorisés dans la corbeille récupérable de l’espace de travail.",
  "category": "files",
  "articleSlug": "duplicates-delete-selected",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Code source vérifié le 14/10/2026 dans apps/web/src/pages/duplicates.tsx, apps/web/src/lib/duplicates.ts, apps/api/src/pages/api/duplicates.ts, apps/api/src/lib/duplicates/group.ts, apps/api/src/pages/api/files/batch-delete.ts, apps/api/src/lib/repo/file-trash-many.ts et apps/web/src/pages/files.tsx. Vérification des libellés exacts, ordre du plus récent, plafond de 100 groupes, requêtes de 500 fichiers, refus de droits/verrous, lots partiels, suppression sans purge, révocation des partages et stockage conservé. Preuves du dépôt local uniquement ; aucun fichier de production supprimé.",
  "related": [
    "hc-review-duplicates",
    "hc-restore-deleted"
  ],
  "keywords": [
    "suppression des doublons sélectionnés",
    "nettoyage des fichiers en doublon",
    "aide dosya",
    "stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "34254838c77b9051f1f536d88c8fea1bbfc53c64ea2403daf4b75c76d6709181"
}
---
Doublons regroupe les fichiers par contenu exact, sans décider quelle copie compte. Examinez les noms, les dossiers, l’auteur de l’importation et les dates de création avant tout déplacement. Le badge **Le plus récent** indique la valeur `created_at` la plus récente, pas le meilleur nom, le dossier préféré ou le document modifié le plus récemment.

<figure class="help-screenshot"><a href="/screenshots/duplicates-delete-selected-help-workflow-2026-10-14.webp"><img src="/screenshots/duplicates-delete-selected-help-workflow-2026-10-14.webp" alt="Nettoyage des doublons : vérifier la copie à garder, sélectionner, lire l’alerte sur toutes les copies et retrouver les fichiers dans la corbeille dosya." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Choisissez une copie à garder dans chaque groupe exact, vérifiez l’avertissement des groupes entièrement cochés et confirmez que seules les copies voulues quittent la liste des fichiers actifs. <a href="/screenshots/duplicates-delete-selected-help-workflow-2026-10-14.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Étapes

1. Ouvrez **Doublons** dans le bon espace de travail. Utilisez le bouton de dossier de chaque candidat pour vérifier son emplacement ; il ouvre le dossier contenant la copie ou **Fichiers** pour un élément racine.
2. Choisissez manuellement si le dossier ou le nom détermine la copie à garder. Pour garder la copie créée le plus récemment dans un groupe, choisissez **Sélectionner tout sauf le plus récent** dans ce groupe. La commande globale applique ce choix à tous les groupes affichés.
3. Revérifiez la sélection. **Effacer** l’efface. La ligne **Le plus récent** peut être cochée : le choix automatique ne protège donc pas contre la suppression de la mauvaise copie.
4. Choisissez **Mettre à la corbeille (_N_)**. Le titre de confirmation reprend le nombre de fichiers choisis et montre le total d’octets récupérables des groupes sélectionnés.
5. Arrêtez-vous si le message rouge indique **Dans _N_ groupes, vous avez sélectionné TOUTES les copies. Aucun de ces fichiers ne restera en dehors de la corbeille.** Décochez au moins une ligne par groupe concerné, sauf si retirer toutes les copies actives est intentionnel.
6. Choisissez **Mettre à la corbeille**. Le navigateur envoie au plus 500 ID de fichier par requête et divise une sélection plus grande en requêtes successives. Attendez le résultat avant de quitter la page.
7. Rouvrez **Doublons** et **Fichiers → Supprimé le** pour vérifier les déplacements. Le message web de réussite affiche **Déplacé vers la corbeille** et le nombre sélectionné.

<figure class="help-screenshot"><a href="/screenshots/duplicate-groups-2026-10-12.webp"><img src="/screenshots/duplicate-groups-2026-10-12.webp" alt="Groupe de doublons exacts dosya : cases, badge Le plus récent, liens de dossiers et horodatages par copie pour choisir celle à garder." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>La vue de groupe fournit les éléments pour garder la bonne copie ; des octets identiques ne désignent pas à eux seuls le nom ou l’emplacement utile. <a href="/screenshots/duplicate-groups-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

Cette suppression ne purge pas les fichiers. Les lignes quittent les dossiers ordinaires, leurs liens de partage directs sont révoqués et les fichiers restent récupérables dans **Supprimé le** jusqu’à purge définitive manuelle ou planifiée. Ils utilisent encore du stockage. La phrase **Cela libère _X_** désigne les octets de doublons récupérables après suppression définitive ; la mise en corbeille ne réduit pas aussitôt le stockage utilisé dans l’espace de travail.

Le serveur applique le rôle à chaque fichier. **Supprimer n’importe quel fichier** couvre toute copie visible ; **Supprimer ses propres fichiers** seulement les importations du membre actuel. Doublons peut encore laisser un membre limité à ses fichiers choisir une ligne d’un collègue, et la notification compte les fichiers demandés, pas ceux déplacés par l’API. Vérifiez toujours la liste après un nettoyage mêlant plusieurs propriétaires.

Le lot est refusé si un fichier actif visible a son propre verrou : `This file is locked and cannot be deleted`. Si un dossier ancêtre protégé par mot de passe n’est pas déverrouillé, la requête est refusée avec `This file is inside a locked folder. Unlock the folder to delete it.` Un membre limité à un dossier ne peut soumettre d’ID hors de sa sous-arborescence. Les éléments masqués sont exclus silencieusement pour les lecteurs sans accès.

Si un lot ultérieur de 500 fichiers échoue, les précédents peuvent déjà être à la corbeille. La page affiche **Suppression impossible** et s’actualise ; comparez **Supprimé le** aux groupes restants au lieu de répéter toute la sélection. Restaurer rétablit les fichiers, pas les liens de partage révoqués.

## Résultat attendu

Seuls les fichiers autorisés par les droits et les protections passent dans **Supprimé le**. Chaque groupe voulu garde au moins une copie vérifiée. Doublons recalcule ses totaux et le stockage de l’espace de travail ne baisse qu’après purge définitive.

## Guides associés

- [Examiner les doublons exacts](/files/review-duplicates)
- [Restaurer des fichiers supprimés](/files/restore-deleted)
