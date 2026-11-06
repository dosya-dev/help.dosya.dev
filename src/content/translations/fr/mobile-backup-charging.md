---
{
  "articleId": "hc-mobile-backup-charging",
  "locale": "fr",
  "revision": 1,
  "title": "Maintenir la sauvegarde pendant la charge",
  "summary": "Utilisez En charge uniquement pour la sauvegarde automatique. Comprenez l’exception manuelle et l’attente de cinq minutes après débranchement.",
  "category": "files",
  "articleSlug": "mobile-backup-charging",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Sources vérifiées localement le 2026-10-14 : apps/mobile/app/backup-settings.tsx, apps/mobile/src/backup/policy.ts, apps/mobile/src/backup/orchestrator.ts et apps/mobile/app/(tabs)/backup.tsx. Comportement en production non testé ; révision en attente de publication. Vérification ciblée du libellé le 2026-10-23 : apps/mobile/src/backup/ui/CoverageRing.tsx utilise common.action.startBackup (Démarrer la sauvegarde) pour le lancement manuel. Comportement inchangé.",
  "related": [
    "hc-mobile-backup-setup",
    "hc-mobile-backup-settings"
  ],
  "keywords": [
    "charge et sauvegarde mobile",
    "commandes de sauvegarde mobile",
    "aide dosya",
    "transfert de fichiers"
  ],
  "sourceRevision": 7,
  "sourceHash": "104db1ca23abb4f97bb0fc4328d0ac5272933a2fd3f10335132986f0939a86e0"
}
---
**En charge uniquement** contrôle les démarrages automatiques et les attentes en cours. Un test manuel avec **Démarrer la sauvegarde** ignore volontairement cette exigence de charge pour le cycle actuel.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-backup-charging-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-backup-charging-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-backup-charging-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-backup-charging-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-backup-charging-workflow-map-2026-10-14.webp" alt="Parcours clair en quatre étapes : paramètres de sauvegarde mobile, règle de charge, vérification de l’état et actualisation." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Le processus ouvre les paramètres de sauvegarde mobile, change la règle de charge, vérifie les explications des pauses dans l’état du cycle et rouvre la vue. <a class="workflow-map-full" href="/screenshots/mobile-backup-charging-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-backup-charging-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-backup-charging-workflow-map-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

**Réglez l’automatisation**

La sauvegarde automatique vérifie aussi la connexion, **Wi-Fi uniquement** et le seuil intégré de 20 % sans alimentation. Ce seuil conditionne le démarrage : un cycle actif ne se suspend pas simplement parce que la charge passe de 20 % à 19 %.

## Étapes

1. Ouvrez l’application mobile, choisissez l’espace de travail voulu, puis **Paramètres de sauvegarde**.
2. Sous **Quand sauvegarder**, activez **En charge uniquement**. Gardez l’option **Sauvegarde auto** activée pour lancer les tâches planifiées selon cette règle.
3. Débranchez avant le début d’un cycle automatique et vérifiez qu’il ne démarre pas. Le motif d’attente lié à cette règle est **waiting-for-charge**. L’interface Sauvegarde active dit **en attente de recharge**.
4. Branchez un chargeur reconnu et gardez le réseau et l’accès à la photothèque disponibles. Le système décide de la prochaine occasion en arrière-plan : la charge ne garantit pas une exécution immédiate.
5. Pendant un petit cycle automatique actif, débranchez. L’importation passe à **en attente de recharge** et attend au plus cinq minutes. Sans reprise de l’alimentation, le cycle se termine proprement et les lignes inachevées du registre restent admissibles à un cycle futur.


**Exception du cycle manuel**

Toucher **Démarrer la sauvegarde** ignore l’exigence de charge pour ce cycle sans modifier le réglage. Utilisez ce parcours pour continuer volontairement sans alimentation. Il peut aussi proposer une exception ponctuelle au Wi-Fi uniquement pour le réseau mobile. Lisez l’invite avant de poursuivre.

L’arrêt du cycle ou l’expiration du délai n’efface pas les médias sources inachevés. Vérifiez le contenu sauvegardé dans **Fichiers** avant toute suppression après sauvegarde ou retrait manuel des originaux.

## Résultat attendu

L’automatisation ne démarre que selon la règle de charge enregistrée. Un cycle interrompu indique l’attente du chargeur puis s’arrête après cinq minutes. La sauvegarde manuelle reste une exception explicite.

## Guides associés

- [Configurer la sauvegarde mobile](/files/mobile-photo-backup)
- [Modifier les paramètres de sauvegarde](/files/mobile-backup-settings)
