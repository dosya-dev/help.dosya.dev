---
{
  "articleId": "hc-move-rename",
  "locale": "fr",
  "revision": 1,
  "title": "Déplacer et renommer des fichiers ou des dossiers",
  "summary": "Renommez un élément sur place ou déplacez des fichiers et dossiers dans l’espace de travail actif, avec vérification des conflits et des droits.",
  "category": "files",
  "articleSlug": "move-and-rename",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Page Fichiers anglaise et code web/API actuels vérifiés le 2026-10-12. Les captures locales utilisent un espace de travail propriétaire isolé avec des données contrôlées de l’API actuelle et montrent les vraies boîtes de renommage et de déplacement. Le code source et les tests confirment les droits des fichiers et dossiers, les refus de même emplacement ou nom, la protection contre les cycles, les noms à un seul segment et les déplacements multiples. Les boîtes ont été examinées avant soumission. Les transferts entre espaces de travail et les effets sur toutes les configurations de liens de partage existants n’ont pas été testés.",
  "related": [
    "hc-organize-files",
    "hc-search-files",
    "hc-create-link",
    "hc-desktop-sync-conflicts"
  ],
  "keywords": [
    "déplacer un fichier",
    "déplacer un dossier",
    "renommer un fichier",
    "renommer un dossier",
    "déplacer vers un dossier",
    "nom en double",
    "extension de fichier",
    "espace de travail"
  ],
  "sourceRevision": 1,
  "sourceHash": "e84d3ead886f07af172144bc66b21b34cd78c704c0ed99692434555bc3ed7c88"
}
---
Utilisez **Renommer** pour garder l’élément dans le même dossier avec un nouveau nom. Utilisez **Déplacer vers…** pour changer son emplacement dans l’espace de travail actif. Le sélecteur contient les dossiers de cet espace. Il ne transfère pas entre espaces de travail.

## Avant de commencer

- Vérifiez l’espace de travail actif et le dossier actuel. Un nom semblable dans un autre espace désigne un autre élément.
- Vérifiez le droit requis. Le rôle peut contrôler séparément le renommage des fichiers, celui des dossiers et le déplacement des fichiers.
- Si possible, fermez les éditeurs ou tâches de synchronisation qui modifient l’élément.
- Cherchez un élément de même nom à destination. dosya refuse l’opération en cas de conflit au lieu d’écraser silencieusement l’élément existant.
- Si l’élément est concerné par un lien de partage actif, un client de protocole ou une synchronisation sur ordinateur, testez ce processus après réorganisation. Cette vérification ne suppose pas que tous les chemins externes se comportent de la même façon.

## Étapes : renommez un fichier ou un dossier

1. Ouvrez **Fichiers** et trouvez l’élément.
2. Faites un clic droit sur sa ligne ou ouvrez le menu à trois points.
3. Choisissez **Renommer**.
4. Saisissez le nouveau nom. Pour un fichier, gardez la bonne extension sauf si vous voulez la changer. Renommer ne convertit pas le contenu.
5. Choisissez **Renommer**.
6. Vérifiez le nom actualisé dans le même dossier et ouvrez l’élément une fois pour confirmer que vous avez changé la bonne ligne.

<figure class="help-screenshot">
  <a href="/screenshots/rename-file-dialog-2026-10-12.webp"><img src="/screenshots/rename-file-dialog-2026-10-12.webp" alt="Boîte de renommage dosya : FY27 budget forecast sélectionné, extension du fichier xlsx inchangée." width="1160" height="900" loading="lazy" decoding="async" /></a>
  <figcaption>Modifiez le nom sur place et gardez l’extension si le format du fichier n’a pas changé. <a href="/screenshots/rename-file-dialog-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption>
</figure>

## Étapes : déplacez un élément

1. Ouvrez le menu du fichier ou du dossier et choisissez **Déplacer vers…**.
2. Dans **Déplacer vers un dossier**, choisissez **Racine** ou un dossier de destination.
3. Dépliez un dossier pour parcourir ses enfants, ou utilisez **Rechercher des dossiers…** si l’espace de travail a une grande arborescence.
4. Vérifiez la destination sélectionnée dans la boîte.
5. Choisissez **Déplacer**.
6. Ouvrez la destination et vérifiez la présence de l’élément. Revenez à la source pour confirmer son absence à l’ancien emplacement.

<figure class="help-screenshot">
  <a href="/screenshots/move-file-picker-2026-10-12.webp"><img src="/screenshots/move-file-picker-2026-10-12.webp" alt="Sélecteur de dossier dosya : Projects sélectionné au-dessus de Brand assets et Client contracts." width="1160" height="900" loading="lazy" decoding="async" /></a>
  <figcaption>Le sélecteur affiche les dossiers de l’espace de travail actif. Ici, <strong>Projects</strong> est la destination sélectionnée avant de choisir Déplacer. <a href="/screenshots/move-file-picker-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption>
</figure>

## Étapes : déplacez plusieurs éléments

1. Cochez les cases des fichiers et dossiers voulus.
2. Vérifiez le nombre sélectionné dans la barre d’actions groupées.
3. Choisissez **Déplacer**.
4. Sélectionnez un seul dossier de destination et confirmez.
5. Lisez le message final. Si certains éléments n’ont pas pu être déplacés, dosya indique combien ont été déplacés et combien ont été ignorés.
6. Vérifiez destination et source avant de réessayer chaque élément ignoré séparément.

## Résultat attendu

Renommer change le nom affiché et garde l’élément dans son dossier actuel. Déplacer le retire de la liste source et le place dans le dossier choisi du même espace de travail.

dosya garde un seul élément, sans créer de copie stockée supplémentaire. Déplacer un dossier emporte son arborescence, sous réserve des contrôles d’accès, de verrouillage et de cycles.

## Limites et autorisations

- Un nom de fichier accepte au plus 255 caractères, un nom de dossier 100. Le nom doit être un seul segment de chemin sûr : `/`, `\`, les caractères de contrôle, `.` et `..` sont refusés.
- Un fichier ne peut aller dans un dossier contenant déjà un fichier de même nom. Un conflit équivalent de nom de dossier est aussi refusé.
- Déplacer un élément à son emplacement actuel est refusé, car rien ne changerait.
- Un dossier ne peut être déplacé dans lui-même ni dans un de ses sous-dossiers.
- Déplacer des fichiers exige le droit d’importer des fichiers à destination. Déplacer des dossiers utilise le droit de les renommer. Les actions Renommer suivent le droit correspondant au fichier ou au dossier.
- Les éléments et destinations verrouillés, masqués, confinés ou protégés par un verrou de sauvegarde peuvent avoir d’autres restrictions.
- Le sélecteur web reste dans l’espace de travail actif. Entre espaces, utilisez un processus distinct de copie, de téléchargement/importation ou une intégration prise en charge.

## Dépannage

**Renommer ou Déplacer vers manque.** Votre rôle peut ne pas avoir le droit requis sur les fichiers ou dossiers, ou la vue peut ne pas proposer l’action. Demandez au propriétaire de l’espace de travail de vérifier le rôle plutôt que de modifier un autre droit au hasard.

**Un message de nom en double apparaît.** Cherchez le même nom de fichier ou dossier à destination. Renommez d’abord un élément ou choisissez un autre dossier. dosya ne remplace pas silencieusement l’existant.

**Le dossier ne peut pas être déplacé.** Vérifiez que la destination n’est ni le dossier lui-même ni l’un de ses descendants. Choisissez plutôt un parent, un dossier de même niveau ou une autre branche.

**La destination manque dans le sélecteur.** Vérifiez l’espace de travail actif et votre accès au dossier. Utilisez la recherche de dossiers. Les destinations masquées, inaccessibles ou hors périmètre ne sont pas révélées.

**L’extension du fichier a changé.** Renommez l’élément pour rétablir la bonne extension. Passer de `.xlsx` à `.pdf`, par exemple, ne change que le nom, sans convertir les octets du tableur en PDF.

**Le déplacement groupé n’a réussi qu’en partie.** Lisez les nombres d’éléments déplacés et ignorés, examinez la destination, puis réessayez chaque élément ignoré séparément pour identifier son conflit, son problème de droits ou de cycle de dossiers.

## Questions fréquentes

### Puis-je déplacer un fichier dans un autre espace de travail ?

Le sélecteur de déplacement de Fichiers reste dans l’espace de travail actif. Pour un autre espace, utilisez un processus adapté de copie, de téléchargement/importation ou d’intégration, puis vérifiez les deux copies avant toute suppression.

### Que se passe-t-il si la destination contient déjà le même nom ?

dosya refuse le déplacement avec un message de nom en double. Il n’écrase pas silencieusement le fichier ou dossier existant.

### Renommer convertit-il le format du fichier ?

Non. Renommer change le nom. Si le contenu du fichier exige un autre format, utilisez une application qui permet la conversion.

## Guides associés

- [Organiser les fichiers en dossiers, favoris et groupes](/files/organize-files)
- [Chercher des fichiers dans le bon espace de travail](/files/search-files)
- [Créer un lien de partage](/sharing/create-link)
- [Comprendre et résoudre les conflits de synchronisation sur ordinateur](/desktop/sync-conflicts)
