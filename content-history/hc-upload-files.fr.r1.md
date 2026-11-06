---
{
  "articleId": "hc-upload-files",
  "locale": "fr",
  "revision": 1,
  "title": "Importer des fichiers et des dossiers dans dosya",
  "summary": "Choisissez un espace de travail cloud et un dossier, importez des fichiers ou toute une arborescence, puis vérifiez chaque élément terminé dans dosya.",
  "category": "uploading",
  "articleSlug": "files-and-folders",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Sources locales vérifiées le 2026-10-14 : apps/web/src/pages/uploads.tsx, apps/web/src/pages/role-create.tsx, apps/web/src/lib/dropped-entries.ts, apps/web/src/lib/dropped-entries.test.ts, apps/web/src/lib/folder-upload.ts, apps/web/src/lib/upload-drop.ts, apps/web/src/lib/upload-drop.test.ts, apps/web/src/lib/upload-tree.ts, apps/web/src/lib/upload-concurrency.ts, apps/web/src/lib/upload-runner.ts, apps/api/src/pages/api/folders/batch.ts, apps/api/src/pages/api/workspaces/[id]/upload-limits.ts et apps/api/src/lib/upload/init-gates.ts. Vérification des libellés exacts de destination et de sélection, des droits Accéder aux importations, Importer des fichiers et Créer des dossiers, de l’exclusion des sous-arborescences en échec, de la conservation des noms des dossiers sources, de la reconstruction des dossiers vides déposés, du plafond de 2 000 fichiers et du message de refus exact, de la solution de repli au glisser-déposer, des transferts simultanés, des règles de l’espace de travail et des actions sur les éléments terminés. Les trois captures ont été comparées à l’interface actuelle ; aucun visuel modifié. Vérification ciblée le 2026-10-23 : apps/web/src/pages/uploads.tsx affiche upload.action.selectFiles et upload.action.selectFolder dans la zone de dépôt. Seuls les contrôles de sélection cités ont été corrigés en Choisir des fichiers et Sélectionner un dossier. Aucune importation en production n’a été effectuée.",
  "related": [
    "hc-create-link",
    "hc-failed-upload"
  ],
  "keywords": [
    "importer",
    "dossier",
    "parcourir",
    "glisser-déposer",
    "fichiers"
  ],
  "sourceRevision": 4,
  "sourceHash": "37f134c0148fd809fcb5b8c8abd69cad4cd30b4fb672f34256598cd97d6d2c92"
}
---
Ouvrez **Importations**, choisissez la destination sous **Options d’importation → Dossier**, puis utilisez **Choisir des fichiers** ou **Sélectionner un dossier**. Attendez **Terminé** dans la file d’importation avant de vérifier ou de partager les fichiers importés.

## Avant de commencer

- Connectez-vous à [l’application dosya](https://app.dosya.dev) et sélectionnez l’espace de travail qui doit recevoir les fichiers.
- Votre rôle doit autoriser **Accéder aux importations** pour ouvrir `/uploads`, et **Importer des fichiers** pour transférer les octets. Importer une arborescence nécessite aussi **Créer des dossiers** chaque fois que dosya doit recréer un dossier manquant.
- L’espace de travail doit avoir assez de place et accepter la taille et l’extension du fichier selon ses règles actuelles.
- Gardez les fichiers d’origine disponibles sur votre appareil et le navigateur ouvert jusqu’à la fin du transfert. Évitez de modifier les sources pendant l’importation.
- Ces étapes concernent le stockage ordinaire de l’espace de travail. Le [Vault](https://dosya.dev/vault/) suit un processus de chiffrement distinct : sélectionner un fichier sur cette page ne l’importe pas automatiquement dans le Vault.

## Étapes : choisissez la destination

1. **Ouvrez les importations.** Choisissez **Importations** dans la navigation. Le titre de la page est **Importer des fichiers**. Vous pouvez aussi ouvrir [Importations](https://app.dosya.dev/uploads) directement, ou choisir **Importer** dans la barre d’outils de **Fichiers**.
2. **Vérifiez l’espace de travail.** Confirmez l’espace choisi dans le sélecteur d’espace de travail de l’application. Les fichiers y seront stockés : choisissez-le avant de commencer un lot.
3. **Choisissez le dossier.** Repérez **Options d’importation**, puis **Dossier**. Le bouton affiche initialement **Dossier racine**, sauf si une destination a été fournie à l’ouverture de la page. La racine est le premier niveau de l’espace de travail.
4. **Changez de destination au besoin.** Cliquez sur le bouton du dossier, choisissez un dossier dans **Sélectionner un dossier** et confirmez avec **Sélectionner un dossier**. Vérifiez le nom actualisé avant d’ajouter des fichiers. Le changement s’applique aux nouveaux ajouts, sans déplacer le lot déjà en attente.

<figure class="help-screenshot">
  <a href="/screenshots/files-upload-2026-10-10.webp">
    <img src="/screenshots/files-upload-2026-10-10.webp" alt="Page de fichiers avec des exemples et un dossier : le repère 1 indique la navigation Fichiers, le repère 2 le bouton d’importation de la barre supérieure." width="1440" height="520" loading="lazy" decoding="async" />
  </a>
  <figcaption><strong>1.</strong> Ouvrez Fichiers dans l’espace de travail sélectionné. <strong>2.</strong> Le bouton Importer de la barre d’outils ouvre aussi le processus d’importation. <a href="/screenshots/files-upload-2026-10-10.webp">Ouvrir la capture en taille réelle</a>.</figcaption>
</figure>

## Étapes : ajoutez des fichiers ou un dossier

1. **Choisissez des fichiers individuels.** Sélectionnez **Choisir des fichiers** dans la zone de dépôt, choisissez les fichiers seuls et confirmez. Ils sont placés directement dans la destination choisie sous **Dossier**.
2. **Ou choisissez un dossier entier.** Sélectionnez **Sélectionner un dossier** et confirmez le dossier. Le navigateur fournit des chemins relatifs incluant son nom : `Photos/a.jpg` est donc stocké sous `destination/Photos/a.jpg`.
3. **Ou utilisez le glisser-déposer.** Déposez les fichiers ou un dossier dans **Déposez des fichiers ou des dossiers ici pour les importer**. Un dépôt de dossier pris en charge garde son nom de premier niveau et sa structure imbriquée. Il recrée aussi les sous-dossiers vides et un dossier déposé entièrement vide.
4. **Vérifiez la file.** La **File d’importation** apparaît après l’ajout de fichiers. Examinez les noms, la taille totale et chaque progression. Un fichier sélectionné n’est importé complètement que lorsque sa ligne indique **Terminé**.
5. **Ajustez les importations simultanées si utile.** Le navigateur en utilise 3 par défaut et en propose de 1 à 5. Un plafond inférieur de l’espace de travail supprime les choix qui le dépassent. Réduisez ce réglage si plusieurs transferts saturent la connexion.

<figure class="help-screenshot">
  <a href="/screenshots/upload-destination-2026-10-10.webp">
    <img src="/screenshots/upload-destination-2026-10-10.webp" alt="Page d’importation avec zone de dépôt et options : le repère 1 indique le dossier, le repère 2 le bouton de destination affichant la racine de l’espace de travail." width="1160" height="570" loading="lazy" decoding="async" />
  </a>
  <figcaption><strong>1.</strong> Repérez Dossier sous Options d’importation. <strong>2.</strong> Vérifiez ou changez la destination avant d’ajouter des fichiers. Dossier racine désigne le premier niveau de l’espace de travail. <a href="/screenshots/upload-destination-2026-10-10.webp">Ouvrir la capture en taille réelle</a>.</figcaption>
</figure>

## Étapes : confirmez la fin du transfert

1. **Attendez l’état Terminé.** Gardez l’onglet ouvert jusqu’à la fin de chaque ligne requise. Consulter une autre page de l’application peut laisser le panneau d’importation disponible et la file active. Fermer ou recharger l’onglet est une autre action.
2. **Ouvrez le résultat terminé.** Utilisez **Voir le fichier** sur une ligne terminée pour trouver le fichier, ou **Aller à l’emplacement** pour ouvrir son dossier.
3. **Vérifiez la destination.** Dans **Fichiers**, confirmez les noms et l’arborescence dans l’espace de travail prévu. Ouvrez un petit fichier d’essai pour vérifier un nouveau processus.
4. **Effacez la file terminée quand vous êtes prêt.** **Effacer les éléments terminés** range les lignes terminées. Les fichiers importés restent stockés.

<figure class="help-screenshot">
  <a href="/screenshots/upload-completed-2026-10-10.webp">
    <img src="/screenshots/upload-completed-2026-10-10.webp" alt="File d’importation : fichier d’exemple terminé, repère 1 sur son état et repère 2 sur l’action pour voir le fichier." width="1160" height="460" loading="lazy" decoding="async" />
  </a>
  <figcaption><strong>1.</strong> Terminé confirme la fin de cette importation. <strong>2.</strong> Choisissez Voir le fichier pour vérifier le résultat, ou Aller à l’emplacement pour ouvrir son dossier. <a href="/screenshots/upload-completed-2026-10-10.webp">Ouvrir la capture en taille réelle</a>.</figcaption>
</figure>

## Résultat attendu

Les fichiers individuels importés apparaissent directement dans le dossier choisi de l’espace de travail. Un dossier sélectionné ou déposé conserve son nom de premier niveau et ses chemins imbriqués. Ses fichiers ne sont pas aplatis au même niveau. Ajouter `Photos/a.jpg` dans `Client delivery` donne ainsi `Client delivery/Photos/a.jpg`.

dosya crée l’arborescence manquante avant de mettre les fichiers en file. Un dépôt de dossier pris en charge crée aussi les dossiers vides, car le navigateur expose leurs entrées. Le sélecteur ne fournit que des chemins liés aux fichiers : un dossier choisi entièrement vide peut donc ne fournir aucune entrée à recréer. Un lot lancé depuis un groupe garde ces emplacements tout en ajoutant les fichiers terminés à cette collection sans arborescence.

## Dépannage et limites

Si la page indique **Votre rôle n’autorise pas l’importation de fichiers**, demandez au propriétaire ou à un admin de l’espace de travail le droit d’importer. Rechoisir les mêmes fichiers ne change pas votre rôle.

Si une ligne affiche **Erreur**, lisez la cause à côté. Vérifiez la connexion, le stockage disponible et l’accès à la destination. Utilisez **Réessayer** si disponible, ou **Tout réessayer** après avoir corrigé la cause commune. Les lignes terminées ne sont pas relancées.

Si le message indique **Ce dossier est verrouillé. Saisissez son mot de passe pour l’ouvrir.**, déverrouillez cette destination précise avant de réessayer. Choisir un autre dossier ouvert ne déplace pas une ligne déjà en file.

Si une règle de taille ou d’extension refuse un fichier, sa ligne conserve la cause et ne commence jamais le transfert. Le propriétaire ou un admin doit modifier la règle de l’espace de travail, ou vous devez choisir un fichier source conforme.

Si le sélecteur de dossier ne fournit aucun fichier, le navigateur n’a transmis aucun chemin relatif. Si le dossier vide doit exister dans dosya, déposez-le depuis un navigateur exposant les entrées de dossiers, ou créez-le manuellement.

Si la création de dossiers indique **You don't have permission to create folders**, demandez au propriétaire ou à un admin le droit **Créer des dossiers**, ou importez des fichiers individuels vers une destination existante. **Impossible de créer certains dossiers.** signifie que d’autres branches étaient utilisables ; **Impossible de créer les dossiers**, qu’aucune ligne de fichier n’a pu être mise en file. Tous les fichiers sous chaque dossier en échec sont exclus et signalés comme écartés, sans être remontés dans un dossier parent.

Le sélecteur et le dépôt développent au plus 2 000 fichiers. Pour une arborescence de dossiers, dosya affiche **Trop de fichiers à la fois.** et un détail de la forme **Seuls les 2 000 premiers fichiers sont dans la file d’importation. Fichiers écartés : _N_ fichiers. Déposez les autres séparément.** Notez le nombre écarté, laissez la file finir, puis ajoutez les fichiers restants en un autre lot. Une sélection de fichiers individuels utilise la file directe et peut seulement afficher **Importation : 2 000 fichiers**. Comparez votre sélection au nombre dans la file et ajoutez le reste séparément.

Après un rechargement, les données sources d’un fichier peuvent ne plus être accessibles. Si **Réessayer** est désactivé et demande de rajouter le fichier, choisissez l’original sur votre appareil. Vérifiez d’abord les fichiers terminés pour ne pas renvoyer tout un dossier inutilement.

Suivez [les étapes de reprise après une coupure réseau](/uploading/upload-resume-after-network) si la ligne passe à **Interrompu**, et consultez [les états de progression d’importation](/uploading/progress-and-states) avant de relancer un lot dont les fichiers ont des états différents.

La gestion des dossiers par le navigateur, les limites du service, la capacité de stockage accordée et les règles de l’espace de travail influent sur l’importation. La zone de dépôt ne garantit pas la prise en charge de tout format ou taille. Réessayez après une erreur de connexion récupérable. La fin du transfert sans surveillance n’est pas garantie.

- Un espace de travail peut fixer la taille des fichiers, le stockage par membre, les extensions, le stockage total et les importations simultanées. La ligne en erreur ou les choix de transferts simultanés reflètent la règle applicable.
- Les noms de fichiers et dossiers doivent passer les contrôles du serveur. Renommer localement une source refusée change le nom envoyé à la nouvelle tentative suivante.
- Une sélection ou un dépôt met au plus 2 000 fichiers en file. Pour une arborescence, le nombre écarté est indiqué. Pour des fichiers seuls, comparez vous-même sélection et file.
- Un dossier sélectionné ou déposé garde son nom d’origine. Les fichiers seuls, sans chemin relatif de dossier, arrivent directement dans la destination choisie.
- Le dépôt de dossier garde les entrées explicites de dossiers vides. Le sélecteur ne recrée que les chemins représentés par des fichiers sélectionnés.
- Changer **Dossier** après la mise en file ne concerne que les ajouts suivants. Les lignes existantes gardent leurs identifiants de destination.
- **Effacer les éléments terminés** efface les lignes terminées de la file et laisse les fichiers cloud en place.

Si le problème persiste, utilisez [l’assistance privée](https://app.dosya.dev/support). Indiquez le navigateur, la taille approximative, l’étape en échec et l’erreur exacte. Vous n’avez pas à publier le fichier privé dans une question publique.

## Questions fréquentes

### Puis-je quitter la page Importations pendant un transfert ?

Vous pouvez naviguer dans l’application pendant que la file globale avance. Gardez l’onglet actif et vérifiez le panneau d’importation ou revenez à **Importations** pour contrôler la fin. Fermer ou recharger l’onglet peut interrompre le transfert.

### Pourquoi les fichiers attendent-ils au lieu d’être importés ensemble ?

**Importations simultanées** limite leur nombre en cours. L’espace de travail peut imposer un plafond inférieur. Une attente dans la file n’est pas forcément un échec : vérifiez si les lignes actives progressent.

### Effacer les éléments terminés supprime-t-il mes fichiers importés ?

Non. Cette action retire les lignes terminées de la file affichée. Utilisez **Voir le fichier** ou **Aller à l’emplacement** avant l’effacement pour vérifier où un fichier terminé a été stocké.

## Guides associés

- [Créer un lien de partage](/sharing/create-link)
- [Regarder le tutoriel d’importation existant](https://dosya.dev/tutorials/upload-files-and-folders/)
- [Pourquoi les importations volumineuses échouent](https://dosya.dev/blog/why-large-uploads-fail) explique les problèmes de transfert plus généraux.
