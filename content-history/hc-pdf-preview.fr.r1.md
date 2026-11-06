---
{
  "articleId": "hc-pdf-preview",
  "locale": "fr",
  "revision": 1,
  "title": "Prévisualiser un PDF dans dosya",
  "summary": "Ouvrez un PDF chargé par plages, parcourez les pages, zoomez, recherchez, imprimez et résolvez les problèmes de documents endommagés ou incompatibles sans modifier le fichier.",
  "category": "files",
  "articleSlug": "pdf-preview",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérifié localement dans apps/web/src/components/pdf-viewer/pdf-viewer.tsx, apps/web/src/components/pdf-viewer/pdf-toolbar.tsx, apps/web/src/lib/use-pdf-find.ts et apps/web/src/components/pdf-viewer/pdf-viewer.test.tsx. La diffusion des PDF en production n’a pas été testée et aucune action n’a été effectuée en production.",
  "related": [
    "hc-media-preview",
    "hc-preview-files"
  ],
  "keywords": [
    "aperçu PDF",
    "aperçus de médias et documents",
    "aide dosya",
    "stockage cloud",
    "gestion de fichiers"
  ],
  "sourceRevision": 6,
  "sourceHash": "2816d9a27e8ce4e171b909a34d17706a9a1fb764a533a54c4e2e9fd1ec74248d"
}
---
La visionneuse PDF web dosya lit le PDF stocké par requêtes de plages authentifiées. Elle demande des blocs de 1 Mio sans préchargement du fichier entier : un gros document peut afficher sa première page sans télécharger d’abord tous ses octets.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/pdf-preview-workflow-map-2026-10-14.webp" data-light-href="/screenshots/pdf-preview-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/pdf-preview-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/pdf-preview-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/pdf-preview-workflow-map-2026-10-14.webp" alt="Processus PDF web : vignettes latérales, champ de page, menu de zoom, recherche, impression et téléchargement en cas de problème." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Vérifiez le nombre total de pages et une page plus loin pour confirmer le chargement au-delà de la couverture. <a class="workflow-map-full" href="/screenshots/pdf-preview-workflow-map-2026-10-14.webp" data-light-href="/screenshots/pdf-preview-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/pdf-preview-workflow-map-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Avant de commencer

- Ouvrez un PDF depuis **Fichiers** et vérifiez son nom, sa taille et la version choisie. Le composant PDF réinitialise la page et le zoom au changement de fichier ou de version.
- Déverrouillez un fichier entièrement verrouillé avant de demander ses octets. L’appartenance à l’espace, le périmètre de dossiers, les règles des fichiers masqués et les droits de lecture s’appliquent toujours.
- Les formulaires interactifs, les scripts, les signatures et les couleurs exactes à l’impression peuvent différer de ceux d’une application PDF dédiée. Téléchargez l’original si ces fonctions sont décisives.

## Étapes

1. Attendez la disparition de l’indicateur de chargement et vérifiez **1 / _total_** dans la barre d’outils.
2. Saisissez un nombre dans **Numéro de page**, puis appuyez sur Entrée ou quittez le champ. dosya lit l’entier initial : `2.9` mène à la page 2, puis le résultat est ramené entre 1 et la dernière page. Sans entier initial, le champ reprend la page actuelle.
3. Choisissez **Afficher ou masquer la barre latérale** pour afficher les vignettes. Ce réglage est conservé dans le navigateur sous **dosya:pdf-sidebar** pour les prochains PDF.
4. Utilisez **Zoom arrière**, **Options de zoom** ou **Zoom avant**. Le menu propose **Adapter à la largeur**, **Adapter à la page**, 50 %, 75 %, 100 %, 125 %, 150 % et 200 % ; les paliers de zoom peuvent aller jusqu’à 300 %.
5. Choisissez **Rechercher** pour chercher du texte et parcourir les occurrences. Le défilement actualise la page courante ; seules celle-ci et deux pages de chaque côté gardent des canevas actifs pour limiter la mémoire.
6. Choisissez **Imprimer** après avoir enregistré vos autres travaux. dosya rend toutes les pages à l’échelle 2 en images temporaires avant le dialogue d’impression du navigateur, ce qui peut prendre du temps et consommer de la mémoire sur les longs documents.
7. Utilisez **Télécharger** dans l’en-tête de la visionneuse pour enregistrer le PDF original si l’aperçu n’est pas assez fidèle.

<figure class="help-screenshot"><a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="Disposition de la visionneuse dosya : l’identité du fichier PDF et l’inspecteur restent visibles pendant l’examen du document." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>La visionneuse commune conserve le nom du fichier, les versions et l’accès au téléchargement autour des commandes PDF. <a href="/screenshots/preview-supported-image-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Dépannage

**Impossible d’afficher ce PDF** suivi de **Le fichier est peut-être endommagé ou utilise des fonctions non prises en charge.** signifie que PDF.js n’a pas pu ouvrir le document. Choisissez **Télécharger** et testez l’original inchangé dans un autre lecteur. Une première page lente peut venir du réseau plutôt que d’un fichier endommagé, les blocs suivants étant récupérés à la demande.

L’impression est un rendu côté client ; elle ne modifie pas le fichier cloud. La recherche, les sauts de page, la barre latérale et le zoom laissent aussi le PDF stocké et son historique inchangés.

## Résultat attendu

La barre d’outils affiche le bon total, la navigation atteint la page demandée et le zoom et la recherche modifient seulement la visionneuse. En cas d’échec, le fichier original reste téléchargeable sans création ni remplacement de données cloud.

## Guides associés

- [Commandes des aperçus multimédias](/files/media-preview-controls)
- [Prévisualiser les fichiers](/files/preview-files)
