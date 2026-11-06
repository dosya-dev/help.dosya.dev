---
{
  "articleId": "hc-revoke-other-sessions",
  "locale": "fr",
  "revision": 1,
  "title": "Révoquer toutes les autres sessions",
  "summary": "Utilisez Révoquer toutes les autres sessions pour couper les accès web et mobiles des autres appareils tout en conservant l’identifiant de votre appareil actuel.",
  "category": "account",
  "articleSlug": "revoke-other-sessions",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification par examen des fichiers apps/web/src/pages/profile/sessions.tsx, apps/api/src/pages/api/me/sessions/index.ts, apps/api/src/lib/auth/credential-revocation.ts et packages/test-harness/tests/me-sessions.int.test.ts. Aucun compte de production, canal de notification ou fournisseur externe n’a été contacté. Correction ciblée du cache de révocation vérifiée le 23/10/2026 dans apps/api/src/pages/api/me/sessions/index.ts et apps/api/src/lib/kv-cache.ts : l’invalidation vide le cache de l’instance de traitement isolée actuelle et demande la suppression dans KV, mais une autre instance de traitement isolée déjà active ou un cache en périphérie peut brièvement conserver l’autorisation en cache. Vérifiez le refus d’une nouvelle requête sur un appareil de test après stabilisation de l’invalidation. La date de révision de l’article complet et les captures existantes conservent leur portée initiale. Aucune session de production n’a été révoquée.",
  "related": [
    "hc-profile-settings",
    "hc-sessions"
  ],
  "keywords": [
    "révoquer les autres sessions",
    "déconnecter les autres appareils",
    "sécurité du compte dosya",
    "stockage cloud sécurisé"
  ],
  "sourceRevision": 7,
  "sourceHash": "9f8a58ed07def494ace5ca2aee90ef93c8cb161c740bb8e37b380855998d7c67"
}
---
**Révoquer toutes les autres sessions** déconnecte toutes les autres sessions web et révoque tous les autres jetons de l’application mobile de votre compte. L’identifiant utilisé pour la requête reste actif. Effectuez donc cette action sur un appareil de confiance. Cette mesure de sécurité du compte ne dépend ni de l’espace de travail actif ni de votre rôle dans celui-ci.

La liste **Sessions actives** réunit les accès web et mobiles. Les lignes web peuvent afficher le type d’appareil, le navigateur, l’emplacement enregistré ou l’adresse IP et l’heure de connexion. Les lignes mobiles affichent **dosya.dev app** et leur dernière activité. Dans l’application web, la ligne actuelle porte le badge **Actuelle**.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/revoke-other-sessions-workflow-map-2026-10-14.webp" data-light-href="/screenshots/revoke-other-sessions-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/revoke-other-sessions-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/revoke-other-sessions-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/revoke-other-sessions-workflow-map-2026-10-14.webp" alt="Processus dans Active sessions pour repérer la ligne Current et révoquer tous les identifiants web et mobiles des autres appareils." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Vérifiez la session <strong>Actuelle</strong> sur un appareil de confiance avant de déconnecter tous les autres accès web et mobiles. <a class="workflow-map-full" href="/screenshots/revoke-other-sessions-workflow-map-2026-10-14.webp" data-light-href="/screenshots/revoke-other-sessions-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/revoke-other-sessions-workflow-map-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Étapes

1. Sur l’appareil de confiance à conserver, ouvrez **Profil → Sessions**.
2. Repérez la ligne **Actuelle**. Comparez l’appareil, le navigateur, le lieu ou l’adresse IP et l’activité indiqués avec l’appareil que vous utilisez.
3. Examinez les autres lignes. Si plusieurs sessions existent, la page web affiche **Révoquer toutes les autres sessions** sous la liste.
4. Sélectionnez **Révoquer toutes les autres sessions**. L’action est immédiate sur le web, sans boîte de confirmation.
5. Attendez le message **Sessions revoked — You are now signed out everywhere else.**
6. Laissez la page se recharger et vérifiez que l’appareil actuel reste dans la liste. Après stabilisation de l’invalidation du cache, un navigateur ou une application de test sur un autre appareil doit demander une connexion lors d’une nouvelle requête authentifiée.

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="Navigation depuis Profile vers la page de sécurité Active sessions du compte." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>La révocation des sessions concerne le compte connecté affiché dans **Profil**. Changer d’espace de travail ne modifie pas les appareils déconnectés. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Éléments révoqués

L’opération supprime les autres sessions web, marque les autres jetons mobiles comme révoqués, puis lance l’invalidation de leurs caches d’authentification. Une autre instance de traitement isolée ou un cache en périphérie peut brièvement conserver l’autorisation dans son cache. Une fois l’invalidation stabilisée, vérifiez qu’une nouvelle requête authentifiée est refusée depuis un appareil de test révoqué. Les identifiants de l’extension Files liés à un appareil révoqué et créés par cet appareil sont révoqués eux aussi. Ceux liés à la session web ou mobile actuelle sont conservés, car ils représentent l’appareil que vous avez choisi de garder.

L’action réussit même s’il ne reste aucune autre session. Dans l’interface web, le bouton est masqué si la liste ne contient qu’une entrée.

Cette action ne modifie pas le mot de passe, ne désactive pas les clés API, ne révoque pas les liens de partage publics et ne supprime pas votre appartenance aux espaces de travail. En cas d’accès suspect, examinez les appareils, puis changez le mot de passe. Ce changement ferme aussi les autres sessions du compte.

## Dépannage

**Révocation impossible** indique que le serveur n’a pas terminé l’opération. Si la requête n’a plus de cookie ou de jeton mobile utilisable, l’API peut renvoyer **No active session**. Reconnectez-vous sur l’appareil de confiance et examinez à nouveau les sessions.

Si l’appareil actuel disparaît de la liste ou se déconnecte, reconnectez-vous et vérifiez si vous avez agi depuis un autre profil de navigateur ou une autre installation de l’application que prévu.

## Résultat attendu

Après stabilisation de l’invalidation du cache, seuls l’appareil à l’origine de la requête et ses identifiants locaux directement liés restent utilisables. Tous les autres appareils web ou mobiles listés doivent se reconnecter.

## Guides associés

- [Modifier les paramètres du profil](/account/profile-settings)
- [Examiner les sessions actives](/account/sessions)
