---
{
  "articleId": "hc-archive-download-one-entry",
  "locale": "fr",
  "revision": 1,
  "title": "Vérifier une entrée téléchargée depuis une archive",
  "summary": "Téléchargez une entrée admissible par sa ligne indexée, vérifiez les refus d’accès ou de compression et contrôlez la copie locale sans modifier l’archive.",
  "category": "files",
  "articleSlug": "archive-download-one-entry",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Vérifié localement dans apps/web/src/components/archive-viewer/archive-viewer.tsx, apps/api/src/pages/api/files/[id]/archive/entry.ts, apps/api/src/lib/container/refusals.ts et apps/web/src/lib/archive-tree.ts. Le téléchargement en production n’a pas été testé à nouveau.",
  "related": [
    "hc-archive-preview",
    "hc-archive-save-entry"
  ],
  "keywords": [
    "archive télécharger une entrée",
    "Examen et extraction des archives",
    "Aide dosya",
    "stockage cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "154896b648de79d140a55e14b0dae7a66cb6ac5363cf9466dcffa575771c1fe8"
}
---
Télécharger une entrée en crée une copie locale, sans extraire tous les éléments ni modifier le ZIP, ISO ou IMG stocké dans dosya.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/archive-download-one-entry-help-workflow-2026-10-14.webp" data-light-href="/screenshots/archive-download-one-entry-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/archive-download-one-entry-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/archive-download-one-entry-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/archive-download-one-entry-help-workflow-2026-10-14.webp" alt="Processus de téléchargement d’entrée : ouvrir Archive contents, choisir le fichier indexé, utiliser Download et vérifier les octets enregistrés en tenant compte du nettoyage local du nom." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Processus de téléchargement d’entrée : ouvrez Contenu de l’archive, choisissez le fichier indexé, utilisez Télécharger et vérifiez les octets enregistrés en tenant compte du nettoyage local du nom. <a class="workflow-map-full" href="/screenshots/archive-download-one-entry-help-workflow-2026-10-14.webp" data-light-href="/screenshots/archive-download-one-entry-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/archive-download-one-entry-help-workflow-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

### Avant de commencer

- Vous devez pouvoir consulter l’archive par son chemin de dossiers. Un fichier `view_only` ou un ancêtre verrouillé ou masqué peut bloquer la requête d’entrée.
- Les entrées ZIP Store (méthode 0) ou Deflate (méthode 8) sont admissibles. Cette visionneuse ne télécharge ni les entrées protégées par mot de passe ni les entrées utilisant une compression incompatible.
- Distinguez les noms de base identiques dans différents dossiers par le chemin et la taille décompressée.

## Étapes

1. Dans **Fichiers**, ouvrez l’archive et attendez **Contenu de l’archive**.
2. Dépliez les dossiers concernés ou saisissez une partie du nom dans **Filtrer les entrées**. Choisissez la ligne exacte du fichier, pas un dossier.
3. Vérifiez le chemin affiché, le nom d’affichage nettoyé et la taille. Une ligne bloquée explique **Cette entrée est protégée par mot de passe** ou **Cette visionneuse ne prend pas en charge la méthode de compression N.**
4. Dans le panneau d’entrée, choisissez **Télécharger**. Sans moteur de rendu intégré pour le format, utilisez **Télécharger ce fichier** sur la carte de repli.
5. Pour télécharger, laissez le navigateur enregistrer la réponse. L’en-tête utilise le dernier segment brut du chemin comme nom UTF-8. Le navigateur ou le système peut donc le nettoyer autrement que dosya. Comparez la taille en octets et le contenu à l’entrée choisie.


### Si le téléchargement est refusé

**That entry is a folder, not a file.** signifie que l’index désigne maintenant un dossier. Rouvrez l’archive et choisissez un fichier. Une réponse 409 signale une entrée chiffrée, 415 une compression incompatible dont la méthode est indiquée. Un refus de liste 413 indique un dépassement du budget de répertoire. Téléchargez alors toute l’archive pour l’examiner localement.

Les requêtes identifient les entrées par leur index numérique, pas par un chemin dans l’URL. Les noms affichés perdent les caractères de contrôle, les contrôles bidirectionnels et les segments `.` ou `..`. L’index empêche un chemin forgé de sélectionner une autre entrée serveur. Les règles de nom du navigateur et du système déterminent la destination locale. Choisissez donc un dossier isolé et continuez à traiter les octets comme non fiables.

## Résultat attendu

Le navigateur enregistre l’entrée choisie avec le nom de réponse issu du dernier segment brut du chemin. Le nettoyage local peut changer le nom sur disque. Aucun dossier ni fichier n’est ajouté à dosya. L’archive stockée et sa version restent intactes. Supprimez la copie locale via le système si elle devient inutile.

## Guides associés

- [Examiner une archive avant d’extraire des fichiers](/files/archive-preview)
- [Importer une entrée d’archive dans dosya](/files/archive-save-entry)
