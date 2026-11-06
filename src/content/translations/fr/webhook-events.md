---
{
  "articleId": "hc-webhook-events",
  "locale": "fr",
  "revision": 1,
  "title": "Choisir les événements suivis par un webhook",
  "summary": "Choisissez les événements d’importation ou de suppression de fichiers et d’accès au partage. Comprenez leurs données et testez les changements à traiter par le récepteur.",
  "category": "developers",
  "articleSlug": "webhook-events",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Sources examinées le 2026-10-14. Noms acceptés, libellés du sélecteur, champs des données, comportement des mises à jour et en-têtes d’envoi vérifiés dans apps/api/src/lib/webhooks/events.ts, apps/api/src/lib/webhooks/emit.ts, apps/api/src/lib/webhooks/is-new-version-contract.unit.test.ts, apps/api/src/lib/webhooks/share-accessed-timestamp-contract.unit.test.ts, apps/api/src/pages/api/share/[token].ts, apps/api/src/pages/api/share/[token]/download.ts, apps/api/src/pages/api/share/[token]/download-all.ts, apps/api/src/pages/api/webhooks/[id]/index.ts, apps/web/src/pages/integrations/webhooks.tsx, src/pages/developer/api.astro. Preuves du dépôt local uniquement. Aucune requête de production.",
  "related": [
    "hc-webhook-create",
    "hc-webhook-deliveries",
    "hc-webhook-signature"
  ],
  "keywords": [
    "événements de webhook",
    "webhook de fichier importé",
    "webhook de fichier supprimé",
    "webhook de partage consulté",
    "données de webhook"
  ],
  "sourceRevision": 6,
  "sourceHash": "6ca4d4fb060cbf874876c76d207a27b49971ada26fe65b07663be65020b020b2"
}
---
dosya peut envoyer à un point de terminaison des notifications pour trois types d’événements : `file.uploaded`, `file.deleted` et `share.accessed`. Ne suivez que les changements que le récepteur sait authentifier et traiter. La sélection filtre ses futures notifications ; elle ne rejoue pas l’activité antérieure à l’enregistrement de l’abonnement.

## Signification de chaque événement

| Événement | Déclenchement | Champs dans `data` |
| --- | --- | --- |
| `file.uploaded` | Fin de l’importation d’un nouveau fichier ou du remplacement d’un fichier existant par une nouvelle version, y compris via l’application web, le CLI, WebDAV, SFTP ou la passerelle S3. | `file_id`, `name`, `size` en octets, `folder_id` nullable, `version` numérique et `is_new_version` |
| `file.deleted` | Mise à la corbeille ou effacement définitif d’un fichier. Supprimer un dossier produit un événement par fichier descendant concerné. | `file_id`, `name` et `permanent` booléen |
| `share.accessed` | Consultation d’un partage public, téléchargement d’un fichier partagé ou de l’archive d’un dossier partagé. | `share_id`, `token`, `access_type`, `accessed_at` et `file_id` ou `folder_id`, selon le cas |

Traitez `file.uploaded` comme « nouveau fichier » et « nouvelle version ». Distinguez les cas selon `data.is_new_version`, sans le déduire du nom de l’événement. Pour une suppression, `permanent: false` signifie une mise à la corbeille ; `permanent: true`, un effacement définitif sans restauration possible. L’accès au partage utilise des valeurs de `access_type` comme `view`, `download` et `download_all`. Une consultation peut désigner un fichier, un dossier ou un lot.

Chaque message possède aussi, au premier niveau, le champ `id` de l’événement, `type`, l’heure `created` en secondes Unix, `workspace_id` et `data`. Les en-têtes reprennent l’ID d’événement dans `X-Dosya-Event-Id` et le nom choisi dans `X-Dosya-Event-Type`. Utilisez le champ `id` de premier niveau comme clé de déduplication durable.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/webhook-events-workflow-map-2026-10-14.webp" data-light-href="/screenshots/webhook-events-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/webhook-events-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/webhook-events-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/webhook-events-workflow-map-2026-10-14.webp" alt="Schéma de choix des événements de webhook dosya et de validation d’un exemple de données pour chaque événement suivi." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Associez chaque tâche en aval à un événement documenté, puis testez des données représentatives avant d’activer les effets en production. <a class="workflow-map-full" href="/screenshots/webhook-events-workflow-map-2026-10-14.webp" data-light-href="/screenshots/webhook-events-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/webhook-events-workflow-map-2026-10-14-dark.webp">Voir la capture en taille réelle</a>.</figcaption></figure>

## Étapes

1. Ouvrez [Intégrations → Webhooks](https://app.dosya.dev/integrations/webhooks) avec l’espace de travail du point de terminaison actif.
2. Repérez l’URL du point de terminaison et sélectionnez **Modifier**.
3. Sous **Événements**, cochez **Fichier importé**, **Fichier supprimé** ou **Partage consulté**. Gardez au moins un choix, sinon le formulaire affiche `Select at least one event type.`
4. Vérifiez **URL du point d’accès**, **Description** et **Actif** dans la boîte de dialogue, puis sélectionnez **Enregistrer**.
5. Vérifiez que la carte affiche les noms d’événements voulus sous forme de badges.

Administrer les webhooks exige d’être membre de l’espace de travail avec le droit `manage_settings`. La portée d’un identifiant REST doit être **Accès total** pour administrer les points de terminaison. Si l’API reçoit un nom non pris en charge, elle répond `unknown event type: VALUE`. Une liste vide renvoie `events must be a non-empty array`.

L’équivalent REST est `PATCH /api/webhooks/{endpoint_id}`. Envoyez la liste complète de remplacement : `events` décrit l’abonnement enregistré du point de terminaison, pas un élément à ajouter à la liste actuelle :

```bash
curl --fail-with-body --silent --show-error --request PATCH \
  "https://api.dosya.dev/api/webhooks/$DOSYA_WEBHOOK_ID" \
  -H "Authorization: Bearer $DOSYA_API_KEY" \
  -H 'Content-Type: application/json' \
  --data-binary '{"events":["file.uploaded","file.deleted"]}'
```

N’utilisez pas `share.created`, `folder.created` ou `member.joined` : l’API actuelle n’accepte pas ces types d’événements de webhook.

## Vérifiez l’abonnement par des actions réelles

**Envoyer un événement de test** envoie toujours des données synthétiques `file.uploaded` avec `data.test: true`, même si seul un autre événement est suivi. Vérifiez ainsi l’accès à l’URL et le traitement des signatures, puis faites une action réelle sans risque pour chaque type choisi :

- Importez un petit fichier jetable et vérifiez `is_new_version: false`.
- Importez une nouvelle version de ce fichier et vérifiez `is_new_version: true` avec un numéro de version supérieur.
- Mettez le fichier test à la corbeille et vérifiez `permanent: false`. Ne l’effacez définitivement que si les données de test sont jetables.
- Ouvrez un partage de test, puis téléchargez-le, et vérifiez que le récepteur distingue `view` de `download`.

Ouvrez **Envois** sur la carte et rapprochez `event_type`, l’heure de création, l’état et l’ID d’événement du journal du récepteur. Celui-ci doit authentifier le corps brut, conserver l’ID d’événement et renvoyer 2xx seulement après acceptation durable. Recevoir un événement deux fois ne doit pas répéter un effet externe.

<figure class="help-screenshot"><a href="/screenshots/zapier-setup-2026-10-10.webp"><img src="/screenshots/zapier-setup-2026-10-10.webp" alt="Page de configuration dosya pour Zapier, distincte du sélecteur d’événements des webhooks personnalisés sous Intégrations et Webhooks." width="1160" height="800" loading="lazy" decoding="async" /></a><figcaption>La configuration Zapier gère ses identifiants et invitations. Choisissez les abonnements sortants personnalisés dans **Intégrations → Webhooks**. <a href="/screenshots/zapier-setup-2026-10-10.webp">Voir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

La carte ne liste que les événements nécessaires. Chaque action contrôlée dans le produit crée un envoi signé correspondant. Le récepteur enregistre une seule fois l’événement avec les champs documentés. Les types non sélectionnés ne créent pas d’envoi pour ce point de terminaison.

## Guides associés

- [Créer un point de terminaison webhook](/developers/webhook-create)
- [Examiner les tentatives d’envoi de webhook](/developers/webhook-deliveries)
- [Vérifier la signature du webhook](/developers/webhook-signatures)
