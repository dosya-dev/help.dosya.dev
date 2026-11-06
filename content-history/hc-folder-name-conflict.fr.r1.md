---
{
  "articleId": "hc-folder-name-conflict",
  "locale": "fr",
  "revision": 1,
  "title": "Résoudre un conflit de nom de dossier",
  "summary": "Résolvez les conflits de nom à la création, au renommage, au déplacement ou à la restauration d’un dossier. Comprenez les suffixes automatiques de restauration.",
  "category": "files",
  "articleSlug": "folder-name-conflict",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification locale de apps/api/src/pages/api/folders/index.ts, apps/api/src/pages/api/folders/[id]/rename.ts, apps/api/src/pages/api/folders/[id]/move.ts, apps/api/src/pages/api/folders/[id]/index.ts, apps/api/migrations/0068_folders_unique_root.sql, apps/api/src/lib/repo/repo-d1/folders.ts, apps/api/src/lib/workspace-do/schema/002_tree.ts, apps/api/src/lib/workspace-do/repo/folders.ts, apps/api/src/lib/folder-trash.ts et de leurs tests de conflits. Le fonctionnement en production n’a pas été testé lors de cette mise à jour de la documentation.",
  "related": [
    "hc-organize-files",
    "hc-move-rename"
  ],
  "keywords": [
    "conflit de nom de dossier",
    "gestion des dossiers",
    "aide dosya",
    "stockage cloud",
    "gestion des fichiers"
  ],
  "sourceRevision": 6,
  "sourceHash": "c45809f9d106ba61be942a9ad5bace1ae20c453e3c3f4e1a59c44ecd682cdfbb"
}
---
dosya autorise un seul dossier actif de même nom sous un même parent. Création, renommage, déplacement et restauration traitent les conflits différemment. La solution dépend donc de l’action qui a produit le message.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/folder-name-conflict-workflow-map-2026-10-14.webp" data-light-href="/screenshots/folder-name-conflict-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/folder-name-conflict-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/folder-name-conflict-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/folder-name-conflict-workflow-map-2026-10-14.webp" alt="Schéma des conflits de dossier à la création, au renommage, au déplacement et à la restauration." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>La création réutilise un chemin existant, le renommage et le déplacement refusent un conflit, et la restauration choisit un nom numéroté disponible. <a class="workflow-map-full" href="/screenshots/folder-name-conflict-workflow-map-2026-10-14.webp" data-light-href="/screenshots/folder-name-conflict-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/folder-name-conflict-workflow-map-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Avant de commencer

- Comparez le fil d’Ariane entier. Des noms identiques sont permis sous des parents différents.
- Les noms de dossiers sont débarrassés des espaces aux extrémités, limités à 100 caractères, et ne peuvent être `.` ou `..`, contenir `/` ou `\`, ni des caractères de contrôle.
- Le champ de création accepte un chemin de 500 caractères au plus. Les barres obliques et barres obliques inverses le divisent en segments de dossiers au lieu de faire partie du nom.
- Le serveur compare les noms sous un même parent avec la comparaison `BINARY` de SQLite, sensible à la casse. `Foo` et `foo` sont distincts : tenez compte des majuscules pour repérer le dossier en conflit.

## Étapes

1. Identifiez l’action et suivez sa règle :
   - **Créer un nouveau dossier** : saisir un chemin existant réussit et renvoie son dernier dossier. `created_count` peut valoir zéro. Aucun doublon n’est créé.
   - **Renommer** : dosya refuse avec **A folder with this name already exists in this folder**.
   - **Déplacer vers un dossier** : dosya ne touche pas à la source et renvoie **A folder with this name already exists in the target folder**.
   - **Restaurer** : dosya restaure automatiquement sous le nom d’origine, puis `name (2)`, `name (3)`, jusqu’à `name (99)`. Si les conflits sont exceptionnellement plus nombreux, le nom reçoit un suffixe horodaté.
2. Après un refus de renommage ou de déplacement, ouvrez le parent cible et décidez quel dossier doit garder le nom souhaité.
3. Donnez à un dossier un nom unique et parlant. Évitez un texte temporaire séparé par des barres obliques : renommer n’accepte qu’un segment.
4. Réessayez le déplacement ou le renommage initial, puis actualisez le parent.
5. Après restauration, lisez le nom réel dans la notification **Restauration terminée** et utilisez-le pour retrouver l’arborescence récupérée.

<figure class="help-screenshot"><a href="/screenshots/move-file-picker-2026-10-12.webp"><img src="/screenshots/move-file-picker-2026-10-12.webp" alt="Sélecteur de destination dosya affichant les noms de dossiers avant résolution d’un conflit sous le parent cible." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>Examinez la destination elle-même avant de changer les noms. Un dossier de nom semblable situé ailleurs ne crée pas ce conflit. <a href="/screenshots/move-file-picker-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

Le parent contient un seul dossier actif par nom. Un renommage ou déplacement refusé ne change rien. Réutiliser un chemin à la création garde le dossier et son contenu. La restauration conserve l’arborescence récupérée et attribue seulement à sa racine un nom libre sous le parent.

## Dépannage

- **La création indique qu’un dossier existe après une requête simultanée.** Dans de rares cas, des requêtes concurrentes peuvent renvoyer **A folder named “…” already exists here**. Actualisez. Si le chemin prévu existe, ouvrez-le au lieu de le recréer.
- **Le nom est refusé avant la recherche de conflit.** Suivez **Saisissez un nom**, **Le nom dépasse 100 caractères.**, **Le nom contient des caractères non valides** ou les erreurs équivalentes de création de chemin qui nomment le segment fautif.
- **Le déplacement échoue encore après renommage de la cible.** Vérifiez que la source n’est pas déplacée dans elle-même ni dans un descendant, et que le sélecteur a actualisé son arborescence.
- **La restauration a utilisé la racine de l’espace de travail.** Le parent d’origine est encore supprimé ou n’existe plus. Restaurez-le ou recréez-le, puis déplacez-y le dossier récupéré.

## Guides associés

- [Organiser les fichiers](/files/organize-files)
- [Déplacer et renommer des fichiers](/files/move-and-rename)
