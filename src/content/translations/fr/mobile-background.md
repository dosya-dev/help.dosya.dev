---
{
  "articleId": "hc-mobile-background",
  "locale": "fr",
  "revision": 1,
  "title": "Relancer la sauvegarde mobile en arrière-plan",
  "summary": "Rétablissez la sauvegarde photo après une interruption liée aux autorisations, au réseau, à l’alimentation, à l’espace, au stockage, à un arrêt manuel ou à la planification système.",
  "category": "troubleshooting",
  "articleSlug": "mobile-background-backup",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Code source examiné le 2026-10-14 dans apps/mobile/src/backup/background.ts ; apps/mobile/src/backup/policy.ts ; apps/mobile/src/backup/settings.ts ; apps/mobile/src/backup/runState.ts ; apps/mobile/src/backup/ui/engineStatus.ts ; apps/mobile/src/backup/ui/CoverageRing.tsx ; apps/mobile/src/backup/orchestrator.ts ; apps/mobile/src/backup/ledger.ts ; apps/mobile/src/onboarding/permissions.ts ; apps/mobile/src/upload/uploadBlock.ts. Aucun test en arrière-plan sur appareil physique. Preuves locales uniquement ; aucune requête en production.",
  "related": [
    "hc-mobile-permissions",
    "hc-mobile-backup-progress",
    "hc-storage-usage"
  ],
  "keywords": [
    "sauvegarde mobile en pause",
    "sauvegarde photo en arrière-plan",
    "en attente du Wi-Fi",
    "sauvegarde dosya inactive"
  ],
  "sourceRevision": 6,
  "sourceHash": "b9f19b917a473df4c9550fb7df09671ff45a29d3b96d69246b9b0d71ba3d9e77"
}
---
Vérifiez d’abord qu’une photo s’importe avec dosya ouverte. Un échec au premier plan indique autorisation, compte, espace, stockage ou règle de fichier ; une réussite sans progression une fois l’application fermée indique planification système ou restrictions d’arrière-plan.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-background-backup-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-background-backup-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-background-backup-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-background-backup-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-background-backup-workflow-map-2026-10-14.webp" alt="Reprise mobile : lire l’état Sauvegarde, corriger accès photo et blocages des règles, terminer une importation au premier plan, puis tester un réveil ultérieur en arrière-plan." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Distinguez refus de transfert et délai de planification système : ouvrez une copie cloud récente avant de tester l’application fermée. <a class="workflow-map-full" href="/screenshots/mobile-background-backup-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-background-backup-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-background-backup-workflow-map-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Étapes

Ouvrez **Sauvegarde** et confirmez l’espace de travail en haut. Le libellé central indique la suite :

- **En pause · en attente du Wi-Fi** : connectez le Wi-Fi ou désactivez Wi-Fi uniquement.
- **En pause · en attente de recharge** : branchez l’appareil ou désactivez la sauvegarde uniquement en charge.
- **En pause · hors ligne** : rétablissez le réseau avant de réessayer.
- **Pause temporaire…** : arrêtez les activités intensives et laissez refroidir le téléphone ; la reprise peut être automatique.
- **En pause** avec **Touchez pour réessayer** : un blocage fatal d’importation est mémorisé. Corrigez le motif affiché, puis touchez une fois pour débloquer et réessayer.
- **Prêt** : sauvegarde automatique désactivée. Activez-la ou démarrez manuellement.
- **Protégée** : moteur activé mais inactif ; consultez couverture et dernière Activité sans attendre un indicateur d’importation permanent.

Après **Arrêter la sauvegarde**, les déclenchements automatiques restent arrêtés jusqu’au redémarrage de la sauvegarde. Relancer l’application ne suffit pas à annuler ce choix.

## Rétablissez l’accès aux photos et la sélection

dosya doit pouvoir lire photo ou vidéo avant de l’importer. Autorisez Photos/Médias dans les paramètres système de l’application. Sur iPhone, **Limited Access** sauvegarde seulement les éléments choisis pour dosya : ajoutez l’élément manquant à la sélection ou élargissez l’accès si vous le souhaitez.

Revenez à **Sauvegarde → Contenu de la sauvegarde** et vérifiez filtres d’album, type de média, date et taille. Un élément exclu n’entre pas dans la couverture ni dans la file d’attente. Un élément impossible à récupérer, comme un original iCloud indisponible ou une photo désormais restreinte, sera retenté à une prochaine exécution et signalé.

## Vérifiez les règles d’alimentation et de réseau

Par défaut : Wi-Fi uniquement, chargeur non requis et démarrage à partir de 20 % de batterie si débranché. Ce seuil ne régit que le démarrage. Une importation active est suspendue si réseau, Wi-Fi ou exigence de charge changent ; passer sous le seuil de batterie en cours d’exécution ne la suspend pas à lui seul.

Le système décide quand exécuter les tâches en arrière-plan. dosya demande un intervalle minimal de 15 minutes, mais Android et iOS peuvent différer cette exécution pour des raisons de batterie, de température, de réseau ou de planification. Ces 15 minutes sont un minimum demandé, pas une promesse de livraison.

Autorisez activité et données en arrière-plan pour dosya dans les paramètres. Si la continuité compte, désactivez l’optimisation de batterie par application qui empêche les tâches planifiées. Sur iPhone, les importations compatibles peuvent continuer via le transfert natif après verrouillage ; Android utilise le service de sauvegarde au premier plan pendant le transfert. Un arrêt forcé ou une restriction système peut empêcher les réveils ultérieurs.

## Vérifiez l’importation au premier plan

1. Gardez dosya ouverte sur **Sauvegarde**, avec réseau autorisé et alimentation suffisante.
2. Choisissez une photo récente non confidentielle incluse par les filtres.
3. Démarrez ou relancez la sauvegarde une fois. Observez **Analyse…**, les tâches en attente et l’état d’importation du fichier.
4. Si un refus concerne stockage, adhésion à l’espace, droit d’importation, extension ou taille, corrigez-le dans l’espace indiqué. La planification ne contourne pas les règles serveur.
5. Attendez la sortie de la file d’attente. Ouvrez **Fichiers** dans le même espace, puis la copie cloud.

Chaque élément illisible ou en échec répété est limité à cinq tentatives automatiques. Il reste ensuite compté en échec jusqu’à une reprise explicite depuis la vue des échecs. Un élément **trop volumineux** ne sera retenté qu’après modification du filtre de taille ou de la source ; réessayer sans changer la limite ne rend pas les mêmes octets acceptables.

<figure class="help-screenshot"><a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp"><img src="/screenshots/app-choice-mobile-availability-2026-10-12.webp" alt="Page de disponibilité mobile dosya pour identifier le client iPhone ou Android installé avant de vérifier les paramètres d’arrière-plan propres à la plateforme." width="900" height="766" loading="lazy" decoding="async" /></a><figcaption>Suivez les instructions système de la plateforme installée ; les paramètres d’autorisation du navigateur ne contrôlent pas la sauvegarde photo native. <a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

Après réussite au premier plan, laissez la sauvegarde automatique active et créez une photo inoffensive conforme aux filtres. Verrouillez ou quittez normalement, sans arrêt forcé. Rouvrez dosya plus tard. Le passage au premier plan finalise les tâches d’arrière-plan terminées et lance un rattrapage : inspectez **Activité**, puis ouvrez la nouvelle copie cloud dans **Fichiers**.

L’exécution en arrière-plan est ignorée si le compte est déconnecté, si la sauvegarde automatique est désactivée, si aucun espace de destination n’est choisi, si le moteur est arrêté manuellement, si une règle bloque l’exécution ou si un blocage fatal d’importation attend une reprise manuelle. Si le premier plan fonctionne mais plusieurs occasions d’arrière-plan échouent, ouvrez une demande d’assistance privée : modèle du téléphone, versions système et dosya, état Sauvegarde, espace choisi, règles réseau/alimentation, heure approximative et éventuel arrêt forcé. Ne joignez aucune photo privée sans moyen de transfert approuvé par l’assistance.

## Guides associés

- [Gérer les autorisations mobiles](/account/mobile-permissions)
- [Suivre la progression de la sauvegarde](/files/mobile-backup-progress)
- [Comprendre l’utilisation du stockage](/uploading/storage-usage)
