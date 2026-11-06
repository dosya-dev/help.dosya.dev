---
{
  "articleId": "hc-mobile-backup-retry-large-video",
  "locale": "fr",
  "revision": 1,
  "title": "Relancer une vidéo volumineuse dans la sauvegarde mobile",
  "summary": "Comprenez pourquoi une vidéo volumineuse a été exclue, modifiez la limite de taille de la sauvegarde mobile et tenez compte de la limite actuelle de relance.",
  "category": "files",
  "articleSlug": "mobile-backup-retry-large-video",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Sources examinées localement le 2026-10-14 : apps/mobile/app/backup-failed.tsx, apps/mobile/app/backup-settings.tsx, apps/mobile/src/backup/orchestrator.ts, apps/mobile/src/backup/ledger.ts. Le comportement en production n’a pas été testé. Cette révision attend sa publication.",
  "related": [
    "hc-mobile-backup-retry-failed",
    "hc-mobile-background"
  ],
  "keywords": [
    "sauvegarde mobile relancer vidéo volumineuse",
    "Reprise de la sauvegarde mobile",
    "Aide dosya",
    "stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "25d7c37545a93236697cefb989221e5a2c021ca14d28ceb960e1d7449ed9920f"
}
---
Une vidéo au-dessus du plafond configuré est marquée `skipped_large`, sans erreur d’importation. Le client mobile affiche la ligne exclue et le paramètre de taille, mais son registre actuel ne remet pas une ligne déjà exclue dans la file quand ce paramètre change.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-backup-retry-large-video-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-backup-retry-large-video-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-backup-retry-large-video-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-backup-retry-large-video-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-backup-retry-large-video-help-workflow-2026-10-14.webp" alt="Processus de sauvegarde d’une vidéo volumineuse : section taille de Failed items, modification de Skip large files, nouvelle exécution et absence actuelle de relance d’une ligne déjà exclue." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Processus pour une vidéo volumineuse : examinez **Exclus (limite de taille)**, choisissez une valeur adaptée pour **Ignorer les fichiers volumineux** et relancez la sauvegarde. Une ligne déjà exclue n’est pas réinitialisée dans le client actuel. <a class="workflow-map-full" href="/screenshots/mobile-backup-retry-large-video-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-backup-retry-large-video-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-backup-retry-large-video-help-workflow-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

Les choix du paramètre **Ignorer les fichiers volumineux** sont **Sans limite**, **Plus de 200 Mo**, **Plus de 1 Go** et **Plus de 5 Go**. Augmenter le plafond peut admettre de nouvelles vidéos détectées, mais **Tout réessayer** ne touche que les lignes à l’état `error`.

## Étapes

1. Ouvrez **Sauvegarde**, touchez le compteur **Échec** et cherchez la vidéo sous **Exclus (limite de taille)**.
2. Vérifiez le nom du fichier affiché, sa taille en octets et le message enregistré avant de modifier une règle de sauvegarde.
3. Revenez à **Paramètres de sauvegarde**, ouvrez **Ignorer les fichiers volumineux** et choisissez un plafond supérieur à la taille de la vidéo ou **Sans limite**.
4. Gardez Vidéos et le dossier de l’appareil concerné sélectionnés. Vérifiez l’espace de travail de destination avant une nouvelle exécution.
5. Relancez la sauvegarde et observez **En attente**, l’anneau et l’activité pour les nouvelles vidéos admissibles.
6. Si cette vidéo précise reste comptée comme exclue, utilisez **Signaler ces échecs** ou l’assistance. Le client publié n’a aucune commande pour réinitialiser une ligne `skipped_large` du registre.

### Pourquoi aucune relance n’apparaît

L’écran des échecs propose volontairement **Modifier la limite de taille** pour les lignes exclues, au lieu de **Tout réessayer**. La relance groupée ne réinitialise que les lignes `error`. Lors des analyses suivantes, l’orchestrateur ignore aussi les médias déjà marqués `skipped_large`. Changer le plafond seul ne remet donc pas cette ancienne ligne dans la file.

Ne supprimez pas l’original de l’appareil pendant le test. Une vidéo exclue n’a pas été copiée dans dosya. Aucun message de réussite ni aucune ligne terminée ne la protège.

### Autres conditions qui suspendent un transfert volumineux

Le plafond de taille est distinct des règles réseau et d’alimentation. Avec **Wi-Fi uniquement**, une exécution peut afficher **En pause · en attente du Wi-Fi**. Avec **En charge uniquement**, elle peut attendre la recharge. Un lancement manuel peut contourner les règles de démarrage, mais un changement de réseau ou de recharge en cours peut encore suspendre les importations jusqu’au rétablissement de la condition.

## Résultat attendu

De nouvelles vidéos sous le plafond révisé peuvent entrer dans la file. La vidéo déjà exclue peut rester classée trop volumineuse car le client actuel ne réinitialise pas sa ligne. Considérez-la comme non sauvegardée jusqu’à ce qu’elle apparaisse dans les **Fichiers** du cloud et s’ouvre correctement.

## Guides associés

- [Relancer les éléments en échec](/files/mobile-backup-retry-failed)
- [Dépanner la sauvegarde en arrière-plan](/troubleshooting/mobile-background-backup)
