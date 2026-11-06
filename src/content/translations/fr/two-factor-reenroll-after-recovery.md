---
{
  "articleId": "hc-two-factor-reenroll-after-recovery",
  "locale": "fr",
  "revision": 1,
  "title": "Reconfigurer l’authentification à deux facteurs après récupération",
  "summary": "Après connexion à dosya par code de récupération, reconfigurez l’application d’authentification, remplacez l’ancien secret, validez les nouveaux codes, puis déconnectez-vous en sécurité.",
  "category": "account",
  "articleSlug": "two-factor-reenroll-after-recovery",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification locale des sources dans apps/web/src/pages/login-2fa.tsx, apps/api/src/pages/api/auth/2fa/verify.ts, apps/api/src/pages/api/me/2fa/disable.ts et apps/api/src/pages/api/me/2fa/verify-totp.ts. Aucune modification de l’authentification à deux facteurs n’a été effectuée en production.",
  "related": [
    "hc-two-factor",
    "hc-two-factor-recovery"
  ],
  "keywords": [
    "reconfigurer l’authentification à deux facteurs après récupération",
    "gestion de l’authentification à deux facteurs",
    "aide dosya",
    "stockage cloud sécurisé"
  ],
  "sourceRevision": 5,
  "sourceHash": "c361c472c480214b0e843d4d510ba364b6d385c0d56a372a406d0e7363b03971"
}
---
Un code de récupération ne permet qu’une seule connexion, sans désactiver le second facteur ni restaurer le secret perdu. Utilisez cette session de confiance pour remplacer le facteur avant qu’elle n’expire.

<figure class="help-screenshot"><a href="/screenshots/two-factor-reenroll-after-recovery-help-workflow-2026-10-14.webp"><img src="/screenshots/two-factor-reenroll-after-recovery-help-workflow-2026-10-14.webp" alt="Schéma de reconfiguration : code de récupération à usage unique, Disable 2FA, nouveau secret d’authentification et nouveaux codes." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>La session récupérée permet de supprimer le facteur perdu, de terminer l’étape Vérifier et activer et de conserver les nouveaux codes émis. <a href="/screenshots/two-factor-reenroll-after-recovery-help-workflow-2026-10-14.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Étapes

1. Connectez-vous avec votre adresse e-mail et votre mot de passe, sélectionnez **Utiliser plutôt un code de récupération**, saisissez un code XXXX-XXXX, puis choisissez **Utiliser un code de récupération**. Espaces et traits d’union sont normalisés. Tout code accepté est marqué comme utilisé de façon atomique.
2. La vérification de connexion dure 5 minutes et autorise 5 tentatives. Les erreurs décomptent les essais : **Invalid code. N attempts remaining.** À la limite, le message est **Too many attempts. Please log in again.**
3. Ouvrez **Profil → Mot de passe et 2FA**. Vérifiez que vous connaissez votre mot de passe. Un compte uniquement OAuth doit en définir un pour désactiver la 2FA.
4. Sélectionnez **Désactiver**, saisissez le mot de passe, puis validez avec **Désactiver la 2FA**. L’ancien secret d’authentification et tous les anciens codes de récupération restants sont détruits.
5. Choisissez aussitôt **Activer l’application d’authentification**, scannez le nouveau code QR, saisissez le code à six chiffres, puis sélectionnez **Vérifier et activer**.
6. Conservez les dix nouveaux codes de récupération affichés et vérifiez le badge **Application d’authentification**.
7. Examinez les sessions si la perte du facteur résulte d’un vol ou d’une compromission du compte.

<figure class="help-screenshot"><a href="/screenshots/two-factor-start-2026-10-10.webp"><img src="/screenshots/two-factor-start-2026-10-10.webp" alt="Paramètres du mot de passe et de l’authentification à deux facteurs, avec Password and 2FA sélectionné dans la barre latérale et Enable authenticator visible." width="1440" height="820" loading="lazy" decoding="async" /></a><figcaption>La ligne Authenticator affiche Not enabled et propose le bouton permettant de lancer une nouvelle configuration. <a href="/screenshots/two-factor-start-2026-10-10.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

Entre la désactivation et la fin de la reconfiguration, le compte reste brièvement sans second facteur. Gardez le navigateur connecté et empêchez tout tiers d’y accéder, puis achevez le remplacement sans le laisser sans surveillance.

## Résultat attendu

Le code de récupération utilisé pour vous connecter ne peut plus servir. Le secret perdu ne fonctionne plus et la nouvelle application fournit des codes TOTP valides. Seul le nouveau jeu de codes de récupération reste disponible.

## Guides associés

- [Configurer l’authentification à deux facteurs](/account/two-factor)
- [Utiliser les codes de récupération](/account/two-factor-recovery)
