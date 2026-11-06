---
{
  "articleId": "hc-api-key-expiry-rotation",
  "locale": "fr",
  "revision": 1,
  "title": "Remplacer une clé API avant son expiration",
  "summary": "Dupliquez les paramètres disponibles d’une clé qui expire, rétablissez limites et expiration, validez le remplacement, puis révoquez l’ancien secret sans interruption.",
  "category": "developers",
  "articleSlug": "api-key-expiry-rotation",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification locale le 15/10/2026 à partir de apps/web/src/components/api-keys/api-keys-section.tsx, apps/web/src/lib/api-keys.ts, apps/api/src/pages/api/me/api-keys/[id].ts, apps/api/src/lib/api-key-auth.ts, apps/api/src/lib/kv-cache.ts, apps/api/src/lib/kv-defer.ts, apps/api/src/lib/api-key-limits.ts et apps/api/src/lib/api-key-limits.unit.test.ts. En production : cette séquence de remplacement et révocation n’a pas encore été réexécutée.",
  "related": [
    "hc-rest-api-connect",
    "hc-webhook-deliveries"
  ],
  "keywords": [
    "expiration et rotation de clé API",
    "opérations développeur",
    "aide dosya",
    "API de stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "80059b088ef1cd2eb98391e645608c5b0d9887e9cf244a4b9cb94dd942a41135"
}
---
La rotation exige un chevauchement : créez et validez le remplacement pendant que la clé actuelle fonctionne, puis révoquez l’ancien identifiant une fois tous les clients migrés.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-key-expiry-rotation-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-key-expiry-rotation-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-key-expiry-rotation-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-key-expiry-rotation-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-key-expiry-rotation-help-workflow-2026-10-14.webp" alt="Quatre volets : dupliquer les paramètres, rétablir limites et expiration, déployer le nouveau secret et attendre cinq minutes avant de vérifier le refus de la clé révoquée." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Quatre volets : dupliquer les paramètres, rétablir limites et expiration, déployer le nouveau secret et attendre cinq minutes avant de vérifier le refus de la clé révoquée. <a class="workflow-map-full" href="/screenshots/api-key-expiry-rotation-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-key-expiry-rotation-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-key-expiry-rotation-help-workflow-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Avant la rotation

Ouvrez **Profil → Clés API** à `/profile/api` et développez la clé qui expire. L’interface indique **Expire _date_** pour une date future et signale les clés expirant sous 30 jours. Les clés expirées comptent toujours dans le plafond de 3 du forfait gratuit et le plafond absolu de 20.

Les clés ne se modifient pas. **Dupliquer les paramètres** ouvre un brouillon de remplacement, mais l’expiration est réglée sur **N’expire jamais** et les limites d’usage sont vides, car la route de liste ne les renvoie pas. Les secrets S3 ne sont pas copiés.

## Étapes

1. Recensez tous les clients de l’ancienne clé : protocole, espace de travail, périmètre de dossiers, restrictions d’IP ou d’horaires et plafonds d’usage notés hors de dosya.
2. Sélectionnez **Dupliquer les paramètres**, renommez la clé pour identifier la rotation, puis vérifiez **Restrictions et expiration** sans supposer que tous les champs ont été copiés.
3. Ressaisissez les limites de requêtes par minute, téléchargement par jour, taille de fichier et transferts simultanés. Choisissez explicitement **Expire dans 30 jours**, **Expire dans 90 jours** ou **N’expire jamais**.
4. Sélectionnez **Générer la clé**, copiez le secret `dos_…`, affiché une seule fois dans la boîte **La clé … est prête**, et créez séparément des identifiants S3 si le client utilise cette passerelle.
5. Déployez le remplacement un client à la fois et vérifiez une requête autorisée réelle ainsi que le périmètre attendu avant de retirer l’ancien secret.
6. Développez l’ancienne ligne, choisissez **Révoquer**, lisez l’avertissement d’irréversibilité, confirmez et vérifiez que l’ancien identifiant est refusé tandis que le nouveau fonctionne.

## Délais et récupération

L’authentification vérifie l’expiration au chargement d’une clé ; son cache dure 300 secondes. Traitez l’échéance affichée comme l’heure d’arrêt et anticipez la rotation, sans compter sur le cache pour prolonger l’accès. La révocation supprime définitivement la ligne et programme la suppression des entrées de cache REST et S3. Arrêtez l’ancien client, attendez jusqu’à cinq minutes pour le cache et vérifiez le refus avant de considérer l’ancien secret inutilisable partout.

Avec 3 clés sur un compte gratuit, supprimez une clé inutile ou passez à un forfait supérieur pour libérer de la place. Tous les forfaits plafonnent à 20 clés : à 20, il faut supprimer un identifiant confirmé inutilisé. Une mise à niveau ne relève pas ce plafond. Ne révoquez pas la clé active pour faire de la place sans solution de remplacement sûre.

## Résultat attendu

L’intégration fonctionne avec le nouveau secret et les restrictions rétablies. L’ancienne clé n’est plus utilisée et renvoie une erreur d’authentification après sa révocation irréversible.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Référence « Remplacer une clé API avant son expiration » : vue d’ensemble API REST dosya, liens Get API Key et View SDKs." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Référence « Remplacer une clé API avant son expiration » : vue d’ensemble de l’API REST dosya avec les liens **Get API Key** et **View SDKs**. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Guides associés

- [Démarrage rapide de l’API REST](/developers/rest-api-quickstart)
- [Examiner les envois de webhooks](/developers/webhook-deliveries)
