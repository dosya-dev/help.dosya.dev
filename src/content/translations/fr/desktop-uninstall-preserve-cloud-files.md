---
{
  "articleId": "hc-desktop-uninstall-preserve-cloud-files",
  "locale": "fr",
  "revision": 1,
  "title": "Désinstaller l’application de bureau en conservant les fichiers dans le cloud",
  "summary": "Vérifiez les fichiers du cloud et ceux qui sont uniquement locaux. Retirez chaque paire de synchronisation. Désinstallez en sachant quelles données Windows, macOS ou Linux conserve.",
  "category": "desktop",
  "articleSlug": "desktop-uninstall-preserve-cloud-files",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérifié localement le 15/10/2026 d’après les fichiers source apps/desktop/electron-builder.yml, apps/desktop/src/main/sync/index.ts et apps/desktop/src/renderer/pages/SyncPage.tsx ; aucune installation de production n’a été désinstallée.",
  "related": [
    "hc-desktop-install",
    "hc-desktop-check-updates"
  ],
  "keywords": [
    "désinstaller l’application de bureau en conservant les fichiers dans le cloud",
    "détails du cycle de vie de l’application de bureau",
    "aide dosya",
    "stockage cloud sur ordinateur"
  ],
  "sourceRevision": 5,
  "sourceHash": "b0c294fa3c3715d2f76de93027f0f9475a0c76f0e550e00878d98fce760b5945"
}
---
Désinstaller dosya n’envoie au cloud aucune demande de suppression et n’efface aucun dossier synchronisé. Protégez d’abord les fichiers uniquement locaux, supprimez les paires actives, puis tenez compte du comportement de votre système lors de la désinstallation.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-uninstall-preserve-cloud-files-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-uninstall-preserve-cloud-files-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-uninstall-preserve-cloud-files-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-uninstall-preserve-cloud-files-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-uninstall-preserve-cloud-files-help-workflow-2026-10-14.webp" alt="Carte en quatre étapes : répertoriez les paires et les échecs, vérifiez les fichiers du cloud dans l’application web, supprimez les paires sans effacer les fichiers, puis vérifiez de nouveau les chemins du cloud." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Recensez chaque paire, vérifiez séparément les fichiers dans le cloud, supprimez les paires sans supprimer les fichiers, puis vérifiez de nouveau l’application web après la désinstallation. <a class="workflow-map-full" href="/screenshots/desktop-uninstall-preserve-cloud-files-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-uninstall-preserve-cloud-files-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-uninstall-preserve-cloud-files-help-workflow-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Avant de commencer

Pour chaque paire, examinez **Problèmes** et attendez la fin des importations importantes. Vérifiez dans l’application web les copies stockées dans le cloud irremplaçables, leur chemin, leur taille et leur contenu lisible. Copiez chaque élément en échec ou uniquement local hors de la racine de synchronisation.

Dans Synchronisation, **Retirer une paire de synchronisation arrête la synchronisation sans supprimer de fichiers, ni sur cet appareil ni dans le cloud.** Préférez le retrait : il évite qu’une configuration conservée se réactive après réinstallation.

## Étapes

1. Répertoriez chaque paire de synchronisation, sa racine locale, sa destination dans le cloud, son mode et les fichiers sous **N files not synced**.
2. Ouvrez l’application web et vérifiez les éléments importants stockés dans le cloud, indépendamment du client de bureau.
3. Sauvegardez les éléments uniquement locaux ou en échec dans un dossier non géré par dosya.
4. Dans le menu associé à chaque paire, choisissez **Retirer**, puis confirmez que les fichiers locaux et ceux du cloud existent toujours à leurs emplacements.
5. Désinstallez dosya avec la procédure standard de désinstallation des applications de votre système d’exploitation.
6. Connectez-vous de nouveau dans l’application web, vérifiez les mêmes chemins dans le cloud, puis décidez si les dossiers locaux conservés seront réutilisés après réinstallation.

<figure class="help-screenshot"><a href="/screenshots/desktop-app-overview-2026-10-13.webp"><img src="/screenshots/desktop-app-overview-2026-10-13.webp" alt="Référence pour « Désinstaller l’application de bureau tout en conservant les fichiers cloud » : présentation de l’application dosya." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Référence pour « Désinstaller l’application de bureau tout en conservant les fichiers cloud » : page de présentation de l’application de bureau dosya. <a href="/screenshots/desktop-app-overview-2026-10-13.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

Sous Windows, le programme de désinstallation NSIS supprime `%APPDATA%/dosya`, y compris la session, la configuration des paires et l’index local de synchronisation, sans toucher aux dossiers synchronisés. Les paquets macOS et Linux ne demandent pas cette suppression automatique des données utilisateur ; la configuration peut rester sur le disque.

## Résultat attendu

Les fichiers cloud restent disponibles : ni la suppression d’une paire ni la désinstallation ne les suppriment. Les dossiers locaux synchronisés restent aussi présents ; Windows efface les données de dosya, mais macOS ou Linux peuvent les conserver.

Si un fichier manque dans le cloud avant de désinstaller dosya, arrêtez-vous. Récupérez-le via la copie locale ou les détails de l’échec. Désinstaller le client ne termine pas une importation qui n’est jamais parvenue au service.

## Guides associés

- [Installer l’application de bureau et s’y connecter](/desktop/install-and-sign-in)
- [Rechercher les mises à jour de l’application de bureau](/desktop/desktop-check-updates)
