---
{
  "articleId": "hc-desktop-system-tray",
  "locale": "fr",
  "revision": 1,
  "title": "Utiliser la zone de notification de dosya",
  "summary": "Zone de notification : consultez les paires de synchronisation, suspendez, reprenez, synchronisez, ouvrez le dossier, importez ou ouvrez la fenêtre. Vérifiez le résultat dans dosya.",
  "category": "desktop",
  "articleSlug": "desktop-system-tray",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification locale du 15/10/2026 des sources apps/desktop/src/main/tray.ts, apps/desktop/src/main/sync-status-summary.ts et de leurs tests ; actions de la zone de notification non revérifiées sur les versions de production.",
  "related": [
    "hc-desktop-install",
    "hc-desktop-sync-issues"
  ],
  "keywords": [
    "zone de notification de l’application de bureau",
    "cycle de vie de l’application de bureau",
    "aide dosya",
    "stockage cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "87524cc9f0a510a2cd0330c764ae97f591cb83a1a290fe5bad7e01393fea5921"
}
---
L’icône de dosya dans la zone de notification ou la barre des menus résume l’état de chaque paire de synchronisation configurée. Elle propose des commandes pour le moteur et les dossiers ; elle ne sélectionne ni l’espace de travail actif ni la session de bureau.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-system-tray-workflow-map-2026-10-14.webp" data-light-href="/screenshots/desktop-system-tray-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/desktop-system-tray-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-system-tray-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-system-tray-workflow-map-2026-10-14.webp" alt="Zone de notification de dosya en quatre étapes : lisez le résumé global, repérez une paire et son état, actionnez la commande de synchronisation, puis vérifiez l’état dans l’application." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Utilisez le résumé et les libellés des paires dans la zone de notification pour actionner la commande de synchronisation voulue, puis vérifiez le même état dans la page Synchronisation. <a class="workflow-map-full" href="/screenshots/desktop-system-tray-workflow-map-2026-10-14.webp" data-light-href="/screenshots/desktop-system-tray-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/desktop-system-tray-workflow-map-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Avant de commencer

Repérez l’icône de dosya dans la zone de notification de Windows, la barre des menus de macOS ou la zone de notification du bureau Linux. Un clic ouvre la fenêtre principale ; sous Windows, vous pouvez aussi double-cliquer.

## Étapes

1. Ouvrez le menu de la zone de notification et lisez la ligne désactivée **Synchronisation : {summary}** avant d’agir.
2. Examinez chaque entrée **workspaceName/remoteFolderName - {status}** pour repérer la paire nécessitant votre attention.
3. Choisissez **Suspendre** ou **Reprendre** pour le moteur, ou **Tout synchroniser** pour demander un cycle immédiat de synchronisation.
4. Utilisez **Ouvrir le dossier de synchronisation** pour ouvrir le chemin local associé, ou **Importer dans le cloud…** pour accéder à **Importer** et sélectionner un fichier.
5. Sélectionnez **Ouvrir dosya** ou cliquez sur l’icône de la zone de notification pour afficher la fenêtre principale.
6. Ouvrez **Synchronisation** et confirmez l’état de la paire, le nombre de fichiers en échec ou la reprise de l’activité.

<figure class="help-screenshot"><a href="/screenshots/desktop-workspace-2026-10-10.webp"><img src="/screenshots/desktop-workspace-2026-10-10.webp" alt="Référence pour « Utiliser la zone de notification de dosya » : application de bureau dosya affichant l’espace de travail actif et la navigation." width="1100" height="800" loading="lazy" decoding="async" /></a><figcaption>Référence pour « Utiliser la zone de notification de dosya » : application de bureau dosya affichant l’espace de travail actif et la navigation. <a href="/screenshots/desktop-workspace-2026-10-10.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

Les paires affichent **Synchronisé**, **Synchronisation…**, **En pause**, **Erreur**, **En attente**, **Hors ligne**, **Attention requise** et **Autorisation requise**. Le résumé global peut signaler une pause de maintenance, des erreurs, des paires hors ligne, des dossiers nécessitant votre attention, des fichiers en synchronisation ou non synchronisés, des paires en pause ou **Tout synchronisé**. L’infobulle affiche `dosya - {summary}`.

La reconstruction du menu est limitée à une fois par seconde. Une valeur qui change rapidement peut donc présenter un bref retard par rapport à la page Synchronisation. **Quitter dosya** arrête le client ; fermer ou masquer la fenêtre est une action différente.

## Résultat attendu

L’action de la zone de notification agit sur la paire voulue ou le moteur global. Après actualisation, la page Synchronisation principale confirme le même état sous-jacent.

Si le nombre diffère brièvement de celui affiché dans Synchronisation, attendez au moins une seconde et rouvrez le menu. Les changements d’état limitent les reconstructions à une par seconde ; la reconstruction planifiée utilise l’état le plus récent.

## Guides associés

- [Installer l’application de bureau](/desktop/install-and-sign-in)
- [Diagnostiquer la synchronisation de bureau](/desktop/sync-issues)
