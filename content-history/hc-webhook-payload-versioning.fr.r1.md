---
{
  "articleId": "hc-webhook-payload-versioning",
  "locale": "fr",
  "revision": 1,
  "title": "Gérer les versions des charges utiles webhook",
  "summary": "Validez l’enveloppe webhook actuelle sans version selon le type d’événement, distinguez version de fichier et de schéma, et acceptez les champs supplémentaires sans risque.",
  "category": "developers",
  "articleSlug": "webhook-payload-versioning",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Sources examinées localement le 2026-10-14 dans apps/api/src/lib/webhooks/emit.ts, apps/api/src/lib/webhooks/events.ts, apps/api/src/lib/webhooks/is-new-version-contract.unit.test.ts, apps/api/src/lib/webhooks/share-accessed-timestamp-contract.unit.test.ts, apps/api/src/pages/api/share/[token].ts, apps/api/src/pages/api/share/[token]/download.ts, apps/api/src/pages/api/share/[token]/download-all.ts, apps/api/src/pages/api/files/[id]/index.ts, apps/api/src/pages/api/folders/[id]/index.ts, apps/api/src/lib/s3/operations/delete-object.ts. La gestion des versions des charges utiles webhook n’a pas été testée en production. Cette révision attend sa publication.",
  "related": [
    "hc-rest-api-connect",
    "hc-webhook-deliveries"
  ],
  "keywords": [
    "versions des charges utiles webhook",
    "opérations pour développeurs",
    "aide dosya",
    "API de stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "952a7e2ac1afc1f6f1293c5d611309f2723f742d293f4292a0dfe4720f9bf62f"
}
---
L’enveloppe webhook dosya actuelle n’a pas de champ de version de schéma. Sa structure externe stable comprend `id`, `type`, `created`, `workspace_id` et `data`. Lors d’une importation, `data.version` est la version du fichier, pas du schéma.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/webhook-payload-versioning-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webhook-payload-versioning-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webhook-payload-versioning-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/webhook-payload-versioning-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/webhook-payload-versioning-help-workflow-2026-10-14.webp" alt="Quatre panneaux : validation de l’enveloppe actuelle sans version, traitement selon le type d’événement, distinction entre version de fichier et de schéma, et acceptation de champs supplémentaires." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Quatre panneaux : validation de l’enveloppe actuelle sans version, traitement selon le type d’événement, distinction entre version de fichier et de schéma, et acceptation de champs supplémentaires. <a class="workflow-map-full" href="/screenshots/webhook-payload-versioning-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webhook-payload-versioning-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webhook-payload-versioning-help-workflow-2026-10-14-dark.webp">Voir la capture en taille réelle</a>.</figcaption></figure>

## Étapes

1. Vérifiez la signature sur le corps brut, analysez le JSON et exigez à la racine : `id` de type chaîne, `type` pris en charge, `created` numérique, `workspace_id` de type chaîne et `data` de type objet.
2. N’acceptez que les types actuels `file.uploaded`, `file.deleted` et `share.accessed`. Placez durablement en quarantaine les entrées mal formées ou non prises en charge, sans deviner leur schéma. Joignez l’ID d’événement seulement si `id` à la racine est validé. Sinon, consignez un ID de trace généré par le récepteur.
3. Pour `file.uploaded`, validez `file_id`, `name`, `size` en octets, `folder_id` pouvant être nul, l’entier `version` et le booléen `is_new_version`. N’utilisez cette version que pour ordonner les révisions du fichier nommé.
4. Pour `file.deleted`, validez `file_id`, `name` et le booléen `permanent`. Une mise à la corbeille envoie `false`. Une suppression définitive de fichier ou de dossier envoie `true` pour chaque fichier effacé.
5. Pour `share.accessed`, exigez `share_id`, le champ sensible `token`, `accessed_at` et `access_type` égal à `view`, `download` ou `download_all`. Un `view` de lot peut avoir `file_id` et `folder_id` tous deux à `null`. Validez les identifiants permis par ce type d’accès, sans en exiger systématiquement un. N’écrivez pas le jeton dans les diagnostics.
6. Ignorez les champs supplémentaires inutiles au récepteur. Testez ensuite une propriété en plus et une propriété obligatoire absente. Le premier échantillon doit être traité. L’entrée mal formée doit être mise en quarantaine de façon visible, sans effet partiel.

Aucune version de schéma ne permet actuellement de choisir le traitement. Exiger `payload.version` rejette donc tous les événements dosya valides. Orientez le traitement selon `type` et isolez la validation par événement pour pouvoir ajouter un futur contrat délibérément.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Référence pour gérer les versions des charges utiles webhook : présentation de l’API REST dosya avec les liens Get API Key et View SDKs." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Référence pour gérer les versions des charges utiles webhook : présentation de l’API REST dosya avec les liens Get API Key et View SDKs. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Voir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

Les charges utiles actuelles passent la validation propre à leur type. Les propriétés ajoutées ne cassent pas le traitement et `data.version` reste un numéro de révision de fichier. Les événements mal formés donnent lieu à un refus visible, sans fuite du jeton de partage ni traitement partiel.

**Chaque charge utile signale une version inconnue.** Retirez l’exigence d’une version de schéma à la racine : l’implémentation actuelle n’émet aucun champ de ce type.

**Un nouveau champ entraîne un rejet.** Remplacez l’égalité stricte des objets par la validation des champs requis, en gardant les contrôles de type pour les champs utilisés par le récepteur.

## Guides associés

- [Démarrer avec l’API REST](/developers/rest-api-quickstart)
- [Examiner les envois de webhook](/developers/webhook-deliveries)
