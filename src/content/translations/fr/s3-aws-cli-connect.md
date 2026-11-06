---
{
  "articleId": "hc-s3-aws-cli-connect",
  "locale": "fr",
  "revision": 1,
  "title": "Connectez AWS CLI à S3 dosya",
  "summary": "Configurez un profil AWS CLI isolé pour S3 dosya avec adressage par chemin. Listez, importez, téléchargez et comparez un échantillon, puis supprimez-le sans risque.",
  "category": "integrations",
  "articleSlug": "s3-aws-cli-connect",
  "status": "published",
  "lastReviewed": "2026-10-29",
  "verification": "Vérifié le 14/10/2026 à partir du code et des tests du dépôt local. Sources locales : apps/web/src/pages/integrations/s3.tsx ; apps/web/src/lib/integrations.ts ; apps/web/src/components/api-keys/create-key-dialog.tsx ; apps/web/src/components/api-keys/api-keys-section.tsx ; apps/api/src/pages/api/me/api-keys/s3-credentials.ts ; apps/api/src/lib/api-key-limits.ts ; apps/api/src/pages/s3/[...path].ts ; apps/api/src/lib/s3/auth.ts ; apps/api/src/lib/s3/router.ts ; apps/api/src/lib/s3/operations/list-objects.ts ; apps/api/src/lib/s3/operations/put-object.ts ; apps/api/src/lib/s3/operations/head-object.ts ; apps/api/src/lib/s3/operations/get-object.ts ; apps/api/src/lib/s3/operations/delete-object.ts ; apps/api/src/lib/s3/operations/subresources.ts ; apps/api/src/lib/versioned-write.ts ; apps/api/src/pages/api/internal/files/trim-versions.ts ; apps/api/src/pages/api/internal/files/purge-trash.ts ; apps/api/src/lib/usage/plan-limits.ts ; src/pages/developer/s3.astro. Références officielles : https://docs.aws.amazon.com/cli/latest/userguide/getting-started-install.html ; https://docs.aws.amazon.com/cli/latest/userguide/cli-configure-files.html ; https://docs.aws.amazon.com/cli/latest/topic/s3-config.html ; https://docs.aws.amazon.com/cli/latest/userguide/cli-configure-options.html ; https://docs.aws.amazon.com/cli/latest/reference/s3api/list-objects-v2.html ; https://docs.aws.amazon.com/cli/latest/reference/s3api/put-object.html ; https://docs.aws.amazon.com/cli/latest/reference/s3api/get-object.html ; https://docs.aws.amazon.com/cli/latest/userguide/cli-usage-returncodes.html. Commandes externes tirées des sources et vérifiées sur des jeux d’essai locaux temporaires lorsque cela est indiqué. Aucun identifiant de production ni écriture distante utilisé. Les captures existantes conservent leur périmètre de vérification initial. Source officielle complémentaire vérifiée : https://docs.aws.amazon.com/cli/latest/userguide/cli-configure-envvars.html. Correction après relecture : l’ancienne illustration a été remplacée par un schéma du processus tiré des sources et conforme au guide actuel. Les deux thèmes 1200x675 ont été inspectés, sans texte coupé, sur page étroite et en taille réelle. Les schémas montrent les étapes des commandes, sans inventer d’interface. Sources des réponses de limitation : apps/api/src/lib/rate-limit.ts ; apps/api/src/lib/usage/enforce.ts.",
  "related": [
    "hc-s3-connect",
    "hc-s3-permissions"
  ],
  "keywords": [
    "AWS CLI point de terminaison compatible S3",
    "profil aws",
    "adressage par chemin",
    "importation S3 dosya"
  ],
  "sourceRevision": 5,
  "sourceHash": "ec15179628673dcc7855143ff06c5a6d4e982e108272cf33b6311feed7af82f3"
}
---
Utilisez un profil AWS CLI nommé et dédié pour tester S3 dosya sans modifier vos identifiants AWS habituels. Ce guide liste un espace de travail, importe un fichier texte au nom unique, le télécharge et vérifie ses octets. Les appels directs à `s3api` facilitent l’inspection du test sur ce petit fichier.

<figure class="help-screenshot"><a class="process-diagram-link" href="/screenshots/s3-aws-cli-connect-help-workflow-2026-10-14.webp" data-light-href="/screenshots/s3-aws-cli-connect-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/s3-aws-cli-connect-help-workflow-2026-10-14-dark.webp"><picture class="process-diagram"><source data-theme-source="dark" media="not all" srcset="/screenshots/s3-aws-cli-connect-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/s3-aws-cli-connect-help-workflow-2026-10-14.webp" alt="Schéma du processus : configurer un profil AWS dédié, lister le compartiment de l’espace de travail, importer et examiner un échantillon neuf, puis le télécharger et comparer ses octets." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Schéma du processus : configurer un profil AWS dédié, lister le compartiment de l’espace de travail, importer et examiner un échantillon neuf, puis le télécharger et comparer ses octets. <a class="process-diagram-full" href="/screenshots/s3-aws-cli-connect-help-workflow-2026-10-14.webp" data-light-href="/screenshots/s3-aws-cli-connect-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/s3-aws-cli-connect-help-workflow-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Avant de commencer

Installez AWS CLI v2 selon les [instructions AWS pour votre système](https://docs.aws.amazon.com/cli/latest/userguide/getting-started-install.html), puis exécutez `aws --version`. Les exemples ci-dessous emploient la syntaxe POSIX de macOS/Linux. Les commandes `aws` fonctionnent aussi dans PowerShell, mais remplacez les vérifications locales `printf`, `cmp` et `$?` par leurs équivalents.

Dans l’espace de travail dosya voulu, ouvrez **Intégrations → S3** et copiez l’ID **Bucket**. Le point de terminaison est `https://api.dosya.dev/s3`, la région `us-east-1`, l’adressage **path**. Aucun préfixe WebDAV `All/`. Avec un ancrage de dossier, les clés partent sous cet ancrage : écrivez-y avec `aws-check.txt`, pas `AnchorName/aws-check.txt`.

Préparez les identifiants dans **Profil → Clés API → Créer une clé API** : choisissez **Accès total** pour les trois tests, le bon **Espace**, puis **Passerelle S3** dans **Restrictions et expiration → Protocoles → Uniquement les protocoles choisis**. Générez la clé, dépliez sa ligne et sélectionnez **Identifiants S3 → Activer**. Copiez **Identifiant de clé d’accès** et **Clé d’accès secrète** depuis cette fenêtre. Le jeton `dos_…` n’est pas le secret AWS CLI. Le secret S3 n’apparaît qu’à sa création. **Actif · afficher** ne permet pas de le récupérer ensuite. En cas de perte, remplacez la clé et la paire, migrez les clients, puis révoquez l’ancienne clé.

Votre rôle doit autoriser S3, le listage, l’importation et le téléchargement de fichiers. Un préfixe imbriqué neuf exige aussi la création de dossiers. Le forfait gratuit donne accès au service dans ses quotas : trois clés API par compte gratuit, avec un maximum global de 20. Les restrictions explicites d’accès et d’usage s’appliquent à chaque commande.

## Étapes : configurez un profil privé

1. **Choisissez un profil qui n’existe pas encore.** Ce guide utilise `dosya-help-check`. Consultez d’abord `aws configure list-profiles`. Si ce profil sert déjà à une connexion, utilisez un autre nom partout.
2. **Saisissez la paire de façon interactive.** Exécutez :

```sh
aws configure --profile dosya-help-check
```

Aux invites, entrez l’identifiant d’accès S3 généré, son secret S3, `us-east-1` et `json`. Ne collez pas d’identifiants dans les arguments et ne versionnez pas les fichiers créés. L’invite évite d’inscrire le secret dans l’historique du shell, mais n’utilisez pas une session de terminal enregistrée : la configuration AWS CLI ne garantit pas une saisie masquée.

AWS CLI enregistre par défaut la paire dans `~/.aws/credentials` et les paramètres dans `~/.aws/config`, dans votre dossier personnel, y compris sous Windows. Ces fichiers locaux ne sont pas un coffre chiffré de mots de passe. Sur un compte Unix privé, restreignez leurs droits après configuration :

```sh
chmod 600 ~/.aws/credentials ~/.aws/config
```

3. **Activez l’adressage S3 par chemin pour ce profil.** Seule sa configuration change :

```sh
aws configure set s3.addressing_style path --profile dosya-help-check
aws configure get region --profile dosya-help-check
aws configure get s3.addressing_style --profile dosya-help-check
```

Vous devez obtenir `us-east-1` et `path`. Chaque commande distante fournit explicitement `--endpoint-url`. Sans cette option, la requête peut aller à AWS au lieu de dosya. Ne validez pas ces identifiants par une commande d’identité STS : dosya fournit une passerelle S3, pas AWS STS.

4. **Vérifiez les sources choisies en privé.** Exécutez `aws configure list --profile dosya-help-check` : avec le profil nommé explicitement dans ce guide, les identifiants doivent venir du fichier d’identifiants partagé et la région de sa configuration. Sans `--profile`, les commandes suivent un autre ordre de résolution et peuvent choisir les identifiants de l’environnement. Gardez donc l’option de profil à chaque test. Même si la liste masque presque tous les caractères des identifiants, réservez sa sortie au diagnostic privé. Voir [l’ordre de priorité des identifiants AWS](https://docs.aws.amazon.com/cli/latest/userguide/cli-configure-files.html).

## Étapes : listez, importez et téléchargez un échantillon

Remplacez partout `ws_example` par l’ID d’espace de travail copié et `aws-check-20261014-unique.txt` par un nouveau nom dont vous avez vérifié la disponibilité. Travaillez dans un dossier local jetable. Ne choisissez pas une clé existante importante : PUT peut remplacer son contenu par une nouvelle version dosya.

```sh
aws --profile dosya-help-check --region us-east-1 --endpoint-url https://api.dosya.dev/s3 s3api list-objects-v2 --bucket ws_example --max-keys 10 --no-paginate
printf 'Dosya AWS CLI connection check\n' > ./aws-check-20261014-unique.txt
aws --profile dosya-help-check --region us-east-1 --endpoint-url https://api.dosya.dev/s3 s3api put-object --bucket ws_example --key aws-check-20261014-unique.txt --body ./aws-check-20261014-unique.txt
aws --profile dosya-help-check --region us-east-1 --endpoint-url https://api.dosya.dev/s3 s3api head-object --bucket ws_example --key aws-check-20261014-unique.txt
aws --profile dosya-help-check --region us-east-1 --endpoint-url https://api.dosya.dev/s3 s3api get-object --bucket ws_example --key aws-check-20261014-unique.txt ./aws-check-downloaded.txt
cmp ./aws-check-20261014-unique.txt ./aws-check-downloaded.txt
```

L’option `--max-keys 10 --no-paginate` demande une petite page de résultats. Une racine vide autorisée peut légitimement ne pas avoir de champ Contents. Cela ne prouve pas l’absence d’autres pages. Pour parcourir davantage de résultats, suivez la pagination. La passerelle limite chaque page à 1 000 entrées.

PUT renvoie normalement du JSON avec **ETag**, HEAD inclut **ContentLength**, et GET écrit le fichier de destination et affiche ses métadonnées de réponse. La ligne ci-dessus fait 31 octets, saut de ligne compris. Choisissez aussi un nouveau nom pour le fichier téléchargé, car un fichier local existant peut être écrasé. `cmp` n’affiche rien et se termine avec le code zéro si les fichiers sont identiques. Dans PowerShell, comparez `(Get-FileHash ./source.txt).Hash` et `(Get-FileHash ./download.txt).Hash`, puis inspectez `$LASTEXITCODE` juste après chaque commande AWS native. Dans un shell POSIX, utilisez aussitôt `echo $?`. Toute commande ultérieure remplace ce statut.

Dans **Fichiers** de dosya, vérifiez le nom et la taille dans l’espace de travail choisi ou l’ancrage de la clé. Le test de connexion repose sur un code de sortie CLI nul et des octets téléchargés identiques. Les ETag des fichiers multipart ne sont pas des hachages MD5 ordinaires. Cette procédure ne donne aucun lien public à un destinataire.

## Résultat attendu et nettoyage volontaire

Votre profil dédié permet de lister directement le compartiment et le téléchargement de l’échantillon a été vérifié octet par octet. Gardez ce profil seulement si vous comptez l’utiliser, avec des fichiers d’identifiants privés.

Pour supprimer **uniquement cet échantillon connu**, revérifiez le compartiment et la clé, puis exécutez :

```sh
aws --profile dosya-help-check --region us-east-1 --endpoint-url https://api.dosya.dev/s3 s3api delete-object --bucket ws_example --key aws-check-20261014-unique.txt
```

DeleteObject renvoie 204 même si la clé est absente. Une réponse silencieuse ne prouve donc pas que l’objet existait. Une suppression réelle place le fichier dans la corbeille dosya et révoque ses partages, sans libérer aussitôt le stockage. La purge suit la durée de conservation applicable au propriétaire : sept jours en gratuit, 30 jours en payant. Elle détruit définitivement les octets récupérables.

Pour retirer la connexion, utilisez **Révoquer** sur sa clé API dédiée. Cette action irréversible désactive aussi sa paire S3, sans supprimer vos données cloud. Vérifiez le profil que vous modifiez, puis retirez uniquement le bloc `[dosya-help-check]` du fichier local d’identifiants et le bloc `[profile dosya-help-check]` de la configuration. Ne supprimez pas les fichiers de configuration AWS partagés. Effacez les échantillons locaux après toute inspection encore nécessaire.

## Dépannage

**AccessDenied au listage ou au téléchargement.** L’importation seule ne suffit pas. Vérifiez la portée de la clé, S3, la restriction à un espace de travail, le rôle du membre, les adresses et horaires autorisés. Le listage racine S3 utilise des chemins de fichiers ordinaires, pas les noms de collections WebDAV.

**SignatureDoesNotMatch.** Vérifiez que l’identifiant d’accès et le secret viennent de la même fenêtre S3, et que le client signe le point de terminaison, la région et le chemin exacts envoyés. Une réécriture par un proxy ou un autre profil choisi par un intermédiaire peut faire échouer un profil bien enregistré.

**Limitation d’usage ou à l’entrée.** Une réponse XML 429 **SlowDown** vient des limites d’usage de la clé ou du rôle : lisez Message et respectez Retry-After, si présent. Si trop de transferts sont simultanés, réduisez leur nombre. Réessayer ne reconstitue pas le quota d’octets. La limite distincte à l’entrée renvoie 429 en JSON **{"ok":false,"error":"Too many requests"}**, avec Retry-After, après 600 requêtes/minute par utilisateur ou 1 200/minute par IP. Attendez ce délai et espacez les tâches riches en requêtes. Les règles de stockage et de fichiers de l’espace de travail et le trafic sortant quotidien ont des limites distinctes.

**Un client de sauvegarde exige le versionnage du compartiment ou Object Lock.** Ces fonctions AWS ne sont pas prises en charge ici. L’adressage par chemin ne les active pas. Les importations au même nom utilisent l’historique dosya : 10 versions par défaut, élagage et conservation de sept jours des anciennes versions pour un propriétaire gratuit. Aucun ID de version AWS S3. Gardez des originaux indépendants.

Ne publiez jamais d’identifiants complets, d’URL de requête signée ou de sortie `--debug` non expurgée dans un signalement de problème public. Pour les refus liés à l’horloge ou à la présignature, consultez le guide dédié.

## Guides associés

- [Paramètres S3, opérations prises en charge et erreurs de droits](/integrations/s3-connect)
- [Signature des requêtes S3 et résolution des expirations](/integrations/s3-fix-signature-time-error)
- [Référence de configuration AWS CLI](https://docs.aws.amazon.com/cli/latest/topic/s3-config.html)