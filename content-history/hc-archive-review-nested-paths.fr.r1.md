---
{
  "articleId": "hc-archive-review-nested-paths",
  "locale": "fr",
  "revision": 1,
  "title": "Vérifier les chemins dangereux ou imbriqués d’une archive",
  "summary": "Examinez les chemins nettoyés, dossiers déduits, noms identiques et entrées imbriquées dangereuses avant de prévisualiser ou copier quoi que ce soit hors de l’archive.",
  "category": "files",
  "articleSlug": "archive-review-nested-paths",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Vérifié localement dans apps/web/src/lib/archive-tree.ts, apps/web/src/components/archive-viewer/archive-viewer.tsx, apps/api/src/pages/api/files/[id]/archive/entry.ts, apps/api/src/pages/api/files/[id]/archive/save.ts et apps/web/src/lib/archive-save.ts. L’extraction en production n’a pas été testée.",
  "related": [
    "hc-archive-preview",
    "hc-archive-save-entry"
  ],
  "keywords": [
    "archive vérifier chemins imbriqués",
    "Examen et extraction des archives",
    "Aide dosya",
    "stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "436304cea2b560918599183a7f2a25ef10fa4ab3a4c97526177cd2b733854e8c"
}
---
Les noms d’archive peuvent mêler chemins profonds, noms de base identiques, barres obliques inverses, caractères de contrôle ou segments évoquant une traversée de chemins. dosya nettoie l’arbre affiché et utilise l’index du répertoire pour agir.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/archive-review-nested-paths-help-workflow-2026-10-14.webp" data-light-href="/screenshots/archive-review-nested-paths-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/archive-review-nested-paths-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/archive-review-nested-paths-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/archive-review-nested-paths-help-workflow-2026-10-14.webp" alt="Processus d’examen des chemins imbriqués : comparer la hiérarchie nettoyée complète, choisir par index serveur, prévisualiser le contenu sûr et isoler les octets téléchargés." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Processus d’examen des chemins imbriqués : comparez la hiérarchie nettoyée complète, choisissez par index serveur, prévisualisez le contenu sûr et isolez les octets téléchargés. <a class="workflow-map-full" href="/screenshots/archive-review-nested-paths-help-workflow-2026-10-14.webp" data-light-href="/screenshots/archive-review-nested-paths-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/archive-review-nested-paths-help-workflow-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

### Avant de commencer

- Demandez si possible à l’expéditeur la structure attendue du paquet.
- Téléchargez les contenus non fiables dans un dossier local isolé. N’ouvrez pas un exécutable inconnu parce que la visionneuse d’archives l’a listé.
- **Importer dans dosya** crée un objet cloud, tandis que **Télécharger** crée une copie locale.

## Étapes

1. Ouvrez l’archive et dépliez lentement les dossiers. Comparez toute la hiérarchie, pas seulement le dernier nom de fichier.
2. Repérez les éléments voisins inattendus, noms répétés, archives intégrées, extensions exécutables ou grands écarts entre taille compressée et décompressée.
3. Comprenez la vue normalisée : `\` devient `/`, les segments vides, `.` et `..` disparaissent, ainsi que les caractères de contrôle et de formatage bidirectionnel. Des dossiers peuvent être déduits des parents manquants.
4. Choisissez seulement la ligne dont le chemin nettoyé et la taille correspondent à l’entrée attendue. dosya envoie son index numérique au point de terminaison d’entrée, pas un chemin d’extraction contrôlé par le client.
5. Prévisualisez d’abord les contenus pris en charge. Si le repli propose **Télécharger ce fichier**, enregistrez dans le dossier isolé. Analysez ou examinez le fichier avec un outil local adapté avant de le déplacer ailleurs.


### Ce que le traitement des chemins garantit ou non

L’index numérique empêche un nom forgé comme `../../report.pdf` de choisir une entrée ou une destination serveur par chemin. Pour importer dans dosya, le dossier cible est fourni séparément et le serveur valide le nom résultant. Ces contrôles bloquent la traversée de chemins via la visionneuse, sans garantir que les octets sont inoffensifs.

L’extraction d’un dossier conserve la hiérarchie vérifiée des fichiers admissibles. Elle ignore les entrées chiffrées et les méthodes ZIP incompatibles. Une annulation ou un échec ultérieur n’efface jamais en silence les fichiers déjà enregistrés. L’enregistrement d’un dossier entier est limité à 500 fichiers admissibles. Pour un paquet inconnu, préférez une entrée vérifiée à la fois.

## Résultat attendu

Vous pouvez identifier la ligne nettoyée correspondant à l’entrée voulue et justifier son aperçu, téléchargement ou enregistrement. L’examen laisse intacts l’archive source et les fichiers locaux de confiance.

## Guides associés

- [Examiner les dossiers de l’arborescence d’une archive](/files/archive-inspect-folder-tree)
- [Importer une entrée d’archive dans dosya](/files/archive-save-entry)
