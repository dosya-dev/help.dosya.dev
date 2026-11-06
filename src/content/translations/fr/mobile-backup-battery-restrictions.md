---
{
  "articleId": "hc-mobile-backup-battery-restrictions",
  "locale": "fr",
  "revision": 1,
  "title": "Vérifier les restrictions de batterie qui suspendent la sauvegarde",
  "summary": "Diagnostiquez les restrictions de batterie : distinguez les conditions de démarrage dosya, la planification système, les pauses en cours de sauvegarde et les dérogations manuelles.",
  "category": "files",
  "articleSlug": "mobile-backup-battery-restrictions",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Sources examinées localement le 2026-10-14 : apps/mobile/src/backup/policy.ts, apps/mobile/src/backup/background.ts, apps/mobile/app/(tabs)/backup.tsx et apps/mobile/app/backup-settings.tsx. Le comportement en production n’a pas été testé. Cette révision attend sa publication. Vérification ciblée du libellé le 2026-10-23 : apps/mobile/src/backup/ui/CoverageRing.tsx utilise common.action.startBackup (Démarrer la sauvegarde) pour le lancement manuel. Comportement inchangé.",
  "related": [
    "hc-mobile-backup-retry-failed",
    "hc-mobile-background"
  ],
  "keywords": [
    "sauvegarde mobile restrictions batterie",
    "Reprise de la sauvegarde mobile",
    "Aide dosya",
    "stockage cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "3234a32dda9b4011bc477ae54bea863dd1f537f2e58eb4c1c5230f5c1baac20c"
}
---
dosya vérifie ses règles d’alimentation. iOS et Android décident séparément quand autoriser les tâches en arrière-plan. Diagnostiquez ces niveaux séparément : un seul réglage de batterie ne peut pas imposer une sauvegarde immédiate.

<figure class="help-screenshot"><a href="/screenshots/mobile-backup-battery-restrictions-help-workflow-2026-10-14.webp"><img src="/screenshots/mobile-backup-battery-restrictions-help-workflow-2026-10-14.webp" alt="Processus sombre en quatre étapes : paramètres de sauvegarde, autorisation en arrière-plan, test en charge, application ouverte et vérification de la file." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Le processus affiché ouvre les paramètres de sauvegarde, autorise l’activité en arrière-plan, garde l’application ouverte et le téléphone en charge, puis vérifie la reprise des tâches en attente. <a href="/screenshots/mobile-backup-battery-restrictions-help-workflow-2026-10-14.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

**Conditions d’alimentation de dosya**

Une sauvegarde automatique ne démarre pas si le téléphone est débranché et sous le seuil fixe de 20 % de batterie. Ce seuil n’est pas réglable. **En charge uniquement** impose en plus la recharge. Une fois la sauvegarde lancée, passer sous 20 % ne la suspend pas. Les pauses en cours d’exécution dépendent de la connectivité et des paramètres Wi-Fi uniquement et recharge uniquement.

## Étapes

1. Ouvrez l’onglet **Sauvegarde** et lisez l’état avant de modifier les paramètres système. Vérifiez l’espace de travail actif et si l’application attend la recharge, le Wi-Fi ou une connexion.
2. Dans **Paramètres de sauvegarde** sur mobile, vérifiez **Sauvegarde auto**, **Wi-Fi uniquement**, **En charge uniquement** et **Importer lorsque l’écran est verrouillé**. Notez leurs valeurs initiales.
3. Vérifiez les réglages système de dosya pour la batterie et l’arrière-plan. Les noms varient selon le système et le fabricant : fiez-vous aux libellés de votre appareil, sans supposer un chemin de menu universel.
4. Pour un test contrôlé, gardez dosya ouvert, branchez le téléphone et sauvegardez un élément non sensible. **Démarrer la sauvegarde** lance une exécution manuelle qui ignore la règle de recharge pour cette fois. Une confirmation d’usage des données mobiles peut aussi contourner temporairement la règle Wi-Fi sans changer les préférences enregistrées.
5. Vérifiez la copie cloud dans **Fichiers** avant toute suppression sur le téléphone. Réactivez les restrictions souhaitées après le test.


**Limites en arrière-plan**

dosya demande un intervalle minimal de 15 minutes en arrière-plan, mais le système décide du moment réel. iOS accorde environ 120 secondes de préparation à la tâche planifiée. **Importer lorsque l’écran est verrouillé** active le transfert natif sur appareil verrouillé si disponible, mais pas dans Expo Go. Android utilise un service au premier plan pendant les tâches actives.

N’attendez pas une reprise instantanée après avoir modifié les paramètres de batterie. Il faut toujours un créneau autorisé, du réseau, l’accès aux photos et à l’espace de travail, ainsi que du stockage.

## Résultat attendu

L’élément test progresse tant que l’application est ouverte et le téléphone branché. Les tâches automatiques suivantes reprennent quand les règles dosya enregistrées et la planification système l’autorisent.

## Guides associés

- [Relancer les éléments en échec](/files/mobile-backup-retry-failed)
- [Dépanner la sauvegarde en arrière-plan](/troubleshooting/mobile-background-backup)
