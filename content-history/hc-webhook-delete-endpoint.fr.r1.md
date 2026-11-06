---
{
  "articleId": "hc-webhook-delete-endpoint",
  "locale": "fr",
  "revision": 1,
  "title": "Supprimer un point de terminaison webhook inutilisé",
  "summary": "Exportez les preuves d’envoi nécessaires, supprimez le point de terminaison webhook choisi et tenez compte de l’effacement définitif de son historique et de ses reprises en attente.",
  "category": "developers",
  "articleSlug": "webhook-delete-endpoint",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Sources examinées localement le 2026-10-14 dans apps/web/src/pages/integrations/webhooks.tsx, apps/api/src/pages/api/webhooks/index.ts, apps/api/src/pages/api/webhooks/[id]/index.ts, apps/api/src/pages/api/internal/webhooks/retry.ts, apps/api/src/lib/webhooks/guard.ts, apps/api/src/lib/notifications/integrations.ts. La suppression d’un point de terminaison webhook inutilisé n’a pas été exécutée en production. Cette révision attend sa publication.",
  "related": [
    "hc-webhook-create",
    "hc-webhook-deliveries"
  ],
  "keywords": [
    "supprimer un point de terminaison webhook",
    "gestion des points de terminaison webhook",
    "aide dosya",
    "stockage cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "1e03ee7cbed1a2f8c4efa498a5174f6bd60a14e948a490f0c5e2b8a2c6a16bc5"
}
---
Supprimer un point de terminaison webhook efface son historique d’envoi et ses reprises en attente, et arrête les nouveaux événements. Exportez d’abord les preuves utiles : dosya n’offre aucune restauration.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/webhook-delete-endpoint-workflow-map-2026-10-14.webp" data-light-href="/screenshots/webhook-delete-endpoint-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/webhook-delete-endpoint-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/webhook-delete-endpoint-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/webhook-delete-endpoint-workflow-map-2026-10-14.webp" alt="Quatre panneaux : ouverture du bon point de terminaison webhook, export des preuves d’envoi utiles, lecture de l’avertissement de suppression irréversible et confirmation." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Quatre panneaux : ouverture du bon point de terminaison webhook, export des preuves d’envoi utiles, lecture de l’avertissement de suppression irréversible et confirmation. <a class="workflow-map-full" href="/screenshots/webhook-delete-endpoint-workflow-map-2026-10-14.webp" data-light-href="/screenshots/webhook-delete-endpoint-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/webhook-delete-endpoint-workflow-map-2026-10-14-dark.webp">Voir la capture en taille réelle</a>.</figcaption></figure>

## Étapes

1. Connectez-vous de façon interactive, choisissez l’espace de travail et ouvrez **Intégrations → Webhooks**. Votre rôle doit inclure `manage_settings`. La portée de la clé d’une requête API doit être **Accès total**.
2. Repérez le point de terminaison par son URL HTTPS complète, sa description, les badges des événements suivis et son état **Actif** ou **Désactivé**. Ne vous fiez pas à sa position : les plus récents sont listés en premier.
3. Ouvrez **Envois** et conservez les ID d’événement, codes de réponse, nombres de tentatives ou preuves d’échec nécessaires à votre audit. La suppression efface toutes les lignes d’envoi de ce point.
4. Sélectionnez **Supprimer** sur sa carte. Dans **Supprimer la notification HTTP**, vérifiez l’URL et lisez `Cette action est irréversible et son historique d’envoi sera perdu.`
5. Choisissez le bouton destructif **Supprimer**. L’API supprime ensemble les lignes d’envoi et le point de terminaison, empêchant la création d’événements futurs et la sélection de reprises. Elle ne peut pas annuler une tentative déjà sélectionnée ou lancée par une unité d’exécution : le récepteur peut encore recevoir une dernière requête en cours.
6. Vérifiez **Notification HTTP supprimée**, rechargez la page et ne produisez un événement suivi contrôlé que si c’est sans risque. Aucune nouvelle ligne d’envoi ne doit apparaître pour le point supprimé. Prévoyez la dernière requête en cours. La même URL peut aussi recevoir des requêtes si un autre point actif l’utilise.

Supprimer un point inutilisé peut libérer une place dans les limites : 16 par espace de travail, et trois au total pour un utilisateur du forfait gratuit sur tous ses espaces de travail. Les autres administrateurs reçoivent un avis dans l’application.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Référence pour supprimer un point de terminaison webhook inutilisé : présentation de l’API REST dosya avec les liens Get API Key et View SDKs." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Référence pour supprimer un point de terminaison webhook inutilisé : présentation de l’API REST dosya avec les liens Get API Key et View SDKs. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Voir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

La carte du point de terminaison et son historique d’envoi stocké disparaissent. dosya ne crée plus de lignes d’envoi pour ce point et ne sélectionne plus ses reprises. Une tentative déjà en cours peut toutefois encore atteindre le récepteur une fois.

**Suppression impossible** signifie que le point peut encore exister. Rechargez avant de réessayer pour qu’une réponse retardée ne vous fasse pas agir sur la mauvaise ligne.

**La commande est indisponible.** Vérifiez l’espace de travail choisi et demandez un rôle doté de `manage_settings`. Les rôles de propriétaire et d’administrateur ne sont pas les seuls valides : un rôle personnalisé peut aussi posséder ce droit.

## Guides associés

- [Créer un webhook](/developers/webhook-create)
- [Examiner les envois](/developers/webhook-deliveries)
