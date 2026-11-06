---
{
  "articleId": "hc-s3-download-object",
  "locale": "fr",
  "revision": 1,
  "title": "Téléchargez un objet avec un client S3",
  "summary": "Téléchargez un objet dosya via la passerelle S3 avec AWS CLI, en utilisant le point de terminaison, la région, le compartiment d’espace de travail et les droits de lecture documentés.",
  "category": "integrations",
  "articleSlug": "s3-download-object",
  "status": "published",
  "lastReviewed": "2026-10-29",
  "verification": "Sources vérifiées localement le 14/10/2026 : apps/web/src/pages/integrations/s3.tsx, apps/web/src/lib/integrations.ts, apps/api/src/pages/s3/[...path].ts, apps/api/src/lib/s3/auth.ts, apps/api/src/lib/s3/operations/get-object.ts, apps/api/src/lib/s3/operations/head-object.ts et tests de chemins et d’ancrages S3. Aucun objet de production téléchargé. Correction ciblée vérifiée le 22/10/2026 avec la référence de configuration AWS CLI (https://docs.aws.amazon.com/cli/latest/reference/configure/), la référence de configuration AWS S3 (https://docs.aws.amazon.com/cli/latest/topic/s3-config.html) et le guide du profil dédié apps/help/src/content/articles/s3-aws-cli-connect.md : arguments secrets et écritures dans le profil par défaut remplacés par une configuration interactive de profil nommé, un adressage par chemin propre au profil et son choix explicite dans chaque commande distante. La date de relecture de l’article complet et les captures conservent leur portée initiale. Aucun identifiant saisi ni requête distante exécutée.",
  "related": [
    "hc-s3-connect",
    "hc-s3-permissions"
  ],
  "keywords": [
    "s3 télécharger objet",
    "AWS CLI téléchargement de stockage cloud",
    "point de terminaison S3 dosya",
    "identifiants S3 en lecture seule"
  ],
  "sourceRevision": 6,
  "sourceHash": "321e5d15247163ff15fb636625c038fa5e4b1a1b788a83f6a724261da0f34c0a"
}
---
dosya expose chaque espace de travail sous forme de compartiment compatible S3. Le point de terminaison est `https://api.dosya.dev/s3`, la région de signature `us-east-1` et le nom du compartiment, l’ID d’espace de travail affiché dans **Intégrations → S3**.

<figure class="help-screenshot"><a href="/screenshots/s3-download-object-help-workflow-2026-10-14.webp"><img src="/screenshots/s3-download-object-help-workflow-2026-10-14.webp" alt="Téléchargement AWS CLI via le point de terminaison S3 dosya, la région us-east-1, le compartiment nommé par l’ID d’espace de travail, la clé et le chemin local." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Déterminez le compartiment de l’espace de travail et la clé relative de l’objet, vérifiez sa taille, puis copiez ses octets vers un chemin local choisi. <a href="/screenshots/s3-download-object-help-workflow-2026-10-14.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Préparez les identifiants et les droits

Votre rôle d’espace de travail doit autoriser la **Passerelle S3**, l’accès aux fichiers et les téléchargements. Si S3 est interdit, la page indique **Votre rôle ne permet pas d’utiliser la passerelle S3**. Un propriétaire ou administrateur doit modifier ce rôle.

Dans **Profil → Clés API**, créez une clé **Read only** et limitez ses protocoles à **Passerelle S3** si elle sert seulement à télécharger. Associez des identifiants S3 à cette clé API. dosya affiche la clé d’accès secrète une seule fois : copiez-la dans un stockage sécurisé d’identifiants dès sa création.

Une restriction à un espace de travail peut limiter l’identifiant au compartiment voulu. L’ancrage de dossier est aussi pris en charge : ce dossier devient `/` dans la vue S3. Les clés d’objets sont relatives à l’ancrage. Les chemins au-dessus ou à côté sont inaccessibles.

Choisissez un nouveau profil AWS CLI dédié à ce téléchargement. Consultez d’abord `aws configure list-profiles`. Si `dosya-download-test` existe déjà, utilisez un autre nom libre dans toutes les commandes ci-dessous.

Saisissez de façon interactive l’identifiant d’accès S3 et le secret affichés :

```sh
aws configure --profile dosya-download-test
```

Aux invites, entrez l’identifiant d’accès S3, son secret, `us-east-1` et `json`. Ne placez pas le secret dans un argument de commande et n’utilisez pas un terminal enregistré. L’invite évite l’historique du shell, sans garantir que la saisie est masquée. AWS CLI enregistre par défaut les identifiants dans `~/.aws/credentials` et les paramètres dans `~/.aws/config`. Ces fichiers locaux ne sont pas un coffre chiffré de mots de passe. Gardez-les privés, hors des transcriptions partagées et des dépôts.

Activez l’adressage par chemin pour ce seul profil :

```sh
aws configure set s3.addressing_style path --profile dosya-download-test
```

Gardez `--profile dosya-download-test` dans chaque commande distante pour que ce guide n’utilise ni ne modifie le profil par défaut.

## Étapes

1. Copiez l’ID de l’espace de travail dans **Intégrations → S3** et identifiez la clé exacte de l’objet en listant un préfixe ciblé :

   ```sh
   aws --profile dosya-download-test --endpoint-url https://api.dosya.dev/s3 --region us-east-1 \
     s3api list-objects-v2 --bucket WORKSPACE_ID --prefix 'path/to/'
   ```

2. Consultez le champ `ContentLength` de l’objet S3 sans télécharger son contenu :

   ```sh
   aws --profile dosya-download-test --endpoint-url https://api.dosya.dev/s3 --region us-east-1 \
     s3api head-object --bucket WORKSPACE_ID --key 'path/to/object.bin'
   ```

3. Choisissez un nouveau nom local ou sauvegardez le fichier existant. `aws s3 cp` peut remplacer la destination locale nommée dans la commande.
4. Téléchargez l’objet :

   ```sh
   aws --profile dosya-download-test --endpoint-url https://api.dosya.dev/s3 --region us-east-1 \
     s3 cp 's3://WORKSPACE_ID/path/to/object.bin' './object.bin'
   ```

5. Comparez le nombre d’octets local à `ContentLength` de `head-object`. Si la source possède une somme de contrôle fiable obtenue séparément, calculez-la localement avec le même algorithme et comparez-les. Ne supposez pas que tout ETag S3 est un hachage de contenu portable.

<figure class="help-screenshot"><a href="/screenshots/developer-s3-overview-2026-10-13.webp"><img src="/screenshots/developer-s3-overview-2026-10-13.webp" alt="Page d’intégration S3 dosya : création d’identifiants, point de terminaison, région us-east-1 et ID du compartiment de l’espace de travail actif." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>L’intégration S3 fournit les trois constantes de connexion d’AWS CLI : point de terminaison, région de signature et ID d’espace de travail comme compartiment. <a href="/screenshots/developer-s3-overview-2026-10-13.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Dépannage

- `AccessDenied: API key scope 'upload' cannot download files` indique une clé limitée à l’importation. Créez une clé de lecture seule ou d’accès total.
- `AccessDenied: Access denied` indique que le rôle n’a pas l’accès général aux fichiers. `AccessDenied: Download not allowed` désigne le droit distinct de téléchargement.
- `NoSuchBucket` indique en général un ID d’espace de travail erroné, une clé restreinte à un autre espace de travail ou un utilisateur qui n’en est plus membre.
- `NoSuchKey` indique que le chemin relatif ne correspond à aucun fichier visible non supprimé. Le contenu masqué apparaît aussi absent. Une clé avec ancrage de dossier doit omettre tous les segments au-dessus de l’ancrage.
- `AccessDenied: Object is locked` indique un verrou complet sur le fichier ou un de ses parents. Un déverrouillage personnel dans l’application web n’autorise pas le téléchargement par S3.
- `SignatureDoesNotMatch` exige de vérifier la paire de clés d’accès, le point de terminaison et la région de signature `us-east-1`. Le secret seul ne peut pas être régénéré car il n’est affiché qu’une fois. En cas de perte, associez une nouvelle paire d’identifiants S3.
- Une plage d’octets impossible renvoie HTTP `416` avec `Content-Range: bytes */SIZE`. Vérifiez la taille actuelle de l’objet, puis réessayez sans plage périmée.

Le téléchargement est en lecture seule côté dosya : il ne supprime ni ne déplace ni ne modifie l’objet cloud. Remplacer un chemin de sortie existant a un effet local, irrécupérable depuis dosya sauf si une autre copie locale existe.

## Résultat attendu

AWS CLI se termine sans erreur, la taille du fichier local égale le `ContentLength` S3 et la somme de contrôle indépendante concorde, si disponible. L’objet source reste au même chemin dans l’espace de travail dosya, sans modification cloud.

## Guides associés

- [Connectez un client S3](/integrations/s3-connect)
- [Restreignez les droits S3](/developers/s3-permissions)