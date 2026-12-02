---
{
  "articleId": "hc-unverified-signup-removal",
  "locale": "fr",
  "revision": 1,
  "title": "Vérifier votre adresse e-mail dans les 24 heures suivant l’inscription",
  "summary": "Les inscriptions par e-mail non vérifiées au bout de 24 heures sont supprimées. Voyez qui est concerné, comment vérifier à temps et comment recommencer après une suppression.",
  "category": "account",
  "articleSlug": "unverified-signup-removal",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "Vérification locale dans le code source le 2026-11-27, d’après apps/api/src/pages/api/internal/accounts/sweep-unverified.ts (délai de grâce de 24 heures, lots horaires, exclusion OAuth), apps/api/src/pages/api/auth/signup.ts (réutilisation d’une ligne non vérifiée sans réinitialiser created_at), apps/api/src/lib/oauth.ts et apps/api/src/lib/mobile-oauth.ts (verifyAccountAndClearInheritedPassword), apps/api/src/lib/account/purge.ts, apps/api/src/lib/email/templates.ts et apps/help/src/content/articles/signin-complete-email-verification.md. Aucun compte n’a été laissé non vérifié pendant 24 heures pour observer une suppression réelle.",
  "related": [
    "hc-signin-complete-email-verification",
    "hc-create-account",
    "hc-identity-methods"
  ],
  "keywords": [
    "compte non vérifié",
    "délai de vérification de l’adresse e-mail",
    "compte supprimé après l’inscription",
    "code de vérification",
    "se réinscrire",
    "vérification de l’adresse e-mail"
  ],
  "sourceRevision": 1,
  "sourceHash": "dfd40654abcb0608e6304d637760186cb54a560151f1e46ee31058d3c9dd14df"
}
---
Un nouveau compte créé avec une adresse e-mail et un mot de passe doit prouver que l’adresse est la vôtre. Tant que vous n’avez pas saisi le code envoyé par e-mail, le compte ne peut pas se connecter. S’il reste non vérifié 24 heures, nous le supprimons.

Cette règle ne concerne que les inscriptions par e-mail jamais vérifiées. Les comptes créés avec **Google**, **GitHub** ou **Apple** sont considérés comme vérifiés dès leur création, car le fournisseur a déjà confirmé l’adresse. Un compte vérifié une fois n’est jamais supprimé par cette règle.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/unverified-signup-removal-help-workflow-2026-11-27.webp" data-light-href="/screenshots/unverified-signup-removal-help-workflow-2026-11-27.webp" data-dark-href="/screenshots/unverified-signup-removal-help-workflow-2026-11-27-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/unverified-signup-removal-help-workflow-2026-11-27-dark.webp" type="image/webp" /><img src="/screenshots/unverified-signup-removal-help-workflow-2026-11-27.webp" alt="Quatre volets : inscription, saisie du code reçu par e-mail, renvoi du code ou changement d’adresse, puis vérification dans les 24 heures." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Vérifiez votre adresse dans les 24 heures. Passé ce délai, les inscriptions par e-mail non vérifiées sont supprimées. <a class="workflow-map-full" href="/screenshots/unverified-signup-removal-help-workflow-2026-11-27.webp" data-light-href="/screenshots/unverified-signup-removal-help-workflow-2026-11-27.webp" data-dark-href="/screenshots/unverified-signup-removal-help-workflow-2026-11-27-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Pourquoi nous supprimons les inscriptions non vérifiées

Un compte non vérifié ne peut pas se connecter : il ne contient aucun fichier et personne ne peut l’utiliser. Il s’agit surtout d’adresses mal saisies ou de tentatives abandonnées. Les garder bloquerait aussi l’adresse e-mail : personne d’autre, pas même son vrai propriétaire, ne pourrait s’inscrire avec. Les supprimer après un jour libère l’adresse et retire de nos systèmes des données personnelles inutilisables.

## Étapes : vérifier avant la date limite

1. Inscrivez-vous avec votre adresse e-mail et un mot de passe. Nous envoyons aussitôt un code à six chiffres à cette adresse.
2. Ouvrez l’e-mail intitulé **Your dosya.dev verification code** et vérifiez son expéditeur ainsi que l’adresse à laquelle il a été envoyé.
3. Saisissez le code sur **Vérifier votre adresse e-mail** et sélectionnez **Vérifier l’adresse e-mail**. Un code reste valable 10 minutes.
4. Si le code a expiré ou n’est jamais arrivé, sélectionnez **Renvoyer le code** et n’utilisez que l’e-mail le plus récent. Regardez aussi dans les dossiers de courrier indésirable ou de quarantaine.
5. Si vous avez saisi une mauvaise adresse, sélectionnez **Utiliser une autre adresse e-mail** et inscrivez-vous de nouveau avec la bonne.
6. Une fois le code accepté, dosya ouvre **Bienvenue** (ou la page d’activation de votre code en attente). Le compte est désormais vérifié et la règle des 24 heures ne s’applique plus à lui.

Le [guide de vérification de l’adresse e-mail](/account/signin-complete-email-verification) détaille les limites de renvoi et les blocages liés aux codes.

## Ce qui compte dans les 24 heures

Le délai démarre à la première création du compte. Renvoyer le formulaire d’inscription avec la même adresse ne le relance pas : nous réutilisons le compte en attente et envoyons un nouveau code, mais l’heure de départ initiale est conservée.

Nous recherchons les inscriptions expirées toutes les heures : la suppression peut survenir jusqu’à une heure environ après la date limite. Si vous vérifiez avant que votre compte soit sélectionné, il est conservé.

Trop de codes erronés peuvent bloquer la vérification pendant 24 heures au maximum. Si ce blocage dure au-delà de la date limite, le compte peut être supprimé avant que vous puissiez réessayer. Dans ce cas, inscrivez-vous simplement de nouveau une fois l’adresse libérée.

## Plus rapide : se connecter avec un fournisseur

Si l’adresse est celle d’un compte Google, GitHub ou Apple, vous pouvez vous connecter avec ce fournisseur au lieu d’attendre un code. Utiliser la même adresse vérifie immédiatement le compte en attente. Le mot de passe choisi à l’inscription est remplacé : vous vous connectez ensuite avec le fournisseur, ou vous définissez plus tard un nouveau mot de passe. Consultez [les méthodes de connexion](/account/identity-and-sign-in).

## Résultat attendu

Un compte vérifié est conservé, sans date limite. Un compte non vérifié est supprimé au bout de 24 heures, avec l’espace de travail vide que nous avions créé pour lui, et son adresse e-mail peut de nouveau servir à s’inscrire.

## Si votre compte a été supprimé

Vous n’avez rien perdu : le compte ne pouvant pas se connecter, il ne contenait aucun fichier. Recommencez depuis [la création d’un compte](/account/create-and-verify-account). Vous pouvez réutiliser la même adresse : elle sera traitée comme une nouvelle inscription. Si vous aviez saisi un code de licence ou un code promotionnel, saisissez-le de nouveau après la vérification.

## Guides associés

- [Terminer la vérification de l’adresse e-mail](/account/signin-complete-email-verification)
- [Créer un compte et vérifier votre adresse e-mail](/account/create-and-verify-account)
- [Comprendre les méthodes de connexion](/account/identity-and-sign-in)