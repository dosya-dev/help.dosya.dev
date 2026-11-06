---
{
  "articleId": "hc-suspicious-activity",
  "locale": "fr",
  "revision": 1,
  "title": "Réagir à une activité suspecte sur votre compte",
  "summary": "En cas de connexion ou de modification que vous ne reconnaissez pas, sécurisez votre compte e-mail, changez le mot de passe, révoquez les sessions et les clés, examinez l’activité et contactez l’assistance.",
  "category": "account",
  "articleSlug": "suspicious-activity",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Contrôles du mot de passe, des sessions, des clés API, de l’activité des espaces de travail et de l’assistance privée vérifiés le 2026-10-12 dans l’application locale actuelle et les tests automatisés associés. Ce processus vise à limiter l’incident, sans garantir une investigation exhaustive. Visuels et textes répétés revus selon les consignes existantes du guide et le sujet des captures ; migration : apps/help/scripts/rewrite-task-copy.mjs. Aucun comportement produit ni fichier image modifié. Correction ciblée de la source vérifiée le 2026-10-23 dans apps/api/src/pages/api/auth/reset-password.ts, apps/api/src/pages/api/me/password.ts, apps/api/src/lib/auth/credential-revocation.ts, apps/api/src/lib/kv-cache.ts, apps/web/src/pages/profile/sessions.tsx, apps/api/src/lib/totp.ts et src/pages/contact.astro. Précisions apportées, selon les cas, sur la propagation dans les caches et la conservation des identifiants liés à l’appelant. Consignes harmonisées pour la révocation web et la prise de contact sans connexion. Distinction entre la fenêtre TOTP de trois pas de temps et la tolérance au décalage d’horloge. La date de revue de l’article complet et les captures existantes conservent leur portée initiale. Aucune action effectuée sur un compte en production.",
  "related": [
    "hc-sessions",
    "hc-api-key",
    "hc-workspace-activity",
    "hc-contact-support"
  ],
  "keywords": [
    "activité suspecte",
    "compromission de compte",
    "appareil perdu",
    "révoquer une session",
    "renouveler une clé API",
    "incident de sécurité"
  ],
  "sourceRevision": 3,
  "sourceHash": "e1097eb6903dc69f2f57cdeeeab9931bdc7ffcc2d459b334d2db03c0e0cdcd11"
}
---
Si une connexion, un message de réinitialisation du mot de passe, une action API ou une modification d’espace de travail vous est inconnue, sécurisez le compte sur un appareil fiable. Gardez les détails utiles sans retarder les mesures ni exposer de secrets.

## Avant de commencer

- Utilisez un appareil fiable et sécurisez le compte e-mail lié à dosya.
- Notez l’heure, l’action visible et l’espace de travail ou la ressource concernés. Ne copiez ni mots de passe, ni codes à usage unique ou de récupération, ni secrets de clés API, ni liens privés.
- Si vous ne pouvez pas vous connecter, consultez d’abord les guides de récupération du mot de passe et du second facteur.

## Étapes pour sécuriser le compte

1. Changez le mot de passe dosya dans **Profil → Mot de passe et 2FA**. Si l’accès est bloqué, demandez sa réinitialisation.
2. Vérifiez que l’authentification à deux facteurs est activée et remplacez les codes de récupération s’ils ont pu être exposés.
3. Ouvrez **Profil → Sessions** et repérez **Actuelle**. La page web ne permet pas de révocation individuelle. Utilisez **Révoquer toutes les autres sessions** pour révoquer les autres identifiants en conservant l’appelant et ses identifiants locaux directement liés. Une fois l’invalidation des caches propagée, actualisez la liste. Si vous disposez d’un autre appareil sous votre contrôle, vérifiez qu’une nouvelle requête authentifiée y est refusée.
4. Ouvrez **Profil → Clés API**. Révoquez d’abord les clés inconnues ou potentiellement exposées, dont celles stockées sur un appareil perdu. Ne créez de nouveaux accès que pour les intégrations fiables. Les caches d’autorisation API peuvent brièvement maintenir les anciens accès pendant la propagation de l’invalidation.
5. Examinez les intégrations et applications IA connectées. Déconnectez celles que vous ne reconnaissez pas.
6. Pour chaque espace de travail important, ouvrez **Activité** et filtrez par période, membre et action concernés.
7. Vérifiez les membres, liens d’invitation, liens de partage et demandes de fichiers pour repérer tout accès inattendu.
8. Si l’origine ou l’impact reste incertain, contactez l’assistance en privé avec des preuves expurgées des données sensibles.

<figure class="help-screenshot"><a href="/screenshots/sessions-review-2026-10-10.webp"><img src="/screenshots/sessions-review-2026-10-10.webp" alt="Liste des sessions dosya avec l’appareil actuel, les autres appareils connectés et les commandes de vérification des accès au compte." width="1160" height="730" loading="lazy" decoding="async" /></a><figcaption>Examinez d’abord les appareils connectés et révoquez les sessions que vous ne reconnaissez pas. La révocation des sessions ne remplace pas le renouvellement des clés API. <a href="/screenshots/sessions-review-2026-10-10.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

<figure class="help-screenshot"><a href="/screenshots/api-key-listed-2026-10-10.webp"><img src="/screenshots/api-key-listed-2026-10-10.webp" alt="Liste des clés API dosya avec les identifiants nommés et les commandes permettant de vérifier et de révoquer les accès programmatiques." width="1160" height="750" loading="lazy" decoding="async" /></a><figcaption>Examinez les clés API séparément. Révoquez et remplacez tout identifiant qui a pu être copié depuis l’appareil ou le service concerné. <a href="/screenshots/api-key-listed-2026-10-10.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

Une fois l’invalidation des caches propagée, les sessions et identifiants révoqués n’autorisent plus de nouvelles requêtes. Les connexions par mot de passe exigent le nouveau mot de passe et, s’il est activé, le second facteur. Les connexions OAuth liées restent distinctes. L’activité de l’espace de travail et l’état actuel des ressources donnent une vue limitée des actions enregistrées à joindre à une demande d’assistance.

## Limites des mesures et de l’investigation

- Révoquer les sessions ne révoque pas les clés API, et révoquer les clés API ne ferme pas les sessions du navigateur.
- Changer le mot de passe n’annule pas les modifications déjà apportées aux fichiers, liens, membres ou paramètres.
- Le journal d’activité consigne les événements pris en charge et leurs métadonnées. Il n’inspecte pas le contenu des fichiers et ne garantit pas une investigation exhaustive.
- La géolocalisation IP peut refléter un VPN, un proxy, un opérateur ou une passerelle d’entreprise.
- Les clés Vault et l’état de déverrouillage ont des limites distinctes de récupération et de destruction.
- Ne publiez jamais de preuves d’incident contenant des URL privées, adresses IP ou identifiants de compte.

## Dépannage

**Je ne peux pas accéder au compte.** Sécurisez la boîte e-mail, réinitialisez le mot de passe et utilisez un code de récupération conservé si la 2FA par application est activée.

**J’ai perdu un appareil.** Depuis un appareil fiable, révoquez les autres sessions et les clés potentiellement exposées sur l’appareil perdu. Déconnectez les intégrations inconnues et examinez l’activité récente des espaces de travail. Vérifiez que l’identifiant révoqué n’apparaît plus dans la liste actualisée. Aucun test sur l’appareil perdu n’est requis.

**Un membre inconnu a rejoint l’espace.** Révoquez les liens d’invitation actifs, retirez ce membre, examinez les changements de rôles et de dossiers et conservez les horodatages d’activité.

**Des fichiers ou paramètres ont changé.** Suivez le processus de restauration ou d’administration adapté. Le journal d’activité n’annule pas lui-même les modifications.

**L’assistance demande des preuves.** Transmettez l’heure approximative, l’adresse e-mail du compte, le nom de l’espace de travail, l’action, le résultat et tout identifiant de requête ou de session via [l’assistance privée](https://app.dosya.dev/support). N’incluez aucun secret dans la demande.

## Guides associés

- [Examiner les sessions actives](/account/sessions)
- [Gérer les clés API](/developers/api-key)
- [Consulter l’activité et les détails d’audit d’un espace de travail](/workspaces/activity)
- [Contacter l’assistance avec les informations utiles](/troubleshooting/contact-support)
