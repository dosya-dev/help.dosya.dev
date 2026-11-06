---
{
  "articleId": "hc-archive-entry-preview",
  "locale": "fr",
  "revision": 1,
  "title": "Prévisualiser un fichier dans une archive",
  "summary": "Prévisualisez un fichier pris en charge dans une archive ZIP, ISO ou IMG. Comprenez les limites du texte, les compressions bloquées et la lecture seule dans dosya.",
  "category": "files",
  "articleSlug": "archive-entry-preview",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Vérifié localement dans apps/web/src/components/archive-viewer/archive-viewer.tsx, apps/desktop/src/renderer/components/files/ArchiveViewer.tsx, apps/web/src/lib/text-detect.ts, apps/api/src/pages/api/files/[id]/archive/entry.ts et apps/api/src/lib/container/refusals.ts. Le comportement en production n’a pas été testé à nouveau.",
  "related": [
    "hc-archive-preview",
    "hc-preview-files"
  ],
  "keywords": [
    "aperçu entrée archive",
    "outils archives",
    "Aide dosya",
    "stockage cloud",
    "gestion de fichiers"
  ],
  "sourceRevision": 6,
  "sourceHash": "eff85f1fbda37ff5f20107db5aaa0a66d3f695389bd23c147fa59497b5b5bd4e"
}
---
La visionneuse d’archives affiche une entrée prise en charge sans l’enregistrer d’abord comme fichier dosya distinct. Cela permet de vérifier le contenu, sans accorder de droit de téléchargement ni modifier le conteneur.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/archive-entry-preview-workflow-map-2026-10-14.webp" data-light-href="/screenshots/archive-entry-preview-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/archive-entry-preview-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/archive-entry-preview-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/archive-entry-preview-workflow-map-2026-10-14.webp" alt="Processus d’aperçu d’une entrée d’archive : fichier choisi par index et contenu affiché dans le panneau." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Identifiez l’entrée choisie par le nom et la taille de sa ligne, puis comparez-les à la légende de l’aperçu. <a class="workflow-map-full" href="/screenshots/archive-entry-preview-workflow-map-2026-10-14.webp" data-light-href="/screenshots/archive-entry-preview-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/archive-entry-preview-workflow-map-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Contenus prévisualisables

Dans le navigateur et l’application de bureau, la visionneuse affiche des images, des PDF, des vidéos, de l’audio et du texte lisible. Le texte est détecté uniquement par le nom de l’entrée : extensions courantes de code source, configuration, balisage, sous-titres et texte brut, ainsi que des noms sans extension tels que `README` et `Dockerfile`. La visionneuse d’archives ne fournit aucun type MIME à ce contrôle.

Les textes de plus de 2 Mio ne sont pas récupérés pour l’aperçu intégré. La carte affiche **Trop volumineux pour l’aperçu intégré (size).** et propose **Télécharger ce fichier**. Pour un texte admissible, dosya récupère l’entrée entière mais affiche au plus 200 000 caractères. Si le texte est raccourci, le message est **Affichage des 200 000 premiers caractères. Téléchargez le fichier pour voir la suite.**

## Étapes

1. Ouvrez le ZIP, ISO ou IMG dans le navigateur ou le client de bureau.
2. Parcourez **Contenu de l’archive** ou filtrez par nom dans **Filtrer les entrées**.
3. Choisissez une ligne de fichier affichant une taille. Les lignes de dossiers se déplient ou se replient sans être sélectionnées pour un aperçu.
4. Vérifiez que la barre de sélection nomme l’entrée voulue. Les légendes des panneaux image, média et texte indiquent le nom nettoyé et la taille décompressée.
5. Utilisez au besoin les commandes natives des aperçus PDF, vidéo ou audio. Un type incompatible affiche une carte de téléchargement, sans rendu trompeur.
6. Fermez la visionneuse après examen. Ce processus ne nécessite aucune extraction.

<figure class="help-screenshot"><a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="Exemple d’image prise en charge montrant le contenu attendu après sélection d’une entrée image dans une archive." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Une image prise en charge s’ouvre directement dans le panneau. En cas de noms de base identiques, l’identité de la ligne d’archive reste le contrôle décisif. <a href="/screenshots/preview-supported-image-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Accès et échecs

Les requêtes d’aperçu passent par les droits de consultation. Une archive ou un ancêtre en lecture seule peut donc permettre l’affichage, même si **Télécharger** et **Importer dans dosya** sont ensuite refusés par leurs contrôles plus stricts. Les éléments en verrouillage complet, les contenus masqués et les dossiers hors de l’ancrage autorisé au membre restent inaccessibles.

Seules les entrées STORE et DEFLATE s’ouvrent. La protection par mot de passe produit **Cette entrée est protégée par mot de passe**. Les autres algorithmes renvoient une erreur telle que **This entry uses Deflate64 compression, which is not supported.** Si la longueur réelle diffère de la taille déclarée, dosya juge le conteneur malformé au lieu de diffuser des octets non vérifiés.

**Impossible d’ouvrir cette entrée.** signale un échec de récupération ou de décodage du texte. Resélectionnez une fois la ligne et vérifiez la version d’archive ouverte. Si l’échec persiste, téléchargez toute l’archive pour l’examiner avec un outil local de confiance. Les réponses d’entrées peuvent rester en cache privé 3 600 secondes. Les URL propres à chaque version évitent de confondre leurs entrées.

## Résultat attendu

L’aperçu montre exactement l’entrée choisie, ou un état de téléchargement seul ou de refus expliquant l’absence d’affichage intégré. Aucune nouvelle version de l’archive stockée ni aucun fichier cloud extrait n’est créé.

## Guides associés

- [Examiner les archives](/files/archive-preview)
- [Prévisualiser les fichiers](/files/preview-files)
