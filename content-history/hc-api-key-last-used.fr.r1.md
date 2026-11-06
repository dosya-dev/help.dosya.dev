---
{
  "articleId": "hc-api-key-last-used",
  "locale": "fr",
  "revision": 1,
  "title": "Consulter la dernière utilisation d’une clé API dosya",
  "summary": "Utilisez Dernière utilisation comme indice approximatif d’activité, recoupez-le avec le client associé et ne révoquez la clé API qu’après avoir confirmé son inutilisation.",
  "category": "developers",
  "articleSlug": "api-key-last-used",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification locale le 15/10/2026 à partir de apps/web/src/components/api-keys/api-keys-section.tsx, apps/web/src/lib/api-keys.ts, apps/api/src/middleware.ts, apps/api/src/pages/webdav/[...path].ts, apps/api/src/pages/s3/[...path].ts, apps/api/src/lib/usage-throttle.ts et apps/api/src/lib/usage-throttle.unit.test.ts. Le délai réel d’affichage de Dernière utilisation reste à mesurer pour cette révision.",
  "related": [
    "hc-api-key",
    "hc-api-key-scopes"
  ],
  "keywords": [
    "dernière utilisation des clés API",
    "opérations des clés API",
    "aide dosya",
    "API de stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "7c97946f6aeb8e9c69e6097af6f57aaeffb802807d6c82ac915f5128ce3ba9a7"
}
---
La colonne **Dernière utilisation** aide à gérer les identifiants. Cet indice d’activité différé n’est ni un journal d’audit de chaque requête, ni la preuve qu’un client n’est plus utilisé.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-key-last-used-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-key-last-used-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-key-last-used-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-key-last-used-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-key-last-used-help-workflow-2026-10-14.webp" alt="Quatre vues : repérage de la clé exacte, ouverture de sa configuration, comparaison de l’indice approximatif Dernière utilisation avec les traces du client, puis révocation après une période sans activité." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Quatre vues : repérage de la clé exacte, ouverture de sa configuration, comparaison de l’indice approximatif Dernière utilisation avec les traces du client, puis révocation après une période sans activité. <a class="workflow-map-full" href="/screenshots/api-key-last-used-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-key-last-used-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-key-last-used-help-workflow-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Informations du tableau

Ouvrez **Profil → Clés API**. Colonnes : **Nom**, **Autorisation**, **Protocoles**, **Périmètre d’accès**, **Dernière utilisation**. Dépliez la ligne pour voir la création, l’expiration, les IP autorisées, les horaires et l’empreinte masquée de la clé.

`Never` signifie que le serveur n’a pas de valeur `last_used_at`. Le résumé marque la clé **inutilisée depuis 90 jours ou plus** si son dernier usage enregistré date de plus de 90 jours. Pour un identifiant jamais utilisé, il se base sur `created_at`.

## Étapes

1. Recherchez le nom ou le préfixe masqué de la clé et dépliez la bonne ligne, sans vous fier à un identifiant au nom proche.
2. Comparez **Autorisation**, **Protocoles**, **Périmètre d’accès**, **Créé**, **Expire** et les protections à l’inventaire des clients tenu par son responsable.
3. Lisez **Dernière utilisation** comme une date approximative et notez la présence éventuelle de l’indicateur d’inactivité de 90 jours.
4. Consultez les journaux de l’intégration et les **Statistiques** des clés API dosya pour les appels récents attendus, sans copier le secret dans les diagnostics.
5. Désactivez ou remplacez d’abord l’identifiant dans son client, puis observez une période sans activité adaptée aux tâches planifiées ou rares.
6. Choisissez **Révoquer** seulement après identification du responsable, acceptez l’avertissement d’irréversibilité et surveillez tout refus inattendu dans le client.

## Pourquoi la valeur peut tarder

REST, SFTP, WebDAV et S3 actualisent `last_used_at` en arrière-plan, sans garantie. SFTP passe par le middleware REST via sa requête de passerelle classifiée : son trafic accepté met donc à jour le même champ. Chaque instance de traitement isolée écrit au plus une fois par clé toutes les 15 minutes. Une requête peut réussir sans changement immédiat de la valeur affichée. Chaque instance a sa propre fenêtre d’écriture.

Pour un historique exact des requêtes, consultez les **Statistiques** ou les traces de l’application. Dernière utilisation aide à repérer les clés à examiner, sans prouver leur inactivité.

## Résultat attendu

Chaque clé signalée comme inactive ou inattendue a un responsable identifié et des traces côté client. Les lignes révoquées concernent uniquement des intégrations confirmées inactives ou déjà migrées vers un nouvel identifiant.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Référence « Dernière utilisation d’une clé API dosya » : aperçu de l’API REST dosya et liens Get API Key et View SDKs." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Référence « Dernière utilisation d’une clé API dosya » : aperçu de l’API REST dosya et liens Get API Key et View SDKs. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Guides associés

- [Créer une clé API](/developers/api-key)
- [Choisir les droits des clés](/developers/api-key-scopes)
