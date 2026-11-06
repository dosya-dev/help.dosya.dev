---
{
  "articleId": "hc-two-factor-recovery",
  "locale": "fr",
  "revision": 1,
  "title": "Retrouver l’accès sans votre second facteur d’authentification",
  "summary": "Utilisez un code de récupération à usage unique si votre appareil est indisponible, puis remplacez les codes et vérifiez la sécurité du compte.",
  "category": "account",
  "articleSlug": "two-factor-recovery",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Parcours de connexion 2FA avec code de récupération, usage unique et commandes de régénération vérifiés le 2026-10-12 dans l’application web locale actuelle, l’API et les tests automatisés. Aucun code de récupération réel saisi ni capturé. Correction ciblée de la source vérifiée le 2026-10-23 dans apps/api/src/pages/api/auth/reset-password.ts, apps/api/src/pages/api/me/password.ts, apps/api/src/lib/auth/credential-revocation.ts, apps/api/src/lib/kv-cache.ts, apps/web/src/pages/profile/sessions.tsx, apps/api/src/lib/totp.ts et src/pages/contact.astro. Précisions apportées sur la propagation dans les caches et la préservation des identifiants liés à l’appelant, selon le cas. Consignes de révocation web et de contact hors connexion harmonisées. Distinction faite entre la fenêtre TOTP de trois pas de temps et la tolérance au décalage d’horloge. La date de vérification de l’article complet et les captures existantes conservent leur portée initiale. Aucune action effectuée sur un compte en production.",
  "related": [
    "hc-two-factor",
    "hc-password-reset",
    "hc-suspicious-activity"
  ],
  "keywords": [
    "application d’authentification perdue",
    "code de récupération",
    "récupération de l’accès avec 2FA",
    "second facteur",
    "téléphone perdu"
  ],
  "sourceRevision": 2,
  "sourceHash": "4eb96e1637004ea2b0356f652d4894f78346e5e98de08911edf631e455b4d4e2"
}
---
L’authentification à deux facteurs par application fournit des codes de récupération à usage unique lors de sa configuration. Utilisez-en un si vous connaissez le mot de passe du compte mais n’avez pas accès à l’appareil.

L’authentification à deux facteurs par e-mail n’utilise pas ces codes. Récupérez l’accès à votre boîte e-mail ou contactez l’assistance en privé avec des détails non secrets sur le compte.

## Avant de commencer

- Connectez-vous d’abord avec votre adresse e-mail et votre mot de passe.
- Retrouvez les codes de récupération enregistrés lors de la configuration de l’application. Ne les envoyez jamais à l’assistance ni à un tiers.
- Utilisez un appareil de confiance et une connexion privée.
- Chaque code ne sert qu’une fois.

## Étapes : se connecter avec un code de récupération

1. Sur **Authentification à deux facteurs**, sélectionnez **Utiliser plutôt un code de récupération**.
2. Saisissez un code inutilisé au format affiché.
3. Sélectionnez **Utiliser un code de récupération**.
4. Une fois connecté, ouvrez **Profil → Mot de passe et 2FA**.
5. Vérifiez le nombre de codes de récupération restants.
6. Si les codes ont été exposés ou s’il en reste peu, choisissez l’action de régénération et confirmez avec votre mot de passe actuel.
7. Conservez les nouveaux codes hors ligne. La régénération invalide tous les anciens codes.
8. Configurez une nouvelle application d’authentification si l’appareil d’origine est définitivement indisponible.

<figure class="help-screenshot"><a href="/screenshots/account-two-factor-recovery-2026-10-12.webp"><img src="/screenshots/account-two-factor-recovery-2026-10-12.webp" alt="Page d’authentification à deux facteurs de dosya en anglais, avec un champ de code de récupération et le bouton pour l’utiliser." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Sélectionnez **Utiliser plutôt un code de récupération**, saisissez un code inutilisé et continuez. N’incluez aucun code réel dans les captures d’écran ni dans les messages à l’assistance. <a href="/screenshots/account-two-factor-recovery-2026-10-12.webp">Ouvrir la capture d’écran en taille réelle</a>.</figcaption></figure>

## Résultat attendu

Un code de récupération valide et inutilisé valide le second facteur et ouvre la session. Ce code est marqué comme utilisé et ne peut plus servir à vous connecter.

<figure class="help-screenshot"><a href="/screenshots/two-factor-enabled-2026-10-10.webp"><img src="/screenshots/two-factor-enabled-2026-10-10.webp" alt="Paramètres du mot de passe et de l’authentification à deux facteurs de dosya en anglais : protection par application activée et codes de récupération restants." width="1440" height="820" loading="lazy" decoding="async" /></a><figcaption>Une fois l’accès rétabli, revenez dans **Mot de passe et 2FA** pour vérifier la méthode et remplacer les codes de récupération si nécessaire. <a href="/screenshots/two-factor-enabled-2026-10-10.webp">Ouvrir la capture d’écran en taille réelle</a>.</figcaption></figure>

## Limites et règles de sécurité

- Les codes de récupération concernent l’authentification à deux facteurs par application et sont à usage unique.
- Leur régénération invalide tous les codes inutilisés du lot précédent.
- Réinitialiser le mot de passe du compte ne supprime pas l’exigence du second facteur.
- L’assistance ne doit jamais demander de mot de passe, de code d’authentification ou de récupération.
- Sans application ni code de récupération, un examen privé du compte peut être nécessaire. Les informations publiques ne garantissent pas la récupération.

## Dépannage

**Le code est refusé.** Vérifiez la saisie et essayez un autre code inutilisé du même lot. Un code déjà utilisé ou invalidé par une régénération ne fonctionnera pas.

**La page attend six chiffres.** Sélectionnez **Utiliser plutôt un code de récupération** avant de saisir le code de récupération alphanumérique.

**Le compte utilise le second facteur par e-mail.** Aucun code de récupération n’est utilisé. Récupérez l’accès à la boîte e-mail et demandez un nouveau code à la connexion.

**Vous n’avez plus de moyen de récupération.** Depuis une session de confiance encore ouverte, ouvrez **Mot de passe et 2FA** et régénérez les codes. Sans session de confiance, utilisez le [formulaire de contact public](https://dosya.dev/contact/) sans communiquer de secrets.

## Guides associés

- [Activer l’authentification à deux facteurs](/account/two-factor)
- [Se connecter et réinitialiser un mot de passe oublié](/account/reset-password)
- [Réagir à une activité suspecte sur le compte](/account/suspicious-activity)
