---
{
  "articleId": "hc-s3-troubleshoot",
  "locale": "fr",
  "revision": 1,
  "title": "Dépannez l’authentification et l’accès S3 dosya",
  "summary": "Selon le code S3, corrigez les identifiants, les paramètres SigV4, l’espace de travail imposé, les droits, les limites de fichiers, le quota ou la fréquence des requêtes.",
  "category": "troubleshooting",
  "articleSlug": "s3",
  "status": "published",
  "lastReviewed": "2026-10-29",
  "verification": "Sources vérifiées le 14/10/2026 : apps/web/src/pages/integrations/s3.tsx ; apps/api/src/lib/s3/auth.ts ; apps/api/src/lib/s3/router.ts ; apps/api/src/lib/s3/operations/list-buckets.ts ; apps/api/src/lib/s3/operations/list-objects.ts ; apps/api/src/lib/s3/operations/put-object.ts ; apps/api/src/lib/s3/operations/complete-multipart.ts ; apps/api/src/lib/s3/operations/delete-object.ts ; apps/api/src/lib/api-key-limits.ts ; apps/api/src/lib/usage/enforce.ts. Aucune requête S3 de production exécutée.",
  "related": [
    "hc-s3-connect",
    "hc-s3-permissions"
  ],
  "keywords": [
    "erreur SignatureDoesNotMatch S3 dosya",
    "erreur S3 InvalidAccessKeyId",
    "erreur S3 AccessDenied",
    "erreur S3 SlowDown"
  ],
  "sourceRevision": 6,
  "sourceHash": "0396cd322a6ffa030de43a2d47cf0c2d9fbef02d3799d853001d16fb515119b4"
}
---
Conservez le code d’erreur S3 complet, le message, le statut HTTP et l’heure de requête avant de modifier le profil client. L’authentification précède le droit de protocole, la restriction à un espace de travail, l’appartenance, l’ancrage de dossier, le rôle et les règles d’importation. Corriger un niveau peut donc révéler le refus suivant.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/s3-workflow-map-2026-10-14.webp" data-light-href="/screenshots/s3-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/s3-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/s3-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/s3-workflow-map-2026-10-14.webp" alt="Diagnostic S3 : valider la paire d’accès DOSYA et le profil SigV4 avec adressage par chemin, lister l’espace de travail imposé, puis tester une opération d’objet autorisée." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Commencez par lister un compartiment ou préfixe en lecture seule. Ne tentez d’importer ou de supprimer qu’une fois l’identité, l’espace de travail et la visibilité corrects. <a class="workflow-map-full" href="/screenshots/s3-workflow-map-2026-10-14.webp" data-light-href="/screenshots/s3-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/s3-workflow-map-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Étapes

Copiez les valeurs actuelles d’**Intégrations → S3** et de la ligne de clé API correspondante :

| Champ du client | Valeur requise |
| --- | --- |
| Point de terminaison | `https://api.dosya.dev/s3` |
| Région | `us-east-1` |
| Signature | AWS Signature Version 4 |
| Adressage | Par chemin : `forcePathStyle: true` dans le SDK AWS JavaScript |
| Clé d’accès | ID généré commençant par `DOSYA`, pas la clé API `dos_…` |
| Clé secrète | Secret S3 de 40 caractères associé à cet ID d’accès |
| Compartiment | ID exact d’espace de travail, comme `ws_example`, pas son nom |

Ne placez pas le compartiment dans le nom d’hôte. Une clé limitée à un dossier garde l’ID d’espace de travail comme compartiment et traite les clés d’objets relativement à l’ancrage. Si l’ancrage est `Projects`, la clé `checks/a.txt` atteint `Projects/checks/a.txt`. Ajouter encore `Projects/` vise un mauvais chemin imbriqué.

Le secret S3 ne peut pas être récupéré ensuite. Si la ligne affiche **(la clé secrète ne peut pas être récupérée : révoquez la clé et recréez-en une pour la renouveler)** et que le secret stocké dans le client est perdu, créez une nouvelle clé et une paire d’identifiants. Mettez à jour les clients concernés, validez le remplacement, puis révoquez l’ancienne clé. La révocation est définitive, sans supprimer les fichiers.

## Identifiez la réponse exacte

| Résultat S3 | Cause à vérifier | Solution |
| --- | --- | --- |
| `InvalidAccessKeyId` / **The access key ID does not exist** | ID d’accès erroné, clé révoquée ou expirée, ou clé `dos_…` collée | Copiez l’ID d’accès `DOSYA…` de la bonne ligne. Si elle n’est plus active, créez une paire de remplacement. |
| `SignatureDoesNotMatch` / **The request signature does not match** | Secret non associé à l’ID d’accès ou point de terminaison, chemin ou paramètres signés différents | Ressaisissez le secret associé, le point de terminaison, la région et l’adressage par chemin. Abandonnez la requête refusée et laissez le SDK en signer une nouvelle. |
| `AccessDenied` / **This API key is not permitted to use the S3 gateway** | La restriction de protocoles exclut S3 | Créez ou remplacez la clé avec l’option **Passerelle S3** sélectionnée dans Protocoles. |
| **This API key is pinned to a different workspace** | Le compartiment diffère de l’espace de travail imposé par la clé | Utilisez l’ID du compartiment de cet espace de travail ou créez une autre clé au périmètre restreint. |
| **This role is not permitted to use the S3 gateway** | Le rôle du membre n’autorise pas S3 | Demandez au propriétaire ou à un administrateur de l’espace de travail d’accorder le droit S3 au rôle. Une clé plus large ne contourne pas le rôle. |
| `NoSuchBucket`, objet absent ou liste étonnamment vide | ID d’espace de travail erroné, chemin relatif au dossier, restriction du membre, état masqué ou verrouillé, ou corbeille | Listez le compartiment ou la racine autorisés et formez le chemin à partir des noms reçus. Comparez avec Fichiers dans dosya sous le compte du propriétaire de la clé. |
| **Upload not allowed**, **Creating folders is not allowed** ou **Object is locked** | Portée ou rôle interdisant l’opération, ou destination verrouillée | Choisissez une opération et une destination autorisées. N’élargissez pas la clé avant de vérifier le rôle. |
| `EntityTooLarge` | L’objet dépasse une règle de taille ou une limite active de clé ou de rôle | Lisez le message reçu, utilisez un fichier accepté ou faites modifier la limite réelle par un administrateur autorisé. |
| `QuotaExceeded` | Stockage disponible insuffisant dans l’espace de travail | Libérez de l’espace ou augmentez sa capacité de stockage avant une autre importation multipart. |
| 429 XML `SlowDown` | Une règle explicite de requêtes, transferts ou octets refuse l’opération | Respectez `Retry-After`, si présent. Réduisez les transferts parallèles pour une limite de simultanéité. Les quotas d’octets exigent une réinitialisation ou une modification autorisée de limite. |
| 429 JSON **Too many requests** | Limite à l’entrée atteinte : 600 requêtes/minute par utilisateur ou 1 200/minute par IP | Attendez `Retry-After`, réduisez la fréquence des interrogations ou listages et espacez les clients partageant l’identité ou l’adresse. |

Pour une requête présignée, `X-Amz-Expires` doit être un entier de 1 à 604 800 secondes. **Request has expired** indique que sa durée signée est écoulée. Générez une URL neuve sans modifier ses paramètres : changer un paramètre signé invalide la signature.

## Résultat attendu

1. Listez le compartiment exact de l’espace de travail ou son préfixe autorisé. Découvrir le compartiment prouve sa visibilité, pas le droit d’importer ou de supprimer.
2. Téléchargez un objet connu sans risque vers un nouveau chemin local. Comparez sa taille ou son SHA-256 à la source.
3. Si la clé et le rôle autorisent l’importation, envoyez des octets de test sous un nom unique vers un préfixe jetable autorisé. Attendez HTTP 200, puis actualisez **Fichiers** et téléchargez l’objet pour comparer.
4. Abandonnez toute importation multipart en échec via le client. Une annulation locale peut laisser des parties inachevées.

Le listage renvoie au plus 1 000 entrées par page : le client doit suivre les jetons de continuation. Les numéros de partie multipart vont de 1 à 10 000, avec au plus 5 Gio par partie au niveau du protocole. Les limites effectives d’objet, de stockage, d’identifiant et de rôle peuvent être bien inférieures.

## Comprenez les changements réussis mais inattendus

Importer vers un chemin dosya existant crée une version du fichier, sans ID de version AWS. Les règles d’historique et de conservation s’appliquent toujours. Supprimer un objet admissible le place dans la corbeille, révoque ses liens de partage et peut renvoyer 204 même s’il était déjà absent. La corbeille occupe le stockage jusqu’à la purge. Une purge définitive est irréversible.

La passerelle ne fournit pas l’administration AWS IAM/ACL, les règles de cycle de vie, la réplication, le versionnage S3 ni Object Lock ou la conservation légale. Écrire la configuration de fonctions non prises en charge renvoie `NotImplemented`. Si un outil exige ces garanties, changer d’identifiants ne rendra pas cet usage compatible.

<figure class="help-screenshot"><a href="/screenshots/api-key-restrictions-2026-10-10.webp"><img src="/screenshots/api-key-restrictions-2026-10-10.webp" alt="Nouvelle clé API dosya : protocole S3, restriction à un espace de travail, périmètre de dossiers, expiration et conditions d’usage." width="582" height="867" loading="lazy" decoding="async" /></a><figcaption>Vérifiez les restrictions de protocole et d’espace de travail de la clé parente de la paire S3. Chaque restriction s’applique encore après vérification de la signature. <a href="/screenshots/api-key-restrictions-2026-10-10.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Demandez de l’aide sans exposer les identifiants

Si un listage minimal échoue encore, indiquez le client et sa version, le point de terminaison, la région, le mode d’adressage, l’ID de compartiment, la méthode, le préfixe d’objet, le statut HTTP, le code/message S3, l’heure approximative et le fuseau, ainsi que toute restriction à un espace de travail ou dossier. Masquez l’ID d’accès si votre politique l’exige. N’envoyez jamais le secret, l’en-tête `Authorization`, les paramètres présignés ni le chemin privé complet de l’objet.

## Guides associés

- [Connectez S3](/integrations/s3-connect)
- [Restreignez les droits S3](/developers/s3-permissions)