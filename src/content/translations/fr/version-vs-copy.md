---
{
  "articleId": "hc-version-vs-copy",
  "locale": "fr",
  "revision": 1,
  "title": "Distinguer une version d’une copie de fichier",
  "summary": "Distinguez une version d’une copie par l’ID de fichier, le dossier, l’historique indépendant, l’auteur de l’importation, l’origine et les modifications ultérieures.",
  "category": "files",
  "articleSlug": "version-vs-copy",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification dans apps/web/src/components/file-viewer.tsx, apps/web/src/pages/files.tsx, apps/api/src/pages/api/files/[id]/versions.ts, apps/api/src/pages/api/files/[id]/versions/restore.ts et apps/api/src/pages/api/files/[id]/copy.ts le 14/10/2026. Comportement en production non interrogé ; révision en attente de publication.",
  "related": [
    "hc-version-history",
    "hc-file-details"
  ],
  "keywords": [
    "version ou copie",
    "opérations d’historique des versions",
    "aide dosya",
    "stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "b3f582020f461e83d34c8138e231ecd02a7bdfb0261c761f0d78afa18bf1f10f"
}
---
Une version appartient à un ID de fichier et à un historique Versions. **Copier** crée un autre enregistrement avec son propre ID et son historique futur, même si les deux ont initialement les mêmes octets et noms.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/version-vs-copy-workflow-map-2026-10-14.webp" data-light-href="/screenshots/version-vs-copy-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/version-vs-copy-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/version-vs-copy-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/version-vs-copy-workflow-map-2026-10-14.webp" alt="Carte en quatre étapes adaptée au thème : repérer deux enregistrements de même nom, comparer leurs détails et historiques de versions, puis identifier la copie." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>La carte s’appuie sur l’identité durable de l’enregistrement, pas seulement sur le nom du fichier. <a class="workflow-map-full" href="/screenshots/version-vs-copy-workflow-map-2026-10-14.webp" data-light-href="/screenshots/version-vs-copy-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/version-vs-copy-workflow-map-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Étapes

1. Repérez les deux enregistrements candidats. Notez leur dossier ou groupe et ouvrez-les séparément pour éviter qu’un nom répété ne fausse la recherche.
2. Comparez les ID de fichier dans l’URL ou les informations. Des ID distincts prouvent des enregistrements séparés ; les lignes de version ne changent jamais l’ID du fichier parent.
3. Ouvrez **Versions** pour chacun. Un remplacement importé ajoute une version à un historique ; une copie démarre et évolue indépendamment.
4. Comparez **Créé**, **Modifié**, **Importé par** et **Origine** pour compléter les preuves. Copier conserve en interne les horodatages source et le hachage du contenu, mais enregistre le client et l’auteur de la copie sur le nouvel enregistrement.
5. Ne faites un test sans risque qu’au besoin : importez un remplacement minuscule dans la copie jetable identifiée, puis confirmez que seul le nombre indiqué dans Versions pour cette copie change.
6. Retirez l’enregistrement de test ou restaurez ses anciens octets après identification. Ne supprimez définitivement aucun des deux candidats tant que son ID et son historique ne sont pas clairs.

<figure class="help-screenshot"><a href="/screenshots/file-versions-2026-10-10.webp"><img src="/screenshots/file-versions-2026-10-10.webp" alt="Panneau Versions d’un seul ID de fichier : historique unique de trois lignes, de v1 à v3 Dernière." width="400" height="560" loading="lazy" decoding="async" /></a><figcaption>Chaque ligne de ce panneau appartient à un seul enregistrement de fichier ; une copie a un autre panneau et un autre ID. <a href="/screenshots/file-versions-2026-10-10.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

**Déplacer est encore différent.** Cela change uniquement la référence de dossier du même fichier : son ID et son historique sont conservés. Copier crée un autre enregistrement ; Importer une nouvelle version ajoute des octets à l’enregistrement existant.

## Résultat attendu

Les ID et historiques de versions permettent d’identifier l’enregistrement qui poursuit l’historique original et la copie indépendante, sans se fier à des noms ou octets identiques.

## Guides associés

- [Examiner l’historique complet d’un fichier](/files/version-history)
- [Lire les détails d’identité et d’emplacement](/files/file-details)
