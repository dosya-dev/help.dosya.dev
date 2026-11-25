---
{
  "articleId": "hc-remote-import-start",
  "locale": "fr",
  "revision": 1,
  "title": "Lancer une importation depuis un cloud",
  "summary": "Connectez un service source, choisissez les dossiers source et de destination, puis lancez une copie sur les serveurs de dosya.",
  "category": "integrations",
  "articleSlug": "remote-import-start",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "Traduction comparée le 08/11/2026 au guide anglais de révision 1 et à ses étapes. Les contrôles de la source sont décrits dans la vérification du guide anglais. Aucun essai avec un compte réel ni sur un appareil physique n’a été effectué pour cette traduction.",
  "related": [
    "hc-remote-import",
    "hc-remote-import-monitor",
    "hc-rclone-copy"
  ],
  "keywords": [
    "lancer une importation",
    "assistant d’importation",
    "dossier de destination"
  ],
  "sourceRevision": 1,
  "sourceHash": "52b5fab64fbdfed80b7ba3449832e3a046ef4b203e6eb03eda2584bc5c939ef4"
}
---
Cet assistant copie les fichiers sur les serveurs de dosya. Il n’exécute aucun transfert sur votre ordinateur, contrairement au [guide rclone local](/integrations/rclone). Si le service porte la mention **Jeton**, effectuez d’abord [l’autorisation par jeton](/integrations/remote-import-tokens).

## Étapes : connecter la source

1. Passez à l’espace de travail dans lequel vous voulez recevoir les fichiers.
2. Ouvrez **Intégrations → Importer depuis un autre cloud**. Dans **Nouvelle importation**, recherchez le service source ou utilisez un filtre de catégorie.
3. Sélectionnez le service. Renseignez les champs de connexion affichés, notamment ceux marqués d’un astérisque. Pour un stockage compatible S3, choisissez d’abord le fournisseur afin d’afficher les champs correspondants.
4. Dans **Dossier à importer**, saisissez un chemin source si nécessaire, par exemple un compartiment et un dossier. Laissez ce champ vide pour commencer à la racine lorsque le service le permet.
5. Sélectionnez **Tester la connexion**. Attendez la liste des fichiers et la confirmation de connexion. Si le test échoue, corrigez les identifiants ou le chemin avant de continuer.
6. Ouvrez un dossier dans la liste pour importer son contenu. Utilisez **Dossier parent** pour revenir en arrière. Vérifiez le chemin affiché au-dessus de la liste avant de continuer.

## Choisir la destination et démarrer

1. À côté de **Importer dans**, sélectionnez le bouton de dossier. La destination par défaut est la **racine de l’espace**. Choisissez le dossier voulu dans cet espace de travail. Si votre accès est limité à un dossier, restez dans la zone autorisée.
2. Vérifiez à nouveau les chemins source et destination. Choisissez un dossier de destination distinct si vous voulez inspecter le résultat avant de le mélanger aux fichiers existants.
3. Sélectionnez **Importer**. Le bouton est disponible après un test de connexion réussi, si le forfait autorise une autre importation.
4. Attendez la confirmation **Importation lancée** et la nouvelle ligne dans **Importations**. Vous pouvez alors fermer la page. Si vous la quittez avant cette confirmation, rien ne garantit que la copie a démarré.

La copie importe le contenu du dossier source sélectionné, y compris ses sous-dossiers. Les fichiers terminés apparaissent dans la destination pendant l’importation. Ouvrir un dossier source pour l’examiner change aussi le dossier à importer. Vérifiez donc le chemin affiché après avoir parcouru la liste.

Consultez [Suivre ou annuler une importation](/integrations/remote-import-monitor) pour vérifier si tous les fichiers sont arrivés. En cas de refus ou d’échec, consultez [Résoudre une importation en échec](/integrations/remote-import-troubleshoot).

## Résultat attendu

La confirmation **Importation lancée** apparaît et la tâche figure dans **Importations** avec la source et la destination choisies. Les fichiers terminés commencent à apparaître dans la destination pendant la copie.

## Guides associés

- [Importer depuis un autre cloud](/integrations/remote-import)
- [Suivre ou annuler une importation](/integrations/remote-import-monitor)
- [Exécuter rclone sur votre ordinateur](/integrations/rclone)
