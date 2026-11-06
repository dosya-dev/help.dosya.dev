---
{
  "articleId": "hc-webhook-deliveries",
  "locale": "fr",
  "revision": 1,
  "title": "Examiner et relancer les envois de webhook",
  "summary": "Consultez l’état d’un envoi de webhook, sa réponse, ses délais de reprise et ses ID. Corrigez le service récepteur, puis renvoyez l’événement sans risque.",
  "category": "developers",
  "articleSlug": "webhook-deliveries",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Sources examinées le 2026-10-14. Champs d’envoi, libellés d’interface, pagination, intervalles de reprise, délai maximal, capture des réponses, renvoi, limites de fréquence et désactivation automatique vérifiés dans apps/web/src/pages/integrations/webhooks.tsx, apps/api/src/pages/api/webhooks/[id]/deliveries/index.ts, apps/api/src/pages/api/webhooks/[id]/deliveries/[did]/redeliver.ts, apps/api/src/lib/webhooks/deliver.ts, apps/api/src/lib/webhooks/deliver.unit.test.ts, apps/api/src/lib/webhooks/retry.ts, apps/api/src/lib/webhooks/retry.unit.test.ts, apps/api/src/pages/api/internal/webhooks/retry.ts. Preuves du dépôt local uniquement. Aucune requête de production.",
  "related": [
    "hc-webhook-events",
    "hc-webhook-signature",
    "hc-webhook-troubleshoot"
  ],
  "keywords": [
    "journal d’envoi de webhook",
    "nouvelle tentative de webhook",
    "renvoi de webhook",
    "état d’échec de webhook",
    "délai de webhook dépassé"
  ],
  "sourceRevision": 6,
  "sourceHash": "df1f66ae3c7a76f1be503c95aac1d1917e0893d73dfb02ec094720be7809770a"
}
---
Le journal d’envoi montre les tentatives de dosya, la prochaine reprise prévue et la réponse du récepteur. Distinguez ainsi un problème de génération d’événement d’un échec de réseau, de signature ou d’application. Corrigez le récepteur avant tout renvoi manuel.

## Étapes

Ouvrez [Intégrations → Webhooks](https://app.dosya.dev/integrations/webhooks), activez l’espace de travail voulu, trouvez le point de terminaison et sélectionnez **Envois**. **Envois récents** affiche dix lignes par page avec ces colonnes :

- **Événement** indique le champ `event_type` suivi, par exemple `file.uploaded`.
- **Créé** indique l’ajout de l’enregistrement d’envoi.
- **Statut** vaut **En attente**, **Réussite** ou **En erreur**.
- **Réponse** affiche le code HTTP, `Error` pour un échec de transport enregistré, ou `-` si aucun résultat n’est encore stocké.
- **Tentatives** compte les requêtes terminées, première comprise.
- Le champ **Prochaine tentative** n’est renseigné que si un envoi en échec reste en attente.

Survolez **Réponse** pour lire l’erreur ou l’extrait de réponse. dosya conserve au plus les 500 premiers caractères. Renvoyez donc un bref corps neutre, comme `ok`. N’y recopiez ni jetons, ni données personnelles, ni traces de pile, ni données de la requête.

Chaque requête sortante porte `X-Dosya-Event-Id` et `X-Dosya-Delivery-Id`. Les tentatives automatiques d’un envoi conservé gardent les mêmes ID. L’action manuelle **Renvoyer** crée un nouvel ID d’envoi, en gardant l’ID d’événement et les données JSON d’origine. Dédupliquez le traitement métier par ID d’événement pour sécuriser les deux cas.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/webhook-deliveries-workflow-map-2026-10-14.webp" data-light-href="/screenshots/webhook-deliveries-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/webhook-deliveries-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/webhook-deliveries-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/webhook-deliveries-workflow-map-2026-10-14.webp" alt="Schéma de dépannage d’un envoi de webhook dosya : ligne du journal, correction du récepteur, renvoi et vérification sans doublons." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Partez des ID d’événement et d’envoi, corrigez l’échec enregistré, puis prouvez que le même événement ne peut pas produire une seconde action métier. <a class="workflow-map-full" href="/screenshots/webhook-deliveries-workflow-map-2026-10-14.webp" data-light-href="/screenshots/webhook-deliveries-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/webhook-deliveries-workflow-map-2026-10-14-dark.webp">Voir la capture en taille réelle</a>.</figcaption></figure>

## Comprenez les reprises automatiques

Tout code HTTP de 200 à 299 est une réussite. Une réponse hors 2xx, une erreur réseau, une URL refusée ou l’absence de réponse complète du récepteur en **10 secondes** comptent comme un échec. dosya peut suivre une redirection HTTPS autorisée ; une autre reste un échec hors 2xx.

Il y a **six tentatives au total**. Après l’échec de la première, immédiate, les suivantes sont prévues après **30 secondes, 2 minutes, 10 minutes, 1 heure et 6 heures**. L’attente dans la file et le réseau peuvent allonger le délai observé. Après le sixième échec, l’envoi passe à **En erreur** sans prochaine tentative.

Un point de terminaison devient **Désactivé** après 15 tentatives d’envoi consécutives en échec, tous événements confondus. Une réussite remet cette série à zéro. Quand la carte indique **Désactivation automatique après des échecs répétés**, corrigez d’abord le récepteur, puis choisissez **Réactiver**. Le compteur est effacé, mais les événements du produit manqués ne sont pas envoyés rétroactivement.

## Diagnostiquez une tentative en échec

1. Copiez l’ID d’événement, l’ID d’envoi, le type d’événement, la réponse HTTP et l’heure enregistrée dans le dossier d’incident. Excluez signature et secret de signature.
2. Rapprochez l’ID d’envoi du journal d’accès du récepteur. Sans requête, suspectez DNS, TLS, validation d’adresse publique, pare-feu ou délai dépassé.
3. Pour une réponse 4xx, examinez l’analyse de signature, la route ou le middleware d’authentification du récepteur. Pour une réponse 5xx, corrigez l’échec de l’application avant de réessayer.
4. Vérifiez que le gestionnaire lit le corps intact et valide `X-Dosya-Signature` avant d’analyser le JSON.
5. Ne rejouez les données capturées que dans un environnement de test contrôlé, avec une signature volontairement invalide pour le test négatif. Ne contournez jamais la vérification en production pour faire passer la ligne au vert.
6. Faites conserver durablement au récepteur la trace de déduplication et la tâche en file avant de renvoyer 2xx.

Si **Envois** ne s’ouvre pas, la gestion des webhooks exige d’être membre de cet espace de travail avec le droit `manage_settings`. L’API REST requiert aussi un identifiant à accès total, sinon elle renvoie `API key scope 'full' required`.

## Renvoyez après correction

Sélectionnez **Renvoyer** sur la ligne concernée. La notification **Renvoi en attente** indique la création d’un nouvel enregistrement d’envoi, pas encore son acceptation par le récepteur. Revenez à la page 1, actualisez **Envois récents** et cherchez la nouvelle ligne. Une réussite doit afficher une réponse 2xx et une tentative.

La séquence REST est la suivante :

```bash
curl --fail-with-body --silent --show-error \
  "https://api.dosya.dev/api/webhooks/$DOSYA_WEBHOOK_ID/deliveries?page=1&per_page=25" \
  -H "Authorization: Bearer $DOSYA_API_KEY"

curl --fail-with-body --silent --show-error --request POST \
  "https://api.dosya.dev/api/webhooks/$DOSYA_WEBHOOK_ID/deliveries/$DOSYA_DELIVERY_ID/redeliver" \
  -H "Authorization: Bearer $DOSYA_API_KEY"
```

La route de liste accepte `page` et ramène `per_page` dans la plage **10–100**, avec 25 par défaut. Sans point de terminaison, elle renvoie `Webhook not found` ; si l’envoi n’y appartient pas, `Delivery not found`. Le renvoi manuel permet **20 appels par utilisateur en 300 secondes**. Au-delà, il peut renvoyer 429 avec `Retry-After`.

<figure class="help-screenshot"><a href="/screenshots/zapier-setup-2026-10-10.webp"><img src="/screenshots/zapier-setup-2026-10-10.webp" alt="Écran de configuration dosya pour Zapier, sans historique d’envoi des points de terminaison webhook personnalisés." width="1160" height="800" loading="lazy" decoding="async" /></a><figcaption>L’état d’un envoi de webhook personnalisé se trouve dans **Intégrations → Webhooks**, et non sur la page distincte de configuration Zapier. <a href="/screenshots/zapier-setup-2026-10-10.webp">Voir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

L’envoi de remplacement passe au statut **Réussite**, le journal du récepteur concorde avec ses ID d’envoi et d’événement, et l’état en aval change une seule fois. Gardez la ligne d’échec d’origine comme preuve d’incident : supprimer le webhook efface définitivement le point de terminaison et tout son historique d’envoi.

## Guides associés

- [Choisir les types d’événements suivis](/developers/webhook-events)
- [Vérifier les signatures avant traitement](/developers/webhook-signatures)
- [Résoudre les échecs d’envoi de webhook](/troubleshooting/webhooks)
