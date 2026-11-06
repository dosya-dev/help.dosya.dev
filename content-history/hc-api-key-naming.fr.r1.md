---
{
  "articleId": "hc-api-key-naming",
  "locale": "fr",
  "revision": 1,
  "title": "Nommer une clé API selon son responsable et son usage",
  "summary": "Donnez à la clé un nom recherchable de 64 caractères maximum indiquant le client et l’usage. Si ce nom doit changer, remplacez l’identifiant en toute sécurité.",
  "category": "developers",
  "articleSlug": "api-key-naming",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification locale le 15/10/2026 à partir de apps/web/src/components/api-keys/create-key-dialog.tsx, apps/web/src/components/api-keys/api-keys-section.tsx, apps/web/src/lib/api-keys.ts et apps/api/src/lib/api-key-limits.ts. Le processus réécrit de nommage et de remplacement reste à vérifier en production.",
  "related": [
    "hc-api-key",
    "hc-api-key-scopes"
  ],
  "keywords": [
    "nommage des clés API",
    "opérations des clés API",
    "aide dosya",
    "API de stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "b50f196712df3a7b903dab95e4fdf50bc4bd2be57b734fb95c94ea2fefd09774"
}
---
Le nom d’une clé API est un libellé recherchable stocké avec l’identifiant. dosya n’en extrait ni responsable, ni environnement, ni usage. Les doublons de noms sont autorisés.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-key-naming-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-key-naming-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-key-naming-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-key-naming-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-key-naming-help-workflow-2026-10-14.webp" alt="Quatre vues : choix d’une convention client-usage, saisie d’un nom de 64 caractères maximum, recherche de la ligne au secret masqué et remplacement de la clé si son nom ne convient plus." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Quatre vues : choix d’une convention client-usage, saisie d’un nom de 64 caractères maximum, recherche de la ligne au secret masqué et remplacement de la clé si son nom ne convient plus. <a class="workflow-map-full" href="/screenshots/api-key-naming-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-key-naming-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-key-naming-help-workflow-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Choisissez une convention utile

Dans **Profil → Clés API**, la boîte **Créer une clé API** demande **À quoi sert-elle ?** et suggère `e.g. rclone backup`. Adoptez par exemple `client-environment-owner` ou `client-purpose`, comme `rclone-prod-ops`. Cette convention relève de votre organisation : le serveur n’impose pas ce format.

## Étapes

1. Identifiez l’application unique, l’environnement et l’équipe ou la personne responsable de l’identifiant.
2. Composez un nom court avec les faits distinctifs, sans secret, données clients ni numéros de tickets temporaires.
3. Saisissez-le sous **À quoi sert-elle ?**, dans la limite de 64 caractères.
4. Terminez le choix des droits et restrictions, appuyez sur **Générer la clé** et enregistrez la valeur `dos_…` affichée une seule fois, séparément du nom.
5. Revenez au tableau des clés API et utilisez **Rechercher par nom ou préfixe** pour vérifier que la nouvelle ligne est identifiable sans ambiguïté.
6. Si le nom devient inexact, dupliquez les paramètres dans une nouvelle clé bien nommée, migrez le client, puis révoquez l’ancienne clé.

## Validation et identité

Les erreurs exactes de l’API sont `Name is required` et `Name must be 64 characters or less`. L’aide web indique **Un simple nom pour la reconnaître plus tard.** Un nom ne sert pas à l’authentification et n’a pas à être unique.

La liste affiche une empreinte masquée et permet de rechercher par nom ou préfixe enregistré. Les noms existants ne sont pas modifiables. Le remplacement crée un autre secret : attendez donc la mise à jour du client avant de révoquer l’ancienne clé.

Le compte peut contenir 20 clés API au plus, contre 3 pour le forfait gratuit. Les lignes expirées comptent jusqu’à leur suppression.

## Résultat attendu

Le nom et l’empreinte masquée permettent de reconnaître la ligne sans révéler l’identifiant. Un opérateur peut la rattacher à un seul client avant tout renouvellement ou toute révocation.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Référence « Nommer une clé API selon son responsable et son usage » : aperçu de l’API REST dosya et liens Get API Key et View SDKs." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Référence « Nommer une clé API selon son responsable et son usage » : aperçu de l’API REST dosya et liens Get API Key et View SDKs. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Guides associés

- [Créer une clé API](/developers/api-key)
- [Choisir les droits des clés](/developers/api-key-scopes)
