---
{
  "articleId": "hc-s3-permissions",
  "locale": "fr",
  "revision": 1,
  "title": "Restreignez les identifiants S3 et vérifiez les accès",
  "summary": "Limitez un identifiant S3 par droits, protocole, espace de travail, dossier, adresse, horaires et usage, puis vérifiez les opérations sur objets autorisées et refusées.",
  "category": "developers",
  "articleSlug": "s3-permissions",
  "status": "published",
  "lastReviewed": "2026-10-29",
  "verification": "Sources vérifiées le 14/10/2026. Contrôles de clés API, création d’identifiants S3, droits de rôles, ancrages, erreurs de portée, paramètres de connexion et limites de requêtes vérifiés dans apps/web/src/components/api-keys/create-key-dialog.tsx ; apps/web/src/components/api-keys/api-keys-section.tsx ; apps/web/src/lib/api-keys.ts ; apps/web/src/pages/integrations/s3.tsx ; apps/web/src/lib/integrations.ts ; apps/api/src/pages/api/me/api-keys/s3-credentials.ts ; apps/api/src/pages/s3/[...path].ts ; apps/api/src/lib/s3/auth.ts ; apps/api/src/lib/s3/operations/list-objects.ts ; apps/api/src/lib/s3/operations/get-object.ts ; apps/api/src/lib/s3/operations/put-object.ts ; apps/api/src/lib/s3/operations/delete-object.ts et apps/api/src/lib/s3/operations/scope.upload-cannot-read.unit.test.ts. Sources locales du dépôt uniquement. Aucune requête de production exécutée. Correction ciblée vérifiée le 22/10/2026 dans apps/api/src/pages/s3/[...path].ts, apps/api/src/lib/rate-limit.ts, apps/api/src/lib/usage/enforce.ts et apps/api/src/pages/s3/[...path].byte-metering.unit.test.ts : distinction entre refus d’usage XML et limitation distincte de requêtes JSON, correction de l’ordre des contrôles de la passerelle et conseils de nouvelle tentative adaptés au motif du refus. La date de relecture de l’article complet et les captures conservent leur portée initiale. Aucune requête distante exécutée.",
  "related": [
    "hc-s3-connect",
    "hc-api-key-scopes",
    "hc-api-key-folder"
  ],
  "keywords": [
    "droits S3",
    "erreur S3 AccessDenied",
    "clé S3 limitée à un dossier",
    "clé S3 en lecture seule",
    "identifiants S3 à privilèges minimaux"
  ],
  "sourceRevision": 7,
  "sourceHash": "aad2335dd6f30fedb2647875305c7ecf21f90ebc78760b5369779e0d3e0db641"
}
---
Une requête S3 doit passer tous les contrôles de l’identifiant et de l’espace de travail. Les droits de la clé API limitent l’opération. **Protocoles** doit autoriser la passerelle S3. Les paramètres d’espace de travail et de dossier limitent l’emplacement. Le rôle actuel de l’appelant dans l’espace de travail peut encore réduire l’accès. Créer un identifiant ne permet pas de contourner un changement ultérieur de rôle ou d’appartenance.

## Étapes

dosya propose trois niveaux de droits de clé API pour S3 :

| Droits | Usage S3 prévu | Opérations volontairement refusées |
| --- | --- | --- |
| **Read only** | Lister les compartiments et objets, consulter les métadonnées, télécharger les objets. | Les importations renvoient `API key scope 'read' cannot upload files`. La suppression et la copie exigent aussi l’accès total. |
| **Importation uniquement** | Ajouter des objets sans exposer le contenu stocké. | Le listage renvoie `API key scope 'upload' cannot list files`, la lecture `API key scope 'upload' cannot download files`. |
| **Accès total** | Lire, importer, copier, déplacer via les opérations client prises en charge et supprimer si le rôle le permet aussi. | Les droits du rôle, verrous, ancrages, limites d’usage et règles d’espace de travail restent applicables. |

Supprimer un objet S3 place le fichier dosya dans la corbeille et renvoie 204, sans libérer aussitôt le stockage. La clé doit avoir **Accès total** et le rôle doit autoriser `delete_own_files` ou `delete_any_file` pour cet objet. Traitez `aws s3 rm` comme une action destructrice, même si une récupération reste possible dans la corbeille.

## Créez une clé au périmètre restreint

1. Connectez-vous, ouvrez [Profil → Clés API](https://app.dosya.dev/profile/api) et sélectionnez **Créer une clé API**.
2. Saisissez un nom propre au client dans **À quoi sert-elle ?**, puis choisissez **Read only**, **Importation uniquement** ou **Accès total** dans **Que peut-elle faire ?**
3. Dépliez **Restrictions et expiration**, puis ouvrez **Quel périmètre d’accès ?**
4. Dans **Protocoles**, choisissez **Uniquement les protocoles choisis** et cochez **Passerelle S3**. Si S3 reste décoché, l’activation des identifiants affiche **Non autorisé** et la passerelle renvoie `This API key is not permitted to use the S3 gateway`.
5. Sélectionnez le bon **Espace**. Choisissez **Dossier** pour ne rendre visibles que ce dossier et ses descendants. Avec un ancrage, ce dossier devient la racine S3.
6. Configurez **Plages IP autorisées**, activez **Uniquement pendant une plage horaire hebdomadaire** ou ajoutez des limites dans **Combien peut-elle utiliser ?** si les besoins du client sont stables. Les champs d’usage vides n’imposent pas de limite explicite à la clé. Les plafonds du forfait et du rôle peuvent toujours s’appliquer.
7. Choisissez une expiration, relisez la phrase décrivant la clé et sélectionnez **Générer la clé**. Enregistrez la valeur `dos_` affichée une seule fois.
8. Dépliez la nouvelle clé. À côté de **Identifiants S3**, sélectionnez **Activer** et enregistrez les valeurs `access_key_id` et `secret_access_key` révélées. Le secret ne peut pas être récupéré ensuite.

Les identifiants S3 héritent de la portée, du périmètre, des conditions liées à la source, de l’expiration et des limites d’usage de la clé. S’ils existent déjà, l’activation renvoie `S3 credentials already exist for this API key. Delete and recreate to regenerate.` Les clés API ne sont plus modifiables après création. Utilisez **Dupliquer les paramètres**, créez une clé de remplacement corrigée, testez-la, puis révoquez l’ancienne clé.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/s3-permissions-workflow-map-2026-10-14.webp" data-light-href="/screenshots/s3-permissions-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/s3-permissions-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/s3-permissions-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/s3-permissions-workflow-map-2026-10-14.webp" alt="Processus S3 à privilèges minimaux : droits de la clé API et périmètre de dossiers, puis test d’objet autorisé et test refusé à la limite du périmètre." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Vérifiez une opération S3 requise et une requête sans risque hors du périmètre déclaré de la clé avant de déplacer des données de production. <a class="workflow-map-full" href="/screenshots/s3-permissions-workflow-map-2026-10-14.webp" data-light-href="/screenshots/s3-permissions-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/s3-permissions-workflow-map-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

<figure class="help-screenshot"><a href="/screenshots/api-key-restrictions-2026-10-10.webp"><img src="/screenshots/api-key-restrictions-2026-10-10.webp" alt="Restrictions de création de clé API dosya : protocoles, espace de travail, périmètre de dossiers et expiration." width="582" height="867" loading="lazy" decoding="async" /></a><figcaption>Sélectionnez explicitement la passerelle S3, puis restreignez l’identifiant au plus petit espace de travail ou dossier nécessaire au client. <a href="/screenshots/api-key-restrictions-2026-10-10.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Configurez le client

Utilisez `https://api.dosya.dev/s3`, la région `us-east-1` et l’ID de l’espace de travail comme nom de compartiment. Un nom d’affichage n’identifie pas un compartiment.

```bash
export AWS_ACCESS_KEY_ID='REPLACE_WITH_DOSYA_ACCESS_KEY_ID'
read -r -s -p 'S3 secret: ' AWS_SECRET_ACCESS_KEY
printf '\n'
export AWS_SECRET_ACCESS_KEY

DOSYA_WORKSPACE_ID='REPLACE_WITH_WORKSPACE_ID'
aws --endpoint-url https://api.dosya.dev/s3 --region us-east-1 \
  s3 ls "s3://$DOSYA_WORKSPACE_ID/"
```

Avec un ancrage de dossier, les chemins partent du dossier choisi. N’ajoutez pas son chemin depuis l’application web : cela chercherait un enfant de même nom sous l’ancrage.

## Testez l’intérieur et l’extérieur du périmètre

Utilisez un fichier non confidentiel et les commandes adaptées à la portée choisie :

```bash
printf 'S3 permission check\n' > s3-permission-check.txt

# Upload test: suitable for Upload only or Full access.
aws --endpoint-url https://api.dosya.dev/s3 --region us-east-1 \
  s3 cp s3-permission-check.txt "s3://$DOSYA_WORKSPACE_ID/tests/s3-permission-check.txt"

# Read test: suitable for Read only or Full access.
aws --endpoint-url https://api.dosya.dev/s3 --region us-east-1 \
  s3 cp "s3://$DOSYA_WORKSPACE_ID/tests/s3-permission-check.txt" ./received.txt
```

Émettez ensuite une requête sans risque censée être refusée : lister avec une clé d’importation seule, importer avec une clé de lecture seule, viser un autre espace de travail avec une clé restreinte, ou un chemin voisin hors de l’ancrage de dossier. Attendez une erreur S3 XML HTTP 403 avec `AccessDenied`. La tentative dans un autre espace de travail renvoie `This API key is pinned to a different workspace`.

Le rôle dans l’espace de travail doit inclure **Utiliser la passerelle S3**. Lister les objets exige aussi l’accès à la page des fichiers ; télécharger exige `download_files`, importer exige `upload_files` et créer automatiquement les dossiers manquants exige `create_folders`. Les refus correspondants incluent `This role is not permitted to use the S3 gateway`, `This role cannot list files`, `Download not allowed`, `Upload not allowed` et `Creating folders is not allowed`.

Les limites distinctes de fréquence autorisent 600 requêtes par minute par utilisateur et 1 200 par minute par IP. La passerelle contrôle d’abord les limites explicites d’usage des requêtes de la clé et du rôle. Un refus d’usage renvoie HTTP `429`, XML `SlowDown` et `Retry-After`. Les limites de fréquence distinctes renvoient HTTP `429`, JSON `{"ok":false,"error":"Too many requests"}` et `Retry-After`. Lisez le motif et respectez `Retry-After`. Réduisez les transferts simultanés si leur nombre cause le refus. Attendre ou remplacer un identifiant valide ne reconstitue pas un quota d’octets épuisé.

## Expiration, ancrages et révocation

Une clé API expirée ne peut servir ni à l’authentification ni à la création d’identifiants S3. Si le dossier d’ancrage est mis à la corbeille ou supprimé, les requêtes échouent avec `This API key's anchor folder is no longer available`. Un membre ensuite limité à un autre dossier ne peut pas utiliser un ancrage d’identifiant hors de cette sous-arborescence autorisée.

Révoquer la clé API empêche son jeton au porteur et sa clé d’accès S3 associée de s’authentifier. C’est irréversible. Configurez donc le client S3 avec un remplacement testé avant de retirer un identifiant utilisé par une sauvegarde ou une automatisation. Les fichiers déjà importés restent dans dosya. La révocation ne les supprime ni ne les rappelle.

## Résultat attendu

L’opération requise réussit dans le compartiment et le dossier choisis. La requête prévue hors périmètre ou hors portée renvoie `AccessDenied`. La ligne de la clé indique ses droits, S3, son périmètre, son expiration et sa dernière utilisation : vous pouvez auditer et révoquer cet identifiant indépendamment.

## Guides associés

- [Connectez un client compatible S3](/integrations/s3-connect)
- [Choisissez les droits de lecture, d’importation ou d’accès total](/developers/api-key-scopes)
- [Ancrez une clé à un dossier](/developers/api-key-folder-access)