---
{
  "articleId": "hc-create-workspace-region",
  "locale": "fr",
  "revision": 1,
  "title": "Créer un espace de travail et choisir son emplacement de stockage",
  "summary": "Comprenez l’espace personnel créé automatiquement, créez un autre espace de travail et choisissez son emplacement de stockage définitif avant d’ajouter des fichiers.",
  "category": "workspaces",
  "articleSlug": "create-and-choose-region",
  "status": "published",
  "lastReviewed": "2026-10-29",
  "verification": "Parcours anglais actuel de création d’espace de travail vérifié le 12/10/2026 avec un compte propriétaire isolé. La capture en direct a recherché dans le catalogue d’emplacements, choisi Sydney Australia, envoyé le formulaire, confirmé le nouvel espace via l’API avec default_region ap-southeast-2, puis l’a rouvert depuis le sélecteur de deux espaces. Les tests API des sources actuelles couvrent les suggestions, codes régionaux valides ou inconnus, choix de repli, adhésion du propriétaire, contrôles d’attribution du stockage, plafonds d’espaces et refus de modifier l’emplacement après création. La migration de fichiers entre régions et le placement d’objets en production n’ont pas été testés ici. Visuels et textes répétés examinés selon les instructions existantes de ce guide et le sujet de la capture. Migration : apps/help/scripts/rewrite-task-copy.mjs. Aucun comportement produit ni ressource d’image modifié.",
  "related": [
    "hc-navigate-web-app",
    "hc-invite-team",
    "hc-upload-files",
    "hc-webdav-connect"
  ],
  "keywords": [
    "créer un espace de travail",
    "emplacement de stockage",
    "région de stockage",
    "sélecteur d’espace de travail",
    "région de Sydney",
    "limite de stockage d’espace de travail",
    "emplacement des données"
  ],
  "sourceRevision": 2,
  "sourceHash": "c3712fbdbb1da8eb4dedb75ef66158e1539e5a2ab3f5aad8d5147150b96937e5"
}
---
Chaque nouveau compte reçoit automatiquement un espace de travail personnel. dosya choisit son emplacement selon la suggestion géographique de la requête d’inscription, avec un emplacement de repli de la plateforme si aucun signal géographique n’est disponible.

Pour créer un espace de travail supplémentaire, choisissez son emplacement de stockage dans le formulaire. Ce choix est fixe et régit ses nouveaux fichiers. Vérifiez-le avant de créer l’espace et avant d’importer des données soumises à des exigences géographiques ou contractuelles.

## Avant de commencer

- Connectez-vous à l’application web et décidez si un espace de travail distinct est nécessaire. Un dossier dans un espace existant peut suffire si fichiers, équipe et politiques peuvent rester ensemble.
- Estimez le stockage à attribuer. La limite facultative de l’espace ne peut dépasser la capacité non attribuée affichée dans le formulaire.
- Choisissez l’emplacement selon vos exigences opérationnelles, contractuelles et légales. Le nom d’une ville ne certifie pas à lui seul la conformité à une loi ou norme donnée.
- N’importez aucun fichier avant de vérifier le nom et l’emplacement du nouvel espace de travail. L’emplacement ne peut être modifié après création.

## Comprendre le premier espace personnel

L’inscription par mot de passe ou fournisseur d’identité pris en charge crée un espace de travail nommé **Personnel** avec le compte. Après vérification ou connexion par le fournisseur, le parcours d’accueil ouvre cet espace.

Le formulaire d’inscription ne propose pas ce premier emplacement. dosya utilise la suggestion de catalogue la plus proche disponible selon la requête. Si vous exigez un emplacement précis, créez-y un autre espace de travail avant d’importer les fichiers concernés.

## Étapes : créer un autre espace de travail

1. Sélectionnez le nom de l’espace de travail actuel en haut de la barre latérale gauche.
2. Choisissez **Create new workspace**. Vous pouvez aussi démarrer depuis **Tableau de bord de l’espace**.
3. Saisissez un **Nom de l’espace de travail** clair, de 80 caractères maximum. L’aperçu montre les initiales qui figureront dans le sélecteur.
4. Choisissez une couleur pour distinguer cet espace des autres de votre compte.
5. Sous **Emplacement**, examinez la suggestion présélectionnée. Recherchez par ville, pays ou code régional si vous voulez une entrée précise, puis choisissez sa ligne.
6. Au besoin, saisissez une **Limite de stockage (facultative)** en Go. Gardez **Aucune limite** pour ne pas imposer de plafond propre à l’espace dans le stockage disponible du compte.
7. Vérifiez le nom, l’emplacement choisi et le stockage attribué, puis sélectionnez **Créer un espace de travail**.

<figure class="help-screenshot">
  <a href="/screenshots/workspace-location-picker-2026-10-12.webp"><img src="/screenshots/workspace-location-picker-2026-10-12.webp" alt="Formulaire de nouvel espace de travail : nom Onboarding samples saisi et Sydney Australia choisi comme emplacement de stockage." width="448" height="780" loading="lazy" decoding="async" /></a>
  <figcaption>La recherche réduit le catalogue à une ville ou un pays. Dans cet exemple isolé, Sydney correspond au code régional <strong>ap-southeast-2</strong>. <a href="/screenshots/workspace-location-picker-2026-10-12.webp">Voir la capture en taille réelle</a>.</figcaption>
</figure>

Après création, dosya active le nouvel espace de travail et ouvre son tableau de bord. S’il est vide, il affiche l’écran d’importation initial. Vérifiez son nom en haut de la barre latérale avant d’ajouter un fichier.

## Confirmez le résultat

1. Sélectionnez le nom de l’espace de travail pour rouvrir le sélecteur.
2. Vérifiez que le nouveau nom apparaît sous **Espaces de travail** avec la coche active.
3. Ouvrez **Paramètres** et examinez la vue d’ensemble. L’emplacement est une information de l’espace, pas un champ modifiable.
4. N’importez un fichier d’essai sans risque qu’après vérification du nom et de l’emplacement.
5. Revenez au sélecteur et choisissez un autre espace. Vérifiez que chacun garde ses propres fichiers, usage de stockage, membres et paramètres.

<figure class="help-screenshot">
  <a href="/screenshots/workspace-switcher-navigation-2026-10-12.webp"><img src="/screenshots/workspace-switcher-navigation-2026-10-12.webp" alt="Sélecteur d’espace de travail : Help guide samples et Onboarding samples, avec coche de l’espace actif." width="1160" height="900" loading="lazy" decoding="async" /></a>
  <figcaption>La coche active confirme la destination de la prochaine importation ou modification des paramètres. Changer de contexte ne transfère pas de fichiers entre les espaces de travail. <a href="/screenshots/workspace-switcher-navigation-2026-10-12.webp">Voir la capture en taille réelle</a>.</figcaption>
</figure>

## Résultat attendu

Le nouvel espace de travail apparaît dans le sélecteur, devient actif et affiche dans ses informations l’emplacement choisi à la création. Il démarre avec sa propre arborescence vide, ses membres et ses paramètres, prêt pour une importation d’essai vérifiée.

## Choisissez un emplacement

L’emplacement se choisit au niveau de l’espace de travail. Chaque fichier ordinaire importé y reçoit cet emplacement. Le sélecteur regroupe les entrées par continent et permet la recherche par ville, pays ou code régional.

Privilégiez un emplacement proche si la latence est prioritaire, en tenant compte des lieux de travail des collaborateurs et des exigences de votre organisation. Le trajet des transferts et l’emplacement du stockage durable de l’espace de travail sont distincts. Un point réseau proche ne modifie pas l’emplacement choisi.

Le formulaire web empêche de choisir un code régional inconnu et l’API rejette ces codes. Si la liste ne se charge pas, le formulaire peut laisser le serveur retenir sa suggestion actuelle sans bloquer définitivement la création de l’espace de travail. Si l’emplacement compte, attendez le catalogue et choisissez explicitement.

## Limites de stockage et propriété

La limite facultative plafonne le stockage de cet espace de travail sans en ajouter au compte. L’écran de création montre le total du forfait et la capacité non attribuée restante. Toute valeur dépassant ce reste est refusée.

La personne qui crée l’espace de travail devient propriétaire. Utilisez ensuite **Équipe** pour inviter des membres et attribuer les rôles adaptés. Les rôles ne fusionnent pas les comptes et ne copient pas les fichiers d’un autre espace.

Comptes et forfaits peuvent plafonner le nombre d’espaces possédés par une personne. En cas de refus lié à ce plafond, examinez les espaces de travail inutilisés ou le forfait actuel au lieu de renvoyer le même formulaire.

## Dépannage

**Le bouton Créer un espace de travail est indisponible.** Saisissez un nom non vide et choisissez un emplacement dans la liste chargée. Si le catalogue ne s’est pas chargé, utilisez **Réessayer** et attendez.

**L’emplacement voulu n’apparaît pas.** Cherchez la ville, le pays et le code régional connu. Ne remplacez pas ce choix par une ville au nom similaire sans vérifier qu’elle convient. Contactez l’assistance en privé si le catalogue actuel ne propose pas l’emplacement requis.

**La limite de stockage est refusée.** Saisissez un nombre positif au plus égal à la capacité non attribuée affichée. La limite d’un espace de travail ne crée pas de capacité au-delà du forfait.

**L’espace a été créé au mauvais emplacement.** Arrêtez avant d’importer d’autres fichiers. L’emplacement est fixe et non modifiable dans les paramètres de l’espace de travail. Contactez l’assistance en privé en précisant le nom de l’espace et l’emplacement requis avant de réorganiser les données. Changer un libellé ne signifie pas déplacer les octets existants.

**Mes anciens fichiers manquent.** Le nouvel espace a sa propre arborescence. Ouvrez le sélecteur et revenez à l’espace de travail précédent. Créer un espace ou en changer ne déplace pas de fichiers.

**Je ne vois pas Create new workspace.** Votre compte ou forfait peut avoir atteint le plafond d’espaces possédés, ou l’interface actuelle être restreinte. Ouvrez **Tableau de bord de l’espace** et examinez l’action disponible. Contactez l’assistance si la raison reste floue.

## Questions fréquentes

### Peut-on changer l’emplacement de l’espace de travail ensuite ?

Non. L’application web actuelle fixe l’emplacement après création de l’espace de travail et refuse de le modifier.

### Changer d’espace de travail déplace-t-il les fichiers existants ?

Non. Seule la vue active change. Les fichiers restent dans leur espace de travail d’origine.

### La limite de stockage facultative achète-t-elle du stockage ?

Non. Elle fixe un plafond dans le stockage disponible du compte. Le forfait et les commandes de facturation déterminent le droit total.

### Pourquoi mon premier espace a-t-il été créé sans ce sélecteur ?

L’inscription crée automatiquement un espace de travail personnel selon l’emplacement suggéré par la requête. Si vous exigez un lieu précis, créez un autre espace avant d’importer.

## Guides connexes

- [Naviguer dans l’application web](/account/navigate-web-app)
- [Inviter des personnes dans un espace de travail](/workspaces/invite-team)
- [Importer des fichiers et dossiers](/uploading/files-and-folders)
- [Connecter dosya avec WebDAV](/integrations/webdav)
