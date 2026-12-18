---
{
  "articleId": "hc-mobile-files-app-iphone",
  "locale": "fr",
  "revision": 1,
  "title": "Utiliser dosya dans l’app Fichiers de l’iPhone",
  "summary": "Trouvez dosya.dev sous Emplacements dans l’app Fichiers, ouvrez et enregistrez-y les fichiers de vos espaces de travail, et voyez ce qui change quand le verrouillage de l’application est actif.",
  "category": "files",
  "articleSlug": "mobile-files-app-iphone",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "Vérification locale dans le code source le 18/12/2026, d’après apps/mobile/targets/files-provider/{FileProviderExtension,Enumerators,Item,ProviderErrors,expo-target.config}.swift/js, apps/mobile/targets/_core/{APIClient,AppLock}.swift, apps/mobile/modules/dosya-files-provider/ios/{DosyaFilesProviderModule,AppLockState}.swift, apps/mobile/src/filesProvider/{link,appLock}.ts, apps/mobile/app/_layout.tsx, apps/mobile/src/auth/authStore.ts et apps/mobile/app.config.ts. Non testé sur un vrai iPhone : les libellés des menus de l’app Fichiers (Parcourir, Modifier, Supprimer le téléchargement) viennent d’iOS et non du code de dosya, et la rapidité d’affichage des modifications faites sur d’autres appareils dépend du moment où iOS demande les mises à jour.",
  "related": [
    "hc-mobile-biometric-lock",
    "hc-mobile-offline-files",
    "hc-restore-deleted",
    "hc-mobile-signout",
    "hc-vault-overview"
  ],
  "keywords": [
    "dosya app Fichiers iPhone",
    "emplacement dosya.dev dans Fichiers",
    "ouvrir des fichiers dosya dans d’autres applications",
    "enregistrer dans dosya depuis l’iPhone",
    "File Provider dosya",
    "dosya.dev absent de Fichiers",
    "dosya.dev is locked app Fichiers"
  ],
  "sourceRevision": 1,
  "sourceHash": "dd1fc29016c37afb267e1b0274a835885fb26d9ad7e599f96c73b7e6692b5476"
}
---
Sur un iPhone équipé d’iOS 16 ou version ultérieure, l’application dosya ajoute un emplacement appelé **dosya.dev** à l’app Fichiers d’Apple. Grâce à lui, d’autres applications peuvent ouvrir les fichiers de vos espaces de travail, et vous pouvez les enregistrer, les renommer, les déplacer et les supprimer sans ouvrir dosya. Vous n’avez rien à activer dans dosya : la connexion ajoute l’emplacement et la déconnexion le retire.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-files-app-iphone-help-workflow-2026-12-18.webp" data-light-href="/screenshots/mobile-files-app-iphone-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/mobile-files-app-iphone-help-workflow-2026-12-18-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-files-app-iphone-help-workflow-2026-12-18-dark.webp" type="image/webp" /><img src="/screenshots/mobile-files-app-iphone-help-workflow-2026-12-18.webp" alt="Quatre volets : se connecter à dosya, trouver dosya.dev sous Emplacements dans Fichiers, ouvrir un espace de travail et vérifier un fichier enregistré dans l’application dosya." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Fichiers lit et écrit dans les mêmes espaces de travail que ceux de l’application dosya, sauf Vault. <a class="workflow-map-full" href="/screenshots/mobile-files-app-iphone-help-workflow-2026-12-18.webp" data-light-href="/screenshots/mobile-files-app-iphone-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/mobile-files-app-iphone-help-workflow-2026-12-18-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Ce que vous voyez

Dans **dosya.dev**, chaque espace de travail dont vous êtes membre est un dossier de premier niveau. Les espaces de travail Vault n’apparaissent jamais, car leurs fichiers sont chiffrés sur votre appareil et Fichiers ne peut pas les déverrouiller. Si deux espaces de travail portent le même nom, l’un reçoit une courte étiquette entre crochets pour que Fichiers puisse les distinguer.

- Les dossiers placés sous un dossier verrouillé sont exclus. Un fichier verrouillé individuellement est listé, mais son ouverture indique qu’il est verrouillé et vous invite à utiliser l’application dosya.dev.
- Les espaces de travail eux-mêmes ne peuvent pas être renommés, déplacés ni supprimés depuis Fichiers, et vous ne pouvez pas ajouter d’éléments à côté d’eux. Choisissez d’abord un espace de travail.

## Ce que vous pouvez faire

- **Ouvrir :** un fichier se télécharge quand vous le touchez. iOS garde cette copie sur le téléphone jusqu’à ce que vous supprimiez le téléchargement ou vous déconnectiez.
- **Enregistrer et modifier :** les fichiers enregistrés dans un dossier d’espace de travail sont importés dans dosya. Les modifications faites dans une autre application sont envoyées comme nouvelle version. Si quelqu’un a modifié le fichier après votre ouverture, votre modification est enregistrée à côté sous le nom « name (conflicted copy) » au lieu de remplacer son travail.
- **Noms en double :** un nouveau fichier dont le nom est déjà pris est enregistré, par exemple, sous « Report 2.pdf ».
- **Déplacer :** les déplacements fonctionnent à l’intérieur d’un même espace de travail. Les déplacements entre espaces de travail sont refusés : copiez plutôt l’élément.
- **Supprimer :** une suppression dans Fichiers envoie l’élément dans les éléments supprimés de dosya, où vous pouvez le restaurer.
- Les noms de dossier ne peuvent pas contenir / ni \\. Les paquets d’application et les alias sont refusés : compressez-les d’abord au format .zip.

## Étapes

1. Connectez-vous à l’application dosya sur votre iPhone et laissez-la ouverte un instant pour qu’elle configure l’emplacement.
2. Ouvrez l’app Fichiers et touchez **Parcourir**. Cherchez **dosya.dev** sous Emplacements.
3. S’il n’y est pas, touchez le bouton Plus en haut de Parcourir, choisissez **Modifier**, activez **dosya.dev**, puis touchez **OK**.
4. Touchez **dosya.dev**, puis l’espace de travail voulu, et allez dans un dossier.
5. Touchez un fichier pour l’ouvrir, ou enregistrez dans ce dossier un fichier venant d’une autre application.
6. Ouvrez le même dossier dans l’application dosya et vérifiez que le fichier s’y trouve avec la taille attendue.

## Avec le verrouillage de l’application

Si vous utilisez le **Verrouillage de l’application** dans dosya, Fichiers le respecte. Dès que le verrouillage s’applique, l’emplacement affiche « dosya.dev is locked. Open the dosya.dev app and unlock it. » et rien n’est listé, ouvert ni importé. Une suppression faite pendant le verrouillage est refusée et l’élément réapparaît. Une importation commencée avant le verrouillage se termine. Déverrouillez dosya et revenez dans Fichiers pour continuer.

## Résultat attendu

**dosya.dev** affiche vos espaces de travail sous Emplacements, les fichiers s’ouvrent dans les applications choisies, et tout ce que vous y enregistrez apparaît dans le même dossier de l’application dosya.

## Guides associés

- [Utiliser dosya dans le sélecteur de fichiers Android](/files/mobile-android-file-picker)
- [Définir un code PIN et activer la biométrie sur mobile](/account/mobile-biometric-lock)
- [Garder des fichiers hors ligne sur votre téléphone](/files/mobile-offline-files)
- [Restaurer des fichiers et dossiers supprimés](/files/restore-deleted)
- [Se déconnecter et effacer les données du compte mobile](/account/mobile-signout)
