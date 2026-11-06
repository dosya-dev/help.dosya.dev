---
{
  "articleId": "hc-mobile-push-troubleshoot",
  "locale": "fr",
  "revision": 1,
  "title": "Résoudre l’absence de notifications push sur mobile",
  "summary": "Diagnostiquez les notifications push mobiles : canal dosya, autorisation système, enregistrement sur un appareil physique, compte actif et prise en charge de l’acheminement.",
  "category": "account",
  "articleSlug": "mobile-push-troubleshoot",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification locale le 14/10/2026 sur la base de apps/mobile/app/notification-settings.tsx, apps/mobile/src/notifications/push.ts, apps/mobile/src/notifications/remote.ts, apps/mobile/app/_layout.tsx, apps/mobile/app.config.ts, apps/api/src/lib/notifications/push.ts, apps/api/src/lib/notifications/notify.ts et des tests push. Aucun enregistrement d’appareil physique ni envoi en production n’a eu lieu.",
  "related": [
    "hc-mobile-permissions",
    "hc-notification-troubleshoot"
  ],
  "keywords": [
    "dépannage des notifications push sur mobile",
    "activité et notifications sur mobile",
    "aide dosya",
    "stockage cloud sécurisé"
  ],
  "sourceRevision": 5,
  "sourceHash": "dc897c2a6d045ac68333d2aa79c94735da9ee0749b7ee98269a77f2793b923bb"
}
---
L’envoi push dépend de plusieurs étapes indépendantes : événement éligible, préférences du compte, recherche d’abonnement côté serveur, jeton Expo valide, transport Expo et règles d’affichage du système.

<figure class="help-screenshot"><a href="/screenshots/mobile-push-troubleshoot-help-workflow-2026-10-14.webp"><img src="/screenshots/mobile-push-troubleshoot-help-workflow-2026-10-14.webp" alt="Diagnostic push mobile : réception dans l’app, préférence push, autorisation système, enregistrement du jeton et gestion de la destination." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Distinguez la création dans la boîte de réception de l’affichage sur l’appareil pour repérer l’étape en échec. <a href="/screenshots/mobile-push-troubleshoot-help-workflow-2026-10-14.webp">Ouvrez la capture en taille réelle</a>.</figcaption></figure>

## Étapes

1. Vérifiez l’adresse e-mail du compte dans **Paramètres**, puis ouvrez **Notifications**. L’enregistrement push est lié à ce compte et à cette installation.
2. Vérifiez séparément **Dans l’app**. Sa désactivation masque les entrées de la boîte de réception, mais le planificateur peut encore envoyer par e-mail ou push si ces canaux sont activés. L’avertissement mobile actuel exagère ce lien.
3. Désactivez **Notifications push**, attendez la fin de la requête, puis réactivez cette option. L’activation enregistre le canal et demande explicitement l’autorisation système avant d’enregistrer le jeton Expo.
4. Si le système vous le propose, autorisez les notifications. Si aucune demande ne peut s’afficher, ouvrez les paramètres iOS/Android de dosya.dev et activez les alertes.
5. Testez sur un téléphone physique avec un événement sans conséquence dont le groupe est activé. Les simulateurs affichent **Push : appareil physique requis.**
6. Ouvrez la boîte de réception même sans bannière. Une entrée prouve la création de la notification, mais le push peut encore échouer lors de la recherche d’abonnement, de la validation du jeton, de l’envoi par Expo ou de l’affichage système.

<figure class="help-screenshot"><a href="/screenshots/mobile-app-overview-2026-10-13.webp"><img src="/screenshots/mobile-app-overview-2026-10-13.webp" alt="Disponibilité de dosya sur mobile pour le dépannage des notifications push sur appareil physique." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Les versions distribuées via une boutique ou directement nécessitent une configuration push fonctionnelle sur leur plateforme pour permettre leur enregistrement. <a href="/screenshots/mobile-app-overview-2026-10-13.webp">Ouvrez la capture en taille réelle</a>.</figcaption></figure>

À la connexion, dosya lance une procédure d’enregistrement et demande une autorisation une seule fois par appareil. Après cette tentative, les lancements suivants n’enregistrent l’appareil sans nouvelle demande que si l’autorisation existe déjà. Sans configuration EAS, la version affiche **Push non configuré pour ce build (pas d’ID de projet EAS).** Sur Android, l’application crée un canal de haute importance nommé **Notifications**. Vous pouvez toutefois désactiver les notifications de ce canal dans les paramètres système.

Au premier plan, les notifications push affichent une bannière, une entrée dans la liste et un son, sans badge. Au démarrage à froid, les appuis sont mis en attente jusqu’au rétablissement de la session. Une route web ouvre la boîte de réception plutôt qu’un écran mobile inexistant.

## Résultat attendu

L’événement éligible apparaît dans la boîte de réception du compte et, si le système l’autorise, en notification sur l’appareil. Sa sélection ouvre une ressource mobile prise en charge ou, à défaut, la boîte de réception.

## Dépannage

**Le push est activé, mais l’autorisation est refusée.** Les paramètres sont sauvegardés avant l’enregistrement de l’appareil. Modifiez l’autorisation système, puis désactivez et réactivez le push pour enregistrer le jeton.

**Le push ne fonctionne plus après un changement de compte.** La déconnexion tente de supprimer l’enregistrement tant que les identifiants sont disponibles. La connexion réattribue le jeton. Vérifiez le nouveau compte et réenregistrez l’appareil s’il était hors ligne à l’une de ces étapes.

**L’événement est dans la boîte de réception, mais aucun appareil ne le reçoit.** Le serveur lit les abonnements iOS et Android actifs, ignore les jetons au format qu’Expo n’accepte pas et envoie les messages restants via Expo. Réenregistrez d’abord l’appareil. L’assistance pourra ensuite distinguer un abonnement introuvable d’un échec du transport Expo.

**Seuls certains types arrivent.** Vérifiez **Types de notification**. Un groupe en sourdine bloque les événements facultatifs. Les e-mails obligatoires suivent d’autres règles et ne garantissent pas de notifications push.

## Guides associés

- [Vérifier l’autorisation push dans le système](/account/mobile-permissions)
- [Consulter la liste complète des vérifications des notifications](/troubleshooting/notifications)
