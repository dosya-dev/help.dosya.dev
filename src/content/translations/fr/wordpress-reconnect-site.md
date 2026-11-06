---
{
  "articleId": "hc-wordpress-reconnect-site",
  "locale": "fr",
  "revision": 1,
  "title": "Reconnectez un site WordPress déconnecté",
  "summary": "Reconnectez WordPress après révocation ou perte des clés locales. Gardez les sauvegardes cloud existantes et vérifiez en sécurité le nouveau chemin d’importation restreint.",
  "category": "integrations",
  "articleSlug": "wordpress-reconnect-site",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Sources examinées localement le 2026-10-14 : apps/wordpress/src/Wp/Admin/ViewModel/ConnectCard.php, apps/wordpress/src/Wp/Connector.php, apps/api/src/pages/api/wp/connect/authorize.ts, apps/api/src/pages/api/wp/connect/exchange.ts, apps/api/src/pages/api/wp/sites/[id]/disconnect.ts. Le comportement en production de « Reconnectez un site WordPress déconnecté » n’a pas été testé. Cette révision attend sa publication.",
  "related": [
    "hc-wordpress-connect",
    "hc-wordpress-backups"
  ],
  "keywords": [
    "reconnecter un site WordPress",
    "dépannage des sauvegardes WordPress",
    "aide dosya",
    "intégration au stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "d997d122569300700e23c20c9e33b5327f9fd51e85ccdc33fff178326f15d51e"
}
---
Une reconnexion est nécessaire si la clé de site enregistrée a été révoquée ou n’est plus déchiffrable après modification des clés de sécurité WordPress. Les sauvegardes dosya restent en sécurité, mais les importations sont suspendues jusqu’à une nouvelle autorisation complète.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/wordpress-reconnect-site-help-workflow-2026-10-14.webp" data-light-href="/screenshots/wordpress-reconnect-site-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/wordpress-reconnect-site-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/wordpress-reconnect-site-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/wordpress-reconnect-site-help-workflow-2026-10-14.webp" alt="Quatre vues : clé illisible ou révoquée, autorisation de Connect again, relevé du nouveau dossier du site et vérification de l’arrivée d’une sauvegarde manuelle dans dosya." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Quatre vues : clé illisible ou révoquée, autorisation de Connect again, relevé du nouveau dossier du site et vérification de l’arrivée d’une sauvegarde manuelle dans dosya. <a class="workflow-map-full" href="/screenshots/wordpress-reconnect-site-help-workflow-2026-10-14.webp" data-light-href="/screenshots/wordpress-reconnect-site-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/wordpress-reconnect-site-help-workflow-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Étapes

1. Ouvrez **dosya Backup → dosya** et identifiez l’état. **Connection to dosya lost** signifie que les clés de sécurité locales ont changé. **This site was disconnected from dosya.dev** signifie que la clé distante a été révoquée.
2. Notez l’ancien dossier, la dernière importation, la conservation et la protection si ces informations sont encore visibles. Ne supprimez pas d’anciens fichiers de sauvegarde pendant le rétablissement de l’accès.
3. Choisissez **Connect again**, connectez-vous au compte dosya voulu et sélectionnez le bon espace de travail sous **Enregistrer les sauvegardes dans l’espace de travail**.
4. Choisissez **Autoriser** une seule fois et revenez rapidement. Le code d’autorisation est à usage unique et expire au bout de 5 minutes. La demande WordPress en attente expire après 15 minutes.
5. Vérifiez la nouvelle carte **Connected to dosya**. Le processus crée un nouvel identifiant de site et peut créer un dossier avec un suffixe unique. Ne supposez donc pas qu’il rattache l’ancienne chaîne distante.
6. Lancez une sauvegarde manuelle et attendez **dosya · not verified** ou **dosya · verified**. Utilisez **Open in dosya ↗** pour confirmer le nouveau dossier avant de modifier l’ancienne copie conservée.

Si le navigateur affiche **This connect link expired or was already used. Start again.**, lancez une nouvelle autorisation depuis wp-admin. Ne réutilisez ni l’URL ni un code d’une autre session du navigateur.

<figure class="help-screenshot"><a href="/screenshots/wordpress-integration-overview-2026-10-13.webp"><img src="/screenshots/wordpress-integration-overview-2026-10-13.webp" alt="Illustration de « Reconnectez un site WordPress déconnecté » : présentation du plug-in dosya." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Illustration de « Reconnectez un site WordPress déconnecté » : présentation du plug-in dosya. <a href="/screenshots/wordpress-integration-overview-2026-10-13.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

Les importations reprennent avec un nouvel identifiant limité au dossier du site. Les sauvegardes déjà stockées dans dosya ne sont supprimées ni par la déconnexion ni par la reconnexion. La nouvelle connexion démarre avec sa propre sauvegarde complète actuelle.

## Guides associés

- [Connectez WordPress](/integrations/wordpress-connect)
- [Gérez les sauvegardes](/integrations/wordpress-backups)
