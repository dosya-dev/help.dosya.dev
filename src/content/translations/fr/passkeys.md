---
{
  "articleId": "hc-passkeys",
  "locale": "fr",
  "revision": 2,
  "title": "Ajouter une clé d’accès et l’utiliser pour se connecter",
  "summary": "Créez une clé d’accès dans Mot de passe et 2FA, nommez-la, puis connectez-vous à dosya sur le web, l’ordinateur ou le téléphone avec votre visage, votre empreinte ou un code PIN.",
  "category": "account",
  "articleSlug": "passkeys",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "Vérification locale dans le code source le 2026-11-27, d’après apps/web/src/pages/profile/passkeys.tsx, apps/web/src/pages/profile/password.tsx, apps/web/src/components/passkey-prompt.tsx, apps/web/src/pages/login.tsx, apps/web/src/lib/passkey-sign-in.ts, apps/web/src/pages/connect/desktop-passkey.tsx, apps/web/src/i18n/messages/en.json, apps/api/src/pages/api/me/passkeys/options.ts, apps/api/src/pages/api/me/passkeys/index.ts, apps/api/src/pages/api/me/passkeys/prompt.ts, apps/api/src/lib/passkeys/proof.ts, apps/api/src/lib/passkeys/routes.ts, apps/api/src/lib/notifications/catalog.ts, apps/desktop/src/renderer/pages/LoginPage.tsx, apps/mobile/src/profile/PasskeysSection.tsx, apps/mobile/src/ui/PasskeySignIn.tsx et apps/mobile/src/i18n/messages/en.json. Aucune clé d’accès n’a été créée ni utilisée en production pour ce guide, et les parcours mobile et de bureau n’ont pas été testés sur un appareil.",
  "related": [
    "hc-two-factor",
    "hc-identity-methods",
    "hc-sessions"
  ],
  "keywords": [
    "clé d’accès",
    "ajouter une clé d’accès",
    "se connecter avec une clé d’accès",
    "connexion avec Face ID",
    "empreinte digitale",
    "connexion sans mot de passe"
  ],
  "sourceRevision": 2,
  "sourceHash": "8ea2be3d7746913c07ac73eb95e3fa6751015d8307c8c0193605a646afc06be7"
}
---
Une clé d’accès vous connecte à dosya avec votre visage, votre empreinte ou le code PIN de votre appareil. Vous ne saisissez pas de mot de passe et aucun code à deux facteurs n’est demandé. Votre appareil ou votre gestionnaire de mots de passe garde la clé. Nous ne stockons qu’une clé publique, qui ne suffit pas pour se connecter.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/passkeys-help-workflow-2026-11-27.webp" data-light-href="/screenshots/passkeys-help-workflow-2026-11-27.webp" data-dark-href="/screenshots/passkeys-help-workflow-2026-11-27-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/passkeys-help-workflow-2026-11-27-dark.webp" type="image/webp" /><img src="/screenshots/passkeys-help-workflow-2026-11-27.webp" alt="Quatre volets : ouvrir Clés d’accès sous Mot de passe et 2FA, confirmer votre identité, nommer et créer la clé d’accès, puis vous connecter avec." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Ajoutez une clé d’accès depuis <strong>Mot de passe et 2FA</strong>, puis utilisez <strong>Se connecter avec une clé d’accès</strong> la prochaine fois. <a class="workflow-map-full" href="/screenshots/passkeys-help-workflow-2026-11-27.webp" data-light-href="/screenshots/passkeys-help-workflow-2026-11-27.webp" data-dark-href="/screenshots/passkeys-help-workflow-2026-11-27-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Avant de commencer

- Connectez-vous à dosya dans un navigateur qui prend en charge les clés d’accès. Sinon, la page affiche **Ce navigateur ne prend pas en charge les clés d’accès.** et le bouton d’ajout reste grisé.
- Prévoyez de quoi confirmer votre identité. Si votre compte a un mot de passe, il vous sera demandé. Si vous vous êtes inscrit avec Google, GitHub ou Apple sans jamais définir de mot de passe, nous vous envoyons à la place un code à 6 chiffres par e-mail.
- Chaque compte peut contenir jusqu’à 20 clés d’accès.
- Une clé d’accès ne déverrouille pas le Vault. Le Vault demande toujours son propre mot de passe.

## Étapes : ajouter une clé d’accès sur le web

1. Ouvrez le menu de l’avatar, sélectionnez **Profil**, puis **Mot de passe et 2FA**. Ou allez directement à [Mot de passe et 2FA](https://app.dosya.dev/profile/password).
2. Faites défiler jusqu’à la section **Clés d’accès** et sélectionnez **Nouvelle clé d’accès**. La boîte de dialogue **Nouvelle clé d’accès** s’ouvre.
3. Prouvez votre identité.
   - Avec un mot de passe : saisissez-le dans **Mot de passe actuel** et sélectionnez **Continuer**.
   - Sans mot de passe : nous envoyons un code par e-mail à l’ouverture de la boîte de dialogue. Saisissez-le dans **Code à 6 chiffres** et sélectionnez **Continuer**. Sélectionnez **Renvoyer le code** s’il n’arrive pas.
4. Nommez la clé d’accès. Nous proposons un nom tiré de votre appareil, comme **iPhone**, **Mac** ou **Windows**. Vous pouvez le modifier. Un nom compte au maximum 60 caractères.
5. Sélectionnez **Créer la clé d’accès**. Votre navigateur ou votre appareil vous demande de confirmer avec votre visage, votre empreinte, votre code PIN ou une clé de sécurité.
6. Le message **Clé d’accès ajoutée** s’affiche, avec la ligne **Vous pouvez désormais vous connecter avec cette clé d’accès.**

Après la connexion, une barre peut aussi afficher **Sign in faster with your face or fingerprint.** Sélectionnez **Ajouter une clé d’accès** pour lancer les mêmes étapes, ou **Plus tard** pour la masquer. Si vous la masquez, nous vous la reproposons 30 jours plus tard. Après un second **Plus tard**, nous ne la proposons plus.

## Étapes : ajouter une clé d’accès dans l’application mobile

1. Ouvrez votre profil et touchez **Mot de passe et 2FA**.
2. Dans **Clés d’accès**, touchez **Ajouter une clé d’accès**.
3. Saisissez votre mot de passe dans **Confirmer votre mot de passe**, ou le code reçu par e-mail dans **Saisir le code reçu par e-mail**, puis touchez **Continuer**.
4. Validez la demande du système. L’application nomme la clé d’accès d’après le modèle de votre téléphone.

L’application mobile ne permet pas de renommer une clé d’accès. Renommez-la depuis le web si vous voulez un nom plus clair.

## Résultat attendu

La nouvelle clé d’accès apparaît dans la liste **Clés d’accès** avec son nom et une ligne comme **Ajouté** suivie de la date et de **Not used yet**. Après la première connexion, elle affiche à la place **Dernière utilisation** avec sa date. Un badge **Synchronisée** signifie que votre gestionnaire de mots de passe sauvegarde la clé d’accès et peut donc la retrouver sur vos autres appareils.

Vous recevez aussi une notification quand une clé d’accès est ajoutée à votre compte. Si vous ne l’avez pas ajoutée, retirez-la immédiatement et changez votre mot de passe.

## Étapes : se connecter avec une clé d’accès

- **Sur le web :** sur la page de connexion, sélectionnez **Se connecter avec une clé d’accès** et validez la demande. Inutile de saisir d’abord votre adresse e-mail.
- **Dans l’application de bureau :** sélectionnez **Se connecter avec une clé d’accès**. Votre navigateur ouvre une page intitulée **Sign in to the dosya desktop app**. Sélectionnez-y **Se connecter avec une clé d’accès**. Une fois la demande validée, la page indique **You can return to the desktop app** et l’application termine la connexion.
- **Dans l’application mobile :** touchez **Se connecter avec une clé d’accès** sur l’écran de connexion et validez la demande.

Une connexion par clé d’accès ouvre une session normale. Elle apparaît avec vos autres appareils dans les [sessions actives](/account/sessions).

## Dépannage

- **Cet appareil possède déjà une clé d’accès pour votre compte.** Utilisez cette clé ou retirez d’abord l’ancienne.
- **Password is incorrect** ou **That code is not correct.** Vérifiez la valeur et réessayez. Après cinq tentatives infructueuses, patientez quelques minutes.
- **That code has expired. Request a new one.** Un code est valable 10 minutes. Sélectionnez **Renvoyer le code**.
- Message sur la limite de 20 clés d’accès atteinte : retirez une ancienne clé, puis réessayez.
- Message indiquant que la connexion avec cette clé d’accès est impossible : la clé a peut-être été retirée de votre compte, ou elle appartient à un autre compte. Connectez-vous plutôt avec votre mot de passe ou votre fournisseur.
- **Impossible d’utiliser une clé d’accès sur cet appareil. Réessayez ou choisissez un autre mode de connexion.** L’appareil n’a pas pu terminer la demande. Essayez un autre appareil ou une autre méthode de connexion.
- **Ce lien est incomplet** sur la page de bureau signifie que le navigateur s’est ouvert sans les informations de connexion. Recommencez depuis l’application de bureau.
- Sur un téléphone, **Activez un gestionnaire de mots de passe sur cet appareil pour enregistrer une clé d’accès.** signifie qu’aucun gestionnaire de mots de passe ne peut encore l’enregistrer. Activez-en un dans les réglages du téléphone.

Si vous fermez la demande de l’appareil sans la valider, rien ne change et aucune erreur ne s’affiche. Réessayez quand vous êtes prêt.

## Guides associés

- [Activer l’authentification à deux facteurs](/account/two-factor)
- [Vérifier l’identité du compte et les méthodes de connexion](/account/identity-and-sign-in)
- [Retirer une clé d’accès ou récupérer l’accès après la perte d’un appareil](/account/passkeys-remove-or-recover)
