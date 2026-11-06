---
{
  "articleId": "hc-notifications-fix-reverting-preferences",
  "locale": "fr",
  "revision": 1,
  "title": "Corriger les préférences de notification qui reviennent à leur valeur précédente",
  "summary": "Si un interrupteur revient à sa position initiale, vérifiez la mise à jour optimiste, les erreurs de session et de réseau, l’enregistrement de l’appareil et la valeur confirmée par le serveur.",
  "category": "account",
  "articleSlug": "notifications-fix-reverting-preferences",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérifié localement le 14/10/2026 avec apps/mobile/app/notification-settings.tsx, apps/mobile/src/notifications/api.ts, apps/web/src/pages/profile/notifications.tsx, apps/api/src/pages/api/me/notifications.ts et les tests du point de terminaison des préférences. Aucun interrupteur de production n’a été activé ou désactivé.",
  "related": [
    "hc-notification-preferences",
    "hc-notification-troubleshoot"
  ],
  "keywords": [
    "corriger les préférences de notification qui reviennent à leur valeur précédente",
    "diagnostic de distribution des notifications",
    "Aide dosya",
    "stockage cloud sécurisé"
  ],
  "sourceRevision": 5,
  "sourceHash": "31f5c7f74720598140b479bad7b4c691ee2877edb087f15c8e10c947748a756a"
}
---
Les interrupteurs de notification changent immédiatement, puis dosya enregistre une clé sur le serveur. Si cette requête échoue, le client rétablit la valeur précédente au lieu de faire croire que la modification a été conservée.

<figure class="help-screenshot"><a href="/screenshots/notifications-fix-reverting-preferences-help-workflow-2026-10-14.webp"><img src="/screenshots/notifications-fix-reverting-preferences-help-workflow-2026-10-14.webp" alt="Interrupteur mis à jour immédiatement, rétablissement de la valeur précédente si l’enregistrement échoue, puis vérification sur le serveur." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Rechargez la page après l’affichage immédiat d’une modification pour distinguer une préférence enregistrée d’un état visuel temporaire. <a href="/screenshots/notifications-fix-reverting-preferences-help-workflow-2026-10-14.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Étapes

1. Vérifiez l’adresse e-mail et ouvrez les paramètres de notification avec une connexion stable.
2. Modifiez un seul groupe ou canal. Sur mobile, une superposition optimiste s’affiche ; sur le Web, l’interrupteur change avant la réponse PUT.
3. Sur mobile, recherchez **Impossible d’enregistrer. Réessayez.** ou, sur le Web, le message **Couldn't save** et l’erreur du serveur.
4. Sans erreur, fermez puis rouvrez les paramètres pour forcer une nouvelle requête GET vers `/api/me/notifications`.
5. Pour Push, vérifiez aussi l’autorisation de l’appareil. Le canal est enregistré sur le serveur avant l’enregistrement mobile. En cas de refus du système d’exploitation, le traitement se termine normalement, affiche un message dans les paramètres et actualise la requête ; il n’annule pas la valeur enregistrée du compte et ne retire pas explicitement la superposition optimiste.
6. Réessayez après avoir rétabli la session authentifiée ou la connexion réseau. Évitez de basculer rapidement plusieurs valeurs pour diagnostiquer une erreur d’écriture.

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="Référence du profil dosya pour rouvrir les préférences de notification après l’échec d’un enregistrement optimiste." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Une nouvelle lecture des paramètres du compte révèle l’état de l’interrupteur conservé par le serveur. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

Le point de terminaison accepte des dictionnaires partiels et stocke seulement les canaux reconnus, les 14 clés de groupe ou les options d’adhésion `type:` prises en charge. Une clé API ne peut modifier ces paramètres ; la route exige une authentification de session. Les clients envoient une seule clé modifiée par requête pour éviter d’écraser les modifications d’une autre session ouverte.

## Résultat attendu

En rouvrant l’écran, vous voyez la valeur souhaitée confirmée par le serveur. Pour Push, l’autorisation du système et l’enregistrement de l’appareil correspondent aussi au canal du compte.

## Résolution des problèmes

**Retour immédiat à la valeur précédente.** Impossible d’enregistrer : l’interface a annulé le changement affiché. Réauthentifiez-vous au besoin, reconnectez-vous et refaites cette seule modification.

**Push apparaît activé après le refus de l’autorisation.** Ouvrez les paramètres de l’appareil, autorisez les notifications, puis désactivez et réactivez Push. L’enregistrement du canal et l’enregistrement natif sont distincts.

**Un autre appareil a modifié le paramètre.** Actualisez les deux sessions. Les écritures partielles empêchent un écran obsolète d’envoyer intentionnellement tout son ancien dictionnaire, mais la dernière écriture réussie pour la même clé est prioritaire.

## Guides associés

- [Vérifier le modèle de préférences après le rétablissement](/account/notification-preferences)
- [Tester la distribution après l’enregistrement d’un paramètre](/troubleshooting/notifications)
