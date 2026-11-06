---
{
  "articleId": "hc-trash-delete-selected-permanently",
  "locale": "fr",
  "revision": 1,
  "title": "Supprimer définitivement les éléments de test sélectionnés",
  "summary": "Supprimez définitivement les racines de corbeille sélectionnées, comprenez la progression et l’annulation de la purge des dossiers, vérifiez les résultats partiels et l’irréversibilité.",
  "category": "files",
  "articleSlug": "trash-delete-selected-permanently",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification avec apps/web/src/pages/files.tsx, apps/api/src/pages/api/files/[id]/index.ts, apps/api/src/pages/api/folders/[id]/index.ts et apps/api/src/lib/files/purge.ts le 2026-10-14. Le comportement en production n’a pas été interrogé ; cette révision attend sa publication.",
  "related": [
    "hc-review-deleted-items",
    "hc-restore-deleted"
  ],
  "keywords": [
    "supprimer définitivement une sélection de la corbeille",
    "conservation et nettoyage des éléments supprimés",
    "aide dosya",
    "stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "e0080d47ac0b0a8ea8ceb3c83e30dd897288a539b29e9d71d8095dc60d3f1cb0"
}
---
**Supprimer définitivement** retire les racines de corbeille sélectionnées et leurs octets stockés. L’action est irréversible ; un gros dossier peut être vidé en plusieurs requêtes limitées avant que sa ligne disparaisse.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/trash-delete-selected-permanently-workflow-map-2026-10-14.webp" data-light-href="/screenshots/trash-delete-selected-permanently-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/trash-delete-selected-permanently-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/trash-delete-selected-permanently-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/trash-delete-selected-permanently-workflow-map-2026-10-14.webp" alt="Schéma adapté au thème en quatre étapes : sélectionner les racines de corbeille, lire l’avertissement sur l’irréversibilité, suivre la purge et examiner les résultats complets ou partiels." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Le schéma souligne la confirmation irréversible et la possibilité d’une progression partielle des dossiers. <a class="workflow-map-full" href="/screenshots/trash-delete-selected-permanently-workflow-map-2026-10-14.webp" data-light-href="/screenshots/trash-delete-selected-permanently-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/trash-delete-selected-permanently-workflow-map-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Étapes

1. Ouvrez **Fichiers** et choisissez **Supprimé**. Vérifiez que chaque ligne sélectionnée est une racine supprimée ; les descendants d’un dossier supprimé sont traités par ce parent.
2. Sélectionnez les fichiers et dossiers dont vous n’avez plus besoin. Comparez leurs nombres distincts dans la confirmation et notez le nombre de composants Live Photo associés.
3. Choisissez **Supprimer définitivement**. Lisez **Cette action est irréversible.** Un dossier sélectionné entraîne aussi la suppression définitive de tout son contenu restant.
4. Confirmez **Supprimer définitivement** une fois. Les purges de fichiers ont une concurrence limitée. Celles de dossiers peuvent afficher **N fichiers déjà retirés…** pendant les passages serveur successifs.
5. Pour arrêter un long lot de suppressions définitives, utilisez l’annulation du dialogue de progression. Les requêtes en cours peuvent encore se terminer ; un dossier partiellement vidé reste dans Supprimé.
6. Lisez la notification avant toute autre sélection. Elle distingue les éléments terminés, les échecs, les dossiers inachevés et les fichiers déjà retirés avant échec ou annulation.

<figure class="help-screenshot"><a href="/screenshots/deleted-items-2026-10-12.webp"><img src="/screenshots/deleted-items-2026-10-12.webp" alt="Vue Supprimé avec un ancien dossier de campagne, une archive ZIP et un fichier PNG renderer sous l’avertissement de stockage utilisé." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Les éléments supprimés restent visibles et comptent dans le stockage jusqu’à la fin de cette purge définitive. <a href="/screenshots/deleted-items-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

**Refus courants.** Des fichiers ou descendants verrouillés, un périmètre masqué, un droit de suppression manquant, un dossier supprimé avec son parent ou un membre limité au dossier peuvent bloquer la purge. Dans ce dernier cas, modifiez l’accès du membre avant de réessayer.

## Résultat attendu

Les fichiers traités et les racines de dossiers entièrement vidées disparaissent de Supprimé et ne peuvent plus être restaurés. Toute racine annulée, inachevée ou refusée reste visible avec son contenu restant pour vérifier le résultat précis.

## Guides associés

- [Examiner les entrées de Supprimé](/files/review-deleted-items)
- [Restaurer plutôt un élément supprimé](/files/restore-deleted)
