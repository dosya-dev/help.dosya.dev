---
{
  "articleId": "hc-create-account",
  "locale": "fr",
  "revision": 1,
  "title": "Créez un compte et vérifiez votre adresse e-mail",
  "summary": "Créez un compte dosya via un fournisseur d’identité ou avec une adresse e-mail et un mot de passe, saisissez le code à six chiffres et suivez les étapes de dépannage si le message n’arrive pas.",
  "category": "account",
  "articleSlug": "create-and-verify-account",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Écrans anglais d’inscription et de vérification testés le 2026-10-12 avec un compte de test isolé. Captures confirmant Google, GitHub et Apple ; nom, e-mail, mot de passe et acceptation des conditions ; code à six chiffres ; renvoi, assistance, autre adresse et connexion. Les tests d’intégration API du code source actuel couvrent la validation de l’inscription, les doublons, la conservation du consentement, la vérification réussie, les codes invalides ou expirés, les limites d’essais et les délais de renvoi. L’envoi d’e-mails en production et les écrans de consentement OAuth tiers n’ont pas été testés.",
  "related": [
    "hc-two-factor",
    "hc-sessions",
    "hc-upload-files"
  ],
  "keywords": [
    "créer un compte",
    "s'inscrire",
    "vérifier l’adresse e-mail",
    "code de vérification",
    "renvoyer le code",
    "inscription",
    "nouveau compte"
  ],
  "sourceRevision": 1,
  "sourceHash": "a24028bc1ce09f2c9f40a291bfac092856a0d2c6c2b412294d0c486f49eca1f1"
}
---
Créez un compte dosya sur [app.dosya.dev/sign-up](https://app.dosya.dev/sign-up). Continuez avec Google, GitHub ou Apple, ou inscrivez-vous avec une adresse e-mail et un mot de passe. Dans ce dernier cas, un code à six chiffres est nécessaire avant de pouvoir utiliser le compte.

Le formulaire d’inscription ne demande aucune donnée de carte bancaire. Votre premier espace de travail personnel est créé automatiquement après l’inscription. Une fois la vérification réussie, le parcours d’accueil s’ouvre sans vous demander de créer d’abord un espace de travail.

## Avant de commencer

- Utilisez une adresse e-mail que vous pouvez consulter maintenant. Vérifiez qu’elle est correcte avant de créer le compte. L’écran de vérification affiche l’adresse à laquelle le code est envoyé.
- Si vous choisissez l’inscription par e-mail et mot de passe, utilisez au moins 8 caractères. Un mot de passe long et unique est plus facile à retenir et plus sûr qu’un mot de passe réutilisé sur un autre service.
- Gardez l’onglet d’inscription ouvert pendant que vous consultez votre boîte de réception. Vous pourrez revenir à l’écran de vérification sans créer un autre compte.
- Si vous avez reçu une invitation à un espace de travail, ouvrez l’invitation d’origine après la connexion si l’application ne vous y ramène pas automatiquement.

## Créez votre compte

1. Ouvrez la [page d’inscription dosya](https://app.dosya.dev/sign-up).
2. Choisissez un mode d’inscription :
   - Sélectionnez **Continuer avec Google**, **Continuer avec GitHub** ou **Continuer avec Apple**, puis suivez les étapes de consentement du fournisseur.
   - Pour utiliser une adresse e-mail et un mot de passe, remplissez les champs **Nom**, **E-mail** et **Mot de passe**.
3. Consultez les conditions d’utilisation et la politique de confidentialité via les liens proposés. Pour l’inscription par e-mail et mot de passe, cochez la case d’acceptation.
4. Sélectionnez **Créer un compte**. Si le formulaire signale un mot de passe trop faible, une adresse invalide ou un compte existant, corrigez le problème avant de réessayer.

<figure class="help-screenshot">
  <a href="/screenshots/account-sign-up-2026-10-12.webp"><img src="/screenshots/account-sign-up-2026-10-12.webp" alt="Inscription dosya en anglais avec Google, GitHub et Apple, nom, e-mail et mot de passe renseignés, et conditions acceptées." width="448" height="900" loading="lazy" decoding="async" /></a>
  <figcaption>Choisissez un fournisseur d’identité ou remplissez le formulaire d’inscription par e-mail. L’adresse et le nom affichés ici proviennent de données de test isolées pour ce guide. <a href="/screenshots/account-sign-up-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption>
</figure>

Les boutons des fournisseurs permettent de créer un compte sans remplir le formulaire d’inscription par e-mail. Suivez leurs instructions et vérifiez que le fournisseur vous ramène sur `app.dosya.dev` avant de saisir des informations dans dosya. Pour utiliser un compte existant, sélectionnez plutôt **Log in** en bas de page.

## Vérifiez un compte créé avec une adresse e-mail et un mot de passe

1. Ouvrez le dernier message de vérification dosya reçu à l’adresse affichée. S’il n’est pas dans la boîte de réception principale, vérifiez les courriers indésirables, les promotions et les règles de messagerie.
2. Saisissez les six chiffres du code. Le champ accepte les chiffres et limite la saisie à six caractères.
3. Sélectionnez **Vérifier l’adresse e-mail**. Si le code est valide et n’a pas expiré, vous êtes connecté et le parcours d’accueil s’ouvre.
4. Suivez la visite d’accueil ou ignorez-la. Votre espace de travail personnel, créé automatiquement, est prêt pour votre première importation.

<figure class="help-screenshot">
  <a href="/screenshots/account-email-verification-2026-10-12.webp"><img src="/screenshots/account-email-verification-2026-10-12.webp" alt="Vérification de l’adresse e-mail dosya en anglais, avec code à six chiffres, bouton de vérification et liens de récupération." width="448" height="468" loading="lazy" decoding="async" /></a>
  <figcaption>Utilisez le code envoyé à l’adresse affichée au-dessus du champ. <strong>Renvoyer le code</strong> demande l’envoi d’un nouveau message. <strong>Utiliser une autre adresse e-mail</strong> ramène à l’inscription. <a href="/screenshots/account-email-verification-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption>
</figure>

Après un renvoi, utilisez le code le plus récent. Les codes expirent et le nombre d’essais est limité. Ne tentez pas de deviner le code après un refus. Attendez le dernier message et recopiez soigneusement ses six chiffres.

## Résultat attendu

Après vérification de l’adresse e-mail, la session est ouverte dans le navigateur. Le parcours d’accueil ouvre l’espace de travail personnel créé automatiquement. Une fois ce parcours terminé ou ignoré, le tableau de bord initial de l’espace de travail s’affiche.

## Si l’e-mail de vérification n’arrive pas

Effectuez ces vérifications dans l’ordre :

1. Vérifiez l’adresse affichée sur l’écran de vérification. En cas de faute de frappe, le message est parti à la mauvaise adresse. Choisissez **Utiliser une autre adresse e-mail** et inscrivez-vous avec la bonne adresse.
2. Recherchez `dosya` dans votre messagerie. Vérifiez les courriers indésirables, le dossier des promotions, la quarantaine et les règles de blocage des expéditeurs.
3. Laissez quelques minutes à votre service de messagerie pour traiter le premier message. Des clics répétés n’accélèrent pas sa réception.
4. Sélectionnez **Renvoyer le code** une seule fois. L’application peut refuser temporairement un nouveau renvoi si vous venez d’en demander un. Attendez la fin du délai affiché plutôt que de cliquer à répétition.
5. Si aucun des deux messages n’arrive, sélectionnez **Contacter l’assistance** sur l’écran de vérification. Indiquez l’adresse, l’heure approximative de la demande et le texte de l’erreur. N’envoyez ni votre mot de passe ni un code de vérification.

## Limites et contrôles de sécurité

Les codes de vérification expirent, le nombre d’essais est limité et un court délai s’applique entre deux renvois. Un ancien e-mail peut donc contenir un code qui ne fonctionne plus. Utilisez le message le plus récent et respectez tout délai affiché par l’application avant de réessayer.

La création de comptes peut aussi être limitée si trop de demandes proviennent d’une même adresse. Attendez la fin du délai indiqué au lieu de modifier les informations ou de renvoyer le formulaire à répétition.

## Dépannage

**Le formulaire indique qu’un compte existe déjà.** Ouvrez [Log in](https://app.dosya.dev/login) avec cette adresse. Si vous avez oublié votre mot de passe, réinitialisez-le. Ne créez pas un autre compte avec une orthographe ou un alias différent : vos fichiers et appartenances à des espaces de travail pourraient être répartis entre plusieurs comptes.

**Le code est invalide.** Vérifiez que les six chiffres proviennent du dernier message dosya. Demandez un nouveau code si l’ancien a expiré. Chaque code est lié à l’adresse du compte et ne peut pas valider une autre inscription.

**Trop de tentatives.** Ne saisissez plus de codes et attendez la fin du délai indiqué. Demandez un nouveau code quand l’écran le permet. Cette limite protège le compte contre les tentatives répétées visant à deviner le code.

**L’écran de vérification affiche la mauvaise adresse.** Choisissez **Utiliser une autre adresse e-mail**. Ne vérifiez pas une adresse dont vous n’avez pas le contrôle.

**Impossible de joindre le serveur.** Consultez l’[état de dosya](https://status.dosya.dev/), vérifiez votre connexion, puis réessayez. Une extension de confidentialité, un filtre d’entreprise ou un contrôle bloqué dans le navigateur peut aussi empêcher une demande d’authentification d’aboutir.

**Un bouton de fournisseur d’identité renvoie une erreur.** Vérifiez que vous avez choisi le bon compte Google, GitHub ou Apple et que le fournisseur vous a ramené sur `app.dosya.dev`. Si vous utilisiez déjà cette adresse e-mail avec un mot de passe, essayez de vous connecter avec cette adresse et votre mot de passe.

## Questions fréquentes

### Faut-il une carte bancaire pour créer un compte ?

L’inscription n’a aucun champ de carte bancaire. Le choix du forfait et les changements de facturation se font séparément, après la création du compte.

### Peut-on changer d’adresse e-mail avant la vérification ?

Sélectionnez **Utiliser une autre adresse e-mail** sur l’écran de vérification et terminez l’inscription avec la bonne adresse.

### Pourquoi la vérification mène-t-elle à l’accueil plutôt qu’à la création d’un espace de travail ?

Un espace de travail personnel est créé automatiquement pour chaque nouveau compte. L’écran d’accueil présente la première importation et les tâches courantes.

### Faut-il communiquer le code de vérification à l’assistance ?

Non. L’assistance n’a besoin ni du mot de passe ni du code de vérification à six chiffres. Transmettez seulement l’adresse, l’heure et l’erreur affichée via un canal d’assistance privé.

## Guides associés

- [Activer l’authentification à deux facteurs](/account/two-factor)
- [Consulter les sessions actives](/account/sessions)
- [Importer des fichiers et des dossiers](/uploading/files-and-folders)

