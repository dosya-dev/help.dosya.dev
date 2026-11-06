---
{
  "articleId": "hc-trash-folder",
  "locale": "fr",
  "revision": 1,
  "title": "Placer un dossier dans les éléments supprimés",
  "summary": "Placez une sous-arborescence de dossiers dans Supprimé : contrôles des droits et verrous, liens révoqués, stockage conservé et limites de suppression définitive.",
  "category": "files",
  "articleSlug": "trash-folder",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification locale avec apps/web/src/pages/files.tsx, apps/desktop/src/renderer/pages/FileBrowserPage.tsx, apps/api/src/pages/api/folders/[id]/index.ts, apps/api/src/pages/api/files/batch-delete.ts, apps/api/src/lib/folder-trash.ts et les tests de corbeille des dossiers. Le comportement en production n’a pas été testé lors de cette mise à jour. Contrôle ciblé du code le 2026-10-23 : nettoyage des fichiers et des dossiers, feuilles d’abord, selon le forfait vérifié dans apps/api/src/pages/api/internal/files/purge-trash.ts et ses tests ; ancienne affirmation d’absence d’expiration automatique corrigée. Date de revue de l’article complet conservée ; aucune action en production.",
  "related": [
    "hc-restore-deleted",
    "hc-permanent-delete"
  ],
  "keywords": [
    "mettre un dossier à la corbeille",
    "corbeille et restauration",
    "aide dosya",
    "stockage cloud",
    "gestion des fichiers"
  ],
  "sourceRevision": 7,
  "sourceHash": "e6c324e9f5148344a870af213f64c5dec2af2b352ae74fddce967043dc348bb1"
}
---
Supprimer un dossier actif place normalement son arborescence autorisée dans **Supprimé**. La récupération reste possible jusqu’à la purge définitive manuelle ou automatique. Le nettoyage quotidien de la corbeille utilise le forfait effectif du propriétaire : les données sont admissibles après sept jours avec Free ou 30 jours avec un forfait payant. Les dossiers vides admissibles sont retirés après leur contenu, feuilles d’abord : une arborescence peut disparaître en plusieurs passages.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/trash-folder-workflow-map-2026-10-14.webp" data-light-href="/screenshots/trash-folder-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/trash-folder-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/trash-folder-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/trash-folder-workflow-map-2026-10-14.webp" alt="Suppression d’un dossier dosya : examen de l’arborescence, racine récupérable dans Supprimé, puis limite de suppression définitive." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>La première suppression enregistre une racine de corbeille pour toute l’arborescence autorisée et garde ses octets récupérables. <a class="workflow-map-full" href="/screenshots/trash-folder-workflow-map-2026-10-14.webp" data-light-href="/screenshots/trash-folder-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/trash-folder-workflow-map-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Avant de commencer

- Un dossier que vous avez créé exige `delete_own_files` ; celui d’un autre membre exige `delete_any_file`. Chaque descendant actif doit aussi respecter les règles de propriété et de verrouillage applicables.
- Un mode direct `view_only` ou `full_lock`, un parent non déverrouillé, un fichier descendant verrouillé ou une sauvegarde WordPress protégée peut bloquer la suppression.
- Les membres limités à un dossier ne peuvent supprimer que dans leur arborescence attribuée.
- La suppression révoque les liens actifs de la racine, des sous-dossiers et des fichiers descendants. Restaurer l’arborescence ne réactive pas ces liens.

## Étapes

1. Ouvrez le menu du dossier et choisissez **Supprimer**.
2. Lisez **Supprimer le dossier ?** et vérifiez le nom racine affiché. En sélection groupée, lisez **Supprimer les éléments sélectionnés ?** et l’avertissement : tout le contenu des dossiers sélectionnés est inclus.
3. Appuyez une fois sur **Supprimer**. Ne répétez pas l’appel API hors interface : un second DELETE ordinaire sur une racine déjà supprimée lance la purge définitive.
4. Attendez **Supprimé**, puis ouvrez **Supprimé** dans la navigation Fichiers.
5. Trouvez la racine du dossier par son nom d’affichage d’origine. Ses descendants y sont rattachés et peuvent ne pas apparaître séparément dans la vue Supprimé sans arborescence.
6. Choisissez **Restaurer** avant la fin de la durée de conservation si vous avez besoin de l’arborescence. Sinon, laissez le nettoyage automatique du forfait agir, ou utilisez la commande distincte **Supprimer définitivement** après avoir confirmé que l’arborescence n’est plus nécessaire.

<figure class="help-screenshot"><a href="/screenshots/deleted-items-2026-10-12.webp"><img src="/screenshots/deleted-items-2026-10-12.webp" alt="Vue Supprimé de dosya avec une racine de dossier supprimée et les actions Restaurer et Supprimer définitivement." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>L’entrée Supprimé représente toute l’arborescence traitée ; la suppression définitive agit sur ses fichiers descendants et ses lignes de dossiers. <a href="/screenshots/deleted-items-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

La racine et ses descendants autorisés disparaissent de la navigation active et des instantanés de synchronisation. Leurs liens parents, leurs octets et le stockage facturé restent enregistrés pour restauration. Les liens de partage existants sont révoqués au lieu de continuer à exposer le contenu supprimé.

## Dépannage

- **« This folder is locked and cannot be deleted. »** Retirez ou modifiez le verrou direct du dossier avant de réessayer.
- **« This folder is inside a locked folder. Unlock the folder to delete it. »** Déverrouillez la chaîne de dossiers parents avec le même compte.
- **« This folder contains a locked file and cannot be deleted. »** Trouvez ce fichier descendant et résolvez son verrou ; dosya ne l’abandonne pas en silence.
- **« This folder contains items you don’t have permission to delete. »** Un descendant appartient à un autre membre et votre rôle n’a pas `delete_any_file`. Demandez à un membre autorisé de supprimer l’arborescence.
- **La racine manque dans Supprimé.** Actualisez l’espace actuel et vérifiez la réussite de la première requête. Une racine masquée ou non autorisée peut être ignorée dans un lot.
- **Le stockage n’a pas diminué.** C’est normal pour la corbeille récupérable. Seule une purge définitive terminée libère les octets stockés.

## Guides associés

- [Restaurer les éléments supprimés](/files/restore-deleted)
- [Supprimer définitivement les fichiers](/files/permanently-delete-files)
