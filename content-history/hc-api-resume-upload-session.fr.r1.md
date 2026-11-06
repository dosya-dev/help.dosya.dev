---
{
  "articleId": "hc-api-resume-upload-session",
  "locale": "fr",
  "revision": 1,
  "title": "Reprendre une importation API interrompue",
  "summary": "Reprenez l’importation API multipart à partir des numéros enregistrés, renvoyez les parties manquantes sans risque et ne finalisez qu’après réception de toutes les parties de 10 Mio attendues.",
  "category": "developers",
  "articleSlug": "api-resume-upload-session",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification locale le 15/10/2026 à partir de apps/api/src/pages/api/upload/init.ts, apps/api/src/pages/api/upload/[sessionId]/status.ts, apps/api/src/pages/api/upload/[sessionId]/part/[partNumber].ts, apps/api/src/pages/api/upload/[sessionId]/complete.ts, apps/api/src/lib/upload/session-id.ts, apps/api/src/lib/upload/stale-multiparts.ts, apps/api/src/pages/api/billing/cron.ts et apps/api/src/middleware.ts. Aucun essai en production.",
  "related": [
    "hc-api-upload-file",
    "hc-rest-api-connect"
  ],
  "keywords": [
    "reprise de session d’importation API",
    "sessions d’importation API REST",
    "aide dosya",
    "API de stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "777de161380dbd335869eb669a81f937c8acbe93b1faa7b2e882b985891e9179"
}
---
dosya choisit l’importation multipart au-delà de 50 Mio. Le client peut la demander pour un fichier plus petit non vide avec `force_multipart: true`. Les sessions multipart utilisent des parties de 10 Mio et reprennent par numéro de partie importée, sans décalage brut en octets.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-resume-upload-session-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-resume-upload-session-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-resume-upload-session-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-resume-upload-session-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-resume-upload-session-help-workflow-2026-10-14.webp" alt="Quatre volets du processus : lire l’état de session, importer les parties manquantes, accepter sans risque une partie répétée et finaliser après réception de toutes les parties attendues." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Le schéma présente la lecture de l’état de session, l’importation des parties manquantes, l’acceptation sans risque d’une partie répétée et la finalisation après réception de toutes les parties attendues. <a class="workflow-map-full" href="/screenshots/api-resume-upload-session-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-resume-upload-session-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-resume-upload-session-help-workflow-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Avant de commencer

- Gardez `session_id`, le fichier source, la valeur déclarée de `file_size` et tout hachage du contenu jusqu’à la finalisation réussie.
- Reprenez avec le même utilisateur dosya, dans le même espace de travail, avec la session d’origine et le fichier inchangé. L’identifiant peut être une clé API de remplacement autorisée : la clé d’initialisation n’est pas obligatoire.
- Une session en attente non démarrée peut être nettoyée après 10 minutes, et un transfert multipart retiré après 24 heures sans partie reçue. Le cycle multipart de sept jours du compartiment n’est qu’un filet de sécurité. Les lignes de session terminées ou en échec peuvent être supprimées après sept jours. Fiez-vous à l’état, sans garantie d’heure d’expiration.

## Étapes

1. Appelez `GET /api/upload/session_id/status`. Lisez `status`, `size_bytes`, `part_size`, `total_parts`, `bytes_uploaded`, `uploaded_parts`, `has_multipart` et `file_id` si la finalisation en a déjà produit un.
2. Si l’état indique déjà la fin et que `file_id` est présent, vérifiez ce fichier sans importer davantage. Pour une session active, calculez les entiers manquants de 1 à `total_parts`.
3. Commencez la lecture du fichier source local à `(partNumber - 1) × part_size` et envoyez uniquement chaque partie manquante à `PUT /api/upload/session_id/part/partNumber`. La dernière peut faire moins de 10 Mio.
4. Traitez une réponse réussie avec `already_uploaded: true` à une partie répétée comme une confirmation, pas un doublon. Relisez l’état après une panne de transport : le serveur peut avoir stocké la partie avant la coupure de connexion.
5. Envoyez `POST /api/upload/session_id/complete` seulement quand l’état liste toutes les parties attendues. S’il indique `Only N of M parts uploaded. Upload remaining parts before completing.`, recalculez les parties manquantes.
6. Exigez l’ID du fichier dans le reçu de finalisation, puis récupérez ses métadonnées et comparez la taille finale mesurée ou le hachage configuré. Ne supprimez la fiche locale de reprise qu’après cette vérification.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Vue développeur dosya : accès à l’API et aux SDK pour reprendre une importation API interrompue." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>La vue développeur donne accès à l’API et aux SDK cités dans « Reprendre une importation API interrompue ». <a href="/screenshots/developer-api-overview-2026-10-13.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

Tous les numéros attendus figurent dans l’état. La finalisation renvoie le reçu du fichier stocké et la lecture des métadonnées montre l’objet terminé. Renvoyer une partie enregistrée n’ajoute pas de seconde partie.

## Dépannage

**État absent ou expiré.** Ne démarrez une nouvelle session qu’après avoir confirmé que l’ancienne ne peut plus être reprise.

**Le fichier source local a changé.** Abandonnez la reprise. Les numéros enregistrés ne permettent pas de reprendre sans risque un fichier différent.

**Des parties manquent à la finalisation.** Fiez-vous à `uploaded_parts`, importez seulement les parties manquantes, puis finalisez à nouveau. Ne convertissez pas `bytes_uploaded` en reprise par décalage d’octets.

## Guides associés

- [Importer avec l’API](/developers/api-upload-file)
- [Démarrage rapide de l’API REST](/developers/rest-api-quickstart)
