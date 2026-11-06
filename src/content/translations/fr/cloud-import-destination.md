---
{
  "articleId": "hc-cloud-import-destination",
  "locale": "fr",
  "revision": 1,
  "title": "Choisissez une destination d’importation cloud",
  "summary": "Vérifiez la destination des importations dans la version actuelle, choisissez d’abord l’espace de travail actif et confirmez sa racine avant le transfert.",
  "category": "integrations",
  "articleSlug": "import-destination",
  "status": "published",
  "lastReviewed": "2026-10-29",
  "verification": "Revue locale des sources le 14/10/2026 : apps/web/src/pages/integrations/google.tsx, apps/web/src/pages/integrations/onedrive.tsx, apps/web/src/pages/integrations/dropbox.tsx, apps/web/src/components/cloud-import/provider-picker-dialog.tsx, apps/api/src/pages/api/cloud/imports/index.ts. Le comportement en production du guide « Choisissez une destination d’importation cloud » n’a pas été testé. Cette révision attend sa publication.",
  "related": [
    "hc-cloud-import-connect",
    "hc-cloud-import-progress",
    "hc-import-google-drive",
    "hc-organize-files"
  ],
  "keywords": [
    "destination d’importation",
    "dossier d’importation cloud",
    "sélection de fichiers à importer",
    "destination Google Drive",
    "destination OneDrive",
    "destination Dropbox",
    "intégration au stockage cloud",
    "aide dosya"
  ],
  "sourceRevision": 5,
  "sourceHash": "3305fdca181d23a54c24fccf72e766fbba780d7310bd44a8d5bb77591525d79d"
}
---
Les pages publiées Google Drive, OneDrive et Dropbox transmettent actuellement `destFolderId=null`. Le sélecteur importe donc à la racine de l’espace de travail actif. Le libellé en bas fait foi pour la destination : **Importation dans racine de l’espace**.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/import-destination-help-workflow-2026-10-14.webp" data-light-href="/screenshots/import-destination-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/import-destination-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/import-destination-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/import-destination-help-workflow-2026-10-14.webp" alt="Processus en quatre étapes : choisir l’espace de travail dosya destinataire avant l’importation cloud, vérifier l’appartenance à cet espace de travail et le droit d’importer, exiger la destination à la racine dans le sélecteur, puis, une fois l’importation terminée, retrouver l’élément racine importé dans l’espace de travail actif." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Le schéma commence par « Choisir l’espace de travail dosya destinataire avant d’ouvrir l’importation cloud » et se termine par « Après la fin, retrouver l’élément racine importé dans l’espace de travail actif ». <a class="workflow-map-full" href="/screenshots/import-destination-help-workflow-2026-10-14.webp" data-light-href="/screenshots/import-destination-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/import-destination-help-workflow-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Étapes

1. Dans dosya, choisissez l’espace de travail qui recevra les fichiers avant d’ouvrir la page du fournisseur.
2. Vérifiez que votre rôle peut y importer. L’API refuse un non-membre avec **Not a member of this workspace** et un rôle restreint avec **No upload permission**.
3. Choisissez **Importer** pour le compte, sélectionnez un fichier ou dossier vérifié et lisez le pied de fenêtre avant l’envoi.
4. Exigez le nombre voulu suivi de **Importation dans racine de l’espace**. Arrêtez-vous si vous attendiez un choix de sous-dossier.
5. Choisissez **Importer** et attendez **Importation lancée**. Le lancement fixe l’espace de travail et la racine comme destination (valeur nulle) sur la tâche.
6. Après la fin, ouvrez la racine de l’espace de travail actif et retrouvez le fichier de premier niveau ou le dossier sélectionné.

Le composant de fenêtre accepte un identifiant de dossier et l’API vérifie que cette destination existe et n’est pas supprimée, mais aucune page fournisseur publiée n’en fournit. Ne promettez pas une cible imbriquée sur la base d’une capacité seulement testée du composant. Choisir un dossier distant crée ou réutilise ce dossier à la racine de l’espace de travail et place ses descendants en dessous.

## Résultat attendu

L’importation apparaît à la racine de l’espace de travail actif. Un fichier distant sélectionné y arrive directement. Un dossier distant sélectionné apparaît au premier niveau, avec une sous-arborescence découverte en arrière-plan.

## Guides associés

- [Connectez un compte cloud](/integrations/connect-cloud-account)
- [Suivez une importation cloud](/integrations/import-progress)
- [Importez depuis Google Drive](/integrations/google-drive)
- [Organisez les fichiers après l’importation](/files/organize-files)