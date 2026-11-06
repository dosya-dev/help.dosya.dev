---
{
  "articleId": "hc-s3-fix-signature-time-error",
  "locale": "fr",
  "revision": 1,
  "title": "Corrigez une erreur de date de signature S3",
  "summary": "Distinguez une signature S3 incorrecte d’une présignature expirée, vérifiez l’horloge du système signataire et retestez une requête dosya en lecture seule nouvellement signée.",
  "category": "integrations",
  "articleSlug": "s3-fix-signature-time-error",
  "status": "published",
  "lastReviewed": "2026-10-29",
  "verification": "Vérifié le 14/10/2026 à partir du code et des tests du dépôt local. Sources locales : apps/api/src/lib/s3/auth.ts ; apps/api/src/lib/s3/auth.presign-expiry.unit.test.ts ; apps/api/src/lib/api-key-auth.ts ; apps/api/src/pages/s3/[...path].ts ; apps/api/src/lib/s3/xml.ts ; apps/api/src/lib/s3/operations/list-objects.ts ; apps/web/src/pages/integrations/s3.tsx ; apps/web/src/components/api-keys/api-keys-section.tsx ; apps/api/src/pages/api/me/api-keys/s3-credentials.ts. Le code confirme l’absence de réponse RequestTimeTooSkewed et de tolérance de décalage pour les en-têtes ordinaires ou les présignatures futures. Références officielles : https://docs.aws.amazon.com/cli/latest/userguide/cli-chap-troubleshooting.html ; https://docs.aws.amazon.com/cli/latest/userguide/cli-configure-files.html ; https://docs.aws.amazon.com/cli/latest/topic/s3-config.html ; https://support.apple.com/guide/mac-help/set-the-date-and-time-mchlp2996/mac ; https://learn.microsoft.com/windows-server/networking/windows-time-service/windows-time-service-tools-and-settings ; https://www.freedesktop.org/software/systemd/man/latest/timedatectl.html. Commandes externes tirées des sources et vérifiées sur des jeux d’essai locaux temporaires lorsque cela est indiqué. Aucun identifiant de production utilisé ni aucune écriture distante effectuée. Les captures existantes conservent leur périmètre de vérification initial. Sources officielles complémentaires vérifiées : https://github.com/systemd/systemd/blob/main/man/timedatectl.xml ; https://docs.aws.amazon.com/cli/latest/userguide/cli-configure-envvars.html. Correction après relecture : l’ancienne illustration a été remplacée par un schéma du processus tiré des sources et conforme au guide actuel. Les deux thèmes 1200x675 ont été inspectés, sans texte coupé, sur page étroite et en taille réelle. Les schémas montrent les étapes des commandes, sans inventer d’interface. Correction ciblée vérifiée le 22/10/2026 dans apps/api/src/pages/api/me/api-keys/[id].ts, apps/api/src/lib/kv-cache.ts et apps/help/src/content/articles/revoke-api-key.md : distinguer perte du secret et exposition suspectée, révoquer en priorité en cas d’exposition et conserver la réserve documentée sur la propagation dans les caches. La date de relecture de l’article complet et les captures conservent leur portée initiale. Aucun identifiant modifié ni aucune requête distante exécutée.",
  "related": [
    "hc-s3-connect",
    "hc-s3-troubleshoot"
  ],
  "keywords": [
    "corriger erreur S3 RequestTimeTooSkewed",
    "erreur SignatureDoesNotMatch",
    "URL présignée expirée",
    "horloge signature S3"
  ],
  "sourceRevision": 6,
  "sourceHash": "b79a5f8a8d71fac20fa3c7435580aecf2ef753a4f4595b94def06bfca46f575a"
}
---
Lisez les champs **Code** et **Message** exacts de la réponse S3 avant de changer l’horloge ou les identifiants. `RequestTimeTooSkewed`, `SignatureDoesNotMatch` et une URL présignée expirée désignent des erreurs différentes. La passerelle dosya actuelle renvoie les deux derniers cas décrits ci-dessous. Elle ne fournit **pas** de réponse `RequestTimeTooSkewed` ni de tolérance documentée au décalage d’horloge des requêtes ordinaires.

<figure class="help-screenshot"><a class="process-diagram-link" href="/screenshots/s3-fix-signature-time-error-help-workflow-2026-10-14.webp" data-light-href="/screenshots/s3-fix-signature-time-error-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/s3-fix-signature-time-error-help-workflow-2026-10-14-dark.webp"><picture class="process-diagram"><source data-theme-source="dark" media="not all" srcset="/screenshots/s3-fix-signature-time-error-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/s3-fix-signature-time-error-help-workflow-2026-10-14.webp" alt="Schéma du processus : distinguer signature incorrecte et présignature expirée, vérifier le système signataire, créer une nouvelle requête et tester un listage de compartiment en lecture seule." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Schéma du processus : distinguer signature incorrecte et présignature expirée, vérifier le système signataire, créer une nouvelle requête et tester un listage de compartiment en lecture seule. <a class="process-diagram-full" href="/screenshots/s3-fix-signature-time-error-help-workflow-2026-10-14.webp" data-light-href="/screenshots/s3-fix-signature-time-error-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/s3-fix-signature-time-error-help-workflow-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Avant de commencer : identifiez l’erreur réelle

Enregistrez le statut, les champs XML Code/Message expurgés d’une opération refusée, la version du client et l’hôte/chemin réellement utilisés. Le XML d’authentification dosya inclut **RequestId**, actuellement `0`, sans garantir de champ d’heure serveur ni de décalage maximal. Retirez Authorization, les secrets S3 et toute la chaîne de paramètres présignés avant de partager quoi que ce soit.

| Réponse | Sens dans l’implémentation dosya actuelle |
| --- | --- |
| 403 `SignatureDoesNotMatch` / `The request signature does not match` | La signature SigV4 recalculée diffère. Vérifiez l’association du secret à la clé ou les données signées modifiées. Ce message seul ne prouve pas une horloge incorrecte. |
| 403 `AccessDenied` / `Request has expired` | L’horodatage signé de la requête présignée, augmenté de sa durée déclarée, est dépassé. |
| 400 `InvalidRequest` / `X-Amz-Expires is required for presigned requests` | La requête authentifiée par paramètres omet la durée de validité obligatoire. |
| 400 `InvalidRequest` / `X-Amz-Expires must be an integer between 1 and 604800 seconds` | La durée déclarée est invalide. Régénérez la requête au lieu de la modifier. |
| 400 `InvalidRequest` / `Invalid X-Amz-Date` | La date présignée ne suit pas le format `YYYYMMDDTHHMMSSZ` de l’analyseur. |
| 403 `AccessDenied` / `Missing X-Amz-Date` | La requête signée par en-têtes n’a pas d’horodatage. |
| 403 `InvalidAccessKeyId` | L’identifiant d’accès est invalide, révoqué, expiré ou indisponible. Synchroniser l’heure ne rétablit pas la clé. |

La durée de présignature vérifiée va de **1 à 604 800 secondes (sept jours)**. Le serveur accepte l’instant exact d’expiration et refuse tout instant ultérieur. Le code actuel d’authentification par en-têtes n’a pas de contrôle général « ±5/15 minutes » ; celui de présignature n’a pas non plus de tolérance aux dates futures. Ne comptez pas réutiliser une ancienne signature d’en-tête et ne supposez pas qu’une tolérance AWS s’applique : générez une requête neuve à chaque tentative.

Si le client indique **RequestTimeTooSkewed**, vérifiez que la requête réseau est bien allée à `api.dosya.dev/s3`, pas à AWS, à un autre service ou à un proxy. L’explication du client peut résumer une réponse sous-jacente différente. Le [guide de dépannage AWS](https://docs.aws.amazon.com/cli/latest/userguide/cli-chap-troubleshooting.html) explique les erreurs de signature AWS liées à l’horloge. Il ne définit aucune règle temporelle dosya.

## Étapes : vérifiez l’heure du système signataire

1. Suspendez la tâche automatisée en échec pour arrêter le renvoi des mêmes données signées. Repérez où la signature est créée : ordinateur, conteneur, agent de compilation ou serveur applicatif. Corriger l’horloge du navigateur ne répare pas une signature créée ailleurs.
2. Inspectez l’heure UTC de ce système. Les commandes ci-dessous affichent seulement l’heure et l’état, sans modifier la machine :

```sh
# macOS or Linux
 date -u '+%Y-%m-%dT%H:%M:%SZ'
# Linux systems that use systemd (not every container has it)
 timedatectl status
```

```powershell
# Windows PowerShell
(Get-Date).ToUniversalTime().ToString('yyyy-MM-ddTHH:mm:ssZ')
w32tm /query /status
```

3. Comparez avec une source de temps fiable utilisée par votre organisation. UTC représente le même instant dans tous les fuseaux. Changer le fuseau d’affichage seul ne synchronise pas l’horloge. L’en-tête HTTP Date d’un serveur peut révéler de gros écarts, mais ce n’est pas un service de synchronisation de référence. Les proxys et les caches peuvent le rendre trompeur.
4. Si l’heure est fausse, utilisez le réglage automatique prévu par le système ou le service de temps de votre administrateur. Sous macOS, les paramètres de date et d’heure proposent l’automatisation. Sous Windows, ils proposent les contrôles de synchronisation. Sous Linux avec systemd, vérifiez l’état NTP indiqué. Sur les appareils gérés, les machines virtuelles et les conteneurs, l’administrateur de l’hôte peut devoir réparer la synchronisation. Revérifiez l’heure UTC après modification.

Ces commandes peuvent exiger un service ou un droit sur votre système. Un échec de `timedatectl` ou `w32tm` ne prouve pas que les identifiants dosya sont invalides. Synchronisez le système signataire sans désactiver la vérification HTTPS ni élargir les droits de la clé.

## Étapes : testez une nouvelle signature en lecture seule

Utilisez un profil AWS CLI v2 bien configuré, ici `dosya-help-check`. Il doit contenir la paire identifiant d’accès/secret **S3**, avec `us-east-1` et `s3.addressing_style` réglé sur `path`. Obtenez la paire via **Profil → Clés API**, dépliez une clé autorisant S3 et sélectionnez **Identifiants S3 → Activer**. Le secret n’est disponible que dans cette fenêtre de génération. Pour le diagnostic, utilisez une clé **Read only**, restreinte à votre espace de travail et autorisant la passerelle S3. Votre rôle doit aussi autoriser S3 et le listage.

Configurez le profil de façon interactive avec `aws configure --profile dosya-help-check`, sans passer le secret en argument du shell. N’écrasez jamais un profil existant sans rapport. Activez l’adressage par chemin avec `aws configure set s3.addressing_style path --profile dosya-help-check`. Remplacez `ws_example` ci-dessous par la valeur **Bucket** affichée dans **Intégrations → S3** :

```sh
aws --profile dosya-help-check --region us-east-1 --endpoint-url https://api.dosya.dev/s3 s3api list-objects-v2 --bucket ws_example --max-keys 1 --no-paginate
```

Cette commande signe une nouvelle requête. Réessayer une URL présignée enregistrée ne le fait pas. Attendez une page de résultats, éventuellement sans Contents si l’emplacement est vide, et un code CLI zéro. Le listage en lecture seule ne remplace ni ne supprime de fichiers. Un nouveau refus lié au protocole, au rôle, à l’IP, aux horaires ou à l’usage indique que le problème d’heure ou de signature est résolu, mais que l’accès reste à corriger. La clé ne dépasse pas votre rôle. Aucun forfait supérieur n’est requis pour corriger la signature, mais les quotas habituels et le nombre de clés restent limités.

## Liens présignés, proxys et signatures incorrectes

**URL expirée.** Demandez à l’application fiable qui l’a générée d’en créer une autre après correction de l’heure du système signataire. N’allongez pas `X-Amz-Expires`, ne réécrivez pas `X-Amz-Date` et ne retirez pas de paramètres à la main : ils font partie de la signature. Une URL présignée porte un identifiant. Réservez-la à son destinataire prévu et ne la collez jamais dans un diagnostic public. La régénération crée une URL neuve, pas un partage public dosya permanent. Révoquer son identifiant parent supprime aussi l’accès.

**Horloge correcte, mais SignatureDoesNotMatch persiste.** Associez l’ID `DOSYA…` au secret généré pour cette clé précise. Vérifiez la présence de `/s3` dans le point de terminaison et l’adressage par chemin. La méthode signée, le chemin d’objet, les paramètres encodés, l’en-tête Host et celui du hachage du corps doivent arriver inchangés. Un proxy réécrivant un élément signé peut invalider la signature. Vérifiez le profil choisi par la tâche en échec. Sans l’option explicite `--profile`, les commandes peuvent choisir les identifiants de l’environnement. Inspectez les sources prévues en privé avec `aws configure list --profile dosya-help-check`.

**Requête en cache ou rejouée.** Désactivez la réutilisation d’en-têtes Authorization ou d’URL présignées enregistrés. Laissez le SDK signer chaque requête à l’envoi. Renvoyer les mêmes octets garde l’ancienne expiration. Si un test direct évite un proxy, comparez les comportements avec une signature neuve pour chaque route, sans réutiliser une signature entre des hôtes différents.

**Secret perdu ou exposé.** Le contrôle S3 **Actif · afficher** ne récupère pas le secret. En cas de perte sans exposition suspectée, créez des identifiants de remplacement, configurez le système signataire concerné, validez le remplacement, puis révoquez l’ancienne clé. Si vous suspectez une exposition, révoquez d’abord la clé API exposée et acceptez l’arrêt temporaire du client. Ne la gardez pas active pendant le test du remplacement. La révocation est irréversible et touche tous les clients de cette clé ou paire, sans modifier les fichiers cloud. L’invalidation des caches commence à la révocation, mais d’autres instances isolées ou caches en périphérie peuvent conserver temporairement l’autorisation. Vérifiez le refus de l’ancien identifiant par une requête sans risque en lecture seule. Ne renouvelez pas les clés d’autres clients pour une seule requête mal formée.

## Résultat attendu

Une nouvelle requête en lecture seule réussit sur le compartiment dosya voulu ou renvoie un refus d’accès précis à diagnostiquer séparément. Aucune modification de données n’a été nécessaire pour vérifier la signature. Notez en privé le système signataire corrigé, le point de terminaison et l’horodatage pour que la tâche planifiée réutilise cette configuration.

## Guides associés

- [Profil AWS CLI et test de transfert](/integrations/s3-aws-cli-connect)
- [Champs de connexion S3 et périmètre des droits](/integrations/s3-connect)
- [Dépannez les autres erreurs d’accès S3](/troubleshooting/s3)