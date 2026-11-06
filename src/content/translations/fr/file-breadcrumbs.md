---
{
  "articleId": "hc-file-breadcrumbs",
  "locale": "fr",
  "revision": 1,
  "title": "Utiliser le fil d’Ariane pour vérifier l’emplacement d’un fichier",
  "summary": "Suivez le fil d’Ariane des dossiers imbriqués où se trouve un fichier, revenez à la racine avec le filtre actif et résolvez les chemins manquants ou verrouillés.",
  "category": "files",
  "articleSlug": "file-breadcrumbs",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification de apps/web/src/pages/files.tsx, apps/web/src/lib/files-params.ts et apps/web/src/pages/files.test.tsx le 2026-10-14. La navigation en production n’a pas été testée.",
  "related": [
    "hc-preview-files",
    "hc-organize-files"
  ],
  "keywords": [
    "fil d’Ariane des fichiers",
    "détails et copie de fichier",
    "aide dosya",
    "stockage cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "52b7e066aa3bfe0d8fbdb48dc589d12d5188aac3c8940db50c3939966b7ef6ef"
}
---
Le fil d’Ariane montre les dossiers ancêtres de l’emplacement actuel dans Fichiers. Chaque segment permet de naviguer. L’icône d’accueil ramène à la racine de l’espace de travail.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/file-breadcrumbs-workflow-map-2026-10-14.webp" data-light-href="/screenshots/file-breadcrumbs-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/file-breadcrumbs-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/file-breadcrumbs-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/file-breadcrumbs-workflow-map-2026-10-14.webp" alt="Schéma clair et sombre en quatre étapes : ouvrir Fichiers, suivre chaque niveau du fil d’Ariane, vérifier le chemin parent entier et actualiser." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Le schéma adapté au thème montre comment le fil d’Ariane indique l’arborescence du dossier actuel. <a class="workflow-map-full" href="/screenshots/file-breadcrumbs-workflow-map-2026-10-14.webp" data-light-href="/screenshots/file-breadcrumbs-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/file-breadcrumbs-workflow-map-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

**Où apparaît le fil d’Ariane.** La navigation ordinaire de dossiers affiche l’accueil et les ancêtres de `listing.breadcrumbs`. Les bibliothèques Photos, Vidéos et Documents utilisent leur titre et un périmètre couvrant tous les dossiers, plutôt que ce même chemin de dossiers.

## Étapes

1. Ouvrez **Fichiers** dans l’espace de travail prévu et entrez dans le dossier le plus profond voulu.
2. Lisez le fil d’Ariane de gauche à droite. Les longs noms peuvent être tronqués et les boutons n’ont pas d’infobulle. Si deux niveaux se ressemblent, ouvrez un segment et vérifiez le titre du navigateur et le contenu du dossier.
3. Choisissez un ancêtre pour accéder directement à ce dossier. dosya efface la sélection de lignes et actualise le dossier et la page dans l’URL.
4. Choisissez l’icône d’accueil pour revenir à la racine. Le filtre actuel reste appliqué pendant la navigation. Un parent apparemment vide peut encore être filtré.
5. Vérifiez avec le titre du navigateur et le contenu visible que le segment choisi est devenu l’emplacement actuel.

**Accès et verrous.** Le serveur ne renvoie le fil d’Ariane que pour un chemin visible par le membre connecté. Le confinement peut rendre un ancêtre supérieur inaccessible. Un dossier en verrouillage complet peut exiger son processus de déverrouillage habituel avant d’afficher la liste. Un dossier masqué ou supprimé peut aussi rendre une URL enregistrée inutilisable.

**Le chemin semble incorrect.** Effacez le filtre de fichiers actif, revenez à l’accueil et suivez à nouveau les noms connus. Déplacer un fichier change sa référence de dossier : un ancien chemin écrit peut être périmé même si le fichier existe ailleurs. Le fil d’Ariane indique l’emplacement, pas l’historique des déplacements.

**Effets de la navigation.** Ouvrir un segment du fil d’Ariane change la liste actuelle et réinitialise la sélection. Cela ne déplace, ne copie, ne renomme ni ne supprime aucun élément et ne change pas le stockage de l’espace de travail.

## Résultat attendu

La page Fichiers affiche l’ancêtre choisi ou la racine. L’URL reflète ce dossier et le fil d’Ariane correspond à l’arborescence visible. La navigation ne modifie aucune donnée de fichier.

## Guides associés

- [Ouvrir un fichier après avoir suivi son chemin de dossiers](/files/preview-files)
- [Gérer les dossiers depuis l’emplacement trouvé](/files/organize-files)
