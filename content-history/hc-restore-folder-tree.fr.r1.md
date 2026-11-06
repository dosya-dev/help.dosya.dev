---
{
  "articleId": "hc-restore-folder-tree",
  "locale": "fr",
  "revision": 1,
  "title": "Restaurer une arborescence de dossiers supprimée",
  "summary": "Restaurez une arborescence de dossiers sous son parent d’origine ou à la racine de l’espace, comprenez le renommage automatique en cas de conflit et vérifiez chaque enfant récupéré.",
  "category": "files",
  "articleSlug": "restore-folder-tree",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification locale avec apps/web/src/pages/files.tsx, apps/desktop/src/renderer/pages/FileBrowserPage.tsx, apps/api/src/pages/api/folders/[id]/index.ts, apps/api/src/lib/folder-trash.ts, apps/api/src/lib/folder-trash.unit.test.ts et les tests de restauration de dossiers. Le comportement en production n’a pas été testé lors de cette mise à jour.",
  "related": [
    "hc-restore-deleted",
    "hc-permanent-delete"
  ],
  "keywords": [
    "restaurer une arborescence de dossiers",
    "corbeille et restauration",
    "aide dosya",
    "stockage cloud",
    "gestion des fichiers"
  ],
  "sourceRevision": 6,
  "sourceHash": "24f0bcdb938c26e57c9a319f8756ca3a1b0089756635d12839200b08e2b1b5f8"
}
---
Restaurer une racine de dossier de corbeille réactive les dossiers et fichiers inclus lors de cette suppression. dosya conserve leur hiérarchie, puis détermine le parent et le nom actuels de la racine.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/restore-folder-tree-workflow-map-2026-10-14.webp" data-light-href="/screenshots/restore-folder-tree-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/restore-folder-tree-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/restore-folder-tree-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/restore-folder-tree-workflow-map-2026-10-14.webp" alt="Restauration de dossier dosya : choisir la racine de corbeille, déterminer le parent et le nom, puis réactiver l’arborescence imbriquée." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>La restauration réactive ensemble les éléments de la sous-arborescence d’origine, avec repli à la racine de l’espace ou nom racine numéroté si nécessaire. <a class="workflow-map-full" href="/screenshots/restore-folder-tree-workflow-map-2026-10-14.webp" data-light-href="/screenshots/restore-folder-tree-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/restore-folder-tree-workflow-map-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Avant de commencer

- Ouvrez **Supprimé** dans l’espace où le dossier a été supprimé. La corbeille est propre à chaque espace de travail.
- La restauration reprend les droits de suppression : `delete_own_files` pour le créateur, `delete_any_file` pour le dossier d’autrui.
- Choisissez la racine de corbeille, pas un descendant supprimé avec elle. Une requête sur un descendant renvoie **This folder was deleted as part of another folder - restore that one instead**.
- La suppression définitive est sans récupération. Si la racine n’apparaît plus dans Supprimé après une purge terminée, ce processus ne peut pas la restaurer.

## Étapes

1. Dans **Supprimé**, trouvez la racine du dossier et choisissez **Restaurer** dans son menu ou la barre de sélection.
2. Attendez **Restauration terminée**. Le web indique le nom résolu et avertit en cas de restauration à la racine de l’espace.
3. Ouvrez le parent d’origine. S’il est encore actif, trouvez-y la racine restaurée.
4. Si le parent est supprimé ou absent, revenez à la racine de l’espace pour trouver le dossier restauré.
5. Si un dossier frère actif portait déjà le nom, cherchez `name (2)`, `name (3)`, puis les suffixes disponibles suivants.
6. Ouvrez la racine, parcourez des sous-dossiers représentatifs et ouvrez quelques fichiers. Comparez les nombres à ceux attendus de l’arborescence supprimée.
7. Recréez les partages encore nécessaires. Les liens révoqués à la suppression restent révoqués après restauration.

<figure class="help-screenshot"><a href="/screenshots/deleted-items-2026-10-12.webp"><img src="/screenshots/deleted-items-2026-10-12.webp" alt="Vue Supprimé de dosya avec l’action Restaurer sur une racine de dossier." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Choisissez la racine représentant l’action de suppression ; les enfants ne peuvent pas être restaurés indépendamment de cette arborescence. <a href="/screenshots/deleted-items-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

Le dossier et chaque ligne marquée par cette racine de corbeille redeviennent actifs en une restauration. Le stockage utilisé n’augmente pas : les octets supprimés comptaient toujours. Les paramètres de masquage et les liens parents imbriqués sont conservés ; seule la racine peut recevoir un nouveau parent ou un nom évitant le conflit.

## Dépannage

- **« You don’t have permission to restore this folder. »** Utilisez un compte dont le rôle a le droit de suppression applicable, pour vos propres fichiers ou pour n’importe quel fichier.
- **Le dossier restauré est à la racine.** Son parent d’origine n’est plus actif. La notification web précise le repli à la racine de l’espace ; déplacez-le après restauration ou recréation du parent.
- **Le nom restauré a changé.** Un autre dossier frère portait le nom d’origine. dosya choisit le premier suffixe numéroté disponible jusqu’à `(99)`, puis un suffixe horodaté si nécessaire.
- **Un verrou de sauvegarde WordPress refuse la destination.** Le parent d’origine actif est protégé. Résolvez cet état de sauvegarde avant de réessayer.
- **Une partie seulement du contenu attendu revient.** La restauration réactive exactement les fichiers et dossiers inclus par cette racine. Les éléments supprimés plus tôt par des actions distinctes ont leurs propres entrées Supprimé : restaurez-les séparément.
- **Une seconde restauration indique que le dossier n’est plus dans la corbeille.** La première requête a déjà réactivé la racine. Actualisez Fichiers plutôt que de renvoyer la requête.

## Guides associés

- [Restaurer les éléments supprimés](/files/restore-deleted)
- [Supprimer définitivement les fichiers](/files/permanently-delete-files)
