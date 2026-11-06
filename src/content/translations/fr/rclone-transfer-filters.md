---
{
  "articleId": "hc-rclone-transfer-filters",
  "locale": "fr",
  "revision": 1,
  "title": "Filtrez les fichiers d’un transfert rclone",
  "summary": "Excluez des fichiers par des règles rclone, revoyez les chemins choisis, simulez la copie WebDAV dosya et vérifiez les octets sans suppression accidentelle par synchronisation.",
  "category": "integrations",
  "articleSlug": "rclone-transfer-filters",
  "status": "published",
  "lastReviewed": "2026-10-29",
  "verification": "Vérifié le 14/10/2026 à partir du code et des tests du dépôt local. Sources locales : src/pages/developer/rclone.astro ; apps/web/src/components/api-keys/create-key-dialog.tsx ; apps/web/src/pages/integrations/webdav.tsx ; apps/api/src/pages/webdav/[...path].ts ; apps/api/src/lib/webdav/methods/put.ts ; apps/api/src/lib/webdav/methods/get.ts ; apps/api/src/lib/webdav/methods/delete.ts ; apps/api/src/lib/versioned-write.ts. Références officielles : https://rclone.org/filtering/ ; https://rclone.org/webdav/ ; https://rclone.org/commands/rclone_copy/ ; https://rclone.org/commands/rclone_sync/ ; https://rclone.org/commands/rclone_check/ ; https://rclone.org/docs/ ; https://rclone.org/commands/rclone_obscure/. Commandes externes tirées des sources et vérifiées sur des jeux d’essai locaux temporaires lorsque cela est indiqué. Aucun identifiant de production utilisé ni aucune écriture distante effectuée. Les captures existantes conservent leur périmètre de vérification initial. Correction après relecture : l’ancienne illustration a été remplacée par un schéma du processus tiré des sources et conforme au guide actuel. Les deux thèmes 1200x675 ont été inspectés, sans texte coupé, sur page étroite et en taille réelle. Les schémas montrent les étapes des commandes, sans inventer d’interface.",
  "related": [
    "hc-rclone-copy",
    "hc-rclone-download"
  ],
  "keywords": [
    "rclone exclure fichiers du transfert",
    "option rclone filter-from",
    "règles d’inclusion et d’exclusion",
    "importation WebDAV"
  ],
  "sourceRevision": 5,
  "sourceHash": "fb0cff1d62ccf508cad476e232637e5ed5872e6b9f7afcbfc24a87d928e86b4e"
}
---
Utilisez les filtres rclone pour exclure des sauvegardes, des dossiers temporaires ou des extensions indésirables d’un transfert. Listez d’abord les chemins choisis, puis simulez **copy** avec les mêmes règles. Un filtre limite une commande cliente, pas l’accès offert par un identifiant dosya volé.

<figure class="help-screenshot"><a class="process-diagram-link" href="/screenshots/rclone-transfer-filters-help-workflow-2026-10-14.webp" data-light-href="/screenshots/rclone-transfer-filters-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/rclone-transfer-filters-help-workflow-2026-10-14-dark.webp"><picture class="process-diagram"><source data-theme-source="dark" media="not all" srcset="/screenshots/rclone-transfer-filters-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/rclone-transfer-filters-help-workflow-2026-10-14.webp" alt="Schéma du processus : lister les chemins sélectionnés par transfer.rules, simuler et exécuter la même copie filtrée, puis comparer les octets choisis à destination." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Schéma du processus : lister les chemins sélectionnés par transfer.rules, simuler et exécuter la même copie filtrée, puis comparer les octets choisis à destination. <a class="process-diagram-full" href="/screenshots/rclone-transfer-filters-help-workflow-2026-10-14.webp" data-light-href="/screenshots/rclone-transfer-filters-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/rclone-transfer-filters-help-workflow-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Avant de commencer

Les exemples importent le **contenu** de `./sample-source` dans un dossier `filter-checks` existant, via une connexion rclone WebDAV nommée `dosya-webdav`. Créez une arborescence source sans risque avec `report.pdf`, `draft.bak`, `tmp/cache.txt` et `photos/photo.jpg`. Choisissez une destination sans fichier important.

Pour une nouvelle connexion rclone, créez une clé dans **Profil → Clés API → Créer une clé API**. Choisissez **Accès total**, votre **Espace**, puis autorisez **WebDAV** dans **Restrictions et expiration → Protocoles → Uniquement les protocoles choisis**. Enregistrez la clé `dos_…` complète à sa génération. Copiez l’URL HTTPS de montage entière dans **Intégrations → WebDAV**. Exécutez `rclone config`, choisissez une connexion `webdav` neuve, Vendor `other`, cette URL, l’adresse e-mail du propriétaire pour User et la clé API à l’invite masquée Password. Gardez la configuration privée : le masquage du mot de passe rclone est réversible.

Un montage normal liste six collections. Écrivez via `All`, pas une vue intelligente comme `Images`. Une clé ancrée expose déjà les enfants du dossier choisi à la racine : remplacez `dosya-webdav:All/filter-checks` ci-dessous par `dosya-webdav:filter-checks`. Créez d’abord cette destination dans Fichiers ou avec `rclone mkdir`. Les droits de la clé et votre rôle d’espace de travail doivent autoriser WebDAV et le transfert. Choisir Accès total n’élargit pas votre rôle.

## Étapes : excluez des fichiers et simulez le transfert

1. **Confirmez les deux chemins.** Le premier argument de copie est la source, le second reçoit les fichiers. Pour télécharger, inversez-les et choisissez une cible locale vide. Ces exemples n’utilisent jamais `sync`.
2. **Listez les fichiers source choisis.** Plusieurs options `--exclude` omettent les fichiers `.bak` partout et la sous-arborescence `tmp` à la racine :

```sh
rclone lsf ./sample-source --recursive --files-only --exclude '*.bak' --exclude '/tmp/**'
```

Attendez `report.pdf` et `photos/photo.jpg`, sans `draft.bak` ni `tmp/cache.txt`. Un `/` initial ancre la règle à **la racine de l’argument source**. `/tmp/**` n’exclut pas `photos/tmp/cache.txt`. `**` traverse les séparateurs de dossiers, tandis que `*` reste dans un segment. Utilisez des barres obliques dans les motifs sur tout système. La correspondance respecte la casse, sauf ajout volontaire de `--ignore-case`.

3. **Simulez sans écrire.** Gardez exactement ces filtres :

```sh
rclone copy ./sample-source dosya-webdav:All/filter-checks --exclude '*.bak' --exclude '/tmp/**' --dry-run -vv
```

Lisez les chemins prévus et les erreurs. Une simulation peut contacter et lister la destination, sans importer les fichiers prévus. Ses compteurs simulés ne prouvent pas l’arrivée d’octets. Si un nom inattendu est choisi, corrigez la règle et relancez le listage et la simulation.

4. **Exécutez la copie vérifiée.** Retirez seulement `--dry-run`, sans changer les chemins ni les règles :

```sh
rclone copy ./sample-source dosya-webdav:All/filter-checks --exclude '*.bak' --exclude '/tmp/**' --progress
```

Mettez les motifs entre guillemets pour transmettre le joker à rclone. Les apostrophes conviennent à ces exemples dans les shells POSIX et PowerShell. Utilisez des guillemets doubles dans l’invite de commandes Windows. N’employez pas `dosya-webdav:*.pdf` à la place d’un filtre.

## Incluez certains types ou ordonnez des règles mixtes

Pour les PDF seuls, utilisez uniquement la famille d’inclusion :

```sh
rclone lsf ./sample-source --recursive --files-only --include '*.pdf'
```

`--include` ajoute implicitement une règle finale excluant tout. Pour combiner les types autorisés et les exceptions, utilisez **seulement** la famille de filtres, sans mélanger `--include`, `--exclude` et `--filter`. Créez `transfer.rules` hors de l’arborescence source avec ce contenu :

```text
# Drop private and temporary material before allowing document types.
- /private/**
- *.bak
+ *.pdf
+ *.jpg
- **
```

Les règles s’appliquent de haut en bas. La première correspondance l’emporte. `+ *.pdf` seul ne rejette pas le reste : la règle finale explicite `- **` est donc essentielle. Les commentaires sur une ligne entière avec `#` et `;` sont acceptés. Un commentaire en fin de règle fait partie du motif. Gardez le même fichier pour tout le processus :

```sh
rclone lsf ./sample-source --recursive --files-only --filter-from ./transfer.rules
rclone copy ./sample-source dosya-webdav:All/filter-checks --filter-from ./transfer.rules --dry-run -vv --dump filters
rclone copy ./sample-source dosya-webdav:All/filter-checks --filter-from ./transfer.rules --progress
rclone check ./sample-source dosya-webdav:All/filter-checks --filter-from ./transfer.rules --one-way --download
```

Pour l’exemple, ces règles sélectionnent `report.pdf` et `photos/photo.jpg`. `check --download` lit les octets pour les comparer et consomme du quota de téléchargement. `--one-way` vérifie les fichiers source sélectionnés sans exiger l’absence d’autres fichiers à destination. Le code zéro, la liste de candidats attendue et un contrôle des octets réussi établissent le résultat de cette copie filtrée. Tout autre code demande une analyse.

## Résultat attendu et risques de suppression

Seuls les fichiers sélectionnés par les règles vérifiées sont copiés. Les fichiers locaux exclus restent sur l’ordinateur et **copy** ne supprime pas les objets uniquement à destination. Un fichier de même nom peut toutefois être remplacé si rclone juge un transfert nécessaire. dosya crée une nouvelle version, avec conservation limitée de l’historique, sans garantir une récupération permanente.

Avec **sync**, les fichiers de destination dans le périmètre choisi peuvent être supprimés pour correspondre à la source. Les chemins exclus sont normalement protégés de la suppression par synchronisation. `--delete-excluded` retire cette protection et peut supprimer précisément les fichiers masqués par les filtres. `rclone purge` ignore les filtres. N’utilisez aucun des deux pour nettoyer ce test plus vite. Une suppression distante place les fichiers admissibles dans la corbeille et révoque leurs liens de partage. Une suppression locale ne se récupère pas par la corbeille dosya.

## Dépannage

**Aucun élément choisi.** Vérifiez la barre initiale et la casse. Vérifiez aussi si vous avez ciblé seulement un dossier (`/photos/`) au lieu de ses fichiers (`/photos/**`). `--dump filters -vv` affiche les règles appliquées. Ne changez pas le sens du transfert pendant le dépannage des motifs.

**Exception ignorée.** Placez l’exclusion avant l’inclusion plus large dans le fichier de filtres. Mélanger les familles ne conserve pas l’ordre visuel de la ligne de commande. Regroupez les règles dans un seul fichier utilisé avec `--filter-from`.

**403, Locked ou quota dépassé.** Les filtres ne contournent ni les restrictions du rôle ou de la clé, ni les verrous, ni les extensions bloquées, ni les limites de capacité de stockage. Importer par WebDAV exige Content-Length et un dossier parent existant. Pour un 429, respectez Retry-After et réduisez la simultanéité. Plusieurs flux GET par plages peuvent exiger `--multi-thread-streams 0` en plus de `--transfers 1` lors du téléchargement.

## Guides associés

- [Configurez une connexion rclone dosya](/integrations/rclone)
- [Comprenez les suppressions de copie et de synchronisation](/integrations/rclone-copy-vs-sync)
- [Règles officielles de filtrage rclone](https://rclone.org/filtering/)