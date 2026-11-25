---
{
  "articleId": "hc-cloud-import-troubleshoot",
  "locale": "fr",
  "revision": 3,
  "title": "Résoudre un problème d’importation cloud",
  "summary": "Identifiez la cause d’un échec d’importation cloud à l’aide d’un élément pris en charge, de la destination exacte et du bilan de la tâche, puis gérez sans risque la reconnexion, le quota ou une importation partielle.",
  "category": "troubleshooting",
  "articleSlug": "cloud-imports",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Sources examinées localement le 2026-10-14 dans apps/web/src/components/cloud-import/provider-picker-dialog.tsx, apps/web/src/components/cloud-import/use-cloud-browser.ts, apps/web/src/components/cloud-import/import-progress-card.tsx, apps/web/src/stores/cloud-imports.ts, apps/web/src/lib/cloud-import-toasts.ts, apps/api/src/pages/api/cloud/imports/index.ts, apps/api/src/pages/api/cloud/imports/[id]/index.ts, apps/api/src/pages/api/cloud/imports/[id]/cancel.ts, apps/api/src/lib/cloud-import/transfer.ts et apps/api/src/lib/cloud-import/sweep.ts. Le comportement en production de « Résoudre un problème d’importation cloud » n’a pas été testé ; cette révision attend sa publication.",
  "related": [
    "hc-cloud-import-connect",
    "hc-cloud-import-destination",
    "hc-cloud-import-progress",
    "hc-storage-usage"
  ],
  "keywords": [
    "importation cloud échouée",
    "erreur d’importation Google Drive",
    "erreur d’importation OneDrive",
    "erreur d’importation Dropbox",
    "importation partielle",
    "dépannage d’importation",
    "dépannage du stockage cloud",
    "aide dosya"
  ],
  "sourceRevision": 5,
  "sourceHash": "e325398a238fc93f2916c83952976a3a4b4b8f583d551acba0678995763cb5da"
}
---
L’importation cloud sépare la navigation chez le fournisseur, l’autorisation de destination, la découverte et le transfert. Testez un élément pris en charge pour repérer l’étape en échec.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cloud-imports-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cloud-imports-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cloud-imports-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cloud-imports-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/cloud-imports-help-workflow-2026-10-14.webp" alt="Quatre panneaux montrent la vérification du compte fournisseur et de la destination, le suivi des compteurs de la tâche active et une reprise limitée à une sélection ciblée de sources." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Utilisez une importation contrôlée, les compteurs de sa carte active et sa notification finale pour isoler un échec lié au compte, à la destination, au quota ou au transfert. <a class="workflow-map-full" href="/screenshots/cloud-imports-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cloud-imports-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cloud-imports-help-workflow-2026-10-14-dark.webp">Voir la capture en taille réelle</a>.</figcaption></figure>

## Étapes

1. Ouvrez l’importation Google Drive, OneDrive ou Dropbox et vérifiez l’adresse e-mail du compte connecté. Utilisez **Connecter un compte** si le message **Aucun compte connecté pour le moment.** apparaît ou **Reconnecter** seulement si le sélecteur demande une reconnexion du compte.
2. Dans **Dossier racine**, sélectionnez un fichier ordinaire pris en charge. Les lignes **Importation impossible** sont désactivées ; un document natif peut indiquer **sera importé au format `.ext`**. Si la fréquence des requêtes de navigation est limitée, le sélecteur affiche un compte à rebours et réessaie automatiquement.
3. Avant de sélectionner **Importer**, lisez `Sélection : <count> · Importation dans <destination>` en bas. La destination est choisie en dehors du navigateur du fournisseur et exige l’appartenance à l’espace de travail ainsi que `upload_files`.
4. Lancez le test. Suivez l’instruction **Select at least one file or folder** et respectez la limite de 500 racines sélectionnées. Si aucune tâche n’est créée, conservez le message **Impossible de lancer l’importation** ainsi que le message API exact qui l’accompagne.
5. Suivez la carte de la tâche active, dont le statut est vérifié toutes les cinq secondes, de **Préparation de l’importation** à **Fichiers en cours d’importation : X sur Y**. Une fois la tâche terminée, elle disparaît : **Importation terminée** donne les nombres d’éléments terminés, ignorés et en échec ; **Importation impossible** affiche l’erreur de tâche ; **Importation annulée** identifie le fournisseur ou le compte source. Si aucun délai valide n’est fourni, le compte à rebours de limitation du sélecteur vaut 30 secondes.
6. Vérifiez les fichiers dont l’importation dans dosya est terminée avant de retirer les originaux du fournisseur. Si la notification finale indique des échecs ou des éléments ignorés, créez une sélection ciblée à partir de votre inventaire source : l’interface web n’affiche pas leurs noms figurant dans la réponse détaillée de la tâche.

<figure class="help-screenshot"><a href="/screenshots/import-google-picker-selected-2026-10-11.webp"><img src="/screenshots/import-google-picker-selected-2026-10-11.webp" alt="Sélecteur Google Drive avec une sélection contrôlée et la destination dosya indiquée en bas." width="1429" height="799" loading="lazy" decoding="async" /></a><figcaption>Le bas du sélecteur confirme le nombre d’éléments sélectionnés et la destination avant la création de la tâche d’importation. <a href="/screenshots/import-google-picker-selected-2026-10-11.webp">Voir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

Le fichier de test arrive à la destination indiquée, ou la tâche précise le résultat : reconnexion, type non pris en charge, appartenance, **No upload permission**, **Destination folder not found**, quota ou transfert.

Importation par blocs de 10 Mio, flux tampon plafonné à 32 Mio : trois tentatives par élément. La limite de fréquence des requêtes du fournisseur n’en consomme aucune. Les tâches terminées peuvent signaler des éléments en échec ou ignorés.

L’annulation marque comme ignoré le travail en attente ou en cours et abandonne l’état multipart actif. Les fichiers déjà terminés restent. Une tâche à l’état final refuse l’annulation avec **Job is already `<status>`**. Annuler ne retire pas les fichiers importés.

## Guides associés

- [Connecter un compte cloud](/integrations/connect-cloud-account)
- [Choisir une destination d’importation](/integrations/import-destination)
- [Suivre et vérifier une importation](/integrations/import-progress)
- [Comprendre l’utilisation du stockage](/uploading/storage-usage)
