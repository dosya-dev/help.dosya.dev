---
{
  "articleId": "hc-archive-browse",
  "locale": "fr",
  "revision": 1,
  "title": "Parcourir les dossiers d’une archive",
  "summary": "Parcourez et filtrez les entrées des fichiers ZIP, ISO et IMG sans extraction. Comprenez les plafonds et les listes tronquées dans dosya.",
  "category": "files",
  "articleSlug": "archive-browse",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Vérifié localement dans apps/web/src/components/archive-viewer/archive-viewer.tsx, apps/desktop/src/renderer/components/files/ArchiveViewer.tsx, apps/web/src/lib/archive-tree.ts, apps/api/src/lib/zip/central-directory.ts et apps/api/src/lib/container/iso/directory.ts. Le comportement en production n’a pas été testé à nouveau.",
  "related": [
    "hc-archive-preview",
    "hc-preview-files"
  ],
  "keywords": [
    "parcourir archive",
    "outils archives",
    "Aide dosya",
    "stockage cloud",
    "gestion de fichiers"
  ],
  "sourceRevision": 6,
  "sourceHash": "8ba601d1236cda44ffd910a5e068d8b24677f7bda14235e593831853e1053669"
}
---
L’arbre permet d’examiner les chemins imbriqués sans créer de dossiers dosya ni copier les octets des entrées. Le navigateur et l’application de bureau ont un arbre repliable. Le mobile affiche un niveau à la fois.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/archive-browse-workflow-map-2026-10-14.webp" data-light-href="/screenshots/archive-browse-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/archive-browse-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/archive-browse-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/archive-browse-workflow-map-2026-10-14.webp" alt="Processus de parcours d’archive : dossiers repliés, filtre de nom, résultats imbriqués et avis de liste tronquée." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Dépliez les seuls dossiers nécessaires, puis filtrez pour trouver les descendants correspondants sans extraire l’archive. <a class="workflow-map-full" href="/screenshots/archive-browse-workflow-map-2026-10-14.webp" data-light-href="/screenshots/archive-browse-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/archive-browse-workflow-map-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Fonctionnement de l’arborescence

Le service lit le répertoire central ZIP ou le répertoire ISO 9660 et renvoie des entrées aux noms sûrs pour l’affichage. Il désigne un élément par son index de répertoire, pas par un chemin d’extraction fourni par l’appelant. L’interface crée les dossiers à partir de ces noms nettoyés. Parcourir ne change que l’état local de l’interface, sans décompresser le conteneur dans le stockage.

Chaque dossier commence fermé et indique son nombre de fichiers descendants. Les fichiers ouvrables montrent leur taille décompressée. Un verrou signale les entrées protégées par mot de passe. Un indicateur distinct signale une compression incompatible. Ces lignes désactivées gardent le focus clavier pour que le clavier et les lecteurs d’écran donnent accès au motif du refus.

## Étapes

1. Ouvrez l’archive et attendez que **Contenu de l’archive** remplace les lignes de chargement.
2. Choisissez une ligne de dossier, ou pressez Entrée ou Espace quand elle a le focus, pour la déplier. Répétez aux niveaux suivants.
3. Choisissez à nouveau cette ligne pour replier la branche. Fermer un dossier n’entraîne aucune perte ni modification de données.
4. Pour trouver un nom, saisissez un fragment sans distinction de casse dans **Filtrer les entrées**. Les fichiers correspondants restent visibles et leurs dossiers ancêtres s’ouvrent automatiquement.
5. Effacez le champ pour retrouver les dossiers que vous aviez ouverts manuellement. Le filtre ne cherche pas dans le contenu des fichiers.
6. Si le bas de l’arbre indique **Affichage des X premières entrées sur Y**, la liste est incomplète. Examinez les noms connus dans la partie reçue ou téléchargez toute l’archive pour une liste locale complète.

<figure class="help-screenshot"><a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="Exemple de fichier image illustrant le contenu atteint en suivant un chemin imbriqué dans l’arbre d’archive." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Après avoir suivi un chemin imbriqué, choisissez un fichier terminal et comparez son contenu visible au nom affiché dans cette branche. <a href="/screenshots/preview-supported-image-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Limites et archives particulières

Une réponse contient au plus 20 000 entrées. Le traitement des répertoires ZIP et ISO est limité à 16 Mio, tous les noms décodés à 2 Mio, le parcours ISO à 400 lectures. Dépasser le budget de noms ou le nombre d’entrées peut tronquer la liste. Un répertoire plus volumineux peut plutôt provoquer un refus 413 demandant de télécharger l’archive.

Un résultat vide affiche **Cette archive est vide.** Le conteneur peut être vide, ou ses noms inutilisables avoir été retirés lors de la construction de l’arbre sûr. Aucun dossier dosya vide n’est créé.

Si un chemin connu manque, effacez **Filtrer les entrées**, rouvrez ses parents et cherchez l’avis de troncature. Vérifiez ensuite la version du fichier ouverte. Téléchargez l’original pour l’examiner localement si les limites de répertoire du serveur empêchent volontairement une liste complète.

## Résultat attendu

La visionneuse montre l’arborescence reçue et rend l’entrée sûre voulue accessible. Aucun octet d’entrée n’est transféré avant un aperçu, un téléchargement ou un enregistrement de fichier. Le parcours ne modifie pas le stockage cloud.

## Guides associés

- [Examiner les archives](/files/archive-preview)
- [Prévisualiser les fichiers](/files/preview-files)
