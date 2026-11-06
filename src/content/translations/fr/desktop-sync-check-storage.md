---
{
  "articleId": "hc-desktop-sync-check-storage",
  "locale": "fr",
  "revision": 1,
  "title": "Vérifiez le stockage avant de synchroniser depuis votre ordinateur",
  "summary": "Vérifiez la capacité cloud, les alertes de dossiers volumineux et la protection des téléchargements avant de lancer une paire de synchronisation gourmande en stockage, pour éviter les surprises.",
  "category": "desktop",
  "articleSlug": "desktop-sync-check-storage",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification locale à partir de apps/desktop/src/renderer/pages/DashboardPage.tsx, apps/desktop/src/renderer/components/layout/Sidebar.tsx, apps/desktop/src/main/sync/folder-estimate.ts, apps/desktop/src/renderer/pages/SyncPage.tsx et apps/desktop/src/main/sync/index.ts. Les quotas et limites d’espace disque en production n’ont pas été testés.",
  "related": [
    "hc-desktop-sync-modes",
    "hc-desktop-sync-folder"
  ],
  "keywords": [
    "synchronisation sur ordinateur vérifier le stockage",
    "planifier la synchronisation sur ordinateur",
    "aide dosya",
    "stockage cloud sur ordinateur"
  ],
  "sourceRevision": 5,
  "sourceHash": "6302dacabf2f6e8889eee72f7bb4e0b464bbcd1b3e33327c11c8b67f3bc10671"
}
---
dosya affiche le stockage cloud utilisé et le nombre d’entrées des grands dossiers, sans prévision combinant taille locale, espace disque libre et capacité restante de l’espace de travail. Vérifiez chaque indicateur avant de synchroniser un grand volume de données.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-sync-check-storage-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-sync-check-storage-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-sync-check-storage-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-sync-check-storage-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-sync-check-storage-help-workflow-2026-10-14.webp" alt="Quatre panneaux : stockage cloud de Dashboard, décompte des fichiers et dossiers dans Add sync folder, alerte à 50 000 fichiers et contrôle d’espace disque pour le lot à télécharger plus 256 Mio." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Vérifiez la capacité de stockage cloud et les limites de l’estimation, puis réservez l’espace correspondant au volume total prévu des téléchargements plus 256 Mio avant toute écriture. <a class="workflow-map-full" href="/screenshots/desktop-sync-check-storage-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-sync-check-storage-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-sync-check-storage-help-workflow-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

**Avant de commencer**

- Sélectionnez l’espace de travail de destination et le sens de la paire : importation, téléchargement ou les deux.
- Consultez le stockage dans votre système d’exploitation pour connaître l’espace libre en octets sur le volume. Le parcours Add sync n’affiche pas ce nombre.

## Étapes

1. Ouvrez **Tableau de bord** et consultez **Stockage utilisé**, son pourcentage et `_used_ of _total_`. Comptez les octets de la corbeille : les éléments supprimés de l’espace de travail occupent encore du stockage cloud.
2. Vérifiez aussi la capacité dans le sélecteur d’espace de travail. Les lignes avec des données de stockage indiquent `_free_ free of _total_`. Sans cette indication, ne concluez pas que l’espace est illimité.
3. Dans **Synchronisation**, choisissez **Ajouter un dossier à synchroniser**, sélectionnez les dossiers cloud et local, puis passez à **Avancé**. dosya estime le nombre de fichiers et dossiers, pas leur taille en octets.
4. Tenez compte des limites : le parcours en largeur s’arrête après cinq secondes ou 200 000 entrées, ignore les dossiers illisibles et liens symboliques, et signale un résultat tronqué quand le budget est épuisé.
5. Dès 50 000 fichiers, ou si l’estimation est tronquée, lisez l’alerte sur les nombreuses heures nécessaires, la mémoire et la bande passante. N’activez **Synchroniser quand même** qu’après avoir vérifié la source indépendamment.
6. Avant toute écriture, dosya additionne les tailles de tous les fichiers distants nouveaux ou mis à jour du lot à télécharger. Le contrôle préalable d’une récupération fait de même pour les fichiers nouveaux ou modifiés de l’instantané distant. Gardez un espace libre égal à ce total plus 256 Mio, sinon la paire enregistre `Low disk space: _free_ MB free, need ~_required_ MB. Free up space to continue syncing.`

<figure class="help-screenshot"><a href="/screenshots/desktop-sync-modes-2026-10-10.webp"><img src="/screenshots/desktop-sync-modes-2026-10-10.webp" alt="Choix du mode de synchronisation sur ordinateur pour déterminer si la paire prévue utilisera le stockage cloud, le disque local ou les deux." width="512" height="676" loading="lazy" decoding="async" /></a><figcaption>Le sens de synchronisation choisi détermine la capacité à vérifier et si la protection locale des téléchargements de dosya s’applique. <a href="/screenshots/desktop-sync-modes-2026-10-10.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

La paire ne démarre qu’après confirmation d’éventuelles alertes de dossier volumineux. La capacité cloud restante affichée pour l’espace de travail de destination suffit aux importations prévues. Aucun contrôle d’espace disque local n’est prévu pour l’importation seule.

Le contrôle s’exécute une fois pour tout le lot à télécharger ou l’instantané à récupérer, avant toute écriture. Si `statfs` est indisponible, notamment sur certains lecteurs réseau, dosya autorise la tentative. Une surveillance externe du disque reste donc nécessaire.

## Guides associés

- [Choix du mode de synchronisation](/desktop/sync-modes)
- [Configurer un dossier synchronisé](/desktop/sync-folder)
