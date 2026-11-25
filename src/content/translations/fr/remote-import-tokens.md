---
{
  "articleId": "hc-remote-import-tokens",
  "locale": "fr",
  "revision": 1,
  "title": "Autoriser un service cloud avec un jeton",
  "summary": "Utilisez rclone authorize une fois sur votre ordinateur pour obtenir le jeton requis par certains services.",
  "category": "integrations",
  "articleSlug": "remote-import-tokens",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "Traduction comparée le 08/11/2026 au guide anglais de révision 1 et à ses étapes. Les contrôles de la source sont décrits dans la vérification du guide anglais. Aucun essai avec un compte réel ni sur un appareil physique n’a été effectué pour cette traduction.",
  "related": [
    "hc-remote-import-start",
    "hc-remote-import-services",
    "hc-rclone-copy"
  ],
  "keywords": [
    "rclone authorize",
    "jeton d’importation",
    "autorisation de service"
  ],
  "sourceRevision": 1,
  "sourceHash": "da3e520a4989d4b53831999914af4eb3436b5ba2156dc764a79efa5a90f71847"
}
---
Certains services demandent d’exécuter **rclone authorize** une fois sur votre ordinateur pour vous connecter et obtenir un jeton. La copie qui suit s’effectue toujours sur les serveurs de dosya. Il n’est pas nécessaire de laisser rclone en cours d’exécution pendant l’importation.

Cette autorisation diffère de [l’exécution de transferts avec rclone sur votre ordinateur](/integrations/rclone), où votre ordinateur effectue la copie.

## Services nécessitant un jeton

Le formulaire d’importation affiche la commande exacte pour le service choisi.

| Service | Commande |
| --- | --- |
| pCloud | `rclone authorize "pcloud"` |
| Box | `rclone authorize "box"` |
| Citrix ShareFile | `rclone authorize "sharefile"` |
| Yandex Disk | `rclone authorize "yandex"` |
| Zoho WorkDrive | `rclone authorize "zoho"` |
| put.io | `rclone authorize "putio"` |
| premiumize.me | `rclone authorize "premiumizeme"` |
| HiDrive | `rclone authorize "hidrive"` |
| Huawei Drive | `rclone authorize "huaweidrive"` |

## Étapes : obtenir et utiliser le jeton

1. Ouvrez **Importer depuis un autre cloud** et sélectionnez le service marqué **Jeton**.
2. Si rclone n’est pas déjà installé, installez-le sur votre ordinateur à l’aide du lien indiqué dans le [guide de configuration rclone](/integrations/rclone).
3. Utilisez **Copier** à côté de la commande d’autorisation, puis exécutez cette commande dans un terminal sur votre ordinateur.
4. Suivez les demandes de connexion et d’autorisation du service source. Vérifiez que vous utilisez le compte contenant les fichiers à importer.
5. Copiez tout le jeton JSON affiché par rclone et collez-le dans le champ **Token** du formulaire. Ne collez ni les instructions du terminal ni uniquement la valeur du jeton d’accès.
6. Renseignez les autres champs obligatoires, puis sélectionnez **Tester la connexion**. Vérifiez que la liste des fichiers correspond au compte attendu.
7. Continuez avec le guide [Lancer une importation depuis un cloud](/integrations/remote-import-start).

Gardez le jeton privé. Ne l’incluez pas dans une capture d’écran ou un message d’assistance. Si le service refuse le jeton, recommencez l’autorisation et remplacez le contenu du champ avant de retester. Le jeton ne remplace pas les autres champs demandés par le service, comme le nom d’hôte ou la région.

## Résultat attendu

**Tester la connexion** liste les fichiers du compte autorisé. Vous pouvez alors choisir une destination et lancer la copie sur les serveurs sans laisser rclone ouvert sur votre ordinateur.

## Guides associés

- [Lancer une importation depuis un cloud](/integrations/remote-import-start)
- [Choisir un service compatible](/integrations/remote-import-services)
- [Exécuter rclone sur votre ordinateur](/integrations/rclone)
