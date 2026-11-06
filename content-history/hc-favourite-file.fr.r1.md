---
{
  "articleId": "hc-favourite-file",
  "locale": "fr",
  "revision": 1,
  "title": "Ajouter un fichier aux favoris",
  "summary": "Ajoutez un raccourci de fichier aux favoris depuis Fichiers, comprenez les règles de visibilité et d’espace de travail et réagissez si l’étoile ou la liste ne s’actualise pas.",
  "category": "files",
  "articleSlug": "favourite-file",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification locale le 2026-10-14 avec apps/web/src/pages/files.tsx, apps/web/src/components/files-sidebar.tsx, apps/web/src/components/file-viewer.tsx, apps/mobile/src/files/FileActionsSheet.tsx, apps/mobile/src/files/mutationHooks.ts, apps/api/src/pages/api/favourites.ts et apps/api/src/pages/api/favourites.unit.test.ts. Aucun ajout aux favoris effectué via le service en production.",
  "related": [
    "hc-organize-files",
    "hc-search-files"
  ],
  "keywords": [
    "fichier dans les favoris",
    "favoris et groupes",
    "aide dosya",
    "stockage cloud",
    "gestion des fichiers"
  ],
  "sourceRevision": 6,
  "sourceHash": "df1f27526bb4c2e639856b3f79965dfc47634b7e889383120035fb4a0f48cf97"
}
---
Les favoris sont des raccourcis personnels vers des fichiers cloud existants. Ils ne consomment pas de stockage, ne déplacent pas les fichiers et ne sont pas partagés avec les autres membres de l’espace.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/favourite-file-workflow-map-2026-10-14.webp" data-light-href="/screenshots/favourite-file-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/favourite-file-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/favourite-file-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/favourite-file-workflow-map-2026-10-14.webp" alt="Ajout d’un fichier aux favoris : menu Fichiers, commande Ajouter aux favoris, étoile pleine et raccourci latéral." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Ajoutez le raccourci depuis le fichier, puis vérifiez l’étoile pleine et son entrée personnelle dans la barre latérale. <a class="workflow-map-full" href="/screenshots/favourite-file-workflow-map-2026-10-14.webp" data-light-href="/screenshots/favourite-file-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/favourite-file-workflow-map-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Avant de commencer

- Sélectionnez l’espace de travail voulu et ouvrez **Fichiers**.
- Le rôle doit autoriser la **page Fichiers**. Les favoris sont indisponibles pour un membre limité à un dossier ; une clé API restreinte à un autre espace est refusée.
- Trouvez un fichier actif et visible. Un fichier masqué pour vous renvoie « File not found » ; sous un dossier en verrouillage complet non ouvert, il renvoie « folder_locked ».

## Étapes

1. Dans le navigateur, ouvrez le menu d’actions du fichier et choisissez **Ajouter aux favoris**. Vous pouvez aussi utiliser l’étoile d’une vignette en grille ou de la visionneuse complète.
2. Sur mobile, ouvrez la fiche d’actions et appuyez sur **Ajouter aux favoris**. Le lecteur audio utilise le libellé d’accessibilité **Ajouter aux favoris** pour le même raccourci personnel.
3. Attendez la fin de la requête. Le navigateur remplit l’étoile seulement après acceptation du serveur ; le mobile actualise ses requêtes Fichiers et Favoris après réussite.
4. Dans la barre latérale gauche du navigateur, dépliez **Favoris** et trouvez le nom du fichier. Sur mobile, ouvrez **Paramètres → Favoris**.
5. Ouvrez l’entrée et vérifiez qu’elle renvoie au même identifiant de fichier, au même nom et au même emplacement dans l’espace de travail.

L’API autorise une ligne de favoris par utilisateur et fichier. Une requête en double renvoie « Already in favourites » avec le statut 409. Après réussite, le client propose le retrait, ce qui empêche un second ajout ordinaire.

<figure class="help-screenshot"><a href="/screenshots/organize-create-group-2026-10-12.webp"><img src="/screenshots/organize-create-group-2026-10-12.webp" alt="Barre latérale d’organisation Fichiers où le fichier marqué d’une étoile apparaît sous l’en-tête personnel Favoris." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>Une entrée des favoris ouvre l’objet d’origine ; ce n’est ni une copie du fichier ni un nouvel emplacement de stockage. <a href="/screenshots/organize-create-group-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

Le fichier choisi a une étoile pleine et apparaît dans vos Favoris personnels. Le chemin de dossier, les octets, les versions, l’état de partage, les commentaires et le stockage utilisé restent inchangés.

Si le fichier est ensuite masqué pour vous ou placé sous un dossier en verrouillage complet non déverrouillé, dosya retire le raccourci de la liste sans supprimer la ligne de favoris stockée. Il peut réapparaître une fois l’accès rétabli.

## Dépannage

**L’étoile manque.** Ouvrez un fichier actif, pas un dossier ou un élément de la corbeille. Le processus web examiné propose les favoris pour les fichiers.

**La notification indique « Impossible de mettre à jour les favoris. »** Le navigateur conserve l’état précédent. Vérifiez la connexion, l’appartenance à l’espace, l’accès à Fichiers et les verrous des dossiers parents, puis réessayez une fois.

**La barre latérale n’a pas changé.** Actualisez Fichiers ou quittez l’espace puis revenez-y. La page et la barre latérale ont des états distincts et se synchronisent après une requête réussie.

## Guides associés

- [Organiser les fichiers](/files/organize-files)
- [Rechercher des fichiers](/files/search-files)
