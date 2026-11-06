---
{
  "articleId": "hc-mobile-permissions",
  "locale": "fr",
  "revision": 1,
  "title": "Gérer les autorisations d’accès aux photos et de notification sur mobile",
  "summary": "Autorisez un accès complet ou limité aux photos, ou refusez-le, et réglez les notifications sur iPhone ou Android, sans modifier les fichiers déjà stockés dans dosya.",
  "category": "account",
  "articleSlug": "mobile-permissions",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérifié le 2026-10-14 à partir de apps/mobile/src/onboarding/permissions.ts, apps/mobile/src/onboarding/steps/PhotoAccessStep.tsx, apps/mobile/src/onboarding/steps/PermissionDeniedStep.tsx, apps/mobile/src/backup/scanner.ts, apps/mobile/app/(tabs)/backup.tsx, apps/mobile/app/notification-settings.tsx et apps/mobile/src/notifications/push.ts. Aucune demande d’autorisation n’a été testée sur un appareil physique ni avec le service push de production. Contrôle ciblé du libellé du canal le 2026-10-23 : apps/mobile/src/notifications/groups.ts:7 utilise common.label.inApp (In-app) pour l’interrupteur de réception dans la boîte de réception. Aucune affirmation sur le fonctionnement de la réception n’a changé.",
  "related": [
    "hc-mobile-backup-setup",
    "hc-mobile-backup-limited-photo-access",
    "hc-notification-preferences"
  ],
  "keywords": [
    "autorisations mobiles dosya",
    "accès aux photos sur iPhone",
    "photos sélectionnées sur Android",
    "autorisation de sauvegarde des photos dans le cloud",
    "paramètres des notifications push"
  ],
  "sourceRevision": 7,
  "sourceHash": "a9c0d64a2851e57aa8cc76be8b2f62427466565ab4cced8e35d17bc70c0fc67a"
}
---
Le système du téléphone détermine si dosya peut lire les photos et afficher des notifications. dosya applique ensuite ses filtres de sauvegarde et ses préférences de notification dans ce périmètre autorisé. Ni un rôle dans l’espace de travail ni un forfait payant n’accordent ces autorisations.

L’accès aux photos peut être complet, limité ou refusé : toute la photothèque est accessible, seuls les éléments sélectionnés le sont, ou aucune analyse n’est possible. iOS désigne l’accès partiel par **limitée**. Android 14 affiche **Select photos** et signale le même état limité à dosya.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-permissions-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-permissions-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-permissions-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-permissions-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-permissions-workflow-map-2026-10-14.webp" alt="Processus d’autorisation : accès aux photos, enregistrement pour les notifications, puis vérification dans dosya." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Choisissez le périmètre d’accès dans le système, revenez à l’écran concerné dans dosya et vérifiez une action sans risque. <a class="workflow-map-full" href="/screenshots/mobile-permissions-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-permissions-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-permissions-workflow-map-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Étapes

### Définissez l’accès aux photos

1. Ouvrez dosya et sélectionnez **Sauvegarde**.
2. Si l’accès n’a pas encore été défini, touchez l’action de configuration de la sauvegarde et lisez **Activer la sauvegarde des photos**. Touchez **Continuer** pour ouvrir l’unique demande système du parcours de configuration initiale.
3. Autorisez l’accès complet pour une sauvegarde étendue, l’accès limité ou aux photos sélectionnées pour un périmètre réduit géré par le système, ou refusez si vous ne voulez pas que dosya lise la photothèque.
4. Si l’accès est refusé, utilisez **Ouvrir les paramètres** sur l’écran **Accès aux photos désactivé**. Dans les paramètres système, suivez **Settings → dosya.dev → Photos → Full Access** sur iPhone, ou **Settings → Apps → dosya.dev → Permissions → Photos and videos** sur Android.
5. Revenez à **Sauvegarde**. dosya revérifie l’autorisation chaque fois que cet onglet redevient actif.
6. Si la liste des points à vérifier affiche **Accès limité aux photos** et **Seules les photos sélectionnées sont sauvegardées. Touchez pour autoriser l’accès complet dans les paramètres de l’appareil.**, touchez cette entrée pour modifier le périmètre système.
7. Vérifiez **Paramètres de sauvegarde → Contenu à sauvegarder**. L’autorisation rend les éléments accessibles, mais **Photos**, **Vidéos**, **Dossiers de l’appareil**, **À partir de** et **Ignorer les fichiers volumineux** déterminent toujours ce que dosya met en attente.

### Définissez l’accès aux notifications

1. Ouvrez **Paramètres → Notifications** dans dosya.
2. Sous **Canaux**, activez **Notifications push**. Sur un téléphone physique, dosya demande l’autorisation au système si celui-ci permet encore d’afficher la demande, puis associe le jeton push de l’appareil au compte actif.
3. Si l’application indique **Activez les notifications de dosya.dev dans les réglages.**, autorisez les notifications dans les paramètres système. Si le système interdit toute nouvelle demande, l’interrupteur dosya ne peut plus afficher de demande système.
4. Réglez **Dans l’app** pour la cloche et la boîte de réception des notifications dosya. Les e-mails et les notifications push ont leurs propres interrupteurs et règles par groupe d’événements. Chaque canal peut donc rester actif si **Dans l’app** est désactivé.
5. Sous **Types de notification**, activez les groupes d’événements dosya dont vous souhaitez recevoir les notifications. Désactiver un groupe parent désactive aussi ses interrupteurs enfants.

<figure class="help-screenshot"><a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp"><img src="/screenshots/app-choice-mobile-availability-2026-10-12.webp" alt="Fiches des applications iPhone et Android dont les autorisations sont gérées par leur système d’exploitation respectif." width="900" height="766" loading="lazy" decoding="async" /></a><figcaption>Les libellés des autorisations varient selon la plateforme. dosya lit l’état qui en résulte : autorisé, limité ou refusé. <a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

L’onglet **Sauvegarde** ne compte que les médias accessibles selon les autorisations système, puis réduit ce nombre avec les filtres dosya. Si les notifications push sont autorisées, **Notifications push** reste activé et cet appareil physique est associé au compte connecté. Refuser l’une ou l’autre autorisation ne modifie pas les fichiers déjà dans le cloud.

## Ce qui change et ce qui reste inchangé

- Révoquer l’accès aux photos empêche les nouvelles analyses de lire la photothèque, sans supprimer les copies déjà importées dans un espace de travail.
- Un accès limité peut donner l’impression qu’une photo manque, même si **Photos** et son dossier sur l’appareil sont activés dans les paramètres de sauvegarde.
- Lors de la première session connectée, dosya peut demander une fois l’autorisation des notifications. Les sessions suivantes réutilisent la décision existante sans nouvelle demande à chaque lancement.
- L’enregistrement pour les notifications push n’est pas pris en charge sur simulateur et affiche **Push : appareil physique requis.** Une version compilée sans identifiant de projet EAS affiche **Push non configuré pour ce build (pas d’ID de projet EAS).**
- Désactiver **Notifications push** retire le jeton du téléphone de la liste de diffusion du serveur. Cela ne désactive pas les groupes de notifications eux-mêmes.
- L’autorisation des contacts est demandée séparément depuis l’écran des contacts, pas lors de la configuration initiale de l’accès aux photos.

## Dépannage

**La sauvegarde indique toujours que l’accès aux photos est désactivé.** Dans les paramètres système, rouvrez la fiche dosya et vérifiez que le changement est enregistré. Quittez puis rouvrez **Sauvegarde** pour relancer le contrôle.

**Seules certaines images sont comptées.** Vérifiez **Accès limité aux photos** ou le mode de photos sélectionnées d’Android avant de modifier les filtres dosya. L’application ne peut pas lister les éléments masqués par le système.

**Les notifications push sont activées, mais aucune alerte n’arrive.** Vérifiez que le groupe d’événements est activé, que l’appareil est toujours enregistré et que le système autorise les notifications. L’enregistrement push exige un appareil physique et une connexion Internet. L’interrupteur **Dans l’app** concerne la cloche et la boîte de réception, pas les notifications push.

**Le système n’affiche plus de demande.** Passez par les paramètres système. dosya ne répète volontairement pas une demande d’autorisation que la plateforme a déclarée indisponible.

## Guides associés

- [Configurer la sauvegarde des photos sur mobile](/files/mobile-photo-backup)
- [Étendre l’accès limité aux photos](/files/mobile-backup-limited-photo-access)
- [Choisir les préférences de notification](/account/notification-preferences)
