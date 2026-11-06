---
{
  "articleId": "hc-password-reset",
  "locale": "fr",
  "revision": 1,
  "title": "Connexion et réinitialisation d’un mot de passe oublié",
  "summary": "Demandez un lien de réinitialisation, choisissez un nouveau mot de passe et validez l’authentification à deux facteurs si le compte l’exige.",
  "category": "account",
  "articleSlug": "reset-password",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Parcours actuels de connexion, d’oubli et de réinitialisation du mot de passe et de 2FA après réinitialisation vérifiés le 2026-10-12 sur l’application web locale, l’API et les tests de réinitialisation. Envoi des e-mails non testé en production.",
  "related": [
    "hc-create-account",
    "hc-two-factor-recovery",
    "hc-suspicious-activity"
  ],
  "keywords": [
    "mot de passe oublié",
    "réinitialiser le mot de passe",
    "se connecter",
    "e-mail de réinitialisation",
    "problème de connexion"
  ],
  "sourceRevision": 1,
  "sourceHash": "45f7af9afbb42e552beb33cdb78d1f90621eee6cb57a7d3b4abba3c0ad46a779"
}
---
Utilisez **Mot de passe oublié ?** si vous ne pouvez pas vous connecter avec votre adresse e-mail et votre mot de passe. Le lien change le mot de passe. Si le compte utilise l’authentification à deux facteurs, le second facteur reste obligatoire avant la création d’une session.

## Avant de commencer

- Utilisez l’adresse e-mail actuellement associée au compte dosya.
- Vérifiez si vous vous connectez habituellement via Google, GitHub ou Apple. Un compte créé uniquement via l’un de ces services peut ne pas avoir de mot de passe tant que vous n’en avez pas défini depuis **Profile**.
- Gardez accès à votre boîte e-mail et, si nécessaire, à l’application d’authentification ou aux codes de récupération.
- Utilisez un appareil privé et fermez tout lien de réinitialisation une fois l’opération terminée.

## Demandez et effectuez une réinitialisation

1. Ouvrez la page de connexion dosya et sélectionnez **Mot de passe oublié ?**.
2. Saisissez l’adresse e-mail du compte et passez le contrôle anti-abus.
3. Sélectionnez **Envoyer le lien de réinitialisation**.
4. Consultez votre boîte e-mail et le dossier des indésirables. La confirmation ne révèle volontairement pas si un compte existe pour cette adresse.
5. Ouvrez le dernier e-mail de réinitialisation et suivez son lien.
6. Saisissez et confirmez un nouveau mot de passe conforme aux exigences affichées.
7. Validez la réinitialisation. Après le changement, les anciens liens sont inutilisables.
8. Si nécessaire, utilisez un code de l’application d’authentification, un code reçu par e-mail ou un code de récupération. La réinitialisation ne contourne pas l’authentification à deux facteurs.
9. Après connexion, examinez les sessions actives et révoquez celles que vous ne reconnaissez pas.

<figure class="help-screenshot"><a href="/screenshots/account-password-reset-2026-10-12.webp"><img src="/screenshots/account-password-reset-2026-10-12.webp" alt="Page dosya de réinitialisation du mot de passe : champ e-mail, zone anti-abus et bouton Send reset link." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Saisissez l’adresse e-mail du compte et sélectionnez **Send reset link**. La réponse reste générique pour préserver la confidentialité du compte. <a href="/screenshots/account-password-reset-2026-10-12.webp">Ouvrir la capture d’écran en taille réelle</a>.</figcaption></figure>

## Résultat attendu

Le dernier lien valide ouvre le formulaire de réinitialisation. Une fois le nouveau mot de passe accepté, vous êtes connecté par la procédure habituelle de finalisation si votre compte est sans 2FA. Si la 2FA est activée, validez un second facteur avant la création d’une session.

## Limites et règles de sécurité

- Les liens expirent et ne servent qu’à réinitialiser le mot de passe. Demandez-en un nouveau si la page indique qu’il est invalide ou expiré.
- Des demandes répétées peuvent imposer un délai d’attente ou une limite de fréquence des requêtes.
- Le formulaire ne confirme pas si une adresse e-mail correspond à un compte.
- Changer le mot de passe ne révoque pas les clés API. Examinez-les séparément en cas de compromission suspectée.
- Pour un compte accessible uniquement via un service tiers, utilisez ce service ou connectez-vous et définissez un mot de passe dans **Profile**.

## Dépannage

**Aucun e-mail reçu.** Vérifiez l’adresse et les indésirables, puis attendez le délai habituel de réception. Après plusieurs demandes, utilisez uniquement le dernier e-mail.

**Le lien a expiré ou a déjà été utilisé.** Revenez à **Mot de passe oublié ?** et demandez un nouveau lien.

**Le mot de passe fonctionne, mais la 2FA bloque l’accès.** Pour la 2FA par application, utilisez un code de récupération conservé. Lisez le guide de récupération ci-dessous.

**Le compte utilise un service tiers pour la connexion.** Essayez le service d’origine. Si vous êtes connecté ailleurs, ouvrez **Profil → Mot de passe et 2FA** pour définir un mot de passe.

**Vous n’avez pas demandé la réinitialisation.** N’ouvrez pas le lien. Depuis un appareil fiable déjà connecté, vérifiez les sessions, le mot de passe, les paramètres de 2FA et les clés API.

## Guides associés

- [Créer un compte et vérifier votre adresse e-mail](/account/create-and-verify-account)
- [Récupérer l’accès lorsqu’un second facteur est indisponible](/account/two-factor-recovery)
- [Réagir à une activité suspecte sur votre compte](/account/suspicious-activity)
