---
{
  "articleId": "hc-desktop-find-installed-version",
  "locale": "fr",
  "revision": 1,
  "title": "Trouver la version installée de l’application de bureau dosya",
  "summary": "Retrouvez la version exacte de dosya, son canal de distribution, l’architecture du système, les versions des moteurs, le compte connecté et le résumé de synchronisation.",
  "category": "desktop",
  "articleSlug": "desktop-find-installed-version",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification dans le code source local : apps/desktop/src/renderer/pages/AboutPage.tsx, apps/desktop/src/renderer/lib/about-info.ts, apps/desktop/src/main/about-window.ts et apps/desktop/src/main/menu-template.ts. Les paquets publiés de l’application de bureau n’ont pas été exécutés en production.",
  "related": [
    "hc-desktop-install",
    "hc-desktop-check-updates"
  ],
  "keywords": [
    "trouver version installée application de bureau",
    "détails du cycle de vie de l’application de bureau",
    "aide dosya",
    "stockage cloud sur ordinateur"
  ],
  "sourceRevision": 5,
  "sourceHash": "5c0c19c101223a82fa57786f36a1b582ea2c0dfd51eee5292fa0ee8f7ceb30f6"
}
---
**À propos de dosya** est la référence dans l’application pour le client en cours d’exécution. Ce panneau distingue la version du canal de distribution et fournit un bloc à copier pour l’assistance.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-find-installed-version-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-find-installed-version-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-find-installed-version-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-find-installed-version-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-find-installed-version-help-workflow-2026-10-14.webp" alt="Quatre vues montrent About dosya, la version en cours (Version), le canal du paquet (Channel) et la confirmation Copied après Copy Details." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Utilisez **À propos de dosya** pour identifier l’exécutable et le responsable des mises à jour, puis copiez le bloc destiné à l’assistance dans un espace privé. <a class="workflow-map-full" href="/screenshots/desktop-find-installed-version-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-find-installed-version-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-find-installed-version-help-workflow-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

**Avant de commencer**

- Ouvrez le client de bureau actif dont vous cherchez la version. Ne vous fiez pas au nom d’un programme d’installation ni à un ancien téléchargement.
- La consultation est locale, sans rôle d’espace de travail requis, recherche de mise à jour ni modification en production.

## Étapes

1. Ouvrez le menu de l’application et sélectionnez **À propos de dosya**. Le panneau de 400 sur 540 pixels s’ouvre au-dessus de la fenêtre principale, si elle existe.
2. Lisez la première ligne, `Version _version_`. Elle identifie l’exécutable en cours, y compris une fois une mise à jour terminée.
3. Lisez **Canal** : **Téléchargement direct**, **Mac App Store**, **Microsoft Store** ou **Snap Store**. Cette ligne fait partie des données chargées par le panneau, et non d’un libellé de version facultatif.
4. Notez **Système** pour la plateforme et l’architecture du processeur, et **Moteur** pour les versions d’Electron et de Chromium. Utilisez les diagnostics de Report Problem si l’assistance demande la version du noyau du système.
5. Vérifiez **Connecté en tant que** et **Synchronisation** pour relier la version à la session observée. La synchronisation peut indiquer **Aucun dossier**, **En pause**, des erreurs, une synchronisation en cours, des fichiers non synchronisés ou **Tout synchronisé**.
6. Sélectionnez **Copier les détails**. Vérifiez que **Copié** s’affiche pendant 1,5 seconde, puis collez le bloc dans une note privée ou un rapport à l’assistance. Supprimez toute information de compte inutile.

<figure class="help-screenshot"><a href="/screenshots/desktop-app-overview-2026-10-13.webp"><img src="/screenshots/desktop-app-overview-2026-10-13.webp" alt="Vue d’ensemble de dosya derrière le panneau About du client installé à identifier." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Ouvrez **À propos de dosya** depuis le client en cours d’exécution pour relever la version de l’exécutable utilisé. <a href="/screenshots/desktop-app-overview-2026-10-13.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

Le bloc copié indique la version de dosya en cours, le canal, l’architecture du système, les moteurs, le compte et le résumé de synchronisation. La ligne facultative **Emplacement dans le Finder** peut aussi indiquer l’emplacement de l’application macOS.

Si le panneau ne se charge pas, notez ce qui reste visible et utilisez **Help → Report a Problem…** pour les diagnostics. Ne remplacez pas la version de l’exécutable actif par celle d’un programme d’installation téléchargé.

## Guides associés

- [Installer l’application de bureau et se connecter](/desktop/install-and-sign-in)
- [Rechercher les mises à jour de l’application de bureau](/desktop/desktop-check-updates)
