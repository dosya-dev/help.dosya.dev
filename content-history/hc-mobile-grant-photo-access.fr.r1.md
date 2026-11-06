---
{
  "articleId": "hc-mobile-grant-photo-access",
  "locale": "fr",
  "revision": 1,
  "title": "Autoriser l’accès aux photos pour la sauvegarde mobile",
  "summary": "Autorisez l’accès complet ou limité à la photothèque pour la sauvegarde mobile, comprenez la portée de chaque option et actualisez dosya après un changement des paramètres système.",
  "category": "account",
  "articleSlug": "mobile-grant-photo-access",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification locale le 2026-10-14 à partir de apps/mobile/src/onboarding/steps/PhotoAccessStep.tsx, apps/mobile/src/onboarding/permissions.ts, apps/mobile/src/backup/scanner.ts, apps/mobile/app/(tabs)/backup.tsx et des tests d’autorisations et d’analyse. Aucune photothèque d’appareil ni sauvegarde de production n’a été ouverte.",
  "related": [
    "hc-mobile-install",
    "hc-mobile-permissions"
  ],
  "keywords": [
    "mobile autoriser l’accès aux photos",
    "Configuration mobile et détails des autorisations",
    "Aide dosya",
    "stockage cloud sécurisé"
  ],
  "sourceRevision": 5,
  "sourceHash": "ae7f17991cc3ee188a5012408387f7518f30c1bd0a03bb3094e5849c484e13fd"
}
---
L’autorisation détermine les photos et vidéos locales que dosya peut repérer pour la sauvegarde. À elle seule, elle ne déclenche aucune importation. L’exécution d’une sauvegarde et ses paramètres de destination déterminent toujours ce qui quitte l’appareil.

<figure class="help-screenshot"><a href="/screenshots/mobile-grant-photo-access-help-workflow-2026-10-14.webp"><img src="/screenshots/mobile-grant-photo-access-help-workflow-2026-10-14.webp" alt="Processus d’autorisation de la photothèque : accès complet, sélection limitée, refus et écran de sauvegarde actualisé." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>L’autorisation définit les médias locaux que dosya peut analyser. Elle ne lance aucune importation à elle seule. <a href="/screenshots/mobile-grant-photo-access-help-workflow-2026-10-14.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Étapes

1. À la première configuration, lisez **Activer la sauvegarde des photos**, puis sélectionnez **Continuer**. Cette action ouvre la boîte de dialogue d’autorisation d’iOS ou d’Android. Le simple affichage de l’écran explicatif ne déclenche aucune demande d’accès aux photos.
2. Choisissez l’accès complet pour inclure toutes les photos et vidéos admissibles. Choisissez l’accès limité à une sélection pour ne rendre visibles à dosya que les médias choisis.
3. Terminez la configuration de la sauvegarde ou ouvrez plus tard l’onglet **Sauvegarde**. En cas de refus, **Accès aux photos** s’affiche pour vous inviter à autoriser l’accès aux photos et explique que l’autorisation est nécessaire pour les originaux en pleine résolution.
4. Si la page de sauvegarde affiche **Accès limité aux photos**, sélectionnez ce contrôle pour ouvrir les paramètres de l’appareil. Ajoutez des médias à la sélection autorisée ou remplacez-la.
5. Revenez à **Sauvegarde**. À chaque réactivation, l’écran revérifie l’autorisation et les restrictions d’accès, puis recalcule le nombre de médias selon les filtres photo/vidéo, dossier et date actuels.

<figure class="help-screenshot"><a href="/screenshots/mobile-app-overview-2026-10-13.webp"><img src="/screenshots/mobile-app-overview-2026-10-13.webp" alt="Disponibilité de dosya sur iOS et Android et autorisations de sauvegarde de la photothèque." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Les deux plateformes mobiles prises en charge permettent l’accès à tous les médias ou à une sélection. <a href="/screenshots/mobile-app-overview-2026-10-13.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

L’accès partiel porte le nom **limitée** sur les versions récentes d’iOS et **Select photos** sur Android 14. Le module de photothèque les traite comme un accès limité. L’analyse demande des lots de **100 éléments**, les plus récents d’abord. Elle lit les identifiants et métadonnées avant de charger les octets. Un élément iCloud ou à accès limité inaccessible est ignoré comme illisible pour permettre une nouvelle tentative ultérieure.

Modifier l’accès ne supprime rien du stockage cloud. Retirer l’autorisation bloque les analyses futures et peut rendre les totaux de couverture indisponibles. Les originaux déjà importés restent dans l’espace de travail de destination, sauf si vous les y supprimez.

## Résultat attendu

L’écran de sauvegarde n’affiche plus **Accès aux photos**. L’accès complet permet de compter toute la photothèque autorisée. En accès limité, l’écran affiche **Seules les photos sélectionnées sont sauvegardées. Touchez pour autoriser l’accès complet dans les paramètres de l’appareil.**

## Dépannage

**La boîte de dialogue système ne réapparaît pas.** iOS et Android peuvent ne l’afficher qu’une fois. Ouvrez les paramètres de dosya.dev sur l’appareil et modifiez l’autorisation Photos/Photos and videos.

**Certains médias autorisés restent inaccessibles.** Un original iCloud peut ne pas se télécharger, une URI locale peut être illisible ou un fichier peut faire zéro octet. Android attend **1,5 seconde** puis revérifie une fois l’élément de taille nulle. Les éléments non résolus sont conservés pour une autre exécution.

**Rien n’est sélectionné malgré l’autorisation.** Vérifiez **Contenu à sauvegarder**. Un filtre de dossiers en mode inclusion sans dossier constitue une sélection vide valide. Ajoutez au moins un dossier pour qu’une exécution puisse trouver des médias.

## Guides associés

- [Installer une version compatible avec la sauvegarde des photos](/account/mobile-install)
- [Comparer toutes les autorisations mobiles](/account/mobile-permissions)
