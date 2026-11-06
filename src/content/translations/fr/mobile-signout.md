---
{
  "articleId": "hc-mobile-signout",
  "locale": "fr",
  "revision": 1,
  "title": "Se déconnecter et effacer les données du compte mobile",
  "summary": "Déconnectez-vous de dosya mobile, notez la tentative de révocation côté serveur (quatre secondes) et la purge locale, puis vérifiez qu’un autre compte s’ouvre sans données en cache.",
  "category": "account",
  "articleSlug": "mobile-signout",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Sources vérifiées localement le 2026-10-14 : apps/mobile/app/(tabs)/settings.tsx, apps/mobile/src/auth/authStore.ts, apps/mobile/src/auth/api.ts, apps/mobile/src/auth/purge.ts, apps/mobile/app/_layout.tsx, ainsi que les tests de déconnexion et de purge. Aucune session de production n’a été révoquée.",
  "related": [
    "hc-mobile-signin",
    "hc-sessions"
  ],
  "keywords": [
    "déconnexion mobile",
    "sécurité du compte mobile",
    "aide dosya",
    "stockage cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "a8b3b45a543ccea4b226d9bb104eb82c8ee7a6be9b4308ca0e2f82b76e9476b0"
}
---
Sélectionnez **Se déconnecter** pour lancer la déconnexion limitée dans le temps, afficher l’écran de déconnexion, puis lancer un nettoyage local approfondi afin qu’aucun autre compte ne récupère les données en cache.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-signout-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-signout-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-signout-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-signout-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-signout-workflow-map-2026-10-14.webp" alt="Déconnexion mobile : désinscription des notifications push, tentative limitée de révocation côté serveur, suppression des jetons et nettoyage local du compte." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>La déconnexion s’effectue localement même si le réseau ne peut pas confirmer la révocation côté serveur. <a class="workflow-map-full" href="/screenshots/mobile-signout-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-signout-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-signout-workflow-map-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Étapes

1. Terminez les importations actives ou arrêtez-les. Notez les paramètres de sauvegarde à reconfigurer. La déconnexion efface de cet appareil l’état des transferts en attente et l’état stocké localement.
2. Ouvrez **Paramètres** et vérifiez l’adresse e-mail sur la carte du compte.
3. Faites défiler jusqu’à **Se déconnecter** et appuyez dessus. L’interface mobile actuelle n’affiche aucune confirmation.
4. dosya accorde aux routines enregistrées avant la déconnexion jusqu’à **3 secondes** pour désabonner l’appareil des notifications push, tant que le jeton d’accès fonctionne.
5. Elle envoie ensuite le dernier jeton de renouvellement stocké à `/api/auth/mobile/logout` et attend la révocation côté serveur, au plus **4 secondes**. Hors ligne, si le délai est dépassé ou en cas de défaillance du serveur, le téléphone ne reste pas connecté.
6. Vérifiez que l’application affiche **Vous revoilà** (ou les pages de bienvenue affichées une seule fois par appareil lors d’une nouvelle installation).

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="Vue de l’identité du profil dosya permettant de vérifier le compte avant de terminer sa session mobile." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Vérifiez l’adresse e-mail du compte avant de vous déconnecter et de lancer le nettoyage local irréversible. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

Les jetons locaux et le cache des réponses API sont effacés avant l’affichage de l’écran de déconnexion. Le nettoyage tente d’arrêter l’audio et la sauvegarde, d’annuler les importations en arrière-plan et d’effacer les files d’attente, l’espace de travail actif, le registre, l’historique et les paramètres de sauvegarde, l’état des contacts, l’historique CarPlay, la session Vault, le cache déchiffré, les octets des fichiers, les caches d’images, la prise en main du compte et l’emplacement lié dans iOS Files. Le thème, la préférence biométrique, les réglages visuels du lecteur et l’indication **Dernière utilisation** sont conservés.

Si le serveur répond, la déconnexion révoque cette session mobile et sa session enfant liée au fournisseur Files. Elle ne supprime ni le compte dosya, ni les espaces de travail, ni les fichiers cloud, ni les partages, ni les sessions indépendantes des autres appareils.

## Résultat attendu

L’écran de connexion remplace l’interface du compte. Cet appareil n’a plus de jetons locaux utilisables pour ce compte. Un autre compte utilisé par la suite démarre sans l’état de l’espace de travail mis en cache par le compte précédent.

## Résolution des problèmes

**Le téléphone était hors ligne.** La déconnexion locale s’effectue quand même. La révocation côté serveur n’a peut-être pas abouti. Pour révoquer les sessions de façon centralisée, utilisez la page web de gestion des sessions une fois en ligne.

**Les préférences de sauvegarde ont disparu après reconnexion.** Il s’agit de la purge locale documentée. Resélectionnez au besoin les destinations, les dossiers, la politique réseau et l’autorisation d’accès aux photos. Les sauvegardes déjà importées dans le cloud restent stockées.

**L’application semble déconnectée après un démarrage avec le trousseau verrouillé.** En arrière-plan, l’accès au stockage sécurisé peut être temporairement impossible. Aucune déconnexion n’est enregistrée et aucune donnée du compte n’est purgée. Déverrouillez le trousseau ou redémarrez avant de conclure à une révocation.

## Guides associés

- [Se reconnecter après le nettoyage local](/account/mobile-sign-in)
- [Consulter les sessions actives](/account/sessions)
