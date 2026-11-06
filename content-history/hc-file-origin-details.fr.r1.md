---
{
  "articleId": "hc-file-origin-details",
  "locale": "fr",
  "revision": 1,
  "title": "Vérifier l’origine d’un fichier",
  "summary": "Interprétez Origine, l’auteur de l’importation, les dates, la région, la source d’importation et le compte, ainsi que le changement d’événement de création après une copie.",
  "category": "files",
  "articleSlug": "file-origin-details",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification avec apps/web/src/components/file-viewer.tsx, apps/web/src/components/file-detail-panel.tsx, apps/web/src/lib/helpers.ts, apps/web/src/lib/file-columns.tsx et apps/api/src/pages/api/files/[id]/copy.ts le 2026-10-14. Les métadonnées en production n’ont pas été interrogées.",
  "related": [
    "hc-preview-files",
    "hc-organize-files"
  ],
  "keywords": [
    "détails de l’origine du fichier",
    "détails et copie de fichiers",
    "aide dosya",
    "stockage cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "31776e56b0e98004fb403afc877a2092603a8addd9ad48a00828af17170689f0"
}
---
**Origine** identifie le client ou protocole ayant créé la fiche actuelle du fichier. Cette métadonnée aide à comprendre son entrée, mais n’est ni une chaîne de traçabilité permanente ni son ancien dossier.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/file-origin-details-workflow-map-2026-10-14.webp" data-light-href="/screenshots/file-origin-details-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/file-origin-details-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/file-origin-details-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/file-origin-details-workflow-map-2026-10-14.webp" alt="Schéma clair et sombre en quatre étapes : ouvrir les Détails du fichier, examiner source, auteur de l’importation et création, puis vérifier que l’origine correspond au mode d’entrée attendu." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Le schéma adapté au thème montre les métadonnées permettant de comprendre comment un fichier est entré dans dosya. <a class="workflow-map-full" href="/screenshots/file-origin-details-workflow-map-2026-10-14.webp" data-light-href="/screenshots/file-origin-details-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/file-origin-details-workflow-map-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

**Libellés disponibles.** L’onglet **Détails** de la visionneuse affiche toujours **Taille**, **Type**, **Région**, **Importé par**, **Créé** et **Modifié**. **Origine** apparaît seulement si une valeur est stockée, et **Synchronisé** uniquement pour un fichier synchronisé. Le panneau de détails Fichiers peut aussi afficher **Client** et **Compte** pour une importation. **Voir les détails** inclut l’emplacement et la version, mais pas le champ Origine général.

## Étapes

1. Ouvrez l’aperçu et choisissez **Détails**. Vérifiez le nom et l’identifiant du fichier pour éviter une copie homonyme.
2. Lisez **Origine**, si présent, avec **Importé par**, **Créé** et **Modifié**. dosya traduit les valeurs stockées par **Web**, **Application de bureau**, **Mobile**, **CLI**, **WebDAV**, **S3**, **FTP** ou **Import**. L’aperçu omet la ligne sans origine stockée. Une valeur inconnue non vide affiche `-`, comme une valeur absente ou inconnue dans la colonne Origine de Fichiers.
3. Pour un élément importé, ouvrez les détails Fichiers et comparez **Client** et **Compte**. Ces champs identifient la connexion d’importation, distincte du libellé d’origine général.
4. Comparez **Région** et **Synchronisé** uniquement pour ce qu’ils indiquent. Ils ne révèlent ni l’ancien dossier ni la personne ayant créé les octets hors de dosya.
5. Si l’élément a été copié, la copie indique le client de copie comme Origine et l’auteur de la copie comme auteur de l’importation, même si les dates d’origine et l’empreinte du contenu ont pu être conservées en interne.

<figure class="help-screenshot"><a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="Campaign overview.png dans la visionneuse, avec Détails : taille, type, région, auteur de l’importation, création, modification et Origine : Web." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>La capture montre le panneau de métadonnées exact pour interpréter l’origine d’entrée d’un fichier et les détails de sa fiche actuelle. <a href="/screenshots/preview-supported-image-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

**Ne déduisez pas de provenance non établie.** Origine ne nomme pas l’expéditeur d’un partage, ne prouve pas la propriété du contenu, ne conserve pas chaque étape de transfert et ne retrace pas les déplacements. Déplacer un fichier change uniquement sa référence de dossier et conserve l’origine ; le copier crée une fiche et donc un nouvel événement d’entrée.

**Le champ est absent ou affiche un tiret.** Une ligne absente dans l’aperçu signifie qu’aucune origine n’est stockée. Dans le tableau Fichiers, un tiret peut indiquer une valeur absente ou inconnue des libellés actuels. Pour approfondir, utilisez **Client** et **Compte** de l’importation, l’auteur de l’importation, les horodatages, les preuves d’audit ou les journaux du client d’origine.

## Résultat attendu

Identifiez la catégorie de client prise en charge ayant créé la fiche et distinguez-la de l’auteur de l’importation, de la connexion d’importation, de la région de stockage, de la synchronisation et de l’historique des dossiers.

## Guides associés

- [Ouvrir l’aperçu pour examiner les détails complets du fichier](/files/preview-files)
- [Organiser un fichier sans changer son origine](/files/organize-files)
