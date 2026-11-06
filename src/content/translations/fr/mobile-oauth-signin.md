---
{
  "articleId": "hc-mobile-oauth-signin",
  "locale": "fr",
  "revision": 1,
  "title": "Se connecter sur mobile avec Google, Apple ou GitHub",
  "summary": "Connectez-vous sur mobile avec Google, GitHub ou Apple, vérifiez le fournisseur et l’authentification à deux facteurs, puis reprenez la procédure après l’annulation ou le rejet d’un rappel.",
  "category": "account",
  "articleSlug": "mobile-oauth-signin",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérifié localement dans les sources le 14/10/2026 avec apps/mobile/app/(auth)/login.tsx, apps/mobile/src/ui/AuthProviders.tsx, apps/mobile/src/ui/OAuthButton.tsx, apps/mobile/src/auth/oauth.ts, apps/mobile/src/auth/authStore.ts et les routes/tests d’authentification mobile. Aucun fournisseur d’identité n’a été contacté et aucune session de production n’a été utilisée.",
  "related": [
    "hc-mobile-signin",
    "hc-sessions"
  ],
  "keywords": [
    "connexion OAuth mobile",
    "sécurité du compte mobile",
    "aide dosya",
    "stockage cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "eeacbb1a990c2a8f8eec104755559e28e0b136447d3fce396669f18371fc5d94"
}
---
Sur mobile, dosya propose **Continuer avec Google**, **Continuer avec GitHub** et **Se connecter avec Apple** pour la connexion et l’inscription. iOS utilise la fenêtre native d’Apple et Android un parcours sécurisé dans le navigateur.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-oauth-signin-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-oauth-signin-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-oauth-signin-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-oauth-signin-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-oauth-signin-workflow-map-2026-10-14.webp" alt="Schéma de connexion OAuth mobile : choix du fournisseur, validation du rappel avec PKCE, authentification à deux facteurs facultative et vérification du compte." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Lancez chaque tentative de connexion avec un fournisseur depuis dosya pour permettre la vérification du nonce et du rappel à usage unique. <a class="workflow-map-full" href="/screenshots/mobile-oauth-signin-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-oauth-signin-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-oauth-signin-workflow-map-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Étapes

1. Sur l’écran **Vous revoilà**, vérifiez l’éventuel repère **Dernière utilisation**, puis choisissez le fournisseur lié au compte dosya voulu.
2. Pour Google, GitHub ou Apple sur Android, suivez les instructions du fournisseur dans la session d’authentification du système. Pour Apple sur iOS, validez la fenêtre native d’Apple.
3. Revenez via le lien `dosya://auth/callback`. L’application compare le nonce du rappel à celui du parcours en cours et échange le code à usage unique avec PKCE.
4. Si dosya exige une authentification à deux facteurs, saisissez le code de l’application d’authentification ou reçu par e-mail, ou choisissez l’option de récupération par code. OAuth ne dispense pas de l’authentification à deux facteurs du compte.
5. Une fois l’écran des fichiers ouvert, vérifiez l’adresse e-mail sur la fiche du compte dans **Paramètres** et consultez **Mes espaces de travail**.

Si vous fermez le navigateur ou annulez la fenêtre native d’Apple, vous revenez sans erreur et aucune session n’est créée. Apple peut ne fournir un nom qu’à la première autorisation. L’interface n’affiche ni les identifiants du fournisseur ni le vérificateur PKCE.

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="Vue de l’identité du profil dosya pour confirmer le compte renvoyé par un fournisseur OAuth sur mobile." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Comparez l’adresse e-mail authentifiée à l’identité du fournisseur avant d’accéder aux espaces de travail. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

Une connexion réussie enregistre les jetons d’accès et de renouvellement mobiles dans un stockage sécurisé. Une session renouvelée peut durer jusqu’à la limite définie par le serveur. Une déconnexion explicite révoque, dans la mesure du possible, l’accès de cet appareil. Si vous remplacez l’identité enregistrée par celle d’un autre compte, dosya efface immédiatement le cache et purge les données locales du compte.

## Résultat attendu

Le fournisseur vous ramène dans dosya, l’authentification à deux facteurs requise est validée et la fiche des paramètres affiche le compte voulu. L’authentification seule ne modifie aucun fichier des espaces de travail.

## Dépannage

**Le navigateur ne s’ouvre pas.** L’application affiche **Impossible d’ouvrir la page de connexion.** Vérifiez le navigateur par défaut, la connexion et les restrictions de contenu, puis réessayez.

**Le rappel a été interrompu.** Réessayez après le message **La connexion a été interrompue. Réessayez.** Le code du fournisseur est à usage unique. Après un échange accepté, tout doublon reçu via le navigateur Android et le lien profond est ignoré.

**L’application rejette le lien.** Le message **Ce lien de connexion ne provient pas de cette application. Réessayez de vous connecter.** signifie que le nonce enregistré est absent ou différent. Relancez la connexion avec le fournisseur depuis dosya au lieu de rouvrir une ancienne URL de rappel.

**La connexion avec Apple n’aboutit pas.** Un jeton manquant déclenche **Impossible de se connecter avec Apple. Réessayez.** Si la connexion native est indisponible : **La connexion avec Apple est indisponible sur cet appareil.**

## Guides associés

- [Suivre la procédure complète de connexion mobile](/account/mobile-sign-in)
- [Consulter les sessions actives](/account/sessions)
