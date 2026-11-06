---
{
  "articleId": "hc-automation-rotate-api-key",
  "locale": "fr",
  "revision": 1,
  "title": "Remplacer une clé API d’automatisation",
  "summary": "Remplacez l’identifiant d’une automatisation sans interruption, testez le nouveau secret et révoquez l’ancienne clé pour que les requêtes suivantes utilisent l’accès voulu.",
  "category": "integrations",
  "articleSlug": "automation-rotate-api-key",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Code source examiné localement le 14/10/2026 dans apps/web/src/components/api-keys/api-keys-section.tsx, apps/web/src/components/api-keys/create-key-dialog.tsx, apps/api/src/pages/api/me/api-keys/index.ts, apps/api/src/pages/api/me/api-keys/[id].ts, apps/api/src/lib/api-key-limits.ts. Le comportement de « Remplacer une clé API d’automatisation » n’a pas été testé en production. Révision en attente de publication. Correction vérifiée localement le 22/10/2026 dans apps/web/src/lib/api-keys.ts (emptyDraft et draftFromKey), apps/web/src/lib/api-keys.test.ts, apps/web/src/pages/profile/api.tsx et apps/web/src/pages/profile/shared.tsx. Navigation par Profil, limites dupliquées vides et valeur N’expire jamais confirmées. L’image historique du processus a été examinée visuellement ; ses limites sont décrites ci-dessous. Aucune requête en production.",
  "related": [
    "hc-zapier-connect",
    "hc-n8n-connect"
  ],
  "keywords": [
    "rotation de clé API d’automatisation",
    "automatisation Zapier et n8n",
    "aide dosya",
    "intégration de stockage cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "74f0fe8c37f3f05765dd83dcf0b6f95da7a92add1e03e4e9e1531e09949835f6"
}
---
Remplacez une clé API en gardant l’ancienne et la nouvelle actives juste le temps du test. Les clés dosya ne sont pas modifiables. Le secret `dos_…` complet n’est affiché qu’une fois : enregistrez-le directement dans le champ chiffré d’identifiant de l’automatisation.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/automation-rotate-api-key-help-workflow-2026-10-14.webp" data-light-href="/screenshots/automation-rotate-api-key-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/automation-rotate-api-key-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/automation-rotate-api-key-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/automation-rotate-api-key-help-workflow-2026-10-14.webp" alt="Ancien schéma de rotation en quatre étapes : entrée Settings et limites supposées copiées. Utilisez désormais Profil → Clés API. Dupliquer les paramètres laisse les limites d’usage vides et l’expiration sur N’expire jamais." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Cet ancien schéma utilise Settings et suppose les limites d’usage copiées. Suivez les étapes actuelles : ouvrez **Profil → Clés API**, puis rétablissez explicitement les limites et l’expiration après **Dupliquer les paramètres**. La dernière étape révoque toujours l’ancienne clé et vérifie le remplacement. <a class="workflow-map-full" href="/screenshots/automation-rotate-api-key-help-workflow-2026-10-14.webp" data-light-href="/screenshots/automation-rotate-api-key-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/automation-rotate-api-key-help-workflow-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Étapes

1. Ouvrez **Profil → Clés API**, développez la clé de l’automatisation et notez **Autorisation**, **Protocoles**, **Périmètre d’accès**, l’expiration, les IP autorisées et les horaires.
2. Choisissez **Dupliquer les paramètres** et donnez un nom distinct au remplacement. Vérifiez les droits, protocoles, périmètre, plages IP et horaires préremplis. Les limites d’usage sont vides et l’expiration est initialement réglée sur **N’expire jamais**. Ressaisissez les valeurs voulues avant de créer la clé. Réduisez l’accès si l’automatisation nécessite moins de droits.
3. Copiez la nouvelle clé dans la boîte **La clé … est prête** avant de fermer. dosya ne pourra plus révéler ce secret.
4. Remplacez l’identifiant dans Zapier, n8n ou le système appelant. Lancez une lecture ou importation conforme à la portée de la clé et confirmez sa réussite.
5. Revenez à la liste et comparez **Dernière utilisation**. Confirmez que la nouvelle clé a bien été utilisée pour le test, sans résultat en cache.
6. Développez l’ancienne ligne, choisissez **Révoquer**, confirmez la suppression irréversible et relancez la même automatisation pour prouver que seule la nouvelle clé fonctionne.

Une clé révoquée est refusée dès que son entrée de cache est effacée. L’interface confirme **Clé révoquée** et indique que tout outil l’utilisant encore sera refusé. Un compte gratuit peut avoir 3 clés, et tout compte est plafonné à 20. Révoquez donc une clé inutilisée si la création signale ce plafond. Révoquer une clé `wp_site` déconnecte aussi le site WordPress : remplacez ces identifiants via le processus de connexion du site.

## Résultat attendu

La nouvelle ligne porte les restrictions voulues et l’automatisation de production réussit avec son nouveau secret. Les requêtes utilisant l’ancienne clé reçoivent un refus d’authentification. Gardez le secret dans le stockage d’identifiants de l’automatisation, pas dans une note de tâche ni un journal d’exécution.

## Guides associés

- [Connecter Zapier](/integrations/zapier)
- [Connecter n8n](/integrations/n8n-connect)
