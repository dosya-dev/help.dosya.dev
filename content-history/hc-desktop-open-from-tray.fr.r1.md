---
{
  "articleId": "hc-desktop-open-from-tray",
  "locale": "fr",
  "revision": 1,
  "title": "Ouvrir dosya depuis la zone de notification ou la barre des menus",
  "summary": "Ouvrez dosya, réaffichez sa fenêtre ou recréez-la via la zone de notification de Windows/Linux ou la barre des menus de macOS lorsque le processus résident assure la synchronisation.",
  "category": "desktop",
  "articleSlug": "desktop-open-from-tray",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérifié localement dans apps/desktop/src/main/tray.ts, apps/desktop/src/main/index.ts, apps/desktop/src/main/window-show.ts, apps/desktop/src/main/window-reclaim.ts et apps/desktop/src/main/window-reclaim.test.ts. Les environnements natifs de la zone de notification en production n’ont pas été contrôlés.",
  "related": [
    "hc-desktop-system-tray",
    "hc-desktop-check-updates"
  ],
  "keywords": [
    "ouverture de l’application de bureau depuis la zone de notification",
    "navigation et notifications de l’application de bureau",
    "aide dosya",
    "stockage cloud sur ordinateur"
  ],
  "sourceRevision": 5,
  "sourceHash": "55e7850db770091be3f89ba10ade9e5772cd91d5d258202b521c5150432502e5"
}
---
La fermeture de la fenêtre de dosya la masque normalement sans quitter l’application. L’icône de la zone de notification ou de la barre des menus peut la réafficher et indique l’état de synchronisation lorsque le moteur de rendu est masqué.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-open-from-tray-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-open-from-tray-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-open-from-tray-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-open-from-tray-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-open-from-tray-help-workflow-2026-10-14.webp" alt="Quatre panneaux : lire l’infobulle, choisir « Open dosya », recréer la fenêtre après sa récupération au bout de cinq minutes et utiliser « Quit dosya » uniquement pour arrêter le processus." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Ouvrez la fenêtre de dosya depuis la zone de notification après une fermeture normale ou une récupération, et réservez « Quit dosya » à l’arrêt du processus. <a class="workflow-map-full" href="/screenshots/desktop-open-from-tray-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-open-from-tray-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-open-from-tray-help-workflow-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

**Avant de commencer**

- Repérez l’icône **dosya** dans la zone de notification Windows ou Linux, ou dans la barre des menus macOS.
- Si un bureau Linux n’affiche pas son icône de zone de notification, relancez dosya pour demander à l’instance unique résidente d’afficher ou de recréer la fenêtre masquée.

## Suivez ces étapes

1. Vérifiez l’infobulle. Elle affiche **dosya** si l’état est indisponible, ou `dosya - _sync summary_` quand le moteur de synchronisation a signalé son état.
2. Cliquez sur l’icône de la zone de notification, ou ouvrez son menu et sélectionnez **Ouvrir dosya**. Windows accepte aussi un double-clic.
3. Attendez que la fenêtre principale apparaisse et passe au premier plan. Si le moteur de rendu masqué a été récupéré au terme du délai par défaut de cinq minutes, dosya crée une fenêtre de remplacement au lieu de restaurer l’ancien moteur.
4. Après la recréation, vérifiez le compte et l’espace de travail attendus. La géométrie est conservée, tandis que l’authentification et le moteur de synchronisation du processus principal restent actifs après le masquage ou une récupération normale.
5. Consultez les contrôles de synchronisation lorsque cela est nécessaire : **Reprendre** ou **Suspendre**, **Tout synchroniser** et **Ouvrir le dossier de synchronisation** apparaissent lorsque des paires de synchronisation existent ; **Importer dans le cloud…** ouvre le parcours d’importation.
6. Utilisez **Quitter dosya** uniquement pour arrêter le processus. Sur les versions compatibles avec la zone de notification, fermez la fenêtre visible pour laisser l’application s’exécuter en arrière-plan sans lancer le parcours de fermeture.

<figure class="help-screenshot"><a href="/screenshots/desktop-app-overview-2026-10-13.webp"><img src="/screenshots/desktop-app-overview-2026-10-13.webp" alt="Vue d’ensemble de dosya après réouverture de la fenêtre depuis la zone de notification ou la barre des menus." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Vérifiez que la fenêtre recréée ou réaffichée revient dans l’espace de travail connecté prévu. <a href="/screenshots/desktop-app-overview-2026-10-13.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Vérifiez le résultat attendu

dosya s’affiche, puis actualise son état de synchronisation. La récupération de la fenêtre masquée après cinq minutes détruit le moteur de rendu, mais la synchronisation en arrière-plan peut avoir continué.

Si l’icône n’apparaît plus après la fermeture de la fenêtre, relancez dosya. Le gestionnaire de l’instance unique demande au processus résident d’afficher ou de recréer sa fenêtre sous Windows et Linux ; macOS utilise son parcours d’activation habituel.

## Consultez les guides associés

- [Utiliser la zone de notification du bureau](/desktop/desktop-system-tray)
- [Vérifier les mises à jour du bureau](/desktop/desktop-check-updates)
