---
{
  "articleId": "hc-two-factor-store-recovery-codes",
  "locale": "fr",
  "revision": 1,
  "title": "Conserver les codes de récupération de l’authentification à deux facteurs",
  "summary": "Conservez les dix codes de récupération dosya hors ligne. Découvrez leur usage unique et comment les régénérer si une copie risque d’être compromise ou perdue.",
  "category": "account",
  "articleSlug": "two-factor-store-recovery-codes",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Sources vérifiées localement : apps/web/src/pages/profile/password.tsx, apps/api/src/lib/recovery.ts et apps/api/src/pages/api/me/2fa/recovery-codes.ts. Aucune modification de l’authentification à deux facteurs n’a été effectuée en production.",
  "related": [
    "hc-two-factor",
    "hc-two-factor-recovery"
  ],
  "keywords": [
    "deux facteurs conserver codes de récupération",
    "Gestion de l’authentification à deux facteurs",
    "Aide dosya",
    "stockage cloud sécurisé"
  ],
  "sourceRevision": 5,
  "sourceHash": "ce4364fc5ed4891f6e14ff6129cac6ff1de4cadbad3b04e761a92132835916d3"
}
---
L’activation de l’application d’authentification affiche 10 codes au format XXXX-XXXX. dosya les renvoie en clair et stocke leurs empreintes de hachage. Chaque code ne permet qu’une seule connexion.

<figure class="help-screenshot"><a href="/screenshots/two-factor-store-recovery-codes-help-workflow-2026-10-14.webp"><img src="/screenshots/two-factor-store-recovery-codes-help-workflow-2026-10-14.webp" alt="Parcours de stockage des dix codes : Copy all ou Download pour les conserver, usage unique, puis Regenerate codes." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Ce parcours prévoit de conserver les codes ailleurs que sur le téléphone utilisé pour l’authentification et montre que leur régénération invalide tous les anciens codes. <a href="/screenshots/two-factor-store-recovery-codes-help-workflow-2026-10-14.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Étapes

1. Sur l’écran **Codes de récupération**, choisissez **Copier tout** pour les coller dans un gestionnaire de mots de passe fiable ou **Télécharger** pour obtenir le fichier dosya-recovery-codes.txt.
2. Conservez les codes hors du téléphone utilisé pour l’authentification. Une copie sur ce même appareil ne sert à rien s’il est perdu.
3. À la connexion, sélectionnez **Utiliser plutôt un code de récupération**, saisissez un code et choisissez **Utiliser un code de récupération**. La casse, les espaces et les traits d’union sont normalisés.
4. Après usage, le serveur marque ce code comme utilisé. La ligne des paramètres indique combien des dix codes initiaux restent disponibles.
5. Si une copie est compromise ou s’il reste trop peu de codes, choisissez **Régénérer les codes**. Saisissez le mot de passe actuel et sélectionnez **Régénérer**.
6. La régénération supprime tous les anciens codes avant d’en émettre dix nouveaux. L’avertissement **This invalidates your existing codes** est à prendre au pied de la lettre : l’invalidation est irréversible.
7. Si le compte n’a pas de mot de passe, définissez-en un d’abord. La commande de régénération est désactivée, car la confirmation par mot de passe est obligatoire.

<figure class="help-screenshot"><a href="/screenshots/two-factor-start-2026-10-10.webp"><img src="/screenshots/two-factor-start-2026-10-10.webp" alt="Écran du mot de passe et de l’authentification à deux facteurs avant activation : Authenticator affiche Not enabled, avec le bouton Enable authenticator." width="1440" height="820" loading="lazy" decoding="async" /></a><figcaption>La capture affiche Password, Two-factor authentication et la ligne Authenticator dans son état initial, avec la commande verte Enable authenticator. <a href="/screenshots/two-factor-start-2026-10-10.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

Sans mot de passe saisi, **Password required — Enter your current password to continue.** s’affiche. Un mot de passe erroné renvoie **Mot de passe incorrect**. Seule l’authentification à deux facteurs par application permet de régénérer les codes de récupération.

## Résultat attendu

Vous disposez d’une copie séparée et protégée des dix codes de récupération actuels et savez combien il en reste. Après régénération, aucun ancien code ne permet de se connecter. Une notification de sécurité obligatoire consigne ce remplacement.

## Guides associés

- [Configurer l’authentification à deux facteurs](/account/two-factor)
- [Utiliser les codes de récupération](/account/two-factor-recovery)
