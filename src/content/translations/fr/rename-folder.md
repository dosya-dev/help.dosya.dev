---
{
  "articleId": "hc-rename-folder",
  "locale": "fr",
  "revision": 1,
  "title": "Renommer un dossier sans perdre son contenu",
  "summary": "Renommez un dossier dosya sans déplacer ni réimporter son contenu. Respectez les limites de nom et résolvez les conflits de nom ou d’autorisation.",
  "category": "files",
  "articleSlug": "rename-folder",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification locale de apps/web/src/pages/files.tsx, apps/mobile/src/files/mutations.ts, apps/desktop/src/renderer/pages/FileBrowserPage.tsx, apps/api/src/pages/api/folders/[id]/rename.ts, packages/shared/src/validation/policy.ts et des tests de conflits de renommage. Le fonctionnement en production n’a pas été testé lors de cette mise à jour de la documentation.",
  "related": [
    "hc-organize-files",
    "hc-move-rename"
  ],
  "keywords": [
    "renommer un dossier",
    "gestion des dossiers",
    "aide dosya",
    "stockage cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "47f2ec9de66b02a2d2d2779163851f64e174d1844004d321e8529a5292b7c4da"
}
---
Renommer change le nom d’un dossier sous son parent actuel. Son identifiant, ses descendants, les octets de ses fichiers et le stockage utilisé dans l’espace de travail restent identiques.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/rename-folder-workflow-map-2026-10-14.webp" data-light-href="/screenshots/rename-folder-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/rename-folder-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/rename-folder-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/rename-folder-workflow-map-2026-10-14.webp" alt="Boîte de renommage dosya : changement du nom d’un dossier sans modifier son parent ni son arborescence." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Le renommage inscrit un nouveau nom dans le même enregistrement de dossier et actualise les listes fondées sur le chemin de son parent. <a class="workflow-map-full" href="/screenshots/rename-folder-workflow-map-2026-10-14.webp" data-light-href="/screenshots/rename-folder-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/rename-folder-workflow-map-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Avant de commencer

- Le rôle actuel doit inclure `rename_folders`. Sans ce droit, les applications web, mobile et sur ordinateur masquent **Renommer**.
- Un nom de dossier est un segment de chemin de 1 à 100 caractères après retrait des espaces aux extrémités. `/`, `\`, les caractères de contrôle, `.` et `..` sont interdits.
- Vérifiez qu’aucun dossier actif de même nom n’existe sous le parent actuel. Le serveur refuse les conflits au lieu de fusionner les dossiers.
- Un dossier dans une sauvegarde WordPress verrouillée ou contenant une relation de sauvegarde protégée ne peut être renommé tant que le verrou de sauvegarde ne le permet pas.

## Étapes

1. Ouvrez le menu contextuel ou d’actions du dossier et choisissez **Renommer**.
2. Dans la boîte **Renommer**, remplacez le nom. Ne saisissez pas de chemin imbriqué. Pour changer de parent, utilisez **Déplacer vers…**.
3. Cliquez sur **Renommer** ou appuyez sur Entrée.
4. Attendez **Renommé** ou **Le dossier a été renommé.**
5. Actualisez le parent actuel et ouvrez le dossier renommé.
6. Examinez son fil d’Ariane et un fichier imbriqué pour vérifier que l’arborescence reste accessible.

<figure class="help-screenshot"><a href="/screenshots/move-file-picker-2026-10-12.webp"><img src="/screenshots/move-file-picker-2026-10-12.webp" alt="Arborescence dosya montrant le dossier renommé sous le même parent." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>Le dossier renommé reste au même niveau de l’arborescence. Seul son segment de chemin change pour la synchronisation et les clients de protocoles. <a href="/screenshots/move-file-picker-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

Le même identifiant de dossier apparaît sous le même parent avec le nouveau nom. Les sous-dossiers et fichiers ne sont pas réécrits. Le partage par identifiant reste lié au même dossier. L’ancien chemin doit être actualisé pour WebDAV, S3, la synchronisation sur ordinateur ou les signets locaux qui l’utilisent.

## Dépannage

- **« Saisissez un nom »** Saisissez au moins un caractère autre qu’une espace.
- **« Le nom dépasse 100 caractères. »** Raccourcissez le nom du dossier. La limite s’applique après retrait des espaces aux extrémités.
- **« Le nom contient des caractères non valides »** Retirez les séparateurs, les caractères de contrôle ou les valeurs `.` ou `..` occupant tout le nom.
- **« A folder with this name already exists in this folder. »** Choisissez un nom unique parmi les dossiers du même parent. Le refus laisse le nom et le contenu d’origine inchangés.
- **« You don’t have permission to rename folders. »** Demandez le droit `rename_folders` à un administrateur de l’espace de travail.
- **L’ancien nom reste affiché sur un autre appareil.** Actualisez le dossier ou attendez le prochain état de synchronisation du client. Ne créez pas un second dossier tant que la liste affichée est périmée.

## Guides associés

- [Organiser les fichiers](/files/organize-files)
- [Déplacer et renommer des fichiers](/files/move-and-rename)
