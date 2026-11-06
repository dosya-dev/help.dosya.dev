---
{
  "articleId": "hc-desktop-inspect-issue-details",
  "locale": "fr",
  "revision": 1,
  "title": "Examiner en toute sécurité un problème de synchronisation sur ordinateur",
  "summary": "Consultez les erreurs de la paire de synchronisation, les autorisations macOS perdues, les notifications de conflit et les erreurs par fichier sans exposer de contenu ni d’identifiants.",
  "category": "desktop",
  "articleSlug": "desktop-inspect-issue-details",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérifié localement par rapport à apps/desktop/src/renderer/pages/SyncPage.tsx, apps/desktop/src/main/sync/status-assembly.ts, apps/desktop/src/main/sync/status-assembly.test.ts et apps/desktop/src/renderer/lib/report-problem-store.ts. Aucune paire de synchronisation de production n’a été relancée ni effacée.",
  "related": [
    "hc-desktop-sync-issues",
    "hc-desktop-problem-report"
  ],
  "keywords": [
    "détails d’un problème de synchronisation sur ordinateur",
    "Détails des diagnostics et de la récupération sur ordinateur",
    "Aide dosya",
    "stockage cloud sur ordinateur"
  ],
  "sourceRevision": 5,
  "sourceHash": "db8ef50c9ffc811e28669ff85c6dc4fd48c6544229b2d9e5cbfc0c8f54d47f24"
}
---
La synchronisation sur ordinateur utilise deux emplacements. **Problèmes** affiche les erreurs de la paire, les autorisations perdues, les avis et les conflits non résolus ; **Aperçu** détaille les erreurs de chaque fichier signalées par le badge `N files not synced`.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-inspect-issue-details-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-inspect-issue-details-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-inspect-issue-details-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-inspect-issue-details-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-inspect-issue-details-help-workflow-2026-10-14.webp" alt="Quatre panneaux montrent une carte d’erreur Issues, la resélection d’un dossier macOS, les fichiers non synchronisés et une nouvelle tentative après correction de la cause." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Utilisez exactement la zone d’erreur et le libellé de nouvelle tentative ; les cartes de paire, la récupération des autorisations et le registre des fichiers utilisent des contrôles différents. <a class="workflow-map-full" href="/screenshots/desktop-inspect-issue-details-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-inspect-issue-details-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-inspect-issue-details-help-workflow-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

**Avant de commencer**

- Sélectionnez l’espace de travail associé à la paire de synchronisation, puis ouvrez **Synchronisation**.
- Ne copiez ni contenu de fichier ni identifiants. Les chemins et noms peuvent être privés ; partagez seulement ce dont l’assistance a besoin.

## Étapes

1. Ouvrez **Problèmes** et recherchez le dossier distant concerné. Une carte d’erreur de la paire affiche le nom du dossier, le message d’erreur exact, le chemin local, **Réessayer** et **Rapport** ; il n’existe pas de panneau de détails distinct.
2. Pour `macOS needs permission to this folder again.`, choisissez **Resélectionner le dossier**. Ce cas dans le Mac App Store nécessite une nouvelle autorisation du bac à sable et ne propose délibérément pas **Réessayer**.
3. Lisez les avis non bloquants avant d’agir. Un avis de conflit de copie propose **Afficher les deux versions** ; la surveillance dégradée, les fichiers ignorés ou les suppressions suspendues décrivent des situations qu’une nouvelle tentative ordinaire ne peut pas corriger.
4. Revenez à **Aperçu** lorsque la ligne affiche `N files not synced`, puis développez ce badge. Le nombre réel reste visible même lorsque le client ne répertorie que les 200 tentatives les plus récentes.
5. Pour chaque fichier répertorié, notez son chemin, son message, l’info-bulle de l’horodatage et le libellé **nouvelle tentative prévue** ou **won’t retry**. Ces libellés distinguent les tentatives temporaires des entrées que le moteur a cessé de relancer automatiquement.
6. Après avoir corrigé la cause indiquée, utilisez **Réessayer** pour réinitialiser l’état d’échec de tous les fichiers de la paire, y compris les entrées permanentes et celles qui ne sont pas affichées. **Effacer** masque uniquement le registre ; les analyses ultérieures peuvent essayer ces fichiers à nouveau.

<figure class="help-screenshot"><a href="/screenshots/desktop-sync-activity-verified-2026-10-11.webp"><img src="/screenshots/desktop-sync-activity-verified-2026-10-11.webp" alt="Zone d’activité et d’état de Desktop Sync utilisée avec Issues pour mettre en relation une erreur visible et son heure d’apparition." width="1100" height="800" loading="lazy" decoding="async" /></a><figcaption>Mettez en relation l’erreur exacte de la paire sélectionnée avec l’activité de synchronisation voisine, tout en excluant les données privées des fichiers du rapport. <a href="/screenshots/desktop-sync-activity-verified-2026-10-11.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

Les éléments de preuve indiquent si le problème concerne toute la paire, une autorisation macOS perdue, un conflit ou un avis, ou des fichiers individuels. **Rapport** ouvre le formulaire de signalement avec le message d’erreur de la paire déjà renseigné.

Une nouvelle tentative réussie laisse les lignes affichées jusqu’à la synchronisation des fichiers concernés. Si la paire reste dans **Erreur**, conservez le message exact et envoyez un rapport plutôt que de supposer une cause liée aux autorisations ou au stockage.

## Guides associés

- [Dépanner la synchronisation sur ordinateur](/desktop/sync-issues)
- [Créer un rapport sur ordinateur](/desktop/desktop-problem-report)
