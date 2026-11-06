---
{
  "articleId": "hc-mobile-archive-browse",
  "locale": "fr",
  "revision": 1,
  "title": "Parcourir une archive sur mobile",
  "summary": "Parcourez les dossiers ZIP, ISO et IMG sur dosya mobile, prévisualisez les images, transférez les autres éléments et gardez les fichiers admissibles en stockage cloud sans risque.",
  "category": "files",
  "articleSlug": "mobile-archive-browse",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Vérifié localement avec apps/mobile/app/file/[id]/archive.tsx, apps/mobile/src/archive/ArchiveList.tsx, apps/mobile/app/pick-archive-destination.tsx, apps/mobile/src/archive/archiveSave.ts et apps/api/src/pages/api/files/[id]/archive/entry.ts. Comportement en production non retesté.",
  "related": [
    "hc-mobile-browse",
    "hc-review-duplicates"
  ],
  "keywords": [
    "parcourir une archive mobile",
    "outils de fichiers mobiles",
    "aide dosya",
    "stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "a1b023f8f4c196789f06a7658ffb665f039a8b82d7893d980b7bb95d8746123c"
}
---
dosya mobile parcourt les conteneurs `.zip`, `.iso` et `.img` ISO 9660, un niveau de dossier à la fois. Ouvrir le répertoire de l’archive n’extrait pas tous les éléments et ne télécharge pas le fichier source entier.

<figure class="help-screenshot"><a href="/screenshots/mobile-archive-browse-help-workflow-2026-10-14.webp"><img src="/screenshots/mobile-archive-browse-help-workflow-2026-10-14.webp" alt="Processus d’archive mobile : pastilles de racine et dossiers, liste d’éléments, aperçu d’image, transfert et enregistrement cloud." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Parcourez un niveau à la fois, puis choisissez un aperçu d’image, un transfert au système ou une nouvelle copie dosya. <a href="/screenshots/mobile-archive-browse-help-workflow-2026-10-14.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Navigation et disponibilité

L’en-tête affiche le répertoire actuel et **dans archive-name**. Les pastilles commencent par **Racine**, puis chaque dossier du chemin. Le nombre de lignes de ce niveau est indiqué. Toucher un dossier y entre. La commande arrière de l’en-tête et celle d’Android remontent d’abord d’un niveau ; seule celle à la racine quitte l’archive. Le geste arrière est désactivé dans un dossier imbriqué pour préserver le contexte de navigation.

Les éléments STORE et DEFLATE peuvent s’ouvrir. Les lignes chiffrées affichent **Protégé par mot de passe**, les méthodes non gérées **Compression non prise en charge.** Ces lignes sont désactivées. Les dossiers indiquent leur nombre d’éléments, les fichiers admissibles leur taille décompressée.

## Étapes

1. Dans l’application iOS ou Android, ouvrez un fichier ZIP, ISO ou IMG du bon espace de travail.
2. Attendez la liste racine. Le bandeau l’identifie comme **Archive** ou **Image disque**.
3. Touchez un dossier pour y entrer. Touchez une pastille du chemin pour rejoindre directement un niveau précédent, sans répéter la commande arrière.
4. Touchez une image pour son aperçu sombre intégré. Le bas affiche son nom et sa taille. Utilisez **Fermer l’aperçu** pour revenir.
5. Touchez un autre type de fichier admissible pour le télécharger dans le cache et ouvrir la feuille de partage système. Le jeton d’accès passe dans l’en-tête de requête, pas dans l’URL.
6. Pour garder un élément dans le stockage cloud, utilisez **Importer name dans dosya**, choisissez un dossier dans **Importer dans…**, puis **Enregistrer ici**.

<figure class="help-screenshot"><a href="/screenshots/mobile-app-overview-2026-10-13.webp"><img src="/screenshots/mobile-app-overview-2026-10-13.webp" alt="Vue d’ensemble de dosya mobile pour identifier les clients iPhone et Android pris en charge pour parcourir les archives." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>La route d’archive appartient aux clients mobiles dosya. Sur navigateur et ordinateur, les commandes utilisent une arborescence à deux panneaux. <a href="/screenshots/mobile-app-overview-2026-10-13.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Règles d’aperçu, de transfert et d’enregistrement

Les images utilisent les droits d’aperçu et peuvent rester visibles en lecture seule. Toucher tout autre type appelle une requête d’export avec `dl=1`, car la feuille système peut proposer Save to Files ou AirDrop. Si le téléchargement est bloqué, l’application affiche **Vous n’avez pas l’autorisation d’enregistrer ou de partager cet élément.** Les autres erreurs de cache ou de réseau affichent **Impossible de transférer cet élément.**

Enregistrer dans dosya exige aussi le droit d’importer et une destination autorisée. Les membres limités à un dossier restent dans son arborescence. Pour un élément, le succès affiche **Import de name dans dosya**. Un refus serveur lié au verrou, au quota, au droit ou au plafond de fichier apparaît dans le sélecteur.

**Tout importer dans dosya** est disponible à la racine et exige aussi le droit **Créer des dossiers**, car l’arborescence extraite est placée dans un dossier portant le nom de l’archive. Le plan peut contenir au plus 500 fichiers admissibles. Au-delà, l’application affiche **Ce dossier contient N fichiers. Enregistrez des dossiers plus petits (jusqu’à 500 fichiers) ou transférez l’archive.** La progression indique **Importation de N sur M** et propose **Annuler**. Annuler ou rencontrer une erreur ensuite ne supprime pas les dossiers ou éléments déjà enregistrés.

Sans ligne sûre, la racine affiche **Cette archive est vide.** Un dossier imbriqué vide affiche **Ce dossier est vide.** Un index tronqué indique **Affichage des X premières entrées sur Y. Transférez toute l’archive pour accéder au reste.** Un refus 413 de la liste devient **Cette archive est trop volumineuse pour afficher son contenu. Téléchargez-la pour y accéder.**

## Résultat attendu

Les pastilles et l’en-tête identifient le niveau actuel. Une image s’ouvre dans dosya. Un autre format admissible arrive dans la feuille de partage si l’export est autorisé. Un élément enregistré apparaît comme fichier distinct dans le dossier choisi de l’espace de travail. La simple consultation ne modifie pas le conteneur.

## Guides associés

- [Parcourir les fichiers sur mobile](/files/mobile-browse-files)
- [Examiner les doublons](/files/review-duplicates)
