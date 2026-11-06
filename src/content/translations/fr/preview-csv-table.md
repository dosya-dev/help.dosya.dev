---
{
  "articleId": "hc-preview-csv-table",
  "locale": "fr",
  "revision": 1,
  "title": "Prévisualiser un fichier CSV sous forme de tableau",
  "summary": "Prévisualisez les données séparées par virgules, points-virgules ou tabulations, comprenez les limites de 2 Mo et 300 lignes et téléchargez le fichier original complet.",
  "category": "files",
  "articleSlug": "preview-csv-table",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification du code local le 2026-10-14 avec apps/web/src/components/file-viewer.tsx, apps/web/src/lib/csv-table.ts, apps/web/src/lib/helpers.ts. Le comportement en production n’a pas été testé ; cette révision attend sa publication.",
  "related": [
    "hc-preview-files",
    "hc-archive-preview"
  ],
  "keywords": [
    "aperçu CSV en tableau",
    "aperçus de documents et données",
    "aide dosya",
    "stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "14fd6f2ea23cc13e2643b771c6d1d5ebc9cfb8ef2f9eea1f35126116aae75b46"
}
---
La visionneuse web reconnaît `.csv` et `.tsv` avant le texte générique et affiche un tableau si elle identifie des lignes séparées par virgules, points-virgules ou tabulations. La première ligne analysée sert d’en-tête.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/preview-csv-table-help-workflow-2026-10-14.webp" data-light-href="/screenshots/preview-csv-table-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/preview-csv-table-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/preview-csv-table-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/preview-csv-table-help-workflow-2026-10-14.webp" alt="Processus CSV : ouvrir un fichier CSV ou TSV, examiner les premières et dernières lignes analysées, télécharger si la limite de 2 Mo ou du nombre de lignes s’applique et confirmer les totaux dans un tableur." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Processus CSV : ouvrez un fichier CSV ou TSV, examinez les premières et dernières lignes analysées, téléchargez si la limite de 2 Mo ou du nombre de lignes s’applique et confirmez les totaux dans un tableur. <a class="workflow-map-full" href="/screenshots/preview-csv-table-help-workflow-2026-10-14.webp" data-light-href="/screenshots/preview-csv-table-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/preview-csv-table-help-workflow-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

L’aperçu texte s’arrête à 2 Mo. Le tableau affiche au plus 300 lignes de données, puis **+ _N_ lignes supplémentaires. Téléchargez le fichier pour tout voir.** Les cellules restent sur une ligne et peuvent être raccourcies dans des colonnes étroites, sans changer les octets téléchargés.

## Étapes

1. Ouvrez le fichier `.csv` ou `.tsv` dans la visionneuse web Fichiers.
2. Attendez le tableau et comparez son en-tête en gras à la première ligne du fichier d’origine.
3. Vérifiez des lignes du début et de la fin, notamment les virgules ou points-virgules entre guillemets, les tabulations, les sauts de ligne et les cellules vides.
4. Lisez le nombre de lignes au-dessus et l’avertissement en dessous si plus de 300 lignes de données existent.
5. Choisissez **Télécharger** au-delà de 2 Mo, si l’analyse revient au texte ou signale des lignes non affichées.
6. Utilisez **Télécharger** pour ouvrir le CSV dans un tableur et confirmer les totaux de lignes et de colonnes avant analyse.

L’analyseur accepte les champs entre guillemets et les séparateurs virgule, point-virgule ou tabulation. Il examine la première ligne : à égalité, priorité à la tabulation, puis au point-virgule devant la virgule. Un document ne formant pas de tableau utile revient au texte simple. La troncature ne change que le rendu ; aucune ligne du stockage cloud n’est réécrite ou jetée.

## Résultat attendu

Un CSV ou TSV adapté affiche un en-tête et au plus 300 lignes de données en tableau. Si tout le fichier ne peut être représenté, l’interface signale les lignes supplémentaires ; l’original téléchargé reste complet.

## Guides associés

- [Prévisualiser les fichiers](/files/preview-files)
- [Examiner une archive](/files/archive-preview)
