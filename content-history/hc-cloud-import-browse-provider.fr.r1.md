---
{
  "articleId": "hc-cloud-import-browse-provider",
  "locale": "fr",
  "revision": 1,
  "title": "Parcourez un compte cloud connecté avant d’importer",
  "summary": "Parcourez le fournisseur connecté, interprétez les libellés et la pagination, puis gardez une sélection précise en passant d’un dossier distant à l’autre avant l’importation.",
  "category": "integrations",
  "articleSlug": "cloud-import-browse-provider",
  "status": "published",
  "lastReviewed": "2026-10-29",
  "verification": "Revue locale des sources le 14/10/2026 : apps/web/src/components/cloud-import/provider-picker-dialog.tsx, apps/web/src/components/cloud-import/use-cloud-browser.ts, apps/api/src/pages/api/cloud/browse.ts, apps/api/src/lib/cloud-import/types.ts. Le comportement en production du guide « Parcourez un compte cloud connecté avant d’importer » n’a pas été testé. Cette révision attend sa publication. Nouvelle vérification ciblée des libellés d’importation le 22/10/2026 sur apps/web/src/pages/integrations/google.tsx, apps/web/src/pages/integrations/onedrive.tsx, apps/web/src/pages/integrations/dropbox.tsx et apps/web/src/components/cloud-import/connected-accounts-card.tsx : les pages utilisent un libellé propre au fournisseur, les lignes de compte utilisent Importer. La date lastReviewed de l’article entier reste inchangée.",
  "related": [
    "hc-cloud-import-connect",
    "hc-cloud-import-progress"
  ],
  "keywords": [
    "parcourir un fournisseur d’importation cloud",
    "opérations d’importation cloud",
    "aide dosya",
    "intégration au stockage cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "c224d19c7a289553024a6f70dc1033ec71c10009b31a661dab929b3f409bb048"
}
---
Le sélecteur du fournisseur permet de parcourir Google Drive, OneDrive ou Dropbox en lecture seule. Ouvrir un dossier change ce que vous pouvez examiner. Le cocher sélectionne toute sa sous-arborescence à importer, sans devoir ouvrir chaque enfant.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cloud-import-browse-provider-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cloud-import-browse-provider-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cloud-import-browse-provider-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cloud-import-browse-provider-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/cloud-import-browse-provider-help-workflow-2026-10-14.webp" alt="Processus en quatre étapes : ouvrir Importer des fichiers pour le fournisseur voulu et vérifier le titre, contrôler l’adresse e-mail et le Dossier racine après changement de compte, sélectionner les lignes importables en notant les conversions, puis vérifier le nombre d’éléments sélectionnés et la destination à la racine de l’espace de travail." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Le schéma commence par « Ouvrir Importer des fichiers pour le fournisseur voulu et vérifier le titre » et se termine par « Vérifier le nombre d’éléments sélectionnés et la destination à la racine de l’espace de travail ». <a class="workflow-map-full" href="/screenshots/cloud-import-browse-provider-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cloud-import-browse-provider-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cloud-import-browse-provider-help-workflow-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Étapes

1. Ouvrez la page d’intégration du fournisseur et son bouton d’importation spécifique. Vérifiez le titre attendu : **Importer depuis Google Drive**, **OneDrive** ou **Dropbox**.
2. Si le sélecteur de comptes apparaît, vérifiez son adresse e-mail avant de parcourir. Changer de compte replace le fil d’Ariane sur **Dossier racine** et efface la sélection.
3. Entrez dans un dossier par son nom, puis utilisez le fil d’Ariane vers **Dossier racine** sans perdre les sélections de ce compte.
4. Cochez seulement les lignes voulues. Laissez désactivées les entrées **Importation impossible** et notez l’extension exacte de chaque document marqué **sera importé au format …**.
5. Choisissez **En charger plus** dès qu’il apparaît : la liste actuelle n’est qu’une page du fournisseur. Une page vide chargée affiche **Ce dossier est vide.**
6. Comparez le nombre d’éléments sélectionnés en bas à votre liste de contrôle. Vérifiez **Importation dans racine de l’espace** et gardez la fenêtre ouverte jusqu’à la fin de la vérification.

Un 429 du fournisseur conserve la vue et affiche « Nouvelle tentative automatique dans N s. ». Attendez ce délai au lieu de reconnecter. **Impossible d’afficher le contenu de ce dossier** propose **Réessayer** pour réessayer manuellement. **Vous devez reconnecter ce compte avant de pouvoir importer.** signale le refus du jeton enregistré et exige le parcours **Reconnecter** distinct.

## Résultat attendu

Le fil d’Ariane indique le chemin distant examiné. Chaque ligne cochée appartient à l’adresse e-mail choisie, toutes les pages sont chargées et le nombre en bas correspond aux racines à importer. Un dossier compte pour une racine, même si la découverte développe ensuite ses descendants.

## Guides associés

- [Connectez un compte cloud](/integrations/connect-cloud-account)
- [Suivez une importation](/integrations/import-progress)