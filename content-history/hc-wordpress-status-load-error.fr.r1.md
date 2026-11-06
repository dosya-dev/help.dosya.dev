---
{
  "articleId": "hc-wordpress-status-load-error",
  "locale": "fr",
  "revision": 1,
  "title": "Dépannez l’état des sauvegardes WordPress qui ne se charge pas",
  "summary": "Distinguez l’échec de la liste des sites WordPress de celui des sauvegardes d’un site. Gardez les éléments utiles et réessayez sans déconnecter les sites sains.",
  "category": "integrations",
  "articleSlug": "wordpress-status-load-error",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Sources examinées localement le 2026-10-14 : apps/web/src/pages/integrations/wordpress.tsx, apps/api/src/pages/api/wp/sites/index.ts, apps/api/src/pages/api/wp/sites/[id]/backups.ts, apps/wordpress/src/Wp/Admin/ViewModel/ConnectCard.php. Le comportement en production de « Dépannez l’état des sauvegardes WordPress qui ne se charge pas » n’a pas été testé. Cette révision attend sa publication.",
  "related": [
    "hc-wordpress-connect",
    "hc-wordpress-backups"
  ],
  "keywords": [
    "erreur de chargement de l’état WordPress",
    "dépannage des sauvegardes WordPress",
    "aide dosya",
    "intégration au stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "982ad96605f6142742f5c2d0c2fe23b5f767fa41521176fd4a209e24d2265f19"
}
---
La page d’intégration WordPress demande d’abord les sites, puis la liste des sauvegardes de chaque site affiché. Un échec global et une ligne aux détails de sauvegarde inconnus ont donc des causes différentes et demandent des reprises distinctes.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/wordpress-status-load-error-help-workflow-2026-10-14.webp" data-light-href="/screenshots/wordpress-status-load-error-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/wordpress-status-load-error-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/wordpress-status-load-error-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/wordpress-status-load-error-help-workflow-2026-10-14.webp" alt="Quatre vues : relevé de l’alerte du compte, repérage d’une ligne de sauvegarde d’état inconnu, comparaison des éléments wp-admin et conservation d’une réponse en échec expurgée." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Quatre vues : relevé de l’alerte du compte, repérage d’une ligne de sauvegarde d’état inconnu, comparaison des éléments wp-admin et conservation d’une réponse en échec expurgée. <a class="workflow-map-full" href="/screenshots/wordpress-status-load-error-help-workflow-2026-10-14.webp" data-light-href="/screenshots/wordpress-status-load-error-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/wordpress-status-load-error-help-workflow-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Étapes

1. Connectez-vous, ouvrez **Intégrations → WordPress** et copiez l’alerte exacte. **Impossible de charger vos sites WordPress. Réessayez.** signifie que la requête de liste des sites a elle-même échoué.
2. Si le tableau se charge mais qu’une ligne affiche **Inconnu** ou des détails de stockage vides, notez l’identifiant et l’URL de ce site. La page transforme l’échec de sa requête de sauvegardes en ligne d’état inconnu et laisse les autres sites visibles.
3. Vérifiez que le navigateur est en ligne, puis rechargez une fois. Ne déconnectez pas un site pour actualiser son état : la déconnexion révoque son identifiant, elle ne recharge pas l’état.
4. Vérifiez si la session du compte a expiré. La route des sites renvoie **Sign in required** pour une session non connectée, **Site not found** pour un enregistrement absent et **You can only view your own sites** pour un autre propriétaire.
5. Comparez le même site dans wp-admin. L’onglet **dosya** indique si la clé locale est connectée, illisible ou révoquée. La liste **Backups** reste la source pour l’archive locale.
6. Si une seule ligne échoue encore, gardez le statut de la requête et le corps de sa réponse pour l’assistance. Si toutes échouent, gardez l’alerte globale, le compte, l’heure et le navigateur avant de vous reconnecter.

La page récupère les détails de sauvegarde des 20 premiers sites affichés seulement. **Affichage de 20 sites sur N.** signifie qu’il existe d’autres sites actifs, même si cette vue n’a pas demandé leurs lignes de sauvegarde.

<figure class="help-screenshot"><a href="/screenshots/wordpress-integration-overview-2026-10-13.webp"><img src="/screenshots/wordpress-integration-overview-2026-10-13.webp" alt="Illustration de « Dépannez l’état des sauvegardes WordPress qui ne se charge pas » : présentation du plug-in dosya." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Illustration de « Dépannez l’état des sauvegardes WordPress qui ne se charge pas » : présentation du plug-in dosya. <a href="/screenshots/wordpress-integration-overview-2026-10-13.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

La page réaffiche les sites actifs du compte et leurs derniers états de sauvegarde, ou les éléments recueillis identifient l’échec de la requête globale des sites ou de celle des sauvegardes d’un site. Aucune connexion saine n’est révoquée pour tenter une actualisation.

## Guides associés

- [Connectez WordPress](/integrations/wordpress-connect)
- [Gérez les sauvegardes](/integrations/wordpress-backups)
