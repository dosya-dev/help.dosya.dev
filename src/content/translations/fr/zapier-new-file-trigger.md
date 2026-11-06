---
{
  "articleId": "hc-zapier-new-file-trigger",
  "locale": "fr",
  "revision": 1,
  "title": "Utiliser le déclencheur New File de dosya dans Zapier",
  "summary": "Configurez New File de dosya dans Zapier avec la clé et l’espace de travail requis, testez un échantillon actuel et excluez les importations de nouvelles versions.",
  "category": "integrations",
  "articleSlug": "zapier-new-file-trigger",
  "status": "published",
  "lastReviewed": "2026-10-29",
  "verification": "Sources examinées localement le 14/10/2026 : apps/zapier/src/authentication.js, apps/zapier/src/triggers/new-file.js, apps/zapier/src/lib/hooks.js, apps/zapier/src/lib/file-row.js, apps/zapier/test/acceptance.dedupe.test.js. Le comportement en production de « Utiliser le déclencheur New File de dosya dans Zapier » n’a pas été testé. Cette révision attend sa publication.",
  "related": [
    "hc-zapier-connect",
    "hc-n8n-connect"
  ],
  "keywords": [
    "déclencheur New File Zapier",
    "automatisation Zapier et n8n",
    "aide dosya",
    "intégration de stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "8d1b509642f8e3327b71d72f60230554c72d29506b298bd8d8a972265df4678e"
}
---
**New File** abonne un webhook de Zap à `file.uploaded` pour un espace de travail requis. Il ne renvoie que les fichiers réellement nouveaux. Une importation créant une version d’un fichier existant est volontairement ignorée.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/zapier-new-file-trigger-help-workflow-2026-10-14.webp" data-light-href="/screenshots/zapier-new-file-trigger-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/zapier-new-file-trigger-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/zapier-new-file-trigger-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/zapier-new-file-trigger-help-workflow-2026-10-14.webp" alt="Quatre volets : connecter une clé à accès total sans ancrage, créer le webhook d’espace de travail, importer un fichier réellement nouveau et vérifier les champs avant publication." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Quatre volets : connecter une clé à accès total sans ancrage, créer le webhook d’espace de travail, importer un fichier réellement nouveau et vérifier les champs avant publication. <a class="workflow-map-full" href="/screenshots/zapier-new-file-trigger-help-workflow-2026-10-14.webp" data-light-href="/screenshots/zapier-new-file-trigger-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/zapier-new-file-trigger-help-workflow-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Étapes

1. Créez une clé API dosya sur `https://app.dosya.dev/profile/api` avec la portée **Accès total**. N’ajoutez pas d’ancrage de dossier, refusé par REST. Restreignez la clé à un espace de travail si l’accès doit être limité.
2. Dans Zapier, ajoutez le déclencheur dosya **New File** et connectez cette clé. Le test de connexion appelle le point de terminaison de l’utilisateur actuel et refuse toute portée autre que `full` avant l’activation du Zap.
3. Choisissez **Workspace**. L’abonnement crée un point de terminaison webhook pour ce Zap et cet événement, nommé `Zapier (Zap <id>)` si Zapier fournit l’ID.
4. Importez un fichier nouveau non confidentiel dans cet espace de travail. N’écrasez pas un fichier existant : les envois avec `is_new_version: true` ne produisent aucun élément déclencheur.
5. Utilisez le test du déclencheur pour charger un échantillon. Il liste la racine, puis au plus 12 dossiers, jusqu’à trouver environ 25 lignes récentes. Un très grand espace de travail n’est volontairement pas parcouru en entier.
6. Confirmez **File ID**, **File name**, **Size in bytes**, **Folder ID** et **Version**, puis publiez le Zap. Désactivez-le correctement pour permettre à Zapier de supprimer le point de terminaison webhook enregistré.

Si le désabonnement signale **Cannot unsubscribe: no dosya webhook endpoint id was stored for this Zap**, l’application refuse de prétendre que le nettoyage a réussi. Corrigez la connexion obsolète pour ne pas conserver un point de terminaison qui consomme le quota de webhooks.

<figure class="help-screenshot"><a href="/screenshots/zapier-integration-overview-2026-10-13.webp"><img src="/screenshots/zapier-integration-overview-2026-10-13.webp" alt="Référence pour « Utiliser le déclencheur New File de dosya dans Zapier » : présentation de l’intégration Zapier de dosya." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Référence pour « Utiliser le déclencheur New File de dosya dans Zapier » : présentation de l’intégration Zapier de dosya. <a href="/screenshots/zapier-integration-overview-2026-10-13.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

Un fichier créé dans l’espace de travail choisi produit un élément déclencheur dont `id` et `file_id` contiennent son ID stable. Les nouvelles versions sont ignorées. Répéter l’envoi du même événement utilise le même `id`, ce qui permet à Zapier de le dédupliquer.

## Guides associés

- [Connecter Zapier](/integrations/zapier)
- [Connecter n8n](/integrations/n8n-connect)
