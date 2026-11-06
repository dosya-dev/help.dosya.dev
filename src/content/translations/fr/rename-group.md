---
{
  "articleId": "hc-rename-group",
  "locale": "fr",
  "revision": 1,
  "title": "Renommer un groupe d’organisation",
  "summary": "Renommez un groupe personnel dans dosya sur ordinateur en gardant ses fichiers et dossiers épinglés. Corrigez un nom vide ou trop long, un accès manquant ou une erreur d’enregistrement.",
  "category": "files",
  "articleSlug": "rename-group",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification du code le 2026-10-14 avec apps/desktop/src/renderer/pages/GroupsPage.tsx, apps/desktop/src/renderer/lib/groups-api.ts, apps/mobile/app/groups.tsx, apps/mobile/src/groups/api.ts, apps/web/src/components/files-sidebar.tsx, apps/api/src/pages/api/groups/[id].ts et apps/api/src/pages/api/groups/[id].unit.test.ts. Le renommage n’a pas été effectué en production.",
  "related": [
    "hc-organize-files",
    "hc-search-files"
  ],
  "keywords": [
    "renommer un groupe",
    "favoris et groupes",
    "aide dosya",
    "stockage cloud",
    "gestion des fichiers"
  ],
  "sourceRevision": 6,
  "sourceHash": "1c0aa5f37e79914837af1afdc8f5d4b674bce53581525d2e1956b14c1d9f88fe"
}
---
Les groupes sont des raccourcis personnels : seul leur créateur les voit, même si plusieurs personnes sont membres du même espace de travail. Renommer un groupe change son libellé et laisse chaque fichier et dossier épinglé à sa place.

La commande de renommage se trouve dans **dosya sur ordinateur**. La barre latérale web et l’écran mobile **Mes groupes** permettent de créer, ouvrir ou supprimer des groupes, mais n’offrent actuellement pas la commande Renommer.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/rename-group-workflow-map-2026-10-14.webp" data-light-href="/screenshots/rename-group-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/rename-group-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/rename-group-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/rename-group-workflow-map-2026-10-14.webp" alt="Renommage d’un groupe dans dosya sur ordinateur : page Groupes, champ de nom intégré et coche pour enregistrer." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Renommez le raccourci personnel sur place, puis comparez son nombre d’éléments avant et après l’enregistrement. <a class="workflow-map-full" href="/screenshots/rename-group-workflow-map-2026-10-14.webp" data-light-href="/screenshots/rename-group-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/rename-group-workflow-map-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Avant de commencer

- Ouvrez dosya sur ordinateur, sélectionnez le bon espace de travail et choisissez **Groupes** dans la barre latérale.
- Notez le nombre actuel d’éléments du groupe. Il peut contenir des fichiers et dossiers de différents emplacements de cet espace.
- Votre compte doit toujours être membre de l’espace, avoir accès à la page Fichiers et posséder le groupe. Être propriétaire ou administrateur de l’espace ne permet pas de modifier le groupe d’autrui.

## Étapes

1. Trouvez la carte du groupe et sélectionnez son bouton crayon, dont l’infobulle est **Renommer**.
2. Remplacez le texte dans le champ de nom intégré. Les espaces au début et à la fin sont retirés lors de l’envoi.
3. Gardez entre 1 et 100 caractères après ce retrait. La coche est désactivée si le champ est vide ou dépasse 100 caractères.
4. Sélectionnez la coche pour enregistrer. Entrée envoie aussi une valeur non vide ; Échap ou le bouton X annule la modification.
5. Attendez l’actualisation de la liste Groupes, puis rouvrez ou examinez la carte renommée.

Le serveur répond « Group name is required » à une valeur vide et « Group name too long » à une valeur de 101 caractères. Un groupe absent, supprimé ou appartenant à autrui produit « Group not found » ; un ancien membre reçoit « Access denied ». La notification d’erreur sur ordinateur affiche le message serveur et conserve le champ modifiable pour correction.

<figure class="help-screenshot"><a href="/screenshots/organize-create-group-2026-10-12.webp"><img src="/screenshots/organize-create-group-2026-10-12.webp" alt="Zone Groupes pour identifier un groupe personnel et comparer son nombre d’éléments épinglés avant et après le renommage." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>Le point coloré et le nombre d’éléments permettent d’identifier le même groupe personnel après son changement de nom. <a href="/screenshots/organize-create-group-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

La carte affiche le nouveau nom sans espaces de début et de fin. Sa couleur, son nombre d’éléments, ses fichiers et dossiers épinglés et le contenu stocké restent inchangés. Le renommage ne déplace aucune donnée et ne change aucun accès aux fichiers.

Le nom d’un groupe n’a pas d’historique d’annulation distinct. Si le mauvais nom a été enregistré, choisissez à nouveau **Renommer** et rétablissez le texte précédent.

## Dépannage

**Renommer est absent.** Utilisez dosya sur ordinateur. Les vues de groupes web et mobile n’offrent pas cette commande dans la version examinée.

**Le groupe a disparu.** Vérifiez l’espace de travail actif et le compte connecté. Les groupes étant personnels, changer de compte affiche un autre ensemble.

**L’enregistrement a échoué, mais l’ancien nom reste.** Corrigez la longueur ou réessayez une fois la connexion rétablie. L’API ne change le nom qu’après une requête réussie : un enregistrement refusé ne renomme donc pas partiellement le groupe.

## Guides associés

- [Organiser les fichiers](/files/organize-files)
- [Rechercher des fichiers](/files/search-files)
