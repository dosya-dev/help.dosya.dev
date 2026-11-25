---
{
  "articleId": "hc-tv-app",
  "locale": "fr",
  "revision": 1,
  "title": "Utiliser dosya sur une TV",
  "summary": "Installez l’application TV, approuvez la connexion sur un autre appareil et regardez vos photos et vidéos.",
  "category": "integrations",
  "articleSlug": "tv-app",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "Traduction comparée le 08/11/2026 au guide anglais de révision 1 et à ses étapes. Les contrôles de la source sont décrits dans la vérification du guide anglais. Aucun essai avec un compte réel ni sur un appareil physique n’a été effectué pour cette traduction.",
  "related": [
    "hc-sessions",
    "hc-upload-files"
  ],
  "keywords": [
    "application TV",
    "Apple TV",
    "Google TV",
    "Android TV"
  ],
  "sourceRevision": 1,
  "sourceHash": "ec2db1b384db9c9f0965bf9496ee318e6c11a13cc7d3197ba7a102ccd00db6a5"
}
---
L’application dosya pour TV affiche les photos et vidéos déjà enregistrées dans votre compte. Importez-les d’abord depuis un téléphone ou un ordinateur. Sur le téléviseur, vous pouvez seulement les consulter : vous ne pouvez ni importer, ni modifier, ni supprimer des fichiers.

## Installer l’application sur une TV compatible

L’application fonctionne sur Apple TV HD et Apple TV 4K avec tvOS 17 ou une version ultérieure, ainsi que sur les appareils Google TV ou Android TV. Ces derniers comprennent les téléviseurs et lecteurs compatibles comme Chromecast avec Google TV, Google TV Streamer et Nvidia Shield. Le système d’exploitation compte davantage que la marque du téléviseur. Fire TV est annoncé pour plus tard.

1. Sur Apple TV, ouvrez l’App Store et recherchez dosya. L’application TV utilise la [même fiche App Store que l’application iPhone](https://apps.apple.com/app/id6796702157).
2. Sur Google TV ou Android TV, ouvrez Google Play et recherchez dosya. Utilisez la [fiche dosya sur Google Play](https://play.google.com/store/apps/details?id=dev.dosya).
3. Si la boutique propose l’installation sur votre TV, installez et ouvrez l’application. Préparez un téléphone ou un ordinateur pour approuver la connexion.

Si l’installation n’est pas proposée, vérifiez le système d’exploitation et la compatibilité de la boutique. Une fiche pour téléphone ne confirme pas à elle seule la disponibilité sur votre TV.

## Étapes : approuver la connexion sur un autre appareil

1. Ouvrez dosya sur la TV. L’écran de connexion affiche un code QR et un code de huit caractères.
2. Scannez le code QR avec votre téléphone, ou ouvrez [dosya.dev/tv](https://dosya.dev/tv) sur un téléphone ou un ordinateur. Si vous saisissez l’adresse vous-même, inscrivez le code dans **Code du téléviseur**, puis sélectionnez **Continuer**.
3. Connectez-vous à votre compte dosya si nécessaire. La page d’approbation affiche de nouveau le code.
4. Comparez ce code avec celui de la TV. Vérifiez les informations sur l’appareil affichées et, si vous le souhaitez, donnez-lui un nom dans **Nommer ce téléviseur**.
5. Sélectionnez **Autoriser**. L’autre appareil indique **Votre téléviseur est connecté** et la TV termine automatiquement sa connexion. Vous pouvez fermer la page d’approbation.

Si les codes diffèrent, sélectionnez **Annuler**. Si le code a expiré, a déjà servi ou a été annulé, demandez un nouveau code sur la TV et recommencez. En cas de perte de connexion avec nouvelle tentative, vérifiez la connexion Internet de la TV.

## Parcourir les photos et lancer un diaporama

Ouvrez le menu latéral et choisissez **Photos**, **Vidéos**, **Dossiers** ou **Favoris**. Utilisez la commande d’espace de travail en haut du menu pour en changer. Les favoris correspondent aux fichiers marqués sur votre téléphone ou votre ordinateur.

1. Ouvrez une photo et utilisez les touches gauche et droite de la télécommande pour parcourir la collection.
2. Appuyez vers le bas pour afficher ses détails et vers le haut pour les masquer.
3. Appuyez sur Lecture/Pause pour ouvrir le diaporama. Choisissez un intervalle de 3, 5, 10 ou 20 secondes par photo. Activez **Aléatoire** si vous le souhaitez. L’option d’inclusion des vidéos apparaît lorsque la collection en contient.
4. Lancez le diaporama. Appuyez de nouveau sur Lecture/Pause pour le suspendre ou le reprendre.

**Recherche** trouve des photos et vidéos par leur contenu si Smart Search est disponible et activé pour votre compte. Si la TV indique qu’il est désactivé, activez-le depuis dosya sur votre téléphone ou votre ordinateur.

Les documents et autres types de fichiers ne s’affichent pas. Les fichiers et dossiers verrouillés par mot de passe, avec leur contenu, ne sont pas accessibles sur la TV. Le contenu Vault est également indisponible. Déverrouiller un dossier sur un autre appareil ne le déverrouille pas sur la TV.

## Lire ou reprendre une vidéo

Sélectionnez une vidéo pour la lire. Si une position de lecture inachevée a été enregistrée, choisissez de reprendre à cette position ou de recommencer. La section **Reprendre la lecture** de l’accueil liste aussi les vidéos inachevées. Une vidéo regardée moins de 10 secondes, ou presque jusqu’à la fin, peut démarrer sans proposition de reprise.

Utilisez les commandes de lecture, pause, retour de 10 secondes et avance de 10 secondes du lecteur. L’application lit le fichier original depuis les serveurs de dosya. La lecture dépend du format et des codecs compatibles avec la TV.

| Plateforme TV | Conteneurs vidéo dont l’application tente la lecture |
| --- | --- |
| Apple TV | MP4, M4V, MOV, 3GP |
| Google TV et Android TV | MP4, M4V, MOV, MKV, WebM, 3GP, TS, MTS, M2TS |

Un conteneur compatible ne garantit pas la lecture de ses codecs audio et vidéo. Si la TV indique que le format ne peut pas être lu, ouvrez le fichier sur un téléphone ou un ordinateur. Si le fichier n’est plus disponible, vérifiez s’il a été supprimé ou si vos droits ont changé. Pour les erreurs de connexion, contrôlez le réseau et utilisez **Réessayer** si cette commande est proposée.

## Se déconnecter

Sur la TV, ouvrez **Paramètres**, choisissez **Se déconnecter** et confirmez. Les photos et détails de compte enregistrés sur la TV sont effacés. Vos fichiers restent dans dosya.

Dans l’application web, la révocation de toutes les autres sessions depuis **Profil → Sessions** met aussi fin à la session TV, mais déconnecte les autres appareils. Utilisez la déconnexion sur la TV si vous ne voulez fermer que cette session.

## Résultat attendu

Après approbation, la TV ouvre votre compte et affiche les photos et vidéos accessibles. Une vidéo compatible se lit avec la télécommande. La déconnexion retire le compte de la TV.

## Guides associés

- [Importer des fichiers](/uploading/files-and-folders)
- [Vérifier les sessions ouvertes](/account/sessions)
