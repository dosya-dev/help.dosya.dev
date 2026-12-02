---
{
  "articleId": "hc-duplicati",
  "locale": "fr",
  "revision": 2,
  "title": "Sauvegarder avec Duplicati",
  "summary": "Configurez Duplicati avec S3, WebDAV ou SFTP, puis testez le chiffrement, la conservation et la restauration.",
  "category": "integrations",
  "articleSlug": "duplicati",
  "status": "published",
  "lastReviewed": "2026-11-29",
  "verification": "Traduction comparée le 08/11/2026 au guide anglais de révision 1 et à ses étapes. Les contrôles de la source sont décrits dans la vérification du guide anglais. Aucun essai avec un compte réel ni sur un appareil physique n’a été effectué pour cette traduction. Révision 2 alignée sur la révision anglaise 2 le 29/11/2026.",
  "related": [
    "hc-s3-connect",
    "hc-webdav-connect",
    "hc-sftp-connect",
    "hc-nas-backup"
  ],
  "keywords": [
    "Duplicati",
    "sauvegarde S3",
    "sauvegarde WebDAV",
    "sauvegarde SFTP"
  ],
  "sourceRevision": 1,
  "sourceHash": "50882ecc0520697fd70166193e60585d50d307226a0f00fd62e85bc04e724711"
}
---
Duplicati s’exécute sur votre ordinateur ou votre NAS et gère le chiffrement, la planification, la conservation et la restauration des sauvegardes. dosya stocke ses fichiers de sauvegarde. Commencez avec un petit dossier source et restaurez-le avant d’ajouter le reste de vos données.

## Étapes : préparer les identifiants

1. Choisissez l’espace de travail de destination dans dosya. Pour S3, ouvrez **Intégrations → S3** et, sous **Paramètres de connexion**, copiez le nom de compartiment en minuscules qui commence par `ws-`. Il donne accès au même espace de travail que l’identifiant affiché à côté de **Bucket**.
2. Ouvrez **Profil → Clés API → Nouvelle clé API**. Nommez la clé pour cette sauvegarde et choisissez **Accès total**. Duplicati doit pouvoir lister, importer, télécharger et supprimer les fichiers pour les vérifications et la conservation.
3. Sous **Restrictions et expiration**, choisissez **Uniquement les protocoles choisis** dans **Protocoles**. Sélectionnez **Passerelle S3**, **WebDAV** ou **SFTP** selon la destination. Limitez la clé à l’**Espace** voulu et vérifiez sa durée de validité et ses horaires.
4. Sélectionnez **Générer la clé**. Pour WebDAV ou SFTP, conservez maintenant la clé API `dos_…` : elle servira de mot de passe de connexion.
5. Pour S3, développez la ligne de la clé enregistrée et sélectionnez **Activer** à côté des **Identifiants S3**. Conservez l’**Identifiant de clé d’accès** et la **Clé d’accès secrète** avant de fermer la fenêtre. Le secret n’est affiché qu’à sa génération.

Votre rôle doit autoriser le protocole choisi et les opérations nécessaires à Duplicati. Utilisez un dossier de destination différent pour chaque tâche.

## Ajouter une sauvegarde avec S3

Dans Duplicati, sélectionnez **Add backup → New backup**. Nommez la sauvegarde, gardez le chiffrement AES-256 et définissez une phrase secrète. Conservez-la hors de l’ordinateur ou du NAS. dosya ne peut pas récupérer une sauvegarde chiffrée sans elle.

À l’étape de destination, choisissez **S3 Compatible** sous **Select storage type**.

| Champ | Valeur |
| --- | --- |
| Server | `s3.dosya.dev` |
| Use TLS (https) | Activé |
| Bucket name | Le nom en minuscules `ws-…` indiqué dans Intégrations → S3 |
| Folder path | Un chemin dédié, comme `duplicati/laptop` |
| Access Key ID | L’identifiant d’accès `DOSYA…` généré |
| Secret Access Key | Le secret S3 associé |

Gardez la valeur par défaut **AWS Library**. Utilisez le compartiment existant : Duplicati ne peut pas créer d’espace de travail dosya. N’indiquez pas ici l’identifiant de l’espace de travail : il contient des majuscules, donc Duplicati le signale comme nom de compartiment non valide et MinIO Library le rejette.

Sélectionnez **Test now** et vérifiez que la connexion aboutit avant de continuer. Une destination encore inutilisée doit apparaître vide. Si Duplicati propose de créer un compartiment, revérifiez d’abord le nom du compartiment et les droits de la clé.

## Utiliser WebDAV

Choisissez **WebDAV** comme type de destination et saisissez les paramètres suivants.

| Champ | Valeur |
| --- | --- |
| Server | `api.dosya.dev` |
| Use SSL | Activé |
| Path on server | Le chemin de l’adresse Intégrations → WebDAV, suivi d’un dossier de sauvegarde dédié |
| Username | L’adresse e-mail de votre compte dosya |
| Password | La clé API `dos_…` autorisant WebDAV |

Par exemple, si l’application affiche `https://api.dosya.dev/webdav/mount/ws_example/Personal/`, utilisez `webdav/mount/ws_example/Personal/duplicati-laptop` pour **Path on server**. Gardez l’identifiant et le nom d’espace de votre propre adresse. Ne collez pas l’URL complète dans le champ du serveur.

Sélectionnez **Test now**. Tout nouveau dossier de sauvegarde doit rester dans le chemin de l’espace de travail.

## Utiliser SFTP

Choisissez **SFTP (SSH)** comme type de destination.

| Champ | Valeur |
| --- | --- |
| Server | `sftp.dosya.dev` |
| Port | `2222` |
| Folder path | `/<workspace name>/duplicati-laptop` |
| Username | L’adresse e-mail de votre compte dosya |
| Password | La clé API `dos_…` autorisant SFTP |

Utilisez le nom affiché de l’espace de travail dans le chemin SFTP. La racine du serveur liste les espaces de travail. Le dossier de sauvegarde doit donc se trouver dans l’un d’eux. Si vous choisissez un chemin plus profond, créez d’abord ses dossiers parents. Pendant la configuration, Duplicati ne peut créer qu’un seul niveau manquant.

Sélectionnez **Test now**. Si un avertissement de clé d’hôte SSH apparaît, suivez le [guide de la clé d’hôte SFTP](/integrations/sftp-host-key-warning) avant d’accepter une clé inattendue.

## Choisir les sources, la planification et la conservation

1. Sélectionnez les fichiers et dossiers source dans Duplicati, puis choisissez un horaire où l’ordinateur ou le NAS sera allumé.
2. À l’étape des options, laissez **Remote volume size** à **50 MB**. Ne dépassez pas **64 MB**. De plus grosses requêtes peuvent être refusées et faire échouer la sauvegarde.
3. Choisissez une règle de **Backup retention**, comme **Smart backup retention**, en laissant assez d’espace pour les versions conservées.
4. Désactivez le verrouillage des fichiers distants et S3 Object Lock. La passerelle dosya ne prend pas en charge S3 Object Lock.
5. Enregistrez la tâche, exécutez-la, attendez sa fin puis testez une restauration.

Les volumes supprimés restent dans la corbeille dosya et comptent dans le stockage jusqu’à leur suppression définitive. Celle-ci intervient automatiquement après sept jours pour le propriétaire d’un espace Gratuit et 30 jours pour celui d’un espace payant. Réduire la conservation dans Duplicati ne libère donc pas immédiatement le stockage dosya.

## Restaurer et vérifier les fichiers

Dans Duplicati, ouvrez **Restore**, choisissez la sauvegarde et une version, puis sélectionnez les fichiers à récupérer. Restaurez-les dans un nouveau dossier pour le premier essai, ouvrez-les et vérifiez leur contenu.

Si l’ordinateur d’origine n’est plus disponible, installez Duplicati ailleurs et choisissez **Restore → Direct restore from backup files**. Saisissez la même destination et la même phrase secrète. Une nouvelle clé dosya donnant accès à la destination peut remplacer des identifiants perdus, mais pas la phrase secrète de chiffrement.

Laissez Duplicati gérer ses fichiers. Renommer ou supprimer des volumes individuellement dans dosya peut empêcher la restauration.

## Résoudre les problèmes courants

- **Bucket name is invalid** ou **Bucket name cannot have upper case** : remplacez l’identifiant de l’espace de travail par le nom `ws-` en minuscules indiqué dans Intégrations → S3 et gardez **AWS Library**. Il donne accès au même espace de travail : vos sauvegardes existantes restent donc en place.
- Connexion refusée ou authentification impossible : vérifiez TLS ou SSL, le type d’identifiants, les restrictions de protocole et les droits sur l’espace. S3 utilise la paire d’accès générée, WebDAV et SFTP utilisent la clé `dos_…`.
- Gros volumes impossibles à importer : remettez **Remote volume size** à **50 MB** et lisez les erreurs de la tâche.
- Dossier SFTP introuvable : incluez le nom de l’espace de travail et créez les dossiers parents manquants.
- Stockage plein : vérifiez les sauvegardes actives, les versions conservées et la corbeille avant de changer la conservation.

## Résultat attendu

Duplicati termine une sauvegarde et restaure les fichiers d’essai dans un dossier distinct. Ouvrez ces fichiers restaurés avant de compter sur la tâche programmée.

## Guides associés

- [Connecter un client compatible S3](/integrations/s3-connect)
- [Se connecter avec WebDAV](/integrations/webdav)
- [Se connecter avec SFTP](/integrations/sftp-connect)
- [Sauvegarder un NAS](/integrations/nas-backup)
