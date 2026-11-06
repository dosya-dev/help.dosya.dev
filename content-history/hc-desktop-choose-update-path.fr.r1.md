---
{
  "articleId": "hc-desktop-choose-update-path",
  "locale": "fr",
  "revision": 1,
  "title": "Choisir la bonne méthode de mise à jour de l’application de bureau",
  "summary": "Suivez la méthode de mise à jour correspondant au canal de distribution de dosya installé : téléchargement direct, Microsoft Store, Mac App Store, Snap ou AppImage Linux. Ne mélangez pas les sources.",
  "category": "desktop",
  "articleSlug": "desktop-choose-update-path",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification locale à partir de apps/desktop/src/main/distribution.ts, apps/desktop/src/main/updater.ts, apps/desktop/src/main/update-install.ts, apps/desktop/src/renderer/pages/ProfilePage.tsx, apps/desktop/src/renderer/pages/AboutPage.tsx, apps/desktop/src/renderer/lib/about-info.ts, apps/desktop/src/renderer/lib/store-surfaces.ts et apps/desktop/src/main/menu-template.ts. L’examen a porté sur les commandes de mise à jour directe de Profil → À propos, les actions distinctes des boutiques dans À propos de dosya, le comportement de Snap, la fermeture requise avant l’installation et les méthodes de mise à jour propres à chaque plateforme. Les pages des boutiques, les flux de mise à jour en ligne et les programmes d’installation de production n’ont pas été ouverts.",
  "related": [
    "hc-desktop-install",
    "hc-desktop-check-updates"
  ],
  "keywords": [
    "bureau choisir méthode de mise à jour",
    "détails du cycle de vie de l’application de bureau",
    "aide dosya",
    "stockage cloud sur ordinateur"
  ],
  "sourceRevision": 7,
  "sourceHash": "0bdc90ef1551c5206957cf7f1d80f3ec3bed671a7dc3c0066b1a85d7378a30e2"
}
---
La méthode de mise à jour de dosya dépend de la distribution installée. Consultez d’abord **Canal** dans **À propos de dosya** : les versions directes peuvent utiliser l’outil de mise à jour de dosya, les versions Microsoft Store et Mac App Store passent par leur boutique respective, et Snap par son environnement d’installation.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-choose-update-path-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-choose-update-path-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-choose-update-path-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-choose-update-path-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-choose-update-path-help-workflow-2026-10-14.webp" alt="Quatre volets : lecture de Version et Channel dans About dosya, vérification d’une version Direct download, remplacement d’une AppImage Linux et ouverture de la boutique requise." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Consultez d’abord le canal installé, puis suivez la méthode correspondante : mise à jour directe, remplacement de l’AppImage ou mise à jour gérée par la boutique. <a class="workflow-map-full" href="/screenshots/desktop-choose-update-path-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-choose-update-path-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-choose-update-path-help-workflow-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

**Avant de commencer**

- Ouvrez **À propos de dosya** et consultez **Canal**. Sa valeur est **Téléchargement direct**, **Microsoft Store**, **Mac App Store** ou **Snap Store**.
- Enregistrez votre travail avant tout redémarrage lié à l’installation d’une version directe sous Windows ou macOS. Aucun rôle dans l’espace de travail ni forfait payant n’est requis pour examiner ou mettre à jour le client.

## Étapes

1. Ouvrez **À propos de dosya** depuis le menu de l’application et notez **Version** et **Canal**. Ces valeurs identifient la distribution installée, pas votre espace de travail ni votre compte.
2. Pour **Téléchargement direct**, ouvrez **Profil → À propos** et sélectionnez **Chercher une mise à jour**. Attendez la fin de la recherche et du téléchargement.
3. Pour les versions directes Windows ou macOS, enregistrez votre travail dans l’éditeur, sélectionnez **Installer et redémarrer**, puis répondez à la demande de confirmation concernant le travail non enregistré. L’application se ferme et se rouvre après l’installation.
4. Pour une AppImage Linux directe, sélectionnez **Afficher le fichier téléchargé** quand la mise à jour est prête. Remplacez l’ancienne AppImage manuellement, conservez le droit d’exécution et lancez la nouvelle.
5. Pour **Microsoft Store** ou **Mac App Store**, ouvrez **À propos de dosya** et choisissez **Open Microsoft Store** ou **Open Mac App Store**. La boutique gère les mises à jour de sa version. Profil → À propos masque les commandes de mise à jour directe.
6. Pour **Snap Store**, exécutez `snap refresh dosya` dans l’environnement d’installation de Snap. Snap n’a pas d’action de mise à jour dans l’application.

<figure class="help-screenshot"><a href="/screenshots/desktop-app-overview-2026-10-13.webp"><img src="/screenshots/desktop-app-overview-2026-10-13.webp" alt="Vue d’ensemble de dosya après la mise à jour, pour vérifier que le compte et l’espace de travail attendus s’affichent." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Une fois la mise à jour propre au canal terminée, rouvrez dosya et vérifiez que le client affiche de nouveau un espace de travail utilisable. <a href="/screenshots/desktop-app-overview-2026-10-13.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

La valeur de **Canal** dans **À propos de dosya** identifie la distribution installée. Les versions directes Windows et macOS se rouvrent à jour, Linux exécute la nouvelle AppImage et chaque boutique indique le résultat de sa propre mise à jour.

Si la commande attendue est absente, consultez **À propos de dosya** et **Profil → À propos**. Les versions Microsoft Store et Mac App Store affichent les boutons des boutiques dans À propos de dosya. Profil masque la mise à jour directe. Snap n’a pas d’action de mise à jour dans l’application.

## Guides associés

- [Installer l’application de bureau et s’y connecter](/desktop/install-and-sign-in)
- [Rechercher les mises à jour de l’application de bureau](/desktop/desktop-check-updates)
