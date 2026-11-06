---
{
  "articleId": "hc-webhook-troubleshoot",
  "locale": "fr",
  "revision": 1,
  "title": "Dépanner les envois de webhook dosya en échec",
  "summary": "Diagnostiquez l’accès aux webhooks, les signatures, délais dépassés, réponses HTTP, reprises, désactivations automatiques, doublons, renvois et renouvellements de secret.",
  "category": "troubleshooting",
  "articleSlug": "webhooks",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Sources examinées le 2026-10-14 dans apps/web/src/pages/integrations/webhooks.tsx, apps/api/src/pages/api/webhooks/[id]/test.ts, apps/api/src/pages/api/webhooks/[id]/deliveries/index.ts, apps/api/src/pages/api/webhooks/[id]/deliveries/[did]/redeliver.ts, apps/api/src/lib/webhooks/deliver.ts, apps/api/src/lib/webhooks/retry.ts, apps/api/src/lib/webhooks/sign.ts, apps/api/src/lib/ssrf-guard.ts. Aucun récepteur externe contacté. Preuves du dépôt local uniquement. Aucune requête de production effectuée.",
  "related": [
    "hc-webhook-create",
    "hc-webhook-signature",
    "hc-webhook-deliveries"
  ],
  "keywords": [
    "échec webhook dosya",
    "X-Dosya-Signature incorrecte",
    "délai dépassé et reprise webhook",
    "webhook désactivé automatiquement"
  ],
  "sourceRevision": 6,
  "sourceHash": "fad08d86c73b7e17f1a37397fd342cc8263f782fba0f9fedc5f79b9224d17d3f"
}
---
Utilisez le tableau **Envois** du point et le journal du récepteur pour le même envoi. Le tableau indique l’événement, la date de création, le statut, la réponse, les tentatives et la prochaine reprise. Le récepteur doit consigner les ID non secrets d’événement et d’envoi. Ne désactivez jamais la vérification sur un point de production pour diagnostiquer un échec de signature.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/webhooks-workflow-map-2026-10-14.webp" data-light-href="/screenshots/webhooks-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/webhooks-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/webhooks-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/webhooks-workflow-map-2026-10-14.webp" alt="Parcours de dépannage webhook : examiner la ligne d’envoi, retrouver les journaux par ID d’envoi, vérifier le HMAC du corps brut, corriger la réponse, puis renvoyer une fois." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Conservez un envoi en échec pendant la réparation du récepteur. Ne le renvoyez que lorsque celui-ci peut authentifier et accepter durablement l’événement. <a class="workflow-map-full" href="/screenshots/webhooks-workflow-map-2026-10-14.webp" data-light-href="/screenshots/webhooks-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/webhooks-workflow-map-2026-10-14-dark.webp">Voir la capture en taille réelle</a>.</figcaption></figure>

## Étapes

1. Ouvrez **Intégrations → Webhooks** dans l’espace de travail qui possède le point de terminaison.
2. Vérifiez que la carte affiche **Actif** et inclut l’événement voulu : `file.uploaded`, `file.deleted` ou `share.accessed`.
3. Dépliez **Envois**, ouvrez la ligne en échec et relevez le type d’événement, les ID d’envoi et d’événement, le statut de réponse, les tentatives, la prochaine reprise, l’erreur et l’extrait de réponse expurgé.
4. Comparez l’heure de tentative aux journaux du récepteur et de la périphérie ou du proxy. L’absence de requête entrante oriente vers la validation URL/DNS/SSRF, la connexion ou un proxy en amont. Une requête reçue puis rejetée oriente vers la vérification ou le traitement du récepteur.

Administrer les webhooks exige d’être membre de l’espace de travail avec **manage_settings**. Les rôles intégrés de propriétaire et d’administrateur conviennent. Si la commande Webhooks manque ou si un 403 **You don't have permission to manage webhooks** apparaît, corrigez le rôle. Renouveler une clé n’élargit pas ce droit du membre.

## Repérez où l’échec se produit côté récepteur

| Symptôme | Correction |
| --- | --- |
| Créer ou modifier l’URL renvoie **Endpoint URL not allowed: …** | Utilisez un récepteur HTTPS public. Localhost, les réseaux privés et les cibles DNS/adresse interdites sont rejetés à l’enregistrement et à l’envoi. |
| Aucun POST reçu | Vérifiez l’URL enregistrée, le DNS public, TLS, le routage du proxy, le pare-feu et l’état Actif du point. Cherchez une erreur de validation d’URL dans l’envoi. |
| Réponse 3xx du récepteur | Configurez l’URL HTTPS finale stable. dosya suit au plus une redirection autorisée. Une seconde est un échec. |
| Délai d’envoi dépassé | Accusez réception après authentification et mise en file durable. Le récepteur a 10 secondes. Exécutez les tâches longues de façon asynchrone. |
| Réponse 4xx/5xx | Consultez les journaux pour `X-Dosya-Delivery-Id`, corrigez cette route et ne renvoyez un 2xx qu’après acceptation. Tout non-2xx est un échec. |
| Signature incorrecte | Vérifiez les octets intacts avec le secret `whsec_…` actuel du point. N’analysez ni ne reformatez le JSON avant le calcul HMAC. |
| Le point affiche **Désactivation automatique après des échecs répétés** | Réparez et testez le récepteur, puis choisissez **Réactiver**. La réactivation efface le compteur d’échecs consécutifs sans réparer les anciens traitements échoués. |
| Événement traité deux fois | Dédupliquez selon `id` de l’enveloppe. Les reprises gardent cet ID d’événement. Un renvoi manuel crée une ligne d’envoi pour le même événement et la même charge utile. |

dosya signe `timestamp + "." + raw_body` avec HMAC-SHA256. L’en-tête est `X-Dosya-Signature: t=TIMESTAMP,v1=LOWERCASE_HEX_HMAC`. Comparez l’empreinte en temps constant et rejetez les horodatages à plus de 300 secondes de l’horloge du récepteur. Consignez aussi `X-Dosya-Event-Id`, `X-Dosya-Event-Type` et `X-Dosya-Delivery-Id`. Aucun de ces en-têtes ne remplace la vérification de signature.

Si **Renouveler le secret** a été utilisé, l’ancien secret a cessé de fonctionner immédiatement. Mettez le récepteur à jour avec la valeur révélée : les deux secrets ne restent jamais actifs ensemble. Une valeur perdue exige un nouveau renouvellement. Excluez les signatures et secrets des journaux de requêtes.

## Comprenez les délais de reprise

Un envoi a six tentatives au total : la première immédiatement, puis après échec à 30 secondes, 2 minutes, 10 minutes, 1 heure et 6 heures. La planification et le réseau peuvent ajouter du retard. Après le sixième échec, l’envoi reste en échec.

Quinze tentatives échouées consécutives, tous événements confondus, désactivent automatiquement le point. Toute réussite remet ce compteur à zéro. Ne réactivez qu’après un test contrôlé réussi, sinon les échecs reprendront.

Le corps de réponse conservé dans dosya est limité à 500 caractères. Renvoyez un accusé de réception bref et neutre. N’y copiez ni identifiants d’accès, ni traces de pile, ni contenu privé.

## Envoyez un test contrôlé

Sélectionnez **Envoyer un événement de test**. Un événement synthétique `file.uploaded` est créé avec `test: true`, l’ID de fichier `test_file`, le nom `test.txt` et une taille de 12. Il est envoyé même si le point ne suit qu’un autre événement. Le récepteur doit reconnaître l’indicateur de test sans traiter ces données comme du contenu de production.

L’avis **Événement de test envoyé** confirme seulement la mise en attente du test. Actualisez **Envois**, attendez **Réussite** et vérifiez que le récepteur a stocké exactement un événement authentifié. Les routes de test et de renvoi manuel autorisent chacune 20 appels par utilisateur sur 300 secondes. Un 429 fournit un `Retry-After` à respecter.

Après le test synthétique, déclenchez un événement sans risque réellement suivi par le point. Vérifiez son espace de travail et les métadonnées de sa charge utile, puis confirmez que le traitement en aval a eu lieu une fois.

## Renvoyez sans risque

Utilisez **Renvoyer** après avoir vérifié si la requête initiale a déjà modifié l’état en aval. Un délai dépassé ou une réponse perdue peut laisser le récepteur en réussite et dosya en échec. Cherchez d’abord par ID d’événement, rendez le gestionnaire idempotent, puis mettez un seul renvoi en attente. Le message **Renvoi en attente — Une nouvelle tentative d’envoi a été programmée.** n’est pas le résultat final : examinez la nouvelle ligne.

Supprimer le point efface définitivement son historique d’envoi sans rappeler les charges utiles déjà reçues. Conservez d’abord les preuves non secrètes. Le renouvellement du secret est aussi immédiat et irréversible pour l’ancien.

<figure class="help-screenshot"><a href="/screenshots/zapier-setup-2026-10-10.webp"><img src="/screenshots/zapier-setup-2026-10-10.webp" alt="Page Zapier de dosya distinguant l’automatisation gérée par Zapier d’un point de terminaison webhook personnalisé et de son journal Deliveries." width="1160" height="800" loading="lazy" decoding="async" /></a><figcaption>Pour un récepteur HTTPS personnalisé, utilisez **Intégrations → Webhooks** et ses enregistrements d’envoi. La page d’invitation Zapier montrée ici suit un processus distinct de connexion et d’historique. <a href="/screenshots/zapier-setup-2026-10-10.webp">Voir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

Un nouvel envoi de test atteint le point HTTPS voulu, passe une fois la vérification de signature du corps brut, renvoie une réponse de réussite avant le délai et ne produit pas d’effet en double.

## Transmettez des preuves corrélées à l’assistance

Fournissez les ID de point, d’événement et d’envoi, le type d’événement, l’heure de tentative UTC/locale, le statut de réponse, le nombre de tentatives, l’extrait ou l’erreur expurgés, le framework du récepteur et l’arrivée ou non à la périphérie et à l’application. Excluez le secret de signature, la signature complète, les en-têtes d’autorisation, les champs privés et les identifiants d’accès.

## Guides associés

- [Créer un webhook](/developers/webhook-create)
- [Vérifier les signatures](/developers/webhook-signatures)
- [Examiner les envois](/developers/webhook-deliveries)
