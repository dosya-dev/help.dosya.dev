---
{
  "articleId": "hc-share-review-download-events",
  "locale": "fr",
  "revision": 1,
  "title": "Examiner les téléchargements de fichiers d’un partage",
  "summary": "Filtrez les 25 dernières lignes pour les téléchargements, comparez le graphique de la période aux compteurs de Partagé, puis interprétez correctement ces preuves anonymes.",
  "category": "sharing",
  "articleSlug": "share-review-download-events",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Vérification locale des filtres, limites de route, compteurs de téléchargement, noms de lots et tests du dépôt : apps/web/src/pages/share-analytics.tsx ; apps/api/src/pages/api/shares/[id]/analytics.ts ; apps/api/src/lib/share/downloads.ts ; apps/api/src/lib/repo/repo-d1/shares.ts ; apps/api/src/lib/repo/contract/shares.contract.unit.test.ts. Aucun téléchargement de production examiné.",
  "related": [
    "hc-share-analytics",
    "hc-link-activity"
  ],
  "keywords": [
    "examiner les téléchargements d’un partage",
    "journal de téléchargement du partage",
    "activité de téléchargement",
    "partage de fichiers"
  ],
  "sourceRevision": 5,
  "sourceHash": "56a393f95bd154b3a02c941e26d566d7f5f27a37e5028b4fd6ded193287da5ae"
}
---
Le filtre **Téléchargements** affiche les téléchargements parmi les 25 dernières lignes d’accès d’un lien. Il ne filtre ni par fichier ni par destinataire. Aucune ligne ne nomme la personne qui a téléchargé.

<figure class="help-screenshot"><a href="/screenshots/share-review-download-events-help-workflow-2026-10-14.webp"><img src="/screenshots/share-review-download-events-help-workflow-2026-10-14.webp" alt="Processus de revue des téléchargements : total historique dans Partagé, graphique de période, filtre des 25 lignes récentes et champs anonymes." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Notez le compteur de la liste avant d’ouvrir les statistiques, puis lisez le graphique et les événements de téléchargement chargés selon leurs périmètres distincts. <a href="/screenshots/share-review-download-events-help-workflow-2026-10-14.webp">Agrandir la capture</a>.</figcaption></figure>

## Étapes

1. Dans l’application web, ouvrez **Partagé → Par moi** et repérez le lien exact. **Vues** affiche les vues cumulées, puis les téléchargements en dessous. Notez ce nombre avant d’ouvrir les statistiques. Un lot prend le nom de son premier fichier comme nom d’affichage : conservez URL ou identifiant du lien dans vos notes.
2. Vérifiez **Paramètres du lien → Téléchargements**. **Autorisé** autorise le téléchargement selon les règles actuelles ; **Lecture seule** retire cette action de l’interface du destinataire. Une URL expirée ou révoquée ne fournit aucun nouveau téléchargement, même si l’ancien statut est Autorisé.
3. Le détail statistique n’affiche ni total historique, ni limite maximale, ni `downloads_left`. Revenez à la ligne **Partagé** pour revérifier le total cumulé.
4. Dans **Accès au fil du temps**, choisissez **7 j**, **30 j** ou **90 j**. Les barres **Téléchargements** comptent les événements de cette période. Contrairement aux premières ouvertures, ils ne sont pas dédupliqués par visiteur. Le total peut différer de celui de la liste s’il existe des événements plus anciens.
5. Dans **Journal d’accès**, choisissez **Téléchargements**. Le navigateur ne filtre que les 25 dernières lignes reçues. Aucune requête serveur ne recherche tous les téléchargements et aucune commande ne passe à la page suivante. **Événements affichés : X sur Y** peut signaler des téléchargements anciens hors écran.
6. Lisez **Date**, **Événement**, **Visiteur**, **Pays** et **Appareil**. L’événement doit être **Téléchargé**. L’identifiant du visiteur est un préfixe de huit caractères du hachage IP non réversible, ou `unknown`. Le pays est le code fourni en périphérie, s’il existe. L’appareil vient du user-agent.
7. N’attribuez pas l’événement à une adresse e-mail invitée. Sur un partage restreint, **Invité → Vérifié** confirme les adresses ayant validé un code, mais le stockage du journal ne les relie pas aux événements. Aucun filtre ni rapport de téléchargement par destinataire n’est prévu.
8. Si **Téléchargements** ne laisse aucune ligne, distinguez « aucun dans les 25 lignes chargées » de « aucun depuis la création ». Comparez chronologie choisie et compteur dans **Partagé**. D’anciens téléchargements peuvent être hors de la page actuelle du journal.
9. Pour un téléchargement inattendu, comparez heure, contexte approximatif d’appareil et de pays, expiration, mot de passe, mode d’audience et règle **Autorisé** ou **Lecture seule**. Révoquez si tout accès futur doit cesser, sans oublier qu’aucune copie déjà téléchargée ne sera supprimée.

<figure class="help-screenshot"><a href="/screenshots/share-activity-overview-2026-10-12.webp"><img src="/screenshots/share-activity-overview-2026-10-12.webp" alt="Activité d’un lien : barres de téléchargement sur la période, règle Autorisé ou Lecture seule et lignes anonymes filtrées." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Le graphique date les téléchargements récents, le volet indique les règles et le tableau détaille seulement les événements chargés. <a href="/screenshots/share-activity-overview-2026-10-12.webp">Agrandir la capture</a>.</figcaption></figure>

## Accès et erreurs

Votre rôle d’espace de travail doit inclure **view_own_shares** pour vos liens ou **view_all_shares** pour ceux d’un autre créateur. Un membre limité à des dossiers ne consulte que les cibles de sa sous-arborescence. Les cibles masquées répondent comme les liens inconnus.

Si le chargement est impossible, la page affiche **Ce lien de partage est indisponible** et peut préciser **Share link not found**, **Associated resource not found**, **You don't have permission to view share links** ou **You don't have permission to view this share link**. Choisissez **Revenir aux liens partagés** pour rouvrir une ligne visible.

## Résultat attendu

Vous repérez les téléchargements visibles du partage et expliquez leur différence avec les barres de la période et le total cumulé de **Partagé**. La revue reste anonyme et peut être incomplète au-delà de 25 événements.

## Guides associés

- [Consulter les statistiques d’un lien de partage](/sharing/analytics)
- [Examiner un événement d’accès](/sharing/share-access-event)
- [Lire les nombres de visiteurs](/sharing/share-read-visitors)
- [Auditer un envoi sensible](/sharing/audit-delivery)