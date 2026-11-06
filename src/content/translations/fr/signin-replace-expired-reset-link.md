---
{
  "articleId": "hc-signin-replace-expired-reset-link",
  "locale": "fr",
  "revision": 1,
  "title": "Remplacer un lien de réinitialisation du mot de passe expiré",
  "summary": "Demandez un nouveau lien après le délai d’attente, supprimez les anciens messages et utilisez le lien à usage unique le plus récent dans les 30 minutes.",
  "category": "account",
  "articleSlug": "signin-replace-expired-reset-link",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Les pages actuelles de mot de passe oublié et de réinitialisation du mot de passe, l’expiration du jeton après 30 minutes, la limitation à un usage unique, l’invalidation des anciens jetons, le délai de renvoi de 10 minutes et la poursuite de l’authentification à deux facteurs ont été vérifiés par rapport au code source local et aux tests concernés le 14/10/2026. La capture utilise un compte isolé. La correction ciblée de la source a été vérifiée le 23/10/2026 par rapport à apps/api/src/pages/api/auth/reset-password.ts, apps/api/src/pages/api/me/password.ts, apps/api/src/lib/auth/credential-revocation.ts, apps/api/src/lib/kv-cache.ts, apps/web/src/pages/profile/sessions.tsx, apps/api/src/lib/totp.ts et src/pages/contact.astro. Les affirmations sur la propagation du cache et la conservation des identifiants liés à l’appelant ont été nuancées, le cas échéant. Les instructions de révocation web et de contact après déconnexion ont été harmonisées. La fenêtre TOTP en trois étapes a été distinguée de la tolérance liée au décalage de l’horloge. La date de révision de l’article complet et les captures conservent leur portée d’origine. Aucune action n’a été effectuée sur un compte de production.",
  "related": [
    "hc-password-reset",
    "hc-signin-find-missing-reset-email",
    "hc-two-factor"
  ],
  "keywords": [
    "lien de réinitialisation du mot de passe expiré",
    "demander un nouvel e-mail de réinitialisation",
    "lien de récupération dosya expiré",
    "réinitialisation du mot de passe à usage unique",
    "récupération du compte"
  ],
  "sourceRevision": 3,
  "sourceHash": "f7fcaa62061d8f1bac11c6c52fc6cc777f3e12f42db7cd80823344153e6e131e"
}
---
Un lien de réinitialisation du mot de passe dosya expire 30 minutes après son émission et ne fonctionne qu’une fois. Un nouveau jeton de réinitialisation invalide également les anciens jetons inutilisés du même compte. Remplacez un lien expiré au lieu de rouvrir plusieurs fois les anciens messages.

## Avant de commencer

- Vérifiez que l’erreur provient d’une page de réinitialisation `dosya.dev`.
- Gardez à portée de main l’adresse e-mail vérifiée du compte.
- Fermez les anciens onglets de réinitialisation et évitez de copier leurs URL dans une conversation, des notes ou des demandes d’assistance.
- Attendez 10 minutes après la demande la plus récente avant d’en demander une autre.

## Demandez et utilisez un nouveau lien

1. Dans le message d’expiration du lien, cliquez sur **demander un nouveau lien**, ou ouvrez directement **Forgot password**.
2. Entrez l’adresse e-mail exacte du compte et effectuez le test de vérification.
3. Sélectionnez **Envoyer le lien de réinitialisation** une seule fois. Les demandes pendant le délai d’attente de 10 minutes imposé au compte affichent le message de réussite habituel, mais n’envoient pas d’autre e-mail.
4. Trouvez le message le plus récent dont l’objet est **Reset your dosya.dev password**. Comparez les heures de réception et ignorez tous les messages de réinitialisation précédents.
5. Ouvrez le lien le plus récent sur un appareil de confiance. dosya charge le jeton en mémoire et le retire de la barre d’adresse pour réduire le risque d’exposition accidentelle.
6. Entrez un nouveau mot de passe robuste, confirmez-le, puis envoyez le formulaire une seule fois.
7. Effectuez le contrôle d’authentification à deux facteurs si vous y êtes invité. La réinitialisation est terminée avant ce contrôle. Le second facteur autorise la nouvelle session.

<figure class="help-screenshot"><a href="/screenshots/account-password-reset-2026-10-12.webp"><img src="/screenshots/account-password-reset-2026-10-12.webp" alt="Page « Set a new password » de dosya, ouverte via un e-mail de récupération valide." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Le lien valide le plus récent ouvre ce formulaire. Remplissez-le dans les 30 minutes et envoyez-le une seule fois. <a href="/screenshots/account-password-reset-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

Le lien le plus récent ouvre le formulaire de mot de passe, le nouveau mot de passe est accepté et le jeton ne peut pas être réutilisé. dosya ouvre une nouvelle session pour votre compte ou poursuit la vérification à deux facteurs.

## Limites et informations importantes

- Un lien expiré, utilisé ou invalidé ne peut pas être réactivé.
- Une demande effectuée trop tôt ne prolonge pas la validité du jeton et n’envoie pas de second message.
- La réinitialisation du mot de passe révoque les anciens identifiants web et mobiles et lance l’invalidation du cache. Une autre instance de traitement isolée active ou un cache en périphérie peut brièvement conserver l’autorisation. Une fois l’invalidation stabilisée, vérifiez qu’une nouvelle requête authentifiée depuis un autre appareil que vous contrôlez est refusée.
- Si l’envoi du code d’authentification à deux facteurs échoue après la réinitialisation, connectez-vous normalement avec le nouveau mot de passe pour lancer une nouvelle vérification.

## Dépannage

**Le message le plus récent indique toujours que le lien a expiré.** Vérifiez son heure de réception et l’horloge de l’appareil, puis attendez la fin du délai et demandez un dernier nouveau lien.

**Le lien indique qu’il a déjà été utilisé.** Essayez de vous connecter avec le mot de passe défini lors de cette tentative. Si cela ne fonctionne pas, demandez un nouveau lien.

**Le formulaire indique un lien de réinitialisation manquant ou invalide.** Ouvrez le lien complet depuis l’e-mail. Un outil de sécurité ou une copie manuelle a peut-être supprimé le fragment d’URL contenant le jeton.

## Guides associés

- [Réinitialiser votre mot de passe](/account/reset-password)
- [Rechercher un e-mail de réinitialisation manquant](/account/signin-find-missing-reset-email)
- [Utiliser l’authentification à deux facteurs](/account/two-factor)
