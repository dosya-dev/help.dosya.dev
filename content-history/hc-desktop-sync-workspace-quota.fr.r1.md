---
{
  "articleId": "hc-desktop-sync-workspace-quota",
  "locale": "fr",
  "revision": 1,
  "title": "Stockage plein : rétablir la synchronisation de bureau de l’espace de travail",
  "summary": "Identifiez la limite exacte du compte, de l’espace de travail ou du membre, libérez ou ajoutez du stockage, puis vérifiez que l’importation bloquée sur ordinateur aboutit.",
  "category": "desktop",
  "articleSlug": "desktop-sync-workspace-quota",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Sources vérifiées localement le 2026-10-15 dans apps/desktop/src/main/sync/remote-client.ts, apps/api/src/lib/quota.ts, apps/api/src/lib/upload/measured-quota.ts, apps/desktop/src/renderer/pages/DashboardPage.tsx, apps/desktop/src/renderer/pages/WorkspaceDashboardPage.tsx, apps/desktop/src/renderer/pages/SettingsPage.tsx et apps/desktop/src/renderer/pages/FileBrowserPage.tsx. Les limites de stockage en production n’ont pas été modifiées.",
  "related": [
    "hc-desktop-sync-issues",
    "hc-desktop-sync-conflicts"
  ],
  "keywords": [
    "synchronisation ordinateur quota espace de travail",
    "détails des problèmes de synchronisation sur ordinateur",
    "aide dosya",
    "stockage cloud sur ordinateur"
  ],
  "sourceRevision": 5,
  "sourceHash": "2fee4bad464ae7e9c258c92cafe72fd0ec2301178699a3ef96472b5271139da3"
}
---
Le forfait du propriétaire du compte, un plafond de stockage de l’espace de travail ou une limite par membre peut bloquer une importation sur ordinateur. Le message exact du serveur indique quelle capacité doit changer.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-sync-workspace-quota-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-sync-workspace-quota-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-sync-workspace-quota-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-sync-workspace-quota-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-sync-workspace-quota-help-workflow-2026-10-14.webp" alt="Importation bloquée par un quota, en quatre étapes : relever la limite exacte, identifier le stockage plein, supprimer définitivement les éléments jugés inutiles de la corbeille si nécessaire, vérifier le fichier cloud." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Résolvez le problème de limite du compte, de l’espace de travail ou du membre indiqué avant d’utiliser **Réessayer** pour la paire. Vérifiez ensuite le chemin et la taille du fichier importé. <a class="workflow-map-full" href="/screenshots/desktop-sync-workspace-quota-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-sync-workspace-quota-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-sync-workspace-quota-help-workflow-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Avant de commencer

Ouvrez l’élément en échec sous **Synchronisation** et conservez le message complet. Messages courants :

- **Vous avez utilisé {used} sur {limit} dans tous vos espaces de travail. Videz la corbeille pour libérer l’espace ou mettez votre forfait à niveau…**
- **Cet espace de travail a une limite de stockage de {capGb} Go, et cet élément ne tient pas. Videz la corbeille ici ou augmentez la limite dans les paramètres de l’espace de travail.**
- **Vous avez atteint votre limite de stockage de {N} Go par membre**
- **Une autre importation vient de remplir l’espace restant : réessayez.**

Les vues du stockage du compte et de l’espace de travail indiquent l’espace utilisé, l’espace libre et la limite. La corbeille occupe du stockage jusqu’à la suppression définitive.

## Étapes

1. Copiez le chemin du fichier en échec, sa taille en octets et le message complet de quota depuis la ligne du problème.
2. Consultez l’utilisation du stockage du compte ou de l’espace de travail indiqué. Déterminez si le forfait du propriétaire, le plafond de l’espace de travail ou la limite du membre est atteint.
3. Supprimez définitivement uniquement les éléments confirmés comme inutiles dans la corbeille, sachant que **Supprimer définitivement** est irréversible.
4. Si nécessaire, demandez à un propriétaire ou administrateur de relever la limite applicable de l’espace de travail ou du membre, ou demandez au propriétaire du compte de mettre son forfait à niveau.
5. Revenez à Synchronisation et utilisez l’unique commande **Réessayer** de la paire si chaque opération listée peut être relancée. Utilisez **Synchroniser maintenant** uniquement lorsqu’il ne reste aucune liste de fichiers en échec.
6. Vérifiez que l’importation apparaît au chemin cloud avec la taille attendue et que l’erreur de quota disparaît de **Problèmes**.

Une autre importation peut consommer les derniers octets disponibles entre la mesure et la validation. Revérifiez l’espace utilisé avant de relancer l’importation de ce fichier.

## Résultat attendu

Dès que la limite applicable laisse assez de place, l’importation en attente aboutit et le problème disparaît de l’application de bureau. Le reçu de l’objet cloud confirme le chemin final et la taille.

Si seul un propriétaire ou administrateur peut modifier la limite, le membre doit lui transmettre le message exact et la taille du fichier à importer. Cliquer plusieurs fois sur **Réessayer** n’ajoute pas de stockage.

## Guides associés

- [Diagnostiquer les problèmes de synchronisation](/desktop/sync-issues)
- [Résoudre les conflits](/desktop/sync-conflicts)