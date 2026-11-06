---
{
  "articleId": "hc-archive-preview",
  "locale": "fr",
  "revision": 1,
  "title": "Examiner une archive avant d’extraire des fichiers",
  "summary": "Examinez les fichiers ZIP, ISO et IMG sans tout extraire. Comprenez les limites de liste, les règles d’aperçu et les options d’enregistrement sûr dans dosya.",
  "category": "files",
  "articleSlug": "archive-preview",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Vérifié localement dans apps/web/src/components/archive-viewer/archive-viewer.tsx, apps/desktop/src/renderer/components/files/ArchiveViewer.tsx, apps/api/src/pages/api/files/[id]/archive/index.ts, apps/api/src/lib/zip/central-directory.ts et apps/api/src/lib/container/iso/directory.ts. Le comportement en production n’a pas été testé à nouveau.",
  "related": [
    "hc-preview-files",
    "hc-organize-files"
  ],
  "keywords": [
    "aperçu archive",
    "fichier ZIP",
    "extraire archive",
    "stockage cloud",
    "gestion de fichiers"
  ],
  "sourceRevision": 6,
  "sourceHash": "c0a407fc96b1cbc6d98ad1fa070674c0967262ee0b8043f62227b9979c1c8d0e"
}
---
dosya examine les fichiers `.zip`, `.iso` et `.img` dans le navigateur et l’application de bureau sans extraire tout le conteneur. EPUB et CBZ utilisent leurs lecteurs. Un fichier `.img` doit contenir une image ISO 9660. Cette visionneuse ne prend pas en charge les images brutes FAT ou ext4.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/archive-preview-workflow-map-2026-10-14.webp" data-light-href="/screenshots/archive-preview-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/archive-preview-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/archive-preview-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/archive-preview-workflow-map-2026-10-14.webp" alt="Processus d’examen d’archive : arborescence, sélection de fichier, aperçu et choix d’enregistrement sûr." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Vérifiez les noms, les tailles et les types d’entrées pris en charge avant de télécharger ou d’enregistrer quoi que ce soit depuis l’archive. <a class="workflow-map-full" href="/screenshots/archive-preview-workflow-map-2026-10-14.webp" data-light-href="/screenshots/archive-preview-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/archive-preview-workflow-map-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Avant de commencer

- Vous devez pouvoir consulter l’archive stockée et tous ses dossiers parents. Un verrouillage complet ou un ancêtre masqué peut empêcher l’ouverture.
- La liste est en lecture seule. Les téléchargements et **Importer dans dosya** ont leurs propres contrôles d’accès.
- Méfiez-vous des noms inconnus. dosya neutralise les noms d’affichage dangereux et identifie les entrées par leur index dans le répertoire, mais n’évalue pas le fichier extrait pour vous.

## Étapes

1. Dans **Fichiers**, ouvrez le ZIP, ISO ou IMG. Attendez pendant que la visionneuse affiche **Ouverture…** et charge seulement le répertoire de l’archive.
2. Lisez le résumé au-dessus de l’arborescence : nombre total d’entrées, taille de l’archive stockée et ouverture comme archive ou image disque.
3. Dépliez les dossiers dans **Contenu de l’archive**. Ils sont fermés au départ pour ne pas afficher toutes les lignes imbriquées d’un grand conteneur à la fois.
4. Saisissez une partie du nom dans **Filtrer les entrées** si l’arbre est long. Les descendants correspondants restent accessibles : le filtre ouvre leurs dossiers parents.
5. Choisissez un fichier admissible. Les entrées Stocké et Deflate, méthodes de compression 0 et 8, peuvent s’ouvrir. Un verrou signale une entrée chiffrée avec l’infobulle **Cette entrée est protégée par mot de passe**. Les autres méthodes sont indisponibles et identifiées par leur numéro.
6. Examinez le panneau droit. Il affiche un aperçu des images, PDF, vidéos, fichiers audio et textes lisibles. Les autres formats proposent **Télécharger ce fichier**, sans inventer d’aperçu.
7. Choisissez **Télécharger** pour une copie locale ou **Importer dans dosya** pour un nouveau fichier cloud, après avoir vérifié le chemin, le nom affiché et la taille décompressée.

<figure class="help-screenshot"><a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="Exemple d’aperçu d’image pour comparer le nom et la taille d’une entrée d’archive au contenu affiché." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Une entrée image doit montrer son propre contenu, avec une légende indiquant son nom nettoyé et sa taille décompressée. <a href="/screenshots/preview-supported-image-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Limites de liste et erreurs

dosya liste au plus 20 000 entrées. Le traitement du répertoire central ZIP et celui du répertoire ISO sont chacun limités à 16 Mio. Les noms décodés ont un budget cumulé de 2 Mio. Le parcours ISO s’arrête aussi après 400 lectures de répertoire. Si un conteneur valide dépasse un budget de répertoire, le service refuse avec un code 413 et la visionneuse demande de télécharger le fichier. Un résultat tronqué indique **Affichage des X premières entrées sur Y**. Le filtre ne cherche que dans les entrées reçues.

**Fichier non valide (zip)**, ou l’équivalent pour une image disque, indique un rejet du conteneur par l’analyseur. **Impossible d’ouvrir cette archive** peut aussi venir d’un échec d’accès, de stockage ou de réseau. Vérifiez la version du fichier et la connexion, puis réessayez une fois. Si le message 413 persiste, téléchargez l’archive d’origine et examinez-la avec un outil local de confiance.

Les réponses d’index et d’entrées peuvent rester en cache privé jusqu’à 3 600 secondes. dosya inclut la version choisie dans ses requêtes. Si une importation crée une version plus récente, fermez la visionneuse et ouvrez la bonne version : l’ancien arbre ne décrit pas forcément les nouveaux octets.

## Résultat attendu

Le panneau gauche montre la partie autorisée de l’arborescence. Choisir un fichier ouvrable affiche cette même entrée indexée à droite. L’examen seul ne crée ni dossier ni fichier extrait et ne modifie pas l’archive source.

## Guides associés

- [Prévisualiser les fichiers](/files/preview-files)
- [Organiser les fichiers](/files/organize-files)
