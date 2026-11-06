---
{
  "articleId": "hc-extension-connect",
  "locale": "fr",
  "revision": 1,
  "title": "Installer et connecter Save to dosya",
  "summary": "Installez l’extension depuis sa page officielle, autorisez sa connexion à votre compte et choisissez la destination des enregistrements du navigateur.",
  "category": "extension",
  "articleSlug": "install-and-connect",
  "status": "published",
  "lastReviewed": "2026-10-30",
  "verification": "Liens d’installation et code de connexion examinés le 2026-10-10. Captures de l’extension Chrome chargée localement, de la page de consentement et du sélecteur de dossier actuels. Une autorisation et un échange PKCE réels sur une API isolée ont créé la session de test ; ses jetons ont été injectés dans l’extension pour les captures. L’installation en boutique et le rappel natif du navigateur n’ont été vérifiés ni en production ni dans tous les navigateurs.",
  "related": [
    "hc-extension-save",
    "hc-sessions"
  ],
  "keywords": [
    "extension navigateur",
    "extension Save to dosya",
    "navigateur Chrome",
    "navigateur Firefox",
    "navigateur Edge",
    "navigateur Safari",
    "installer",
    "connecter",
    "Autoriser",
    "sélecteur de dossier"
  ],
  "sourceRevision": 2,
  "sourceHash": "add6ec7c0aa6ca1db768dc40a3690a51f2efbdcae1772fba4022bb3b704b5333"
}
---
Installez **Save to dosya** depuis les liens par navigateur de la [page officielle de l’extension](https://dosya.dev/browser-extension/), ouvrez sa fenêtre dans la barre d’outils et choisissez **Sign in with dosya**. Autorisez la connexion sur la page de consentement dosya, puis vérifiez **Saving to** avant le premier enregistrement.

## Avant de commencer

- Disposez d’un compte dosya, de son mode de connexion habituel et de son éventuelle authentification à deux facteurs.
- Utilisez le lien officiel propre à votre navigateur. Vérifiez-y la disponibilité et les prérequis actuels : les fiches des boutiques peuvent changer.
- Choisissez un espace de travail ordinaire et un dossier où vous pouvez ajouter des fichiers. La liste des destinations exclut les espaces de travail Vault.
- Préparez une page web ordinaire sans données sensibles pour le test. Les paramètres du navigateur, boutiques d’extensions et autres pages protégées peuvent refuser la capture.

## Installez l’extension

1. **Ouvrez la page officielle de l’extension.** Accédez à [Save to dosya](https://dosya.dev/browser-extension/) et choisissez Chrome, Firefox, Edge ou Safari selon votre navigateur.
2. **Suivez les instructions d’installation du navigateur.** Vérifiez le nom et la source de l’extension avant de l’ajouter. Safari peut aussi demander de l’activer dans ses paramètres d’extensions après l’installation de l’application compagnon.
3. **Repérez la fenêtre dans la barre d’outils.** Ouvrez le menu des extensions et choisissez **Save to dosya**. Épinglez-la à la barre d’outils si le navigateur le permet et si vous souhaitez un raccourci visible.
4. **Lancez la connexion depuis cette fenêtre.** Choisissez **Sign in with dosya**. Gardez la fenêtre de connexion ou de consentement ouverte jusqu’à la fin.

<figure class="help-screenshot">
  <a href="/screenshots/extension-sign-in-2026-10-10.webp">
    <img src="/screenshots/extension-sign-in-2026-10-10.webp" alt="Fenêtre Save to dosya déconnectée, avec Sign in with dosya sous les fonctions image, texte et capture d’écran." width="360" height="560" loading="lazy" decoding="async" />
  </a>
  <figcaption>Ouvrez Save to dosya depuis la barre d’outils du navigateur. Le bouton <strong>Sign in with dosya</strong> se trouve vers le bas de la fenêtre. <a href="/screenshots/extension-sign-in-2026-10-10.webp">Agrandir la capture d’écran</a>.</figcaption>
</figure>

## Autorisez la connexion au compte

1. **Connectez-vous à dosya à l’invite.** Utilisez le compte qui doit recevoir vos enregistrements et validez les facteurs requis. L’extension ouvre le parcours de connexion dosya ; elle ne recueille pas votre mot de passe dans sa fenêtre.
2. **Lisez la page des autorisations.** Son titre est **Connecter Enregistrer dans dosya pour**, suivi de votre navigateur. Elle indique que l’extension peut enregistrer des fichiers dans vos dossiers, créer des dossiers et créer un lien de partage pour un fichier qu’elle a enregistré.
3. **Autorisez la connexion en connaissance de cause.** Choisissez **Autoriser** pour connecter l’extension ou **Annuler** pour quitter sans autoriser cette demande. La page précise aussi qu’elle ne peut ni supprimer, ni renommer, ni déplacer des fichiers, ni gérer votre compte, votre équipe ou votre facturation.
4. **Revenez à l’extension.** Rouvrez sa fenêtre une fois le relais du navigateur terminé. Vérifiez l’adresse e-mail dans l’en-tête et la destination sous **Saving to**.

<figure class="help-screenshot">
  <a href="/screenshots/extension-consent-2026-10-10.webp">
    <img src="/screenshots/extension-consent-2026-10-10.webp" alt="Consentement dosya intitulé Connecter Enregistrer dans dosya pour Chrome, avec les droits, Autoriser et Annuler." width="448" height="554" loading="lazy" decoding="async" />
  </a>
  <figcaption>Lisez les <strong>autorisations dans la carte centrale</strong>, puis choisissez <strong>Autoriser</strong> en bas pour autoriser cette connexion au compte. <a href="/screenshots/extension-consent-2026-10-10.webp">Agrandir la capture d’écran</a>.</figcaption>
</figure>

## Choisissez la destination des enregistrements

1. **Ouvrez la ligne de destination.** Choisissez le bouton de dossier sous **Saving to**. Avant de choisir un dossier précis, il peut afficher la destination par défaut de l’espace de travail.
2. **Choisissez l’espace de travail si possible.** Le sélecteur d’espace de travail apparaît lorsque plusieurs sont disponibles.
3. **Choisissez un dossier.** Cherchez son nom avec **Search folders**, puis sélectionnez-le dans **Folders**. La section **Recent** apparaît après le choix de destinations.
4. **Créez un dossier au besoin.** Saisissez son nom dans **New folder here**, puis choisissez le bouton plus. Ce dossier devient la destination. Il est créé dans le dossier de destination actuel si vous restez dans le même espace de travail, ou à la racine du nouvel espace de travail si vous en changez.
5. **Vérifiez la ligne.** Elle doit afficher l’espace de travail et le dossier voulus. Tout changement concerne les enregistrements suivants ; il ne déplace pas les fichiers déjà enregistrés ailleurs.

<figure class="help-screenshot">
  <a href="/screenshots/extension-folder-picker-2026-10-10-r2.webp">
    <img src="/screenshots/extension-folder-picker-2026-10-10-r2.webp" alt="Sélecteur de dossier Save to dosya avec Search folders, Desktop samples dans Folders et le champ New folder here." width="360" height="560" loading="lazy" decoding="async" />
  </a>
  <figcaption>Utilisez <strong>Search folders</strong> et la liste des dossiers pour choisir une destination existante. <strong>New folder here</strong> et le bouton plus permettent d’en créer une. <a href="/screenshots/extension-folder-picker-2026-10-10-r2.webp">Agrandir la capture d’écran</a>.</figcaption>
</figure>

## Résultat attendu

La fenêtre affiche votre adresse e-mail, la destination **Saving to** voulue et les commandes **Save visible screenshot** et **Save selection**. Faites un petit test avec le [guide d’enregistrement depuis le navigateur](/extension/save-from-browser), puis ouvrez la ligne terminée pour vérifier le fichier dans dosya.

## Déconnectez l’extension par la suite

Ouvrez la roue dentée <strong>Settings</strong> en bas à droite et choisissez <strong>Sign out</strong> pour déconnecter ce navigateur. La déconnexion efface la destination mémorisée, la liste des enregistrements récents et les captures en attente de l’extension. Terminez ou résolvez d’abord les enregistrements en attente.

Pour révoquer l’accès depuis dosya, ouvrez **Profil → Sessions**, trouvez la session au nom de votre extension de navigateur et révoquez-la. Se déconnecter d’un onglet web ne révoque pas la session distincte de l’extension.

## Limites

Les permissions du navigateur et le consentement du compte sont distincts. Autoriser sur la page du compte connecte dosya ; le navigateur peut demander séparément le droit d’enregistrer une image depuis un site précis. Accordez uniquement l’accès aux sites nécessaire à votre tâche.

L’extension utilise le stockage ordinaire et ne propose pas les espaces de travail Vault. Ce n’est ni une sauvegarde du navigateur, ni un outil de synchronisation des favoris, ni un exportateur d’archives de pages entières. Les captures montrent Chrome ; les invites d’installation et de permission varient selon le navigateur.

## Dépannage

**La page du compte indique Ce lien est incomplet.** Relancez la connexion depuis la fenêtre de l’extension. N’ouvrez pas une URL de consentement en raccourci ou copiée manuellement.

**La connexion a été annulée ou ne correspondait pas à la demande.** Recommencez depuis Sign in with dosya et terminez dans la nouvelle fenêtre. Ne réutilisez pas un ancien onglet de rappel.

**Choose a folder ne répond pas dans une ancienne version.** Mettez l’extension à jour. Le code actuel initialise la destination après connexion pour ouvrir le sélecteur avant la première capture ; les anciennes versions pouvaient laisser cette ligne sans destination.

**Aucun espace de travail ou dossier introuvable.** Vérifiez l’adresse e-mail du compte et son accès à un espace de travail ordinaire. Vault est exclu. La liste des dossiers peut rester en cache une heure. Si un nouveau dossier manque, attendez l’actualisation du cache ou créez-le depuis le sélecteur.

**La fenêtre affiche le mauvais compte.** Utilisez Settings → Sign out en bas à droite, puis lancez une nouvelle connexion avec le compte voulu.

## Questions fréquentes

### Une clé API est-elle nécessaire ?

Non. L’extension utilise sa propre connexion avec consentement du compte. Les clés API servent à d’autres outils, comme Zapier.

### Peut-elle supprimer mes fichiers ?

La connexion de l’extension n’autorise ni suppression, ni renommage, ni déplacement. Lisez la page réelle des autorisations avant d’accepter.

### Puis-je changer de dossier à chaque projet ?

Oui. Ouvrez Saving to et choisissez une autre destination avant l’enregistrement suivant.

## Guides associés

- [Enregistrer des images, du texte et des captures depuis le navigateur](/extension/save-from-browser)
- [Consulter les sessions actives](/account/sessions)