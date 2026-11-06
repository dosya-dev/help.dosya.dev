---
{
  "articleId": "hc-desktop-duplicates-cleanup",
  "locale": "fr",
  "revision": 1,
  "title": "Nettoyer les doublons depuis l’application de bureau",
  "summary": "Sélectionnez les copies en double vérifiées, comprenez les refus liés aux droits et aux verrous, déplacez-les vers la corbeille par lots de 500 fichiers et vérifiez la copie conservée.",
  "category": "desktop",
  "articleSlug": "desktop-duplicates-cleanup",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Contrôles de nettoyage vérifiés dans `apps/desktop/src/renderer/pages/DuplicatesPage.tsx`, `renderer/lib/duplicates.ts` et l’API `files/batch-delete.ts` le 2026-10-14. Aucune suppression en production. Vérification ciblée du code source le 2026-10-23 : apps/api/src/pages/api/files/batch-delete.ts refuse, avant toute écriture, tout fichier visible non supprimé ayant un verrou propre enregistré, même avec un jeton personnel de lecture. Son contrôle distinct des dossiers ancêtres tient compte des autorisations de dossier propres à l’utilisateur. La levée de la protection d’un fichier a été distinguée du déverrouillage temporaire de son aperçu. Date de révision initiale de l’article complet conservée ; aucune suppression en production.",
  "related": [
    "hc-file-map",
    "hc-review-duplicates"
  ],
  "keywords": [
    "nettoyage des doublons sur ordinateur",
    "Carte, doublons et médias sur ordinateur",
    "Aide dosya",
    "stockage cloud sur ordinateur"
  ],
  "sourceRevision": 6,
  "sourceHash": "5ba192a58b787d58bfe446b3d3615616516675950dd175fb51221c991ec31ca5"
}
---
Utilisez la page **Doublons** de l’application de bureau après avoir vérifié les chemins et choisi la copie à conserver. La suppression place les fichiers cloud sélectionnés dans la corbeille. Ils occupent du stockage jusqu’à leur suppression définitive. Leurs liens de partage actifs sont révoqués.

<figure class="help-screenshot">
  <a href="/screenshots/desktop-duplicates-cleanup-help-workflow-2026-10-14.webp"><img src="/screenshots/desktop-duplicates-cleanup-help-workflow-2026-10-14.webp" alt="Processus de nettoyage des doublons : sélection des copies vérifiées, avertissement si toutes sont sélectionnées et déplacement vers la corbeille cloud." width="1200" height="675" loading="lazy" decoding="async" /></a>
  <figcaption>Vérifiez le nombre de fichiers sélectionnés et l’estimation de l’espace récupérable, gardez la copie voulue, puis confirmez le déplacement vers la corbeille. <a href="/screenshots/desktop-duplicates-cleanup-help-workflow-2026-10-14.webp">Ouvrir la capture en taille réelle</a>.</figcaption>
</figure>

## Avant de commencer

- Terminez la vérification quand **Still scanning N files** n’est plus affiché, ou acceptez que d’autres groupes apparaissent ensuite.
- Ouvrez chaque copie à conserver depuis son chemin de dossier et vérifiez qu’elle est accessible là où les collaborateurs l’attendent.
- Le bouton **Supprimer** apparaît uniquement si le membre dispose de `delete_any_file` ou de `delete_own_files`. Le serveur limite le droit de supprimer ses propres fichiers aux copies importées par ce membre.
- Les fichiers verrouillés, ceux des dossiers verrouillés et les sauvegardes WordPress verrouillées peuvent faire refuser tout un lot. Un gestionnaire autorisé doit lever volontairement le verrou propre au fichier ; déverrouiller temporairement l’aperçu n’autorise pas la suppression. Un dossier ancêtre admissible peut, lui, être déverrouillé pour votre compte avec son mot de passe. Levez la protection concernée ou désélectionnez ces fichiers avant de réessayer.

## Étapes

1. Ouvrez **Doublons** dans l’espace de travail voulu. Sélectionnez les copies une à une ou choisissez **Sélectionner tout sauf le plus récent**, puis vérifiez les cases cochées.
2. Lisez le nombre d’octets sélectionnés dans le récapitulatif. Il additionne la taille totale de chaque copie sélectionnée et estime le volume retiré des fichiers actifs. Le quota reste occupé tant que les fichiers sont dans la corbeille.
3. Sélectionnez **Delete N**. La boîte de dialogue s’intitule **Move N files to trash?** et indique **They go to trash, not straight out.**
4. Si l’avertissement signale que toutes les copies d’un ou plusieurs groupes sont sélectionnées, choisissez **Annuler** et gardez une copie, sauf si vous voulez supprimer tout le contenu. L’application autorise cette sélection, mais en signale toujours la conséquence.
5. Sélectionnez **Déplacer vers la corbeille**. L’application envoie au plus **500 identifiants de fichier par requête** et répartit les sélections plus grandes en lots successifs.
6. Attendez **Déplacé vers la corbeille** et le texte **N files moved to trash.** La page efface la sélection et actualise Doublons et Files.
7. Ouvrez la copie conservée dans le dossier prévu. Consultez ensuite Deleted items pour vérifier ou restaurer une copie déplacée. La restauration n’est possible que tant que l’entrée existe dans la corbeille.

<figure class="help-screenshot">
  <a href="/screenshots/desktop-app-overview-2026-10-13.webp"><img src="/screenshots/desktop-app-overview-2026-10-13.webp" alt="Espace de travail de l’application de bureau dosya pour revoir les fichiers et vérifier la copie gardée après nettoyage des doublons." width="1200" height="630" loading="lazy" decoding="async" /></a>
  <figcaption>Après le nettoyage, vérifiez le fichier conservé depuis Files et utilisez Deleted items si une restauration est nécessaire. <a href="/screenshots/desktop-app-overview-2026-10-13.webp">Ouvrir la capture en taille réelle</a>.</figcaption>
</figure>

## Résultat attendu

Les copies dont la suppression est autorisée quittent les groupes de doublons actifs et rejoignent la corbeille cloud. Leurs liens de partage actifs sont révoqués. La copie conservée reste dans le dossier vérifié. Le stockage comptabilisé ne change qu’après la suppression définitive : l’espace récupérable indiqué dans la confirmation n’est donc pas immédiatement libéré du quota.

Au-delà de 500 fichiers sélectionnés, le nettoyage n’est pas une opération « tout ou rien ». Chaque lot est une requête distincte. Si un lot ultérieur échoue, les fichiers des lots précédents peuvent déjà être dans la corbeille. Actualisez pour voir les déplacements effectués. Un fichier visible verrouillé ou un identifiant hors périmètre entraîne le rejet de tout le lot avant suppression.

## Dépannage

**Le bouton Supprimer est absent.** Votre rôle n’a aucun des deux droits de suppression. Demandez à un administrateur de l’espace de travail de supprimer les copies ou d’accorder le droit adapté.

**Delete failed indique No delete permission.** Votre rôle actuel n’a aucun des deux droits de suppression. Demandez à un administrateur de l’espace de travail de faire le nettoyage ou de modifier le rôle.

**Le message indique This file is locked and cannot be deleted.** Demandez à un gestionnaire autorisé de lever le verrou propre au fichier uniquement si vous voulez le supprimer, ou désélectionnez-le. Déverrouiller son aperçu ne modifie pas le mode de verrouillage enregistré et n’autorise pas la suppression. Pour **This file is inside a locked folder. Unlock the folder to delete it.**, saisissez d’abord le mot de passe du dossier ancêtre admissible : cette autorisation personnelle peut satisfaire le contrôle du dossier ancêtre.

**Le nombre indiqué ne correspond pas aux fichiers déplacés.** Avec seulement `delete_own_files`, le serveur ne retient que vos importations, mais le message de réussite utilise le nombre sélectionné. Fiez-vous aux vues Doublons et Files actualisées.

**Des fichiers ont été déplacés avant l’erreur.** Cela peut arriver entre deux lots de 500 fichiers. Actualisez, comparez les groupes de doublons à Deleted items et réessayez uniquement avec les copies restantes déjà vérifiées.

**J’ai sélectionné toutes les copies par erreur.** Si elles sont encore dans la corbeille cloud, restaurez la copie nécessaire avant sa suppression définitive. Celle-ci est irréversible : cette page de nettoyage ne permet aucune récupération après coup.

## Guides associés

- [Vérifier les doublons exacts](/files/review-duplicates)
- [Restaurer des fichiers supprimés](/files/restore-deleted)
