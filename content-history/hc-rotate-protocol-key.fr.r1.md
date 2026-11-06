---
{
  "articleId": "hc-rotate-protocol-key",
  "locale": "fr",
  "revision": 1,
  "title": "Renouveler un identifiant de protocole en toute sécurité",
  "summary": "Dupliquez les restrictions d’une clé de protocole, testez le nouveau secret sur l’interface prévue, migrez chaque client, puis révoquez l’ancienne clé en toute sécurité.",
  "category": "integrations",
  "articleSlug": "rotate-protocol-key",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revue locale le 2026-10-14 de « Renouveler un identifiant de protocole en toute sécurité » face à l’implémentation publiée : `apps/web/src/components/api-keys/api-keys-section.tsx`, `apps/web/src/components/api-keys/create-key-dialog.tsx`, `apps/web/src/lib/api-keys.ts`, `apps/api/src/pages/api/me/api-keys/[id].ts`. L’interface de production reste routée par `apps/web/src/router.tsx` et les gestionnaires API correspondants ; aucun comportement non publié n’est décrit. Correction ciblée du cache de révocation vérifiée dans les sources le 2026-10-22 : apps/api/src/pages/api/me/api-keys/[id].ts, apps/api/src/lib/api-key-auth.ts, apps/api/src/lib/kv-cache.ts et tests ciblés de clé API/cache. La date lastReviewed de l’article complet est inchangée ; aucun identifiant de production utilisé.",
  "related": [
    "hc-webdav-connect",
    "hc-api-key-protocols"
  ],
  "keywords": [
    "renouveler une clé de protocole",
    "processus des clients de protocole",
    "aide dosya",
    "stockage cloud"
  ],
  "sourceRevision": 7,
  "sourceHash": "4ad775b6aebc804d87d2796d7d8ade0afc2a386dfd52f26a2890d9063b0efad5"
}
---
Les clés API dosya ne sont pas modifiables. Le renouvellement utilise **Dupliquer les paramètres** pour créer une clé distincte, puis un test de protocole contrôlé, la migration des clients et l’action irréversible **Révoquer** sur l’ancienne ligne.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/rotate-protocol-key-workflow-map-2026-10-14.webp" data-light-href="/screenshots/rotate-protocol-key-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/rotate-protocol-key-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/rotate-protocol-key-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/rotate-protocol-key-workflow-map-2026-10-14.webp" alt="Processus en quatre étapes pour renouveler un identifiant : dupliquer l’ancienne clé après examen des restrictions en gardant les limites de protocole requises ; copier le nouveau secret avant fermeture et le garder dans le coffre du client ; migrer tous les clients puis retester une lecture ou écriture conforme à la portée ; révoquer l’ancienne clé après preuve de migration et confirmer son refus." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Ce schéma décrit le renouvellement sûr d’un identifiant de protocole : « Dupliquer l’ancienne clé après examen des restrictions, garder les limites de protocole requises », puis « Copier le nouveau secret avant fermeture et le stocker dans le coffre du client », « Migrer chaque client et retester une lecture ou écriture conforme à la portée », et enfin « Révoquer l’ancienne clé après preuve de migration et confirmer son refus ». <a class="workflow-map-full" href="/screenshots/rotate-protocol-key-workflow-map-2026-10-14.webp" data-light-href="/screenshots/rotate-protocol-key-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/rotate-protocol-key-workflow-map-2026-10-14-dark.webp">Voir la capture en taille réelle</a>.</figcaption></figure>

## Avant de commencer

Recensez chaque client utilisant l’ancienne clé. Repérez l’authentification par secret `dos_…` sur REST, WebDAV ou SFTP, ou par paire S3 distincte. La fenêtre de nouvelle clé peut conserver la portée, les protocoles, l’espace ou le dossier accessible, les plages IP et les horaires actifs. Les limites d’utilisation redeviennent vides et l’expiration revient à **N’expire jamais** : vérifiez-les manuellement.

Chaque secret de clé API est affiché une seule fois. S3 crée aussi un identifiant de clé d’accès `DOSYA…` de 21 caractères et un secret de 40 caractères également affiché une seule fois.

## Étapes

1. Ouvrez **Profil > Clés API**, développez l’ancienne ligne, notez ses restrictions visibles et **Dernière utilisation**, puis choisissez **Dupliquer les paramètres**.
2. Donnez un nom distinct à la nouvelle clé, vérifiez **Que peut-elle faire ?** et chaque élément sous **Restrictions et expiration**, puis sélectionnez **Générer la clé**.
3. Copiez le secret affiché une seule fois dans le stockage protégé d’identifiants du client. Pour S3, choisissez **Activer** sur la nouvelle ligne et gardez les deux valeurs de **Identifiants S3**.
4. Testez une lecture ou écriture autorisée avec l’espace, le dossier, le protocole, l’adresse et la plage horaire exacts prévus.
5. Mettez à jour chaque tâche planifiée et client interactif. Répétez le test avec le seul identifiant de remplacement configuré.
6. Ouvrez l’ancienne ligne, choisissez **Révoquer**, lisez **Tout outil utilisant encore cette clé cessera de fonctionner immédiatement. Cette action est irréversible.** et confirmez seulement après preuve complète de migration.

<figure class="help-screenshot"><a href="/screenshots/webdav-cyberduck-connection-2026-10-11.webp"><img src="/screenshots/webdav-cyberduck-connection-2026-10-11.webp" alt="Référence pour le renouvellement sûr d’un identifiant : connexion Cyberduck configurée pour le point de terminaison WebDAV dosya." width="1040" height="750" loading="lazy" decoding="async" /></a><figcaption>Référence pour le renouvellement sûr d’un identifiant : connexion Cyberduck configurée pour le point de terminaison WebDAV dosya. <a href="/screenshots/webdav-cyberduck-connection-2026-10-11.webp">Voir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

La nouvelle clé s’authentifie dans les mêmes limites prévues, tous les clients ont migré et l’ancienne clé API est supprimée. Sa suppression lance l’invalidation de son cache API et du cache d’identifiants S3 liés. Une autre instance de traitement isolée ou un cache en périphérie peut brièvement garder l’autorisation après la confirmation affichée. Le cache de clé API dure cinq minutes. Envoyez des requêtes sans risque avec l’ancien identifiant jusqu’au refus d’authentification, sans prendre le reçu de l’interface pour preuve.

Si l’action **Générer la clé** est refusée, le compte peut être au plafond : 20 clés en général, trois selon l’utilisation raisonnable du forfait gratuit. Ne révoquez une autre clé obsolète qu’après avoir vérifié qu’elle n’est plus utilisée.

## Guides associés

- [Se connecter avec WebDAV](/integrations/webdav)
- [Restreindre l’accès par protocole](/developers/api-key-protocols)
