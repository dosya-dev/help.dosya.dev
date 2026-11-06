---
{
  "articleId": "hc-move-folder",
  "locale": "fr",
  "revision": 1,
  "title": "Déplacer un dossier et son contenu",
  "summary": "Déplacez un dossier dosya et son arborescence sans copier les données. Résolvez les refus liés aux droits, au verrouillage de sauvegarde, au nom, à l’emplacement ou à un cycle.",
  "category": "files",
  "articleSlug": "move-folder",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification locale de apps/web/src/pages/files.tsx, apps/mobile/app/pick-destination.tsx, apps/desktop/src/renderer/pages/FileBrowserPage.tsx, apps/api/src/pages/api/folders/[id]/move.ts et apps/api/src/pages/api/folders/[id]/move.conflict.unit.test.ts. Le fonctionnement en production n’a pas été testé lors de cette mise à jour de la documentation.",
  "related": [
    "hc-organize-files",
    "hc-move-rename"
  ],
  "keywords": [
    "déplacer un dossier",
    "gestion des dossiers",
    "aide dosya",
    "stockage cloud",
    "gestion des fichiers"
  ],
  "sourceRevision": 6,
  "sourceHash": "00e804a57807032ce94577f46b3a268331ef2aadc14399b318fe23130d811bfc"
}
---
Déplacer un dossier transfère toute son arborescence active sous un nouveau parent, dans le même espace de travail. Cela n’importe, ne duplique et ne rechiffre aucun fichier sous ce dossier.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/move-folder-workflow-map-2026-10-14.webp" data-light-href="/screenshots/move-folder-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/move-folder-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/move-folder-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/move-folder-workflow-map-2026-10-14.webp" alt="Processus de déplacement de dossier dosya : fil d’Ariane source, choix de destination, vérification des cycles et chemin actualisé." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>La destination devient le nouveau parent du dossier racine déplacé. Tous ses fichiers et dossiers imbriqués restent rattachés à lui. <a class="workflow-map-full" href="/screenshots/move-folder-workflow-map-2026-10-14.webp" data-light-href="/screenshots/move-folder-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/move-folder-workflow-map-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Avant de commencer

- Utilisez un rôle avec `rename_folders`. dosya utilise ce droit pour déplacer des dossiers dans l’arborescence.
- Pour un membre limité à un dossier, l’API exige une source dans l’arborescence attribuée. Elle vérifie seulement que la destination est un dossier actif et visible du même espace de travail. Le sélecteur dosya peut restreindre ses choix, mais la route de déplacement n’applique pas à la destination le contrôle limitant la source à cette arborescence.
- Une sauvegarde WordPress verrouillée ne peut être déplacée ni renommée. Aucun autre dossier ne peut être déplacé dans son arborescence protégée.
- Cherchez un dossier de même nom sous le parent de destination. Déplacer ne fusionne jamais deux arborescences.

## Étapes

1. Dans **Fichiers**, ouvrez le menu du dossier source et choisissez **Déplacer vers…** sur le web ou l’ordinateur. Sur mobile, l’action est **Déplacer vers…**.
2. Dans **Déplacer vers un dossier** ou **Déplacer vers…**, accédez au nouveau parent. Laissez le sélecteur au premier niveau pour déplacer le dossier à la racine de l’espace de travail.
3. Vérifiez que la destination indiquée par le fil d’Ariane n’est pas à l’intérieur du dossier source.
4. Choisissez **Déplacer** ou **Déplacer ici** et attendez **Déplacé** ou **Déplacement réussi**.
5. Actualisez le parent source et vérifiez que le dossier a quitté ce niveau.
6. Ouvrez la destination, examinez le nouveau fil d’Ariane et vérifiez des fichiers et sous-dossiers imbriqués représentatifs.

<figure class="help-screenshot"><a href="/screenshots/move-file-picker-2026-10-12.webp"><img src="/screenshots/move-file-picker-2026-10-12.webp" alt="Sélecteur de destination dosya pour choisir un parent actif où déplacer toute une sous-arborescence de dossiers." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>Choisissez le parent devant contenir le dossier racine déplacé. Inutile de sélectionner ses enfants séparément. <a href="/screenshots/move-file-picker-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

Le dossier garde son identifiant et son nom stocké. Tous les liens avec ses descendants restent intacts. Le stockage de l’espace de travail ne change pas. Dans les clients fondés sur les chemins, l’ancien chemin disparaît et le nouveau apparaît à la prochaine actualisation de la liste ou de l’état de synchronisation.

## Dépannage

- **« You don’t have permission to move folders. »** Demandez `rename_folders` à un administrateur ou faites effectuer le déplacement par un membre autorisé.
- **« Destination folder not found. »** La destination a été supprimée, est masquée pour votre rôle, appartient à un autre espace de travail ou est périmée dans le sélecteur. Actualisez et choisissez une destination visible.
- **« Folder is already here. »** Le parent choisi est déjà le parent actuel. Annulez sans réessayer.
- **« Cannot move a folder into itself » ou « Cannot move a folder into its own subfolder. »** Remontez dans l’arborescence ou choisissez une autre branche. Aucune partie de l’arborescence n’a été modifiée.
- **« A folder with this name already exists in the target folder. »** Renommez d’abord l’un des deux dossiers. dosya garde les arborescences séparées et n’écrase rien.
- **L’ancien chemin reste dans un client monté.** Actualisez la liste de dossiers du client. L’API invalide les caches de chemins web, de synchronisation, WebDAV et S3, mais le client peut encore afficher brièvement sa propre vue en cache.

## Guides associés

- [Organiser les fichiers](/files/organize-files)
- [Déplacer et renommer des fichiers](/files/move-and-rename)
