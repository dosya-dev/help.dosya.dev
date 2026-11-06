---
{
  "articleId": "hc-mobile-preview-ebook",
  "locale": "fr",
  "revision": 1,
  "title": "Lire un livre numérique dans l’application mobile dosya",
  "summary": "Lisez les livres pris en charge sur mobile : reprise, sommaire, recherche, thèmes, signets et solutions aux erreurs de téléchargement ou de rendu.",
  "category": "files",
  "articleSlug": "mobile-preview-ebook",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Sources vérifiées localement le 2026-10-14 : apps/mobile/src/files/format.ts, apps/mobile/app/file/[id]/read.tsx, apps/mobile/src/reader/BookReader.tsx, apps/mobile/src/reader/ReaderMenu.tsx, apps/mobile/src/reader/TocSheet.tsx, apps/mobile/src/reader/SearchSheet.tsx, apps/mobile/src/reader/ThemesSheet.tsx, apps/mobile/src/reader/readerPrefs.ts, apps/mobile/src/reader/reader-page/main.js, apps/mobile/src/reader/bookCache.ts. Comportement en production non testé ; révision en attente de publication.",
  "related": [
    "hc-mobile-browse",
    "hc-mobile-download-file"
  ],
  "keywords": [
    "aperçu de livre numérique mobile",
    "aperçus de documents mobiles",
    "aide dosya",
    "stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "9be71b3dcb8bb08fecffce07c696ee94195055af4f4939725a21e998730841ab"
}
---
Le lecteur mobile dosya gère EPUB, MOBI, AZW, AZW3, CBZ et FB2. CBR n’est pas pris en charge : le lecteur intégré ne peut pas ouvrir son conteneur RAR.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-preview-ebook-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-preview-ebook-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-preview-ebook-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-preview-ebook-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-preview-ebook-help-workflow-2026-10-14.webp" alt="Processus de livre mobile : couverture, Lire ou Continuer la lecture, préparation du téléchargement, navigation, outils du menu et vérification de la progression enregistrée." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Processus de livre mobile : ouvrez un livre pris en charge, choisissez **Lire** ou **Continuer la lecture**, attendez la préparation, parcourez les pages, utilisez les outils et vérifiez la progression. <a class="workflow-map-full" href="/screenshots/mobile-preview-ebook-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-preview-ebook-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-preview-ebook-help-workflow-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

La visionneuse affiche une couverture générée et **Lire**. Une fois une progression enregistrée, elle affiche le pourcentage arrondi et remplace le bouton par **Continuer la lecture**.

## Étapes

1. Ouvrez un livre pris en charge et vérifiez son nom, son format, sa taille et son badge de verrouillage.
2. Touchez **Lire** ou **Continuer la lecture** et attendez son téléchargement et sa préparation.
3. Commandes masquées, touchez le quart extérieur gauche ou droit de la zone centrale de la page pour tourner les pages. Touchez le centre pour afficher les commandes.
4. Ouvrez le menu pour **Sommaire**, **Rechercher**, **Thèmes et paramètres**, Partager et Signet.
5. Utilisez le sommaire ou un résultat de recherche pour changer de position. Lisez assez loin pour enregistrer une nouvelle position et un nouveau pourcentage.
6. Fermez puis rouvrez le livre pour vérifier la reprise à la position mémorisée et le signet ou la progression attendus.

### Fonctions du lecteur

Dans les formats de livres, la recherche démarre après deux caractères saisis au moins. Elle est absente des modes PDF et texte brut. Le sommaire inclut la table des matières et les signets enregistrés. Les thèmes et la taille de police persistent entre les livres. Les commandes avec un petit ou un grand **A** font varier la taille par paliers de 10 points de 70 % à 200 %, sans dépasser ces bornes. Une recherche dans tout le livre renvoie au plus 100 occurrences. Affinez la requête si le passage voulu manque dans cette liste plafonnée.

Les liens externes s’ouvrent dans le navigateur système seulement si leur URL est jugée sûre. Partager envoie le fichier local en cache via la feuille système.

### Téléchargement, cache et erreurs

Les livres sans restriction utilisent le cache partagé de taille limitée et peuvent se rouvrir sans retélécharger la même version. Un livre en lecture seule reste lisible, mais son chemin local temporaire est libéré à la fermeture. Un livre entièrement verrouillé sans jeton de déverrouillage ramène aux détails du fichier.

Une erreur réseau de téléchargement affiche son message et **Réessayer**. Si le moteur de rendu WebView s’arrête ou si l’analyseur rejette le livre, le panneau affiche **Impossible d’ouvrir ce livre.** et propose **Réessayer**, **Fermer le livre** et **Détails du fichier**.

## Résultat attendu

Le livre pris en charge s’ouvre à la position enregistrée. La navigation et les outils répondent. Les signets et la progression persistent après fermeture. Les fichiers restreints respectent leurs règles de verrouillage et de cache temporaire.

## Guides associés

- [Parcourir les fichiers sur mobile](/files/mobile-browse-files)
- [Télécharger sur mobile](/files/mobile-download-file)
