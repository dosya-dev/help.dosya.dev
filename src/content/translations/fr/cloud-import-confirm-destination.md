---
{
  "articleId": "hc-cloud-import-confirm-destination",
  "locale": "fr",
  "revision": 1,
  "title": "Choisissez la destination d’importation cloud en connaissance de cause",
  "summary": "Confirmez l’espace de travail actif et la destination à sa racine avant l’importation, puis vérifiez chaque racine sélectionnée dans Fichiers de dosya.",
  "category": "integrations",
  "articleSlug": "cloud-import-confirm-destination",
  "status": "published",
  "lastReviewed": "2026-10-29",
  "verification": "Revue locale des sources le 14/10/2026 : apps/web/src/pages/integrations/google.tsx, apps/web/src/pages/integrations/onedrive.tsx, apps/web/src/pages/integrations/dropbox.tsx, apps/web/src/components/cloud-import/provider-picker-dialog.tsx et apps/api/src/pages/api/cloud/imports/index.ts. Aucune destination en production n’a été modifiée.",
  "related": [
    "hc-cloud-import-connect",
    "hc-cloud-import-browse-provider"
  ],
  "keywords": [
    "destination d’importation cloud",
    "importation à la racine de l’espace de travail",
    "dossier de migration du stockage cloud",
    "espace de travail dosya actif"
  ],
  "sourceRevision": 5,
  "sourceHash": "7f3093c51253549a8ded6260ef4db74443e0882e3685c1156d540cb0553956d9"
}
---
Les pages publiées d’intégration Google Drive, OneDrive et Dropbox importent à la **racine de l’espace de travail dosya actif**. Leur sélecteur ne propose pas de choix de dossier de destination dosya. Son fil d’Ariane parcourt le compte du fournisseur, sans choisir un dossier dosya.

<figure class="help-screenshot"><a href="/screenshots/cloud-import-confirm-destination-help-workflow-2026-10-14.webp"><img src="/screenshots/cloud-import-confirm-destination-help-workflow-2026-10-14.webp" alt="Vérification de destination : espace de travail dosya actif, sélection du fournisseur et pied du sélecteur confirmant l’importation à la racine." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Choisissez la destination en changeant d’espace de travail actif avant d’ouvrir le sélecteur, puis lisez la destination racine indiquée en bas. <a href="/screenshots/cloud-import-confirm-destination-help-workflow-2026-10-14.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Avant de commencer

Vous devez être membre de l’espace de travail de destination et avoir le droit d’importer des fichiers. La requête de lancement renvoie **Not a member of this workspace** si vous n’êtes pas membre et **No upload permission** si le rôle ne permet pas d’ajouter des fichiers.

Nettoyez ou renommez les dossiers actifs de destination qui fusionneraient involontairement avec les racines choisies. L’importateur réutilise un dossier de même nom sous le même parent. Il ne crée pas d’instantané de migration isolé pour chaque tâche.

## Étapes

1. Avec le sélecteur d’espace de travail dosya, choisissez la destination avant d’ouvrir l’intégration.
2. Ouvrez **Intégrations**, choisissez Google Drive, OneDrive ou Dropbox, puis **Importer** pour le compte connecté voulu.
3. Parcourez l’arborescence du fournisseur. Si plusieurs comptes sont connectés, vérifiez l’adresse e-mail avant de cocher quoi que ce soit.
4. Sélectionnez les fichiers et racines de dossiers nécessaires. Un dossier coché inclut toute sa sous-arborescence, même non développée dans la fenêtre.
5. Lisez le pied de fenêtre avant l’envoi. Il doit indiquer **Sélection : N · Importation dans racine de l’espace**. `N` compte les racines cochées, pas les fichiers finaux.
6. Sélectionnez **Importer**. Le bouton affiche **Démarrage…** pendant l’envoi. dosya affiche ensuite **Importation lancée** avec **Depuis account@example.com** si le compte est connu.
7. Après **Importation terminée**, revenez dans **Fichiers** et examinez la racine de l’espace de travail. Les fichiers sélectionnés directement y figurent. Chaque dossier coché correspond à une racine nommée, mais un dossier actif existant de même nom peut être réutilisé.

<figure class="help-screenshot"><a href="/screenshots/import-google-picker-selected-2026-10-11.webp"><img src="/screenshots/import-google-picker-selected-2026-10-11.webp" alt="Sélecteur Google Drive avec sources cochées et pied indiquant la destination à la racine de l’espace de travail dosya." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Le fil d’Ariane du fournisseur indique la source. Le pied du sélecteur indique la destination dosya actuelle. <a href="/screenshots/import-google-picker-selected-2026-10-11.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Si vous avez besoin d’un sous-dossier de destination

Ne déduisez pas un chemin dosya du fil d’Ariane du fournisseur. La page d’intégration fournit `racine de l’espace` comme destination, sans sélecteur de sous-dossier publié dans ce parcours. Importez un ensemble maîtrisé dans le bon espace de travail, vérifiez que l’importation est terminée, puis déplacez les fichiers livrés et les dossiers racines dans **Fichiers** avec vos droits de déplacement habituels.

Le lancement enregistre l’espace de travail et la destination de la tâche. Changer ensuite d’espace de travail affiché ne redirige pas l’importation en cours. Revenez à l’espace de travail initial pour la suivre et la vérifier.

## Dépannage

- **Impossible de lancer l’importation** suivi de **No upload permission** exige un changement de rôle. Reconnecter le fournisseur ne change pas les droits dosya.
- **Destination folder not found** concerne les appels qui transmettent un identifiant de dossier à l’API d’importation. Les pages actuelles n’en transmettent pas et utilisent la racine.
- **Vous devez reconnecter ce compte avant de pouvoir importer.** signale une autorisation fournisseur périmée. Sélectionnez **Reconnecter**, suivez le parcours du fournisseur et rouvrez le sélecteur.
- La bannière de limite de fréquence des requêtes indique **Nouvelle tentative automatique dans N s.** Attendez ce décompte au lieu de créer des tâches en doublon.

Déplacer le contenu importé ensuite est une modification cloud distincte. Vérifiez l’arborescence déplacée avant de supprimer tout doublon à la source ou à la destination. L’importation lit le fournisseur et ne supprime pas ses données.

## Résultat attendu

Le compte fournisseur choisi importe à la racine de l’espace de travail actif lors de l’envoi. Fichiers de dosya affiche les sélections directes à la racine et chaque dossier fournisseur sous sa racine locale nommée, avec réutilisation volontaire d’une racine existante de même nom le cas échéant.

## Guides associés

- [Connectez un compte cloud](/integrations/connect-cloud-account)
- [Parcourez les fichiers du fournisseur](/integrations/cloud-import-browse-provider)