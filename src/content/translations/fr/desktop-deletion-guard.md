---
{
  "articleId": "hc-desktop-deletion-guard",
  "locale": "fr",
  "revision": 1,
  "title": "Se protéger contre les suppressions massives inattendues",
  "summary": "Examinez la suppression massive suspendue sur ordinateur, conservez les copies cloud ou mettez-les à la corbeille et reprenez la synchronisation sans risque après une erreur de droits ou de réseau.",
  "category": "desktop",
  "articleSlug": "desktop-deletion-guard",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification locale à partir de apps/desktop/src/main/sync/deletion-guard.ts, apps/desktop/src/main/sync/index.ts, apps/desktop/src/renderer/pages/SyncPage.tsx et apps/desktop/src/main/sync/sync-engine-refusals.test.ts. Le comportement en production n’a pas été testé et aucune action n’a été effectuée en production.",
  "related": [
    "hc-desktop-sync-issues",
    "hc-desktop-sync-modes"
  ],
  "keywords": [
    "protection contre les suppressions sur ordinateur",
    "synchronisation avancée sur ordinateur",
    "aide dosya",
    "stockage cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "5fe7a7f47de6cf6a317c7a7d011705131ce5896bd56e44abc101e49ce06f211b"
}
---
dosya suspend une paire de synchronisation si une disparition locale semble due à un dossier illisible ou déconnecté plutôt qu’à une suppression volontaire. La protection ne s’active que si la paire suit plus de 10 fichiers et qu’un même lot de changements détectés supprimerait à la fois plus de 5 fichiers et plus de la moitié des fichiers suivis.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-deletion-guard-workflow-map-2026-10-14.webp" data-light-href="/screenshots/desktop-deletion-guard-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/desktop-deletion-guard-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-deletion-guard-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-deletion-guard-workflow-map-2026-10-14.webp" alt="Protection contre les suppressions lors de la synchronisation : arborescence locale manquante et choix de conserver les copies cloud ou de les supprimer du cloud." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Examinez la paire de synchronisation indiquée et les exemples de chemins avant de décider du sort des copies cloud. <a class="workflow-map-full" href="/screenshots/desktop-deletion-guard-workflow-map-2026-10-14.webp" data-light-href="/screenshots/desktop-deletion-guard-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/desktop-deletion-guard-workflow-map-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Avant de commencer

- Reconnectez le disque externe, remontez le volume réseau ou remettez le dossier local déplacé à son emplacement avant de décider.
- Ouvrez **Synchronisation** et identifiez la paire grâce au nom de son dossier cloud et à son chemin local. L’avertissement affiche jusqu’à cinq exemples de chemins manquants et le nombre de chemins restants.
- Empêchez les autres outils de modifier la même arborescence locale tant que la paire ne fonctionne pas correctement.
- Supprimer un élément que vous avez importé exige **delete_own_files** ; supprimer celui d’un autre membre exige **delete_any_file**. Un lot mixte peut donc n’être traité qu’en partie. Cette protection fait partie de la synchronisation sur les versions compatibles pour Windows, macOS et Linux, sans condition de forfait distincte.

## Étapes

1. Repérez l’avertissement commençant par **dosya paused this folder: _N_ files disappeared locally.**
2. Comparez le dossier cloud, le chemin local, les exemples de noms et le nombre total affichés avec le contenu de l’appareil. Si un disque a été débranché ou un dossier déplacé par erreur, rétablissez d’abord ce chemin.
3. Choisissez **Conserver les copies dans le cloud** si la disparition locale était accidentelle ou si vous avez un doute. dosya lève la suspension du lot sans modifier le serveur, relance la surveillance et effectue une analyse complète.
4. Choisissez **Supprimer également du cloud** uniquement si toutes les disparitions indiquées étaient volontaires. Le bouton devient **Suppression…** pendant que dosya envoie les identifiants en attente en un seul lot au cloud.
5. Vérifiez la notification de résultat et Sync activity. Une suppression complète affiche **Deleted _N_ files from the cloud**. La conservation affiche **Copies du cloud conservées**.
6. Si le serveur n’a supprimé qu’une partie des objets demandés, consultez l’activité pour identifier les éléments non supprimés. dosya continue à suivre les entrées restantes au lieu d’annoncer à tort une réussite.

<figure class="help-screenshot"><a href="/screenshots/desktop-sync-activity-verified-2026-10-11.webp"><img src="/screenshots/desktop-sync-activity-verified-2026-10-11.webp" alt="Vue Sync Activity vérifiée sur ordinateur pour confirmer la reprise de la paire protégée après le choix de suppression." width="1100" height="800" loading="lazy" decoding="async" /></a><figcaption>Après votre décision, vérifiez que la paire concernée reprend et consigne le résultat réel du serveur. <a href="/screenshots/desktop-sync-activity-verified-2026-10-11.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Effets de chaque choix

**Conserver les copies dans le cloud** ne supprime aucune donnée du serveur. Une analyse ultérieure met en cohérence les copies cloud présentes selon le mode de synchronisation de la paire. Elles peuvent revenir en local si le téléchargement est activé.

**Supprimer également du cloud** déplace vers la corbeille les fichiers cloud acceptés par le serveur. Cette action modifie le stockage partagé et peut affecter tous les appareils qui synchronisent le dossier. La restauration reste possible tant que les fichiers sont conservés. La protection sur ordinateur ne permet d’annuler ni une purge définitive ni l’expiration d’un élément de la corbeille.

Tant que la question reste ouverte, la surveillance est arrêtée et la paire affiche **needs-confirmation**. Chaque paire ne garde qu’un seul lot de suppressions en attente. Les autres modifications attendent l’analyse complète qui suit la décision.

## Dépannage

- **No delete permission** ou toute autre réponse 403 rétablit la même suspension. Demandez au propriétaire ou à un administrateur de l’espace de travail le droit de suppression requis, puis réessayez.
- **session expired** indique que vous devez vous reconnecter avant de confirmer. Les fichiers restent en attente.
- Un refus lié à la limite de fréquence des requêtes vous invite à réessayer dans une minute. L’application conserve la question et ne prétend pas avoir effectué la suppression.
- **Impossible d’appliquer ce choix. Réessayez.** laisse la paire suspendue. Rétablissez la connexion et utilisez la confirmation existante au lieu de recréer la paire de synchronisation.
- Si une analyse ne peut pas lire un dossier, elle peut indiquer que les fichiers **were not deleted this time** et que dosya réessaiera après la prochaine analyse réussie. Rétablissez d’abord l’accès au chemin.

## Résultat attendu

La paire choisie ne reprend qu’après la conservation ou le traitement réussi du lot en attente. Conserver préserve les fichiers du serveur. Confirmer met à la corbeille les seuls fichiers dont le serveur accepte la suppression. Les refus maintiennent la suspension et le suivi pour permettre une reprise sans perte de données silencieuse.

## Guides associés

- [Diagnostiquer la synchronisation](/desktop/sync-issues)
- [Modes de synchronisation](/desktop/sync-modes)
