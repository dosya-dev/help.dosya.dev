---
{
  "articleId": "hc-verify-downloaded-archive",
  "locale": "fr",
  "revision": 1,
  "title": "Vérifiez une archive ZIP dosya téléchargée",
  "summary": "Confirmez la fin du ZIP dosya, comparez chemins et nombre de fichiers à la sélection cloud, puis repérez les noms en conflit ou avis d’objets manquants avant partage.",
  "category": "uploading",
  "articleSlug": "verify-downloaded-archive",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Nom des archives, gestion des conflits de chemin et avis d’objets manquants vérifiés dans apps/api/src/lib/archive-entries.ts, apps/api/src/lib/archive-stream.ts et apps/web/src/lib/archive-download.ts. Éléments du dépôt local seulement, aucune requête en production.",
  "related": [
    "hc-download-selection-archive",
    "hc-download-folder-archive"
  ],
  "keywords": [
    "vérifier un téléchargement ZIP",
    "contrôler une archive téléchargée",
    "fichier manquant dans une archive",
    "vérifier une sauvegarde cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "1172ccfb95773e88392677f52eccc8dddf715be8e8a8518790572c65933b2b76"
}
---
Vérifiez une archive avant de la partager, de supprimer sa source cloud ou de l’utiliser comme sauvegarde. **Téléchargement lancé** dans le navigateur confirme le début de préparation, pas l’arrivée de chaque octet dans le stockage local.

dosya fournit le nom `dosya-download.zip`. Pour plusieurs archives, utilisez la liste des téléchargements terminés et votre liste de contrôle source pour identifier la sélection de chaque copie locale.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/verify-downloaded-archive-workflow-map-2026-10-14.webp" data-light-href="/screenshots/verify-downloaded-archive-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/verify-downloaded-archive-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/verify-downloaded-archive-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/verify-downloaded-archive-workflow-map-2026-10-14.webp" alt="Contrôle d’un ZIP dosya terminé : état final du navigateur, chemins de dossiers attendus, échantillons lisibles et avis de fichiers manquants." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>La fin du transfert, la structure, le nombre de fichiers et la lisibilité du contenu font l’objet de quatre contrôles distincts. Effectuez-les tous avant de vous fier à l’archive. <a class="workflow-map-full" href="/screenshots/verify-downloaded-archive-workflow-map-2026-10-14.webp" data-light-href="/screenshots/verify-downloaded-archive-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/verify-downloaded-archive-workflow-map-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Étapes

1. Ouvrez la liste de téléchargements du navigateur et repérez l’archive lancée à l’heure attendue.
2. Attendez que le navigateur indique la fin du téléchargement.
3. Vérifiez que l’élément n’est ni en échec, ni annulé, ni bloqué. S’il n’est pas terminé, corrigez la cause signalée et lancez un nouveau téléchargement d’archive dosya.
4. Déplacez le ZIP terminé dans un dossier sous votre contrôle avant extraction. Évitez d’ouvrir une copie inachevée depuis un emplacement temporaire.

<figure class="help-screenshot"><a href="/screenshots/download-multi-select-2026-10-12.webp"><img src="/screenshots/download-multi-select-2026-10-12.webp" alt="Sélection multiple initiale dans dosya servant de liste de comparaison avec une archive ZIP terminée." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>Gardez une trace de la sélection source jusqu’à ce que toutes les comparaisons confirment le contenu de l’archive locale. <a href="/screenshots/download-multi-select-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Comparez la structure et les entrées

Ouvrez le ZIP avec la visionneuse d’archives du système ou un outil fiable, sans lancer de contenu exécutable. Les fichiers sélectionnés directement doivent être à la racine du ZIP. Le chemin d’un dossier téléchargé doit commencer par son nom et conserver les chemins de ses descendants.

Comparez ces détails à la source :

- chaque fichier directement sélectionné apparaît une fois ;
- chaque dossier a les branches imbriquées attendues ;
- les tailles de fichiers représentatifs sont plausibles et les documents d’exemple s’ouvrent ;
- toutes les parties ZIP annoncées par la notification de téléchargement groupé sont présentes ;
- l’outil d’archive ne signale ni répertoire central tronqué, ni erreur CRC, ni fin de fichier inattendue.

Deux entrées source aboutissant au même chemin d’archive sont toutes deux gardées. La suivante est renommée avec un suffixe comme `name (2).ext`. Il s’agit d’une gestion de conflit : identifiez les deux fichiers par leur contenu ou taille.

## Lisez les avis dans le ZIP

Une entrée texte `MISSING - <original filename>.txt` n’est pas le fichier original. dosya listait encore l’élément, mais n’a pas pu lire son objet stocké pendant l’envoi du flux. Essayez **Télécharger** pour ce fichier seul. En cas d’échec, gardez l’avis et contactez l’assistance avec l’espace de travail, le chemin visible, l’heure approximative de tentative et le lot d’archive. N’envoyez jamais de mots de passe, clés API ou clés de récupération.

Une archive issue d’un lien de partage avec suppression des métadonnées photo peut contenir à la place **`NOT INCLUDED - filename.txt`**. Cet avis indique que le paramètre de confidentialité de l’expéditeur a empêché l’envoi du format original. Demandez un nouveau lien sans suppression des métadonnées seulement si sa politique autorise le fichier original.

Des éléments verrouillés ou masqués de l’espace de travail peuvent être omis sans avis si votre accès actuel ne les autorise pas. Comparez à la sélection visible et déverrouillée accessible à votre rôle, pas à l’inventaire privé d’un administrateur.

## Résultat attendu

Le navigateur indique la fin de chaque ZIP prévu. Les archives s’ouvrent sans erreur de structure, les chemins téléchargeables attendus sont présents et les fichiers représentatifs sont lisibles. Chaque suffixe de conflit ou avis d’objet manquant a été rapproché de la source cloud.

## Si la validation échoue

- Un ZIP qui ne s’ouvre pas ou signale une fin inattendue est incomplet. Supprimez cette copie locale et retéléchargez après stabilisation du réseau.
- S’il manque une partie, sélectionnez seulement son lot source et utilisez à nouveau **Télécharger en ZIP**.
- Si le navigateur a enregistré un fichier de zéro octet ou une erreur HTML/JSON, revenez à dosya et corrigez le problème de droit, de taille ou de nombre d’entrées indiqué.
- Si le même fichier individuel et une nouvelle archive échouent tous deux, gardez l’entrée cloud intacte pendant l’enquête de l’assistance.

Ne renommez l’archive vérifiée et ne la transmettez à quelqu’un qu’après ces contrôles. L’extraction et la vérification ne modifient pas les originaux cloud.

## Guides associés

- [Téléchargez un groupe sélectionné](/uploading/download-selection-archive)
- [Téléchargez un dossier cloud](/uploading/download-folder-archive)
