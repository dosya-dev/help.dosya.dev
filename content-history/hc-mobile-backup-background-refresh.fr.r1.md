---
{
  "articleId": "hc-mobile-backup-background-refresh",
  "locale": "fr",
  "revision": 1,
  "title": "Rétablir la sauvegarde mobile en arrière-plan",
  "summary": "Rétablissez la sauvegarde cloud automatique quand dosya ne progresse plus en arrière-plan : vérifiez ses paramètres, les règles réseau, l’alimentation et les importations sur iPhone verrouillé.",
  "category": "files",
  "articleSlug": "mobile-backup-background-refresh",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Vérifié dans le code source local actuel le 2026-10-14 : règles de sauvegarde automatique, enregistrement des tâches en arrière-plan, transfert sur iOS verrouillé, messages d’état de sauvegarde et alertes.",
  "related": [
    "hc-mobile-backup-retry-failed",
    "hc-mobile-background"
  ],
  "keywords": [
    "sauvegarde mobile actualisation arrière-plan",
    "sauvegarde cloud automatique",
    "importation photos arrière-plan",
    "sauvegarde iPhone verrouillé",
    "sauvegarde Android arrière-plan"
  ],
  "sourceRevision": 2,
  "sourceHash": "d7a8aebd4f48d5eb71e9fa4a187e359686b0bed3ec6f1a92f81e7c1c7f1b6ff0"
}
---
La sauvegarde mobile automatique fonctionne si vous êtes connecté à dosya, si l’option **Sauvegarde auto** est activée et si l’appareil respecte vos règles réseau et d’alimentation. Le système choisit quand accorder du temps aux tâches en arrière-plan. La progression peut donc se faire par lots, sans démarrer après chaque photo.

<figure class="help-screenshot"><a href="/screenshots/mobile-background-backup-map-2026-10-14.webp"><img src="/screenshots/mobile-background-backup-map-2026-10-14.webp" alt="Schéma des paramètres de sauvegarde auto, de réseau, d’alimentation et d’importation sur iPhone verrouillé." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Schéma de l’interface : la sauvegarde automatique dépend des règles réseau et d’alimentation choisies. Sur iPhone s’ajoute le réglage d’importation lorsque l’écran est verrouillé. <a href="/screenshots/mobile-background-backup-map-2026-10-14.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Avant de commencer

1. Ouvrez dosya et choisissez **Sauvegarde**.
2. Lisez l’état autour de l’anneau de progression et les éléments sous **Éléments à traiter**.
3. Si **En attente du Wi-Fi** apparaît, connectez-vous au Wi-Fi ou ouvrez **Paramètres → Paramètres de sauvegarde** et désactivez **Wi-Fi uniquement**.
4. Si l’état indique une attente de recharge, branchez le téléphone ou désactivez **En charge uniquement**.
5. Si **Sauvegarde automatique en pause** apparaît, touchez cette ligne ou le bouton de sauvegarde. Une exécution manuelle efface la pause enregistrée et relance la file.
6. Vérifiez que **Contenu de la sauvegarde** inclut au moins un dossier de l’appareil et les types de photos ou vidéos attendus.

<figure class="help-screenshot"><a href="/screenshots/mobile-app-overview-2026-10-13.webp"><img src="/screenshots/mobile-app-overview-2026-10-13.webp" alt="Page mobile dosya sur la sauvegarde automatique des photos et la disponibilité sur mobile." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>La sauvegarde mobile dosya est conçue pour continuer après configuration. La page Sauvegarde reste la référence pour les pauses et la progression. <a href="/screenshots/mobile-app-overview-2026-10-13.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Étapes : rétablissez la sauvegarde en arrière-plan

Ouvrez **Paramètres → Paramètres de sauvegarde** et vérifiez ces points :

- L’option **Sauvegarde auto** est activée.
- **Wi-Fi uniquement** correspond au réseau utilisé.
- **En charge uniquement** correspond à l’alimentation du téléphone.
- Sur iPhone, **Importer lorsque l’écran est verrouillé** est activé si vous souhaitez que le service natif transfère en arrière-plan les importations préparées quand le téléphone est verrouillé.

Sur iPhone, gardez dosya dans le sélecteur d’applications et branchez le téléphone pour une première sauvegarde volumineuse. Si des tâches natives tournent en arrière-plan, la page Sauvegarde affiche **Importation en arrière-plan**. Forcer la fermeture peut priver l’application des créneaux habituels en arrière-plan.

Sur les deux plateformes, vérifiez les paramètres système de dosya si son activité en arrière-plan est restreinte. Autorisez cette activité et l’accès aux données. Retirez les restrictions de batterie qui suspendent explicitement dosya. Le nom des commandes dépend du fabricant et de la version du système.

## Faites un test contrôlé

1. Ajoutez une nouvelle photo non confidentielle dans un dossier inclus.
2. Ouvrez dosya, revenez à **Sauvegarde** et touchez une fois le bouton de sauvegarde.
3. Attendez le début de l’analyse ou de l’importation de l’élément, puis quittez dosya sans forcer sa fermeture.
4. Rouvrez l’application et vérifiez le nombre d’éléments protégés et l’activité récente.

Le test réussit si le nouvel élément est marqué comme importé et reste disponible dans l’espace de travail dosya actif. S’il ne fonctionne que lorsque l’application est visible, revérifiez les autorisations système en arrière-plan et le réglage iPhone **Importer lorsque l’écran est verrouillé**.

## Dépannage

Une batterie faible peut empêcher une sauvegarde automatique de démarrer. Une perte de réseau, la limite de stockage de l’espace de travail, une adhésion révoquée ou l’absence de droit d’importation peuvent aussi suspendre le moteur. dosya affiche ces pauses bloquantes sur la page Sauvegarde et peut envoyer une notification **En pause**. Ouvrez-la, corrigez la cause indiquée et faites une relance manuelle.

## Résultat attendu

Le nouvel élément test est importé après le passage en arrière-plan. La page Sauvegarde n’affiche plus de pause liée aux règles ou à une erreur bloquante.

## Limites et précisions

Le système décide du moment exact des tâches en arrière-plan. dosya peut les préparer et les enregistrer, sans garantir une exécution immédiate après chaque nouvelle photo.

## Guides associés

- [Relancer les éléments en échec](/files/mobile-backup-retry-failed)
- [Dépanner la sauvegarde en arrière-plan](/troubleshooting/mobile-background-backup)
