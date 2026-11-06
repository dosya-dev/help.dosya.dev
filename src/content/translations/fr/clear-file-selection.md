---
{
  "articleId": "hc-clear-file-selection",
  "locale": "fr",
  "revision": 1,
  "title": "Effacer une sélection de plusieurs fichiers",
  "summary": "Videz la sélection de fichiers et dossiers depuis la barre groupée de Fichiers. Comprenez les réinitialisations automatiques et évitez d’agir sur des éléments périmés.",
  "category": "files",
  "articleSlug": "clear-file-selection",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Code source vérifié localement le 2026-10-14 dans apps/web/src/pages/files.tsx, apps/web/src/hooks/use-files-listing.ts, apps/web/src/lib/files-request.ts et apps/web/src/lib/library-request.ts. Le processus de sélection n’a pas été testé sur la page Fichiers en production.",
  "related": [
    "hc-organize-files",
    "hc-move-rename"
  ],
  "keywords": [
    "effacer la sélection de fichiers",
    "actions groupées sur les fichiers",
    "aide dosya",
    "stockage cloud",
    "gestion des fichiers"
  ],
  "sourceRevision": 6,
  "sourceHash": "2096885fd11a1cba87f47c0703f116210778ac6ad14a475b1497f28ac8c4f9cc"
}
---
La page web Fichiers conserve en mémoire côté client les identifiants des fichiers et dossiers sélectionnés. **Effacer** vide les deux ensembles sans appel API. Aucun objet stocké ni traitement serveur ne change.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/clear-file-selection-workflow-map-2026-10-14.webp" data-light-href="/screenshots/clear-file-selection-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/clear-file-selection-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/clear-file-selection-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/clear-file-selection-workflow-map-2026-10-14.webp" alt="Barre groupée de Fichiers avec badge de sélection et bouton d’effacement de tous les surlignages de fichiers et dossiers." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Utilisez Effacer dans la barre d’actions groupées, puis vérifiez la disparition du badge et de tous les surlignages de sélection. <a class="workflow-map-full" href="/screenshots/clear-file-selection-workflow-map-2026-10-14.webp" data-light-href="/screenshots/clear-file-selection-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/clear-file-selection-workflow-map-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Avant de commencer

- Utilisez Fichiers dans le navigateur. La barre décrite est une commande web.
- Vérifiez le badge, par exemple **Sélection : 3**, avant d’effacer pour contrôler la réinitialisation complète.
- Si une confirmation de suppression ou d’une autre opération est ouverte, annulez-la d’abord. Effacer la sélection n’annule pas une requête déjà lancée.

## Étapes

1. Repérez les lignes ou cartes surlignées. Dossiers et fichiers comptent dans le même total.
2. Dans la barre d’actions groupées, choisissez **Effacer** à côté de **Tout sélectionner**.
3. Attendez l’animation de fermeture de 140 ms, ou son équivalent immédiat si les animations sont réduites.
4. Vérifiez que le badge disparaît et que cases, contours et lignes surlignées reviennent à leur état normal.
5. Commencez la sélection suivante à zéro.

Changer d’espace de travail, dossier, filtre, groupe, recherche, tri, page de liste ordinaire, type de bibliothèque ou tri de bibliothèque efface aussi la sélection. Une actualisation en arrière-plan ne vide pas une sélection en cours simplement parce que les lignes ont changé.

<figure class="help-screenshot"><a href="/screenshots/organize-files-overview-2026-10-12.webp"><img src="/screenshots/organize-files-overview-2026-10-12.webp" alt="Vue Fichiers permettant de vérifier qu’aucune carte ni ligne de fichier ou dossier ne reste marquée après l’effacement." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>Une sélection vide laisse la vue Fichiers inchangée et rend la barre d’actions groupées inactive. <a href="/screenshots/organize-files-overview-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

Le nombre d’éléments sélectionnés devient zéro, la barre groupée est inactive et repliée, et aucune route d’action groupée ne reçoit de requête. Fichiers, dossiers, favoris, groupes, versions et totaux de stockage restent inchangés.

Aucune annulation n’est enregistrée : l’effacement réinitialise seulement l’interface locale. Resélectionnez les éléments voulus en cas d’erreur.

## Dépannage

**Effacer n’est pas visible.** La barre apparaît après une première sélection par case ou clic avec touche de modification. Si rien n’est surligné, il ne reste rien à effacer.

**L’ancien nombre apparaît pendant la fermeture.** Le composant garde volontairement le dernier nombre pendant les 140 ms de fermeture pour ne pas afficher brièvement zéro. La barre n’est plus cliquable dès que la sélection est vide.

**Une action groupée a continué.** Effacer n’annule aucune opération déjà lancée : déplacement, suppression, restauration ou travail d’archivage. Lisez la notification de résultat et actualisez le dossier concerné.

## Guides associés

- [Organiser les fichiers](/files/organize-files)
- [Déplacer et renommer les fichiers](/files/move-and-rename)
