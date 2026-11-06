---
{
  "articleId": "hc-mobile-preview-csv",
  "locale": "fr",
  "revision": 1,
  "title": "Consulter des données CSV sur mobile",
  "summary": "Lisez les CSV ou TSV sur mobile jusqu’à 200 Kio. Comprenez la détection du séparateur et la limite de 300 lignes affichées, puis vérifiez toutes les données sans risque.",
  "category": "files",
  "articleSlug": "mobile-preview-csv",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Sources vérifiées localement le 2026-10-14 : apps/mobile/src/viewer/useFilePreview.ts, apps/mobile/src/viewer/viewerModel.ts, apps/mobile/src/viewer/stages/CsvStage.tsx, apps/mobile/src/viewer/csvTable.ts, apps/mobile/src/viewer/stages/TextStage.tsx. Comportement en production non testé ; révision en attente de publication.",
  "related": [
    "hc-mobile-browse",
    "hc-mobile-download-file"
  ],
  "keywords": [
    "aperçu CSV mobile",
    "aperçus de documents mobiles",
    "aide dosya",
    "stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "fa3db83b41319682226bc7a9f6534f70098fbb60315b5c58ce0ca23b4c80d204"
}
---
Les fichiers CSV et TSV utilisent le tableau intégré seulement si leur taille déclarée ne dépasse pas 200 × 1024 octets et si le contenu compte au moins deux lignes et deux colonnes.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-preview-csv-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-preview-csv-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-preview-csv-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-preview-csv-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-preview-csv-help-workflow-2026-10-14.webp" alt="Processus CSV : taille admissible, détection du séparateur, nombre de lignes et colonnes, défilement du tableau sur deux axes, limite de 300 lignes et vérification externe." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Processus CSV : vérifiez l’admissibilité du fichier, lisez le nombre de lignes et colonnes, faites défiler sur les deux axes, lisez les messages de troncature ou de repli et vérifiez dans une application externe. <a class="workflow-map-full" href="/screenshots/mobile-preview-csv-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-preview-csv-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-preview-csv-help-workflow-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

dosya détecte la virgule, le point-virgule ou la tabulation sur la première ligne, hors texte entre guillemets. Il gère les champs entre guillemets, les guillemets doublés, les séparateurs et les sauts de ligne dans ces champs.

## Étapes

1. Ouvrez le CSV ou TSV et vérifiez son nom, sa taille, son badge de verrouillage et l’en-tête du tableau.
2. Lisez le résumé **_N_ lignes × _M_ colonnes**. Le nombre de lignes exclut l’en-tête.
3. Faites défiler horizontalement vers les autres colonnes et verticalement parmi les lignes affichées.
4. Comparez l’en-tête et plusieurs valeurs distinctives à la source du fichier.
5. Si **+ _N_ lignes supplémentaires ; enregistrez le fichier pour tout afficher.** apparaît, considérez l’aperçu comme un échantillon.
6. Enregistrez le fichier si autorisé et ouvrez-le dans un tableur avant toute décision exigeant toutes les lignes ou le contenu intégral d’une cellule longue.

### Limites d’affichage

Le tableau affiche au plus 300 lignes après l’en-tête. Il indique néanmoins le nombre total de lignes analysées et le nombre omis. La largeur des colonnes est estimée à partir de l’en-tête et des 20 premières lignes affichées, entre 72 et 208 pixels. Chaque cellule affiche une ligne.

Sans séparateur détectable, avec un seul enregistrement ou une seule colonne, le fichier s’affiche en texte numéroté. La marque d’ordre des octets d’Excel en début de fichier est retirée avant l’analyse.

Les fichiers de plus de 200 Kio ne sont pas lus en JavaScript. Si le téléchargement est permis, l’action principale devient **Enregistrer sur le téléphone**. Un CSV trop volumineux en lecture seule ne peut pas être exporté : demandez au propriétaire un autre accès.

## Résultat attendu

Les données structurées admissibles s’affichent dans un tableau défilant sur deux axes, avec le nombre exact de lignes et colonnes. Les autres passent en texte. Au-delà de 300 lignes ou pour les cellules longues tronquées, il faut consulter l’original.

## Guides associés

- [Parcourir les fichiers sur mobile](/files/mobile-browse-files)
- [Télécharger sur mobile](/files/mobile-download-file)
