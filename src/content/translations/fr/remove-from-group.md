---
{
  "articleId": "hc-remove-from-group",
  "locale": "fr",
  "revision": 1,
  "title": "Retirer un fichier d’un groupe",
  "summary": "Retirez un fichier épinglé d’un groupe personnel dans dosya sur ordinateur, puis vérifiez que le fichier reste dans son dossier et que seul son raccourci disparaît.",
  "category": "files",
  "articleSlug": "remove-from-group",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification du code local le 2026-10-14 dans apps/desktop/src/renderer/pages/GroupsPage.tsx, apps/desktop/src/renderer/lib/groups-api.ts, apps/mobile/app/groups.tsx, apps/web/src/components/files-sidebar.tsx, apps/api/src/pages/api/groups/[id]/files/[fileId].ts et son test unitaire. Les données des groupes en production n’ont pas été modifiées.",
  "related": [
    "hc-organize-files",
    "hc-search-files"
  ],
  "keywords": [
    "retirer d’un groupe",
    "favoris et groupes",
    "aide dosya",
    "stockage cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "91e2d2e8e87780892f506a709917f4fe3c600ef1bc5b90b2e0c9bda4f980fb8a"
}
---
Un groupe conserve des raccourcis personnels vers des objets existants. Retirer celui d’un fichier ne modifie pas le fichier, son dossier, ses versions, commentaires et partages, ni le stockage utilisé.

La commande **Retirer du groupe** examinée se trouve sur la page **Groupes** de dosya sur ordinateur. Les vues de groupes web et mobile n’affichent actuellement aucun bouton de retrait d’un élément.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/remove-from-group-workflow-map-2026-10-14.webp" data-light-href="/screenshots/remove-from-group-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/remove-from-group-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/remove-from-group-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/remove-from-group-workflow-map-2026-10-14.webp" alt="Groupe dans dosya sur ordinateur : fichier épinglé, bouton X pour le retirer et fichier conservé à son emplacement habituel." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Retirez le raccourci de la carte du groupe, puis ouvrez Fichiers pour vérifier que l’objet d’origine existe toujours. <a class="workflow-map-full" href="/screenshots/remove-from-group-workflow-map-2026-10-14.webp" data-light-href="/screenshots/remove-from-group-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/remove-from-group-workflow-map-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Avant de commencer

- Ouvrez dosya sur ordinateur et sélectionnez l’espace de travail contenant le groupe personnel.
- Choisissez **Groupes**, trouvez la carte du groupe et notez son nombre d’éléments.
- Notez le dossier habituel et la taille du fichier épinglé. Le groupe peut contenir des objets homonymes de dossiers différents.
- Seul le créateur du groupe peut modifier ses éléments épinglés. Le groupe d’un autre utilisateur est volontairement signalé par « Group not found », même à un administrateur de l’espace de travail.

## Étapes

1. Dépliez la carte du groupe voulu si nécessaire et trouvez la ligne du fichier grâce à son nom et à sa taille affichée.
2. Sélectionnez le bouton X de cette ligne. Son infobulle est **Retirer du groupe**.
3. L’application de bureau envoie le retrait immédiatement, sans dialogue de confirmation.
4. Attendez que la requête Groupes actualise la liste. Vérifiez que la ligne disparaît et que le nombre d’éléments diminue de un.
5. Ouvrez **Fichiers**, accédez au dossier noté et ouvrez le fichier d’origine.

Le serveur renvoie une réussite même si le raccourci du fichier était déjà absent : réessayer est donc sans risque. Il n’émet une activité de retrait que si un élément épinglé correspondait réellement. Un groupe inconnu ou appartenant à autrui produit « Group not found » ; un refus réseau ou API apparaît dans la notification d’erreur sur ordinateur.

<figure class="help-screenshot"><a href="/screenshots/organize-create-group-2026-10-12.webp"><img src="/screenshots/organize-create-group-2026-10-12.webp" alt="Contenu d’un groupe personnel pour distinguer le retrait d’un fichier épinglé de la suppression du groupe ou du fichier d’origine." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>Le X près d’un élément ne retire que son appartenance au groupe. La commande distincte Supprimer le groupe retire tous les raccourcis, mais conserve les données d’origine. <a href="/screenshots/organize-create-group-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

Le fichier disparaît de ce seul groupe personnel et reste accessible dans son dossier d’origine. D’autres groupes peuvent toujours y faire référence ; les vues d’organisation des autres utilisateurs ne changent pas.

Le retrait n’a pas d’annulation automatique, mais reste réversible : ouvrez le menu d’actions du fichier, choisissez **Ajouter au groupe**, puis sélectionnez à nouveau le groupe d’origine.

## Dépannage

**Aucun X près de l’élément.** Vérifiez que vous utilisez la page Groupes de dosya sur ordinateur. La barre latérale web permet de déplier un groupe, mais ses lignes ouvrent uniquement les éléments visés.

**Le mauvais fichier a été retiré.** Rien n’a été supprimé. Trouvez le fichier d’origine dans Fichiers et ajoutez-le au groupe.

**La ligne reste après une erreur.** La modification n’a pas reçu de réponse de réussite : la liste n’a donc pas été actualisée. Vérifiez que le compte connecté possède ce groupe, rétablissez la connexion et réessayez.

## Guides associés

- [Organiser les fichiers](/files/organize-files)
- [Rechercher des fichiers](/files/search-files)
