---
{
  "articleId": "hc-favourite-folder",
  "locale": "fr",
  "revision": 1,
  "title": "Ajouter un dossier aux favoris",
  "summary": "Ajoutez un raccourci de dossier par l’API REST dosya : les clients web et mobile actuels proposent les favoris pour les fichiers, mais aucune commande équivalente pour les dossiers.",
  "category": "files",
  "articleSlug": "favourite-folder",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification du code local le 2026-10-14 : apps/api/src/pages/api/favourites.ts, apps/api/src/pages/api/favourites.unit.test.ts, apps/api/src/lib/access/rest-scope.ts, apps/web/src/components/files-sidebar.tsx, apps/web/src/pages/files.tsx, apps/mobile/src/files/FolderActionsSheet.tsx, apps/mobile/src/files/api.ts et apps/mobile/app/favourites.tsx. Aucune mutation API envoyée en production.",
  "related": [
    "hc-organize-files",
    "hc-search-files"
  ],
  "keywords": [
    "dossier dans les favoris",
    "favoris et groupes",
    "aide dosya",
    "stockage cloud",
    "gestion des fichiers"
  ],
  "sourceRevision": 6,
  "sourceHash": "9fb3526238870cb021450bc10e6a4dbce0a6e3a033a554698259ec3e1f9eef64"
}
---
Le modèle actuel prend en charge les dossiers dans les favoris personnels, mais les menus de fichiers web et mobile examinés n’offrent pas **Ajouter aux favoris** pour les dossiers. Utilisez un groupe personnel pour un processus entièrement graphique. Les utilisateurs avancés peuvent créer ce raccourci par l’API REST.

Une entrée de dossier dans les favoris référence le dossier existant. Elle ne copie pas son contenu, ne change pas son parent, ne consomme pas de stockage et ne donne accès à personne d’autre.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/favourite-folder-workflow-map-2026-10-14.webp" data-light-href="/screenshots/favourite-folder-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/favourite-folder-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/favourite-folder-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/favourite-folder-workflow-map-2026-10-14.webp" alt="Processus REST pour dossier : identifiants de l’espace et du dossier, puis raccourci personnel vérifié dans la liste mobile ou la réponse API." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Créez un raccourci de dossier avec un identifiant API de portée complète restreint à l’espace de travail, puis relisez-le sans changer l’arborescence. <a class="workflow-map-full" href="/screenshots/favourite-folder-workflow-map-2026-10-14.webp" data-light-href="/screenshots/favourite-folder-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/favourite-folder-workflow-map-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Avant de commencer

- Préférez **Ajouter au groupe** pour un raccourci via les seuls clients. Les groupes sont proposés pour les dossiers dans les menus web et mobile.
- Pour POST, obtenez les identifiants de l’espace et du dossier actif. Utilisez une clé API bearer de portée `full`, autorisée pour l’API et restreinte au même espace ; les portées `read`, `upload`, `clipper` ou `wp_site` ne peuvent pas effectuer ce POST.
- Le propriétaire de la clé doit être membre de l’espace sans restriction à un dossier. POST vérifie l’appartenance, la visibilité et la chaîne de verrouillage complet des dossiers parents, mais n’exige pas l’accès du rôle à la page Fichiers.
- La lecture est plus stricte : GET `/api/favourites` refuse un membre limité à un dossier et exige l’accès à la page Fichiers avant de renvoyer les lignes visibles et déverrouillées.
- Gardez l’identifiant hors de l’historique du terminal, des captures et des messages d’assistance.

## Étapes

1. Placez le secret dans une variable d’environnement protégée et envoyez cette requête avec vos identifiants réels :

       curl --fail-with-body --request POST "https://api.dosya.dev/api/favourites" \
         -H "Authorization: Bearer $DOSYA_API_KEY" \
         -H "Content-Type: application/json" \
         --data '{"workspace_id":"ws_...","folder_id":"fld_..."}'

2. Le premier ajout réussi renvoie HTTP 201 avec un objet contenant ok: true et l’identifiant de la nouvelle ligne de favoris.
3. Vérifiez avec GET /api/favourites?workspace_id=ws_.... Si le rôle a accès à la page Fichiers, l’objet correspondant apparaît dans le tableau folders avec folder_id, folder_name, l’identifiant parent et l’heure de création réels.
4. Sur mobile, **Paramètres → Favoris** peut afficher les dossiers renvoyés par cette API. La barre latérale web ne lit que le tableau files de la réponse : elle n’affiche pas l’entrée du dossier.
5. Ouvrez le dossier sur mobile ou par son chemin Fichiers habituel et vérifiez le fil d’Ariane et le contenu d’origine.

Un second POST pour le même compte et dossier renvoie HTTP 409 avec « Already in favourites ». Une cible inconnue ou masquée produit « Folder not found ». Un verrouillage complet parent produit « folder_locked » ; un identifiant de clé API lié à un autre espace de travail reçoit « This API key is pinned to a different workspace ».

<figure class="help-screenshot"><a href="/screenshots/organize-create-group-2026-10-12.webp"><img src="/screenshots/organize-create-group-2026-10-12.webp" alt="Commandes d’organisation montrant Ajouter au groupe pour un dossier quand l’interface n’a pas de commande d’ajout aux favoris." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>Pour la navigation quotidienne, un groupe personnel affiche le raccourci du dossier dans les clients graphiques actuels. <a href="/screenshots/organize-create-group-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

Le serveur stocke une ligne personnelle de favoris pour le dossier ; le dossier d’origine garde son emplacement, son contenu et ses droits. Un appelant satisfaisant aux contrôles GET d’appartenance et d’accès à Fichiers peut la lire, et le mobile l’afficher. La barre latérale web actuelle ne le peut pas.

Retirez le seul raccourci avec DELETE /api/favourites et les mêmes identifiants d’espace de travail workspace_id et de dossier folder_id. Pour le rétablir, refaites POST : le retrait est réversible.

## Dépannage

**Aucune étoile de dossier dans Fichiers.** C’est le comportement attendu des clients actuels. Choisissez **Ajouter au groupe** ou utilisez la requête REST ci-dessus.

**POST est refusé avant d’atteindre le dossier.** Vérifiez la portée `full` et l’accès API de la clé bearer. Les opérations REST hors GET exigent par défaut la portée complète, sauf exception explicite plus étroite. POST favoris n’en a aucune.

**GET renvoie « Not a member » ou un refus d’accès à Fichiers.** Vérifiez l’espace, la restriction de la clé, l’appartenance active, l’absence de restriction à un dossier et le droit Fichiers du rôle. Ces règles GET n’invalident pas rétroactivement un raccourci créé par POST.

**La requête signale un doublon.** Ne réessayez pas. Lisez l’entrée de favoris existante : le serveur impose un raccourci par utilisateur et dossier.

## Guides associés

- [Organiser les fichiers](/files/organize-files)
- [Rechercher des fichiers](/files/search-files)
