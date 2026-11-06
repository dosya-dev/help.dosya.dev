---
{
  "articleId": "hc-signin-check-session-after-reset",
  "locale": "fr",
  "revision": 1,
  "title": "Vérifiez vos sessions après la réinitialisation du mot de passe",
  "summary": "Confirmez que le nouveau mot de passe et le second facteur fonctionnent, puis vérifiez que la réinitialisation a supprimé toutes les anciennes sessions web et mobiles.",
  "category": "account",
  "articleSlug": "signin-check-session-after-reset",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification du formulaire web de réinitialisation du mot de passe, de l’API associée, de la révocation des identifiants web et mobiles, du parcours à deux facteurs et de la page Sessions à partir du code source local et des tests pertinents le 2026-10-14. Captures réalisées avec un compte isolé. Correction ciblée vérifiée le 2026-10-23 dans apps/api/src/pages/api/auth/reset-password.ts, apps/api/src/pages/api/me/password.ts, apps/api/src/lib/auth/credential-revocation.ts, apps/api/src/lib/kv-cache.ts, apps/web/src/pages/profile/sessions.tsx, apps/api/src/lib/totp.ts et src/pages/contact.astro. Précisions sur la propagation dans les caches et la conservation des identifiants liés à l’appelant, selon le cas. Consignes de révocation web et de contact hors connexion harmonisées. Distinction entre la fenêtre TOTP de trois pas de temps et la tolérance au décalage d’horloge. La date de revue de l’article complet et les captures conservent leur portée initiale. Aucune action effectuée sur un compte de production.",
  "related": [
    "hc-password-reset",
    "hc-sessions",
    "hc-two-factor"
  ],
  "keywords": [
    "sessions après réinitialisation du mot de passe",
    "déconnecter les appareils après un changement de mot de passe",
    "sécuriser le compte dosya",
    "révocation des sessions par réinitialisation du mot de passe",
    "récupération du compte"
  ],
  "sourceRevision": 3,
  "sourceHash": "6f4ce5e23fc9334642eac3793f9a01d95863ada42339ecfb96c5e6473b79e305"
}
---
La réinitialisation du mot de passe dosya révoque les anciens identifiants web et mobiles du compte et lance l’invalidation des caches. Une autre instance de traitement isolée active ou un cache en périphérie peut brièvement conserver une autorisation. Sans second facteur, le navigateur utilisé pour la réinitialisation reçoit une nouvelle session. Avec l’authentification à deux facteurs, vous devez d’abord terminer la vérification.

## Avant de commencer

- Utilisez le dernier e-mail de réinitialisation et terminez la procédure sur un appareil de confiance.
- Ne transmettez jamais le lien, le nouveau mot de passe ou le code à deux facteurs à autrui.
- Gardez accès à l’adresse e-mail du compte et au facteur configuré : application d’authentification ou e-mail.
- Si vous n’avez pas demandé la réinitialisation, arrêtez et sécurisez le compte e-mail avant de continuer.

## Étapes : terminez la réinitialisation et vérifiez la session actuelle

1. Ouvrez le lien de réinitialisation et saisissez deux fois le nouveau mot de passe. Respectez les règles de l’indicateur de robustesse.
2. Sélectionnez **Réinitialiser le mot de passe** une seule fois. Le lien est à usage unique. Si vous le réutilisez après la réinitialisation, un message indique qu’il a déjà servi.
3. Si dosya ouvre la page à deux facteurs, saisissez le code attendu. Le mot de passe a déjà changé. Le code conditionne la nouvelle session.
4. Si dosya indique que le mot de passe a changé mais que le code n’a pas pu être envoyé, revenez à la connexion. Utilisez le nouveau mot de passe pour relancer la vérification.
5. Une fois l’accès rétabli, ouvrez **Profil → Sessions**.
6. Vérifiez que la session actuelle, créée après la réinitialisation, est présente et que les anciens navigateurs ou téléphones sont absents. La réinitialisation les révoque automatiquement.
7. Une fois l’invalidation des caches propagée, testez une nouvelle requête authentifiée sur un autre appareil encore sous votre contrôle. Son ancien identifiant doit imposer une nouvelle connexion, et non maintenir l’accès authentifié.

<figure class="help-screenshot"><a href="/screenshots/account-password-reset-2026-10-12.webp"><img src="/screenshots/account-password-reset-2026-10-12.webp" alt="Page dosya en anglais pour saisir et confirmer un nouveau mot de passe." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Terminez la réinitialisation sur un appareil de confiance. Sa validation invalide les anciens identifiants web et mobiles. <a href="/screenshots/account-password-reset-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

Le nouveau mot de passe fonctionne, toute vérification à deux facteurs requise aboutit et la page **Sessions** ne contient que des sessions créées après la réinitialisation. Une fois l’invalidation des caches propagée, tout ancien identifiant web ou mobile doit imposer une nouvelle connexion à la prochaine requête.

## Limites et points importants

- La réinitialisation révoque les sessions web et les jetons de renouvellement mobiles, même sur les appareils hors ligne à ce moment-là.
- Un compte à deux facteurs ne reçoit de session complète qu’après validation du second facteur.
- Changer le mot de passe ne renouvelle ni les clés API ni les identifiants des intégrations tierces. Vérifiez-les séparément s’ils ont pu être exposés.
- Le libellé d’appareil ou de lieu d’une session peut être approximatif. Tenez compte des horaires et de votre activité.

## Dépannage

**Le nouveau mot de passe fonctionne, mais dosya demande un code.** C’est normal si l’authentification à deux facteurs est activée. Terminez la vérification avec la méthode configurée.

**Un ancien appareil affiche encore du contenu en cache.** Une fois l’invalidation des caches propagée, actualisez l’affichage et tentez une nouvelle action authentifiée. L’identifiant révoqué doit être refusé, même si l’ancien écran reste visible.

**Une nouvelle session inconnue reste visible.** Révoquez-la immédiatement, sécurisez le compte e-mail et le second facteur, puis contactez l’assistance en privé avec des horodatages et des libellés d’appareils non secrets.

## Guides associés

- [Réinitialisez votre mot de passe](/account/reset-password)
- [Vérifiez les sessions actives](/account/sessions)
- [Utilisez l’authentification à deux facteurs](/account/two-factor)
