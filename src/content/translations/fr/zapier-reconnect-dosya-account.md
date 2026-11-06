---
{
  "articleId": "hc-zapier-reconnect-dosya-account",
  "locale": "fr",
  "revision": 1,
  "title": "Reconnecter dosya dans Zapier",
  "summary": "Reconnectez Zapier à dosya avec une clé API valide à accès total, sans ancrage de dossier. Vérifiez ensuite l’accès à l’espace de travail avant de relancer les automatisations en échec.",
  "category": "integrations",
  "articleSlug": "zapier-reconnect-dosya-account",
  "status": "published",
  "lastReviewed": "2026-10-29",
  "verification": "Sources examinées localement le 14/10/2026 : apps/zapier/src/authentication.js, apps/zapier/src/middleware.js, apps/zapier/src/dropdowns/workspace.js, apps/zapier/test/authentication.test.js. Le comportement en production de « Reconnecter dosya dans Zapier » n’a pas été testé. Cette révision attend sa publication.",
  "related": [
    "hc-zapier-connect",
    "hc-zapier-troubleshoot"
  ],
  "keywords": [
    "reconnecter le compte dosya dans Zapier",
    "détails de fiabilité des processus Zapier",
    "aide dosya",
    "intégration de stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "c14317b71252be8844c030ff980b2ae2f9ab8aafb5f6de39d939a960f7912426"
}
---
dosya convertit un `401` API en erreur Zapier exigeant une reconnexion. Il faut remplacer la clé API. Une clé de lecture, d’importation ou avec ancrage de dossier donne une connexion incomplète ou un échec quand le Zap s’abonne ou appelle REST.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/zapier-reconnect-dosya-account-help-workflow-2026-10-14.webp" data-light-href="/screenshots/zapier-reconnect-dosya-account-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/zapier-reconnect-dosya-account-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/zapier-reconnect-dosya-account-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/zapier-reconnect-dosya-account-help-workflow-2026-10-14.webp" alt="Quatre volets : recenser les Zaps concernés, créer une clé d’espace de travail à accès total sans ancrage, réussir le test de connexion et retester chaque Zap avant révocation." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Quatre volets : recenser les Zaps concernés, créer une clé d’espace de travail à accès total sans ancrage, réussir le test de connexion et retester chaque Zap avant révocation. <a class="workflow-map-full" href="/screenshots/zapier-reconnect-dosya-account-help-workflow-2026-10-14.webp" data-light-href="/screenshots/zapier-reconnect-dosya-account-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/zapier-reconnect-dosya-account-help-workflow-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Étapes

1. Ouvrez la connexion Zapier concernée et recensez les Zaps qui l’utilisent. Dans dosya, ouvrez `https://app.dosya.dev/profile/api` avec le compte prévu.
2. Créez une clé de portée **Accès total**. Ne choisissez pas d’ancrage de dossier : les identifiants avec ancrage fonctionnent uniquement avec WebDAV ou S3, alors que Zapier utilise l’API REST.
3. Pour limiter l’accès, restreignez la clé à l’espace de travail requis par les Zaps. Copiez le secret à sa création et stockez-le dans **dosya API key** de Zapier, pas dans une entrée de Zap.
4. Lancez le test de connexion. Une clé sans accès total signale **This key has « <scope> » scope… Create a full-scope key and reconnect.** Une clé avec ancrage demande une clé à accès total sans ancrage.
5. Retestez la liste d’espaces de travail de chaque déclencheur et une recherche en lecture seule avant d’activer les écritures. Une clé restreinte doit montrer l’espace de travail prévu et refuser les autres.
6. Quand tous les Zaps dépendants utilisent la nouvelle connexion, révoquez l’ancienne clé dans dosya. Surveillez ensuite le premier événement réel ou l’action contrôlée et conservez une trace de tout état autre qu’une réussite.

L’intégration nomme la connexion avec l’adresse e-mail dosya renvoyée par `/api/me`. Vérifiez le compte avec ce nom, puis la portée réelle via la liste des espaces de travail ou un refus dû à la restriction de clé.

<figure class="help-screenshot"><a href="/screenshots/zapier-integration-overview-2026-10-13.webp"><img src="/screenshots/zapier-integration-overview-2026-10-13.webp" alt="Référence pour « Reconnecter dosya dans Zapier » : présentation de l’intégration Zapier de dosya." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Référence pour « Reconnecter dosya dans Zapier » : présentation de l’intégration Zapier de dosya. <a href="/screenshots/zapier-integration-overview-2026-10-13.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

Zapier s’authentifie avec le compte dosya prévu et une clé à accès total, puis accède à l’espace de travail choisi. Les Zaps existants ont été retestés avant la révocation de l’ancienne clé, afin que la rotation d’identifiant ne bloque pas sans indication un webhook ou une écriture.

## Guides associés

- [Connecter dosya à Zapier](/integrations/zapier)
- [Résoudre les problèmes Zapier](/troubleshooting/zapier)
