---
{
  "articleId": "hc-create-folder",
  "locale": "fr",
  "revision": 1,
  "title": "Créer un dossier dans le bon espace de travail",
  "summary": "Créez un dossier ou un chemin imbriqué dans le bon espace de travail dosya, en respectant les limites de nom et les restrictions des emplacements.",
  "category": "files",
  "articleSlug": "create-folder",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification locale de apps/web/src/pages/files.tsx, apps/mobile/src/files/mutations.ts, apps/desktop/src/renderer/pages/FileBrowserPage.tsx, apps/api/src/pages/api/folders/index.ts et packages/shared/src/validation/policy.ts. Le fonctionnement en production n’a pas été testé lors de cette mise à jour. Contrôle ciblé du code source le 2026-10-23 : vérification de handleCreateFolder dans apps/web/src/pages/files.tsx. La réussite actualise la liste sans ouvrir automatiquement le dernier dossier, et l’ajout au groupe utilise son identifiant renvoyé, même pour un chemin imbriqué. Création imbriquée confirmée dans apps/api/src/pages/api/folders/index.ts. Date de vérification initiale de l’article conservée ; aucune action en production.",
  "related": [
    "hc-organize-files",
    "hc-move-rename"
  ],
  "keywords": [
    "créer un dossier",
    "gestion des dossiers",
    "aide dosya",
    "stockage cloud"
  ],
  "sourceRevision": 7,
  "sourceHash": "a53654e2124088e061e5ce60de52fbdab9087e2511b34ee4391278ecdbe667f8"
}
---
**Créer un nouveau dossier** permet de créer un dossier ou plusieurs niveaux imbriqués en une requête. L’espace de travail actif et le dossier courant déterminent où le premier segment manquant est inséré.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/create-folder-workflow-map-2026-10-14.webp" data-light-href="/screenshots/create-folder-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/create-folder-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/create-folder-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/create-folder-workflow-map-2026-10-14.webp" alt="Boîte de création de dossier dosya : chemin imbriqué Projects Q2 Designs sous le fil d’Ariane actuel." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Le champ de création interprète le texte séparé par des barres obliques comme un chemin et n’insère que les segments manquants. <a class="workflow-map-full" href="/screenshots/create-folder-workflow-map-2026-10-14.webp" data-light-href="/screenshots/create-folder-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/create-folder-workflow-map-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Avant de commencer

- Choisissez l’espace de travail prévu et ouvrez le dossier parent. Un membre limité à un dossier qui crée à la racine est redirigé vers le dossier d’ancrage de son adhésion.
- Votre rôle doit inclure `create_folders`. Sinon, **Nouveau dossier** est masqué sur le web et sur mobile, ou l’API renvoie **You don’t have permission to create folders**.
- Le chemin saisi dans son intégralité est limité à 500 caractères. Chaque segment retenu est limité à 100 caractères, ne peut être `.` ou `..`, ni contenir de caractères de contrôle. Les segments vides entre séparateurs sont ignorés.
- `/` et `\` séparent tous deux les niveaux. Par exemple, `Projects/Q2/Designs` crée jusqu’à trois dossiers imbriqués.

## Étapes

1. Dans **Fichiers**, vérifiez le sélecteur d’espace de travail et le fil d’Ariane, puis choisissez **Nouveau dossier**.
2. Dans **Créer un nouveau dossier**, saisissez un nom ou un chemin imbriqué. Le web affiche l’exemple **Par ex. Brand Assets ou Projects/Q2/Designs**.
3. Cliquez sur **Créer** ou appuyez sur Entrée. dosya part du parent courant, réutilise les segments actifs présents et crée chaque segment manquant.
4. Attendez **Dossier créé**. Dans une vue de groupe, la création commence à la racine de l’espace de travail. Le dernier dossier renvoyé rejoint le groupe si la requête distincte qui suit réussit. Un chemin imbriqué peut placer ce dossier plusieurs niveaux sous la racine.
5. Ouvrez le dernier dossier renvoyé et vérifiez son fil d’Ariane. Pour un chemin imbriqué, vérifiez chaque niveau intermédiaire une fois.

<figure class="help-screenshot"><a href="/screenshots/move-file-picker-2026-10-12.webp"><img src="/screenshots/move-file-picker-2026-10-12.webp" alt="Arborescence dosya permettant de vérifier le parent et les niveaux imbriqués après la création du dossier." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>Le fil d’Ariane et l’arborescence confirment l’emplacement du premier segment du chemin et le dernier dossier renvoyé. <a href="/screenshots/move-file-picker-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

Le dernier dossier existe sous le parent demandé. Ouvrez-le en suivant l’arborescence. Les segments existants et leur contenu restent inchangés. Les nouveaux parents contiennent les sous-dossiers demandés ; le dernier dossier nouvellement créé n’a pas encore de fichiers. Répéter la requête pour le même chemin complet peut réussir avec `created_count: 0` et renvoyer le dernier dossier existant sans créer de doublon.

## Dépannage

- **« Chemin trop long, 500 caractères maximum »** Raccourcissez le chemin imbriqué entier, séparateurs compris.
- **« Le nom du dossier « … » est trop long, 100 caractères maximum » ou « Le nom du dossier « … » contient des caractères non valides »** Corrigez le segment indiqué et réessayez.
- **« Parent folder not found. »** Le parent affiché a été supprimé ou n’est plus disponible. Revenez à un emplacement actif du fil d’Ariane et rouvrez la boîte de dialogue.
- **Une demande de mot de passe ou un refus `folder_locked` apparaît.** Déverrouillez la chaîne des parents. Sans déverrouillage valide, aucun contenu ne peut être créé dans un dossier en verrouillage complet.
- **Le dossier existe, mais manque dans un groupe.** La création a réussi même si la requête distincte d’ajout au groupe a échoué. Suivez le chemin créé depuis la racine de l’espace de travail jusqu’au dernier dossier renvoyé, puis ajoutez-le à nouveau au groupe.

## Guides associés

- [Organiser les fichiers](/files/organize-files)
- [Déplacer et renommer des fichiers](/files/move-and-rename)
