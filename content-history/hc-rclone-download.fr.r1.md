---
{
  "articleId": "hc-rclone-download",
  "locale": "fr",
  "revision": 1,
  "title": "Téléchargez des fichiers avec rclone",
  "summary": "Téléchargez des fichiers cloud avec une connexion rclone WebDAV en lecture seule, simulez les chemins, gérez les conflits de noms locaux et vérifiez les contenus obtenus.",
  "category": "integrations",
  "articleSlug": "rclone-download",
  "status": "published",
  "lastReviewed": "2026-10-29",
  "verification": "Sources vérifiées le 14/10/2026 : apps/api/src/lib/webdav/auth.ts ; apps/api/src/pages/webdav/[...path].ts ; apps/api/src/lib/webdav/views.ts ; apps/api/src/lib/webdav/methods/get.ts ; apps/api/src/lib/webdav/methods/get.conditional.unit.test.ts ; apps/api/src/lib/webdav/methods/get.ancestor-lock.unit.test.ts ; apps/api/src/lib/webdav/xml.ts ; apps/api/src/lib/usage/plan-limits.ts ; apps/api/src/lib/plans.ts ; apps/web/src/pages/integrations/webdav.tsx ; apps/web/src/components/api-keys/create-key-dialog.tsx ; src/pages/developer/rclone.astro. Références officielles vérifiées : https://rclone.org/webdav/ ; https://rclone.org/commands/rclone_copy/ ; https://rclone.org/commands/rclone_check/ ; https://rclone.org/local/ ; https://rclone.org/docs/ ; https://rclone.org/commands/rclone_obscure/. Image Cyberduck sans rapport retirée. Réutilisation de la capture réelle rclone-download-complete du 11/10/2026 et des vérifications d’octets source de l’historique hc-rclone-copy. Schéma du processus conservé. Nouvelle vérification et options documentées, testées sans risque sur des environnements locaux, pas en production. Relecture du dépôt local, commandes vérifiées sans identifiants de production. Correction après relecture : acquisition d’une place de transfert par GET vérifiée dans apps/api/src/lib/webdav/methods/get.ts. Parallélisme des fichiers et flux de plages par fichier vérifiés avec https://rclone.org/docs/#multi-thread-streams-int et #multi-thread-cutoff-sizesuffix. Analyse des options de téléchargement séquentiel et contenu vérifiés sur un environnement local temporaire, pas une connexion rclone de production.",
  "related": [
    "hc-webdav-connect",
    "hc-api-key-protocols"
  ],
  "keywords": [
    "rclone télécharger fichiers du stockage cloud",
    "téléchargement rclone WebDAV",
    "copie distante vers locale",
    "vérification rclone",
    "clé API en lecture seule",
    "téléchargement de fichier"
  ],
  "sourceRevision": 6,
  "sourceHash": "43ee537b264f63e493d012306cf6ac020ebf0f3cbbe76e612dfa975612ba844a"
}
---
Pour télécharger depuis le stockage cloud dosya avec rclone, placez le chemin distant en premier et le répertoire local en second. Cet exemple récupère le contenu de `All/rclone-checks` dans `./sample-download`, sans toucher aux originaux cloud :

```sh
rclone copy dosya-webdav:All/rclone-checks ./sample-download --progress
```

Partez d’une nouvelle destination locale. Vérifiez la configuration et la simulation ci-dessous avant de viser vos fichiers.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/rclone-download-workflow-map-2026-10-14.webp" data-light-href="/screenshots/rclone-download-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/rclone-download-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/rclone-download-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/rclone-download-workflow-map-2026-10-14.webp" alt="Processus pour télécharger avec rclone : copier la sélection distante vers un dossier local vide, puis vérifier que les fichiers locaux lui correspondent." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Processus pour télécharger avec rclone : copier la sélection distante vers un dossier local vide, puis vérifier que les fichiers locaux lui correspondent. <a class="workflow-map-full" href="/screenshots/rclone-download-workflow-map-2026-10-14.webp" data-light-href="/screenshots/rclone-download-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/rclone-download-workflow-map-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Préparez une connexion rclone WebDAV en lecture seule

Installez rclone depuis les [téléchargements officiels](https://rclone.org/downloads/) et exécutez `rclone version`. Connectez-vous au compte dosya du propriétaire de la clé et choisissez l’espace de travail des fichiers. Le compte doit avoir les droits d’accès aux fichiers et de téléchargement, et son rôle autoriser WebDAV.

Dans [Profil → Clés API](https://app.dosya.dev/profile/api), sélectionnez **Créer une clé API**, choisissez **Read only** pour ce téléchargement et autorisez **WebDAV** dans **Restrictions et expiration → Protocoles**. Vérifiez le périmètre d’espace de travail et de dossier, puis enregistrez la clé complète après **Générer la clé**. Un identifiant **Importation uniquement** est refusé en lecture. Dans **Intégrations → WebDAV** de l’espace de travail choisi, copiez l’adresse HTTPS entière sous **Point d’accès et identifiants**, avec le chemin de montage et le / final.

Exécutez `rclone config`, créez la connexion rclone `dosya-webdav`, puis saisissez :

| Paramètre | Valeur |
| --- | --- |
| Storage | `webdav` |
| URL | Adresse WebDAV de montage de l’espace de travail copiée |
| Vendor | `other` |
| User | Adresse e-mail du propriétaire de la clé API |
| Password | Clé API complète aux invites de mot de passe masqué |
| Bearer token | Vide |
| Advanced configuration | Non pour cette configuration |
| Keep remote | Oui |

La [référence officielle du module WebDAV](https://rclone.org/webdav/) documente ces paramètres. Protégez le fichier de configuration et n’exposez pas l’identifiant dans les arguments du processus. Le masquage du mot de passe est réversible : voir [rclone obscure](https://rclone.org/commands/rclone_obscure/).

## Étapes : trouvez la bonne source et simulez

```sh
rclone listremotes
rclone lsf dosya-webdav:
rclone lsf dosya-webdav:All/rclone-checks --recursive
rclone copy dosya-webdav:All/rclone-checks ./sample-download --dry-run --progress
```

Choisissez un dossier cloud existant que vous pouvez lire. Une connexion ordinaire liste **All**, **Documents**, **Videos**, **Images**, **Shared** et **Deleted**. `All/` atteint l’arborescence active de l’espace de travail. Une clé ancrée expose directement les enfants du dossier autorisé : `dosya-webdav:rclone-checks` peut donc être la bonne source. Si la clé est ancrée à `rclone-checks` même, utilisez `dosya-webdav:`. Vérifiez le listage racine sans ajouter `All/` à toute adresse.

La simulation ne transfère rien de façon permanente. Vérifiez les noms et le sens distant vers local, puis recopiez sans `--dry-run`. Mettez un chemin local avec espaces entre guillemets. Un chemin relatif part du répertoire courant du terminal. La destination est créée si elle manque et reçoit le contenu du dossier source sans niveau `rclone-checks` supplémentaire. Ces règles sont décrites dans [rclone copy](https://rclone.org/commands/rclone_copy/).

<figure class="help-screenshot">
  <a href="/screenshots/rclone-download-complete-2026-10-11.webp"><img src="/screenshots/rclone-download-complete-2026-10-11.webp" alt="Capture Terminal du téléchargement de l’échantillon rclone-checks : deux transferts terminés vers sample-download et commande réussie." width="2360" height="1000" loading="lazy" decoding="async" /></a>
  <figcaption>Vérification dans Terminal natif : rclone télécharge les deux fichiers de <strong>All/rclone-checks</strong> dans le répertoire distinct <strong>sample-download</strong> et se termine avec le code zéro. <a href="/screenshots/rclone-download-complete-2026-10-11.webp">Ouvrir la capture en taille réelle</a>.</figcaption>
</figure>

Cette capture réelle utilise rclone **1.75.2 sur macOS** avec un espace de travail dosya d’essai isolé. Les deux fichiers téléchargés ont été comparés aux octets source. Votre adresse et vos noms de fichiers différeront. La capture ne prouve pas un transfert de production ni une vérification de tous les systèmes.

## Fichiers locaux existants et téléchargements interrompus

`copy` garde les fichiers uniquement locaux à destination, mais peut remplacer un fichier différent au même chemin relatif. Choisissez un dossier vide pour éviter ce conflit. Pour compléter volontairement un dossier existant par téléchargement, `--ignore-existing` ignore les chemins déjà présents, même si leurs fichiers sont périmés ou incomplets. Ce n’est donc pas un contrôle d’intégrité. Voir les [options de copie rclone](https://rclone.org/docs/#ignore-existing).

Par défaut, rclone télécharge dans un fichier temporaire et le renomme à la fin. `--inplace` modifie ce comportement et peut laisser la destination partiellement écrite. Après interruption, gardez les fichiers locaux téléchargés avec succès et relancez la copie vérifiée. rclone peut ignorer les éléments jugés inchangés, sans garantir de reprendre un fichier partiel au même octet entre deux exécutions. Vérifiez le résultat après reprise, surtout si les métadonnées de comparaison sont limitées. Voir le [module local rclone](https://rclone.org/local/) et [l’option de transfert sur place](https://rclone.org/docs/#inplace).

WebDAV dosya annonce la prise en charge des plages d’octets et sert **une plage d’octets par requête**. Une plage valide renvoie **206** avec `Content-Range`, une plage impossible **416**. Chaque GET en flux, y compris par plage, occupe sa propre place d’usage. Cela ne garantit pas que le client reprendra un fichier partiel.

rclone transfère normalement **4 fichiers à la fois**. Indépendamment, un fichier téléchargé vers la machine locale et dépassant le seuil par défaut de **256 Mio** peut utiliser **4 flux de plages simultanés**. `--transfers 1` seul limite les fichiers parallèles, mais un gros fichier peut dépasser un quota d’une place. Retestez le téléchargement vérifié avec les deux contrôles de simultanéité :

```sh
rclone copy dosya-webdav:All/rclone-checks ./sample-download --progress --transfers 1 --multi-thread-streams 0
```

`--multi-thread-streams 0` désactive les flux multiples par fichier. Le [contrôle des fichiers parallèles](https://rclone.org/docs/#transfers-int) et les [contrôles multithread](https://rclone.org/docs/#multi-thread-streams-int) règlent deux types de simultanéité distincts. Aucun ne retire les restrictions de trafic sortant quotidien ni de fréquence des requêtes. Respectez tout délai HTTP **429** avant de retenter.

## Vérifiez les octets téléchargés

Juste après la copie, examinez le bilan et le code de sortie : `echo $?` sur macOS/Linux, `$LASTEXITCODE` dans PowerShell. rclone renvoie **0** si aucune erreur ne reste, même sans transfert nécessaire. Un autre code exige d’examiner les erreurs précédentes. La [référence des codes de sortie](https://rclone.org/docs/#exit-code) détaille les catégories.

Listez le dossier téléchargé, comparez les noms et les tailles à la sélection distante et ouvrez des fichiers représentatifs. Pour une vérification approfondie sans dépendre d’un hachage compatible exposé par le module :

```sh
rclone check dosya-webdav:All/rclone-checks ./sample-download --download --one-way
```

Cette commande relit les données distantes et les compare aux données locales, sans modifier les données de part et d’autre. `--one-way` ignore les fichiers supplémentaires uniquement locaux. La [référence rclone check](https://rclone.org/commands/rclone_check/) explique les différences et fichiers manquants signalés. Pour récupérer tout un dossier, vérifiez les fichiers attendus, pas seulement un nombre de réussites.

Avec le fournisseur `other`, le WebDAV simple ne donne pas à rclone toutes ses possibilités de comparaison par hachage et date de modification. dosya renvoie les dates des fichiers, les ETag et les propriétés SHA-256 stockées si disponibles, sans garantir que le client générique les utilise pour comparer octet par octet. Le propriétaire Unix, les droits, les attributs étendus et les métadonnées originales complètes ne sont pas garantis.

## Trafic sortant, droits refusés et données gardées dans le cloud

Le téléchargement conserve le fichier source dosya, ses partages et son historique de versions. Il crée une copie locale indépendante qui reste sur l’ordinateur même si l’accès cloud est ensuite révoqué. Révoquer le compte n’efface pas un fichier téléchargé.

Chaque GET WebDAV décompte la taille demandée du quota de trafic sortant applicable avant l’envoi. Une plage est facturée pour sa longueur demandée. Les requêtes HEAD et les réponses conditionnelles inchangées ne décomptent aucun octet de corps. Les téléchargements répétés et `check --download` consomment du quota supplémentaire. Ne supposez pas qu’une interruption le rembourse. La valeur de repli intégrée au forfait gratuit est **100 Gio par jour**. Le catalogue actif et les restrictions plus strictes de clé ou de rôle fixent le plafond réel. Le trafic du protocole évite les plafonds de requêtes et de simultanéité du forfait, mais les limites explicites de clé ou de rôle s’appliquent.

| Réponse du serveur | À résoudre avant de réessayer |
| --- | --- |
| `Unauthorized` (401) | Vérifiez l’adresse e-mail du propriétaire, la clé complète, son expiration et sa révocation. |
| `API key scope 'upload' cannot download files` (403) | Remplacez l’identifiant d’importation seule par un identifiant autorisant la lecture. |
| `Download not allowed` (403) | Demandez à l’administrateur de l’espace de travail de vérifier le droit de téléchargement. |
| `Resource not found` (404) | Vérifiez la racine de connexion rclone, le chemin, le périmètre de dossiers et la visibilité de l’élément pour ce membre. |
| `Locked` (423) | Résolvez le verrou du fichier ou d’un dossier parent via le processus dosya autorisé. |
| Refus d’usage (429) | Respectez `Retry-After`, si présent, et vérifiez les restrictions de trafic sortant, de requêtes ou de transferts. |

Gardez le dossier téléchargé et le listage cloud initial jusqu’à la fin de la vérification. Ne remplacez pas la commande par `move` ou `sync` pour résoudre un échec de lecture : leurs effets de suppression diffèrent.

## Résultat attendu

Les fichiers distants téléchargés sont lisibles dans sample-download et correspondent au contenu attendu. Le dossier d’espace de travail original reste présent. La copie n’a supprimé ni fichiers cloud ni éléments uniquement locaux.

## Guides associés

- [Configurez rclone WebDAV](/integrations/rclone)
- [Choisissez copie ou synchronisation](/integrations/rclone-copy-vs-sync)