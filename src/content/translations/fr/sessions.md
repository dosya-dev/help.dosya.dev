---
{
  "articleId": "hc-sessions",
  "locale": "fr",
  "revision": 1,
  "title": "Examiner les sessions actives",
  "summary": "Repérez les appareils connectés dans Profil, identifiez votre session actuelle et révoquez les autres si vous n’en avez plus besoin.",
  "category": "account",
  "articleSlug": "sessions",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérifié le 2026-10-10 avec l’application web actuelle et l’API en environnement local isolé : une autre connexion réelle a été révoquée et a renvoyé 401, tandis que la session actuelle restait authentifiée. Captures réelles avant et après examinées. Autres types de sessions vérifiés dans le code source, sans vérification en production. Visuels et textes récurrents revus selon les consignes existantes de ce guide et le sujet des captures ; migration : apps/help/scripts/rewrite-task-copy.mjs. Aucun comportement produit ni fichier image modifié. Correction ciblée vérifiée le 2026-10-23 dans apps/api/src/pages/api/me/sessions/index.ts, apps/api/src/pages/api/me/sessions/[id].ts, apps/api/src/pages/api/me/password.ts, apps/api/src/lib/auth/credential-revocation.ts et apps/api/src/lib/kv-cache.ts. Propagation des caches et vérification par nouvelle requête précisées, avec maintien des identifiants liés à l’appelant. La date de revue complète de l’article et les captures existantes conservent leur portée initiale. Aucune action sur un compte en production.",
  "related": [
    "hc-two-factor",
    "hc-api-key"
  ],
  "keywords": [
    "sessions actives",
    "appareils",
    "se déconnecter",
    "révoquer",
    "connexion",
    "compte"
  ],
  "sourceRevision": 3,
  "sourceHash": "a0baa4197f9ec613202f04b0729bb91bb949202bec6b9f30e9cbba47bdb19dec"
}
---
Ouvrez **Profil → Sessions** pour examiner les appareils connectés à votre compte. Le badge **Actuelle** indique la session utilisée. Sélectionnez **Révoquer toutes les autres sessions** pour déconnecter les autres sessions sans fermer celle-ci.

## Avant de commencer

- Connectez-vous sur un appareil que vous comptez continuer à utiliser. La révocation conserve la session à l’origine de l’action.
- Prévenez toute personne utilisant votre compte sur un autre appareil qu’elle devra peut-être se reconnecter. Les clients mobiles ou de bureau concernés peuvent nécessiter une nouvelle connexion pour poursuivre les tâches exigeant une authentification.
- Terminez vos tâches sur les autres appareils connectés avant de révoquer leur session.
- Si votre inquiétude concerne un script ou une intégration, consultez aussi **Profil → Clés API**. Les clés API sont gérées séparément des sessions connectées.

## Étapes : examiner vos appareils

1. **Ouvrez le profil.** Sélectionnez **Menu du compte** via l’avatar dans la barre supérieure, puis **Profil**.
2. **Accédez aux sessions.** Sélectionnez **Sessions** dans la navigation du profil ou ouvrez [la page des sessions](https://app.dosya.dev/profile/sessions). Repérez le titre **Sessions actives**.
3. **Identifiez cette session.** Repérez la ligne portant le badge **Actuelle**. Prenez-la comme référence avant de fermer d’autres sessions.
4. **Examinez les autres lignes.** Vérifiez les noms des appareils et les détails en dessous. Pour les sessions de navigateur, ces détails peuvent inclure le navigateur, la localisation, l’adresse IP et une indication du temps écoulé, si ces informations sont disponibles. Les lignes de l’application mobile indiquent l’application dosya.
5. **Décidez quelles autres sessions conserver.** Des connexions distinctes dans un navigateur peuvent créer plusieurs lignes pour un même appareil physique. Un nom inconnu justifie une vérification, mais ne prouve pas l’identité d’une personne.

<figure class="help-screenshot">
  <a href="/screenshots/sessions-review-2026-10-10.webp">
    <img src="/screenshots/sessions-review-2026-10-10.webp" alt="Sessions actives, deux lignes de connexion : le repère 1 indique le badge Current et le repère 2, Revoke all other sessions." width="1160" height="730" loading="lazy" decoding="async" />
  </a>
  <figcaption><strong>1.</strong> Repérez la session à conserver grâce à son badge Current. <strong>2.</strong> Sélectionnez Revoke all other sessions pour terminer les autres connexions. <a href="/screenshots/sessions-review-2026-10-10.webp">Ouvrir la capture en taille réelle</a>.</figcaption>
</figure>

## Étapes : déconnecter les autres sessions

1. **Restez sur l’appareil à conserver.** Vérifiez que le badge **Actuelle** apparaît sur sa ligne.
2. **Sélectionnez Révoquer toutes les autres sessions.** Le bouton apparaît sous la liste si elle contient plusieurs sessions. Dans l’interface web actuelle, cette action lance directement la révocation, sans boîte de dialogue de confirmation supplémentaire.
3. **Attendez le résultat.** Si la requête aboutit, les messages **Sessions révoquées** et **Toutes vos autres sessions sont désormais fermées.** s’affichent. La liste se recharge.
4. **Vérifiez les accès restants.** Votre session actuelle reste disponible. Une fois l’invalidation des caches propagée, les autres appareils dont la session a été révoquée doivent s’authentifier à nouveau lors d’une nouvelle requête. Une extension système liée à l’appareil actuel peut aussi être conservée.

Pour vous déconnecter du navigateur actuel, ouvrez **Menu du compte** et sélectionnez **Se déconnecter**.

<figure class="help-screenshot">
  <a href="/screenshots/sessions-revoked-2026-10-10.webp">
    <img src="/screenshots/sessions-revoked-2026-10-10.webp" alt="Sessions actives après révocation, avec une seule ligne restante : le repère 1 indique son badge Current." width="1160" height="730" loading="lazy" decoding="async" />
  </a>
  <figcaption><strong>1.</strong> La session actuelle reste disponible après la révocation de l’autre connexion de test. <a href="/screenshots/sessions-revoked-2026-10-10.webp">Ouvrir la capture en taille réelle</a>.</figcaption>
</figure>

## Résultat attendu

Vous avez examiné les sessions actives et, si vous l’avez demandé, fermé les autres connexions. La révocation touche les autres sessions de navigateur et les identifiants mobiles gérés par cette action du compte. Elle ne supprime ni votre compte ni vos fichiers stockés.

## Limites

- La page web actuelle propose **Révoquer toutes les autres sessions**, mais aucun bouton **Révoquer** individuel à côté de chaque appareil.
- Les noms des appareils sont déduits des informations du client. Une ligne peut afficher **Unknown device** ou **application mobile** si ces informations ne permettent pas de l’identifier plus précisément.
- La liste n’est pas un historique complet des connexions ni un journal d’activité complet. Pour une session de navigateur autre que l’actuelle, l’indication du temps écoulé repose sur sa date de création. N’y voyez pas la preuve de la dernière action de l’appareil.
- L’action conserve la session actuelle et peut conserver ses extensions liées. Elle ne garantit donc pas qu’il restera exactement une ligne.
- L’invalidation des caches commence avec la révocation, mais une autre instance de traitement isolée déjà active ou un cache en périphérie peut brièvement conserver l’autorisation. Vérifiez le refus avec une nouvelle requête authentifiée depuis un appareil sous votre contrôle dont vous révoquez la session.
- Révoquer une session n’efface pas les fichiers déjà téléchargés sur l’appareil. Les clés API et les liens de partage ont leurs propres contrôles d’accès.

## Dépannage

Si le bouton de révocation manque, vérifiez si la liste ne contient qu’une session. C’est normal : aucune autre session répertoriée n’est à révoquer.

Si **Révocation impossible** s’affiche, lisez le message associé et vérifiez votre connexion. Si la session actuelle a expiré, reconnectez-vous, revenez à **Sessions** et examinez la liste avant de réessayer.

Si la page affiche **Aucune session** de façon inattendue, vérifiez votre connexion, puis rechargez la page. Un affichage vide ne prouve pas à lui seul que tous les autres appareils sont déconnectés : confirmez le résultat une fois la page correctement chargée.

Contactez [l’assistance en privé](https://app.dosya.dev/support) si vous ne parvenez pas à identifier un appareil ou si la révocation échoue à répétition. Transmettez son nom et le message d’erreur en privé. Masquez les adresses IP et autres données personnelles sur les captures publiées.

## Questions fréquentes

### Révoquer toutes les autres sessions me déconnecte-t-il ici ?

L’action est conçue pour conserver la session qui la lance. Utilisez **Se déconnecter** dans **Menu du compte** pour terminer votre session de navigateur actuelle.

### Pourquoi plusieurs lignes pour un même type d’appareil ?

Les lignes représentent des sessions ou des identifiants d’application, pas un inventaire d’appareils physiques uniques. Plusieurs connexions sur un Mac peuvent ainsi créer plusieurs lignes **Mac**.

### Cela arrête-t-il aussi un outil utilisant une clé API ?

Les clés API ont leur propre page de gestion. Ouvrez **Profil → Clés API**, repérez la clé concernée et utilisez son action **Révoquer** si cet identifiant ne doit plus fonctionner. Consultez [la gestion des clés API](/developers/api-key).

## Guides associés

- [Activer l’authentification à deux facteurs](/account/two-factor)
- [Gestion des clés API](/developers/api-key)
- [Regarder le tutoriel existant sur les sessions](https://dosya.dev/tutorials/review-your-sessions/)
