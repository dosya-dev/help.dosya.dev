---
{
  "articleId": "hc-sessions-identify-current-session",
  "locale": "fr",
  "revision": 2,
  "title": "Identifier la session actuelle dans dosya",
  "summary": "Repérez le badge Actuelle dans dosya, découvrez comment le serveur identifie la session actuelle à partir du cookie du navigateur ou du jeton mobile et évitez de révoquer l’identifiant utilisé sur cet appareil.",
  "category": "account",
  "articleSlug": "sessions-identify-current-session",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification locale du code source dans apps/web/src/pages/profile/sessions.tsx et apps/api/src/pages/api/me/sessions/index.ts. Le comportement des sessions en production n’a pas été testé.",
  "related": [
    "hc-sessions",
    "hc-revoke-other-sessions"
  ],
  "keywords": [
    "identifier la session actuelle",
    "Détails de la gestion des sessions actives",
    "Aide dosya",
    "stockage cloud sécurisé"
  ],
  "sourceRevision": 5,
  "sourceHash": "b2adf15fa79bd4900366576e4bd0af7f752ef0dfc5a4bec70dca879f94168aac"
}
---
dosya associe le badge vert **Actuelle** à l’identifiant qui a chargé **Sessions actives**. Le serveur vérifie séparément le cookie de session du navigateur et le jeton au porteur mobile. La ligne actuelle peut donc désigner un navigateur ou l’application dosya.

<figure class="help-screenshot"><a href="/screenshots/sessions-identify-current-session-help-workflow-2026-10-14.webp"><img src="/screenshots/sessions-identify-current-session-help-workflow-2026-10-14.webp" alt="Schéma d’identification de la session actuelle : badge Current, mention active now, libellé de l’appareil et règle de déconnexion." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Le parcours d’identification repère l’identifiant qui a chargé la page avant toute révocation, individuelle ou groupée. <a href="/screenshots/sessions-identify-current-session-help-workflow-2026-10-14.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Étapes

1. Ouvrez **Profil → Sessions** sur l’appareil que vous souhaitez garder connecté.
2. Repérez **Actuelle** à côté du libellé d’un appareil. La mention **active now** apparaît à la fin des métadonnées.
3. Pour un navigateur, comparez son nom et le libellé de la plateforme : **Mac**, **Windows PC**, **Linux**, **iPhone**, **iPad**, **Android Phone** ou **Android Tablet**. Les agents non reconnus affichent **Unknown device**.
4. La ligne d’une application native sur un téléphone peut afficher **application mobile** et **dosya.dev app** si son agent utilisateur n’indique pas le modèle.
5. Si aucune ligne ne correspond à la session actuelle après le chargement, ne supposez pas que la plus récente est la vôtre. Rechargez et reconnectez-vous. La révocation groupée peut renvoyer **No active session** si aucun des deux identifiants n’est valide.
6. Déconnectez-vous normalement pour mettre fin à la session actuelle. Sa révocation directe est refusée avec **Cannot revoke your current session. Use logout instead.**

<figure class="help-screenshot"><a href="/screenshots/sessions-review-2026-10-10.webp"><img src="/screenshots/sessions-review-2026-10-10.webp" alt="Page des sessions actives : deux navigateurs, tous deux avec active now. La seconde ligne Unknown device porte un badge vert Current." width="1160" height="730" loading="lazy" decoding="async" /></a><figcaption>La seconde ligne représentant un navigateur porte la mention Current. Chaque ligne affiche Firefox, Brisbane, une adresse IP et active now. <a href="/screenshots/sessions-review-2026-10-10.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

Un identifiant lié à Fichiers sur iOS ou à File Provider sur macOS dépend de son appareil parent. La révocation groupée conserve les identifiants liés créés par l’appelant et supprime ceux rattachés aux autres appareils.

## Résultat attendu

L’identifiant qui effectue la requête porte la mention **Actuelle** et affiche **active now**. Choisissez l’appareil à conserver avant d’utiliser **Révoquer toutes les autres sessions**, sans vous fier à la date d’activité.

## Guides associés

- [Examiner les sessions actives](/account/sessions)
- [Révoquer les autres sessions](/account/revoke-other-sessions)
