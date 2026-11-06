---
{
  "articleId": "hc-browse-folder-tree",
  "locale": "fr",
  "revision": 1,
  "title": "Parcourir une arborescence de dossiers profonde",
  "summary": "Parcourez le fil d’Ariane et les sélecteurs de destination : chargement à l’ouverture, recherche après 250 ms, plafond de 50 résultats, périmètre du rôle et confirmation.",
  "category": "files",
  "articleSlug": "browse-folder-tree",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification locale de apps/web/src/pages/files.tsx, apps/web/src/components/folder-picker-dialog.tsx, apps/web/src/components/folder-tree.tsx et apps/web/src/lib/folders.ts. La navigation en production n’a pas été retestée. Correction ciblée de l’état vide vérifiée le 2026-10-22 dans apps/web/src/components/folder-tree.tsx : une liste racine vide affiche un indicateur de chargement tant que rootsLoading est vrai. Le libellé Aucun dossier apparaît ensuite. La date de vérification de l’article entier et les captures gardent leur périmètre d’origine. Aucune navigation en production effectuée.",
  "related": [
    "hc-organize-files",
    "hc-move-rename"
  ],
  "keywords": [
    "parcourir l’arborescence de dossiers",
    "gestion des dossiers",
    "aide dosya",
    "stockage cloud"
  ],
  "sourceRevision": 7,
  "sourceHash": "a5f49b5fc682cc963a8326f317280332b9b1e8c5b68fdeec22108df23e4af87a"
}
---
dosya propose deux interfaces de dossiers : la vue principale **Fichiers** ouvre un emplacement à la fois avec un fil d’Ariane. Les boîtes de déplacement et d’enregistrement affichent une arborescence de destination chargée à la demande.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/browse-folder-tree-workflow-map-2026-10-14.webp" data-light-href="/screenshots/browse-folder-tree-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/browse-folder-tree-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/browse-folder-tree-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/browse-folder-tree-workflow-map-2026-10-14.webp" alt="Processus de navigation : suivre le fil d’Ariane de Fichiers, déplier les dossiers à la demande, rechercher après 250 ms, choisir la destination exacte et confirmer une fois." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Pour parcourir les dossiers, suivez le fil d’Ariane de Fichiers, dépliez les dossiers à la demande, recherchez après le délai de 250 ms, choisissez la destination exacte et confirmez une fois. <a class="workflow-map-full" href="/screenshots/browse-folder-tree-workflow-map-2026-10-14.webp" data-light-href="/screenshots/browse-folder-tree-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/browse-folder-tree-workflow-map-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

### Avant de commencer

- Vérifiez l’espace de travail actif. **Racine** est le niveau le plus haut accessible à votre rôle. Un membre limité à un dossier ne sort pas de son arborescence d’ancrage.
- Les branches verrouillées, masquées ou autrement inaccessibles peuvent être absentes ou refusées.
- L’ouverture et la sélection de dossiers sont des opérations de lecture uniquement, jusqu’à confirmation d’une action comme **Déplacer ici** ou **Enregistrer ici**.

## Étapes

1. Dans **Fichiers**, ouvrez une ligne de dossier. Le panneau de contenu affiche ce dossier et le fil d’Ariane ajoute son nom.
2. Parcourez chaque segment. Revenez à un ancêtre connu avec le fil d’Ariane et vérifiez que le panneau visible correspond au chemin attendu.
3. Quand un déplacement ou un enregistrement ouvre un sélecteur, dépliez **Racine** ou un dossier visible. Les enfants se chargent à la demande, un niveau à la fois, sans télécharger toute l’arborescence de l’espace de travail.
4. Pour une grande arborescence, utilisez **Rechercher des dossiers…**. La recherche attend 250 ms après la saisie et renvoie au plus 50 résultats serveur avec leurs ancêtres.
5. Choisissez la ligne de destination exacte. Si la création est permise, utilisez **Nouveau dossier dans « name »** ou **Nouveau dossier à la racine**. La réussite indique **Dossier créé** et **« name » est disponible.**
6. Ne confirmez l’opération qu’après avoir vérifié le dossier surligné et le fil d’Ariane. Fermer la boîte avant confirmation laisse les fichiers inchangés.

<figure class="help-screenshot"><a href="/screenshots/move-file-picker-2026-10-12.webp"><img src="/screenshots/move-file-picker-2026-10-12.webp" alt="Sélecteur de déplacement : recherche de dossiers, racine, Projects sélectionné, deux dossiers de même niveau, création dans Projects, annulation et déplacement." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>Le sélecteur surligne **Projects** sous **Racine**. Rien ne bouge tant que le bouton visible **Déplacer** n’est pas pressé. <a href="/screenshots/move-file-picker-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

### États vides et erreurs

Une liste racine vide après chargement indique **Aucun dossier**. La recherche peut afficher **Aucun dossier trouvé pour « query »**. Une création en échec indique **Impossible de créer le dossier**. Si un rôle ou verrou a changé pendant l’ouverture du sélecteur, actualisez l’espace de travail et reconstruisez le chemin. Ne présumez pas que la ligne périmée autorise l’écriture.

Le sélecteur ne change pas l’emplacement de Fichiers. Parcourir le panneau principal ne confirme ni déplacement ni enregistrement depuis une archive en attente.

## Résultat attendu

Le fil d’Ariane de Fichiers identifie l’emplacement ouvert. Le sélecteur surligne la destination accessible prévue. Aucun objet ne change d’emplacement avant la réussite de sa confirmation distincte.

## Guides associés

- [Organiser les fichiers](/files/organize-files)
- [Déplacer et renommer des fichiers ou dossiers](/files/move-and-rename)
