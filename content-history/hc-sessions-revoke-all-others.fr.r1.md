---
{
  "articleId": "hc-sessions-revoke-all-others",
  "locale": "fr",
  "revision": 1,
  "title": "Révoquer toutes les autres sessions actives",
  "summary": "Conservez l’identifiant dosya actuel, révoquez les autres sessions de navigateur, mobiles et d’appareils liés, puis vérifiez la liste finale et l’accès.",
  "category": "account",
  "articleSlug": "sessions-revoke-all-others",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification locale des sources apps/web/src/pages/profile/sessions.tsx, apps/api/src/pages/api/me/sessions/index.ts et apps/api/src/lib/notifications/catalog.ts. Le comportement des sessions en production n’a pas été testé. Correction ciblée vérifiée le 2026-10-23 dans apps/api/src/pages/api/me/sessions/index.ts, apps/api/src/pages/api/me/sessions/[id].ts, apps/api/src/pages/api/me/password.ts, apps/api/src/lib/auth/credential-revocation.ts et apps/api/src/lib/kv-cache.ts. Précisions sur la révocation groupée : identifiants liés à l’appelant conservés et propagation dans les caches. La date de révision de l’article complet et les captures existantes conservent leur portée initiale. Aucune action sur un compte en production n’a été effectuée.",
  "related": [
    "hc-sessions",
    "hc-revoke-other-sessions"
  ],
  "keywords": [
    "sessions révoquer toutes les autres",
    "détails de la gestion des sessions actives",
    "aide dosya",
    "stockage cloud sécurisé"
  ],
  "sourceRevision": 6,
  "sourceHash": "4850c04d558014106f4519ae2554543e6b7ff95dcfa10dac942c37d8ac834089"
}
---
**Révoquer toutes les autres sessions** révoque les autres sessions de navigateur actives et les identifiants mobiles, mais conserve l’identifiant appelant et ceux du même appareil qui lui sont directement liés. Le bouton n’apparaît que si la liste chargée contient plusieurs lignes.

<figure class="help-screenshot"><a href="/screenshots/sessions-revoke-all-others-help-workflow-2026-10-14.webp"><img src="/screenshots/sessions-revoke-all-others-help-workflow-2026-10-14.webp" alt="Schéma en quatre étapes : Active sessions, commande de révocation des autres sessions, seule session voulue conservée et vérification après actualisation." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Ouvrez Active sessions, lisez et confirmez la commande de révocation groupée, vérifiez que la session voulue est conservée, puis rouvrez la vue. <a href="/screenshots/sessions-revoke-all-others-help-workflow-2026-10-14.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Étapes

1. Sur l’appareil à conserver, ouvrez **Profil → Sessions** et vérifiez son badge vert **Actuelle**.
2. Comptez les autres lignes. Si seul l’appelant reste, le bouton de révocation groupée est masqué.
3. Sélectionnez **Révoquer toutes les autres sessions**. La commande est désactivée pendant la requête.
4. En cas de réussite, lisez **Sessions revoked — You are now signed out everywhere else.** La page recharge la liste.
5. Si **Révocation impossible** s’affiche, conservez le message du serveur. À défaut, le message est **Impossible de révoquer les autres sessions.** Sans cookie ni jeton au porteur valide, l’appelant reçoit **No active session**.
6. Vérifiez que l’appareil que vous souhaitez conserver et ses extensions liées restent utilisables. Les autres cookies de session sont supprimés et les jetons mobiles révoqués, puis l’invalidation des caches commence. Une autre instance isolée de traitement ou un cache en périphérie peut brièvement maintenir l’autorisation. Une fois l’invalidation propagée, vérifiez que l’accès est refusé en envoyant une nouvelle requête authentifiée depuis un appareil sous votre contrôle dont la session est révoquée.

<figure class="help-screenshot"><a href="/screenshots/sessions-review-2026-10-10.webp"><img src="/screenshots/sessions-review-2026-10-10.webp" alt="Page Active sessions : Revoke all other sessions, deux lignes de navigateur Unknown device et Current sur la seconde." width="1160" height="730" loading="lazy" decoding="async" /></a><figcaption>La capture montre le bouton de révocation groupée au-dessus de deux identifiants de navigateur. L’entrée du bas porte la mention Current. <a href="/screenshots/sessions-review-2026-10-10.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

Cette action ne supprime ni fichiers du cloud, ni contenu des espaces de travail, ni copies déjà téléchargées. La révocation est irréversible pour ces identifiants : chaque appareil révoqué doit se reconnecter.

## Résultat attendu

Le navigateur actuel ou l’application mobile actuelle et ses identifiants locaux directement liés restent utilisables. Les autres appareils perdent l’accès authentifié après propagation de l’invalidation des caches. dosya émet un avis de sécurité obligatoire **All sessions were signed out**, dont le décompte inclut les sessions de navigateur et les jetons mobiles.

## Guides associés

- [Examiner les sessions actives](/account/sessions)
- [Révoquer les autres sessions](/account/revoke-other-sessions)
