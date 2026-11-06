---
{
  "articleId": "hc-account-suspicious-evidence",
  "locale": "fr",
  "revision": 1,
  "title": "Documenter une activité suspecte sur votre compte pour l’assistance",
  "summary": "Relevez l’heure de la session, l’appareil, le navigateur, l’IP et la localisation disponibles pour l’assistance, sans divulguer vos mots de passe, codes, cookies ni clés.",
  "category": "account",
  "articleSlug": "account-suspicious-evidence",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérifié localement à partir de apps/web/src/pages/profile/sessions.tsx, apps/web/src/pages/profile/shared.tsx et apps/api/src/pages/api/me/sessions/index.ts le 2026-10-14. Le canal de réception des demandes d’assistance en production n’a pas été testé.",
  "related": [
    "hc-sessions",
    "hc-suspicious-activity"
  ],
  "keywords": [
    "compte activité suspecte éléments de preuve",
    "Examen des sessions et de la sécurité du compte",
    "Aide dosya",
    "stockage cloud sécurisé"
  ],
  "sourceRevision": 5,
  "sourceHash": "56bc9319fb3feb93ad4ebcc3481509648529fd61e577b5d6a97981a38adbdafd"
}
---
Ouvrez **Profil → Sessions** pour repérer une connexion inconnue avant de contacter l’assistance. Cette liste couvre tout le compte et nécessite une session de navigateur authentifiée.


<figure class="help-screenshot"><a href="/screenshots/account-suspicious-evidence-help-workflow-2026-10-14.webp"><img src="/screenshots/account-suspicious-evidence-help-workflow-2026-10-14.webp" alt="Processus de vérification d’un appareil inconnu dans les sessions actives, avec le badge Current et la commande Revoke all other sessions." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Relevez d’abord les détails de la session suspecte, puis utilisez **Révoquer toutes les autres sessions** et attendez le message **Sessions révoquées**. <a href="/screenshots/account-suspicious-evidence-help-workflow-2026-10-14.webp">Ouvrir la capture d’écran en taille réelle</a>.</figcaption></figure>

## Étapes

1. Repérez la ligne suspecte sous **Sessions actives**. Relevez l’appareil, le navigateur, l’IP ou la localisation disponibles et le délai depuis la dernière activité. Notez si une autre ligne porte le badge **Actuelle**.
2. Relevez le fuseau horaire de votre appareil et l’URL dosya exacte ou l’identifiant de l’espace de travail ou du fichier concerné. Décrivez l’action observée, sa première occurrence et la plus récente.
3. Conservez le texte exact des notifications ou erreurs pertinentes. Joignez une capture d’écran en masquant les données sensibles si elle aide à identifier la ligne ou la ressource concernée.
4. Sélectionnez **Révoquer toutes les autres sessions** si vous ne reconnaissez pas une ou plusieurs sessions autres que la session actuelle. Le message **Sessions révoquées** confirme leur déconnexion. La session actuelle reste ouverte.
5. Transmettez ces éléments à l’assistance par le canal privé prévu. Excluez mots de passe, codes de vérification par e-mail, codes d’authentification à deux facteurs, clés de récupération, clés API, cookies de session, mots de passe de partage et coordonnées complètes de carte bancaire.

Si l’action groupée réussit, elle supprime les autres sessions web, révoque les autres jetons mobiles et programme l’invalidation de leur cache. Elle ne restaure pas le travail non enregistré sur un appareil concerné. Si la ligne suspecte est la session actuelle, sécurisez le compte depuis un autre appareil de confiance et changez le mot de passe : cette action préserve volontairement la session à l’origine de la demande.


<figure class="help-screenshot"><a href="/screenshots/sessions-review-2026-10-10.webp"><img src="/screenshots/sessions-review-2026-10-10.webp" alt="Page Sessions : appareil, navigateur, IP ou localisation, dernière activité et statut Current, pour recueillir les éléments de preuve." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Relevez les informations du compte figurant dans les lignes de session, sans inclure de mots de passe, codes, cookies ni clés de sécurité dans votre signalement. <a href="/screenshots/sessions-review-2026-10-10.webp">Ouvrir la capture d’écran en taille réelle</a>.</figcaption></figure>

## Résultat attendu

L’assistance reçoit une chronologie permettant de reproduire les faits, liée à une session et une ressource précises, sans identifiants réutilisables. Après révocation, la session web actuelle et toute session authentifiée ensuite restent ouvertes ; les identifiants Files ou File Provider liés à l’appelant pour ce même appareil restent valides.

Si **Sessions** affiche **Aucune session** ou ne se charge pas, rechargez la page sans vous déconnecter et notez l’heure du problème. Si l’action groupée échoue, **Révocation impossible** s’affiche avec le message du serveur. Ne considérez pas les autres appareils comme déconnectés tant que **Sessions révoquées** n’apparaît pas.

## Guides associés

- [Examiner les sessions actives](/account/sessions)
- [Réagir à une activité suspecte](/account/suspicious-activity)
