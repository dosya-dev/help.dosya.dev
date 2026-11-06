---
{
  "articleId": "hc-navigate-web-app",
  "locale": "fr",
  "revision": 1,
  "title": "Se repérer dans l’application web",
  "summary": "Repérez fichiers, importations, partages, outils d’équipe, intégrations et paramètres dans l’application web dosya via le sélecteur d’espace de travail, le menu latéral et la recherche.",
  "category": "account",
  "articleSlug": "navigate-web-app",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Application web anglaise actuelle vérifiée localement le 2026-10-12 avec un compte propriétaire isolé et deux espaces de travail d’exemple. La capture confirme le chargement du tableau de bord initial, la recherche globale, les entrées Dashboard, Files, Uploads, Shared, Vault, Team, Integrations et Settings (paramètres), l’indicateur de stockage, le nom de l’espace actif et les actions du sélecteur. Interface vérifiée sur ordinateur dans une fenêtre de 1160 × 900. Menus restreints selon le rôle et menus sur écran mobile étroit confirmés par le code source actuel et les tests de permissions existants, sans nouvelle capture pour cet article. Visuel et textes récurrents relus selon les consignes existantes pour ce guide et le sujet de la capture ; migration : apps/help/scripts/rewrite-task-copy.mjs. Aucun comportement produit ni fichier image modifié.",
  "related": [
    "hc-upload-files",
    "hc-create-link",
    "hc-file-request",
    "hc-invite-team"
  ],
  "keywords": [
    "navigation dans l’application web",
    "tableau de bord",
    "fichiers et importations",
    "sélecteur d’espace de travail",
    "rechercher des fichiers",
    "barre latérale",
    "paramètres"
  ],
  "sourceRevision": 2,
  "sourceHash": "5636f6a15f40321d783ae7b7703a194c7b4d17a77b0e71b53c3853505ab89724"
}
---
Dans l’application web dosya, l’espace de travail actif figure en haut à gauche, les pages courantes dans la barre latérale gauche et la recherche en haut. Vérifiez son nom avant d’importer, de partager ou de modifier les paramètres : chaque espace a ses propres fichiers, membres, intégrations et règles.

Le menu varie selon votre rôle. Un propriétaire voit normalement toutes les pages de l’espace de travail. Un rôle personnalisé ou un accès limité à un dossier peut masquer des pages ou n’afficher que le contenu autorisé.

## Avant de commencer

- Connectez-vous sur [app.dosya.dev](https://app.dosya.dev/) dans un navigateur à jour.
- Si vous êtes membre de plusieurs espaces de travail, repérez celui qui contient le fichier ou l’équipe à gérer.
- Terminez ou passez la visite d’accueil si elle masque le tableau de bord. La barre latérale reste utilisable lorsqu’un espace vide affiche son écran d’importation initial.
- Suivez les libellés affichés dans votre compte. Demandez conseil au propriétaire de l’espace si un guide cite une page masquée pour votre rôle.

## Étapes : naviguez dans l’application web

1. Lisez le nom de l’espace de travail au-dessus de la barre latérale gauche et changez d’espace si ce n’est pas la destination voulue.
2. Choisissez la page adaptée à votre tâche : **Importations** pour les transferts, **Fichiers** pour les copies terminées et **Partagé** pour les partages existants.
3. Utilisez le champ de recherche en haut si vous connaissez le nom d’un fichier ou dossier, mais pas son emplacement.
4. Vérifiez à nouveau le titre de la page et l’espace actif avant toute création, tout déplacement, partage ou suppression.
5. Utilisez le bouton de profil pour la sécurité du compte et l’entrée **Paramètres** de la barre latérale pour les paramètres de l’espace.

## Repérez les zones de l’écran principal

<figure class="help-screenshot">
  <a href="/screenshots/web-app-navigation-2026-10-12.webp"><img src="/screenshots/web-app-navigation-2026-10-12.webp" alt="Tableau de bord initial dosya chargé : espace actif, barre latérale sur ordinateur, recherche globale et premiers choix d’importation." width="1160" height="900" loading="lazy" decoding="async" /></a>
  <figcaption>L’espace de travail actif figure au-dessus de la barre latérale. Un espace vide ouvre un tableau de bord initial avec des choix d’importation depuis l’appareil, d’importation depuis une source externe et de connexion. <a href="/screenshots/web-app-navigation-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption>
</figure>

Utilisez chaque zone selon votre tâche :

| Zone | Utilité |
| --- | --- |
| **Tableau de bord** | Vue d’ensemble de l’espace. Un espace vide affiche les premiers choix d’importation depuis l’appareil et d’importation depuis une source externe ; un espace déjà utilisé affiche le stockage et l’activité récente. |
| **Fichiers** | Parcourez les fichiers et dossiers de l’espace dont le transfert vers le cloud est terminé. Renommez, déplacez, prévisualisez, téléchargez et organisez les éléments si votre rôle le permet. |
| **Importations** | Importez un fichier ou dossier et suivez le transfert. Un élément peut y figurer avant la fin du transfert et n’être disponible dans **Fichiers** qu’une fois celui-ci terminé. |
| **Partagé** | Consultez les liens et autres partages accessibles à votre compte. Créez un lien depuis les commandes de partage du fichier ou dossier. |
| **Vault** | Ouvrez le contenu chiffré du Vault. Son déverrouillage et sa récupération suivent un processus distinct. Il est séparé des fichiers ordinaires de l’espace. |
| **Équipe** | Consultez les membres, invitations et rôles de l’espace actif. Cette entrée peut être masquée si votre rôle n’autorise pas l’accès à l’équipe. |
| **Intégrations** | Connectez les importations, automatisations et clients de fichiers compatibles à l’espace actif ou au compte. |
| **Paramètres** | Gérez les informations et règles de l’espace actif que votre rôle permet de modifier. Le profil et la sécurité du compte se gèrent depuis le menu de profil. |

L’indicateur de stockage en bas de la barre latérale concerne l’espace actif. Il aide à comprendre pourquoi une importation peut y être impossible alors qu’un autre espace a encore de la place.

## Fichiers et Importations : deux pages distinctes

Utilisez **Importations** pour lancer et suivre un transfert, et **Fichiers** pour travailler sur la copie arrivée dans dosya.

Un gros fichier peut figurer dans la file d’importation en attente, en cours ou en échec sans apparaître comme fichier terminé. Une fois le transfert fini, ouvrez **Fichiers** et vérifiez son nom, sa taille et sa destination. Une barre de progression ne suffit pas à prouver que la copie finale dans le cloud est prête.

Consultez [Importer des fichiers et dossiers](/uploading/files-and-folders) pour connaître le processus complet.

## Changez d’espace de travail sans vous tromper

1. Sélectionnez le nom de l’espace en haut de la barre latérale.
2. Consultez **Espaces de travail**. Une coche indique l’espace actif. Chaque ligne affiche son nom et le stockage disponible si cette information est connue.
3. Sélectionnez l’espace voulu. dosya revient à son tableau de bord tout en chargeant les données de cet espace.
4. Vérifiez le nouveau nom au-dessus de la barre latérale avant d’importer, de partager ou d’ouvrir les **Paramètres**.

<figure class="help-screenshot">
  <a href="/screenshots/workspace-switcher-navigation-2026-10-12.webp"><img src="/screenshots/workspace-switcher-navigation-2026-10-12.webp" alt="Sélecteur d’espace de travail dosya avec deux espaces d’exemple et une coche à côté de l’espace actif Onboarding samples." width="1160" height="900" loading="lazy" decoding="async" /></a>
  <figcaption>La coche indique l’espace actif. L’entrée <strong>Tableau de bord</strong> permet de gérer les appartenances aux espaces au niveau du compte ; <strong>Create new workspace</strong> ouvre le parcours de création. <a href="/screenshots/workspace-switcher-navigation-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption>
</figure>

Changer d’espace ne déplace ni ne copie les fichiers. Si un fichier semble avoir disparu après un changement, revenez à l’espace précédent et consultez sa page **Fichiers** avant de conclure à sa suppression.

## Recherche et commandes du profil

Utilisez le champ en haut pour rechercher les fichiers et dossiers accessibles à votre compte dans le contexte actuel. La recherche ne révèle aucun contenu interdit par votre rôle dans l’espace de travail ou une restriction d’accès à un dossier.

Le bouton de profil en haut à droite ouvre les actions du compte : profil, sécurité et possibilité de se déconnecter. Les **Paramètres** de la barre latérale concernent l’espace sélectionné ; ceux du profil et de la sécurité concernent le compte connecté. Vérifiez dans quelle section vous êtes avant de modifier un nom, une session ou une règle.

## Limites de navigation sur écran étroit

Dans un navigateur sur téléphone, ouvrez le menu de navigation pour retrouver les mêmes pages principales. À une largeur intermédiaire, la barre latérale peut se réduire à des icônes. Après avoir ouvert un lien, vérifiez le titre de la page et le nom de l’espace actif pour vous repérer.

Au clavier, passez d’un lien ou bouton standard à l’autre avec Tab, puis activez-le avec Entrée ou Espace. Le raccourci de recherche s’affiche dans le champ de recherche sur les navigateurs d’ordinateur compatibles.

## Résultat attendu

Le nom de l’espace voulu reste visible. Chaque entrée de la barre latérale ouvre la page correspondante. La recherche ne renvoie que les éléments autorisés pour cet espace et ce rôle. Les importations terminées figurent dans **Fichiers**. Changer d’espace actualise l’arborescence visible sans déplacer les données.

## Dépannage

**Une entrée du guide manque dans le menu.** Votre rôle peut interdire l’accès à cette page. Vérifiez l’espace actif et demandez au propriétaire quel rôle ou quelle restriction de dossier s’applique. L’accès à Vault et aux **Intégrations** peut aussi dépendre du compte ou du forfait.

**Des fichiers semblent manquer après un changement d’espace.** Lisez le nom en haut de la barre latérale. Le changement active un autre espace sans fusionner leurs listes de fichiers.

**Le tableau de bord est vide.** Un espace nouveau ou vide affiche volontairement l’écran d’importation initial. Importez un fichier d’exemple sans risque ou un fichier d’un service connecté, collez une URL compatible ou connectez un client.

**L’importation apparaît, mais pas le fichier.** Ouvrez **Importations** et attendez la fin ou examinez l’erreur. Vérifiez ensuite la bonne destination dans **Fichiers**.

**La recherche ne trouve pas un élément.** Vérifiez l’espace actif, essayez le nom exact du fichier et parcourez le dossier prévu. Un accès limité à un dossier ne donne accès qu’à l’arborescence autorisée.

**La page reste en cours de chargement.** Consultez l’[état de dosya](https://status.dosya.dev/), rechargez une fois et testez une autre page. Si le problème persiste, contactez l’assistance en privé en indiquant la page, l’heure, le navigateur et l’erreur visible. N’incluez ni mot de passe ni lien de partage privé.

## Questions fréquentes

### Changer d’espace de travail déplace-t-il mes fichiers ?

Non. Seul l’espace affiché dans l’application web change. Les fichiers restent dans leur espace de travail actuel.

### Pourquoi un autre membre voit-il plus d’entrées de menu ?

L’accès dépend du rôle et des restrictions de dossier. Propriétaires et administrateurs peuvent voir d’autres commandes que les lecteurs ou les membres ayant un rôle personnalisé.

### Où gérer mon compte plutôt que l’espace de travail ?

Utilisez le bouton de profil en haut à droite pour le profil et la sécurité du compte. Utilisez **Paramètres** dans la barre latérale pour l’espace actif.

### Où créer un lien de partage ?

Ouvrez le fichier ou dossier dans **Fichiers**, puis utilisez son action de partage. Consultez [Créer un lien de partage](/sharing/create-link) ou [Partager un dossier par lien](/sharing/folder-link).

## Guides associés

- [Importer des fichiers et dossiers](/uploading/files-and-folders)
- [Créer un lien de partage](/sharing/create-link)
- [Demandes de fichiers](/sharing/file-request)
- [Inviter des personnes dans un espace de travail](/workspaces/invite-team)
