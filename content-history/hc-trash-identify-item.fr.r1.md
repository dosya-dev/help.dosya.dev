---
{
  "articleId": "hc-trash-identify-item",
  "locale": "fr",
  "revision": 1,
  "title": "Identifier le bon élément supprimé",
  "summary": "Identifiez une ligne supprimée par type, taille, heure de suppression, auteur de l’importation, origine et contexte du dossier avant restauration ou suppression définitive.",
  "category": "files",
  "articleSlug": "trash-identify-item",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification avec apps/web/src/pages/files.tsx, apps/api/src/pages/api/files/[id]/index.ts, apps/api/src/pages/api/folders/[id]/index.ts et apps/api/src/lib/files/purge.ts le 2026-10-14. Le comportement en production n’a pas été interrogé ; cette révision attend sa publication.",
  "related": [
    "hc-review-deleted-items",
    "hc-restore-deleted"
  ],
  "keywords": [
    "identifier un élément de la corbeille",
    "conservation et nettoyage des éléments supprimés",
    "aide dosya",
    "stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "413ea96e5029635e00a06fb790efa1a55156682621dfda28dba46debe1cd69ea"
}
---
Les éléments supprimés peuvent avoir des noms identiques. Utilisez les métadonnées actuelles et le contexte de racine de corbeille avant d’agir : la liste web n’a pas de champ dédié « chemin d’origine » pour chaque fichier supprimé.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/trash-identify-item-workflow-map-2026-10-14.webp" data-light-href="/screenshots/trash-identify-item-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/trash-identify-item-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/trash-identify-item-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/trash-identify-item-workflow-map-2026-10-14.webp" alt="Schéma en quatre étapes adapté au thème : ouvrir Supprimé, filtrer par nom, comparer les métadonnées visibles et sélectionner une ligne vérifiée." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Le processus d’identification repose sur les champs réellement affichés dans le tableau Supprimé actuel. <a class="workflow-map-full" href="/screenshots/trash-identify-item-workflow-map-2026-10-14.webp" data-light-href="/screenshots/trash-identify-item-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/trash-identify-item-workflow-map-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Étapes

1. Choisissez **Supprimé** sous Fichiers. Le tri actif ordonne les résultats ; la colonne obligatoire **Supprimé** affiche `deleted_at`, pas l’heure de modification habituelle.
2. Cherchez le nom et passez en liste. Utilisez **Colonnes** pour afficher Taille, Type, Extension, Importé par, Région, Origine, Version, Partages ou Commentaires selon les besoins.
3. Comparez d’abord l’horodatage **Supprimé** et la taille. Pour un dossier, comparez son nombre de fichiers ; ses descendants sont représentés par cette racine de corbeille.
4. Auteur de l’importation et Origine ne sont que des indices. Origine décrit le client d’entrée, pas l’ancien dossier ni une traçabilité complète.
5. Pour la photo d’une Live Photo, vérifiez la présence de la vidéo associée. Restaurer ou supprimer définitivement une seule ligne peut avoir des conséquences différentes sur la paire de celles d’une action sur les deux.
6. Sélectionnez uniquement si les métadonnées correspondent à l’élément attendu. Relisez **Sélection : N** avant **Restaurer** ou **Supprimer définitivement**.

<figure class="help-screenshot"><a href="/screenshots/deleted-items-2026-10-12.webp"><img src="/screenshots/deleted-items-2026-10-12.webp" alt="Tableau Supprimé avec Nom, Taille, Créé, Supprimé et Origine pour un dossier, un fichier ZIP et un fichier PNG." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>L’heure visible dans la colonne Supprimé, l’icône de type, la taille et l’origine aident à distinguer les entrées similaires de la corbeille. <a href="/screenshots/deleted-items-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

**Les métadonnées ne suffisent pas.** Restaurez le fichier incertain si cela est sans risque, examinez-le dans son dossier actif et supprimez-le à nouveau si nécessaire. Ne le supprimez pas définitivement sur la seule base d’un nom identique : cette action est irréversible.

## Résultat attendu

Une ligne de corbeille est vérifiée par type, taille, heure de suppression et métadonnées complémentaires, conformes à l’élément voulu, sans supposer que le tableau Supprimé affiche son chemin d’origine.

## Guides associés

- [Examiner les éléments supprimés](/files/review-deleted-items)
- [Restaurer le contenu vérifié sans risque](/files/restore-deleted)
