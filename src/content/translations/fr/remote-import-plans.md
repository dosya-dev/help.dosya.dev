---
{
  "articleId": "hc-remote-import-plans",
  "locale": "fr",
  "revision": 1,
  "title": "Vérifier le forfait et le quota d’importation",
  "summary": "Vérifiez l’accès lié au forfait du propriétaire, le quota mensuel et la limite d’essai avant une importation distante.",
  "category": "integrations",
  "articleSlug": "remote-import-plans",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "Traduction comparée le 08/11/2026 au guide anglais de révision 1 et à ses étapes. Les contrôles de la source sont décrits dans la vérification du guide anglais. Aucun essai avec un compte réel ni sur un appareil physique n’a été effectué pour cette traduction.",
  "related": [
    "hc-remote-import",
    "hc-remote-import-troubleshoot",
    "hc-rclone-copy"
  ],
  "keywords": [
    "quota d’importation",
    "forfait payant",
    "limite d’essai"
  ],
  "sourceRevision": 1,
  "sourceHash": "5d4b874801a739609ef1b78dbcf95949dbd7374b2b67485f484944dde033b10b"
}
---
L’importation distante est disponible avec les forfaits payants. Le forfait du propriétaire de l’espace de travail de destination est celui qui compte. Un forfait acheté par un autre membre ne change pas le quota d’importation du propriétaire.

Ces quotas s’appliquent aux copies effectuées sur les serveurs de dosya. Les [transferts que vous lancez avec rclone sur votre ordinateur](/integrations/rclone) suivent une autre méthode et les limites de stockage et de transfert qui lui sont propres.

## Étapes : vérifier le quota mensuel

Ouvrez **Importer depuis un autre cloud** dans l’espace de travail de destination. La zone **Ce mois-ci** indique l’utilisation actuelle et le nombre d’importations simultanées autorisées.

Le quota d’importation ordinaire est réinitialisé au début de chaque mois civil, en UTC. Il est distinct de l’espace de stockage nécessaire pour conserver les fichiers importés. L’utilisation et les tâches en cours sont comptées pour tous les espaces de travail d’un même propriétaire. Une importation dans un autre espace peut donc réduire le quota ou le nombre de places disponibles ici.

Lorsque le quota est épuisé, attendez la prochaine période mensuelle avant de lancer une autre importation. Les fichiers déjà copiés restent dans leur destination. Vérifiez-les avant de relancer une tâche.

## Essais

Un essai dispose d’un petit plafond pour toute sa durée, indiqué sous **Quota d’essai**. Ce quota ne se renouvelle pas chaque mois pendant l’essai. Une fois épuisé, vérifiez la facturation du propriétaire avant de réessayer.

## Démarrage refusé

- **Mettre à niveau** indique que le propriétaire doit disposer d’un forfait payant admissible.
- **Modifier le paiement** indique que le moyen de paiement du propriétaire demande une intervention avant de nouvelles importations.
- Un message concernant une importation déjà en cours indique qu’il faut attendre une place disponible. Vous pouvez préparer et tester la prochaine connexion pendant que la copie existante se termine.
- Un message indiquant que le forfait n’a pas pu être vérifié invite à réessayer plus tard. Il ne signifie pas nécessairement que vous devez changer de forfait.

Consultez le [dépannage](/integrations/remote-import-troubleshoot) pour savoir quoi vérifier selon le refus. Une fois l’accès disponible, suivez le guide [Lancer une importation depuis un cloud](/integrations/remote-import-start).

## Résultat attendu

La page d’importation indique si le propriétaire peut lancer une autre copie et affiche la période d’utilisation applicable. Un démarrage refusé reste indisponible tant que la condition liée au forfait, au paiement, au quota ou aux tâches en cours n’est pas résolue.

## Guides associés

- [Importer depuis un autre cloud](/integrations/remote-import)
- [Résoudre une importation en échec](/integrations/remote-import-troubleshoot)
- [Exécuter rclone sur votre ordinateur](/integrations/rclone)
