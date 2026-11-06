---
{
  "articleId": "hc-remove-favourite",
  "locale": "fr",
  "revision": 1,
  "title": "Retirer un élément des favoris",
  "summary": "Retirez un raccourci personnel des favoris sans déplacer ni supprimer le fichier d’origine, puis vérifiez la barre latérale et l’état du fichier.",
  "category": "files",
  "articleSlug": "remove-favourite",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification du code local le 2026-10-14 dans apps/web/src/components/files-sidebar.tsx, apps/web/src/pages/files.tsx, apps/web/src/components/file-viewer.tsx, apps/mobile/src/player/useFavourite.ts, apps/mobile/src/files/mutations.ts et apps/api/src/pages/api/favourites.ts. Le retrait en production n’a volontairement pas été testé.",
  "related": [
    "hc-organize-files",
    "hc-search-files"
  ],
  "keywords": [
    "retirer des favoris",
    "favoris et groupes",
    "aide dosya",
    "stockage cloud",
    "gestion des fichiers"
  ],
  "sourceRevision": 6,
  "sourceHash": "4675f4ad802a4bd037822ab603b0dfca129e93ac86525afa4522818c100a415d"
}
---
Retirer des favoris ne supprime que votre raccourci. Cela ne met pas le fichier d’origine à la corbeille, ne retire pas de version, ne révoque pas de partage et ne change pas la liste d’un autre membre.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/remove-favourite-workflow-map-2026-10-14.webp" data-light-href="/screenshots/remove-favourite-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/remove-favourite-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/remove-favourite-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/remove-favourite-workflow-map-2026-10-14.webp" alt="Retrait des favoris par le X latéral ou l’étoile pleine, puis vérification du fichier d’origine inchangé dans Fichiers." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Retirez le raccourci personnel, puis revenez au dossier d’origine pour vérifier que le fichier stocké est toujours présent. <a class="workflow-map-full" href="/screenshots/remove-favourite-workflow-map-2026-10-14.webp" data-light-href="/screenshots/remove-favourite-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/remove-favourite-workflow-map-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Avant de commencer

- Notez le dossier d’origine et le nom du fichier pour distinguer le retrait du raccourci de la suppression du contenu.
- Dans le navigateur, gardez **Favoris** déplié. Son bouton X apparaît au survol de la ligne, avec l’infobulle **Retirer des favoris**.
- Le menu d’actions peut indiquer **Retirer des favoris** ; les étoiles de la grille et de la visionneuse utilisent **Retirer des favoris**. Les trois retirent la même ligne propre à l’utilisateur.

## Étapes

1. Choisissez une commande de retrait :
   - Survolez la ligne des favoris dans la barre latérale web et sélectionnez son X.
   - Ouvrez le menu du fichier et choisissez **Retirer des favoris**.
   - Sélectionnez l’étoile pleine **Retirer des favoris** en grille ou dans la visionneuse.
   - Dans le lecteur audio mobile, appuyez sur **Retirer des favoris**.
2. Attendez la fin de la requête. Le navigateur ne change qu’après réussite ; le lecteur mobile retire immédiatement l’entrée en cache et la restaure en cas d’échec. Le message varie selon la commande web : notez si vous avez utilisé le X latéral ou une étoile ou le menu.
3. Actualisez ou rouvrez Favoris et vérifiez la disparition du raccourci.
4. Accédez au dossier noté et ouvrez le fichier. Vérifiez que le nom, la taille, la version actuelle et les commentaires sont toujours présents.

La suppression du raccourci est idempotente. Retirer une entrée des favoris déjà absente renvoie une réussite sans émettre un événement de retrait trompeur. Elle ne peut pas retirer une entrée d’un autre compte : le serveur lie toujours la suppression à l’utilisateur connecté.

<figure class="help-screenshot"><a href="/screenshots/organize-create-group-2026-10-12.webp"><img src="/screenshots/organize-create-group-2026-10-12.webp" alt="Liste Favoris et zone d’organisation Fichiers pour comparer le raccourci retiré au fichier d’origine conservé." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>Le raccourci disparaît de la navigation personnelle, tandis que le fichier d’origine reste disponible à son emplacement habituel. <a href="/screenshots/organize-create-group-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

Votre liste Favoris ne contient plus ce fichier, toujours stocké dans son dossier d’origine. Le stockage utilisé et les droits de l’espace de travail ne changent pas.

Aucun effet destructeur n’est à annuler. Pour rétablir le raccourci, ouvrez le fichier d’origine et utilisez à nouveau **Ajouter aux favoris**.

## Dépannage

**Le X latéral est invisible.** Survolez la ligne des favoris ou utilisez l’étoile pleine du fichier.

**Le X latéral indique « Retrait impossible ».** Le détail est **Impossible de retirer cet élément des favoris.** Le raccourci reste dans la barre latérale ; rétablissez le réseau et réessayez avec ce X.

**Une étoile de grille, de menu ou de visionneuse indique « Une erreur s’est produite. »** Le détail est **Impossible de mettre à jour les favoris.** L’étoile reste sélectionnée. Réessayez une fois la connexion rétablie ; **Supprimer** est une action distincte sur le contenu.

**Le raccourci a disparu avant votre retrait.** Une règle de masquage ou un dossier parent en verrouillage complet non ouvert peut l’exclure des favoris. Trouvez le fichier par un chemin autorisé ou retrouvez l’accès avant de modifier le raccourci enregistré.

## Guides associés

- [Organiser les fichiers](/files/organize-files)
- [Rechercher des fichiers](/files/search-files)
