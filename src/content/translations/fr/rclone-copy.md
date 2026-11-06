---
{
  "articleId": "hc-rclone-copy",
  "locale": "fr",
  "revision": 1,
  "title": "Copiez des fichiers avec rclone via WebDAV",
  "summary": "Configurez rclone WebDAV avec une clé API d’espace de travail, simulez une copie, vérifiez les fichiers importés et comprenez les chemins racines et les limites de remplacement.",
  "category": "integrations",
  "articleSlug": "rclone",
  "status": "published",
  "lastReviewed": "2026-10-29",
  "verification": "Sources vérifiées le 14/10/2026 : src/pages/developer/rclone.astro ; apps/web/src/pages/integrations/webdav.tsx ; apps/web/src/components/api-keys/create-key-dialog.tsx ; apps/api/src/lib/webdav/auth.ts ; apps/api/src/pages/webdav/[...path].ts ; apps/api/src/lib/webdav/views.ts ; apps/api/src/lib/webdav/methods/get.ts ; apps/api/src/lib/webdav/methods/put.ts ; apps/api/src/lib/webdav/methods/mkcol.ts ; apps/api/src/lib/webdav/xml.ts ; apps/api/src/lib/versioned-write.ts ; apps/api/src/pages/api/internal/files/trim-versions.ts ; apps/api/src/lib/usage/plan-limits.ts ; apps/api/src/lib/plans.ts. Références officielles externes : https://rclone.org/webdav/ ; https://rclone.org/commands/rclone_copy/ ; https://rclone.org/commands/rclone_sync/ ; https://rclone.org/commands/rclone_obscure/ ; https://rclone.org/docs/. Vérification du 11/10/2026 conservée : somme de contrôle officielle et configuration native de rclone 1.75.2 macOS ARM64, environnement d’essai HTTPS isolé sur les sources actuelles, six collections racines, importation réelle de 56 octets avec préservation du fichier uniquement distant, téléchargement séparé identique à la source et simulation avec code zéro sans modification. Les captures conservent cet échantillon. Ajout des limites et règles de remplacement vérifiées dans les sources. Suppression par synchronisation et production non vérifiées. Correction après relecture : acquisition d’une place de transfert par GET vérifiée dans apps/api/src/lib/webdav/methods/get.ts. Parallélisme des fichiers et flux de plages par fichier vérifiés avec https://rclone.org/docs/#multi-thread-streams-int et #multi-thread-cutoff-sizesuffix. Analyse des options de téléchargement séquentiel et contenu vérifiés sur un environnement local temporaire, pas une connexion rclone de production.",
  "related": [
    "hc-webdav-connect",
    "hc-api-key",
    "hc-upload-files",
    "hc-desktop-sync-folder"
  ],
  "keywords": [
    "configuration rclone WebDAV",
    "copie rclone",
    "connexion rclone dosya",
    "clé API WebDAV",
    "collection All",
    "simulation",
    "importation de stockage cloud"
  ],
  "sourceRevision": 3,
  "sourceHash": "75a2be2ac5ecb64612cc96a46c5f8eeaea7e349693d7625a7ebf6f08724ee9fa"
}
---
Créez une connexion rclone avec **WebDAV**, l’adresse HTTPS copiée de l’espace de travail, l’adresse e-mail de votre compte et une clé API. Pour une connexion ordinaire, envoyez l’échantillon dans **All** ou un sous-dossier. Simulez avec `--dry-run`, exécutez `copy`, puis vérifiez la destination et une copie téléchargée séparément.

## Avant de commencer

- Installez rclone pour votre système depuis la [page officielle de téléchargement](https://rclone.org/downloads/) et vérifiez que `rclone version` s’exécute dans le terminal. Ce guide a été testé avec la version 1.75.2 sur macOS. Les invites varient selon la version.
- Connectez-vous à dosya et choisissez l’espace de travail voulu. Votre rôle doit autoriser WebDAV et les opérations prévues.
- Préparez un dossier local `sample-source` avec un échantillon sans risque, non vide et au nom unique. Gardez l’original. Exécutez les commandes depuis le répertoire contenant ce dossier, ou adaptez le chemin source.
- Choisissez une destination de test distincte. Ce guide utilise un dossier existant de l’espace de travail nommé `rclone-checks`. Créez-le dans **Fichiers** si nécessaire.
- Ce processus donne accès aux fichiers ordinaires de l’espace de travail. Vault a son propre processus.

## Étapes : préparez la clé et l’adresse

1. **Créez une clé dédiée dans Profil → Clés API.** Nommez-la clairement, par exemple **rclone sur ce Mac**. Choisissez **Accès total** pour ce test d’importation. Ce droit permet aussi de déplacer et supprimer dans le périmètre autorisé du compte. **Read only** suffit pour lister et télécharger. **Importation uniquement** ne permet pas de parcourir les dossiers.
2. **Limitez son périmètre.** Ouvrez **Restrictions et expiration**, choisissez **Uniquement les protocoles choisis** dans **Protocoles**, cochez **WebDAV** et choisissez le bon **Espace**. Vérifiez les autres limites avant de générer la clé.

<figure class="help-screenshot">
  <a href="/screenshots/rclone-key-restrictions-2026-10-11.webp"><img src="/screenshots/rclone-key-restrictions-2026-10-11.webp" alt="Formulaire de clé API rclone d’essai, avec WebDAV choisi et restriction à l’espace de travail des exemples d’aide rclone." width="1160" height="850" loading="lazy" decoding="async" /></a>
  <figcaption>Pour cette connexion rclone WebDAV, sélectionnez <strong>WebDAV</strong> et l’espace de travail voulu. Les droits, le protocole et l’espace de travail sont des paramètres distincts. <a href="/screenshots/rclone-key-restrictions-2026-10-11.webp">Ouvrir la capture en taille réelle</a>.</figcaption>
</figure>

3. **Enregistrez la clé complète en privé.** Sélectionnez **Générer la clé** et copiez-la avant de fermer la fenêtre. Vous la saisirez à l’invite de mot de passe rclone. Le nom ou préfixe enregistré ne suffit pas à authentifier le client. Voir la [gestion des clés API](/developers/api-key).
4. **Copiez l’adresse WebDAV de l’espace de travail.** Ouvrez **Intégrations → WebDAV** et copiez l’URL entière sous **Point d’accès et identifiants**, avec le chemin de montage, les espaces encodés et le / final.

<figure class="help-screenshot">
  <a href="/screenshots/rclone-endpoint-2026-10-11.webp"><img src="/screenshots/rclone-endpoint-2026-10-11.webp" alt="Page WebDAV de l’espace de travail d’essai, avec l’adresse complète de montage et la paire adresse e-mail du compte/clé API." width="1160" height="850" loading="lazy" decoding="async" /></a>
  <figcaption>Copiez l’adresse depuis <strong>Intégrations → WebDAV</strong> pour l’espace de travail actif. L’adresse e-mail du compte sert de nom d’utilisateur, la clé API de mot de passe. <a href="/screenshots/rclone-endpoint-2026-10-11.webp">Ouvrir la capture en taille réelle</a>.</figcaption>
</figure>

## Étapes : configurez la connexion rclone

1. **Lancez l’assistant.** Exécutez `rclone config`, choisissez **New remote** et nommez la connexion `dosya-webdav`. Si ce nom existe, choisissez-en un autre et utilisez-le dans toutes les commandes.
2. **Choisissez le module et les identifiants.** Saisissez les valeurs textuelles, pas le numéro d’un fournisseur sur une capture : les numéros changent. Suivez la [configuration WebDAV de rclone](https://rclone.org/webdav/) avec ces valeurs :

| Invite | Valeur à saisir |
| --- | --- |
| Storage | `webdav` |
| URL | Adresse HTTPS de montage dosya copiée en entier |
| Vendor | `other` |
| User | Adresse e-mail du compte propriétaire de la clé API |
| Password | Choisissez votre propre mot de passe, saisissez la clé API complète, puis confirmez |
| Bearer token | Laissez vide |
| Edit advanced config? | Non pour cette première connexion |
| Keep this remote? | Oui, puis quittez l’assistant |

Utilisez les invites de mot de passe masqué. Gardez le fichier de configuration privé : le masquage rclone est réversible et ne le protège pas comme un coffre chiffré. Consultez [l’explication du masquage par rclone](https://rclone.org/commands/rclone_obscure/). Ne mettez pas la clé dans un argument de commande, un extrait de configuration partagé ou une capture.

3. **Vérifiez la connexion rclone et les dossiers.** Exécutez :

```sh
rclone listremotes
rclone lsf dosya-webdav:
```

Pour une connexion d’espace de travail ordinaire, attendez **All**, **Documents**, **Videos**, **Images**, **Shared** et **Deleted**. Le deux-points sépare le nom de connexion rclone du chemin. Une clé limitée à un dossier a une autre racine : voir les limites ci-dessous.

<figure class="help-screenshot">
  <a href="/screenshots/rclone-config-list-2026-10-11.webp"><img src="/screenshots/rclone-config-list-2026-10-11.webp" alt="Sortie réelle de Terminal : connexion rclone WebDAV aux identifiants masqués et les six collections racines dosya." width="2360" height="1000" loading="lazy" decoding="async" /></a>
  <figcaption>Le client réel liste six collections. Cette capture de diagnostic utilise <strong>rclone config redacted</strong> pour masquer le nom d’utilisateur et le mot de passe. Remplacez son URL locale d’essai par votre propre adresse HTTPS dosya copiée. <a href="/screenshots/rclone-config-list-2026-10-11.webp">Ouvrir la capture en taille réelle</a>.</figcaption>
</figure>

## Étapes : simulez et copiez l’échantillon

1. **Vérifiez les deux chemins.** Le dossier local `./sample-source` doit exister dans le répertoire courant du terminal. `dosya-webdav:All/rclone-checks` désigne le dossier `rclone-checks` sous la collection inscriptible **All**. Entourez de guillemets tout chemin contenant des espaces.
2. **Simulez l’opération.** Exécutez :

```sh
rclone copy ./sample-source dosya-webdav:All/rclone-checks --dry-run --progress
```

Vérifiez les noms et le sens du transfert. Une simulation peut afficher des totaux prévus ou une progression à 100 %. Cherchez le message **Skipped copy as --dry-run is set** : il s’agit d’un aperçu, pas d’une preuve d’arrivée du fichier.

<figure class="help-screenshot">
  <a href="/screenshots/rclone-copy-dry-run-2026-10-11.webp"><img src="/screenshots/rclone-copy-dry-run-2026-10-11.webp" alt="Simulation rclone native indiquant que la copie de l’échantillon de 56 octets est ignorée car la simulation est activée." width="2360" height="1000" loading="lazy" decoding="async" /></a>
  <figcaption><strong>Skipped copy as --dry-run is set</strong> indique la simulation. L’échantillon figure dans le plan, mais cette commande ne l’a pas importé. <a href="/screenshots/rclone-copy-dry-run-2026-10-11.webp">Ouvrir la capture en taille réelle</a>.</figcaption>
</figure>

3. **Copiez l’échantillon.** Après vérification des chemins et de la simulation, retirez `--dry-run` :

```sh
rclone copy ./sample-source dosya-webdav:All/rclone-checks --progress
rclone lsf dosya-webdav:All/rclone-checks
```

Attendez la fin et examinez les erreurs. `copy` peut mettre à jour un fichier de même nom à destination, mais ne supprime pas les autres fichiers. La commande place le contenu de `sample-source` à destination, sans y ajouter un autre dossier `sample-source`. La [référence de copie rclone](https://rclone.org/commands/rclone_copy/) explique ce comportement.

<figure class="help-screenshot">
  <a href="/screenshots/rclone-copy-complete-2026-10-11.webp"><img src="/screenshots/rclone-copy-complete-2026-10-11.webp" alt="Copie rclone réelle terminée avec code zéro, puis listage de l’échantillon importé et d’un fichier uniquement distant préexistant." width="2360" height="1000" loading="lazy" decoding="async" /></a>
  <figcaption>La copie de l’échantillon est suivie d’un listage de la destination. <strong>existing-remote-only.txt</strong> est toujours présent à côté du nouvel échantillon. <a href="/screenshots/rclone-copy-complete-2026-10-11.webp">Ouvrir la capture en taille réelle</a>.</figcaption>
</figure>

4. **Vérifiez dans dosya.** Ouvrez **Fichiers → rclone-checks** dans le même espace de travail et actualisez si nécessaire. Vérifiez le nom et la taille. La collection WebDAV **All** correspond à l’arborescence ordinaire de l’espace de travail dans Fichiers.

<figure class="help-screenshot">
  <a href="/screenshots/rclone-destination-2026-10-11.webp"><img src="/screenshots/rclone-destination-2026-10-11.webp" alt="Fichiers dosya dans rclone-checks : échantillon importé de 56 octets et fichier existing-remote-only.txt préservé." width="1440" height="900" loading="lazy" decoding="async" /></a>
  <figcaption>L’échantillon importé apparaît dans le dossier voulu de l’espace de travail sous <strong>rclone-upload-check.txt</strong>, avec 56 octets. Le fichier distant préexistant reste à côté. <a href="/screenshots/rclone-destination-2026-10-11.webp">Ouvrir la capture en taille réelle</a>.</figcaption>
</figure>

5. **Vérifiez une copie téléchargée séparément.** Choisissez un nouveau dossier local vide et copiez-y les fichiers distants :

```sh
rclone copy dosya-webdav:All/rclone-checks ./sample-download --progress
```

Ce sens de transfert télécharge les fichiers du dossier distant. Ouvrez votre échantillon téléchargé et vérifiez qu’il correspond au fichier attendu. Gardez la source originale pendant le contrôle.

<figure class="help-screenshot">
  <a href="/screenshots/rclone-download-complete-2026-10-11.webp"><img src="/screenshots/rclone-download-complete-2026-10-11.webp" alt="Téléchargement rclone réel du dossier de test de l’espace de travail vers sample-download : deux transferts terminés avec code zéro." width="2360" height="1000" loading="lazy" decoding="async" /></a>
  <figcaption>La source est maintenant le dossier distant et la destination un répertoire local distinct. Cet exemple télécharge les deux fichiers de <strong>rclone-checks</strong>. <a href="/screenshots/rclone-download-complete-2026-10-11.webp">Ouvrir la capture en taille réelle</a>.</figcaption>
</figure>

## Résultat attendu

L’échantillon apparaît dans le listage de destination rclone et la page **Fichiers** de dosya. Les fichiers de destination absents de la source restent après `copy`, et l’échantillon téléchargé correspond à l’original.

## Limites et choix d’une autre opération

- **Copie et synchronisation ont des effets différents.** `sync` aligne la destination sur la source, en supprimant si nécessaire. Simulez et vérifiez le sens et la destination avant ce choix. Ce guide utilise `copy`. Lisez la [référence de synchronisation](https://rclone.org/commands/rclone_sync/) avant une mise en miroir.
- **La racine normale répertorie des collections.** Importez dans **All** ou un sous-dossier. La racine de connexion et **Documents**, **Videos**, **Images**, **Shared** et **Deleted** sont des vues en lecture seule.
- **Les racines limitées à un dossier diffèrent.** Une clé ancrée expose directement les enfants du dossier autorisé, sans collection **All**. N’ajoutez pas `All/` sans vérifier. Voir les [restrictions de dossier WebDAV](/integrations/webdav#folder-restricted-keys-and-other-limits).
- **La prise en charge des métadonnées varie.** Avec le fournisseur `other`, rclone traite ce module comme du WebDAV simple, sans ses fonctions complètes de comparaison par hachage et date de modification. dosya fournit les dates des fichiers, les ETag et une propriété SHA-256 stockée si disponible. Cela ne veut pas dire que ce module les utilise pour vérifier tout le contenu. Comparez un échantillon téléchargé avant de faire confiance aux décisions de retransfert.
- **Les autres modules ont d’autres paramètres.** La page **Intégrations → rclone** décrit le module natif dosya. Ce guide choisit `webdav`. Une connexion rclone `dosya`, S3 ou SFTP utilise d’autres identifiants, options et chemins.
- **Une copie ne se planifie pas seule.** Les tâches automatiques, les montages et la synchronisation bidirectionnelle exigent leur propre configuration. Ce guide n’établit pas de paire de synchronisation de dossiers sur ordinateur.


## Règles d’espace de travail, limites et remplacements

Une clé ne peut pas accorder des droits absents de votre rôle. Lister exige l’accès aux fichiers. Télécharger exige aussi le droit de téléchargement. Importer et créer des dossiers exigent leurs droits propres. La clé et le rôle doivent autoriser **WebDAV**. Une restriction à un espace de travail ne donne pas accès à un autre. L’ancrage de dossier limite la connexion rclone à cette sous-arborescence. Un verrou sur un fichier ou ses parents peut renvoyer HTTP **423 Locked**, même si le rôle autorise l’opération.

Pour une connexion limitée à un dossier, commencez par `rclone lsf dosya-webdav:`. Si `rclone-checks` est un enfant de cette racine, utilisez `dosya-webdav:rclone-checks`, sans `All/`. Une clé ancrée directement au dossier de test atteint son contenu via `dosya-webdav:`. Les collections intelligentes sont des vues virtuelles sur un montage ordinaire. Ne synchronisez pas leur racine comme un système de fichiers inscriptible.

Un fichier transféré dont le nom existe dans le dossier réel choisi remplace le contenu actuel par une **nouvelle version de ce fichier**. Les versions antérieures consomment du stockage et suivent les limites d’historique : **10 versions** par défaut pour l’espace de travail. Un plafond configuré nul ou négatif retire cette limite de nombre. Les anciennes versions des propriétaires utilisant le forfait gratuit peuvent aussi être élaguées après **7 jours**, en gardant la plus récente. La copie protège donc mieux les éléments uniquement distants qu’un miroir, sans garantir que les noms correspondants restent intacts.

Les règles d’extensions à l’importation, la taille maximale par fichier de l’espace de travail, les limites de taille d’identifiant ou de rôle et le stockage disponible s’appliquent à WebDAV. Une requête doit fournir `Content-Length`. Un flux de taille inconnue peut recevoir **Content-Length header is required** au lieu d’aboutir. Les téléchargements consomment aussi le quota quotidien de trafic sortant. La valeur de repli intégrée au forfait gratuit est **100 Gio par jour**. Le catalogue de forfaits actif ou les limites explicites de clé ou de rôle peuvent imposer un autre plafond. Les restrictions explicites de requêtes et de nombre de transferts simultanés s’appliquent encore, même si les plafonds de requêtes et de simultanéité imposés par le forfait ne s’appliquent pas au trafic WebDAV.

Par défaut, rclone traite **4 fichiers en parallèle**. `--transfers 1` réduit ce nombre, mais ne suffit pas à rendre un gros téléchargement séquentiel. Au-delà du seuil multithread par défaut de **256 Mio**, un téléchargement distant vers local peut ouvrir **4 flux de plages pour un fichier**. dosya réserve une place de transfert par GET en flux. Un fichier peut donc dépasser une limite d’une place imposée par la clé ou le rôle. Pour une nouvelle tentative contrôlée, désactivez aussi le multithreading par fichier :

```sh
rclone copy dosya-webdav:All/rclone-checks ./sample-download --progress --transfers 1 --multi-thread-streams 0
```

Consultez les réglages rclone de [fichiers parallèles](https://rclone.org/docs/#transfers-int) et de [flux par fichier](https://rclone.org/docs/#multi-thread-streams-int). Ils réduisent les téléchargements simultanés, sans contourner les limites de fréquence ni de trafic sortant. HTTP **429** fournit un délai de nouvelle tentative si la règle d’usage le prévoit. Relire un fichier téléchargé pour le vérifier consomme plus de trafic sortant : gardez un petit échantillon.

Après la copie, contrôlez aussitôt le code de sortie : `echo $?` dans un shell POSIX, `$LASTEXITCODE` dans PowerShell. **0** signifie qu’aucune erreur de commande ne reste, mais peut aussi indiquer qu’aucun transfert n’était nécessaire. Avec un autre code, examinez le journal d’erreurs avant qu’une tâche planifiée considère l’exécution terminée. Voir les [codes de sortie rclone](https://rclone.org/docs/#exit-code) et [contrôles de transfert](https://rclone.org/docs/#transfers-int).

## Dépannage

**Commande introuvable.** Vérifiez l’installation de l’exécutable et PATH selon les instructions officielles. Ouvrez un nouveau terminal si PATH a changé.

**Connexion rclone inconnue ou fichier de configuration introuvable.** Exécutez `rclone listremotes` et `rclone config file` dans le même compte et environnement que la commande. Vérifiez le nom, le deux-points et tout chemin `--config` personnalisé. Un autre shell, une tâche planifiée ou un conteneur peut utiliser une autre configuration.

**Dossier source introuvable.** Vérifiez le répertoire courant du terminal et le chemin local. Un chemin relatif comme `./sample-source` part du répertoire courant. Mettez les chemins avec espaces entre guillemets.

**Accès non autorisé ou échecs d’authentification répétés.** Utilisez l’adresse e-mail du propriétaire de la clé et la clé API complète à l’invite de mot de passe. Vérifiez l’expiration et la révocation. Mettez à jour cette connexion rclone si la clé a changé. Coller une clé brute dans le champ `pass` de configuration ne remplace pas cette invite.

**Accès interdit ou importation refusée.** **This API key is not permitted to use WebDAV**, **This role is not permitted to use WebDAV**, **Upload not allowed** et **API key scope 'read' cannot upload files** désignent des contrôles distincts. Vérifiez le paramètre concerné sans remplacer un mot de passe valide. Pour une connexion ordinaire, utilisez **All**, pas une vue intelligente. Les restrictions d’adresse, d’horaires, d’usage et de destination restent applicables.

**Erreur de certificat.** Vérifiez l’adresse HTTPS copiée et l’hôte voulu. Ne désactivez pas les contrôles de certificat pour faire disparaître une erreur de production inexpliquée. Partagez-la en privé avec l’assistance.

**La simulation indique 100 %, mais aucun fichier n’apparaît.** Elle a planifié le transfert. Exécutez la copie vérifiée sans `--dry-run`, puis contrôlez la destination réelle.

Si le problème persiste, envoyez à [l’assistance en privé](https://app.dosya.dev/support) la version de rclone, le module, l’opération et l’erreur. Retirez les identifiants et les chemins privés du diagnostic. Revérifiez même une configuration expurgée avant de la partager.

## Questions fréquentes

### WebDAV est-il identique au module natif dosya ?

Ce sont deux modules rclone distincts. Ce guide utilise `type = webdav`, l’adresse WebDAV de l’espace de travail et le chemin **All** pour une racine ordinaire.

### La copie supprime-t-elle les fichiers présents seulement dans dosya ?

`copy` garde les autres fichiers à destination, mais peut mettre à jour un fichier de même nom. `sync` peut supprimer des fichiers : examinez cette opération séparément.

### Où importer si All manque ?

Vérifiez si la clé ou votre accès de membre à l’espace de travail est limité à un dossier. Celui-ci est la racine : ses enfants apparaissent directement.

## Guides associés

- [Connectez-vous à dosya avec WebDAV](/integrations/webdav)
- [Gestion des clés API](/developers/api-key)
- [Importez des fichiers et dossiers](/uploading/files-and-folders)
- [Configurez la synchronisation sur ordinateur](/desktop/sync-folder)