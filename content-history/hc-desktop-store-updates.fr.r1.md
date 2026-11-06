---
{
  "articleId": "hc-desktop-store-updates",
  "locale": "fr",
  "revision": 1,
  "title": "Installer une mise à jour depuis une boutique d’applications",
  "summary": "Mettez à jour les installations Microsoft Store, Mac App Store ou Snap via leur boutique, puis vérifiez la version installée de dosya et l’état de la synchronisation.",
  "category": "desktop",
  "articleSlug": "desktop-store-updates",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification locale à partir des fichiers apps/desktop/src/renderer/pages/ProfilePage.tsx, apps/desktop/src/renderer/pages/AboutPage.tsx, apps/desktop/src/renderer/lib/about-info.ts, apps/desktop/src/renderer/lib/store-surfaces.ts, apps/desktop/src/main/distribution.ts et apps/desktop/src/main/updater.ts. Les commandes des boutiques, la détection du canal et les gestionnaires de mise à jour ont été inspectés. Les boutiques de production n’ont pas été ouvertes et aucune action n’a été effectuée en production.",
  "related": [
    "hc-desktop-install",
    "hc-desktop-sync-issues"
  ],
  "keywords": [
    "mises à jour de bureau via une boutique",
    "cycle de vie de l’application de bureau",
    "aide dosya",
    "stockage cloud"
  ],
  "sourceRevision": 8,
  "sourceHash": "1643431a3d5223586f8f3813074cd8fe7a1b3ca04c4d5115e0b5412805df6aff"
}
---
Les installations Microsoft Store, Mac App Store et Snap sont gérées par la boutique correspondante. dosya y désactive son outil de mise à jour par téléchargement direct afin d’éviter que deux systèmes ne remplacent simultanément la même installation.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-store-updates-workflow-map-2026-10-14.webp" data-light-href="/screenshots/desktop-store-updates-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/desktop-store-updates-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-store-updates-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-store-updates-workflow-map-2026-10-14.webp" alt="Processus de mise à jour de l’application de bureau via Microsoft Store, Mac App Store et Snap." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Utilisez la commande de la boutique dans **À propos de dosya**, puis revenez vérifier la version installée. <a class="workflow-map-full" href="/screenshots/desktop-store-updates-workflow-map-2026-10-14.webp" data-light-href="/screenshots/desktop-store-updates-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/desktop-store-updates-workflow-map-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Avant de commencer

- Ouvrez **À propos de dosya** et consultez **Canal** et **Version** pour identifier la version installée. Les versions Microsoft Store et Mac App Store proposent d’ouvrir la page des mises à jour de leur boutique. Snap n’a pas de commande de ce type dans l’application.
- Enregistrez votre travail et laissez les transferts en cours se terminer avant la mise à jour.
- Les mises à jour via une boutique n’exigent aucun forfait dosya ni rôle particulier dans l’espace de travail. L’autorisation d’installation dépend du compte de la boutique du système, des règles d’administration et des permissions du gestionnaire de paquets.
- N’installez pas une version téléchargée directement par-dessus celle de la boutique. Les versions des boutiques masquent les commandes de mise à jour par téléchargement direct dans **Profile > About**.

## Étapes

1. Dans **À propos de dosya**, notez les valeurs **Version** et **Canal** affichées.
2. Pour Microsoft Store, choisissez **Open Microsoft Store**. dosya ouvre la page des mises à jour. Recherchez-y les mises à jour et installez celle de dosya.
3. Pour Mac App Store, choisissez **Open Mac App Store**. dosya ouvre la page des mises à jour de l’App Store. Installez la version disponible avec l’identifiant Apple auquel l’application est associée.
4. Pour Snap Store, aucun bouton n’ouvre la boutique. Snapd actualise les snaps selon son calendrier. Pour lancer la mise à jour immédiatement, exécutez **snap refresh dosya** dans un terminal avec les permissions requises sur cet ordinateur.
5. Attendez la fin de l’opération de la boutique ou de la commande snap. Si la plateforme n’a pas redémarré dosya, quittez complètement l’application et rouvrez-la.
6. Rouvrez **À propos de dosya** et comparez la valeur **Version** affichée à celle notée avant la mise à jour.

<figure class="help-screenshot"><a href="/screenshots/desktop-workspace-2026-10-10.webp"><img src="/screenshots/desktop-workspace-2026-10-10.webp" alt="Espace de travail dosya rouvert sur ordinateur pour vérifier la version de la boutique et la reprise de l’activité sur les fichiers." width="1100" height="800" loading="lazy" decoding="async" /></a><figcaption>Vérifiez la nouvelle version dans dosya et assurez-vous que l’espace de travail attendu et les transferts fonctionnent correctement. <a href="/screenshots/desktop-workspace-2026-10-10.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Ce que gère la boutique

Une installation provenant d’une boutique signale **store-managed** en interne. Les gestionnaires de recherche de mises à jour, d’installation et d’affichage du fichier sont inactifs. L’outil ne contacte pas le flux de fichiers exécutables de dosya. Les versions Microsoft Store et Mac App Store ouvrent leurs pages natives de mise à jour. Snap dépend de snapd, sans page cliquable.

La boutique gère la taille du téléchargement, le calendrier de déploiement, les demandes d’autorisation, la possibilité de rétablir une version antérieure et les blocages de l’organisation. dosya affiche la version installée, mais ne peut pas accélérer un déploiement retardé par la boutique.

## Dépannage

- Si la version installée n’apparaît toujours pas après l’opération dans la boutique, redémarrez complètement dosya et consultez à nouveau **À propos de dosya** avant de conclure que l’installation n’a pas abouti.
- Si Microsoft Store ou Mac App Store s’ouvre sans proposer de mise à jour de dosya, actualisez la liste des mises à jour et vérifiez que le compte utilisé est celui qui a installé l’application. Un déploiement progressif peut ne pas encore concerner cet appareil.
- Si **snap refresh dosya** signale des permissions insuffisantes, utilisez le processus d’administration approuvé pour cet ordinateur. Ne remplacez pas le snap par une AppImage, sauf si vous souhaitez changer de canal de distribution.
- Si la page affiche les commandes de téléchargement direct, l’installation a été détectée comme **direct**. Suivez le guide de mise à jour directe plutôt que celui des boutiques.
- Si la version change mais que la synchronisation reste arrêtée, rouvrez l’espace de travail concerné et diagnostiquez la synchronisation séparément. L’installation via une boutique ne modifie pas les fichiers dans le cloud.

## Résultat attendu

La boutique remplace le paquet de l’application et **À propos de dosya** affiche la version installée. Les données cloud restent dans le compte. Le rétablissement d’une version antérieure suit les règles de la boutique. Sauvegardez le travail local non synchronisé avant tout remplacement du paquet.

## Guides associés

- [Installer l’application de bureau](/desktop/install-and-sign-in)
- [Diagnostiquer la synchronisation de bureau](/desktop/sync-issues)
