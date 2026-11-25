---
{
  "articleId": "hc-remote-import",
  "locale": "fr",
  "revision": 1,
  "title": "Importer depuis un autre cloud",
  "summary": "Copiez des fichiers depuis un service compatible vers un espace de travail dosya et choisissez entre l’importation sur les serveurs de dosya et rclone sur votre ordinateur.",
  "category": "integrations",
  "articleSlug": "remote-import",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "Traduction comparée le 08/11/2026 au guide anglais de révision 1 et à ses étapes. Les contrôles de la source sont décrits dans la vérification du guide anglais. Aucun essai avec un compte réel ni sur un appareil physique n’a été effectué pour cette traduction.",
  "related": [
    "hc-remote-import-start",
    "hc-remote-import-services",
    "hc-remote-import-plans",
    "hc-rclone-copy"
  ],
  "keywords": [
    "importation depuis un cloud",
    "copie sur les serveurs",
    "Importer depuis un autre cloud"
  ],
  "sourceRevision": 1,
  "sourceHash": "dc01dbb6eff4ed29edb0b4cf3fb72f0919b5d6d3890e45127cba67fc64b60c95"
}
---
**Importer depuis un autre cloud** copie les fichiers d’un service compatible dans un dossier de votre espace de travail dosya. La copie s’effectue sur les serveurs de dosya. Après le démarrage, vous pouvez fermer la page et éteindre votre ordinateur. Les fichiers apparaissent au fur et à mesure.

## Choisir la méthode adaptée

Utilisez [Importer depuis un autre cloud](https://app.dosya.dev/integrations/remote-rclone) si vos fichiers se trouvent déjà sur un autre service cloud ou un serveur de fichiers accessible. Vous n’avez aucune application de transfert à installer pour effectuer la copie. Certains services demandent une [autorisation ponctuelle par jeton](/integrations/remote-import-tokens) avec rclone sur votre ordinateur avant le démarrage.

Utilisez [rclone sur votre ordinateur](/integrations/rclone) pour effectuer vous-même une copie, un téléchargement ou une tâche planifiée. Votre ordinateur doit alors exécuter rclone et rester disponible pendant le transfert. Il s’agit d’une autre méthode que l’importation sur les serveurs de dosya.

L’importation distante copie les fichiers. Elle ne crée pas de sauvegarde planifiée ni de synchronisation continue dans les deux sens. Elle ne supprime pas les fichiers source.

## Qui peut l’utiliser

L’importation distante est incluse dans les forfaits payants et dispose d’un petit quota d’essai. Le forfait du propriétaire de l’espace de travail de destination détermine l’accès, même si un autre membre lance l’importation. Votre rôle doit autoriser l’ajout de fichiers et l’accès S3. Demandez à un administrateur de l’espace de travail de vérifier ces droits en cas de refus.

Si la page indique que l’importation n’est pas encore disponible pour votre compte, vous ne pouvez pas la démarrer. Si elle demande une mise à niveau ou une modification du paiement, réglez ce point avant de continuer. Consultez [les forfaits et les quotas](/integrations/remote-import-plans).

## Étapes : choisir et lancer une importation

1. Consultez les [services compatibles](/integrations/remote-import-services) et préparez les identifiants de la source.
2. Suivez le guide [Lancer une importation depuis un cloud](/integrations/remote-import-start) pour tester la connexion et choisir les dossiers source et de destination.
3. Utilisez [Suivre ou annuler une importation](/integrations/remote-import-monitor) pour contrôler le résultat. Si certains fichiers échouent, suivez [Résoudre une importation en échec](/integrations/remote-import-troubleshoot).

## Résultat attendu

Une importation démarrée apparaît dans **Importations** et continue sur les serveurs de dosya. Vérifiez son statut final et le dossier de destination avant de considérer la copie comme terminée.

## Guides associés

- [Lancer une importation depuis un cloud](/integrations/remote-import-start)
- [Choisir un service compatible](/integrations/remote-import-services)
- [Vérifier les forfaits et les quotas](/integrations/remote-import-plans)
