---
{
  "articleId": "hc-wordpress-site-limit",
  "locale": "fr",
  "revision": 1,
  "title": "Résolvez une erreur de limite de sites WordPress",
  "summary": "Résolvez le blocage lié à la limite de sites WordPress connectés : comptez les sites actifs, déconnectez le bon site inutilisé ou augmentez la capacité du forfait du compte.",
  "category": "integrations",
  "articleSlug": "wordpress-site-limit",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Sources examinées localement le 2026-10-14 : apps/api/src/lib/plans.ts, apps/api/src/lib/wp/repo.ts, apps/api/src/pages/api/wp/connect/authorize.ts, apps/web/src/pages/connect/wordpress.tsx, apps/web/src/pages/integrations/wordpress.tsx, apps/api/src/pages/api/wp/sites/[id]/disconnect.ts. Le comportement en production de « Résolvez une erreur de limite de sites WordPress » n’a pas été testé. Cette révision attend sa publication.",
  "related": [
    "hc-wordpress-connect",
    "hc-wordpress-backups"
  ],
  "keywords": [
    "limite de sites WordPress",
    "dépannage des sauvegardes WordPress",
    "aide dosya",
    "intégration au stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "53f466dc6924e7c972772098c0598637c06de65da20d6c734e57f819f552721f"
}
---
Une connexion WordPress occupe une place de site actif. La page d’autorisation vérifie le plafond du forfait dans une transaction : des validations simultanées ne peuvent pas le dépasser. Les sites déconnectés ne comptent plus, mais leurs sauvegardes stockées restent.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/wordpress-site-limit-help-workflow-2026-10-14.webp" data-light-href="/screenshots/wordpress-site-limit-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/wordpress-site-limit-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/wordpress-site-limit-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/wordpress-site-limit-help-workflow-2026-10-14.webp" alt="Quatre vues : comparaison du nombre de sites actifs au plafond du forfait, repérage d’un site inutilisé, déconnexion avec conservation des sauvegardes, puis confirmation d’une nouvelle connexion." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Quatre vues : comparaison du nombre de sites actifs au plafond du forfait, repérage d’un site inutilisé, déconnexion avec conservation des sauvegardes, puis confirmation d’une nouvelle connexion. <a class="workflow-map-full" href="/screenshots/wordpress-site-limit-help-workflow-2026-10-14.webp" data-light-href="/screenshots/wordpress-site-limit-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/wordpress-site-limit-help-workflow-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Étapes

1. Dans dosya, ouvrez **Intégrations → WordPress** et lisez la ligne du forfait au-dessus de **Vos sites WordPress**. Elle indique le nombre de sites actifs et le plafond fini. Business n’affiche aucun maximum chiffré.
2. Pour le diagnostic, utilisez les limites actuelles de sites WordPress actifs : Free 1, Starter 3, Plus 10, Pro 25 et Business illimité.
3. Repérez un site inutilisé par son URL, son état et sa dernière sauvegarde. Le tableau web affiche au plus 20 lignes et indique **Affichage de 20 sites sur N.** s’il en existe davantage. Ne prenez donc pas les sites visibles pour la totalité.
4. Pour en retirer un, ouvrez ses actions et choisissez **Déconnecter**. Confirmez le site nommé. Sa clé API est immédiatement révoquée, mais les sauvegardes et données de dossier existantes restent.
5. Sinon, changez le forfait du compte avant de retenter l’autorisation. Sur la page de connexion, un compte plein affiche **La limite de sites connectés de votre forfait est atteinte. Voir les forfaits pour connecter davantage de sites.**
6. Relancez **Connect to dosya** depuis l’installation WordPress voulue et autorisez-la une seule fois. Vérifiez que le nouveau site apparaît et que le compteur du forfait a augmenté de un.

Seul le navigateur connecté du propriétaire du compte peut autoriser la connexion. Les sessions d’emprunt d’identité sont refusées. Le point d’autorisation est aussi limité à 10 requêtes par 15 minutes et renvoie un délai d’attente si cette limite s’applique.

<figure class="help-screenshot"><a href="/screenshots/wordpress-integration-overview-2026-10-13.webp"><img src="/screenshots/wordpress-integration-overview-2026-10-13.webp" alt="Illustration de « Résolvez une erreur de limite de sites WordPress » : présentation du plug-in dosya." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Illustration de « Résolvez une erreur de limite de sites WordPress » : présentation du plug-in dosya. <a href="/screenshots/wordpress-integration-overview-2026-10-13.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

Le site voulu se connecte dans la limite des sites actifs autorisés. Une déconnexion libère une place sans effacer les sauvegardes antérieures. Une autorisation refusée pour dépassement ne crée ni clé de site utilisable ni connexion partielle.

## Guides associés

- [Connectez WordPress](/integrations/wordpress-connect)
- [Gérez les sauvegardes](/integrations/wordpress-backups)
