---
{
  "articleId": "hc-signin-find-missing-reset-email",
  "locale": "fr",
  "revision": 1,
  "title": "Retrouver un e-mail de réinitialisation du mot de passe",
  "summary": "Vérifiez l’adresse du compte et les messages filtrés, respectez le délai entre les demandes et demandez un nouvel e-mail de récupération dosya, sans révéler si un compte existe.",
  "category": "account",
  "articleSlug": "signin-find-missing-reset-email",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification le 2026-10-14 dans le code source local et les tests pertinents : page de mot de passe oublié, réponse de succès générique, adresse vérifiée obligatoire, délai de renvoi de 10 minutes, validité du jeton de 30 minutes et génération de l’e-mail de réinitialisation. La capture utilise un compte isolé.",
  "related": [
    "hc-password-reset",
    "hc-signin-replace-expired-reset-link",
    "hc-identity-methods"
  ],
  "keywords": [
    "e-mail de réinitialisation du mot de passe non reçu",
    "lien de réinitialisation dosya introuvable",
    "e-mail de mot de passe oublié",
    "e-mail de récupération du compte",
    "e-mail de réinitialisation dans les indésirables"
  ],
  "sourceRevision": 2,
  "sourceHash": "9dd365b24ed30effd7a6ed5908501222119f754ad5b9112a8823c3a11d370798"
}
---
dosya affiche le même message de succès après chaque demande de réinitialisation, même si l’adresse est inconnue ou non vérifiée. Pour protéger la confidentialité des comptes, ce message confirme uniquement l’acceptation de la demande, pas l’envoi d’un e-mail.

## Avant de commencer

- Notez l’adresse exacte utilisée pour vous connecter, avec son orthographe et son domaine.
- Vérifiez si le compte a été créé uniquement via Google, Apple ou un autre mode de connexion.
- Gardez accès à la boîte de réception, aux indésirables, à la quarantaine et aux règles de transfert.
- Ne partagez aucune capture contenant une URL de réinitialisation ou des détails de sécurité de l’e-mail.

## Étapes : retrouver ou remplacer l’e-mail de réinitialisation

1. Ouvrez **Forgot password**, saisissez l’adresse exacte du compte et effectuez la vérification demandée.
2. Sélectionnez **Envoyer le lien de réinitialisation** une seule fois. La page indique qu’un lien va arriver uniquement si un compte existe pour cette adresse.
3. Patientez quelques minutes, puis cherchez dans tous les messages l’objet **Reset your dosya.dev password** et le domaine d’expédition `dosya.dev`.
4. Vérifiez les indésirables, les onglets promotions, prioritaire et autres, la quarantaine de l’organisation et les règles de messagerie.
5. Assurez-vous que l’adresse est vérifiée. dosya n’envoie aucun e-mail de réinitialisation aux adresses non vérifiées.
6. Évitez les clics répétés. dosya autorise un e-mail par compte toutes les 10 minutes et ignore sans le signaler les demandes plus rapprochées, tout en affichant le même message de succès pour protéger la confidentialité.
7. Après 10 minutes, demandez un nouvel e-mail si rien n’est arrivé. Ouvrez uniquement le plus récent : tout nouveau jeton émis invalide les anciens jetons de réinitialisation inutilisés.

<figure class="help-screenshot"><a href="/screenshots/account-password-reset-2026-10-12.webp"><img src="/screenshots/account-password-reset-2026-10-12.webp" alt="Page de récupération du mot de passe dosya ouverte depuis un e-mail valide." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Un e-mail de récupération valide ouvre le formulaire de réinitialisation du mot de passe de dosya. Gardez son URL secrète et utilisez le message le plus récent. <a href="/screenshots/account-password-reset-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

Un e-mail de réinitialisation valide arrive à l’adresse vérifiée correspondante et ouvre la page dosya **Définir un nouveau mot de passe**. Le lien reste privé et doit être utilisé avant son expiration, au bout de 30 minutes.

## Limites et points importants

- Les liens de réinitialisation expirent après 30 minutes et sont à usage unique.
- L’écran de succès ne confirme pas si un compte existe pour l’adresse saisie.
- Le service de messagerie peut retarder l’envoi ou placer l’e-mail en quarantaine après l’acceptation de la demande par dosya.
- L’assistance ne doit jamais demander l’URL de réinitialisation, le mot de passe ou le code à deux facteurs.

## Dépannage

**Vous avez peut-être utilisé une autre adresse de connexion.** Consultez votre gestionnaire de mots de passe, les notifications dosya précédentes et le fournisseur d’identité utilisé à l’inscription. Ne testez pas les adresses d’autres personnes.

**L’e-mail est présent, mais le lien a expiré.** Attendez la fin du délai entre les demandes, demandez un nouvel e-mail et utilisez le plus récent.

**Aucun e-mail reçu malgré une adresse exacte et vérifiée et un seul nouvel essai.** Contactez l’assistance en privé avec l’adresse, l’heure approximative de la demande et le service de messagerie. N’incluez ni mot de passe de messagerie ni lien de réinitialisation.

## Guides associés

- [Réinitialiser votre mot de passe](/account/reset-password)
- [Remplacer un lien de réinitialisation expiré](/account/signin-replace-expired-reset-link)
- [Comprendre les modes de connexion](/account/identity-and-sign-in)
