---
{
  "articleId": "hc-select-multiple-files",
  "locale": "fr",
  "revision": 1,
  "title": "Sélectionner plusieurs fichiers sans erreur",
  "summary": "Sélectionnez fichiers et dossiers pour une action groupée. Vérifiez le périmètre de la page, les verrous et le nombre avant de déplacer, partager, télécharger ou supprimer.",
  "category": "files",
  "articleSlug": "select-multiple-files",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification du code local le 2026-10-14 dans apps/web/src/pages/files.tsx, apps/web/src/hooks/use-files-listing.ts, apps/web/src/lib/files-request.ts, apps/web/src/lib/library-request.ts, apps/web/src/lib/bulk-run.ts, apps/api/src/pages/api/files/index.ts et apps/api/src/pages/api/files/batch-delete.ts. Aucune action groupée en production n’a été exécutée.",
  "related": [
    "hc-organize-files",
    "hc-move-rename"
  ],
  "keywords": [
    "sélectionner plusieurs fichiers",
    "actions groupées sur les fichiers",
    "aide dosya",
    "stockage cloud",
    "gestion des fichiers"
  ],
  "sourceRevision": 6,
  "sourceHash": "4022a95e95ff7c79dfda6c46bbf874e0003f6e863c3f23d9bb404e9f603ea44c"
}
---
La sélection multiple dans Fichiers sur le web peut réunir fichiers et dossiers. Le badge compte les deux types. Chaque action groupée applique ses propres règles de droits et de combinaison.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/select-multiple-files-workflow-map-2026-10-14.webp" data-light-href="/screenshots/select-multiple-files-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/select-multiple-files-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/select-multiple-files-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/select-multiple-files-workflow-map-2026-10-14.webp" alt="Processus de sélection dans Fichiers sur le web : cases des lignes, cartes surlignées, nombre sélectionné et actions groupées selon les droits." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Construisez la sélection à partir des éléments visibles, comparez chaque surlignage au badge, puis choisissez seulement ensuite une action groupée. <a class="workflow-map-full" href="/screenshots/select-multiple-files-workflow-map-2026-10-14.webp" data-light-href="/screenshots/select-multiple-files-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/select-multiple-files-workflow-map-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Avant de commencer

- Ouvrez Fichiers sur le web dans le bon espace de travail, dossier, filtre ou groupe personnel.
- Utilisez des éléments sans importance pour apprendre à supprimer. Supprimer un dossier inclut tout son contenu. Une image Live Photo sélectionnée peut inclure sa vidéo associée.
- Un fichier en verrouillage complet ne peut être sélectionné avant déverrouillage. **Tout sélectionner** ignore les fichiers verrouillés sans jeton de déverrouillage, mais inclut les dossiers visibles.

## Étapes

1. Survolez une ligne de liste ou une carte de grille et cochez sa case. Ctrl-clic sous Windows/Linux ou Command-clic sous macOS inverse aussi sa sélection sans l’ouvrir.
2. Continuez jusqu’à ce que le badge **Sélection : N** corresponde aux fichiers et dossiers surlignés.
3. Pour remplacer la sélection par tous les éléments du résultat actuel, choisissez **Tout sélectionner** :
   - Dans une liste de dossier ou groupe, tous les dossiers visibles et la page de fichiers actuelle sont sélectionnés. Cette page contient au plus 100 fichiers par défaut.
   - Dans Photos, Vidéos ou Documents, seuls les éléments chargés par lots de 60 sont sélectionnés, pas les résultats futurs invisibles.
4. Décochez la case d’un élément pris par erreur. Utilisez **Effacer** pour vider toute la sélection de fichiers et dossiers.
5. Vérifiez l’action disponible :
   - **Télécharger en ZIP** exige le droit de télécharger.
   - **Partager** exige le droit de créer des liens de partage et accepte un dossier ou un ou plusieurs fichiers. L’action est désactivée pour un mélange fichiers/dossiers ou plusieurs dossiers.
   - **Déplacer** apparaît si le rôle peut importer des fichiers ou renommer des dossiers.
   - **Supprimer** suit le droit de supprimer ses propres fichiers ou tout fichier et ouvre une confirmation.
6. Ne lancez l’action qu’après vérification du badge, des types et de la destination ou de la confirmation de suppression.

<figure class="help-screenshot"><a href="/screenshots/organize-files-overview-2026-10-12.webp"><img src="/screenshots/organize-files-overview-2026-10-12.webp" alt="Vue Fichiers montrant la page visible couverte par Tout sélectionner dans les listes ordinaires de dossiers ou de groupes." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>La pagination et le chargement progressif des bibliothèques délimitent les lignes couvertes par Tout sélectionner. <a href="/screenshots/organize-files-overview-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

Chaque élément prévu est surligné une fois. Le badge affiche le nombre d’identifiants de fichiers et de dossiers sélectionnés. Aucune donnée cloud ne change avant le lancement d’une action groupée.

La sélection est propre à la vue. Changer de page, dossier, espace de travail, filtre, groupe, recherche ou tri de bibliothèque l’efface. Aucun identifiant masqué n’est ainsi reporté dans le nouveau résultat.

## Dépannage

**Un fichier verrouillé n’a pas été sélectionné.** Ouvrez-le et déverrouillez-le, puis revenez à la sélection. Celle-ci ignore volontairement un fichier en verrouillage complet non ouvert.

**Tout sélectionner n’a pas pris tout l’espace de travail.** Seules la page actuelle ou les lignes de bibliothèque déjà chargées sont couvertes. Ouvrez la page suivante ou chargez plus de résultats et traitez un autre lot vérifié.

**La notification de suppression annonce plus d’éléments que la vue Supprimé.** Le web compte tous les identifiants d’un lot de 20 comme supprimés si la réponse HTTP réussit, sans utiliser les nombres réels `deleted` et `folders_deleted`. L’API peut omettre sans message les fichiers masqués, absents, déjà supprimés ou exclus par un droit limité aux fichiers personnels. Elle peut aussi ignorer un dossier pour une raison de propriété, de verrou direct ou sur un ancêtre, d’autorisation de sous-arborescence, de masquage ou d’erreur interne de mise à la corbeille. Actualisez la source et **Supprimé**, puis vérifiez les identifiants restants avant de réessayer.

**L’action sur la sélection de fichiers de plusieurs propriétaires n’a réussi qu’en partie.** Avec `delete_own_files`, les fichiers d’autrui sont omis. Un dossier est ignoré si un descendant requis exige `delete_any_file`. Un fichier visible sélectionné ayant son propre verrou ou un ancêtre verrouillé fait en revanche refuser tout son lot HTTP. Répartissez les lignes restantes par propriétaire ou état de verrouillage et ne renvoyez que la sélection corrigée.

**Une autre action groupée signale des échecs.** Déplacement et restauration comptent les réussites et échecs par élément. Actualisez le dossier, comparez la notification aux lignes réelles et ne réessayez que les objets encore à la source.

## Guides associés

- [Organiser les fichiers](/files/organize-files)
- [Déplacer et renommer les fichiers](/files/move-and-rename)
