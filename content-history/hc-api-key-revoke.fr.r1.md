---
{
  "articleId": "hc-api-key-revoke",
  "locale": "fr",
  "revision": 1,
  "title": "Révoquer et remplacer une clé API",
  "summary": "Identifiez la clé API par son nom et son préfixe, remplacez-la dans l’ordre adapté à l’incident, puis révoquez-la et vérifiez le refus de l’ancien secret.",
  "category": "developers",
  "articleSlug": "revoke-api-key",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Sources vérifiées localement le 14/10/2026 : apps/web/src/components/api-keys/api-keys-section.tsx, apps/web/src/components/api-keys/create-key-dialog.tsx, apps/api/src/pages/api/me/api-keys/[id].ts, apps/api/src/lib/api-key-limits.ts, apps/api/src/lib/api-key-auth.ts, apps/api/src/lib/kv-cache.ts, apps/api/src/lib/kv-defer.ts. Le comportement de « Révoquer et remplacer une clé API » n’a pas été testé en production. Cette révision attend sa publication.",
  "related": [
    "hc-api-key",
    "hc-api-key-scopes",
    "hc-suspicious-activity"
  ],
  "keywords": [
    "révoquer une clé API",
    "renouveler une clé",
    "remplacer un identifiant",
    "jeton compromis",
    "stockage cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "5a31bf75dcd441e7a00a5ba1a6d47d1884c4c4350cc4dc495d7a4d115b54c2ae"
}
---
Révoquer une clé API invalide cet identifiant sans modifier le mot de passe du compte, les sessions du navigateur ni les autres clés. Choisissez l’ordre de remplacement selon la priorité : continuité du service ou arrêt immédiat de l’accès.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/revoke-api-key-workflow-map-2026-10-14.webp" data-light-href="/screenshots/revoke-api-key-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/revoke-api-key-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/revoke-api-key-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/revoke-api-key-workflow-map-2026-10-14.webp" alt="Quatre vues : identification de la clé API, préparation de sa remplaçante, révocation irréversible et attente de cinq minutes avant de vérifier le refus." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Quatre vues : identification de la clé API, préparation de sa remplaçante, révocation irréversible et attente de cinq minutes avant de vérifier le refus. <a class="workflow-map-full" href="/screenshots/revoke-api-key-workflow-map-2026-10-14.webp" data-light-href="/screenshots/revoke-api-key-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/revoke-api-key-workflow-map-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Étapes

1. Ouvrez **Profil → Clés API**, recherchez le nom descriptif du client ou le préfixe visible `dos_····`, puis dépliez la ligne. Comparez **Autorisation**, **Protocoles**, **Périmètre d’accès**, **Créé**, **Expire** et **Dernière utilisation** avant d’agir.
2. Arrêtez le client ou la tâche planifiée utilisant la clé. Pour une clé hors WordPress, choisissez **Dupliquer les paramètres**, créez une remplaçante aux droits restreints, copiez le secret affiché une seule fois, mettez à jour le client et vérifiez une opération autorisée et une refusée avant de révoquer l’ancienne clé. Une ligne `wp_site` n’a pas d’action **Dupliquer les paramètres** : reconnectez le site via son plugin WordPress.
3. En cas de fuite présumée, évitez le chevauchement : révoquez d’abord la clé exposée, quitte à interrompre le service. La remplaçante peut utiliser **Read only**, **Importation uniquement** ou **Accès total**, des protocoles choisis, un espace de travail ou dossier, des plages IP, des horaires et une expiration.
4. Choisissez **Révoquer** sur la bonne ligne. Dans **Révoquer _name_ ?**, lisez `Anything still using it stops working immediately. This can't be undone.`, puis choisissez **Révoquer**. La commande supprime définitivement la ligne, mais une autorisation en cache peut subsister brièvement après la confirmation affichée.
5. Vérifiez **Clé révoquée** et `Anything still using them will be refused from now on.` dosya lance l’invalidation du cache de la clé API et du cache de toute clé d’accès S3 associée. Une autre instance de traitement isolée ou un cache en périphérie peut encore utiliser l’autorisation jusqu’à l’expiration de son entrée.
6. Envoyez des requêtes sans risque avec l’ancien secret jusqu’au refus d’authentification. Prévoyez jusqu’à cinq minutes pour le cache de clé API le plus long. Gardez l’ancien client arrêté durant ce délai, puis reprenez uniquement avec la remplaçante testée.

Un compte gratuit accepte trois clés API, avec un plafond absolu de 20 par utilisateur. Les clés ne sont pas modifiables après création. Révoquer une clé `wp_site` déconnecte aussi le site WordPress, car elle est son seul identifiant.

<figure class="help-screenshot"><a href="/screenshots/api-key-listed-2026-10-10.webp"><img src="/screenshots/api-key-listed-2026-10-10.webp" alt="Liste des clés API dosya avec leurs noms et commandes de gestion pour identifier la bonne clé à révoquer." width="1160" height="750" loading="lazy" decoding="async" /></a><figcaption>Choisissez des noms descriptifs pour révoquer la bonne clé d’un client compromis ou abandonné. <a href="/screenshots/api-key-listed-2026-10-10.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

L’ancienne ligne disparaît des **Clés API**, l’invalidation du cache démarre et le secret est refusé sous cinq minutes. Un remplacement ordinaire ne conserve que les restrictions copiées et passe le test de limite. En urgence, l’ancien client reste arrêté jusqu’à confirmation du refus.

**Révocation impossible** laisse le résultat incertain. Rechargez la liste : si la ligne reste, arrêtez le client et réessayez. Sinon, testez l’ancien secret plutôt que de créer des remplaçantes en doublon.

**Impossible de créer la remplaçante.** Supprimez une clé inutilisée ou passez à un forfait supérieur si dosya indique `The free plan allows 3 API keys. Delete one or upgrade for more.` Le refus global est `Maximum of 20 API keys reached`.

## Guides associés

- [Créer et gérer une clé API](/developers/api-key)
- [Choisir les droits de la clé](/developers/api-key-scopes)
- [Réagir à une activité suspecte](/account/suspicious-activity)
