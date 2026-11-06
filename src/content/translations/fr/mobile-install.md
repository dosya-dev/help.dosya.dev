---
{
  "articleId": "hc-mobile-install",
  "locale": "fr",
  "revision": 1,
  "title": "Installer l’application mobile dosya",
  "summary": "Installez dosya sur iOS 15.1+ ou Android 7.0+ depuis une boutique officielle ou via l’APK Android pris en charge, puis vérifiez la version avant de vous connecter sur cet appareil.",
  "category": "account",
  "articleSlug": "mobile-install",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Sources examinées le 2026-10-14 : src/pages/mobile.astro, src/lib/store-links.ts, apps/mobile/app.config.ts, apps/mobile/eas.json, apps/mobile/src/lib/appVersion.ts et tests des liens vers les boutiques. L’installation n’a pas été répétée sur un téléphone physique. Aucune requête réelle vers une boutique ou le service de téléchargement en production n’a été effectuée.",
  "related": [
    "hc-choose-app",
    "hc-mobile-signin",
    "hc-mobile-permissions"
  ],
  "keywords": [
    "installer l’application mobile dosya",
    "application de stockage cloud iPhone",
    "application de sauvegarde de fichiers Android",
    "télécharger l’APK dosya",
    "stockage cloud Google Play"
  ],
  "sourceRevision": 6,
  "sourceHash": "ab579627befd8b36fdbebcde601d29384a0df1cca390db7aef952ebd89008d65"
}
---
L’application mobile dosya nécessite **iOS 15.1 ou ultérieur** ou **Android 7.0 ou ultérieur**. L’application iPhone est distribuée via l’App Store. Sur Android, installez-la depuis Google Play, Huawei AppGallery ou via l’APK actuel accessible par le lien fourni par dosya.

Utilisez les boutons de `https://dosya.dev/mobile/` plutôt qu’une recherche par nom. Les destinations tenues à jour indiquent l’identifiant App Store `6796702157` pour l’iPhone et le paquet `dev.dosya` pour la boutique Android. La version directe correspond au dernier fichier fourni par l’API dosya.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-install-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-install-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-install-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-install-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-install-workflow-map-2026-10-14.webp" alt="Schéma d’installation : choisir une source mobile officielle, vérifier la compatibilité et ouvrir dosya." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Partez de la page mobile tenue à jour, choisissez le canal de votre plateforme et vérifiez la version installée dans **Paramètres**. <a class="workflow-map-full" href="/screenshots/mobile-install-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-install-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-install-workflow-map-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Étapes

### iPhone ou iPad

1. Ouvrez `https://dosya.dev/mobile/` et repérez la carte **iPhone**.
2. Vérifiez que l’appareil utilise iOS 15.1 ou ultérieur, puis appuyez sur **Télécharger sur l’App Store**.
3. Vérifiez que la page de destination porte l’identifiant App Store `6796702157` et affiche **Dosya: Cloud Backup & Storage**.
4. Installez l’application en suivant les étapes de confirmation habituelles d’Apple.
5. Ouvrez dosya. Le premier écran doit proposer l’accueil sans connexion ou les étapes d’authentification. L’installation seule ne demande pas l’accès à la photothèque.

### Android depuis une boutique

1. Sur la même page mobile, utilisez **Disponible sur Google Play** pour le paquet `dev.dosya`. Sur un téléphone Huawei sans Play, utilisez le badge AppGallery pour la fiche `C119259287`.
2. Vérifiez qu’Android 7.0 ou ultérieur est installé, puis laissez la boutique choisie installer l’application.
3. Conservez le canal d’installation Google Play ou AppGallery pour que cette même boutique fournisse les prochaines mises à jour de dosya.

### Android via l’APK direct

1. Sélectionnez **Download .apk** sur la page mobile dosya. Si une valeur SHA-256 est affichée, comparez-la avant l’installation au résultat de `shasum -a 256 <file>` sur macOS ou Linux, ou de `certutil -hashfile <file> SHA256` sur Windows.
2. Ouvrez l’APK depuis la notification du navigateur ou **Fichiers → Téléchargements**.
3. Quand Android demande quelle application peut installer des applications inconnues, autorisez la source qui a ouvert le fichier, par exemple Chrome ou Files, puis revenez en arrière.
4. Appuyez sur **Installer** et laissez Play Protect analyser le paquet si cette option est proposée.
5. Ouvrez dosya, puis consultez **Paramètres** pour vérifier la valeur **Version** installée. L’application la lit dans le fichier binaire installé.

<figure class="help-screenshot"><a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp"><img src="/screenshots/app-choice-mobile-availability-2026-10-12.webp" alt="Page de téléchargement mobile dosya avec des cartes de disponibilité distinctes pour iPhone et Android." width="900" height="766" loading="lazy" decoding="async" /></a><figcaption>La page mobile distingue l’accès à l’App Store des options Android : boutiques et téléchargement direct. <a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

L’application installée s’ouvre sous le nom **dosya.dev**, affiche son numéro de compilation dans **Paramètres** et propose la connexion mobile. Aucun fichier cloud, aucun rattachement au compte ni aucun contenu d’espace de travail ne change tant que vous ne vous authentifiez pas et n’effectuez pas d’action.

## Règles des canaux Android

- Google Play signe sa version avec une clé différente de celle de l’APK direct. Android refuse d’installer l’une par-dessus l’autre et peut afficher **App not installed** ou `INSTALL_FAILED_UPDATE_INCOMPATIBLE`.
- Pour passer de Play au canal direct ou inversement, désinstallez d’abord la copie existante. Cela supprime du téléphone les jetons locaux, les fichiers en cache, les tâches en attente et la configuration de sauvegarde. Les fichiers déjà dans le compte dosya restent dans le stockage cloud.
- Google Play ne met pas à jour les installations par APK direct. Toutes les quelques heures, l’application recherche une version directe plus récente. Si elle en trouve une, un élément apparaît dans **Paramètres**.
- Retirer à la source l’autorisation d’installation après avoir installé la version directe ne désinstalle pas dosya. Android la redemandera uniquement lorsque cette source devra installer un autre APK.
- Ce projet ne prend en charge aucune installation directe par paquet sur iOS. Sur les appareils Apple, utilisez la fiche App Store.

## Dépannage

**La boutique indique que l’appareil n’est pas compatible.** Vérifiez la version du système : les prérequis publiés sont iOS 15.1+ et Android 7.0+.

**Android affiche « App not installed ».** Si vous mélangez les versions Play et directe, terminez les importations vers le cloud, désinstallez l’application et réinstallez-la depuis le canal choisi. Vous devrez vous reconnecter et reconfigurer la sauvegarde.

**La somme de contrôle de l’APK téléchargé ne correspond pas.** Supprimez-le et téléchargez une nouvelle copie depuis la page mobile officielle. N’installez pas de fichier dont le résultat SHA-256 diffère.

**Aucune version dans les paramètres.** Rouvrez la version publiée installée. L’application lit volontairement la version du paquet en cours d’exécution, sans la déduire de la configuration.

## Guides associés

- [Choisir l’application dosya adaptée](/account/choose-app)
- [Se connecter à dosya sur mobile](/account/mobile-sign-in)
- [Gérer les autorisations sur mobile](/account/mobile-permissions)
