---
{
  "articleId": "hc-desktop-search-shortcut",
  "locale": "fr",
  "revision": 1,
  "title": "Utiliser la recherche au clavier dans l’application de bureau",
  "summary": "Ouvrez la recherche de l’espace de travail avec Command-K ou Control-K, lancez la requête au terme d’une pause de 250 ms, filtrez par type et vérifiez l’élément avant d’y accéder.",
  "category": "desktop",
  "articleSlug": "desktop-search-shortcut",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification locale dans apps/desktop/src/renderer/components/layout/AppShell.tsx, apps/desktop/src/renderer/pages/SearchPage.tsx, apps/desktop/src/main/menu-template.ts et apps/desktop/tests/e2e/search-shortcut.spec.ts. Aucune recherche n’a été effectuée dans les données de production.",
  "related": [
    "hc-desktop-system-tray",
    "hc-desktop-check-updates"
  ],
  "keywords": [
    "raccourci de recherche sur ordinateur",
    "navigation et notifications sur ordinateur",
    "aide dosya",
    "stockage cloud sur ordinateur"
  ],
  "sourceRevision": 5,
  "sourceHash": "3e10f8db5d41f6b151f0f4c7e925d171367a7c4fd27c3eb8a5b83d4e9e24e7ff"
}
---
Une fois connecté, utilisez `⌘K` sur macOS et `Ctrl+K` ailleurs pour rechercher dans dosya. Les résultats de l’espace de travail actif sont répartis entre les fichiers, les dossiers, les liens de partage et les demandes de fichiers.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-search-shortcut-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-search-shortcut-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-search-shortcut-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-search-shortcut-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-search-shortcut-help-workflow-2026-10-14.webp" alt="Quatre panneaux montrent Command-K ou Control-K, le champ Search files actif, le délai de recherche de 250 ms et l’accès au dossier après vérification du résultat." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Ouvrez la recherche de l’espace de travail, saisissez un terme distinctif et vérifiez le type du résultat avant de sélectionner un fichier pour accéder à son dossier. <a class="workflow-map-full" href="/screenshots/desktop-search-shortcut-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-search-shortcut-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-search-shortcut-help-workflow-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

**Avant de commencer**

- Mettez au premier plan la fenêtre principale de dosya et vérifiez l’espace de travail dans la barre latérale.
- Le raccourci global est disponible une fois connecté. Il ne fonctionne pas depuis l’écran affiché lorsque vous êtes déconnecté.

## Étapes

1. Appuyez sur `⌘K` sur macOS ou `Ctrl+K` sur Windows et Linux. Le menu de l’application propose aussi **Chercher dans dosya…**.
2. Vérifiez que `/search` s’ouvre et que le champ **Rechercher des fichiers, des dossiers, des partages...** est actif. La barre latérale affiche aussi le raccourci de votre plateforme à côté de **Rechercher…**.
3. Saisissez un nom distinctif, complet ou partiel. La saisie met à jour l’URL et lance la recherche dans l’espace de travail au terme d’une pause de 250 ms. La touche Entrée la lance immédiatement.
4. Vérifiez le nombre de résultats, puis filtrez à l’aide de **Tout**, **Fichiers**, **Dossiers**, **Partagés** ou **Demandes**. Chaque badge indique le nombre de résultats du groupe.
5. Vérifiez le type et les métadonnées d’identification avant de sélectionner un résultat. Un fichier mène au dossier qui le contient, sans garantir l’ouverture directe de la visionneuse.
6. Si le résultat recherché ne s’affiche pas, videz le champ avec `X`, vérifiez l’espace de travail actif et essayez un terme moins restrictif. Une requête vide ne lance aucune recherche.

<figure class="help-screenshot"><a href="/screenshots/desktop-app-overview-2026-10-13.webp"><img src="/screenshots/desktop-app-overview-2026-10-13.webp" alt="Vue d’ensemble de l’application de bureau dosya permettant d’ouvrir la recherche globale avec Command-K ou Control-K." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Une fois connecté, le raccourci fonctionne depuis le tableau de bord et les pages internes, si la fenêtre dosya est active et reçoit les saisies au clavier. <a href="/screenshots/desktop-app-overview-2026-10-13.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

La recherche se limite aux fichiers, dossiers, liens de partage et demandes de fichiers de l’espace de travail. Le résultat sélectionné mène à l’emplacement correspondant dans l’application de bureau pour l’examiner.

Si `Cmd/Ctrl+K` ne fait rien, ramenez au premier plan la fenêtre dosya ouverte sur votre compte et utilisez **Chercher dans dosya…**. Les raccourcis du système ou une autre application au premier plan peuvent intercepter les touches avant dosya.

## Guides associés

- [Utiliser la zone de notification](/desktop/desktop-system-tray)
- [Vérifier les mises à jour de l’application de bureau](/desktop/desktop-check-updates)
