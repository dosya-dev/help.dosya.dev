---
{
  "articleId": "hc-mobile-two-factor-signin",
  "locale": "fr",
  "revision": 1,
  "title": "Terminer la connexion avec l’authentification à deux facteurs sur mobile",
  "summary": "Connectez-vous à dosya sur mobile avec un code reçu par e-mail, un code d’authentification ou un code de récupération inutilisé. Reprenez après expiration ou après trop de tentatives.",
  "category": "account",
  "articleSlug": "mobile-two-factor-signin",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification des sources effectuée le 14/10/2026 avec apps/mobile/app/(auth)/2fa.tsx, apps/mobile/src/auth/api.ts, apps/mobile/src/auth/authStore.ts, apps/api/src/pages/api/auth/mobile/login.ts, apps/api/src/pages/api/auth/mobile/2fa.ts, apps/api/src/lib/totp.ts, apps/api/src/lib/totp-consume.ts et apps/api/src/lib/recovery.ts. Aucun e-mail réel, appareil d’authentification, téléphone physique ni aucune session de production n’a été testé.",
  "related": [
    "hc-mobile-signin",
    "hc-two-factor",
    "hc-sessions"
  ],
  "keywords": [
    "2FA mobile dosya",
    "connexion avec code de vérification envoyé par e-mail",
    "application d’authentification stockage cloud",
    "connexion avec code de récupération",
    "limite de tentatives de l’authentification à deux facteurs"
  ],
  "sourceRevision": 6,
  "sourceHash": "47a14fa7aedbd00446453010a992f9f86ada1f41e5e74079c54a4dd1da15340a"
}
---
dosya demande un second facteur après une connexion par mot de passe ou fournisseur d’identité lorsque le compte utilise l’authentification à deux facteurs par e-mail ou via une application d’authentification. Le premier facteur validé crée un défi de **cinq minutes** ; il ne crée pas encore de session mobile connectée.

L’écran mobile accepte le mode défini par le compte et propose également **Utiliser un code de récupération**. Les rôles dans les espaces de travail et les forfaits ne modifient pas ce contrôle de sécurité du compte.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-two-factor-signin-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-two-factor-signin-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-two-factor-signin-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-two-factor-signin-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-two-factor-signin-workflow-map-2026-10-14.webp" alt="Schéma de connexion mobile à deux facteurs : défi de cinq minutes, choix du mode de vérification et nouvelle session." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Utilisez le mode de vérification demandé par le compte avant l’expiration du défi ou utilisez un code de récupération enregistré. <a class="workflow-map-full" href="/screenshots/mobile-two-factor-signin-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-two-factor-signin-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-two-factor-signin-workflow-map-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Avant de commencer

- Commencez depuis **Vous revoilà** et connectez-vous avec votre mot de passe, Google, GitHub ou Apple pour le compte voulu.
- Pour l’authentification à deux facteurs par e-mail, ouvrez la boîte de réception du compte dosya et utilisez le dernier message dont l’objet commence par le code à six chiffres.
- Avec une application d’authentification, utilisez le code actuel à six chiffres pour `dosya.dev`.
- Si aucun mode n’est disponible, trouvez un code de récupération inutilisé, enregistré à l’activation de l’authentification par application ou à la régénération des codes.

## Étapes

1. Attendez que l’écran **Authentification à deux facteurs** s’affiche.
2. Lisez son sous-titre. Avec l’e-mail, il affiche **Saisissez le code envoyé par e-mail** ; avec une application d’authentification, **Saisissez le code de votre application d’authentification**.
3. Saisissez les six chiffres dans **Code**, puis appuyez sur **Vérifier**. Les codes de l’application d’authentification changent toutes les 30 secondes ; dosya accepte ceux de l’intervalle actuel, du précédent et du suivant pour compenser le décalage de l’horloge.
4. Pour utiliser la récupération du compte, appuyez sur **Utiliser un code de récupération**. Le champ devient **Code de récupération** et l’action secondaire devient **Code d’authentification**.
5. Saisissez un code de récupération enregistré. Les codes générés contiennent huit caractères au format `XXXX-XXXX`, mais les espaces et le trait d’union sont ignorés lors de la vérification.
6. Appuyez une seule fois sur **Vérifier**. Un facteur valide est consommé et l’application ouvre les onglets de la session connectée.
7. Accédez à **Paramètres**, appuyez sur la carte d’identité, ouvrez **Sessions** et recherchez la nouvelle ligne marquée **Cet appareil**. Cette ligne confirme que le second facteur a été validé et qu’une session mobile a été créée.

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="Écran d’identité du profil dosya permettant de confirmer le compte utilisé après un défi mobile d’authentification à deux facteurs." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Après la vérification, confirmez l’adresse e-mail du compte avant d’utiliser la session nouvellement créée. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

L’écran de vérification se ferme uniquement après l’acceptation du facteur par le serveur. dosya stocke un jeton d’accès mobile valable une heure ainsi qu’un identifiant de renouvellement pouvant être renouvelé pendant 60 jours au maximum, affiche le compte voulu et répertorie le téléphone dans **Sessions**.

## Limites et effets irréversibles

- Pendant un défi en cours, chaque valeur non vide envoyée consomme l’une des cinq tentatives. Le message indique le nombre de tentatives restantes.
- Après l’atteinte de la limite, dosya renvoie **Too many attempts. Please log in again.** Une nouvelle connexion avec le mot de passe ou le fournisseur est nécessaire.
- Le défi expire cinq minutes après le premier facteur. L’écran mobile d’authentification à deux facteurs ne comporte aucun bouton de renvoi ; recommencez la connexion pour créer un nouveau défi et recevoir un nouveau code par e-mail.
- Une valeur d’authentification acceptée pour une action protégée ne peut pas être réutilisée pendant le même intervalle.
- Un code de récupération ne peut être utilisé qu’une seule fois. Deux demandes simultanées utilisant le même code enregistré ne peuvent pas toutes les deux aboutir.
- L’activation de TOTP crée dix codes de récupération. Le nombre actuel est visible dans **Paramètres → Sécurité** ; leur régénération invalide l’ensemble précédent.

## Résolution des problèmes

**Le message est « Invalid code. 4 attempts remaining. »** Confirmez le mode demandé, utilisez l’e-mail le plus récent ou attendez que l’application d’authentification affiche un nouveau code. Ne continuez pas à essayer au hasard, car chaque rejet consomme une tentative.

**dosya indique « This challenge has expired. Please log in again. »** Revenez à **Vous revoilà**, répétez le premier facteur et terminez le nouveau défi dans les cinq minutes.

**Vous voyez « This challenge has already been used. Please log in again. »** Le jeton a été consommé par une demande précédente réussie. Recommencez la connexion au lieu de renvoyer le contenu de l’écran.

**Un code d’authentification est rejeté juste après une autre connexion.** Le serveur n’accepte qu’une seule utilisation du code TOTP d’un même intervalle. Attendez que l’application affiche le code suivant à six chiffres.

**L’e-mail n’arrive pas.** Vérifiez les courriers indésirables et l’adresse du compte. Si la première étape affiche **Could not send verification email. Try again.**, recommencez toute la connexion plus tard ; aucun défi utilisable n’est enregistré lorsque l’envoi échoue.

## Guides associés

- [Se connecter à dosya sur mobile](/account/mobile-sign-in)
- [Configurer l’authentification à deux facteurs](/account/two-factor)
- [Consulter et révoquer les sessions](/account/sessions)
