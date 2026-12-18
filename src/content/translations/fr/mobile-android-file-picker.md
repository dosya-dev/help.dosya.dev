---
{
  "articleId": "hc-mobile-android-file-picker",
  "locale": "fr",
  "revision": 1,
  "title": "Utiliser dosya dans le sélecteur de fichiers Android",
  "summary": "Choisissez dosya.dev dans le sélecteur de fichiers système d’Android pour ouvrir, enregistrer et modifier les fichiers de vos espaces de travail depuis d’autres applications, et voyez l’effet du verrouillage de l’application.",
  "category": "files",
  "articleSlug": "mobile-android-file-picker",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "Vérification locale dans le code source le 18/12/2026, d’après apps/mobile/modules/dosya-files-provider/android/src/main/AndroidManifest.xml et java/dev/dosya/filesprovider/{DosyaDocumentsProvider,Catalog,Rows,ApiClient,Uploader,Names,AppLock,UploadFailureNotice}.kt, apps/mobile/src/filesProvider/{link,appLock}.ts et apps/mobile/src/auth/authStore.ts. Non testé sur un vrai téléphone Android : les menus du sélecteur varient selon la version d’Android et le fabricant, et la possibilité de renommer, déplacer ou supprimer dépend de chaque application.",
  "related": [
    "hc-mobile-biometric-lock",
    "hc-restore-deleted",
    "hc-mobile-signout",
    "hc-vault-overview"
  ],
  "keywords": [
    "sélecteur de fichiers Android dosya",
    "ouvrir un fichier dosya depuis une autre application Android",
    "enregistrer dans dosya sur Android",
    "dosya.dev dans Fichiers sur Android",
    "Storage Access Framework dosya",
    "Unlock the dosya.dev app to continue",
    "was not saved to dosya.dev"
  ],
  "sourceRevision": 1,
  "sourceHash": "2099c499cbc5d7e8d063c667a8bba9eda5eaf19fbebcc6a1c1718ab21052adc4"
}
---
Sur Android, l’application dosya ajoute **dosya.dev** au sélecteur de fichiers du système, l’écran que les autres applications affichent quand vous ouvrez ou enregistrez un document. Depuis cet écran, une application peut lire un fichier de vos espaces de travail, y enregistrer un nouveau fichier ou y enregistrer des modifications. Vous n’avez rien à activer : l’entrée apparaît dès que l’application dosya est installée, et fonctionne tant que vous êtes connecté.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-android-file-picker-help-workflow-2026-12-18.webp" data-light-href="/screenshots/mobile-android-file-picker-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/mobile-android-file-picker-help-workflow-2026-12-18-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-android-file-picker-help-workflow-2026-12-18-dark.webp" type="image/webp" /><img src="/screenshots/mobile-android-file-picker-help-workflow-2026-12-18.webp" alt="Quatre volets : ouvrir un sélecteur de fichiers depuis une autre application, choisir dosya.dev, parcourir un espace de travail et vérifier le fichier enregistré dans dosya." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Les autres applications accèdent à vos espaces de travail par le sélecteur, un document à la fois. <a class="workflow-map-full" href="/screenshots/mobile-android-file-picker-help-workflow-2026-12-18.webp" data-light-href="/screenshots/mobile-android-file-picker-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/mobile-android-file-picker-help-workflow-2026-12-18-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Ce qu’affiche le sélecteur

Sous **dosya.dev**, chaque espace de travail dont vous êtes membre apparaît comme un dossier. Les espaces de travail Vault ne sont pas listés, car seule l’application dosya peut les déchiffrer. Quand vous êtes déconnecté, l’entrée indique « Open the dosya.dev app to sign in ».

- Les dossiers placés sous un dossier verrouillé sont masqués. Un fichier verrouillé individuellement est listé, mais ne peut être ni ouvert ni modifié depuis une autre application.
- Vous ne pouvez pas créer, renommer ni retirer d’espaces de travail ici. Ouvrez un espace de travail avant d’enregistrer.

## Lire, enregistrer et modifier

- **Ouvrir :** la première fois, le fichier est téléchargé dans le cache de l’application dosya, puis s’ouvre depuis cette copie jusqu’à ce qu’il change. La déconnexion vide le cache.
- **Enregistrer un nouveau fichier :** un fichier enregistré dans un dossier d’espace de travail est importé. Si le nom est déjà pris, dosya ajoute un numéro, par exemple « Notes 2.txt ».
- **Modifier :** les modifications sont importées une fois que l’autre application a fermé le fichier. Si quelqu’un a enregistré une version plus récente entre-temps, votre modification est conservée à côté, sous forme de copie en conflit distincte.
- **Importations en échec :** si une modification ne peut pas être importée, vous recevez une notification intitulée « name was not saved to dosya.dev ». Sur Android 13 et versions ultérieures, dosya doit avoir l’autorisation d’envoyer des notifications. Enregistrez de nouveau le fichier une fois la connexion rétablie.
- **Renommer, déplacer et supprimer :** les gestionnaires de fichiers qui proposent ces actions peuvent les utiliser. Les déplacements restent dans un même espace de travail, et une suppression envoie l’élément dans les éléments supprimés de dosya.

## Étapes

1. Connectez-vous à l’application dosya sur votre téléphone Android.
2. Dans une autre application, choisissez d’ouvrir, de joindre ou d’enregistrer un fichier pour faire apparaître le sélecteur du système.
3. Ouvrez le menu latéral du sélecteur et sélectionnez **dosya.dev**.
4. Choisissez un espace de travail, puis allez dans le dossier voulu.
5. Sélectionnez un fichier pour l’ouvrir, ou enregistrez votre document dans ce dossier.
6. Dans l’application dosya, ouvrez le même dossier et vérifiez que le fichier s’y trouve.

## Avec le verrouillage de l’application

Si le **Verrouillage de l’application** est configuré dans dosya, le sélecteur le respecte. Tant que dosya est verrouillé, l’entrée dosya.dev reste dans le menu avec la ligne « Unlock the dosya.dev app to continue », et rien ne peut être listé, ouvert, enregistré, renommé, déplacé ni supprimé. Une importation déjà transmise se termine. Déverrouillez l’application dosya, puis revenez au sélecteur.

## Résultat attendu

Le sélecteur liste **dosya.dev** avec vos espaces de travail, l’autre application ouvre ou enregistre le fichier choisi, et l’application dosya affiche ce même fichier dans ce dossier.

## Guides associés

- [Utiliser dosya dans l’app Fichiers de l’iPhone](/files/mobile-files-app-iphone)
- [Définir un code PIN et activer la biométrie sur mobile](/account/mobile-biometric-lock)
- [Restaurer des fichiers et dossiers supprimés](/files/restore-deleted)
- [Se déconnecter et effacer les données du compte mobile](/account/mobile-signout)
