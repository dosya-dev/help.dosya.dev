---
{
  "articleId": "hc-lan-transfer",
  "locale": "fr",
  "revision": 2,
  "title": "Transférer des fichiers sur un réseau local",
  "summary": "Associez deux navigateurs avec un code de salon et envoyez un fichier entre appareils sur le même réseau.",
  "category": "sharing",
  "articleSlug": "lan-transfer",
  "status": "published",
  "lastReviewed": "2026-12-04",
  "verification": "Traduction comparée le 08/11/2026 au guide anglais de révision 1 et à ses étapes. Les contrôles de la source sont décrits dans la vérification du guide anglais. Aucun essai avec un compte réel ni sur un appareil physique n’a été effectué pour cette traduction.",
  "related": [
    "hc-share-file-bundle",
    "hc-desktop-sync-folder"
  ],
  "keywords": [
    "transfert LAN",
    "réseau local",
    "code de salon"
  ],
  "sourceRevision": 1,
  "sourceHash": "135237ed447f822ce30a56de261df3bab64a9d7d0bdf1567eaf42e0ab004ba03"
}
---
Utilisez [LAN File Transfer](https://dosya.dev/lan-transfer/) dans un navigateur sur chaque appareil pour envoyer des fichiers locaux sur le même réseau. Aucun compte dosya n’est nécessaire. Associez les navigateurs avec un code de salon : il n’existe pas de liste d’appareils à proximité.

Le contenu des fichiers passe directement entre les appareils. Les serveurs de dosya gèrent le salon et l’établissement de la connexion. Gardez donc un accès Internet pendant cette étape. Le navigateur enregistre le fichier reçu ; il ne l’ajoute pas à votre espace de travail dosya.

## Étapes : envoyer et recevoir un fichier

1. Connectez les deux appareils au même réseau et ouvrez [LAN File Transfer](https://dosya.dev/lan-transfer/) dans leurs navigateurs.
2. Sur l’appareil émetteur, sélectionnez **Send Files**.
3. Communiquez le code de salon affiché au destinataire. Utilisez **Copier le code** si nécessaire.
4. Sur l’appareil récepteur, sélectionnez **Receive Files**, saisissez le code sous **Enter Room Code** et sélectionnez **Connecter**.
5. Attendez **Connecté** sur les deux appareils.
6. Sur l’émetteur, sélectionnez la zone de choix de fichiers et choisissez les fichiers. Sur ordinateur, vous pouvez aussi les y déposer.
7. Gardez les deux pages ouvertes pendant le transfert. Lorsque le fichier reçu indique **Terminé**, vérifiez le téléchargement ou la demande d’enregistrement du navigateur récepteur, puis ouvrez le fichier.
8. Sélectionnez **Déconnecter** quand vous avez terminé.

L’émetteur choisit les fichiers dans le sélecteur de son appareil. Si un fichier n’existe que dans votre espace de travail cloud, téléchargez-le sur l’appareil avant d’utiliser cette procédure.

## Si l’autre appareil ne se connecte pas

Aucun appareil à proximité n’apparaît : cet outil utilise un code de salon, pas une découverte automatique. Créez un salon avec **Send Files**, puis utilisez **Receive Files** sur le second appareil.

Salon introuvable : recopiez le code entier. Un salon inutilisé expire après environ dix minutes. Créez-en un autre si nécessaire. Le code peut comporter des lettres et des chiffres.

Un destinataire est déjà connecté : un salon accepte un seul récepteur. Créez un nouveau salon pour une autre personne.

Le salon reste en attente ou la connexion échoue : vérifiez que les deux appareils utilisent le même réseau. L’un ne doit pas être en Wi-Fi et l’autre en données mobiles. Un réseau invité ou administré peut bloquer les connexions directes. Essayez un réseau qui les autorise ou utilisez un lien de partage. La page n’offre pas de relais à activer en cas de blocage.

Le transfert s’arrête ou le téléchargement manque : gardez les pages ouvertes, vérifiez les téléchargements du navigateur récepteur et recommencez après reconnexion. Les gros fichiers demandent assez de mémoire au navigateur pour assembler le fichier reçu. Si cela échoue, essayez un fichier plus petit ou un lien de partage cloud.

## Résultat attendu

Le récepteur voit **Terminé** et peut ouvrir le fichier enregistré par son navigateur. Le transfert LAN ne crée aucune importation dans un espace de travail cloud.

## Guides associés

- [Partager un lot de fichiers](/sharing/share-file-bundle)
- [Synchroniser un dossier de bureau](/desktop/sync-folder)
