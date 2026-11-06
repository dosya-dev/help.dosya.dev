---
{
  "articleId": "hc-trash-verify-storage-release",
  "locale": "fr",
  "revision": 1,
  "title": "Vérifier le stockage après une suppression définitive",
  "summary": "Vérifiez que la corbeille occupe du quota, purgez définitivement un élément connu, laissez le cache de quota de 60 secondes s’invalider et vérifiez les octets libérés.",
  "category": "files",
  "articleSlug": "trash-verify-storage-release",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification avec apps/web/src/pages/files.tsx, apps/api/src/pages/api/files/[id]/index.ts, apps/api/src/pages/api/folders/[id]/index.ts et apps/api/src/lib/files/purge.ts le 2026-10-14. Le comportement en production n’a pas été interrogé ; cette révision attend sa publication.",
  "related": [
    "hc-review-deleted-items",
    "hc-restore-deleted"
  ],
  "keywords": [
    "vérifier le stockage libéré par la corbeille",
    "conservation et nettoyage des éléments supprimés",
    "aide dosya",
    "stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "9902e4d11586814e0eae042456f9c9bc58e83534eec3de3c25b428293cdbcbc1"
}
---
Placer du contenu dans Supprimé ne réduit pas `storage_used_bytes`. Seule une purge définitive terminée retire les octets de fichiers conservés et réduit le compteur de l’espace de travail.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/trash-verify-storage-release-workflow-map-2026-10-14.webp" data-light-href="/screenshots/trash-verify-storage-release-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/trash-verify-storage-release-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/trash-verify-storage-release-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/trash-verify-storage-release-workflow-map-2026-10-14.webp" alt="Schéma adapté au thème en quatre étapes : noter le stockage, supprimer définitivement un élément connu, attendre la fin et vérifier le quota libéré." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>La vérification du stockage commence avant l’opération irréversible et tient compte du quota affiché en cache. <a class="workflow-map-full" href="/screenshots/trash-verify-storage-release-workflow-map-2026-10-14.webp" data-light-href="/screenshots/trash-verify-storage-release-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/trash-verify-storage-release-workflow-map-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Étapes

1. Notez le stockage utilisé de l’espace et la taille exacte en octets d’un fichier supprimé dont vous n’avez plus besoin. La taille affichée d’un dossier peut cumuler de nombreux descendants : un seul fichier facilite la vérification.
2. Vérifiez que l’élément est déjà dans **Supprimé**. La bannière indique : **Les éléments de la corbeille occupent toujours de l’espace de stockage. Supprimez-les définitivement pour libérer de l’espace.**
3. Choisissez **Supprimer définitivement**, lisez l’avertissement sur l’irréversibilité et confirmez. Ne testez pas sur l’unique copie d’un contenu nécessaire.
4. Attendez la notification de réussite ou de résultat partiel. Un gros dossier peut donner une progression acceptée mais inachevée ; tous les passages doivent finir pour retirer tous ses octets.
5. Rechargez l’affichage du stockage après la purge terminée. Le serveur invalide le cache de quota de l’espace ; sinon, ses valeurs durent 60 secondes.
6. Évaluez le nouveau chiffre en tenant compte des importations, restaurations, changements de versions et purges simultanées pendant le test. Utilisez les octets exacts de l’élément si le chiffre arrondi de l’interface ne varie pas visiblement.

<figure class="help-screenshot"><a href="/screenshots/deleted-items-2026-10-12.webp"><img src="/screenshots/deleted-items-2026-10-12.webp" alt="Page des éléments supprimés : l’avertissement explique que la corbeille occupe du stockage et qu’une suppression définitive est requise pour libérer de l’espace." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>La bannière du produit énonce la règle de quota testée ici. <a href="/screenshots/deleted-items-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

**Les versions comptent dans le stockage.** La purge définitive retire la ligne du fichier et tous ses objets de versions stockés. Le volume libéré peut donc dépasser la taille affichée de la version actuelle. Une purge de dossier en échec ou annulée peut avoir déjà libéré des octets et laissé le reste dans la corbeille.

## Résultat attendu

Après purge définitive complète et actualisation de l’affichage, le stockage comptabilisé n’inclut plus le fichier purgé ni ses versions. La suppression réversible seule ne le diminue pas ; un dossier partiellement traité libère uniquement les données réellement retirées.

## Guides associés

- [Examiner ce qui reste dans Supprimé](/files/review-deleted-items)
- [Restaurer le contenu plutôt que libérer son stockage](/files/restore-deleted)
