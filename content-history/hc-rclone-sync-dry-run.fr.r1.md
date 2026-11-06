---
{
  "articleId": "hc-rclone-sync-dry-run",
  "locale": "fr",
  "revision": 1,
  "title": "Simulez une synchronisation rclone",
  "summary": "Simulez un miroir rclone à sens unique avec sync --dry-run, examinez les transferts et suppressions prévus, puis exécutez la commande réelle seulement après vérification.",
  "category": "integrations",
  "articleSlug": "rclone-sync-dry-run",
  "status": "published",
  "lastReviewed": "2026-10-29",
  "verification": "Sources vérifiées localement le 15/10/2026 : apps/web/src/pages/integrations/rclone.tsx ; apps/web/src/lib/integrations.ts ; src/pages/developer/rclone.astro ; apps/help/src/content/articles/rclone-copy-vs-sync.md ; apps/api/src/lib/webdav/methods/delete.ts et packages/prod-smoke/src/rclone-config.ts. Configuration native, solution de repli S3 et exemples de simulation vérifiés localement. Aucune synchronisation de production exécutée.",
  "related": [
    "hc-rclone-copy",
    "hc-rclone-download"
  ],
  "keywords": [
    "simulation de synchronisation rclone",
    "simulation de miroir du stockage cloud",
    "plan de suppression rclone",
    "connexion rclone dosya"
  ],
  "sourceRevision": 6,
  "sourceHash": "38b3a4413425f4c3353aae3dbe432da6bfc656bf5eeb56f57e26e00fb4f38029"
}
---
`rclone sync` aligne son second chemin sur le premier. Les fichiers présents seulement à destination peuvent être supprimés. Vérifiez donc le sens et simulez chaque paire exacte. `--dry-run` demande à rclone d’annoncer le travail prévu sans appliquer copies, remplacements ni suppressions.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/rclone-sync-dry-run-help-workflow-2026-10-14.webp" data-light-href="/screenshots/rclone-sync-dry-run-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/rclone-sync-dry-run-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/rclone-sync-dry-run-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/rclone-sync-dry-run-help-workflow-2026-10-14.webp" alt="Vérification d’un miroir rclone en quatre étapes : choisir dosya intégré ou le repli S3, relever les deux arborescences, examiner la simulation de synchronisation et approuver séparément la commande réelle." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Configurez le module disponible dans votre version de rclone, gardez les deux listages et approuvez chaque suppression prévue avant de retirer <code>--dry-run</code>. <a class="workflow-map-full" href="/screenshots/rclone-sync-dry-run-help-workflow-2026-10-14.webp" data-light-href="/screenshots/rclone-sync-dry-run-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/rclone-sync-dry-run-help-workflow-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Configurez rclone sans version dérivée

Le module dosya est intégré aux versions actuelles de rclone. N’installez pas de version dérivée propre à dosya. Lancez la configuration standard :

```sh
rclone config
```

Créez une clé API avec les droits requis pour le sens choisi. Une destination cloud pouvant recevoir des importations et des suppressions exige **Accès total** et les droits de rôle correspondants dans l’espace de travail. Une source cloud seulement téléchargée en local peut utiliser **Read only**. Gardez la clé hors de l’historique du terminal et des journaux partagés.

Créez une connexion rclone, nommez-la `dosya` et choisissez **dosya** dans la liste des fournisseurs de stockage. Saisissez l’ID d’espace de travail et la clé API demandés. Vérifiez cette connexion native avant de planifier un miroir :

```sh
rclone lsf dosya:
```

Si **dosya** manque dans la liste, mettez rclone à jour ou configurez son module S3 standard en repli, comme décrit dans la [documentation rclone de dosya](https://dosya.dev/developer/rclone/) :

```sh
rclone config create dosya s3 \
  provider=Other \
  access_key_id=dos_your_access_key \
  secret_access_key=your_secret_access_key \
  endpoint=https://api.dosya.dev/s3 \
  region=us-east-1

rclone lsf dosya:WORKSPACE_ID
```

Les commandes suivantes utilisent le chemin natif `dosya:/mirror-check`. Avec le repli S3, utilisez `dosya:WORKSPACE_ID/mirror-check`, car l’ID d’espace de travail sert de compartiment.

## Étapes

1. Exécutez `rclone config`, choisissez le fournisseur **dosya** intégré et vérifiez que `rclone lsf dosya:` fonctionne. Si le fournisseur manque, configurez le repli S3 et listez plutôt `dosya:WORKSPACE_ID`.
2. Créez une petite source locale connue, comme `./sample-source`, et une destination cloud isolée, comme `dosya:/mirror-check`. Sauvegardez ce qui existe déjà à destination.
3. Listez récursivement la source locale et la destination `dosya:`, puis gardez la sortie :

   ```sh
   rclone lsf ./sample-source --recursive
   rclone lsf dosya:/mirror-check --recursive
   ```

4. Simulez avec des lignes d’opérations détaillées :

   ```sh
   rclone sync ./sample-source dosya:/mirror-check --dry-run --progress -vv
   ```

5. Examinez chaque chemin marqué pour copie, remplacement ou suppression. **Skipped copy as --dry-run is set** confirme la simulation. Si un fichier uniquement à destination doit rester, arrêtez et utilisez `rclone copy` ou déplacez-le hors du miroir.
6. Resimulez après tout changement de filtre, de contenu source, de répertoire courant ou de destination. Seulement après cette seconde vérification, retirez vous-même `--dry-run` pour exécuter la commande réelle :

   ```sh
   rclone sync ./sample-source dosya:/mirror-check --progress -vv
   ```

<figure class="help-screenshot"><a href="/screenshots/developer-rclone-overview-2026-10-13.webp"><img src="/screenshots/developer-rclone-overview-2026-10-13.webp" alt="Page d’intégration rclone dosya avec fournisseur dosya intégré, champs de connexion rclone, solution de repli S3 et exemples de commandes." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Les versions actuelles de rclone intègrent le fournisseur natif <code>dosya:</code>. La passerelle S3 reste disponible si une ancienne version ne le liste pas. <a href="/screenshots/developer-rclone-overview-2026-10-13.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Règles de suppression et de récupération

Une source vide ou erronée rend tous les éléments de destination candidats à la suppression. Les filtres redéfinissent aussi le miroir. `--delete-excluded` autorise la suppression du contenu exclu à destination. rclone évite normalement les suppressions après erreur de transfert, tandis que `--ignore-errors` assouplit cette protection. N’ajoutez aucune de ces options pour contourner un plan inexpliqué.

Inverser les chemins change le risque. Cette commande aligne un dossier local sur dosya et peut supprimer les fichiers uniquement locaux :

```sh
rclone sync dosya:/mirror-check ./sample-download --dry-run --progress -vv
```

dosya ne peut pas restaurer des données supprimées seulement de votre ordinateur. Gardez une sauvegarde locale indépendante avant d’approuver ce sens. Une synchronisation réelle vers la destination native `dosya:` supprime chaque élément deux fois : la première requête le place dans la corbeille dosya, la seconde le purge définitivement pour libérer le stockage. La corbeille ne peut donc pas récupérer un élément uniquement à destination supprimé par ce module. Gardez une copie indépendante avant d’approuver la commande réelle.

La simulation est réversible car elle n’écrit rien. La commande réelle n’est pas transactionnelle : des transferts peuvent réussir avant une erreur ultérieure, et réessayer n’annule pas les changements précédents.

## Vérifiez l’exécution réelle

Relevez le code de sortie, relistez la destination et comparez les octets sans modifier les données de part et d’autre :

```sh
echo $?
rclone lsf dosya:/mirror-check --recursive
rclone check ./sample-source dosya:/mirror-check --download
```

Le code `0` signifie que la commande n’a plus d’erreur, sans prouver qu’un transfert a eu lieu. Un autre code peut laisser des opérations partielles réussies. Inspectez le dossier dosya et comparez-le au listage initial avant de retenter. Les éléments supprimés par le module natif sont déjà purgés de la corbeille.

## Résultat attendu

La simulation donne le plan exact du miroir à sens unique sans changer les arborescences. Si la synchronisation réelle approuvée est ensuite lancée, la destination correspond à la source, avec suppression voulue des éléments uniquement à destination, et `rclone check` ne trouve aucune différence de contenu.

## Guides associés

- [Copiez avec rclone](/integrations/rclone)
- [Téléchargez avec rclone](/integrations/rclone-download)