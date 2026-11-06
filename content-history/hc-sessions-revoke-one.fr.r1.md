---
{
  "articleId": "hc-sessions-revoke-one",
  "locale": "fr",
  "revision": 1,
  "title": "Révoquer une seule session dosya inconnue",
  "summary": "Déconnectez un appareil inconnu depuis l’écran Sessions de l’application mobile dosya, sans déconnecter votre appareil actuel ni les autres sessions.",
  "category": "account",
  "articleSlug": "sessions-revoke-one",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Examen et validation en local à partir de apps/mobile/app/sessions.tsx, apps/mobile/src/profile/api.ts, apps/api/src/pages/api/me/sessions/[id].ts et packages/test-harness/tests/me-sessions.int.test.ts. Aucune requête vers un compte ou service de production n’a été effectuée lors de cet examen.",
  "related": [
    "hc-sessions",
    "hc-suspicious-activity"
  ],
  "keywords": [
    "révoquer une seule session dosya",
    "déconnecter un appareil inconnu",
    "sécurité des sessions mobiles",
    "sécuriser un compte de stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "92b95a226d5e2085099fcf411478876a12b2d9cc7779f6d9119f0cb12587cc1b"
}
---
Révoquez un seul appareil si vous ne reconnaissez pas une entrée et faites confiance aux autres appareils connectés. L’application mobile dosya propose cette action sur chaque ligne sauf celle de l’appareil actuel. Sur le web, la page **Sessions actives** ne propose que **Révoquer toutes les autres sessions**. Utilisez donc l’écran Sessions de l’application mobile pour une révocation ciblée.

La liste comprend les sessions de navigateur et les jetons de l’application mobile. Celle-ci indique **Cet appareil** sur sa propre ligne et y masque la commande de déconnexion. Cela empêche d’utiliser la révocation d’une session comme une déconnexion déguisée.

<figure class="help-screenshot"><a href="/screenshots/sessions-revoke-one-help-workflow-2026-10-14.webp"><img src="/screenshots/sessions-revoke-one-help-workflow-2026-10-14.webp" alt="Processus sur l’écran mobile Sessions : repérage d’un appareil inconnu et utilisation de sa commande de déconnexion, sans déconnecter l’appareil actuel." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Repérez l’appareil inconnu à l’aide de son nom et des détails de son activité, puis utilisez uniquement la commande de déconnexion de sa ligne. <a href="/screenshots/sessions-revoke-one-help-workflow-2026-10-14.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Étapes

1. Dans l’application mobile dosya, ouvrez **Profil → Sessions**.
2. Repérez d’abord **Cet appareil**. Gardez cette ligne comme référence de confiance.
3. Comparez le nom et les métadonnées des autres appareils. Pour un navigateur : navigateur, localisation ou IP enregistrée, dernière activité. Les entrées de l’application indiquent **dosya.dev app**.
4. Sur la seule ligne que vous ne reconnaissez pas, sélectionnez l’icône de déconnexion. Son libellé d’accessibilité est **Sign out [device]**.
5. Attendez le message de confirmation **Appareil déconnecté**.
6. Actualisez la liste. La ligne choisie doit avoir disparu, tandis que **Cet appareil** et les autres lignes de confiance restent présentes.

<figure class="help-screenshot"><a href="/screenshots/sessions-review-2026-10-10.webp"><img src="/screenshots/sessions-review-2026-10-10.webp" alt="Détails des sessions actives permettant de distinguer un appareil inconnu de la connexion dosya actuelle reconnue comme fiable." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Appuyez-vous sur les informations de l’appareil et de son activité récente. Des noms d’appareil similaires peuvent correspondre à plusieurs profils de navigateur. <a href="/screenshots/sessions-review-2026-10-10.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Conséquences pour l’appareil sélectionné

Révoquer une session de navigateur la supprime et vide son cache d’authentification. Révoquer un jeton de téléphone révoque toute sa famille de jetons, y compris les sessions liées qu’il a créées, comme son accès via l’extension Files. L’appareil doit se reconnecter pour accéder aux fichiers protégés ou aux données du compte.

Le serveur refuse de révoquer la session actuelle du navigateur ou de l’application mobile et renvoie **Cannot revoke your current session. Use logout instead.** Si la session est absente ou déjà terminée, il renvoie **Session not found**. Les identifiants de session sont limités au compte actuel : une session d’un autre compte est donc aussi signalée comme introuvable.

La révocation n’efface pas les fichiers déjà téléchargés sur cet appareil. S’il est perdu ou volé, changez aussi le mot de passe du compte et examinez les liens publics, les clés API et les applications connectées.

## Dépannage

Si l’application affiche **Chargement impossible.**, choisissez **Réessayer**. Si la déconnexion ciblée est indisponible sur le web, n’en concluez pas que la ligne est protégée. Utilisez l’écran mobile ou l’action web plus large pour terminer toutes les autres sessions.

Si la ligne réapparaît après une révocation réussie, la personne ou l’appareil s’est reconnecté. Considérez toute connexion inconnue qui se répète comme suspecte et sécurisez immédiatement le moyen d’authentification utilisé.

## Résultat attendu

L’appareil choisi disparaît de Sessions et doit se réauthentifier. L’appareil actuel et toutes les autres sessions que vous n’avez pas sélectionnées restent actifs.

## Guides associés

- [Examiner les sessions](/account/sessions)
- [Réagir à une activité suspecte](/account/suspicious-activity)
