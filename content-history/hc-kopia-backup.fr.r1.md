---
{
  "articleId": "hc-kopia-backup",
  "locale": "fr",
  "revision": 1,
  "title": "Sauvegarder avec Kopia vers dosya",
  "summary": "Créez un dépôt Kopia chiffré dans un espace de travail dosya via S3, prenez des instantanés, vérifiez-les et restaurez des fichiers.",
  "category": "integrations",
  "articleSlug": "kopia-backup",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "Vérification locale dans le code source le 18/12/2026, d’après apps/api/src/lib/s3/host-style.ts, apps/api/src/lib/s3/bucket-alias.ts, apps/api/src/pages/s3/[...path].ts, apps/api/src/lib/s3/router.ts, apps/api/src/lib/s3/operations/{subresources,delete-object,delete-objects,list-objects,put-object}.ts, apps/api/src/lib/s3/operations/list-objects.bounded-reads.unit.test.ts, apps/api/wrangler.jsonc, apps/web/src/pages/integrations/s3.tsx, apps/web/src/lib/integrations.ts, apps/web/src/i18n/messages/en.json et les guides existants s3-connect, nas-backup, duplicati et api-key-backup. Les commandes Kopia suivent les options S3 propres à Kopia et n’ont pas été exécutées en production ; la capacité d’une clé Sauvegarde à mener à bien un instantané Kopia n’a pas été testée.",
  "related": [
    "hc-restic-backup",
    "hc-s3-connect",
    "hc-api-key-scopes",
    "hc-trash-retention",
    "hc-s3-fix-signature-time-error"
  ],
  "keywords": [
    "kopia",
    "kopia s3",
    "sauvegarde kopia vers dosya",
    "kopia repository create s3",
    "restauration kopia",
    "maintenance kopia",
    "sauvegarde chiffrée compatible S3"
  ],
  "sourceRevision": 1,
  "sourceHash": "9c13f7e47a6a7fd05130eb7b5ec47640e6be6be4e5478a39f78c6baf2eb33772"
}
---
Kopia prend des instantanés chiffrés et dédupliqués de vos dossiers, en ligne de commande ou avec l’application KopiaUI. dosya conserve le dépôt sous forme de fichiers ordinaires dans un espace de travail, accessibles via notre passerelle S3. Kopia garde le mot de passe du dépôt et les règles d’instantané, et nous ne pouvons pas récupérer un dépôt dont le mot de passe est perdu.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/kopia-backup-help-workflow-2026-12-18.webp" data-light-href="/screenshots/kopia-backup-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/kopia-backup-help-workflow-2026-12-18-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/kopia-backup-help-workflow-2026-12-18-dark.webp" type="image/webp" /><img src="/screenshots/kopia-backup-help-workflow-2026-12-18.webp" alt="Quatre volets : créer les identifiants S3, créer le dépôt Kopia, prendre un instantané et le restaurer dans un dossier de test." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Kopia se connecte à s3.dosya.dev avec l’espace de travail comme compartiment et un préfixe qui range chaque dépôt dans son propre dossier. <a class="workflow-map-full" href="/screenshots/kopia-backup-help-workflow-2026-12-18.webp" data-light-href="/screenshots/kopia-backup-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/kopia-backup-help-workflow-2026-12-18-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Avant de commencer

- Dans l’espace de travail de destination, ouvrez **Intégrations → S3**. Sous **Paramètres de connexion**, copiez le nom de compartiment en minuscules qui commence par `ws-`. Il mène au même espace de travail que l’ID affiché à côté de **Bucket**.
- Indiquez à Kopia l’hôte `s3.dosya.dev` comme point de terminaison. Kopia attend un simple nom d’hôte : `api.dosya.dev/s3` ne fonctionne donc pas ici.
- Vérifiez que l’horloge de l’ordinateur est exacte, car les requêtes signées échouent quand elle dérive.
- Ne définissez ni `--retention-mode` ni `--retention-period`. Ces options nécessitent S3 Object Lock, que notre passerelle ne propose pas.

## Quel droit de clé utiliser

Kopia supprime des objets dans le cadre de son fonctionnement normal : sa maintenance, qu’il lance aussi de lui-même après les instantanés, retire les blocs d’index et de données devenus inutiles. Une clé **Sauvegarde** refuse toute suppression : utilisez donc **Accès total**, autorisé uniquement pour **Passerelle S3** et limité à l’**Espace** de sauvegarde.

## Étapes

1. Ouvrez **Profil → Clés API → Créer une clé API**, choisissez **Accès total**, puis sous **Restrictions et expiration**, choisissez **Uniquement les protocoles choisis**, **Passerelle S3** et l’espace de travail. Sélectionnez **Générer la clé**.
2. Dépliez la nouvelle clé, sélectionnez **Activer** à côté de **Identifiants S3**, et copiez l’**Identifiant de clé d’accès** et la **Clé d’accès secrète** avant de fermer la boîte de dialogue.
3. Créez le dépôt, en remplaçant le compartiment et les identifiants par les vôtres :

   ```
   kopia repository create s3 \
     --bucket=ws-yourbucketname \
     --prefix=kopia/laptop/ \
     --endpoint=s3.dosya.dev \
     --region=us-east-1 \
     --access-key=DOSYA... \
     --secret-access-key=your-secret
   ```

4. Choisissez un mot de passe de dépôt quand il vous est demandé et gardez-en une copie ailleurs que sur cet ordinateur.
5. Prenez un instantané avec `kopia snapshot create ~/Documents`, puis lancez `kopia snapshot verify` pour le relire.
6. Trouvez l’ID de l’instantané avec `kopia snapshot list ~/Documents`, restaurez-le avec `kopia restore <snapshot-id> ~/kopia-restore-test` et ouvrez quelques fichiers.

Sur un autre ordinateur, utilisez `kopia repository connect s3` avec les mêmes options et le même mot de passe pour accéder au dépôt.

## Conservation et stockage

Kopia applique sa propre règle de conservation, définie avec `kopia policy set`. Quand la maintenance retire des blocs, ceux-ci passent dans la corbeille de l’espace de travail et comptent dans le stockage jusqu’à leur purge : après sept jours si le propriétaire a le forfait Free, ou après 30 jours avec un forfait payant. Quelques petits fichiers Kopia sont souvent réécrits, et chaque réécriture conserve une copie antérieure dans l’historique des versions du fichier.

Laissez le dossier du dépôt à Kopia. Déplacer, renommer ou supprimer ses fichiers dans dosya peut rendre les instantanés illisibles. Si des commandes échouent avec `SlowDown` ou le code HTTP 429, faites une pause et lancez moins de tâches à la fois.

## Résultat attendu

`kopia snapshot list` affiche l’instantané, `kopia snapshot verify` se termine sans erreur et les fichiers restaurés s’ouvrent. Dans Fichiers, le dépôt apparaît sous `kopia/laptop` dans l’espace de travail.

## Guides associés

- [Sauvegarder avec restic vers dosya](/integrations/restic-backup)
- [Connecter un client compatible S3](/integrations/s3-connect)
- [Choisir les droits d’une clé API : lecture, importation, sauvegarde ou accès total](/developers/api-key-scopes)
- [Comprendre la conservation automatique de la corbeille](/files/trash-retention)
