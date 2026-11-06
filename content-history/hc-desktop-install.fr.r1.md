---
{
  "articleId": "hc-desktop-install",
  "locale": "fr",
  "revision": 1,
  "title": "Installer l’application de bureau et se connecter",
  "summary": "Téléchargez l’application de bureau pour votre système, connectez-vous à votre compte existant et vérifiez l’espace de travail avant de configurer la synchronisation des dossiers.",
  "category": "desktop",
  "articleSlug": "install-and-sign-in",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Connexion et choix de l’espace de travail vérifiés dans l’application de bureau macOS 3.1.1 compilée localement, avec une API réelle isolée, le 2026-10-10. Captures de connexion réelle et d’espace de travail examinées. Instructions de téléchargement officielles vérifiées. Windows, Linux, installation en boutique et connexion en production non testés. Visuels et textes répétés revus selon les consignes existantes du guide et le sujet des captures ; migration : apps/help/scripts/rewrite-task-copy.mjs. Aucun comportement produit ni fichier image modifié.",
  "related": [
    "hc-desktop-sync-folder",
    "hc-desktop-sync-modes",
    "hc-sessions"
  ],
  "keywords": [
    "application de bureau",
    "installer",
    "télécharger",
    "installation sous macOS",
    "installation sous Windows",
    "installation sous Linux",
    "se connecter",
    "espace de travail"
  ],
  "sourceRevision": 2,
  "sourceHash": "c80287e49905ad97ac3203ffc5dff9a05ad5c215f7f0e97da59f96efeedb4cf9"
}
---
Téléchargez dosya depuis la [page officielle de téléchargement pour ordinateur](https://dosya.dev/desktop/#downloads), installez le paquet adapté à votre système et connectez-vous à votre compte dosya. Vérifiez ensuite le sélecteur d’espace de travail en haut de la barre latérale avant d’importer des fichiers ou d’ajouter un dossier à synchroniser.

## Avant de commencer

- Prévoyez un compte dosya et votre méthode de connexion habituelle. Si l’authentification à deux facteurs est activée, gardez votre application d’authentification ou l’autre facteur requis à portée de main.
- Consultez les prérequis actuels sur la page de téléchargement. Versions, systèmes pris en charge et disponibilité en boutique peuvent changer. Utilisez les options proposées.
- Choisissez un petit dossier d’essai pour la première synchronisation. L’installation et la connexion n’associent pas automatiquement tous les dossiers de votre ordinateur.
- Si votre organisation contrôle l’installation des logiciels, suivez la procédure qu’elle approuve.

## Étapes : télécharger et installer

1. **Ouvrez la section officielle de téléchargement.** Accédez à [Get the app](https://dosya.dev/desktop/#downloads). Le système est choisi selon votre navigateur. S’il est incorrect, sélectionnez **Windows**, **macOS** ou **Linux**.
2. **Choisissez le paquet adapté.** Utilisez l’option de téléchargement ou de boutique proposée pour votre système. Vérifiez l’architecture et les prérequis, sans vous fier au seul nom du fichier.
3. **Installez l’application.** Sous Windows, lancez le programme téléchargé et suivez les instructions. Sous macOS, ouvrez l’image disque, copiez l’application dans Applications, puis ouvrez-la depuis ce dossier. Sous Linux, suivez les instructions de la page : une AppImage exige le droit d’exécution ; un paquet Debian utilise le programme d’installation de paquets du système. En boutique, suivez les instructions de celle-ci.
4. **Vérifiez tout avertissement inattendu à l’installation.** Confirmez la source et comparez la somme de contrôle SHA-512 selon les instructions **Checksum and requirements** de la page. Si la vérification échoue, téléchargez une nouvelle copie depuis la page officielle et cessez d’utiliser le paquet non conforme.
5. **Ouvrez dosya.** Suivez les écrans de présentation ou sélectionnez **Passer l’introduction** pour accéder à la connexion.

## Étapes : se connecter et vérifier l’espace de travail

1. **Utilisez votre compte existant.** Sur l’écran **Vous revoilà**, renseignez **E-mail** et **Mot de passe**, puis sélectionnez **Connexion**. Si vous passez par un fournisseur, sélectionnez le bouton correspondant, **Continuer avec Google**, **Continuer avec GitHub** ou **Continuer avec Apple**, puis terminez la procédure dans le navigateur.
2. **Effectuez les vérifications supplémentaires.** Suivez les instructions d’authentification à deux facteurs si elles s’affichent. Ne créez pas un autre compte pour contourner l’absence d’un facteur. Utilisez votre méthode de récupération configurée ou contactez l’assistance.
3. **Vérifiez le compte.** Après connexion, votre nom et votre adresse e-mail apparaissent en bas de la barre latérale. Vérifiez qu’ils correspondent au compte dont vous voulez utiliser les fichiers.
4. **Vérifiez l’espace de travail de destination.** Cliquez sur le nom de l’espace en haut de la barre latérale pour choisir celui voulu. Les autorisations et limites de stockage d’un espace d’équipe peuvent différer de celles de votre espace personnel.
5. **Choisissez la tâche suivante.** Utilisez **Fichiers** pour parcourir les fichiers, **Importer** pour un transfert manuel ou **Synchronisation** pour associer un dossier local. Suivez le guide de configuration de la synchronisation avant d’ajouter un dossier de travail important.

<figure class="help-screenshot">
  <a href="/screenshots/desktop-sign-in-2026-10-10.webp">
    <img src="/screenshots/desktop-sign-in-2026-10-10.webp" alt="Écran de connexion de l’application de bureau : champs Email et Password, bouton Sign in et options de connexion par fournisseur." width="1100" height="800" loading="lazy" decoding="async" />
  </a>
  <figcaption>Le bouton <strong>Sign in</strong> se trouve sous Email et Password. Les boutons des fournisseurs sont plus bas sur le même écran. <a href="/screenshots/desktop-sign-in-2026-10-10.webp">Ouvrir la capture en taille réelle</a>.</figcaption>
</figure>

<figure class="help-screenshot">
  <a href="/screenshots/desktop-workspace-2026-10-10.webp">
    <img src="/screenshots/desktop-workspace-2026-10-10.webp" alt="Tableau de bord après connexion, avec l’espace de travail Help guide samples en haut à gauche et le compte d’exemple en bas à gauche." width="1100" height="800" loading="lazy" decoding="async" />
  </a>
  <figcaption>Vérifiez <strong>l’espace de travail en haut à gauche</strong> et <strong>le compte en bas à gauche</strong> avant de lancer un transfert. La barre latérale contient Files, Upload et Sync. <a href="/screenshots/desktop-workspace-2026-10-10.webp">Ouvrir la capture en taille réelle</a>.</figcaption>
</figure>

## Résultat attendu

Le tableau de bord s’ouvre, la barre latérale affiche le bon compte et le sélecteur d’espace de travail indique la destination voulue. Ouvrez **Fichiers** et vérifiez que vous reconnaissez les dossiers de cet espace. Pour un nouveau compte, il est normal que la liste des fichiers soit vide.

La connexion est le point de départ de la synchronisation. Ajoutez et vérifiez séparément une paire de dossiers. Ces étapes de connexion ne sélectionnent aucun dossier local.

## Limites

Les captures montrent l’application macOS actuelle avec un compte d’essai jetable. Les fenêtres d’installation et demandes d’autorisation varient selon la plateforme et la source d’installation. La connexion par fournisseur et les programmes d’installation de chaque système n’ont pas été testés pour ce guide.

L’application nécessite un accès réseau pour la connexion au compte et les opérations cloud. Les transferts synchronisés dépendent aussi des droits et du stockage disponible dans l’espace choisi. La synchronisation ordinaire des dossiers et **Vault** sont distincts. Choisir un dossier à synchroniser n’en fait pas un dossier Vault.

## Dépannage

**Le téléchargement ne correspond pas à votre système.** Choisissez la bonne plateforme dans Get the app et vérifiez l’architecture requise avant de télécharger à nouveau.

**La connexion est refusée.** Vérifiez l’adresse e-mail et la méthode de connexion habituelle. Pour un compte avec mot de passe, utilisez **Mot de passe oublié ?**. Sinon, essayez le bouton du fournisseur. Suivez les instructions d’authentification à deux facteurs affichées, le cas échéant.

**La connexion signale une erreur réseau.** Vérifiez que l’ordinateur est en ligne et que le VPN, le proxy ou le pare-feu autorise les connexions dosya. Consultez [l’état du service](https://status.dosya.dev/) et réessayez une fois la connexion rétablie.

**Le tableau de bord affiche les mauvais fichiers.** Vérifiez l’adresse e-mail du compte et le sélecteur d’espace de travail. Si un espace d’équipe manque, demandez à son propriétaire de confirmer votre adhésion et vos autorisations.

**La procédure du fournisseur se termine dans le navigateur, mais l’application reste déconnectée.** Revenez dans dosya, vérifiez si le navigateur a proposé de rouvrir l’application et réessayez depuis son bouton de connexion. Transmettez l’erreur affichée et votre système à [l’assistance](https://dosya.dev/contact/), sans mot de passe, code de vérification ni jeton de session.

## Questions fréquentes

### Faut-il un nouveau compte pour l’application de bureau ?

Non. Utilisez le même compte que dans l’application web.

### La connexion importe-t-elle les dossiers de mon ordinateur ?

Non. Importez des fichiers manuellement ou créez une paire de synchronisation pour un dossier local.

### Puis-je passer de mes fichiers personnels à ceux de l’équipe ?

Utilisez le sélecteur d’espace de travail. Vérifiez-le avant de créer chaque paire de synchronisation.

## Guides associés

- [Configurer la synchronisation de bureau](/desktop/sync-folder)
- [Choisir un mode de synchronisation de bureau](/desktop/sync-modes)
- [Consulter les sessions actives](/account/sessions)
