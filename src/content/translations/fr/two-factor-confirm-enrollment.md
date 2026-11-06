---
{
  "articleId": "hc-two-factor-confirm-enrollment",
  "locale": "fr",
  "revision": 1,
  "title": "Confirmer l’activation de l’authentification à deux facteurs",
  "summary": "Confirmez l’activation de la 2FA dans dosya avec un code récent à six chiffres, vérifiez la fenêtre de validité acceptée et enregistrez les codes de récupération hors ligne.",
  "category": "account",
  "articleSlug": "two-factor-confirm-enrollment",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification de la source effectuée localement avec apps/web/src/pages/profile/password.tsx, apps/api/src/pages/api/me/2fa/verify-totp.ts, apps/api/src/lib/totp.ts et apps/api/src/lib/totp-consume.ts. Aucune modification de la 2FA en production n’a été effectuée. Correction ponctuelle de la source vérifiée le 23/10/2026 avec apps/api/src/pages/api/auth/reset-password.ts, apps/api/src/pages/api/me/password.ts, apps/api/src/lib/auth/credential-revocation.ts, apps/api/src/lib/kv-cache.ts, apps/web/src/pages/profile/sessions.tsx, apps/api/src/lib/totp.ts et src/pages/contact.astro. Réserves précisées sur la propagation du cache et conservation des identifiants liés à l’appelant, le cas échéant, conformément à la révocation web et aux instructions de contact après déconnexion, et distinction entre la fenêtre TOTP de trois étapes et la tolérance de décalage de l’horloge. La date de revue de l’article complet et les captures conservent leur périmètre d’origine. Aucune action sur un compte de production n’a été effectuée.",
  "related": [
    "hc-two-factor",
    "hc-two-factor-recovery"
  ],
  "keywords": [
    "confirmer l’activation de l’authentification à deux facteurs",
    "opérations d’authentification à deux facteurs",
    "aide dosya",
    "stockage cloud sécurisé"
  ],
  "sourceRevision": 6,
  "sourceHash": "824b8b7138fdc5ba808cecc28a294a483e13898be71d834991fe015e7258e12c"
}
---
Ouvrez **Activer l’application d’authentification** pour créer un secret en attente. La 2FA n’est active qu’après l’acceptation par dosya d’un code à six chiffres. Le secret devient actif et les codes de récupération sont créés en un seul lot d’opérations en base de données.

<figure class="help-screenshot"><a href="/screenshots/two-factor-confirm-enrollment-help-workflow-2026-10-14.webp"><img src="/screenshots/two-factor-confirm-enrollment-help-workflow-2026-10-14.webp" alt="Parcours d’activation de l’authentification, de Enable authenticator à la lecture du code QR, puis de Verify and enable aux dix codes de récupération." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>L’activation ne prend effet qu’après l’acceptation d’un code TOTP récent à six chiffres et l’affichage de l’écran Recovery codes. <a href="/screenshots/two-factor-confirm-enrollment-help-workflow-2026-10-14.webp">Ouvrir la capture d’écran en taille réelle</a>.</figcaption></figure>

## Étapes

1. Ouvrez **Profil → Mot de passe et 2FA → Activer l’application d’authentification**.
2. Scannez le code QR ou saisissez le secret affiché dans votre application d’authentification. La configuration utilise l’émetteur **dosya.dev**, six chiffres, SHA-1 et une période de 30 secondes.
3. Attendez un nouveau code si le code actuel est sur le point de changer, saisissez les six chiffres, puis sélectionnez **Vérifier et activer**.
4. dosya accepte l’intervalle de 30 secondes en cours ainsi que le précédent et le suivant. Ces trois intervalles couvrent 90 secondes ; cela ne signifie pas que le décalage de l’horloge peut être de 90 secondes. Une valeur non valide renvoie **Invalid code. Check your authenticator app and try again.**
5. Si la configuration n’a pas été démarrée ou si son secret en attente est absent, la réponse est **No TOTP secret found. Start setup first.**
6. Une fois l’activation réussie, enregistrez les 10 codes de récupération avec **Copier tout** ou **Télécharger**, puis sélectionnez **Terminer**.
7. Revenez à la ligne des paramètres et vérifiez le badge **Application d’authentification** ainsi que la mention **10 of 10 codes remaining**.

<figure class="help-screenshot"><a href="/screenshots/two-factor-start-2026-10-10.webp"><img src="/screenshots/two-factor-start-2026-10-10.webp" alt="Page du mot de passe et de l’authentification à deux facteurs, avec Password et 2FA sélectionnés, Authenticator indiqué comme Not enabled et un bouton Enable authenticator." width="1440" height="820" loading="lazy" decoding="async" /></a><figcaption>Les paramètres affichés indiquent que la méthode d’authentification est toujours désactivée et que le bouton permet de démarrer l’activation. <a href="/screenshots/two-factor-start-2026-10-10.webp">Ouvrir la capture d’écran en taille réelle</a>.</figcaption></figure>

L’intervalle de temps est marqué comme utilisé ; le même code ne peut pas servir immédiatement à finaliser une connexion. Fermer la boîte de dialogue avant la vérification laisse la 2FA inchangée.

## Résultat attendu

Le secret chiffré en attente devient le secret actif, la méthode devient TOTP et les hachages des dix codes de récupération à usage unique remplacent tout ensemble précédent. Une notification de sécurité obligatoire indique que la 2FA par application a été activée.

## Guides associés

- [Configurer l’authentification à deux facteurs](/account/two-factor)
- [Utiliser la récupération 2FA](/account/two-factor-recovery)
