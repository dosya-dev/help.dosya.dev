---
{
  "articleId": "hc-desktop-sync-local-permission",
  "locale": "fr",
  "revision": 1,
  "title": "Corriger une erreur d’accès local lors de la synchronisation sur ordinateur",
  "summary": "Distinguez une autorisation de dossier macOS perdue d’un fichier illisible, rétablissez l’accès requis et vérifiez que le chemin local corrigé peut de nouveau être synchronisé.",
  "category": "desktop",
  "articleSlug": "desktop-sync-local-permission",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revue locale du code source le 2026-10-15 dans apps/desktop/src/main/sync/bookmarks.ts, apps/desktop/src/main/sync/index.ts et apps/desktop/src/renderer/pages/SyncPage.tsx ; le rétablissement des autorisations macOS n’a pas été retesté en production.",
  "related": [
    "hc-desktop-sync-issues",
    "hc-desktop-sync-conflicts"
  ],
  "keywords": [
    "synchronisation sur ordinateur autorisation locale",
    "détails des erreurs de synchronisation sur ordinateur",
    "aide dosya",
    "stockage cloud sur ordinateur"
  ],
  "sourceRevision": 5,
  "sourceHash": "e2f5c538ac8bd670a9bf1017e560d3b55c4ec4304c25602e116cc3260c6e2bc8"
}
---
Un problème d’autorisation de dossier macOS ne se résout pas comme un fichier verrouillé ou illisible. Lisez l’état de la paire et le message de l’élément en erreur avant de modifier les autorisations du système.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-sync-local-permission-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-sync-local-permission-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-sync-local-permission-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-sync-local-permission-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-sync-local-permission-help-workflow-2026-10-14.webp" alt="Accès local en quatre étapes : distinguer une perte d’autorisation sur la paire d’une erreur de fichier, sélectionner de nouveau le dossier, utiliser Retry sur la paire après correction, puis vérifier." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Suivez l’état exact indiqué, corrigez chaque cause répertoriée, puis utilisez Réessayer au niveau de la paire et vérifiez le fichier à l’emplacement de destination. <a class="workflow-map-full" href="/screenshots/desktop-sync-local-permission-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-sync-local-permission-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-sync-local-permission-help-workflow-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Avant de commencer

Une installation macOS en bac à sable peut afficher **Autorisation requise** avec le message **Autorisez de nouveau macOS à accéder à ce dossier.** L’action proposée est **Resélectionner le dossier**. Les erreurs d’accès ordinaires figurent dans **N files not synced**. Chaque ligne indique le chemin local, l’erreur et l’état des nouvelles tentatives.

Fermez les éditeurs, applications multimédias, outils de sauvegarde ou d’analyse de sécurité susceptibles de maintenir l’élément ouvert. N’accordez pas d’accès étendu au disque avant d’avoir identifié le chemin précis et le refus du système.

## Étapes

1. Ouvrez **Synchronisation** et vérifiez si la paire indique **Autorisation requise** ou si un fichier figure dans la liste des fichiers en erreur.
2. Si l’état est **Autorisation requise**, sélectionnez **Resélectionner le dossier** et autorisez le dossier d’origine, ou son nouvel emplacement s’il a été déplacé ou renommé.
3. Si un élément de synchronisation est illisible, fermez le processus qui le bloque et rétablissez l’accès en lecture ou écriture pour l’utilisateur connecté au système.
4. Rouvrez la paire et vérifiez que la racine locale affichée est le chemin voulu avant de laisser les transferts reprendre.
5. Lisez l’état **nouvelle tentative prévue** ou **aucune nouvelle tentative** de chaque ligne, corrigez toutes les causes, puis sélectionnez l’unique commande **Réessayer** de la paire pour réinitialiser toutes les erreurs listées et lancer une nouvelle tentative pour chacune.
6. Vérifiez que la paire quitte l’état **Autorisation requise** ou que la ligne en erreur disparaît, puis vérifiez le fichier à destination.

Hors du mécanisme des signets macOS, une racine inaccessible peut afficher **Sync folder not found: <path>**. Vérifiez que le disque est monté et que le dossier existe avant de recréer une paire.

## Résultat attendu

Le processus de l’application de bureau peut de nouveau lire ou écrire à l’emplacement choisi. La paire reprend avec son association d’origine et l’élément auparavant bloqué est transféré vers la destination prévue.

Le classement des erreurs d’accès varie : pour les gros fichiers et la surveillance en direct, une erreur peut être classée comme permanente si son message contient `permission` ou `EPERM`. D’autres traitements classent les erreurs d’importation selon des critères plus stricts. L’état **nouvelle tentative prévue** ou **aucune nouvelle tentative** de la ligne fait foi. Après correction, **Réessayer** sur la paire réinitialise même les erreurs permanentes listées.

## Guides associés

- [Diagnostiquer les problèmes de synchronisation](/desktop/sync-issues)
- [Résoudre les conflits](/desktop/sync-conflicts)