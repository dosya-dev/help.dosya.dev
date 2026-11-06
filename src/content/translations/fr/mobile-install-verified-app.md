---
{
  "articleId": "hc-mobile-install-verified-app",
  "locale": "fr",
  "revision": 1,
  "title": "Installez une application mobile dosya vérifiée",
  "summary": "Installez dosya depuis une source tenue à jour : iOS, Google Play, AppGallery ou APK direct. Vérifiez l’identité du paquet et évitez les conflits de signature.",
  "category": "account",
  "articleSlug": "mobile-install-verified-app",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Sources examinées localement le 2026-10-14 : src/pages/mobile.astro, src/lib/store-links.ts, apps/mobile/app.config.ts, apps/mobile/eas.json, apps/mobile/src/update/sideloadUpdate.ts et tests des liens de boutiques et des mises à jour. Aucune boutique, aucun APK ni aucun point de terminaison de production n’a été ouvert.",
  "related": [
    "hc-mobile-install",
    "hc-mobile-permissions"
  ],
  "keywords": [
    "installation d’une application mobile vérifiée",
    "Configuration mobile et détails des autorisations",
    "aide dosya",
    "stockage cloud sécurisé"
  ],
  "sourceRevision": 5,
  "sourceHash": "8bb56e3fcd1b45e4dc171aa60880edcaa25609d680ea498b9941622516e4fa4d"
}
---
Utilisez la page mobile dosya tenue à jour pour éviter les applications au nom similaire ou modifiées. Les identifiants officiels restent fixes, même si les visuels des boutiques ou les numéros de version changent.

<figure class="help-screenshot"><a href="/screenshots/mobile-install-verified-app-help-workflow-2026-10-14.webp"><img src="/screenshots/mobile-install-verified-app-help-workflow-2026-10-14.webp" alt="Installation mobile avec vérification des identifiants officiels dosya ou de la somme de contrôle de l’APK Android." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Vérifiez l’identifiant de la plateforme avant l’installation et conservez un seul canal de signature Android. <a href="/screenshots/mobile-install-verified-app-help-workflow-2026-10-14.webp">Ouvrez la capture en taille réelle</a>.</figcaption></figure>

## Étapes

1. Ouvrez `https://dosya.dev/mobile/` sur l’appareil sur lequel vous souhaitez installer l’application.
2. Sur iPhone ou iPad, choisissez le bouton App Store. Vérifiez l’identifiant de fiche **6796702157**, l’identifiant de bundle iOS `dev.dosya.app` et le nom affiché **Dosya: Cloud Backup & Storage**. Minimum requis : **iOS 15.1**.
3. Sur Android via Google Play, vérifiez le paquet `dev.dosya` ; sur Huawei, suivez le lien AppGallery tenu à jour vers la fiche `C119259287`. Android **7.0** minimum est pris en charge.
4. Pour la version Android directe, choisissez **Download .apk** sur la page dosya. Comparez le SHA-256 affiché au résultat de `shasum -a 256 <file>` sous macOS/Linux ou de `certutil -hashfile <file> SHA256` sous Windows.
5. Ouvrez le fichier téléchargé. Quand Android le demande, autorisez Chrome ou Files à installer des applications depuis cette source, revenez en arrière et choisissez **Installer**. Play Protect peut analyser le fichier.
6. Lancez dosya, connectez-vous et ouvrez **Paramètres**. La valeur **Version** en bas de page provient du binaire installé.

<figure class="help-screenshot"><a href="/screenshots/mobile-app-overview-2026-10-13.webp"><img src="/screenshots/mobile-app-overview-2026-10-13.webp" alt="Page mobile dosya présentant les options d’installation iPhone et Android tenues à jour." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>La page officielle distingue les versions des boutiques de l’APK Android signé pour la distribution directe. <a href="/screenshots/mobile-app-overview-2026-10-13.webp">Ouvrez la capture en taille réelle</a>.</figcaption></figure>

Les versions distribuées via Google Play et par APK direct ont des certificats de signature différents. Android refuse d’installer l’une par-dessus l’autre et peut afficher **App not installed** ou `INSTALL_FAILED_UPDATE_INCOMPATIBLE`. Pour changer de canal, désinstallez d’abord l’application : cela supprime les jetons locaux, le cache, les tâches en attente et la configuration de sauvegarde. Les fichiers du cloud restent dans le compte.

Les versions distribuées en APK recherchent un `versionCode` Android plus récent via l’API dosya, avec un délai maximal de **8 secondes**. Un résultat concluant est mis en cache **six heures**. Si une version plus récente existe, **Paramètres** affiche **Version X is available** et ouvre la page de téléchargement. L’application ne télécharge pas l’APK et ne l’installe pas silencieusement. Les versions des boutiques ne font jamais cette vérification.

## Résultat attendu

L’application installée s’identifie comme dosya.dev, ouvre le parcours d’accueil et d’authentification sans session ouverte et affiche sa version dans **Paramètres**. L’installation ne vous connecte pas, ne demande aucun accès aux photos et ne modifie pas le stockage cloud.

## Dépannage

**La somme de contrôle diffère.** Supprimez l’APK et téléchargez-le à nouveau depuis la page tenue à jour. N’installez aucun fichier dont le SHA-256 ne correspond pas.

**Une boutique indique que l’appareil est incompatible.** Vérifiez le système minimal : iOS 15.1+ ou Android 7.0+. Aucun paquet d’installation directe pour iPhone n’est pris en charge dans ce dépôt.

**Android ne remplace pas l’application actuelle.** Gardez un seul canal de distribution. Terminez les importations, désinstallez la copie signée différemment, puis réinstallez l’application depuis Google Play ou la page directe et reconfigurez l’appareil.

## Guides associés

- [Suivez le guide complet d’installation mobile](/account/mobile-install)
- [Définissez les autorisations après l’installation vérifiée](/account/mobile-permissions)
