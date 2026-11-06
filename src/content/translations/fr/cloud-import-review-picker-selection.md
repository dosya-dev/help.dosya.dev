---
{
  "articleId": "hc-cloud-import-review-picker-selection",
  "locale": "fr",
  "revision": 1,
  "title": "Vérifiez la sélection d’une importation cloud",
  "summary": "Vérifiez chaque racine d’importation sélectionnée avant l’envoi, tenez compte des pages et des exports, sans présumer qu’un dossier coché affiche tous ses descendants.",
  "category": "integrations",
  "articleSlug": "cloud-import-review-picker-selection",
  "status": "published",
  "lastReviewed": "2026-10-29",
  "verification": "Revue locale des sources le 14/10/2026 : apps/web/src/components/cloud-import/provider-picker-dialog.tsx, apps/web/src/components/cloud-import/use-cloud-browser.ts, apps/api/src/pages/api/cloud/imports/index.ts, apps/api/src/lib/cloud-import/discover.ts. Le comportement en production du guide « Vérifiez la sélection d’une importation cloud » n’a pas été testé. Cette révision attend sa publication.",
  "related": [
    "hc-cloud-import-connect",
    "hc-cloud-import-browse-provider"
  ],
  "keywords": [
    "vérification de sélection d’importation cloud",
    "contrôles du fournisseur d’importation cloud",
    "aide dosya",
    "intégration au stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "de9fb5924b335e604f63d49c7aa3abd53956eb25bd4e766b19a356bdfd985269"
}
---
Le sélecteur garde les racines cochées pendant la navigation dans un compte, mais n’affiche pas au préalable le contenu d’un dossier coché. La découverte récursive commence seulement au lancement de l’importation. Examinez manuellement le contenu des dossiers si le périmètre importe.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cloud-import-review-picker-selection-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cloud-import-review-picker-selection-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cloud-import-review-picker-selection-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cloud-import-review-picker-selection-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/cloud-import-review-picker-selection-help-workflow-2026-10-14.webp" alt="Processus en quatre étapes : vérifier l’adresse e-mail et partir du Dossier racine, charger toutes les pages en notant les lignes incompatibles et les conversions, décocher les éléments sélectionnés par erreur et vérifier la mise à jour immédiate du nombre d’éléments sélectionnés, puis importer si le compte, les racines et la destination à la racine de l’espace de travail concordent." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Le schéma commence par « Vérifier l’adresse e-mail du fournisseur et partir du Dossier racine » et se termine par « Importer seulement si l’adresse e-mail, les racines et la destination à la racine de l’espace de travail concordent ». <a class="workflow-map-full" href="/screenshots/cloud-import-review-picker-selection-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cloud-import-review-picker-selection-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cloud-import-review-picker-selection-help-workflow-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Étapes

1. Vérifiez l’adresse e-mail au-dessus du navigateur et partez de **Dossier racine** dans le fil d’Ariane pour une vérification prévisible.
2. Visitez chaque dossier envisagé, chargez toutes les pages avec **En charger plus** et notez les lignes incompatibles ou les extensions d’export des documents natifs.
3. Revenez par le fil d’Ariane de l’importation cloud et cochez la racine du dossier voulu. Cette seule case inclut toute son arborescence descendante.
4. Décochez chaque fichier ou dossier sélectionné par erreur et vérifiez la mise à jour immédiate du compteur en bas.
5. Comparez ce nombre à votre liste de racines et exigez la mention **Importation dans racine de l’espace**.
6. Choisissez **Importer** seulement si l’adresse e-mail source, les racines cochées et la destination concordent. Sinon, utilisez **Annuler** et recommencez à zéro.

Le service accepte au plus 500 racines sélectionnées par requête et refuse une sélection vide avec **Select at least one file or folder**. Cette limite ne plafonne pas les descendants des dossiers cochés. Rouvrir la fenêtre ou changer de compte fournisseur efface la navigation et la sélection.

## Résultat attendu

Les racines envoyées sont exactement celles de la liste de contrôle. Les conversions des documents natifs sont prévues et aucun dossier récursif ne cache une zone omise lors de la vérification. La notification de lancement identifie le compte utilisé.

## Guides associés

- [Connectez un compte cloud](/integrations/connect-cloud-account)
- [Parcourez les fichiers du fournisseur](/integrations/cloud-import-browse-provider)