---
{
  "articleId": "hc-desktop-sync-conflict-loop",
  "locale": "fr",
  "revision": 1,
  "title": "Mettre fin aux conflits de synchronisation répétés sur ordinateur",
  "summary": "Suspendez les modifications, comparez les copies en conflit, choisissez la version de référence et vérifiez que la synchronisation reste stable.",
  "category": "desktop",
  "articleSlug": "desktop-sync-conflict-loop",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification locale à partir de apps/desktop/src/renderer/pages/SyncPage.tsx, apps/desktop/src/main/sync/index.ts, apps/desktop/src/main/sync/deletion-guard.ts, apps/desktop/src/main/sync/conflict-name.ts, apps/desktop/src/main/sync/conflict-name.test.ts et apps/desktop/src/main/sync/upload-metadata.ts. Aucun fichier de production n’a fait l’objet d’une résolution de conflit ni été supprimé.",
  "related": [
    "hc-desktop-sync-issues",
    "hc-desktop-sync-conflicts"
  ],
  "keywords": [
    "conflits de synchronisation en boucle sur ordinateur",
    "détails des problèmes de synchronisation sur ordinateur",
    "aide dosya",
    "stockage cloud sur ordinateur"
  ],
  "sourceRevision": 5,
  "sourceHash": "31a2a432e33d43034ce0ea1c0e8939eda8970807ffd39f02287c867e36e68784"
}
---
Un conflit peut revenir si un autre éditeur ou appareil modifie encore le même chemin. Arrêtez d’abord toute écriture, puis choisissez entre la version distante d’origine et la copie locale en conflit horodatée.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-sync-conflict-loop-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-sync-conflict-loop-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-sync-conflict-loop-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-sync-conflict-loop-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-sync-conflict-loop-help-workflow-2026-10-14.webp" alt="Quatre volets : arrêt des écritures concurrentes, comparaison des versions, acceptation de Keep remote (corbeille d’abord, suppression définitive si refus), puis reprise sans nouveau conflit." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Arrêtez toute source d’écriture avant de choisir le contenu. Considérez Keep remote comme potentiellement irréversible si la corbeille du système refuse le fichier. <a class="workflow-map-full" href="/screenshots/desktop-sync-conflict-loop-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-sync-conflict-loop-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-sync-conflict-loop-help-workflow-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

**Avant de commencer**

- Repérez chaque appareil ou éditeur qui modifie le chemin et enregistrez tout travail non sauvegardé.
- Résoudre un conflit peut écraser la version distante par importation, supprimer un fichier local ou créer une copie. **Conserver la version du cloud** essaie d’abord la corbeille du système, puis supprime définitivement le fichier local si elle le refuse.

## Étapes

1. Ouvrez **Sync > Overview**, repérez la paire concernée et choisissez **Pause**. Avant toute résolution, cessez de modifier ce chemin sur les autres appareils.
2. Ouvrez **Problèmes**. Avec la stratégie par défaut **Conserver les deux copies**, dosya résout souvent le conflit automatiquement et affiche un avis de copie en conflit avec **Afficher les deux versions**.
3. Choisissez **Afficher les deux versions** et comparez le chemin d’origine à `name (conflict copy YYYY-MM-DD HH-MM-SS from Device).ext`. Des suffixes numérotés empêchent les copies créées la même seconde de s’écraser.
4. Sur une fiche non résolue, utilisez **Conserver la version locale** uniquement si les octets locaux doivent remplacer la version distante. Ce choix explicite importe le fichier sans le contrôle de version obsolète à l’origine du conflit.
5. Choisissez **Conserver la version du cloud** uniquement si la copie cloud sert de référence. dosya tente de mettre le fichier local suivi à la corbeille du système, le supprime définitivement si elle le refuse, retire sa ligne de l’index local et interroge aussitôt le serveur. Choisissez **Conserver les deux** pour renommer et importer la variante locale.
6. Ne supprimez un doublon indésirable qu’une fois le contenu voulu sauvegardé. Relancez ensuite la paire avec une seule source d’écriture. Vérifiez qu’aucun nouvel avis de copie en conflit ni aucune fiche non résolue ne revient au cycle suivant.

<figure class="help-screenshot"><a href="/screenshots/desktop-sync-issues-verified-2026-10-11.webp"><img src="/screenshots/desktop-sync-issues-verified-2026-10-11.webp" alt="Vue Sync Issues sur ordinateur : avis de copies en conflit et fiches de conflits non résolus avec leurs actions disponibles." width="1100" height="800" loading="lazy" decoding="async" /></a><figcaption>Utilisez Problèmes pour distinguer deux fichiers conservés automatiquement d’un conflit qui attend encore votre choix. <a href="/screenshots/desktop-sync-issues-verified-2026-10-11.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

Le contenu choisi est synchronisé, ou les deux versions nommées restent volontairement côte à côte. Si **Conserver la version du cloud** réussit, la version locale écartée peut rester dans la corbeille du système ou être supprimée définitivement si celle-ci est indisponible. Si la résolution échoue, la fiche du conflit réapparaît.

Si des copies continuent d’apparaître, suspendez à nouveau la paire et repérez la source d’écriture restante. Elles signalent une divergence persistante, et non la nécessité de supprimer sans cesse le fichier qui semble le plus récent.

## Guides associés

- [Diagnostic des problèmes de synchronisation](/desktop/sync-issues)
- [Résoudre les conflits](/desktop/sync-conflicts)
