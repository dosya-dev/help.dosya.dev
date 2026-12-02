---
{
  "articleId": "hc-signin-complete-email-verification",
  "locale": "fr",
  "revision": 2,
  "title": "Vérifier une adresse e-mail avant de se connecter",
  "summary": "Validez votre adresse e-mail sur dosya avec le dernier code à six chiffres, comprenez les délais et limites de tentatives et sachez quoi faire si le message n’arrive pas.",
  "category": "account",
  "articleSlug": "signin-complete-email-verification",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification locale des sources : apps/web/src/pages/verify.tsx, apps/api/src/pages/api/auth/verify.ts, apps/api/src/pages/api/auth/resend-verification.ts et apps/api/src/lib/verification-lockout.ts. Aucune tentative d’authentification en production.",
  "related": [
    "hc-password-reset",
    "hc-identity-methods"
  ],
  "keywords": [
    "connexion validation de l’adresse e-mail",
    "récupération de l’accès au compte",
    "aide dosya",
    "stockage cloud sécurisé"
  ],
  "sourceRevision": 6,
  "sourceHash": "9961d4b9a7a704e72d32886b7fa3365ad6212a1029f6f7e4debb0d9b18e73c47"
}
---
Un compte non vérifié ne peut pas se connecter par mot de passe : **Please verify your email before signing in.** La page de vérification accepte le code à six chiffres envoyé à l’adresse e-mail en attente de validation. Chaque code expire après 10 minutes.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/signin-complete-email-verification-help-workflow-2026-10-14.webp" data-light-href="/screenshots/signin-complete-email-verification-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/signin-complete-email-verification-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/signin-complete-email-verification-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/signin-complete-email-verification-help-workflow-2026-10-14.webp" alt="Schéma de vérification e-mail en quatre étapes : écran Verify your email, code à six chiffres, renvoi après 30 secondes et destination après connexion." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Le schéma du processus montre la vérification de l’adresse, le dernier code à six chiffres, le délai avant renvoi et la destination : l’écran de bienvenue ou le parcours d’activation en attente. <a class="workflow-map-full" href="/screenshots/signin-complete-email-verification-help-workflow-2026-10-14.webp" data-light-href="/screenshots/signin-complete-email-verification-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/signin-complete-email-verification-help-workflow-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Étapes

1. Ouvrez **Vérifier votre adresse e-mail** depuis l’inscription ou le lien de vérification et vérifiez l’adresse affichée.
2. Saisissez exactement six chiffres, puis sélectionnez **Vérifier l’adresse e-mail**. Toute autre saisie est refusée avant l’envoi, avec **Saisissez le code à 6 chiffres reçu par e-mail.**
3. Utilisez le dernier message uniquement. **Renvoyer le code** invalide les anciens codes inutilisés, crée un code valable 10 minutes et affiche **Un nouveau code vous a été envoyé par e-mail.**
4. Espacez les renvois d’au moins 30 secondes. Sinon, **Please wait Ns before requesting another code.** s’affiche. Limite : 5 renvois par adresse IP et par heure.
5. Chaque code autorise 5 tentatives. Si le code a expiré ou qu’aucun code n’est actif, **This code has expired. Request a new one.** ou **No active verification code. Request a new one.** s’affiche.
6. Les erreurs s’additionnent d’un code à l’autre et bloquent tout le compte : 15 minutes après 10 erreurs, 1 heure après 20, 24 heures à partir de 30.
7. Si aucun message n’arrive, vérifiez les indésirables et la quarantaine, puis utilisez **Contacter l’assistance** ou **Utiliser une autre adresse e-mail**.

<figure class="help-screenshot"><a href="/screenshots/account-email-verification-2026-10-12.webp"><img src="/screenshots/account-email-verification-2026-10-12.webp" alt="Écran de vérification e-mail Verify your email : code à six chiffres, Verify email, Resend code, Contact support (assistance) et Use a different email." width="448" height="468" loading="lazy" decoding="async" /></a><figcaption>Le formulaire affiche l’adresse de destination. Les liens de récupération se trouvent sous le champ du code et sous les boutons de vérification et de renvoi. <a href="/screenshots/account-email-verification-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

La limite de fréquence des requêtes de vérification est aussi de 20 par IP sur 15 minutes. Un code validé est consommé et ne peut plus servir.

## Résultat attendu

dosya valide l’adresse e-mail, lève le blocage lié aux échecs de vérification, crée une session de navigateur de 30 jours et supprime le cookie d’adresse en attente. L’API de vérification renvoie `/welcome`, mais la page web vérifie d’abord si une redirection après connexion a été enregistrée : une activation en attente mène à `/redeem` ; sinon, le navigateur ouvre **Bienvenue**. Les connexions par mot de passe suivantes ne renvoient plus l’erreur d’adresse non vérifiée.

Terminez la vérification dans les 24 heures suivant l’inscription. Au-delà, les inscriptions par e-mail non vérifiées sont supprimées, comme l’explique [la règle de vérification sous 24 heures](/account/unverified-signup-removal).

## Guides associés

- [Réinitialiser votre mot de passe](/account/reset-password)
- [Comprendre les méthodes de connexion](/account/identity-and-sign-in)
