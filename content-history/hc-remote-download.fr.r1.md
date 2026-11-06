---
{
  "articleId": "hc-remote-download",
  "locale": "fr",
  "revision": 1,
  "title": "Téléchargez un fichier depuis une URL directe dans votre espace de travail",
  "summary": "Donnez à dosya une URL HTTPS directe de fichier, choisissez le dossier de destination, suivez le transfert côté serveur et résolvez les erreurs courantes de source ou de quota.",
  "category": "integrations",
  "articleSlug": "remote-download",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Formulaire actuel de téléchargement à distance, choix de destination, états, progression, annulation et libellés d’erreur de source vérifiés le 2026-10-12 dans l’application web et l’API locales actuelles. La capture utilise des URL fictives isolées.",
  "related": [
    "hc-upload-files",
    "hc-download-files",
    "hc-storage-usage",
    "hc-import-google-drive"
  ],
  "keywords": [
    "téléchargement à distance",
    "URL directe",
    "récupérer fichier",
    "téléchargement côté serveur",
    "télécharger dans espace de travail",
    "lien HTTPS de fichier"
  ],
  "sourceRevision": 1,
  "sourceHash": "231d085c446dbf49eb053fb54c8e6323e4898da80bf4b1a6d3af136144d67491"
}
---
Le téléchargement à distance récupère un fichier depuis une URL HTTPS directe vers un dossier ordinaire de l’espace de travail. Le transfert depuis la source s’exécute sur les serveurs dosya : le fichier ne passe pas par votre connexion locale.

## Avant de commencer

- Utilisez un lien HTTPS direct qui renvoie le fichier lui-même. Une page de partage Google Drive, Dropbox ou autre n’est pas un lien direct.
- Choisissez l’espace de travail destinataire et vérifiez vos droits d’importation.
- Vérifiez le stockage disponible et les règles de taille ou de type de fichier de l’espace de travail.
- Utilisez uniquement une source que vous avez le droit de copier.
- Ces étapes créent un fichier ordinaire de l’espace de travail. Elles ne placent pas le résultat dans Vault.

## Lancez et suivez un téléchargement à distance

1. Ouvrez **Intégrations → Téléchargement à distance**.
2. Vérifiez l’espace de travail actif au-dessus de la barre latérale.
3. Collez l’URL HTTPS directe complète du fichier.
4. Cliquez sur le bouton de dossier, choisissez la destination et vérifiez son nom. **Dossier racine** désigne la racine de l’espace de travail.
5. Cliquez sur **Récupérer le fichier**.
6. Suivez les états **Queued**, **Downloading**, puis **Finalizing** jusqu’à **Terminé**. Vous pouvez fermer la page après le démarrage et revenir consulter la tâche.
7. Ouvrez **Fichiers**, allez à destination et vérifiez le nom et la taille du fichier téléchargé.

<figure class="help-screenshot"><a href="/screenshots/remote-download-jobs-2026-10-12.webp"><img src="/screenshots/remote-download-jobs-2026-10-12.webp" alt="Page Remote download de dosya : lien direct de fichier, dossier de destination, action Fetch file et exemples de tâches en téléchargement, terminées ou en erreur." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Le téléchargement à distance affiche la progression et l’état final. Les URL et fichiers montrés sont des exemples fictifs isolés. Une page de partage est refusée car elle n’est pas un lien direct de fichier. <a href="/screenshots/remote-download-jobs-2026-10-12.webp">Agrandir la capture d’écran</a>.</figcaption></figure>

## Résultat attendu

La tâche atteint **Terminé**. Le fichier complet apparaît dans le dossier ordinaire choisi de l’espace de travail. L’appareil local n’a pas eu à relayer les octets de la source.

## Limites et conditions de la source

- Seuls les liens HTTPS directs de fichiers sont acceptés. Les pages nécessitant un clic, un cookie, une connexion interactive ou le partage du fournisseur peuvent être refusées.
- La source doit fournir assez d’informations pour un téléchargement sûr. Une taille inconnue peut entraîner un refus.
- Les règles de l’espace de travail concernant le stockage, la taille, le type de fichier, les droits et le verrouillage de la destination s’appliquent toujours.
- Si la source change pendant le transfert, dosya peut l’arrêter au lieu de stocker un résultat incohérent.
- Retirer une tâche terminée de la liste ne supprime pas son fichier dans **Fichiers**.

## Dépannage

**Ce n’est pas un lien direct vers un fichier.** Ouvrez l’intégration d’importation du fournisseur prise en charge ou obtenez une URL autorisée renvoyant directement le fichier. Copier sa page de partage ne suffit pas.

**Adresse non autorisée.** Utilisez une source de fichier HTTPS publique ordinaire. Les destinations réseau privées, locales ou autrement restreintes sont refusées.

**Taille du fichier inconnue ou Fichier trop volumineux.** Utilisez une source annonçant sa taille et vérifiez que le fichier respecte les limites actuelles du compte et de l’espace de travail.

**Stockage insuffisant.** Vérifiez l’usage de l’espace de travail, les éléments supprimés et les plafonds. Libérez de la place ou choisissez un espace assez doté avant de réessayer.

**Fichier modifié sur le serveur source.** Attendez une source stable, obtenez un nouveau lien direct et lancez une tâche.

**Impossible de se connecter à la source ou Source returned HTTP error.** Vérifiez que la source est en ligne et l’URL encore valide sans votre session de navigateur connectée.

**La destination est une sauvegarde verrouillée.** Choisissez un dossier ordinaire où votre rôle permet l’écriture.

## Guides associés

- [Importez des fichiers et dossiers depuis votre appareil](/uploading/files-and-folders)
- [Téléchargez des fichiers depuis dosya](/uploading/download-files)
- [Comprenez l’usage du stockage et les contrôles de quota](/uploading/storage-usage)
- [Importez depuis Google Drive](/integrations/google-drive)
