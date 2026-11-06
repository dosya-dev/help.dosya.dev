---
{
  "articleId": "hc-desktop-archive-viewer",
  "locale": "fr",
  "revision": 1,
  "title": "Parcourir une archive dans l’application de bureau",
  "summary": "Parcourez les archives ZIP, ISO et IMG sans tout extraire, prévisualisez les entrées compatibles et importez dans dosya des dossiers contenant jusqu’à 500 fichiers.",
  "category": "desktop",
  "articleSlug": "desktop-archive-viewer",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Sources locales examinées le 2026-10-14 : apps/desktop/src/renderer/components/files/ArchiveViewer.tsx, apps/desktop/src/renderer/lib/archive-tree.ts, apps/desktop/src/renderer/lib/archive-save.ts, apps/api/src/lib/archive-entries.ts, apps/desktop/src/renderer/components/files/ArchiveViewer.test.tsx, apps/desktop/src/renderer/lib/archive-tree.test.ts et apps/desktop/src/renderer/lib/archive-save.test.ts. Vérification des conteneurs et méthodes de compression pris en charge, du plafond de 2 Mio pour le texte, de la limite d’affichage de 200 000 caractères, de la limite de 500 fichiers par dossier importé et des messages d’erreur. Le comportement en production n’a pas été testé à nouveau.",
  "related": [
    "hc-desktop-install",
    "hc-preview-files"
  ],
  "keywords": [
    "visionneuse d’archives de bureau",
    "visionneuse de fichiers de bureau",
    "aide dosya",
    "stockage cloud sur ordinateur"
  ],
  "sourceRevision": 5,
  "sourceHash": "6bddba2521e2416142200782207e2b130558578ee6536e5539fd60ca7a439fcc"
}
---
La visionneuse d’archives de bureau affiche le contenu des fichiers ZIP et des images disque ISO/IMG sans tout extraire dans un dossier local. La consultation est en lecture seule. **Télécharger ce fichier**, **Importer dans dosya** et **Tout importer dans dosya** ont des effets distincts.

<figure class="help-screenshot"><a href="/screenshots/desktop-archive-viewer-help-workflow-2026-10-14.webp"><img src="/screenshots/desktop-archive-viewer-help-workflow-2026-10-14.webp" alt="Arborescence de la visionneuse d’archives ZIP ou image disque, avec aperçu des entrées, téléchargement et importation dans dosya." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Parcourez les entrées sans tout extraire, puis choisissez un téléchargement local ou une nouvelle copie dans le cloud. <a href="/screenshots/desktop-archive-viewer-help-workflow-2026-10-14.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Avant de commencer

Ouvrez un fichier `.zip`, `.iso` ou `.img` accessible. EPUB et CBZ s’ouvrent dans le lecteur. L’aperçu ZIP accepte les méthodes 0 (sans compression) et 8 (deflate). Les entrées chiffrées restent visibles, mais ne peuvent pas être ouvertes.

## Étapes

1. Ouvrez l’archive et vérifiez son nombre d’entrées et sa taille. Les dossiers sont repliés au départ pour éviter de déployer une arborescence volumineuse.
2. Déployez le dossier voulu et sélectionnez une entrée. Si elle est lisible, un aperçu est possible pour les images, vidéos, fichiers audio, PDF et textes compatibles.
3. Pour le texte, limitez l’entrée décompressée à **2 Mio**. L’affichage est tronqué après **200 000 caractères**, mais la requête traite toute l’entrée sélectionnée.
4. Choisissez **Télécharger ce fichier** pour enregistrer l’entrée via la procédure du système d’exploitation.
5. Choisissez **Importer dans dosya** pour une entrée ou **Tout importer dans dosya** pour un dossier. Choisissez une destination dans l’espace de travail actif. Un dossier à importer peut contenir au plus **500 fichiers**. Les copies créées dans le cloud occupent du stockage et peuvent ensuite être supprimées comme des fichiers ordinaires.

<figure class="help-screenshot"><a href="/screenshots/desktop-app-overview-2026-10-13.webp"><img src="/screenshots/desktop-app-overview-2026-10-13.webp" alt="Bibliothèque de l’application de bureau dosya avec l’archive source et les copies extraites explicitement importées." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Les entrées ne deviennent des fichiers cloud indépendants qu’après une action explicite d’importation dans dosya. <a href="/screenshots/desktop-app-overview-2026-10-13.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

Le bilan indique combien de fichiers ont été importés, ignorés ou n’ont pas pu être importés, ainsi que toute annulation. La consultation ou l’aperçu seuls ne créent aucun fichier extrait dans le cloud.

## Résultat attendu

L’arborescence présente les entrées indexées considérées comme sûres sans tout extraire. Une importation explicite crée des éléments dosya à la destination choisie. Un téléchargement ne crée que des fichiers locaux.

## Dépannage

Le statut 422 affiche **« This file isn't a valid zip »** ou le message équivalent pour une image disque. Le statut 413 affiche **« This archive is too large to list »**. Les autres erreurs d’indexation affichent **« This archive could not be opened »**. Utilisez **Télécharger le fichier** si le conteneur est endommagé ou non pris en charge.

Un dossier trop volumineux affiche **« This folder has … files. Save smaller folders (up to 500), or download the archive. »** Utilisez un autre outil d’archivage pour extraire les entrées chiffrées ou utilisant une compression ZIP non prise en charge.

## Guides associés

- [Installer l’application de bureau](/desktop/install-and-sign-in)
- [Prévisualiser les fichiers](/files/preview-files)
