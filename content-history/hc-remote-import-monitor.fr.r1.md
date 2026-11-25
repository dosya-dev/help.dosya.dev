---
{
  "articleId": "hc-remote-import-monitor",
  "locale": "fr",
  "revision": 1,
  "title": "Suivre ou annuler une importation depuis un cloud",
  "summary": "Suivez la progression, contrôlez les fichiers copiés et annulez une importation si nécessaire.",
  "category": "integrations",
  "articleSlug": "remote-import-monitor",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "Traduction comparée le 08/11/2026 au guide anglais de révision 1 et à ses étapes. Les contrôles de la source sont décrits dans la vérification du guide anglais. Aucun essai avec un compte réel ni sur un appareil physique n’a été effectué pour cette traduction.",
  "related": [
    "hc-remote-import-start",
    "hc-remote-import-troubleshoot",
    "hc-rclone-copy"
  ],
  "keywords": [
    "progression d’importation",
    "annuler une importation",
    "fichiers en échec"
  ],
  "sourceRevision": 1,
  "sourceHash": "8e831b4398810ae2cccb58e00021a8347c3d8d3f8a46f3851c294d69204af185"
}
---
Une importation distante continue sur les serveurs de dosya après la fermeture de sa page. La sortie du terminal décrite dans les [guides rclone locaux](/integrations/rclone) ne permet pas de suivre cette tâche.

## Étapes : suivre la progression

1. Pendant une importation active, repérez l’anneau de progression à côté de **Intégrations** dans la barre latérale. Passez le pointeur dessus pour voir les importations en cours. Avant que le total soit connu, une animation peut remplacer le pourcentage.
2. Ouvrez **Intégrations → Importer depuis un autre cloud** dans le même espace de travail et descendez jusqu’à **Importations**. Le tableau indique la source, le statut, la progression et l’heure de début de vos importations.
3. Vérifiez le nombre de fichiers et la taille transférée, ainsi que le statut. Un pourcentage seul ne garantit pas que chaque fichier est arrivé.

| Statut | Vérification |
| --- | --- |
| En attente | La copie est dans la file et n’a pas commencé. |
| Copie en cours | Les fichiers arrivent. La barre peut rester sans pourcentage jusqu’à ce que le total soit connu. |
| Terminée | Ouvrez la destination et vérifiez les fichiers copiés. |
| Terminée avec erreurs | Certains fichiers ont échoué. Vérifiez leur nombre et ouvrez **Détails** si ce bouton apparaît. |
| Échec | Lisez la cause et les **Détails** avant de relancer. Les fichiers déjà copiés peuvent rester présents. |
| Annulée | La tâche s’est arrêtée. Vérifiez si des fichiers sont arrivés dans la destination avant l’annulation. |

Pour **Terminée** et **Terminée avec erreurs**, le bouton **Ouvrir le dossier** apparaît si des fichiers ont été copiés. Utilisez-le pour vérifier la destination. Pour les autres statuts, ouvrez la destination choisie depuis **Fichiers**.

## Annuler une copie

Sélectionnez **Annuler** sur la ligne d’une tâche en attente ou en cours. Une tâche active peut afficher **Annulation en cours…** pendant son arrêt. Attendez le statut final avant de considérer l’opération comme arrêtée.

L’annulation ne revient pas sur les copies terminées et ne supprime pas les fichiers déjà arrivés. Elle ne supprime pas non plus les fichiers source. Vérifiez la destination avant de supprimer quoi que ce soit vous-même.

## Gérer un résultat partiel

Conservez les fichiers copiés correctement pendant que vous examinez l’erreur. Vérifiez le chemin source, les identifiants et le quota disponible, puis suivez [Résoudre une importation en échec](/integrations/remote-import-troubleshoot). Le statut **Terminée avec erreurs** ne signifie pas que toute la source a été importée.

## Résultat attendu

La ligne de l’importation atteint un statut final et indique ce qui a été copié. Une tâche annulée cesse de copier d’autres fichiers, mais les fichiers déjà terminés restent dans la destination.

## Guides associés

- [Lancer une importation depuis un cloud](/integrations/remote-import-start)
- [Résoudre une importation en échec](/integrations/remote-import-troubleshoot)
- [Exécuter rclone sur votre ordinateur](/integrations/rclone)
