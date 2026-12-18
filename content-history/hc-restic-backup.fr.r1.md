---
{
  "articleId": "hc-restic-backup",
  "locale": "fr",
  "revision": 1,
  "title": "Sauvegarder avec restic vers dosya",
  "summary": "Créez un dépôt restic chiffré dans un espace de travail dosya via S3, lancez des sauvegardes, contrôlez le dépôt et restaurez des fichiers.",
  "category": "integrations",
  "articleSlug": "restic-backup",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "Vérification locale dans le code source le 18/12/2026, d’après apps/api/src/lib/s3/host-style.ts, apps/api/src/lib/s3/bucket-alias.ts, apps/api/src/pages/s3/[...path].ts, apps/api/src/lib/s3/router.ts, apps/api/src/lib/s3/operations/{subresources,delete-object,delete-objects,list-objects,put-object}.ts, apps/api/wrangler.jsonc, apps/web/src/pages/integrations/s3.tsx, apps/web/src/lib/integrations.ts, apps/web/src/i18n/messages/en.json et les guides existants s3-connect, nas-backup, duplicati et api-key-backup. Les commandes restic suivent les options S3 propres à restic et n’ont pas été exécutées en production ; la capacité d’une clé Sauvegarde à mener à bien une sauvegarde restic n’a pas été testée.",
  "related": [
    "hc-kopia-backup",
    "hc-s3-connect",
    "hc-api-key-scopes",
    "hc-trash-retention",
    "hc-s3-fix-signature-time-error"
  ],
  "keywords": [
    "restic",
    "restic s3",
    "sauvegarde restic vers dosya",
    "dépôt restic",
    "point de terminaison S3 restic init",
    "restauration restic",
    "sauvegarde chiffrée compatible S3"
  ],
  "sourceRevision": 1,
  "sourceHash": "b4bbbb44e0b0b55fbe686b0ec9295bc92f5b51571761191c728f783fa7fe1529"
}
---
restic est un programme de sauvegarde en ligne de commande qui chiffre vos données avant qu’elles quittent l’ordinateur. dosya stocke le dépôt sous forme de fichiers ordinaires dans un espace de travail, accessibles via notre passerelle S3. restic garde le mot de passe, les instantanés et les règles de conservation : conservez ce mot de passe en lieu sûr, car nous ne pouvons pas ouvrir le dépôt sans lui.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/restic-backup-help-workflow-2026-12-18.webp" data-light-href="/screenshots/restic-backup-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/restic-backup-help-workflow-2026-12-18-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/restic-backup-help-workflow-2026-12-18-dark.webp" type="image/webp" /><img src="/screenshots/restic-backup-help-workflow-2026-12-18.webp" alt="Quatre volets : créer les identifiants S3, définir les variables d’environnement restic, lancer une sauvegarde et restaurer un dossier de test." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>restic communique avec s3.dosya.dev, avec l’espace de travail comme compartiment et le dossier de votre choix comme dépôt. <a class="workflow-map-full" href="/screenshots/restic-backup-help-workflow-2026-12-18.webp" data-light-href="/screenshots/restic-backup-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/restic-backup-help-workflow-2026-12-18-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Avant de commencer

- Dans dosya, ouvrez **Intégrations → S3** dans l’espace de travail de destination. Sous **Paramètres de connexion**, copiez le nom de compartiment en minuscules qui commence par `ws-`. Il ouvre le même espace de travail que l’ID affiché à côté de **Bucket**.
- Utilisez le point de terminaison `s3.dosya.dev`, pas `api.dosya.dev/s3`. restic lit la première partie du chemin comme le compartiment : la forme `/s3` serait donc comprise comme un compartiment nommé `s3`.
- Vérifiez que l’horloge de l’ordinateur est à l’heure. Une horloge décalée de plusieurs minutes fait échouer toutes les requêtes signées.

## Quel droit de clé utiliser

restic supprime des fichiers dans son fonctionnement normal. Il retire ses propres fichiers de verrou après chaque commande, et `forget --prune` supprime les données dont aucun instantané n’a besoin. Une clé **Sauvegarde** ne peut rien supprimer : choisissez donc **Accès total** et limitez-la plutôt, en n’autorisant que **Passerelle S3** et en l’associant à l’**Espace** de destination.

## Étapes

1. Ouvrez **Profil → Clés API → Créer une clé API**, choisissez **Accès total**, et sous **Restrictions et expiration**, sélectionnez **Uniquement les protocoles choisis**, **Passerelle S3** et votre espace de travail. Sélectionnez **Générer la clé**.
2. Dépliez la ligne de la clé, sélectionnez **Activer** à côté de **Identifiants S3**, et enregistrez l’**Identifiant de clé d’accès** et la **Clé d’accès secrète**. Le secret ne s’affiche qu’une fois.
3. Dans un terminal, définissez les informations de connexion. Remplacez le compartiment et le dossier par les vôtres :

   ```
   export AWS_ACCESS_KEY_ID="DOSYA..."
   export AWS_SECRET_ACCESS_KEY="your-secret"
   export AWS_DEFAULT_REGION="us-east-1"
   export RESTIC_REPOSITORY="s3:https://s3.dosya.dev/ws-yourbucketname/restic/laptop"
   ```

4. Créez le dépôt avec `restic -o s3.bucket-lookup=path init`. Choisissez un mot de passe quand il vous est demandé et conservez-le ailleurs que sur cet ordinateur.
5. Sauvegardez un dossier avec `restic -o s3.bucket-lookup=path backup ~/Documents`, puis lancez `restic -o s3.bucket-lookup=path check` pour confirmer que le dépôt est lisible.
6. Restaurez dans un dossier vide avec `restic -o s3.bucket-lookup=path restore latest --target ~/restic-restore-test` et ouvrez quelques fichiers restaurés.

## Conservation et stockage

Pour éclaircir les anciens instantanés, lancez par exemple `restic -o s3.bucket-lookup=path forget --keep-daily 7 --keep-weekly 4 --prune`. Les fichiers supprimés par restic vont dans la corbeille de l’espace de travail et comptent toujours dans le stockage jusqu’à leur suppression définitive, après sept jours avec le forfait Free ou 30 jours avec un forfait payant. Prévoyez la place nécessaire.

Laissez restic gérer le dépôt. Renommer, déplacer ou supprimer des fichiers dans le dossier du dépôt depuis dosya peut le corrompre. Si une exécution échoue avec `SlowDown` ou le code 429, attendez et réessayez avec moins de tâches en parallèle.

## Résultat attendu

`restic snapshots` liste votre sauvegarde, `restic check` ne signale aucune erreur et les fichiers restaurés s’ouvrent normalement. Le dossier du dépôt apparaît sous `restic/laptop` dans l’espace de travail, dans Fichiers.

## Guides associés

- [Sauvegarder avec Kopia vers dosya](/integrations/kopia-backup)
- [Connecter un client compatible S3](/integrations/s3-connect)
- [Choisir les droits d’une clé API : lecture, importation, sauvegarde ou accès total](/developers/api-key-scopes)
- [Comprendre la conservation automatique de la corbeille](/files/trash-retention)
