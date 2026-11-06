---
{
  "articleId": "hc-organize-files",
  "locale": "fr",
  "revision": 1,
  "title": "Organiser les fichiers en dossiers, favoris et groupes",
  "summary": "Utilisez les dossiers pour l’emplacement, les favoris pour l’accès rapide et les groupes personnels pour réunir fichiers et dossiers sans les déplacer.",
  "category": "files",
  "articleSlug": "organize-files",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Page Fichiers anglaise et code source web/API actuels vérifiés le 2026-10-12. Les captures utilisent un espace de travail propriétaire local isolé, des données contrôlées de l’API actuelle et des fichiers fictifs. La vérification couvre la création de dossiers, les favoris de fichiers, la création de groupes personnels, l’ajout d’un fichier ou dossier à un groupe, les nombres et contenus dépliés des groupes, et la suppression du seul groupe quand on le supprime. Aucune création, suppression ou réorganisation de ces données via le service de production. Visuels et textes répétés comparés aux instructions existantes du guide et au sujet des captures ; migration : apps/help/scripts/rewrite-task-copy.mjs. Aucun comportement produit ni visuel modifié.",
  "related": [
    "hc-move-rename",
    "hc-search-files",
    "hc-navigate-web-app",
    "hc-upload-files"
  ],
  "keywords": [
    "organiser les fichiers",
    "dossiers",
    "favoris",
    "fichiers favoris",
    "groupes",
    "ajouter au groupe",
    "accès rapide",
    "emplacement du fichier"
  ],
  "sourceRevision": 2,
  "sourceHash": "d5ae3eec0d96cecd3370f378b959fbc7a1c64561e56ab5334177e5a5a96c7688"
}
---
Ouvrez **Fichiers** dans l’espace de travail prévu, puis choisissez le mode de classement adapté. Un dossier détermine l’emplacement. Les favoris donnent un accès rapide à un fichier. Un groupe rassemble des fichiers et dossiers liés depuis différents emplacements, sans les déplacer ni les copier.

## Avant de commencer

- Vérifiez l’espace de travail actif dans le sélecteur d’espace de travail en haut à gauche. Dossiers, favoris et groupes affichés relèvent de ce contexte.
- Utilisez des exemples non confidentiels pour découvrir les commandes.
- Si vous avez besoin d’un nouvel emplacement, vérifiez que votre rôle peut créer des dossiers. Les actions disponibles suivent vos droits dans l’espace de travail.
- Déterminez s’il faut changer l’emplacement de stockage ou créer seulement un raccourci. Utilisez un dossier pour l’emplacement, les favoris ou un groupe pour l’accès rapide.
- Gardez des noms courts et distincts, faciles à reconnaître dans la barre latérale.

## Choisissez le mode de classement adapté

| Mode de classement | Effet | Usage adapté |
| --- | --- | --- |
| Dossier | Change l’emplacement dans l’arborescence de l’espace de travail | Structure de projet, limites de propriété et chemins prévisibles |
| Favoris | Ajoute un raccourci de fichier sous **Favoris** pour votre compte | Un fichier ouvert souvent |
| Groupe | Ajoute un fichier ou dossier à votre collection personnelle sans le déplacer | Une tâche ou un projet réparti entre plusieurs dossiers |

<figure class="help-screenshot">
  <a href="/screenshots/organize-files-overview-2026-10-12.webp"><img src="/screenshots/organize-files-overview-2026-10-12.webp" alt="Page Fichiers dosya : trois dossiers, fichier Brand guidelines étoilé et groupe Q4 Launch déplié dans la barre latérale." width="1160" height="900" loading="lazy" decoding="async" /></a>
  <figcaption>Les dossiers figurent dans la liste principale. La barre latérale montre un fichier en favoris et un groupe déplié contenant un dossier et un fichier de l’espace de travail. Noms et données sont des exemples locaux fictifs. <a href="/screenshots/organize-files-overview-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption>
</figure>

## Étapes : créez un dossier

1. Ouvrez l’emplacement qui doit contenir le nouveau dossier. L’icône d’accueil ramène à la racine de l’espace de travail.
2. Choisissez **Nouveau dossier**.
3. Saisissez un nom de dossier. Le champ accepte aussi un chemin comme `Projects/Q4/Designs` pour créer des dossiers imbriqués.
4. Choisissez **Créer** et attendez l’apparition du dossier.
5. Déplacez-y des éléments existants ou importez de nouveaux éléments quand ce dossier est ouvert.

Un dossier change le chemin réel des éléments placés dedans. Les déplacer ensuite est une autre action.

## Étapes : ajoutez un fichier aux favoris ou retirez-le

1. Trouvez le fichier dans Fichiers.
2. Faites un clic droit sur sa ligne ou ouvrez son menu à trois points.
3. Choisissez **Ajouter aux favoris**.
4. Vérifiez qu’il apparaît sous **Favoris** dans la barre latérale de Fichiers, avec une étoile près de son nom.
5. Sélectionnez-le dans les favoris pour l’ouvrir rapidement.
6. Pour retirer le raccourci, choisissez **Retirer des favoris** dans son menu ou utilisez la commande de retrait à côté de l’entrée latérale.

Retirer un fichier des favoris ne le supprime, ne le déplace et ne le renomme pas. Le menu web actuel de Fichiers réserve les favoris aux fichiers. Pour un raccourci de dossier, utilisez un groupe.

## Étapes : créez et remplissez un groupe

1. Sous **Groupes** dans la barre latérale de Fichiers, choisissez **+**.
2. Saisissez un nom et choisissez une couleur. Elle sert de repère visuel, pas de règle d’accès.
3. Choisissez **Créer un groupe**.

<figure class="help-screenshot">
  <a href="/screenshots/organize-create-group-2026-10-12.webp"><img src="/screenshots/organize-create-group-2026-10-12.webp" alt="Boîte de nouveau groupe dosya : nom Client handoff saisi et rangée de couleurs de groupe au choix." width="1160" height="900" loading="lazy" decoding="async" /></a>
  <figcaption>Nommez le groupe et choisissez sa couleur dans la barre latérale. Il sert au classement personnel et ne donne pas accès à ses éléments. <a href="/screenshots/organize-create-group-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption>
</figure>

4. Trouvez un fichier ou dossier à ajouter au groupe.
5. Faites un clic droit ou ouvrez son menu à trois points, puis choisissez **Ajouter au groupe**.
6. Choisissez le groupe cible. Répétez pour d’autres fichiers ou dossiers, même situés dans d’autres dossiers de l’espace de travail.
7. Cliquez sur le nom du groupe dans la barre latérale pour ouvrir sa vue Fichiers sans arborescence. Utilisez le chevron à côté pour déplier son contenu dans la barre latérale.

<figure class="help-screenshot">
  <a href="/screenshots/organize-add-to-group-2026-10-12.webp"><img src="/screenshots/organize-add-to-group-2026-10-12.webp" alt="Boîte d’ajout au groupe dosya pour Budget forecast.xlsx, avec Q4 Launch proposé à la sélection." width="1160" height="900" loading="lazy" decoding="async" /></a>
  <figcaption>Choisissez le groupe qui doit référencer l’élément. Ajouter ce tableur à Q4 Launch ne le déplace pas de son dossier. <a href="/screenshots/organize-add-to-group-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption>
</figure>

## Résultat attendu

Les dossiers montrent l’arborescence de l’espace de travail dans la liste principale de Fichiers. Les fichiers favoris apparaissent sous **Favoris**. Les groupes sous **Groupes** affichent un nombre d’éléments et se déplient pour montrer les fichiers et dossiers rassemblés.

Ouvrir un groupe donne une vue sans arborescence de ses membres. Leurs dossiers d’origine restent inchangés. Chaque entrée du groupe désigne l’élément d’origine, sans seconde copie stockée.

## Limites et autorisations

- Favoris et groupes servent au classement personnel. Ils ne modifient pas les droits des autres membres et ne révèlent rien qui leur serait autrement inaccessible.
- Ajouter un élément à un groupe ne duplique pas ses octets et ne consomme pas une seconde fois du stockage.
- Supprimer un groupe retire le groupe et ses références. Ses fichiers et dossiers restent à leur emplacement d’origine.
- Un élément masqué ou dans un dossier devenu inaccessible peut disparaître des favoris ou groupes jusqu’à ce qu’il redevienne visible pour vous.
- Un groupe est une collection sans arborescence, pas un dossier de destination. Importer ou créer un dossier depuis sa vue suit le processus affiché par l’application et ajoute l’élément au groupe une fois l’opération terminée.
- Un nom de groupe accepte au plus 100 caractères. Les noms et chemins de dossiers suivent leurs propres règles de validation.

## Dépannage

**Ajouter aux favoris manque.** Vérifiez que vous avez ouvert un menu de fichier dans la vue active Fichiers. Le processus web actuel réserve les favoris aux fichiers. Pour un raccourci de dossier, ajoutez-le à un groupe.

**La liste des groupes est vide.** Créez d’abord un groupe avec **+**, puis rouvrez **Ajouter au groupe** sur le fichier ou dossier.

**L’élément n’a pas bougé.** C’est normal après un ajout aux favoris ou à un groupe. Utilisez **Déplacer vers…** pour changer son dossier réel.

**Un fichier en favoris ou un élément de groupe a disparu.** Vérifiez l’espace de travail actif et votre accès à l’original. Un raccourci ne révèle pas le contenu masqué, supprimé, verrouillé ou restreint par les droits.

**Supprimer un groupe n’a pas supprimé ses fichiers.** C’est voulu : un groupe contient des références. Supprimez ou déplacez les originaux depuis Fichiers si c’est l’action souhaitée.

**La barre latérale est trop étroite ou masquée.** Sur ordinateur, dépliez celle de Fichiers avec son chevron. Sur petit écran, utilisez la navigation Fichiers et les menus disponibles. Les outils latéraux peuvent être dans la navigation compacte.

## Questions fréquentes

### Ajouter un fichier à un groupe le déplace-t-il ?

Non. L’original reste dans son dossier. Le groupe ajoute une référence personnelle au même élément.

### Les favoris créent-ils une autre copie ?

Non. Les favoris sont des raccourcis vers les fichiers existants, sans stockage de fichier supplémentaire.

### Un groupe peut-il contenir des fichiers et des dossiers ?

Oui. Ajoutez chaque fichier ou dossier depuis son menu. Le groupe les rassemble sans remplacer l’arborescence normale.

## Guides associés

- [Déplacer et renommer des fichiers ou dossiers](/files/move-and-rename)
- [Chercher des fichiers dans le bon espace de travail](/files/search-files)
- [Naviguer dans l’application web](/account/navigate-web-app)
- [Importer des fichiers et dossiers dans l’application web](/uploading/files-and-folders)
