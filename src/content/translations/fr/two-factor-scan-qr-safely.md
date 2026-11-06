---
{
  "articleId": "hc-two-factor-scan-qr-safely",
  "locale": "fr",
  "revision": 1,
  "title": "Scanner le code QR de l’application d’authentification en toute sécurité",
  "summary": "Scannez localement le code QR d’authentification de dosya, protégez le secret partagé intégré et confirmez le code de configuration à six chiffres sans exposer vos identifiants.",
  "category": "account",
  "articleSlug": "two-factor-scan-qr-safely",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Code source vérifié localement à partir de apps/web/src/pages/profile/password.tsx et apps/api/src/lib/totp.ts. Aucune modification de la 2FA en production n’a été effectuée.",
  "related": [
    "hc-two-factor",
    "hc-two-factor-recovery"
  ],
  "keywords": [
    "scanner un code QR pour l’authentification à deux facteurs en toute sécurité",
    "opérations d’authentification à deux facteurs",
    "aide dosya",
    "stockage cloud sécurisé"
  ],
  "sourceRevision": 5,
  "sourceHash": "835ec83b5f986ff9e276672a69f87ebb3f6e2fd13d184c51f5a0585d4ea4e166"
}
---
Le code QR contient le même secret partagé brut que celui affiché ci-dessous. Toute personne qui copie l’une ou l’autre de ces valeurs peut générer vos futurs codes : traitez l’écran de configuration comme un mot de passe.

<figure class="help-screenshot"><a href="/screenshots/two-factor-scan-qr-safely-help-workflow-2026-10-14.webp"><img src="/screenshots/two-factor-scan-qr-safely-help-workflow-2026-10-14.webp" alt="Schéma de configuration sécurisée par QR avec « Enable authenticator », l’affichage local du QR, le scan contrôlé, « Verify and enable » et le stockage séparé du code." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Le parcours de configuration conserve le secret réutilisable du code QR sur des appareils contrôlés et exige un nouveau code à six chiffres avant l’activation. <a href="/screenshots/two-factor-scan-qr-safely-help-workflow-2026-10-14.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Étapes

1. Utilisez un appareil privé et ouvrez **Profil → Mot de passe et 2FA → Activer l’application d’authentification**.
2. dosya génère le code QR dans le navigateur à partir de l’URI otpauth ; il n’est pas envoyé à un service tiers de génération.
3. Scannez-le avec une application d’authentification que vous contrôlez. Si le scan échoue, saisissez manuellement le secret affiché.
4. Vérifiez que l’entrée indique **dosya.dev** et l’adresse e-mail de votre compte. L’URI spécifie SHA-1, 6 chiffres et 30 secondes.
5. N’envoyez pas le code QR ni le secret dans une conversation, par e-mail, dans une demande d’assistance ou dans une capture d’écran. Une image de code QR est un identifiant réutilisable, pas un code de connexion à usage unique.
6. Saisissez un nouveau code dans **Code à 6 chiffres** et sélectionnez **Vérifier et activer**. dosya accepte une fenêtre adjacente de 30 secondes de part et d’autre pour compenser le décalage de l’horloge.
7. Lorsque les codes de récupération s’affichent, conservez-les séparément et fermez la fenêtre modale avec **Terminer**.

<figure class="help-screenshot"><a href="/screenshots/two-factor-start-2026-10-10.webp"><img src="/screenshots/two-factor-start-2026-10-10.webp" alt="Paramètres 2FA avant configuration du QR, avec Authenticator « Not enabled » et « Enable authenticator » surligné en vert." width="1440" height="820" loading="lazy" decoding="async" /></a><figcaption>La vue Password and 2FA sélectionnée affiche Authenticator avec l’état « Not enabled » au-dessus du bouton vert d’activation. <a href="/screenshots/two-factor-start-2026-10-10.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

Si vous avez exposé le QR avant la confirmation, annulez et rouvrez la configuration pour générer un autre secret. Si l’exposition a eu lieu après l’activation, remplacez le facteur en le désactivant puis en le réactivant depuis un environnement contrôlé.

## Résultat attendu

L’application d’authentification génère des codes que dosya vérifie ; le code QR ne quitte jamais les appareils de configuration que vous contrôlez et la page des paramètres affiche le badge **Application d’authentification**. Scanner le QR sans utiliser **Vérifier et activer** n’active pas la 2FA.

## Guides associés

- [Configurer l’authentification à deux facteurs](/account/two-factor)
- [Utiliser la récupération à deux facteurs](/account/two-factor-recovery)
