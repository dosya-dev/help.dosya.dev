---
{
  "articleId": "hc-share-preflight-private-window",
  "locale": "fr",
  "revision": 1,
  "title": "Tester un lien de partage en fenêtre privée",
  "summary": "Testez un partage sans cookies de compte ni d’autorisation, passez les contrôles dans l’ordre du serveur et vérifiez expiration, identité, aperçu et téléchargements avant l’envoi.",
  "category": "sharing",
  "articleSlug": "share-preflight-private-window",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Comportement vérifié dans les sources locales le 2026-10-14 ; déploiement en production non vérifié. Sources : src/components/share/ShareShell.astro, apps/api/src/pages/api/share/[token].ts, apps/api/src/pages/api/share/[token]/verify-code.ts, apps/api/src/lib/auth.ts.",
  "related": [
    "hc-create-link",
    "hc-share-delivery-audit"
  ],
  "keywords": [
    "test de partage en fenêtre privée",
    "cycle d’envoi d’un lien de partage",
    "aide dosya",
    "partage de fichiers"
  ],
  "sourceRevision": 5,
  "sourceHash": "6a6670e1b0790910d6f04a2268eec1556ee88907aaa5c2a62bf7fb8d681c178d"
}
---
Une fenêtre privée reproduit une nouvelle session de destinataire, sans votre connexion dosya ni anciens cookies de partage. Testez l’URL finale exacte après avoir défini tous les contrôles d’accès.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/share-preflight-private-window-help-workflow-2026-10-14.webp" data-light-href="/screenshots/share-preflight-private-window-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/share-preflight-private-window-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/share-preflight-private-window-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/share-preflight-private-window-help-workflow-2026-10-14.webp" alt="Quatre étapes : copier l’URL active, vérifier l’adresse e-mail puis le mot de passe, contrôler la lecture seule ou les téléchargements, recommencer dans une session vierge." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Testez le parcours exact du destinataire dans un navigateur vierge, ordre des contrôles et règles de téléchargement compris, avant d’envoyer l’URL existante. <a class="workflow-map-full" href="/screenshots/share-preflight-private-window-help-workflow-2026-10-14.webp" data-light-href="/screenshots/share-preflight-private-window-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/share-preflight-private-window-help-workflow-2026-10-14-dark.webp">Agrandir la capture</a>.</figcaption></figure>

## Étapes

1. Copiez le lien exact depuis le résultat de création ou la page **Partagé**. Vérifiez qu’il est actif : un jeton révoqué ne peut jamais resservir.
2. Ouvrez une fenêtre privée ou incognito et collez l’URL `/s/<token>` entière. Ne vous connectez pas : un partage public ne nécessite aucun compte dosya.
3. Passez les contrôles dans l’ordre du serveur. Les liens restreints demandent d’abord l’adresse e-mail invitée et le code à six chiffres. Les liens protégés par mot de passe affichent ensuite **Unlock**. Le contrôle par mot de passe du verrouillage complet masque les métadonnées du fichier.
4. Une fois l’accès obtenu, vérifiez la barre supérieure : nom du fichier ou titre du lot ou dossier, taille si disponible, type, puce d’expiration et compteur de vues doivent correspondre au partage prévu.
5. Ouvrez des éléments représentatifs et parcourez les dossiers ou la grille du lot. Les liens en lecture seule affichent **View only** sans commande de téléchargement. Les éléments téléchargeables affichent **Download · size** ou **Download all · size**.
6. Fermez la fenêtre privée, ouvrez une autre session vierge et répétez le contrôle essentiel. Envoyez ensuite cette même URL testée et transmettez le mot de passe éventuel par un canal distinct.

<figure class="help-screenshot"><a href="/screenshots/share-created-2026-10-10.webp"><img src="/screenshots/share-created-2026-10-10.webp" alt="Confirmation de création du partage, lien final copié pour le test en fenêtre privée." width="454" height="331" loading="lazy" decoding="async" /></a><figcaption>Testez l’URL exacte affichée après création. Un nouveau lien vers le même contenu a ses propres contrôles et statistiques. <a href="/screenshots/share-created-2026-10-10.webp">Agrandir la capture</a>.</figcaption></figure>

## Résultat attendu

L’URL finale exacte fonctionne dans un navigateur vierge, montre uniquement le contenu prévu et applique les paramètres de destinataire, mot de passe, expiration et téléchargement.

**L’autorisation du destinataire et les cookies de déverrouillage par mot de passe durent 30 minutes. Une nouvelle session privée évite de les réutiliser.**
**Tout contenu visible à l’écran reste capturable, même si le téléchargement est désactivé.**

## Guides associés

- [Créer un lien](/sharing/create-link)
- [Auditer l’envoi](/sharing/audit-delivery)