---
{
  "articleId": "hc-mobile-backup-network",
  "locale": "fr",
  "revision": 1,
  "title": "Choisir le Wi-Fi ou le réseau mobile pour la sauvegarde",
  "summary": "Réglez les options de réseau mobile, de Wi-Fi, de charge et de batterie faible. Appliquez ensuite une exception à un seul cycle sans modifier la politique des sauvegardes automatiques suivantes.",
  "category": "files",
  "articleSlug": "mobile-backup-network",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Vérifié localement avec apps/mobile/app/backup-settings.tsx, app/(tabs)/backup.tsx, src/backup/policy.ts, background.ts, orchestrator.ts, upload/pacing.ts et des tests ciblés. Aucune instance de production consultée ; publication en attente. Vérification ciblée du libellé le 2026-10-23 : apps/mobile/src/backup/ui/CoverageRing.tsx utilise common.action.startBackup (Démarrer la sauvegarde) pour le lancement manuel. Comportement inchangé.",
  "related": [
    "hc-mobile-backup-setup",
    "hc-mobile-backup-settings"
  ],
  "keywords": [
    "réseau de sauvegarde mobile",
    "sauvegarde photo Wi-Fi",
    "sauvegarde sur réseau mobile",
    "stockage cloud",
    "sauvegarde de fichiers"
  ],
  "sourceRevision": 7,
  "sourceHash": "d34974b68d3e9fa0237616ab2b9afb76646ac08578b89246374440882eb69194"
}
---
La politique de sauvegarde mobile détermine le démarrage automatique et l’attente d’un transfert actif. Un cycle manuel peut déroger temporairement aux règles de réseau mobile ou de charge sans affaiblir les automatismes futurs.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-backup-network-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-backup-network-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-backup-network-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-backup-network-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-backup-network-workflow-map-2026-10-14.webp" alt="Politique réseau : attente Wi-Fi automatique et confirmation manuelle des données mobiles." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Choisissez la politique permanente dans les paramètres de sauvegarde, puis décidez séparément d’une exception pour un seul cycle manuel. <a class="workflow-map-full" href="/screenshots/mobile-backup-network-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-backup-network-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-backup-network-workflow-map-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Étapes

1. Ouvrez **Paramètres → Sauvegarde** et trouvez **Quand sauvegarder**.
2. Gardez **Wi-Fi uniquement** activé pour empêcher le démarrage automatique sur données mobiles. Ne le désactivez que si l’usage récurrent du réseau mobile convient. Le choix s’enregistre aussitôt.
3. Activez **En charge uniquement** pour attendre une alimentation externe. Même si cette option est désactivée, un appareil débranché sous le seuil intégré de 20 % ne démarre aucun nouveau cycle.
4. Revenez à Sauvegarde et lisez l’alerte. **En attente du Wi-Fi** signifie que l’automatisme attend sur réseau mobile. **Hors ligne** indique une reprise au rétablissement de la connexion.
5. Pour un cycle mobile unique en gardant **Wi-Fi uniquement**, touchez **Démarrer la sauvegarde**, lisez **Sauvegarder cette fois avec les données mobiles ?**, puis choisissez **Utiliser les données mobiles**. Le dialogue précise que l’exception ne vaut que pour ce cycle.
6. Un lancement manuel avec **Démarrer la sauvegarde** ignore aussi **En charge uniquement** pour ce cycle. L’arrêt ou la fin de la file retire l’exception. L’automatisation suivante reprend les réglages enregistrés.

Si la connexion disparaît, le Wi-Fi se coupe ou le chargeur est retiré pendant un cycle concerné, les importations attendent avec **Hors ligne**, **En attente du Wi-Fi** ou **en attente de recharge**. L’analyseur attend au plus 5 minutes. Sans rétablissement, le cycle se termine proprement, garde les lignes inachevées du registre en attente et laisse un cycle ultérieur reprendre.

Le seuil de 20 % n’est vérifié qu’avant démarrage, appareil débranché. Il n’interrompt pas un transfert déjà en cours quand la batterie passe à 19 %. Le système peut toutefois retarder ou arrêter les tâches en arrière-plan selon ses propres règles de batterie et de planification.

Application active, Android utilise un service de premier plan de synchronisation de données pour la sauvegarde. L’iPhone peut confier les importations prises en charge au transport natif d’arrière-plan si **Importer lorsque l’écran est verrouillé** est activé. Expo Go ne fournit pas ce transport iOS.

<figure class="help-screenshot"><a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp"><img src="/screenshots/app-choice-mobile-availability-2026-10-12.webp" alt="Cartes de plateforme dosya pour obtenir l’application mobile native avec réglages réseau de sauvegarde." width="900" height="766" loading="lazy" decoding="async" /></a><figcaption>L’application native publiée fournit les API réseau, batterie et arrière-plan utilisées par ces commandes. <a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

Un cycle automatique ne commence que sur une connexion et une alimentation autorisées. Un cycle bénéficiant d’une exception manuelle confirmée continue sur réseau mobile ou sans chargeur, tandis que **Wi-Fi uniquement** et **En charge uniquement** gardent leurs valeurs pour le prochain cycle automatique.

Si **Démarrer la sauvegarde** affiche **Autorisez d’abord l’accès aux photos : consultez la liste en haut de cet écran.**, corrigez l’accès à la photothèque avant de tester la politique réseau. **Échec de la sauvegarde : <message>** indique une erreur de requête. Un problème de stockage, d’adhésion ou de droit d’importation peut aussi suspendre la sauvegarde automatique jusqu’à correction et nouvelle tentative.

## Guides associés

- [Commencer une sauvegarde privilégiant le Wi-Fi](/files/mobile-photo-backup)
- [Examiner tous les réglages de sauvegarde](/files/mobile-backup-settings)
