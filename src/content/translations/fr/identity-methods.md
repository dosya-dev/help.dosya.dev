---
{
  "articleId": "hc-identity-methods",
  "locale": "fr",
  "revision": 2,
  "title": "Vérifier l’identité du compte et les méthodes de connexion",
  "summary": "Vérifiez l’adresse e-mail du compte et la présence d’un mot de passe, puis ajoutez la connexion par e-mail et mot de passe à un compte créé via OAuth sans perdre l’accès.",
  "category": "account",
  "articleSlug": "identity-and-sign-in",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "Vérification locale à partir de apps/web/src/pages/profile/identity.tsx, apps/web/src/pages/profile/password.tsx, apps/api/src/pages/api/me.ts, apps/api/src/pages/api/me/password.ts et apps/web/src/pages/login.tsx. Ce contrôle s’est limité au code source, sans connexion réelle ni envoi de requête à un fournisseur.",
  "related": [
    "hc-profile-settings",
    "hc-password-reset",
    "hc-two-factor"
  ],
  "keywords": [
    "méthodes de connexion dosya",
    "définir le mot de passe du compte",
    "connexion Google GitHub Apple",
    "identité du compte"
  ],
  "sourceRevision": 7,
  "sourceHash": "ba74d1fc537808c74ef5dc1d32ed0b80732c28862248c42d0b6959bc96a07f4a"
}
---
La page de connexion de dosya propose la connexion par e-mail et mot de passe ainsi que **Continuer avec Google**, **Continuer avec GitHub** et **Continuer avec Apple**. Le profil n’affiche ni liste des fournisseurs associés ni bouton pour les dissocier. Il indique l’adresse e-mail vérifiée du compte et si celui-ci dispose d’un mot de passe utilisable.

Un compte créé via Google, GitHub ou Apple peut afficher **Password — Not set**. Dans ce cas, **Définir un mot de passe** ajoute la connexion par e-mail et mot de passe au même compte, sans supprimer la connexion via le fournisseur. Le mot de passe doit comporter **8 à 256 caractères**.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/identity-and-sign-in-workflow-map-2026-10-14.webp" data-light-href="/screenshots/identity-and-sign-in-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/identity-and-sign-in-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/identity-and-sign-in-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/identity-and-sign-in-workflow-map-2026-10-14.webp" alt="Vérification de l’identité reliant l’e-mail vérifié, l’état du mot de passe et un test de connexion sûr en navigation privée." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Vérifiez l’adresse e-mail sous <strong>Identité</strong>, consultez <strong>Mot de passe et 2FA</strong>, puis testez tout nouveau mot de passe dans une fenêtre de navigation privée. <a class="workflow-map-full" href="/screenshots/identity-and-sign-in-workflow-map-2026-10-14.webp" data-light-href="/screenshots/identity-and-sign-in-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/identity-and-sign-in-workflow-map-2026-10-14-dark.webp">Ouvrir la capture d’écran en taille réelle</a>.</figcaption></figure>

## Étapes

1. Ouvrez **Profil → Identité** et consultez **Adresse e-mail**. Le badge **Vérifié** indique que l’adresse enregistrée a été vérifiée. Le badge **Non vérifié** indique qu’elle ne l’a pas été.
2. Ouvrez **Profil → Mot de passe et 2FA**.
3. Si la ligne **Mot de passe** propose **Changer le mot de passe**, le compte permet déjà la connexion par e-mail et mot de passe.
4. Si elle affiche **Non défini**, sélectionnez **Définir un mot de passe**. Remplissez **Nouveau mot de passe** et **Confirmer le nouveau mot de passe** avec un mot de passe de 8 à 256 caractères.
5. Sélectionnez **Définir un mot de passe** dans la boîte de dialogue. Le message de confirmation indique **Password set — You can now sign in with your email and password too.**
6. Gardez la session actuelle ouverte et connectez-vous dans une fenêtre de navigation privée avec l’adresse e-mail indiquée sous **Identité** et le nouveau mot de passe.

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="Rubrique d’identité du profil montrant l’e-mail qui doit correspondre au compte utilisé pour le test de connexion." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Pour tester le mot de passe, utilisez exactement l’adresse indiquée ici sous <strong>Adresse e-mail</strong>. Modifier le nom d’affichage ne change pas cette identité. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Ouvrir la capture d’écran en taille réelle</a>.</figcaption></figure>

## Règles et effets

Un compte créé via OAuth n’exige pas de mot de passe actuel pour définir le premier. Si le compte possède déjà un mot de passe, utilisez **Changer le mot de passe** et renseignez **Mot de passe actuel**. Une fois le changement effectué, l’identifiant utilisé pour la demande reste valide et les autres sessions sur navigateur et mobile sont révoquées. Attendez-vous à devoir vous reconnecter sur ces appareils.

Sans mot de passe, impossible d’activer l’authentification à deux facteurs dans le profil web : sa désactivation exige de vérifier le mot de passe. Définissez-le d’abord, puis configurez cette protection par e-mail ou avec une application d’authentification.

Le badge de dernière utilisation sur la page de connexion est enregistré dans ce navigateur à titre indicatif. Il ne constitue pas une liste fiable des fournisseurs d’identité associés au compte.

## Dépannage

**Les mots de passe ne correspondent pas** indique que les deux nouvelles valeurs diffèrent. **Mot de passe trop court** s’affiche si vous saisissez moins de 8 caractères. Si le test en navigation privée échoue, gardez la session ouverte, vérifiez l’adresse e-mail et utilisez [Réinitialiser un mot de passe](/account/reset-password) plutôt que de réessayer.

## Résultat attendu

Vous connaissez l’e-mail vérifié du compte et l’état du mot de passe. Tout nouveau mot de passe permet d’accéder au même compte sans supprimer l’accès via Google, GitHub ou Apple.

Vous pouvez aussi vous connecter avec une clé d’accès plutôt qu’un mot de passe. Consultez [Ajouter une clé d’accès et s’en servir](/account/passkeys).

## Guides associés

- [Modifier les paramètres du profil](/account/profile-settings)
- [Réinitialiser un mot de passe](/account/reset-password)
- [Utiliser l’authentification à deux facteurs](/account/two-factor)
