---
{
  "articleId": "hc-search-file-type",
  "locale": "fr",
  "revision": 1,
  "title": "Filtrer les résultats par type de fichier",
  "summary": "Avec Photos, Vidéos ou Documents, cherchez les extensions de fichiers prises en charge dans les dossiers dosya accessibles, puis chargez et vérifiez tous les résultats sur le web.",
  "category": "files",
  "articleSlug": "search-file-type",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification locale le 2026-10-14 avec apps/web/src/components/files-sidebar.tsx, apps/web/src/lib/library-request.ts, apps/web/src/components/library/library-view.tsx et apps/api/src/lib/library/kinds.ts ; aucun résultat de bibliothèque en production demandé.",
  "related": [
    "hc-search-files",
    "hc-organize-files"
  ],
  "keywords": [
    "rechercher par type de fichier",
    "recherche tri et vues",
    "aide dosya",
    "stockage cloud",
    "gestion des fichiers"
  ],
  "sourceRevision": 6,
  "sourceHash": "52f1ce126def21d0e185f6d85a9293b2e5e6427503e472a2a317187259d6f994"
}
---
Les choix latéraux **Images**, **Vidéos** et **Documents** ouvrent des bibliothèques web couvrant tous les dossiers accessibles de l’espace de travail. Ils ne limitent pas la recherche au dossier du fil d’Ariane, n’examinent pas le contenu des fichiers et ne déduisent pas le type des données MIME.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/search-file-type-workflow-map-2026-10-14.webp" data-light-href="/screenshots/search-file-type-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/search-file-type-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/search-file-type-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/search-file-type-workflow-map-2026-10-14.webp" alt="Processus par type de fichier : choix Images, Vidéos et Documents, recherche par nom, tri par date et chargement par 60 éléments." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Choisissez une bibliothèque fondée sur l’extension, recherchez les noms de ce type et poursuivez le chargement jusqu’à ce que le total confirme la présence de tous les résultats accessibles. <a class="workflow-map-full" href="/screenshots/search-file-type-workflow-map-2026-10-14.webp" data-light-href="/screenshots/search-file-type-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/search-file-type-workflow-map-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Extensions prises en charge

- **Images** inclut .png, .jpg, .jpeg, .gif, .svg, .webp, .bmp, .heic, .heif, .avif, .tif et .tiff.
- **Vidéos** inclut .mp4, .mov, .avi, .mkv, .webm, .m4v, .3gp, .mpg, .mpeg et .wmv.
- **Documents** inclut .pdf, .doc, .docx, .xls, .xlsx, .ppt, .pptx, .csv, .txt, .md, .rtf, .odt, .ods, .odp et .epub.

Un fichier dont l’extension est absente de ces listes n’entre dans aucune des trois bibliothèques.

## Étapes

1. Dans **Fichiers** sur le web, choisissez **Images**, **Vidéos** ou **Documents** dans la barre latérale. Votre rôle doit autoriser la page Fichiers ; un membre limité à un dossier ne reçoit que les résultats de son arborescence.
2. Utilisez le champ adapté : **Recherche de photos…**, **Recherche de vidéos…** ou **Recherche de documents…**. Après 300 millisecondes, la recherche compare une portion du nom sans tenir compte de la casse ; % et _ sont des caractères littéraux.
3. Choisissez le tri par date. Photos propose **Date de prise de vue · plus récent d’abord**, **Date de prise de vue · plus ancien d’abord** et **Date d’importation · la plus récente**. Vidéos et documents utilisent **Date de création** pour les deux premiers libellés.
4. Examinez les groupes mensuels et le total. La première requête charge au plus 60 éléments.
5. S’il reste des résultats, choisissez **En charger N de plus**. La commande charge au plus 60 éléments supplémentaires ; la fin est indiquée par **Liste complète : N photos.**, **Liste complète : N vidéos.** ou **Liste complète : N documents.**

<figure class="help-screenshot"><a href="/screenshots/search-files-results-2026-10-12.webp"><img src="/screenshots/search-files-results-2026-10-12.webp" alt="Liste de résultats dosya pour vérifier noms et compteurs après ouverture d’une bibliothèque Photos, Vidéos ou Documents fondée sur l’extension." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>Vérifiez les noms et le nombre d’éléments chargés par rapport au total avant d’ouvrir un élément de la bibliothèque choisie. <a href="/screenshots/search-files-results-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

Chaque ligne renvoyée a une extension du type choisi et relève des droits du membre. Les fichiers supprimés sont exclus. Sans le droit de masquer des fichiers, les membres ne reçoivent ni fichiers masqués ni descendants de dossiers masqués ; ceux qui gèrent les éléments masqués peuvent les voir. Un fichier doté de son propre verrou peut rester visible comme élément restreint. Les descendants d’un dossier entièrement verrouillé restent exclus jusqu’à ce que le membre possède un jeton de déverrouillage du dossier non expiré. La recherche ne porte que sur le nom : un texte correspondant dans un document ne le fait pas apparaître.

Choisir **Tout** quitte la bibliothèque et rétablit le dossier de l’URL. Le type et la recherche ne modifient aucune donnée : ils ne convertissent, ne déplacent ni ne réétiquettent les fichiers.

## Dépannage

- **La bibliothèque ne trouve rien.** Cherchez une portion du nom plus courte ou videz le champ.
- **Un format connu manque.** Comparez son extension finale aux listes ci-dessus : les autres extensions sont volontairement exclues.
- **Seule une partie du total apparaît.** Continuez avec **En charger N de plus** jusqu’au message de compte final.
- **Impossible de charger vos photos., Impossible de charger vos vidéos. ou Impossible de charger vos documents. s’affiche.** Lisez l’erreur et appuyez sur **Réessayer**.

## Guides associés

- [Rechercher des fichiers](/files/search-files)
- [Organiser les fichiers](/files/organize-files)
