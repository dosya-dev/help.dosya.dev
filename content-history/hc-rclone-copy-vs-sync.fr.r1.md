---
{
  "articleId": "hc-rclone-copy-vs-sync",
  "locale": "fr",
  "revision": 1,
  "title": "Choisissez entre copie et synchronisation rclone",
  "summary": "Comparez la copie et la synchronisation rclone, simulez les suppressions à destination, comprenez les versions et la conservation en corbeille dosya, puis vérifiez le résultat final.",
  "category": "integrations",
  "articleSlug": "rclone-copy-vs-sync",
  "status": "published",
  "lastReviewed": "2026-10-29",
  "verification": "Sources vérifiées le 14/10/2026 : src/pages/developer/rclone.astro ; apps/api/src/lib/webdav/auth.ts ; apps/api/src/pages/webdav/[...path].ts ; apps/api/src/lib/webdav/views.ts ; apps/api/src/lib/webdav/methods/put.ts ; apps/api/src/lib/webdav/methods/delete.ts ; apps/api/src/lib/webdav/methods/delete.subtree-authz.unit.test.ts ; apps/api/src/lib/webdav/methods/delete.ancestor-lock.unit.test.ts ; apps/api/src/lib/versioned-write.ts ; apps/api/src/pages/api/internal/files/trim-versions.ts ; apps/api/src/pages/api/internal/files/purge-trash.ts ; apps/api/src/lib/files/purge.ts ; apps/api/src/lib/usage/plan-limits.ts ; apps/cron/src/index.ts. Références officielles : https://rclone.org/commands/rclone_copy/ ; https://rclone.org/commands/rclone_sync/ ; https://rclone.org/commands/rclone_check/ ; https://rclone.org/webdav/ ; https://rclone.org/docs/. L’historique rclone-copy du 11/10/2026 vérifie seulement la préservation par copie, pas la suppression distante par synchronisation. Illustration exacte de copie et synchronisation conservée, vue d’ensemble marketing retirée. Exemples testés sans risque sur fichiers locaux. Aucune synchronisation de production exécutée. Relecture du dépôt local et commandes vérifiées sans identifiants de production.",
  "related": [
    "hc-rclone-copy",
    "hc-rclone-download"
  ],
  "keywords": [
    "rclone copie ou synchronisation",
    "simulation rclone",
    "suppression à destination",
    "synchronisation WebDAV",
    "versions de fichiers",
    "conservation en corbeille",
    "stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "7bbcabd45036e823c8d6f328c0e2f5d5d25726c9c871ea935d6f4e51de7ab0d3"
}
---
Choisissez `rclone copy` pour garder les fichiers présents seulement à destination. Réservez `rclone sync` à un miroir d’une source complète et fiable. Les deux peuvent remplacer un fichier modifié au même chemin relatif. Seule la synchronisation supprime aussi les fichiers de destination absents de sa source.

| Opération | Effet du local vers dosya | Effet de dosya vers le local |
| --- | --- | --- |
| `copy` | Ajoute ou actualise les fichiers cloud choisis, garde ceux uniquement cloud | Ajoute ou actualise les fichiers locaux, garde ceux uniquement locaux |
| `sync` | Aligne la destination cloud choisie sur la source, suppressions comprises | Aligne la destination locale choisie sur la source cloud, suppressions comprises |

La source est le **premier** chemin, la destination le **second**. Ce sont des opérations à sens unique, pas une paire de synchronisation bidirectionnelle. Voir les références officielles de [copie](https://rclone.org/commands/rclone_copy/) et de [synchronisation](https://rclone.org/commands/rclone_sync/).

<figure class="help-screenshot"><a href="/screenshots/rclone-copy-vs-sync-help-workflow-2026-10-14.webp"><img src="/screenshots/rclone-copy-vs-sync-help-workflow-2026-10-14.webp" alt="Processus de choix entre copie et synchronisation rclone : comparer les commandes, choisir la copie pour garder les fichiers supplémentaires à destination ou la synchronisation pour un miroir exact. Leurs effets de suppression doivent correspondre au besoin." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Processus de choix entre copie et synchronisation rclone : comparer les commandes, choisir la copie pour garder les fichiers supplémentaires à destination ou la synchronisation pour un miroir exact. Leurs effets de suppression doivent correspondre au besoin. <a href="/screenshots/rclone-copy-vs-sync-help-workflow-2026-10-14.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Établissez une connexion rclone avant de choisir l’opération

Après installation depuis les [téléchargements rclone](https://rclone.org/downloads/), exécutez `rclone version`. Pour WebDAV dosya, créez une clé dans [Profil → Clés API](https://app.dosya.dev/profile/api) et autorisez **WebDAV** dans ses protocoles. Choisissez **Accès total** pour une destination distante à mettre en miroir : la suppression exige cette portée. Votre rôle doit encore autoriser l’importation, la création de dossiers et les suppressions concernées. Une clé de lecture seule suffit pour télécharger une source cloud en local.

Copiez l’adresse d’**Intégrations → WebDAV → Point d’accès et identifiants** pour l’espace de travail voulu. Dans `rclone config`, créez `dosya-webdav` avec Storage `webdav`, Vendor `other`, l’URL HTTPS complète, l’adresse e-mail du propriétaire de la clé pour User et la clé API complète à l’invite masquée Password. Laissez bearer token vide et gardez la connexion rclone. La [référence WebDAV](https://rclone.org/webdav/) documente ces options. Excluez la configuration privée des diagnostics partagés.

```sh
rclone lsf dosya-webdav:
rclone lsf dosya-webdav:All/rclone-checks --recursive
```

Les montages ordinaires exposent six collections. Utilisez **All** pour l’arborescence réelle inscriptible. Une clé ancrée montre directement les enfants du dossier autorisé : retirez `All/` et utilisez le chemin relatif de l’enfant. Limitez un miroir à un sous-dossier dédié, pas à la racine de connexion, une vue intelligente ou un espace de travail avec les fichiers d’autrui. Des fichiers source masqués ou inaccessibles peuvent rendre le listage incomplet. Vérifiez qu’il contient tout ce que la destination doit garder.

## Étapes : simulez un échantillon sans risque

Utilisez un dossier local `sample-source` préparé avec soin et une destination de test distincte `rclone-checks`. Le contenu source va à destination sans niveau de dossier source supplémentaire.

```sh
rclone copy ./sample-source dosya-webdav:All/rclone-checks --dry-run --progress
rclone sync ./sample-source dosya-webdav:All/rclone-checks --dry-run --progress
```

Examinez les chemins et chaque suppression prévue. La simulation peut afficher des totaux planifiés sans aucune copie ni suppression permanente. Si un fichier uniquement distant doit rester, le second plan ne convient pas à ce dossier. Mettez les chemins avec espaces entre guillemets et vérifiez le répertoire courant avant tout chemin relatif.

Une source locale vide ou erronée est particulièrement dangereuse pour un miroir : les fichiers de destination peuvent sembler indésirables. Les filtres changent la sélection, et `--delete-excluded` permet aussi de supprimer les éléments de destination exclus. Ne l’ajoutez pas pour résoudre une différence inexpliquée. rclone évite normalement les suppressions après erreur. `--ignore-errors` modifie cette protection. Voir [rclone sync](https://rclone.org/commands/rclone_sync/).

## Copiez, ou approuvez vous-même la mise en miroir

Pour le test d’ajout :

```sh
rclone copy ./sample-source dosya-webdav:All/rclone-checks --progress
```

Après vérification de la simulation exacte de synchronisation, si tous les éléments uniquement à destination peuvent être supprimés, exécutez :

```sh
rclone sync ./sample-source dosya-webdav:All/rclone-checks --progress
```

La seconde commande supprime réellement des fichiers. Ce guide ne l’exécute pas pour vous. Les captures dosya vérifiées prouvent une commande **copy** réussie et la préservation d’un fichier uniquement distant, pas une suppression par synchronisation terminée. Les exemples suivent le contrat officiel de la commande et le comportement de suppression dosya vérifié dans les sources.

Inverser les chemins fait du dossier local la destination. Par exemple, `rclone sync dosya-webdav:All/rclone-checks ./sample-download` peut supprimer les fichiers uniquement locaux de `sample-download`. La corbeille dosya ne restaure pas un fichier supprimé seulement sur l’ordinateur. Gardez une sauvegarde locale indépendante avant de synchroniser dans ce sens.

## Effets du remplacement et de la suppression dans dosya

Quand rclone envoie un contenu différent vers un nom de fichier actif identique dans le même dossier cloud réel, WebDAV écrit une **nouvelle version du fichier existant**, en gardant son identité. `copy` ne signifie donc pas « ne jamais écraser ». Avec Vendor `other`, les comparaisons de métadonnées et de hachage sont limitées. Les fichiers retransmis peuvent créer d’autres versions.

Le plafond d’historique de l’espace de travail est de **10 versions** par défaut. Un plafond nul ou négatif retire cette limite de nombre. Les anciennes versions des propriétaires utilisant le forfait gratuit peuvent être élaguées après **7 jours**, en gardant la plus récente. Le nombre est aussi limité dans les espaces payants : l’historique ne garantit pas une restauration illimitée. Les originaux et les versions conservées occupent du stockage.

DELETE WebDAV place le fichier cloud dans la corbeille et révoque ses liens de partage. Supprimer un dossier y place sa sous-arborescence. Les droits de suppression dépendent de la propriété de chaque élément concerné. Le verrouillage d’un fichier, d’un dossier parent ou d’une sauvegarde peut empêcher l’opération même avec une clé d’accès total. La corbeille consomme du stockage jusqu’à la purge définitive.

Restaurez les données cloud supprimées admissibles via **Corbeille** avant expiration. La purge automatique intervient après **7 jours** pour les propriétaires d’espace de travail dont le forfait effectif est gratuit et **30 jours** pour les autres. Elle dépend du forfait effectif du propriétaire, pas de l’abonnement de l’opérateur rclone. La purge retire irréversiblement les données et les versions conservées. Ne supposez pas qu’une restauration réactive les liens de partage révoqués.

## Vérifiez la fin sans vous fier à la barre de progression

```sh
rclone lsf dosya-webdav:All/rclone-checks --recursive
rclone check ./sample-source dosya-webdav:All/rclone-checks --download --one-way
```

Relevez le code de sortie du transfert avant le listage : `echo $?` dans un shell POSIX, `$LASTEXITCODE` dans PowerShell. **0** indique l’absence d’erreurs restantes, pas forcément un transfert. Examinez les autres codes et erreurs selon la [liste des codes de sortie rclone](https://rclone.org/docs/#exit-code).

`check --download --one-way` compare le contenu source aux octets téléchargés de destination sans modifier les fichiers et accepte les éléments uniquement à destination après copie. Après synchronisation, omettez `--one-way` pour signaler aussi les différences de chaque côté. Voir [rclone check](https://rclone.org/commands/rclone_check/). Vérifiez le dossier dosya dans **Fichiers**. Si une suppression était prévue, inspectez aussi **Corbeille** et le listage des éléments restants.

Ces contrôles relisent les octets cloud et consomment du trafic sortant. Le stockage de l’espace de travail, les restrictions d’importation, la simultanéité de clé ou de rôle et le quota quotidien de trafic sortant limitent toujours l’exécution. En cas de code HTTP **429**, respectez le délai fourni et cherchez la limite concernée au lieu de réessayer en boucle.

## Reprenez après un miroir refusé ou partiel

- **API key scope must be 'full' to delete** indique une portée de clé insuffisante, **Delete not allowed** un refus lié au rôle ou à la propriété. Une importation réussie ne prouve pas le droit de supprimer chaque élément de destination.
- **Locked** (423) exige de résoudre le verrou du fichier ou du dossier parent concerné. Répéter la commande ne le contourne pas.
- Des transferts peuvent réussir avant un échec ultérieur. Examinez la destination active, la corbeille et l’historique avant de retenter. Un code non nul n’annule pas les importations réussies.
- Si les mauvais fichiers ont été mis à la corbeille, arrêtez la tâche, restaurez vite les éléments cloud admissibles et vérifiez séparément les versions de remplacement. Si la destination locale a été endommagée, restaurez-la depuis votre sauvegarde locale.

Gardez la copie par défaut si la destination contient des fichiers créés indépendamment. Utilisez un dossier miroir dédié et une nouvelle simulation vérifiée dès que la sélection source ou la destination change.

## Résultat attendu

La copie garde les éléments uniquement à destination. Une synchronisation volontairement approuvée les retire de la destination choisie. Vérifiez séparément les remplacements et les suppressions. Un bilan de transfert réussi ne prouve pas une possibilité de récupération complète.

## Guides associés

- [Configurez et testez rclone](/integrations/rclone)
- [Téléchargez des fichiers avec rclone](/integrations/rclone-download)