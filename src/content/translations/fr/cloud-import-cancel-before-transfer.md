---
{
  "articleId": "hc-cloud-import-cancel-before-transfer",
  "locale": "fr",
  "revision": 1,
  "title": "Annuler une importation cloud avant le transfert",
  "summary": "Quittez le sélecteur du fournisseur avant la création d’une tâche, comprenez ce qu’Annuler efface et vérifiez qu’aucune découverte cloud ni aucun transfert de fichiers n’a commencé.",
  "category": "integrations",
  "articleSlug": "cloud-import-cancel-before-transfer",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Sources examinées localement le 2026-10-14 dans apps/web/src/components/cloud-import/provider-picker-dialog.tsx, apps/web/src/components/cloud-import/use-cloud-browser.ts, apps/web/src/stores/cloud-imports.ts et apps/api/src/pages/api/cloud/imports/index.ts. Le comportement en production d’« Annuler une importation cloud avant le transfert » n’a pas été testé ; cette révision attend sa publication. Correction ciblée de la limite de soumission vérifiée le 2026-10-22 dans apps/web/src/components/cloud-import/provider-picker-dialog.tsx, apps/web/src/stores/cloud-imports.ts et apps/api/src/pages/api/cloud/imports/index.ts : le serveur insère la tâche avant de répondre par un succès et le navigateur affiche la notification de lancement seulement après résolution de la promesse de création. L’absence de confirmation après soumission ne prouve pas l’absence de tâche. Les libellés des boutons d’importation propres aux fournisseurs ont aussi été vérifiés dans les trois pages d’intégration. La date lastReviewed de l’article complet est inchangée.",
  "related": [
    "hc-cloud-import-connect",
    "hc-cloud-import-browse-provider"
  ],
  "keywords": [
    "annuler une importation cloud avant transfert",
    "commandes du fournisseur d’importation cloud",
    "aide dosya",
    "intégration du stockage cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "01c9b53253776c9319cec852b07e60555246f323cdc44b548ec2f576381c8d45"
}
---
Utilisez cette procédure seulement tant que la sélection n’a pas été envoyée depuis **Importer depuis …**. Avant de valider **Importer**, les lignes cochées restent dans l’état du navigateur. Le serveur peut créer une tâche avant que le navigateur reçoive **Importation lancée**. L’absence de notification ne prouve donc pas à elle seule qu’aucune tâche n’existe.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cloud-import-cancel-before-transfer-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cloud-import-cancel-before-transfer-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cloud-import-cancel-before-transfer-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cloud-import-cancel-before-transfer-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/cloud-import-cancel-before-transfer-help-workflow-2026-10-14.webp" alt="Processus en quatre étapes pour annuler avant le transfert : vérifier l’absence de notification Import started et ne pas envoyer la requête ; choisir Cancel sans appuyer sur Import à la fermeture ; rouvrir le sélecteur et vérifier Home et 0 selected ; si Import started est apparu, utiliser l’annulation de tâche active." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Le schéma commence par « Vérifier l’absence de notification Import started et ne pas envoyer la requête de création » et se termine par « Si Import started est apparu, utiliser l’annulation de tâche active ». <a class="workflow-map-full" href="/screenshots/cloud-import-cancel-before-transfer-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cloud-import-cancel-before-transfer-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cloud-import-cancel-before-transfer-help-workflow-2026-10-14-dark.webp">Voir la capture en taille réelle</a>.</figcaption></figure>

## Étapes

1. Vérifiez d’abord que vous n’avez pas validé **Importer** pour cette sélection et qu’aucune requête de lancement n’est en cours. Un bouton actif ou l’absence de notification ne suffit pas à prouver qu’une requête précédente n’a créé aucune tâche.
2. Notez les noms distants à conserver : fermer le sélecteur d’importation cloud efface le fil d’Ariane et les lignes cochées.
3. Choisissez **Annuler** en bas ou fermez la boîte de dialogue. N’appuyez pas sur **Importer** pendant sa fermeture.
4. Rouvrez le sélecteur avec le bouton d’importation propre au fournisseur sur la même page. Vérifiez que le fil d’Ariane commence à **Dossier racine**, avec `Sélection : 0`.
5. Vérifiez la page du fournisseur et la barre latérale Intégrations : aucune ne doit afficher de découverte ou d’importation cloud en cours issue de cette sélection abandonnée.
6. Si vous avez validé **Importer**, vu **Importation lancée** ou doutez de l’acceptation d’une requête, actualisez la page du fournisseur et inspectez les tâches actives et la destination avant de réessayer. Pour une tâche active existante, suivez le guide d’annulation des tâches actives : fermer le sélecteur ne l’annule pas.

Pour une sélection non envoyée, fermer le sélecteur n’appelle pas l’API `/api/cloud/imports` : aucun dossier, fichier, reçu de tâche ni coût de stockage n’est créé. Seul l’état de sélection non envoyé est perdu définitivement : vous devez parcourir et cocher de nouveau les éléments distants. **Annuler** en bas diffère de **Annuler** sur la carte de progression, qui arrête une tâche côté serveur.

## Résultat attendu

Le sélecteur rouvert affiche **Dossier racine**, aucune case cochée et `Sélection : 0`. Aucune nouvelle carte de progression ni notification de fin d’importation cloud n’apparaît. Le compte du fournisseur reste connecté : annuler le brouillon ne déconnecte pas OAuth.

## Guides associés

- [Connecter un compte cloud](/integrations/connect-cloud-account)
- [Parcourir les fichiers du fournisseur](/integrations/cloud-import-browse-provider)
