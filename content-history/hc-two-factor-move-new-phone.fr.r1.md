---
{
  "articleId": "hc-two-factor-move-new-phone",
  "locale": "fr",
  "revision": 1,
  "title": "Transférer l’authentification à deux facteurs sur un nouveau téléphone",
  "summary": "Transférez l’authentification par application de dosya sur un nouveau téléphone sans perdre l’accès : gardez vos moyens de récupération, puis désactivez-la et réactivez-la en toute sécurité.",
  "category": "account",
  "articleSlug": "two-factor-move-new-phone",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérifié localement dans les sources apps/web/src/pages/profile/password.tsx, apps/api/src/pages/api/me/2fa/disable.ts et apps/api/src/pages/api/me/2fa/verify-totp.ts. Aucune modification de l’authentification à deux facteurs en production n’a été effectuée.",
  "related": [
    "hc-two-factor",
    "hc-two-factor-recovery"
  ],
  "keywords": [
    "deux facteurs transfert nouveau téléphone",
    "Gestion de l’authentification à deux facteurs",
    "Aide dosya",
    "stockage cloud sécurisé"
  ],
  "sourceRevision": 5,
  "sourceHash": "87828d2a15950116c7e019f8a2f8149e26c488e067e82aa8bf5956cc93288f20"
}
---
L’interface web n’a pas de bouton pour changer de téléphone. Désactivez l’authentification à deux facteurs, puis réactivez **Application d’authentification** pour remplacer le secret et les codes de récupération. Gardez l’ancien téléphone, la session ouverte et un code de récupération inutilisé jusqu’à la réussite de la configuration.

<figure class="help-screenshot"><a href="/screenshots/two-factor-move-new-phone-help-workflow-2026-10-14.webp"><img src="/screenshots/two-factor-move-new-phone-help-workflow-2026-10-14.webp" alt="Transfert 2FA : Disable, Current password, nouveau code QR, Verify and enable et nouveaux codes de récupération." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Le transfert supprime volontairement l’ancien secret et les anciens codes avant de configurer le nouveau téléphone et de tester une connexion distincte. <a href="/screenshots/two-factor-move-new-phone-help-workflow-2026-10-14.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Étapes

1. Connectez-vous depuis un navigateur de confiance. Vérifiez que vous connaissez le mot de passe du compte. Un compte utilisant uniquement OAuth doit d’abord passer par **Définir un mot de passe** : la désactivation exige un mot de passe.
2. Conservez un code de récupération inutilisé hors ligne. N’effacez pas encore l’ancien téléphone.
3. Dans **Profil → Mot de passe et 2FA**, sélectionnez **Désactiver**, renseignez **Mot de passe actuel**, puis choisissez **Désactiver la 2FA**. Si le mot de passe est erroné, **Mot de passe incorrect** s’affiche.
4. Notez les conséquences : la désactivation efface les secrets d’authentification actif et en attente, ainsi que tous les codes de récupération. Le compte n’a temporairement plus de second facteur.
5. Sélectionnez **Activer l’application d’authentification**, scannez le nouveau code QR sur le nouveau téléphone, saisissez un code à six chiffres récent, puis choisissez **Vérifier et activer**.
6. Enregistrez les 10 nouveaux codes. Vérifiez le badge **Application d’authentification** avant de vous déconnecter ou d’effacer l’ancien appareil.
7. Testez une connexion distincte avec le nouveau téléphone. La vérification à deux facteurs expire après 5 minutes et autorise 5 tentatives. Après des échecs répétés, recommencez la connexion.

<figure class="help-screenshot"><a href="/screenshots/two-factor-start-2026-10-10.webp"><img src="/screenshots/two-factor-start-2026-10-10.webp" alt="Écran Password and two-factor auth de dosya : Authenticator affiche Not enabled, avec le bouton vert Enable authenticator." width="1440" height="820" loading="lazy" decoding="async" /></a><figcaption>La capture montre la ligne de l’application d’authentification désactivée et la commande permettant de la configurer, sous la carte du mot de passe. <a href="/screenshots/two-factor-start-2026-10-10.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

La désactivation et la réactivation génèrent des avis de sécurité obligatoires. Si vous n’avez pas effectué l’une de ces actions, changez le mot de passe et vérifiez immédiatement les sessions.

## Résultat attendu

Seul le secret du nouveau téléphone génère des codes d’authentification acceptés. L’ancien secret et tous les anciens codes de récupération sont invalides. Les dix nouveaux codes permettent chacun de récupérer l’accès une seule fois lors d’une prochaine connexion.

## Guides associés

- [Configurer l’authentification à deux facteurs](/account/two-factor)
- [Utiliser les codes de récupération](/account/two-factor-recovery)
