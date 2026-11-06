---
{
  "articleId": "hc-s3-rotate-access-key-safely",
  "locale": "fr",
  "revision": 1,
  "title": "Renouvelez une clé d’accès S3 sans interruption",
  "summary": "Créez et activez une autre clé API autorisant S3, conservez son secret affiché une fois, migrez et testez chaque client, puis révoquez sans risque l’ancienne clé.",
  "category": "integrations",
  "articleSlug": "s3-rotate-access-key-safely",
  "status": "published",
  "lastReviewed": "2026-10-29",
  "verification": "Vérification locale le 14/10/2026 du guide « Renouvelez une clé d’accès S3 sans interruption » sur l’implémentation publiée. Sources : `apps/web/src/components/api-keys/api-keys-section.tsx`, `apps/api/src/pages/api/me/api-keys/s3-credentials.ts`, `apps/api/src/pages/api/me/api-keys/[id].ts`, `apps/web/src/lib/api-keys.ts`. La version de production reste desservie par `apps/web/src/router.tsx` et les gestionnaires API associés. Aucun comportement non publié n’est décrit. Correction ciblée sur le cache de révocation vérifiée le 22/10/2026 dans apps/api/src/pages/api/me/api-keys/[id].ts, apps/api/src/lib/api-key-auth.ts, apps/api/src/lib/kv-cache.ts et les tests ciblés de clés API et de cache. La date lastReviewed de l’article complet est inchangée. Aucun identifiant de production utilisé.",
  "related": [
    "hc-s3-connect",
    "hc-s3-troubleshoot"
  ],
  "keywords": [
    "s3 renouveler clé d’accès sans risque",
    "fiabilité de la connexion compatible S3",
    "aide dosya",
    "intégration de stockage cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "fe1360d800e7368e8ad7ca17083468f78fc2e3e40d9535bb27ba1ee5d52e808b"
}
---
Un identifiant S3 dépend d’une clé API dosya et ne peut pas être régénéré sur place. Pour une rotation sans risque, créez une autre clé API, activez une nouvelle paire S3, testez-la, migrez les clients, puis révoquez seulement l’ancienne ligne.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/s3-rotate-access-key-safely-help-workflow-2026-10-14.webp" data-light-href="/screenshots/s3-rotate-access-key-safely-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/s3-rotate-access-key-safely-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/s3-rotate-access-key-safely-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/s3-rotate-access-key-safely-help-workflow-2026-10-14.webp" alt="Processus en quatre étapes pour renouveler une clé S3 sans interruption : dupliquer les restrictions de l’ancienne clé API en gardant l’espace de travail, le dossier, la portée et les limites. Activer S3 sur le remplacement, le générer et garder l’identifiant d’accès et le secret affiché une fois. Migrer chaque client et vérifier une requête dans le périmètre. Révoquer l’ancienne clé après migration et vérifier le refus de son identifiant d’accès." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Ce schéma décrit le processus de renouvellement d’une clé S3 sans interruption : « Dupliquez les restrictions de l’ancienne clé API en gardant l’espace de travail, le dossier, la portée et les limites », puis « Activez S3 sur le remplacement, générez-le et gardez l’identifiant d’accès et le secret affiché une fois », « Migrez chaque client S3 et vérifiez une requête dans le périmètre » et enfin « Révoquez l’ancienne clé après migration et vérifiez le refus de son identifiant d’accès ». <a class="workflow-map-full" href="/screenshots/s3-rotate-access-key-safely-help-workflow-2026-10-14.webp" data-light-href="/screenshots/s3-rotate-access-key-safely-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/s3-rotate-access-key-safely-help-workflow-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Avant de commencer

Recensez tous les usages de l’ancien identifiant de clé d’accès. Notez la portée de la clé parente, S3, l’espace de travail ou l’ancrage de dossier, les plages IP, les horaires, l’expiration et les limites d’usage. **Dupliquer les paramètres** copie les restrictions visibles, mais laisse les limites d’usage vides et remet l’expiration à **N’expire jamais**.

Le nouveau secret S3 de 40 caractères s’affiche une seule fois. Stockez-le dans le gestionnaire de secrets du client, pas dans une commande, une capture ou un ticket.

## Étapes

1. Ouvrez **Profil → Clés API**, dépliez l’ancienne clé et choisissez **Dupliquer les paramètres**.
2. Nommez la nouvelle clé pour cette rotation, rétablissez les limites d’usage et l’expiration requises, gardez l’option **Passerelle S3** activée et choisissez **Générer la clé**.
3. Dépliez la nouvelle ligne, sélectionnez **Activer** et conservez les nouvelles valeurs **Identifiant de clé d’accès** et **Clé d’accès secrète**, ainsi que le point de terminaison et la région indiqués dans **Identifiants S3**.
4. Configurez un client de test avec la nouvelle paire et vérifiez une opération autorisée par sa portée sur l’espace de travail ou le préfixe voulu.
5. Remplacez l’ancienne paire dans chaque client de production. Redémarrez ou rechargez chacun si nécessaire et vérifiez que les requêtes réussies utilisent la nouvelle clé.
6. Sur la ligne de l’ancienne clé API, choisissez **Révoquer** et confirmez l’action irréversible. Avec des requêtes sans risque, vérifiez que l’ancien ID S3 est refusé avec **InvalidAccessKeyId**, en tenant compte du délai de cache ci-dessous.

<figure class="help-screenshot"><a href="/screenshots/developer-s3-overview-2026-10-13.webp"><img src="/screenshots/developer-s3-overview-2026-10-13.webp" alt="Référence pour renouveler une clé d’accès S3 sans interruption : présentation de l’accès dosya compatible S3." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Référence pour renouveler une clé d’accès S3 sans interruption : présentation de l’accès dosya compatible S3. <a href="/screenshots/developer-s3-overview-2026-10-13.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

Les nouvelles requêtes s’authentifient avec la paire de remplacement. Supprimer l’ancienne clé API lance l’invalidation de son cache API habituel et de celui de ses identifiants S3. Une autre instance de traitement isolée ou un cache en périphérie peut brièvement conserver l’autorisation après confirmation dans l’interface. Le cache API a une durée de vie de cinq minutes. Utilisez le remplacement testé et envoyez des requêtes sans risque avec l’ancienne paire jusqu’à son refus. Garder les deux paires actives jusqu’à la fin des tests évite l’interruption.

Si la nouvelle paire S3 ne s’active pas, vérifiez que le remplacement autorise S3, n’a pas expiré et est restreint à un espace de travail où le rôle permet S3. **S3 credentials already exist for this API key. Delete and recreate to regenerate.** confirme que le renouvellement du secret sur place n’est pas pris en charge.

## Guides associés

- [Connectez des outils compatibles S3](/integrations/s3-connect)
- [Dépannez l’accès S3](/troubleshooting/s3)