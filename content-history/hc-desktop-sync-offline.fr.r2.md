---
{
  "articleId": "hc-desktop-sync-offline",
  "locale": "fr",
  "revision": 2,
  "title": "Comprendre l’état Hors ligne de la synchronisation de bureau",
  "summary": "Comprenez l’état Hors ligne, le test de rétablissement toutes les 30 secondes et l’entrée du journal d’activité confirmant la reprise d’une paire de synchronisation existante après reconnexion.",
  "category": "desktop",
  "articleSlug": "desktop-sync-offline",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification locale du code source effectuée le 2026-10-15 à partir de apps/desktop/src/main/sync/network-errors.ts, apps/desktop/src/main/sync/index.ts, apps/desktop/src/main/tray.ts et apps/desktop/src/main/sync-status-summary.ts. Aucune panne n’a été provoquée en production.",
  "related": [
    "hc-desktop-sync-issues",
    "hc-desktop-sync-modes"
  ],
  "keywords": [
    "synchronisation de bureau hors ligne",
    "synchronisation de bureau avancée",
    "aide dosya",
    "stockage cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "a5fdeed2190ea38e44997286902711a47e64fb85632089d84a9689a82ea04949"
}
---
**Hors ligne** indique que le moteur de synchronisation de bureau ne peut pas se connecter à dosya. La paire est conservée et les fichiers locaux restent en place. Le client recherche une session utilisable, sans nécessiter de nouvelle configuration.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-sync-offline-workflow-map-2026-10-14.webp" data-light-href="/screenshots/desktop-sync-offline-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/desktop-sync-offline-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-sync-offline-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-sync-offline-workflow-map-2026-10-14.webp" alt="Quatre étapes pour la synchronisation hors ligne sur ordinateur : vérifier l’état et le message d’activité, rétablir la connexion, attendre le test de rétablissement, puis vérifier la reprise." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Rétablissez la connexion de la paire de synchronisation existante. Vérifiez son activité et le résultat obtenu sur les fichiers pour confirmer la reprise automatique sans recréer la paire. <a class="workflow-map-full" href="/screenshots/desktop-sync-offline-workflow-map-2026-10-14.webp" data-light-href="/screenshots/desktop-sync-offline-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/desktop-sync-offline-workflow-map-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Avant de commencer

Ouvrez **Synchronisation** et repérez la paire par son espace de travail, son dossier cloud et sa racine locale. Son message peut indiquer **Impossible de se connecter à dosya.dev pour le moment. La synchronisation reprend automatiquement lorsque la connexion est rétablie.** Le résumé de la zone de notification affiche **Hors ligne** si toutes les paires sont déconnectées, **N hors ligne** si seules certaines le sont.

## Étapes

1. Notez le nom de la paire, son état actuel **Hors ligne** et sa dernière entrée sous **Activité**.
2. Vérifiez que l’appareil a accès à Internet et qu’aucun pare-feu, VPN, portail captif ou proxy ne bloque dosya.
3. Rétablissez la connexion sans supprimer la paire, changer ses dossiers ni dupliquer le même travail local.
4. Remettez dosya En ligne ou réveillez l’appareil pour demander une vérification immédiate de la synchronisation. Sinon, attendez jusqu’à 30 secondes pour le test périodique de rétablissement.
5. Attendez que le test de connexion à la région de l’espace de travail réussisse et que le cycle normal d’analyse et de vérification de la synchronisation de bureau reprenne.
6. Vérifiez qu’une modification connue en attente parvienne de l’autre côté et que l’état actuel de la paire soit rétabli. L’entrée signalant la perte de connexion reste dans **Activité** à titre d’historique.

<figure class="help-screenshot"><a href="/screenshots/desktop-sync-activity-verified-2026-10-11.webp"><img src="/screenshots/desktop-sync-activity-verified-2026-10-11.webp" alt="Illustration du guide de synchronisation de bureau « Hors ligne » : capture d’écran vérifiée de Sync Activity de dosya montrant l’état des transferts et de la connexion." width="1100" height="800" loading="lazy" decoding="async" /></a><figcaption>Illustration du guide de synchronisation de bureau « Hors ligne » : capture d’écran vérifiée de Sync Activity de dosya montrant l’état des transferts et de la connexion. <a href="/screenshots/desktop-sync-activity-verified-2026-10-11.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

L’entrée du journal d’activité associée à cette transition est **Lost the connection to dosya.dev - sync will resume by itself when it is back**. La reprise peut passer par un état inactif ou une synchronisation en cours avant **À jour**. Le libellé ne passe donc pas nécessairement directement de Hors ligne à À jour.

## Résultat attendu

La paire existante se reconnecte et reprend les tâches en attente ou nouvellement détectées. Aucune association de dossiers n’est recréée. La prise en compte d’une modification connue qui était en attente confirme la reprise.

Une paire en pause à votre demande, soumise à une limite de fréquence des requêtes, bloquée par les autorisations ou attendant confirmation garde cet état au lieu de Hors ligne. Si la connexion fonctionne déjà, résolvez la situation affichée.

## Guides associés

- [Diagnostiquer la synch.](/desktop/sync-issues)
- [Choisir un mode de synch.](/desktop/sync-modes)
