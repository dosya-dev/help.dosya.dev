---
{
  "articleId": "hc-desktop-switch-workspaces",
  "locale": "fr",
  "revision": 1,
  "title": "Changer d’espace de travail dans l’application de bureau",
  "summary": "Changez d’espace de travail dans dosya sur ordinateur, vérifiez le choix enregistré et les requêtes limitées à cet espace, puis interprétez les indicateurs de stockage et de synchronisation.",
  "category": "desktop",
  "articleSlug": "desktop-switch-workspaces",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification locale avec apps/desktop/src/renderer/components/layout/Sidebar.tsx, apps/desktop/src/renderer/lib/workspace-context.tsx, apps/desktop/src/renderer/pages/FileBrowserPage.tsx et apps/desktop/src/renderer/pages/SearchPage.tsx. Aucun espace de travail de production n’a été sélectionné.",
  "related": [
    "hc-desktop-system-tray",
    "hc-desktop-check-updates"
  ],
  "keywords": [
    "changer d’espace de travail sur ordinateur",
    "navigation et notifications sur ordinateur",
    "aide dosya",
    "stockage cloud sur ordinateur"
  ],
  "sourceRevision": 5,
  "sourceHash": "7a12de128f1c4ceab28b06d44a6a77e580dcd7460a687ca7420fb9c8b6a2143d"
}
---
Le sélecteur d’espace de travail change l’ID actif des requêtes de fichiers, dossiers, recherche et tableau de bord sur ordinateur. Chaque ligne peut aussi afficher le stockage disponible et un indicateur compact de synchronisation.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-switch-workspaces-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-switch-workspaces-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-switch-workspaces-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-switch-workspaces-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-switch-workspaces-help-workflow-2026-10-14.webp" alt="Quatre vues : ouverture du sélecteur, comparaison des espaces autorisés, attente pendant « Switching workspace », puis vérification du contenu de Files ou Search propre à l’espace choisi." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Sélectionnez un espace de travail autorisé, attendez la fin du bref affichage de transition, puis vérifiez une page dont la requête utilise le nouvel ID d’espace de travail. <a class="workflow-map-full" href="/screenshots/desktop-switch-workspaces-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-switch-workspaces-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-switch-workspaces-help-workflow-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

**Avant de commencer**

- Connectez-vous à un compte membre d’au moins deux espaces de travail.
- Avant de changer de contexte, terminez tout formulaire dont les valeurs non enregistrées doivent rester associées à l’espace de travail actuel.

## Étapes

1. Ouvrez le sélecteur d’espace de travail en haut de la barre latérale. Le menu ne liste que les espaces renvoyés pour le compte connecté.
2. Vérifiez le nom et l’icône de chaque ligne. Si le stockage est connu, la ligne affiche `_free_ free of _total_`. Un point ou une animation peut indiquer l’état des paires : en erreur, en cours de synchronisation, en pause ou synchronisées.
3. Choisissez un autre espace. Une coche marque la ligne active et dosya affiche **Changement d’espace de travail…** avec l’icône et le nom choisis.
4. Attendez la fermeture de l’affichage de transition, visible deux secondes. Le choix est enregistré dans `dosya_active_workspace` pour redemander cet espace au prochain lancement si vous en êtes toujours membre.
5. Ouvrez **Fichiers**, **Tableau de bord** ou **Search** et vérifiez que le contenu correspond à l’espace choisi. Les clés des requêtes de fichiers et de recherche incluent l’ID de l’espace actif, ce qui entraîne une récupération distincte des données.
6. Si l’espace enregistré est indisponible, laissez dosya revenir au premier espace autorisé. Rouvrez le menu et vérifiez la coche avant toute importation, suppression ou partage.

<figure class="help-screenshot"><a href="/screenshots/desktop-app-overview-2026-10-13.webp"><img src="/screenshots/desktop-app-overview-2026-10-13.webp" alt="Vue d’ensemble de dosya sur ordinateur après le changement, pour vérifier le nom de l’espace choisi et le contenu qui lui est propre." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Vérifiez le nom de l’espace de travail et une page qui lui est propre avant toute action sur un fichier. <a href="/screenshots/desktop-app-overview-2026-10-13.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

La barre latérale indique le nouvel espace actif, dont les pages utilisent l’ID. La liste des espaces est considérée à jour pendant 10 secondes et rechargée au passage au premier plan. Si son chargement initial après connexion échoue, trois nouvelles tentatives ont lieu à 500 ms d’intervalle.

L’indicateur de synchronisation décrit les paires de cet espace. Le journal d’activité global **Activity** n’est pas nécessairement filtré par espace. Vérifiez le nom de la paire avant d’agir sur la base de ce journal.

## Guides associés

- [Utiliser la zone de notification du bureau](/desktop/desktop-system-tray)
- [Vérifier les mises à jour sur ordinateur](/desktop/desktop-check-updates)
