---
{
  "articleId": "hc-signin-resolve-oauth-password-mismatch",
  "locale": "fr",
  "revision": 1,
  "title": "Résoudre une confusion entre identité OAuth et mot de passe",
  "summary": "Retrouvez la méthode de connexion d’origine de votre compte dosya, avec Google, GitHub ou Apple, puis ajoutez un mot de passe pour éviter toute confusion.",
  "category": "account",
  "articleSlug": "signin-resolve-oauth-password-mismatch",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification locale des sources dans apps/web/src/pages/login.tsx, apps/web/src/pages/profile/password.tsx, apps/api/src/lib/oauth-accounts.ts et apps/api/src/pages/api/me/password.ts. Aucune tentative d’authentification en production. Correction ciblée des sources vérifiée le 2026-10-23 dans apps/api/src/pages/api/auth/reset-password.ts, apps/api/src/pages/api/me/password.ts, apps/api/src/lib/auth/credential-revocation.ts, apps/api/src/lib/kv-cache.ts, apps/web/src/pages/profile/sessions.tsx, apps/api/src/lib/totp.ts et src/pages/contact.astro. Précisions apportées sur la propagation dans les caches et la conservation des identifiants liés à l’appelant, selon les cas. Consignes harmonisées pour la révocation web et le contact hors connexion. Distinction faite entre la fenêtre TOTP de trois pas et la tolérance au décalage d’horloge. La date de révision de l’article complet et les captures existantes conservent leur portée initiale. Aucune action effectuée sur un compte en production.",
  "related": [
    "hc-password-reset",
    "hc-identity-methods"
  ],
  "keywords": [
    "connexion résoudre confusion OAuth mot de passe",
    "récupération de l’accès au compte",
    "aide dosya",
    "stockage cloud sécurisé"
  ],
  "sourceRevision": 6,
  "sourceHash": "08979a56397571c48c4b666cd710887973a0c6ea2d9ac0a8a471a620f75aff31"
}
---
Un compte créé avec Google, GitHub ou Apple n’a au départ aucun mot de passe dosya utilisable. Si vous saisissez au hasard un mot de passe du fournisseur, **Invalid email or password** s’affiche, comme pour toute tentative de connexion par mot de passe non valide.

<figure class="help-screenshot"><a href="/screenshots/signin-resolve-oauth-password-mismatch-help-workflow-2026-10-14.webp"><img src="/screenshots/signin-resolve-oauth-password-mismatch-help-workflow-2026-10-14.webp" alt="Parcours OAuth : Continue with Google, GitHub ou Apple, puis Password Not set et Set a password." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Reconnectez-vous d’abord avec le fournisseur lié au compte. Ajoutez ensuite, si vous le souhaitez, un mot de passe dosya dans les paramètres du mot de passe et de la 2FA. <a href="/screenshots/signin-resolve-oauth-password-mismatch-help-workflow-2026-10-14.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Étapes

1. Sur l’écran **Log In**, utilisez le fournisseur choisi à l’origine : **Continuer avec Google**, **Continuer avec GitHub** ou **Continuer avec Apple**. Le badge **Dernière utilisation** indique seulement le choix enregistré dans ce navigateur, pas l’historique du compte confirmé par le serveur.
2. En cas d’erreur du fournisseur, suivez la bannière affichée. Si l’adresse e-mail manque, elle demande une adresse vérifiée/publique du fournisseur et l’accès aux e-mails. Une annulation est signalée comme telle. Les autres échecs proposent une autre méthode.
3. Après connexion avec le fournisseur, ouvrez **Profil → Mot de passe et 2FA**. Un compte utilisant uniquement OAuth affiche **Password — Not set** et **Définir un mot de passe**.
4. Définissez un mot de passe d’au moins 8 caractères. Aucun mot de passe actuel n’est demandé, car il n’en existe pas. La confirmation indique **Password set — You can now sign in with your email and password too.**
5. Par la suite, l’identité liée au fournisseur ou la nouvelle combinaison adresse e-mail/mot de passe donne accès au même compte dosya.
6. Si l’adresse e-mail du fournisseur change, son identifiant stable reste lié au compte existant. Lors de la première liaison, une correspondance entre adresses e-mail canoniques peut rattacher le fournisseur à un utilisateur dosya existant.
7. Contactez l’assistance avant de créer un second compte si le fournisseur renvoie une autre identité ou une adresse relais inaccessible.

<figure class="help-screenshot"><a href="/screenshots/account-password-reset-2026-10-12.webp"><img src="/screenshots/account-password-reset-2026-10-12.webp" alt="Écran de récupération de l’accès à dosya avec saisie de l’adresse e-mail pour retrouver le compte voulu sans créer de doublon." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Utilisez la récupération de compte ou le fournisseur d’origine si une adresse relais inaccessible ou une autre identité du fournisseur bloque la connexion. <a href="/screenshots/account-password-reset-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

Définir un mot de passe modifie la sécurité : l’appelant et ses identifiants directement liés sur le même appareil restent connectés. Les autres identifiants web et mobiles sont révoqués et l’invalidation des caches commence. Une autre instance de traitement isolée ou un cache en périphérie peut brièvement maintenir l’autorisation. Après propagation, vérifiez le refus par une nouvelle requête authentifiée sur un autre appareil que vous contrôlez. Le mot de passe du fournisseur ne change pas.

## Résultat attendu

Le fournisseur d’origine donne accès au compte dosya voulu. Si vous le souhaitez, utilisez **Définir un mot de passe** pour ajouter une seconde méthode de connexion. Les appartenances aux espaces de travail et les fichiers restent liés à ce compte, sans transfert entre identités.

## Guides associés

- [Réinitialiser votre mot de passe](/account/reset-password)
- [Comprendre les méthodes de connexion](/account/identity-and-sign-in)
