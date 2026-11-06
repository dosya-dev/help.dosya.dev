---
{
  "articleId": "hc-profile-settings",
  "locale": "fr",
  "revision": 1,
  "title": "Modifier votre profil et les paramètres du compte",
  "summary": "Accédez aux paramètres du profil dosya, modifiez votre identité, comprenez les comptes utilisant uniquement OAuth et les changements de sécurité qui déconnectent les appareils.",
  "category": "account",
  "articleSlug": "profile-settings",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification locale des sources : apps/web/src/pages/profile/index.tsx, apps/web/src/pages/profile/identity.tsx, apps/web/src/pages/profile/password.tsx, apps/api/src/pages/api/me/name.ts, apps/api/src/pages/api/me/avatar.ts, apps/api/src/lib/access/rest-scope.ts et apps/api/src/lib/auth-guards.ts. Aucune modification de profil en production. Le paragraphe sur la langue de l’interface a été vérifié le 2026-10-22 dans apps/web/src/pages/profile/appearance.tsx, apps/web/src/components/language-field.tsx et apps/web/src/components/language-menu.tsx.",
  "related": [
    "hc-two-factor",
    "hc-sessions",
    "hc-api-key"
  ],
  "keywords": [
    "profil",
    "modifier le nom",
    "modifier l’adresse e-mail",
    "photo de profil",
    "paramètres du compte",
    "notifications du compte",
    "stockage cloud sécurisé",
    "aide dosya"
  ],
  "sourceRevision": 6,
  "sourceHash": "b68351af4c99698942c81002dd6e377b92bedd4a8acfb63d4dcb415019e91aee"
}
---
Les paramètres du compte dosya sont répartis sur plusieurs pages de profil. Sur ordinateur, le volet gauche regroupe **Identité**, **Apparence**, **Mot de passe et 2FA**, **Clés API**, **Sessions**, **Notifications**, **Intégrations**, **Applications d’IA connectées**, l’appartenance aux espaces de travail, la confidentialité et la suppression du compte. Dans un navigateur sur téléphone, /profile présente ces mêmes destinations en liste. Les paramètres web utilisent la session connectée. Côté API, les clés sans restriction peuvent actuellement modifier le nom d’affichage via `PUT /api/me/name` et importer un avatar via `POST /api/me/avatar`. Les clés à portée restreinte ne le peuvent pas. Les parcours d’adresse e-mail, de mot de passe, de 2FA, de sessions, de confidentialité et de suppression appliquent chacun leurs propres contrôles exigeant une session authentifiée.

<figure class="help-screenshot"><a href="/screenshots/profile-settings-help-workflow-2026-10-14.webp"><img src="/screenshots/profile-settings-help-workflow-2026-10-14.webp" alt="Parcours en quatre étapes : menu Profile, avatar de moins de 2 Mo, commande Change email pour l’adresse e-mail et demande du mot de passe actuel." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Les cartes illustrent le parcours : ouvrez le profil, choisissez un avatar de petite taille, modifiez l’adresse e-mail et saisissez le mot de passe actuel. <a href="/screenshots/profile-settings-help-workflow-2026-10-14.webp">Ouvrez la capture en taille réelle</a>.</figcaption></figure>

## Étapes

1. Ouvrez **Profil → Identité** pour voir le nom, l’adresse e-mail et l’avatar du compte connecté, le mois d’adhésion et le nombre d’espaces de travail.
2. Modifiez le nom et sélectionnez **Enregistrer**. Un nom vide après retrait des espaces n’est pas envoyé. La confirmation affiche **Saved — Your name has been updated.**
3. Pour changer l’avatar, sélectionnez la photo. Le sélecteur du navigateur accepte PNG, JPEG, WebP et GIF. Au-delà de 2 Mo, le client refuse le fichier et affiche **File too large — Image must be under 2 MB**.
4. Traitez le changement d’adresse e-mail comme une opération de sécurité. Saisissez la nouvelle adresse, confirmez le mot de passe actuel, puis saisissez le code à six chiffres reçu à cette adresse. Il expire après 10 minutes et autorise 5 tentatives. Attendez 30 secondes entre deux demandes de code. L’ancienne adresse sert à la connexion jusqu’à confirmation. Les comptes utilisant uniquement OAuth doivent d’abord définir un mot de passe.
5. Utilisez **Mot de passe et 2FA** pour les mots de passe et seconds facteurs. Un compte créé uniquement via Google, GitHub ou Apple affiche **Non défini** et **Définir un mot de passe**. Définir un mot de passe ajoute la connexion par adresse e-mail et mot de passe.
6. Consultez **Sessions** après un changement de mot de passe. Ce changement préserve l’identifiant utilisé pour la demande et révoque immédiatement ceux des autres navigateurs et appareils mobiles.

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="Page Identity de dosya : champ Full name, bouton Save, adresse e-mail vérifiée, date d’adhésion du membre et nombre d’espaces de travail." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>La fiche d’identité affiche le nom enregistré au-dessus de l’adresse e-mail vérifiée, en lecture seule, et des détails d’adhésion. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Ouvrez la capture en taille réelle</a>.</figcaption></figure>

Choisissez la langue de l’interface dans **Profil → Apparence → Langue**. Ce choix est enregistré dans ce navigateur. La suppression du compte dispose d’une page dédiée aux actions à risque et ne relève pas d’une simple modification du profil.

## Résultat attendu

Chaque modification enregistrée actualise le profil et affiche une confirmation. L’identité est modifiée dans tous les espaces de travail. Les opérations de sécurité peuvent avertir le propriétaire du compte par e-mail et déconnecter les autres appareils. Changer l’avatar ou le nom d’affichage ne modifie ni les fichiers stockés ni les rôles dans les espaces de travail.

## Guides associés

- [Configurez l’authentification à deux facteurs](/account/two-factor)
- [Consultez les sessions actives](/account/sessions)
- [Créez une clé API](/developers/api-key)
