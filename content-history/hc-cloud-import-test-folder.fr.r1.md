---
{
  "articleId": "hc-cloud-import-test-folder",
  "locale": "fr",
  "revision": 1,
  "title": "Tester l’importation d’un dossier du fournisseur",
  "summary": "Testez l’importation d’un dossier du fournisseur à faible risque : découverte récursive, conversion, droits et règles de destination, avant un transfert plus vaste.",
  "category": "integrations",
  "articleSlug": "cloud-import-test-folder",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Sources examinées localement le 2026-10-14 dans apps/web/src/components/cloud-import/provider-picker-dialog.tsx, apps/api/src/lib/cloud-import/discover.ts, apps/api/src/lib/cloud-import/discover-d1.ts et apps/api/src/lib/cloud-import/transfer.ts. Le comportement en production d’« Tester l’importation d’un dossier du fournisseur » n’a pas été testé ; cette révision attend sa publication.",
  "related": [
    "hc-cloud-import-connect",
    "hc-cloud-import-browse-provider"
  ],
  "keywords": [
    "dossier de test d’importation cloud",
    "commandes du fournisseur d’importation cloud",
    "aide dosya",
    "intégration du stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "b8de872ee1b772b52d24a329979fcae1d6549c8442a2b8b26e6dc202bf949a9b"
}
---
Un dossier de test utile contient quelques petits fichiers ordinaires, un sous-dossier et, si pertinent, un document natif du fournisseur. Les importations actuellement proposées ciblent la racine de l’espace de travail actif : donnez un nom unique au dossier de test.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cloud-import-test-folder-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cloud-import-test-folder-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cloud-import-test-folder-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cloud-import-test-folder-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/cloud-import-test-folder-help-workflow-2026-10-14.webp" alt="Processus en quatre étapes pour tester l’importation d’un dossier : choisir un petit dossier non confidentiel au nombre d’éléments connu ; choisir l’espace cible et vérifier le droit d’importer ; sélectionner le dossier racine, vérifier 1 élément sélectionné et la racine de l’espace ; parcourir la copie dosya et ouvrir des fichiers représentatifs avant d’importer davantage." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Le schéma commence par « Choisir un petit dossier non confidentiel du fournisseur avec un nombre d’éléments connu » et se termine par « Parcourir la copie dosya et ouvrir des fichiers représentatifs avant d’importer davantage ». <a class="workflow-map-full" href="/screenshots/cloud-import-test-folder-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cloud-import-test-folder-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cloud-import-test-folder-help-workflow-2026-10-14-dark.webp">Voir la capture en taille réelle</a>.</figcaption></figure>

## Étapes

1. Créez ou choisissez chez le fournisseur un dossier non confidentiel au nom unique et au nombre d’enfants connu. Gardez un total assez petit pour le vérifier manuellement.
2. Dans dosya, choisissez l’espace de travail voulu et vérifiez que votre rôle a le droit `upload_files` requis par les tâches d’importation cloud.
3. Ouvrez le compte du fournisseur correspondant, inspectez le dossier de test et notez chaque libellé de conversion ou ligne **Importation impossible**.
4. Revenez au parent, sélectionnez le dossier de test lui-même, vérifiez `Sélection : 1 · Importation dans racine de l’espace`, puis choisissez **Importer**.
5. Suivez la découverte jusqu’au passage de **Préparation de l’importation** au transfert, puis conservez les totaux des éléments terminés, ignorés et en échec de la notification finale.
6. Ouvrez le nouveau dossier à la racine dans dosya, parcourez la branche imbriquée, puis téléchargez ou prévisualisez chaque fichier représentatif avant d’importer davantage.

La découverte récursive conserve la hiérarchie distante en créant ou réutilisant les dossiers de même nom. Les objets non pris en charge sont ignorés ; les documents natifs exportés reçoivent l’extension Office ou PDF affichée. Les règles d’extension, de taille par fichier et de stockage disponible de l’espace de travail s’appliquent à chaque fichier découvert.

## Résultat attendu

Le dossier de test au nom unique apparaît à la racine de l’espace de travail actif. Sa hiérarchie imbriquée est intacte et chaque échantillon pris en charge s’ouvre. La cause de chaque exclusion ou échec est expliquée avant une importation plus vaste.

## Guides associés

- [Connecter un compte cloud](/integrations/connect-cloud-account)
- [Parcourir les fichiers du fournisseur](/integrations/cloud-import-browse-provider)
