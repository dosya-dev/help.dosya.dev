---
{
  "articleId": "hc-nas-backup",
  "locale": "fr",
  "revision": 1,
  "title": "Sauvegarder un NAS vers dosya",
  "summary": "Configurez Synology Hyper Backup, QNAP HBS 3 ou ASUSTOR Cloud Backup Center et vérifiez une restauration.",
  "category": "integrations",
  "articleSlug": "nas-backup",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "Traduction comparée le 08/11/2026 au guide anglais de révision 1 et à ses étapes. Les contrôles de la source sont décrits dans la vérification du guide anglais. Aucun essai avec un compte réel ni sur un appareil physique n’a été effectué pour cette traduction.",
  "related": [
    "hc-s3-connect",
    "hc-api-key",
    "hc-duplicati",
    "hc-trash-retention"
  ],
  "keywords": [
    "sauvegarde NAS",
    "Synology Hyper Backup",
    "QNAP HBS 3",
    "ASUSTOR Cloud Backup Center"
  ],
  "sourceRevision": 1,
  "sourceHash": "09ff1b6556424559a32c5c8f71255dcc7fb3307f882c86f49859ebe3a739458b"
}
---
L’application de sauvegarde de votre NAS peut envoyer des fichiers vers dosya selon un calendrier. Utilisez Hyper Backup sur Synology, Hybrid Backup Sync 3 sur QNAP ou Cloud Backup Center sur ASUSTOR. Chaque application gère ses propres tâches et restaurations.

## Étapes : préparer la destination et les identifiants

Installez ou mettez à jour l’application de sauvegarde du NAS. Synchronisez l’horloge du NAS avec un serveur de temps, car une heure incorrecte peut empêcher l’authentification S3. Choisissez un espace de travail dosya avec assez de place pour les fichiers, les versions conservées et les données de sauvegarde supprimées.

1. Dans dosya, sélectionnez l’espace de travail de destination et ouvrez **Intégrations → S3**. Copiez le **Bucket**, qui correspond à l’identifiant de l’espace de travail, pas à son nom affiché.
2. Ouvrez **Profil → Clés API → Nouvelle clé API**. Nommez la clé pour ce NAS et choisissez **Accès total** afin que l’application puisse importer, vérifier, restaurer et supprimer les anciennes données.
3. Ouvrez **Restrictions et expiration**. Sous **Protocoles**, choisissez **Uniquement les protocoles choisis** et **Passerelle S3**. Limitez la clé à l’**Espace** de destination. Vérifiez que sa date d’expiration et ses heures actives conviennent au calendrier de sauvegarde.
4. Sélectionnez **Générer la clé**. Développez la ligne de la nouvelle clé et sélectionnez **Activer** à côté des **Identifiants S3**.
5. Conservez l’**Identifiant de clé d’accès** et la **Clé d’accès secrète**. Le secret n’est affiché qu’à la génération. Utilisez cette paire dans le formulaire S3 du NAS. La clé API `dos_…` est un autre identifiant.

Utilisez l’espace de travail existant comme compartiment. Créer un compartiment dans l’application de sauvegarde ne crée pas d’espace de travail dosya. Votre rôle doit aussi permettre l’accès S3 et les opérations nécessaires.

## Synology : Hyper Backup

Installez Hyper Backup depuis **Package Center** sur DSM 7. Dans l’application, choisissez **+ → Data backup task**, puis **S3 Storage** et **Next → Create backup task**.

| Champ | Valeur |
| --- | --- |
| S3 Server | **Custom Server URL** |
| Server address | `s3.dosya.dev` |
| Signature version | **v4** |
| Request style | **Path Style** |
| Access key / Secret key | La paire S3 générée |
| Bucket name | L’identifiant de l’espace de travail choisi dans la liste |
| Directory | Un dossier dédié, comme `HyperBackup` |

1. Choisissez les dossiers partagés et les paramètres d’applications compatibles à sauvegarder.
2. Dans **Backup Settings**, définissez le calendrier et la vérification d’intégrité. Si vous activez **Enable client-side encryption**, conservez le mot de passe et le fichier de clé téléchargé ailleurs que sur le NAS. Choisissez le chiffrement et la compression avant de créer la tâche, car vous ne pourrez pas les changer ensuite.
3. Dans **Rotation Settings**, activez la rotation et choisissez une politique de conservation, comme **Smart Recycle**. Réglez le nombre de versions selon le stockage disponible.
4. À la question de sauvegarder immédiatement, choisissez **No**. Ouvrez les paramètres de la tâche et réglez **Multipart Upload Part Size** sur **64 MB** avant de sélectionner **Back up now**. La valeur par défaut de 512 MB est trop élevée pour cette connexion.

Après la première sauvegarde, ouvrez **Backup Explorer** avec la loupe de la tâche. Choisissez une version et restaurez quelques fichiers avec **Copy to** ou **Download**. Pour des dossiers entiers, utilisez **Restore → Data** et choisissez une destination distincte pour le premier essai.

Sur un NAS de remplacement, utilisez **Restore → Data → Restore from existing repositories**, saisissez les mêmes paramètres S3 et choisissez le dossier de sauvegarde. Si le chiffrement était actif, le mot de passe ou le fichier de clé est indispensable.

## QNAP : Hybrid Backup Sync 3

Installez HBS 3 depuis **App Center**. Ouvrez **Storage Spaces → Create → Amazon S3 & S3 Compatible**.

| Champ | Valeur |
| --- | --- |
| Name | `dosya` |
| Service provider | **S3 Compatible** |
| Server address | `s3.dosya.dev` |
| Signature version | **v4** |
| Region | `us-east-1` |
| Access key / Secret key | La paire S3 générée |
| Use SSL connection | Activé |
| Validate SSL certificate | Activé |
| Use a proxy server | Désactivé, sauf si votre réseau l’exige |

1. Choisissez **Create**, puis **Backup & Restore → Create → New backup job**.
2. Sélectionnez les dossiers source, l’espace de stockage **dosya**, l’identifiant de votre espace de travail comme compartiment et un dossier dédié tel que `HBS3`.
3. Réglez **Scheduler** et **Version Management**. Activez la gestion des versions et choisissez le nombre à conserver.
4. Sous **Methods**, activez **Use QuDedup** et **Use data compression**. Sous **Policies**, activez **Use client-side encryption** si vous le souhaitez et conservez le mot de passe hors du NAS. Il ne pourra pas être changé ensuite.
5. Choisissez **Back up now**. Une fois la sauvegarde finie, sélectionnez la tâche sous **Backup & Restore**, puis **Restore**. Utilisez **Selected location** pour restaurer dans un dossier distinct.

Gardez QuDedup activé si vous souhaitez rattacher cette sauvegarde cloud après un remplacement du NAS. Sur le nouveau NAS, recréez le même espace de stockage puis utilisez **Create → Restore job** pour restaurer ou **Create → Relink backup job** pour poursuivre la sauvegarde existante. HBS 3 ne propose pas de destination SFTP.

## ASUSTOR : Cloud Backup Center

Installez ou mettez à jour Cloud Backup Center depuis **App Central**. Les serveurs S3 personnalisés demandent la version 1.0.3 ou ultérieure sur ADM 4, ou 1.0.4 ou ultérieure sur ADM 5. Ouvrez **Start** ou **+**, choisissez **Amazon S3**, puis **Next**.

| Champ | Valeur |
| --- | --- |
| Server | **Optional Server** |
| Server address | `s3.dosya.dev` |
| Signature | **Version 4** |
| Access key / Secret key | La paire S3 générée |
| Transfer mode | **Upload** |
| Enable SSL/TLS | Activé |

1. Choisissez les dossiers source du NAS et l’identifiant de l’espace de travail dans la liste des compartiments. Choisissez un dossier de destination dédié.
2. Si vous choisissez **1-on-1 Folder Synchronization**, les exécutions suivantes envoient les changements et reproduisent les suppressions. Supprimer un fichier source peut donc aussi supprimer sa copie dosya.
3. Choisissez **Scheduled backup** et son horaire. Dans les paramètres avancés, activez **Enable multipart uploads**, réglez **Maximum simultaneous transfer** sur 4 ou moins, nommez la tâche et sélectionnez **Finish**.
4. Lancez **Back up now**. Pour tester la restauration, créez une tâche distincte avec la même connexion et **Transfer mode → Download**. Téléchargez le dossier de sauvegarde dans un dossier NAS vide.

Si vous utilisez **SFTP** à la place, saisissez `sftp.dosya.dev` comme **Host**, `2222` comme **Port**, l’adresse e-mail du compte comme **Username** et une clé API `dos_…` autorisant SFTP comme **Password**. Choisissez l’espace de travail par son nom, puis le dossier de sauvegarde. La paire d’identifiants S3 n’est pas le mot de passe SFTP.

La procédure documentée pour Cloud Backup Center ne garantit ni le chiffrement côté client ni la conservation des versions. Si vous avez besoin d’un dépôt chiffré et versionné, consultez [Duplicati](/integrations/duplicati).

## Vérifier le résultat et résoudre les échecs

Vérifiez que la tâche se termine dans l’application NAS, puis restaurez quelques fichiers dans un autre dossier et ouvrez-les. Voir les fichiers de sauvegarde dans dosya ne prouve pas que l’application pourra les restaurer. Gérez le dépôt depuis l’application de sauvegarde. Ne renommez ni ne supprimez ses fichiers dans dosya.

En cas d’erreur d’authentification, vérifiez l’horloge, la paire S3, la version de signature, la restriction de protocole et les droits sur l’espace de travail. Si Synology échoue sur les gros fichiers, vérifiez la taille de partie à **64 MB**. Désactivez S3 Object Lock et les options de stockage immuable : la passerelle dosya ne les prend pas en charge.

Les données supprimées comptent toujours dans le stockage lorsqu’elles sont dans la corbeille. Leur suppression automatique dépend du forfait du propriétaire : sept jours avec Gratuit et 30 jours avec un forfait payant. Tenez-en compte pour la conservation des sauvegardes.

## Résultat attendu

L’application NAS indique qu’une tâche est terminée et une restauration dans un dossier distinct produit des fichiers que vous pouvez ouvrir. Conservez les paramètres de connexion et tout élément de récupération du chiffrement pour les restaurations futures.

## Guides associés

- [Connecter un client compatible S3](/integrations/s3-connect)
- [Gérer les clés API](/developers/api-key)
- [Comprendre la conservation de la corbeille](/files/trash-retention)
