---
{
  "articleId": "hc-ai-app-disconnect",
  "locale": "fr",
  "revision": 1,
  "title": "Déconnecter une application IA",
  "summary": "Révoquez une autorisation IA, vérifiez le refus après la minute de cache des jetons, puis sécurisez séparément les clés, les sessions ou les copies conservées.",
  "category": "integrations",
  "articleSlug": "disconnect-ai-app",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Code source examiné localement le 14/10/2026 dans apps/web/src/pages/profile/shared.tsx ; apps/web/src/pages/profile/index.tsx ; apps/web/src/pages/profile/ai-apps.tsx ; apps/web/src/pages/profile/ai-apps.test.tsx ; apps/api/src/pages/api/me/ai-connections/index.ts ; apps/api/src/pages/api/me/ai-connections/[id].ts ; apps/api/src/lib/oauth/connections.ts ; apps/api/src/lib/oauth/connections.unit.test.ts ; apps/api/src/lib/oauth/token-cache.ts ; apps/api/src/lib/oauth/token-cache.unit.test.ts et apps/api/src/lib/oauth/server.ts. Liste, révocation et cache d’une minute des jetons validés vérifiés dans le code et les tests du dépôt. Aucune autorisation de production révoquée.",
  "related": [
    "hc-ai-app-connect",
    "hc-sessions"
  ],
  "keywords": [
    "déconnecter une application IA",
    "révoquer l’accès d’une application",
    "applications connectées",
    "stockage cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "c54272846e7b04050cf6454deb2edd928e551d4909e424a1b55a048be2ecd0fd"
}
---
Déconnecter supprime une autorisation OAuth. Un jeton déjà validé par une instance de traitement isolée du serveur déjà active peut fonctionner encore 60 secondes. Après ce délai de cache, une nouvelle validation échoue. Cela ne ferme pas les sessions du navigateur, ne révoque pas les clés API, ne touche pas les autres lignes IA et n’efface pas les copies déjà sorties de dosya.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/disconnect-ai-app-workflow-map-2026-10-14.webp" data-light-href="/screenshots/disconnect-ai-app-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/disconnect-ai-app-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/disconnect-ai-app-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/disconnect-ai-app-workflow-map-2026-10-14.webp" alt="Schéma de révocation IA : identifier la ligne du client et de l’espace de travail, révoquer son autorisation et tester l’ancienne connexion." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Vérifiez l’application et l’espace de travail avant de sélectionner **Déconnecter**. Attendez ensuite l’expiration du cache de jetons validés avant le test d’accès final. <a class="workflow-map-full" href="/screenshots/disconnect-ai-app-workflow-map-2026-10-14.webp" data-light-href="/screenshots/disconnect-ai-app-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/disconnect-ai-app-workflow-map-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Avant de révoquer l’accès

- Demandez au client d’arrêter le travail en cours si une lecture incomplète risque de prêter à confusion. Un jeton déjà validé par cette instance de traitement isolée du serveur peut rester accepté au plus 60 secondes après révocation.
- Notez la ligne à retirer. La liste montre l’application, l’espace de travail, le délai depuis la connexion et les portées, de la connexion la plus récente à la plus ancienne.
- Sauvegardez ce dont vous avez besoin dans le client. dosya contrôle l’autorisation, pas l’historique de discussion, le cache local, les exports ou les copies de l’application.
- Ce réglage exige une session connectée interactive. Une clé API ou un jeton d’application connectée ne peut lister ni gérer les autres autorisations.

## Étapes

1. Ouvrez le menu du compte et sélectionnez **Profil**.
2. Dans la navigation du profil, choisissez **Applications d’IA connectées**. L’adresse directe est `/profile/ai-apps`.
3. Trouvez la ligne dont l’application et l’espace correspondent à la connexion à révoquer. Vérifiez les puces **Lire les fichiers** et, si présente, **Forfait et stockage** si plusieurs noms se ressemblent.
4. Sélectionnez **Déconnecter** sur cette ligne. Aucun second dialogue de confirmation n’apparaît : le clic révoque.
5. Attendez **Application déconnectée**. Le message nomme le client et confirme qu’il ne peut plus lire l’espace. La page recharge ensuite la liste.
6. Attendez au moins 60 secondes, puis revenez au client IA et réessayez une lecture sans risque. Il doit demander une nouvelle autorisation ou indiquer un accès indisponible.
7. Si le client utilise aussi une clé API dosya, ouvrez **Profil → Clés API** et traitez cet identifiant séparément. Examinez aussi **Sessions**, contrôle distinct du compte, si vous suspectez une connexion non autorisée.

<figure class="help-screenshot"><a href="/screenshots/api-key-restrictions-2026-10-10.webp"><img src="/screenshots/api-key-restrictions-2026-10-10.webp" alt="Restrictions de clé API distinguant les clés réutilisables d’une autorisation OAuth IA révoquée." width="582" height="867" loading="lazy" decoding="async" /></a><figcaption>Une déconnexion OAuth ne révoque pas les identifiants créés dans cette rubrique de clés API. Ne retirez une clé distincte que si le même client en utilise aussi une. <a href="/screenshots/api-key-restrictions-2026-10-10.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

La ligne choisie disparaît après actualisation, sans toucher les autres clients et espaces de travail. Le serveur a supprimé l’autorisation. Après expiration du cache de validation sous 60 secondes, les jetons déjà émis ne passent plus la validation. dosya consigne aussi un événement d’audit réussi `mcp_grant_revoked` pour cet espace.

La révocation est irréversible pour cette autorisation. Pour rétablir l’accès, lancez une nouvelle connexion dans le client IA et examinez une nouvelle demande de consentement. Vous pouvez changer l’accès facultatif, mais pas récupérer ni limiter les données déjà reçues par l’ancienne connexion.

## Si la déconnexion n’aboutit pas

- **Impossible de déconnecter le compte · Not found** indique une autorisation absente de la liste de l’utilisateur actuel, par exemple déjà retirée ou sur une page périmée. Rechargez avant d’agir sur une autre ligne.
- **Could not disconnect right now. Try again in a moment.** indique un échec du fournisseur lors de la récupération de la liste ou de la révocation. Considérez la ligne active jusqu’à une nouvelle tentative réussie et sa disparition.
- **Connected apps could not be loaded. Try again in a moment.** indique que dosya n’a pu obtenir la liste. La phrase de liste vide n’est volontairement pas affichée.
- **No AI apps are connected** n’apparaît qu’après un chargement réussi sans autorisation. L’adresse MCP est aussi affichée pour une future connexion.
- Si l’ancien client peut encore lire juste après la notification de réussite, attendez plus de 60 secondes et testez une nouvelle lecture. Un accès persistant suggère une autre ligne de connexion, une clé API distincte, du contenu déjà en cache ou un autre compte dosya.

## Guides associés

- [Connecter une application IA](/integrations/ai-app-connect)
- [Examiner les sessions](/account/sessions)
