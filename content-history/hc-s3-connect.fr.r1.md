---
{
  "articleId": "hc-s3-connect",
  "locale": "fr",
  "revision": 1,
  "title": "Connecter un client compatible S3",
  "summary": "Configurez l’accès S3 par chemin avec un compartiment d’espace de travail et des identifiants S3 générés. Vérifiez les transferts et les opérations prises en charge avec leurs limites.",
  "category": "integrations",
  "articleSlug": "s3-connect",
  "status": "published",
  "lastReviewed": "2026-10-29",
  "verification": "Code et tests du dépôt local examinés le 14/10/2026. Éléments locaux : apps/web/src/pages/integrations/s3.tsx, apps/web/src/lib/integrations.ts, apps/web/src/components/api-keys/create-key-dialog.tsx, apps/web/src/components/api-keys/api-keys-section.tsx, apps/api/src/pages/api/me/api-keys/s3-credentials.ts, apps/api/src/pages/api/me/api-keys/s3-credentials.unit.test.ts, apps/api/src/lib/api-key-limits.ts, apps/api/src/lib/s3/auth.ts, apps/api/src/lib/s3/router.ts, apps/api/src/pages/s3/[...path].ts, apps/api/src/lib/s3/operations/list-buckets.ts, apps/api/src/lib/s3/operations/list-objects.ts, apps/api/src/lib/s3/operations/put-object.ts, apps/api/src/lib/s3/operations/get-object.ts, apps/api/src/lib/s3/operations/delete-object.ts, apps/api/src/lib/s3/operations/delete-objects.ts, apps/api/src/lib/s3/operations/upload-part.ts, apps/api/src/lib/s3/operations/create-multipart.ts, apps/api/src/lib/s3/operations/complete-multipart.ts, apps/api/src/lib/s3/operations/subresources.ts, apps/api/src/lib/usage/plan-limits.ts, apps/api/src/lib/versioned-write.ts, apps/api/src/pages/api/internal/files/trim-versions.ts, apps/api/src/pages/api/internal/files/purge-trash.ts, src/pages/developer/s3.astro. Commandes externes tirées des sources et vérifiées sur des jeux d’essai locaux temporaires lorsque précisé. Aucun identifiant de production ni écriture distante utilisés. Les captures existantes conservent leur portée de vérification d’origine. Visibilité : apps/api/src/lib/hidden/decide.ts, apps/api/src/lib/hidden/visibility.ts. Réponses de limitation de fréquence : apps/api/src/lib/rate-limit.ts, apps/api/src/lib/usage/enforce.ts.",
  "related": [
    "hc-api-key-protocols",
    "hc-api-key-folder"
  ],
  "keywords": [
    "connecter un client S3 au stockage compatible",
    "point d’accès S3",
    "adressage par chemin",
    "compartiment d’espace de travail",
    "identifiants S3"
  ],
  "sourceRevision": 6,
  "sourceHash": "3d080e171b3ef533380247f39cc349904036e883b0dc8b8dcd3e3363d40c2ac0"
}
---
Connectez votre client S3 à `https://api.dosya.dev/s3` avec l’**adressage par chemin**, la région `us-east-1` et la paire d’identifiants S3 liée à une clé API dosya. Le compartiment est un ID d’espace de travail, pas son nom d’affichage. La passerelle expose les fichiers ordinaires. L’administration des compartiments AWS et les fonctions d’immutabilité ne sont pas prises en charge.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/s3-connect-workflow-map-2026-10-14.webp" data-light-href="/screenshots/s3-connect-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/s3-connect-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/s3-connect-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/s3-connect-workflow-map-2026-10-14.webp" alt="Processus « Connecter un client compatible S3 » : créer une clé restreinte autorisant S3, télécharger et comparer l’échantillon, puis révoquer la clé de test." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Processus « Connecter un client compatible S3 » : créer une clé restreinte autorisant S3, télécharger et comparer l’échantillon, puis révoquer la clé de test. <a class="workflow-map-full" href="/screenshots/s3-connect-workflow-map-2026-10-14.webp" data-light-href="/screenshots/s3-connect-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/s3-connect-workflow-map-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Avant de commencer

Choisissez l’espace de travail voulu et ouvrez **Intégrations → S3**. Les **Paramètres de connexion** affichent Point d’accès, Région et Compartiment pour cet espace. Si la page indique **Votre rôle ne permet pas d’utiliser la passerelle S3**, demandez l’accès S3 au propriétaire ou à l’admin avant de configurer le client. Les droits de lister, importer, télécharger et supprimer s’appliquent séparément.

S3 fonctionne avec le forfait gratuit, dans ses quotas de stockage et de téléchargement. La création de clés API est plafonnée à trois pour les utilisateurs effectivement gratuits et à 20 au total. Des limites explicites de clé ou de rôle peuvent réduire la taille des fichiers, le volume d’octets téléchargés par jour, le nombre de requêtes par minute ou de transferts actifs. Le protocole échappe aux plafonds du forfait en requêtes et simultanéité, mais pas aux restrictions explicites ni au trafic sortant.

## Étapes : générez la bonne paire d’identifiants

1. Ouvrez **Profil → Clés API → Créer une clé API**. Saisissez un nom dans **À quoi sert-elle ?**. Pour ce test de liste/importation/téléchargement, choisissez **Accès total**. **Read only** permet de parcourir et télécharger, pas d’importer. **Importation uniquement** ne peut ni lister ni télécharger les objets.
2. Sous **Restrictions et expiration**, choisissez **Uniquement les protocoles choisis** pour **Protocoles**, sélectionnez **Passerelle S3** et restreignez la clé à l’**Espace** prévu. Fixez une expiration courte et vérifiez les adresses, les horaires et les limites d’usage adaptés au client. **Choisir un dossier…** peut définir un dossier comme racine du client.
3. Choisissez **Générer la clé**. Conservez la clé API `dos_…` complète si nécessaire. Elle n’est affichée qu’à la création. Le client S3 exige une paire distincte, pas cette valeur.
4. Développez la ligne de clé. Sous **Identifiants S3**, choisissez **Activer**. Dans **Identifiants S3**, copiez **Identifiant de clé d’accès**, **Clé d’accès secrète**, **Point d’accès** et **Région** avant **Terminer**. L’ID d’accès commence par `DOSYA`, le secret généré compte 40 caractères. Stockez-le dans le système protégé d’identifiants du client.

<figure class="help-screenshot"><a href="/screenshots/api-key-restrictions-2026-10-10.webp"><img src="/screenshots/api-key-restrictions-2026-10-10.webp" alt="Référence « Connecter un client compatible S3 » : création de clé API avec Protocoles, Espace et expiration." width="582" height="867" loading="lazy" decoding="async" /></a><figcaption>Référence « Connecter un client compatible S3 » : création de clé API avec Protocoles, Espace et expiration. <a href="/screenshots/api-key-restrictions-2026-10-10.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

La capture montre les restrictions de clé API, pas la boîte de dialogue du secret S3 qui suit. **Actif · afficher** de S3 réaffiche l’ID d’accès, mais remplace le secret par **(la clé secrète ne peut pas être récupérée : révoquez la clé et recréez-en une pour la renouveler)**. Activer deux fois la même clé produit **S3 credentials already exist for this API key. Delete and recreate to regenerate.** Un secret perdu exige une nouvelle clé/paire. Mettez à jour les clients dépendants, puis révoquez l’ancienne clé. La révocation irréversible rend la clé et sa paire S3 inutilisables sans supprimer les fichiers stockés.

## Étapes : saisissez les paramètres de connexion

| Champ du client | Valeur dosya |
| --- | --- |
| Point d’accès compatible S3 / URL du service | `https://api.dosya.dev/s3` |
| Région | `us-east-1` |
| Signature / authentification | AWS Signature Version 4 |
| Clé d’accès | L’identifiant de clé d’accès `DOSYA…` généré |
| Clé secrète | Le secret S3 associé, jamais la clé API `dos_…` |
| Adressage | Par chemin (`forcePathStyle: true` dans AWS SDK for JavaScript) |
| Compartiment | L’ID exact d’espace de travail copié depuis Intégrations → S3, tel que `ws_example` |

Ne placez pas le compartiment dans l’hôte. L’objet de clé `checks/sample.txt` se trouve à `/s3/ws_example/checks/sample.txt` et apparaît comme `sample.txt` dans `checks` sous Fichiers. S3 n’ajoute pas la collection WebDAV `All` : `All/sample.txt` désignerait un dossier ordinaire. Copiez les ID exactement, même après renommage de l’espace de travail.

Une clé restreinte à un dossier conserve l’ID de compartiment de l’espace de travail, mais résout chaque clé d’objet **par rapport à son ancrage**. Avec `Projects` comme ancrage, `checks/sample.txt` atteint `Projects/checks/sample.txt`. N’ajoutez pas une seconde fois `Projects` au début. Les restrictions d’adhésion et de clé se cumulent. La clé n’atteint ni une sous-arborescence plus large que celle du membre, ni un autre espace que celui autorisé, ni un ancrage en corbeille. Les éléments masqués au propriétaire ou à son rôle sont exclus, sauf si le rôle a **hide_files**, qui permet de les voir. La clé ne contourne pas ces règles de visibilité.

## Étapes : vérifiez un transfert témoin

1. Listez le compartiment choisi, de préférence par son ID direct. La découverte peut ne montrer que les espaces de travail autorisés. Sa réussite ne prouve aucun droit d’importation.
2. Choisissez un nom témoin nouveau sous un préfixe jetable autorisé, tel que `checks/s3-first-sample.txt`. Importez des octets sans risque et attendez le résultat du client. Un chemin nouveau imbriqué peut créer les dossiers manquants si votre rôle le permet.
3. Actualisez **Fichiers** dans dosya. Vérifiez le chemin réel par rapport à l’espace de travail ou à l’ancrage, le nom et la taille en octets. Téléchargez cette clé exacte dans un fichier local distinct et comparez le contenu ou un SHA-256 calculé localement.
4. Décidez du sort de `checks/s3-first-sample.txt` : le garder pour examen ou supprimer cet objet exact via le client. Pour retirer cette connexion de test, choisissez **Révoquer** sur sa ligne dédiée dans **Profil → Clés API**. Supprimer seulement le profil local laisse intacts l’échantillon cloud et sa clé.

PutObject renvoie HTTP 200 avec un ETag après validation. GET renvoie les octets ou une plage. La liste XML contient au plus 1 000 entrées par page. Les clients doivent suivre les jetons de continuation. Un ETag n’est pas un hachage de fichier universel : les objets multipart ont des ETag multipart. Ces opérations ne créent pas d’URL de partage public. Utilisez le partage dosya si un destinataire doit y accéder sans vos identifiants.

## Opérations prises en charge et conséquences

Le routeur gère les listes de compartiments/objets, HEAD, l’importation/le téléchargement, la copie, la suppression simple ou groupée, les marqueurs de répertoire et les opérations multipart : initialisation, importation/copie de partie, liste, finalisation, annulation. Une suppression groupée accepte au plus 1 000 clés et signale les erreurs par clé. Les parties sont numérotées de 1 à 10 000, avec un maximum de 5 Gio chacune. Vos limites réelles d’objet/stockage peuvent être bien moindres. Un échec multipart peut laisser une importation inachevée. Utilisez l’annulation du client sans supposer qu’une annulation locale a retiré les parties.

Les compartiments sont des espaces de travail existants. CreateBucket peut renvoyer 200 pour un espace existant accessible, à titre de compatibilité, mais ne crée pas d’espace. Suppression de compartiment, AWS IAM/ACL, cycles de vie, CORS configurable, réplication, versionnage AWS S3 et Object Lock/rétention/conservation légale ne sont pas disponibles. Les écritures de configuration renvoient 501 **NotImplemented**. Certaines lectures renvoient une configuration vide ou une erreur d’absence nommée. N’utilisez pas ce point d’accès pour un logiciel exigeant l’immutabilité S3 ou la conservation légale.

Importer au même chemin crée une **version de fichier dosya**, pas un ID de version AWS. L’historique de l’espace de travail est plafonné par défaut à 10 versions. Un plafond positif supprime l’excédent, et les anciennes versions d’un propriétaire gratuit passent par une purge après sept jours. Gardez les originaux. Supprimer un objet admissible renvoie 204 même s’il était absent. Le fichier existant est mis en corbeille, ses liens révoqués. La corbeille occupe du stockage jusqu’à la purge, selon la conservation effective du propriétaire : sept jours en gratuit, 30 sinon. Reconnecter le client ne récupère ni octets purgés ni identifiants révoqués.

## Dépannage

| Résultat | Vérification ou correction |
| --- | --- |
| `InvalidAccessKeyId` / `The access key ID does not exist` | Confirmez l’ID d’accès S3. Les clés expirées, révoquées ou invalides sont refusées. |
| `SignatureDoesNotMatch` / `The request signature does not match` | Vérifiez le secret associé et le point d’accès/chemin signé exact. Abandonnez la requête et laissez le client signer à nouveau. |
| `AccessDenied` / `This API key is not permitted to use the S3 gateway` | Créez une clé dont les protocoles incluent S3. |
| `This API key is pinned to a different workspace` | Utilisez l’ID de compartiment copié correspondant à la restriction de clé. |
| `This role is not permitted to use the S3 gateway` | Le propriétaire ou l’admin doit vérifier l’accès S3 du rôle. |
| `Upload not allowed`, `Creating folders is not allowed` ou `Object is locked` | Comparez l’opération demandée aux droits du rôle et à l’état de destination. |
| `EntityTooLarge` ou `QuotaExceeded` | Vérifiez la taille du fichier, le stockage de l’espace de travail et les limites explicites de clé/rôle avant de réessayer. |
| 429 XML `SlowDown` | Une limite d’usage de clé/rôle a refusé la requête ou le transfert. Lisez Message, respectez Retry-After s’il est fourni et réduisez le parallélisme si les transferts simultanés sont en cause. Un quota d’octets exige sa remise à zéro ou une modification de limite autorisée. |
| 429 JSON `{"ok":false,"error":"Too many requests"}` | Le contrôle indépendant à l’entrée limite à 600 requêtes/minute par utilisateur ou 1 200/minute par IP. Attendez le délai Retry-After, réduisez la fréquence et espacez les tâches partageant cet utilisateur/IP. |

L’authentification précède les contrôles de protocole, conditions de clé, usage, restriction à un espace de travail, membre/ancrage et rôle. Corriger un refus peut en révéler un autre. N’élargissez pas une clé restreinte pour masquer un autre échec d’opération.

## Résultat attendu

Le client atteint le compartiment de l’espace de travail avec son ID copié et des requêtes SigV4 par chemin. La destination témoin apparaît dans Fichiers et les octets téléchargés séparément correspondent à l’original. Un nom de connexion enregistré ou une authentification réussie sans ce contrôle ne suffit pas.

## Guides associés

- [Exécuter l’exemple AWS CLI avec un profil isolé](/integrations/s3-aws-cli-connect)
- [Corriger les erreurs de signature et d’heure de requête](/integrations/s3-fix-signature-time-error)
- [Définir les restrictions de protocole d’une clé](/developers/api-key-protocols)
