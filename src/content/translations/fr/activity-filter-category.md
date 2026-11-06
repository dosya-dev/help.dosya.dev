---
{
  "articleId": "hc-activity-filter-category",
  "locale": "fr",
  "revision": 1,
  "title": "Filtrer l’activité par catégorie",
  "summary": "Choisissez des catégories d’activité, découvrez leurs événements et vérifiez le total correspondant ainsi que la première page réaffichée après chaque changement.",
  "category": "workspaces",
  "articleSlug": "activity-filter-category",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification le 14/10/2026 de l’interface web d’activité, du catalogue partagé, des filtres et pages API, des droits et tests d’activité dans apps/web/src/pages/activity.tsx, packages/shared/src/activity/catalog.ts, apps/api/src/pages/api/activity.ts, apps/api/src/lib/paging.ts et apps/api/src/pages/api/activity.*.unit.test.ts. Aucune vérification en production.",
  "related": [
    "hc-workspace-activity",
    "hc-workspace-roles",
    "hc-activity-filter-action",
    "hc-activity-filter-member"
  ],
  "keywords": [
    "filtrer le journal d’audit par catégorie",
    "catégories d’audit d’espace de travail",
    "événements d’activité des fichiers",
    "catégorie d’activité dosya"
  ],
  "sourceRevision": 5,
  "sourceHash": "e629197f0c8c67d3282318e85aa4cb05eb6fbc636d5d1aab93bede62c3232a13"
}
---
Utilisez **Catégorie** si vous connaissez la partie de l’espace concernée sans connaître le nom exact de l’événement. L’application web peut afficher plusieurs catégories et les combiner avec **Membre** ou **Action**.

<figure class="help-screenshot"><a href="/screenshots/activity-filter-category-help-workflow-2026-10-14.webp"><img src="/screenshots/activity-filter-category-help-workflow-2026-10-14.webp" alt="Schéma en quatre étapes : filtrer le journal d’activité dosya par catégorie, vérifier le total filtré et revenir à la première page de résultats." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Processus de filtrage par catégorie : ouvrez **Toutes les catégories**, puis vérifiez la liste d’événements actualisée et le numéro de page. <a href="/screenshots/activity-filter-category-help-workflow-2026-10-14.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Contenu des catégories

Le menu **Catégorie** propose actuellement six groupes :

- **Fichiers** couvre importations, téléchargements, versions, suppression et restauration, renommage, déplacement, copie, verrouillage et visibilité des fichiers.
- **Dossiers** regroupe création, renommage, déplacement et suppression de dossiers.
- **Partage** inclut partages de fichiers/dossiers, liens révoqués et création ou révocation de demandes de fichiers, et importations via ces demandes.
- **Membres** contient invitations, arrivées, retraits, départs, invitations révoquées, transferts de propriété, changements de rôle et d’accès aux dossiers.
- **Espace** couvre création ou mise à jour d’espace, réglages modifiés, rôles mis à jour ou supprimés.
- **Commentaires** limite le fil aux commentaires ajoutés ou supprimés.

Ces groupes couvrent les ID d’action du catalogue d’activité dosya. Un événement dont l’ID plus récent n’appartient encore à aucun groupe peut figurer dans le fil sans filtre, mais pas dans une sélection de catégories.

La page exige **Voir le journal d’activité**. Un membre limité à un dossier ne peut ouvrir ce journal global, même si son rôle accorde ce droit. La route ne vérifie pas le forfait : l’accès dépend du périmètre du membre et des droits de rôle. Le filtre de catégorie ne fait que lire l’audit, sans modifier, annuler ni supprimer un élément de l’espace de travail.

## Étapes

1. Dans l’application web, choisissez l’espace actif à examiner.
2. Sur **Tableau de bord**, trouvez la carte **Activité** et choisissez **Tout**. Vous pouvez aussi chercher `Activity` en haut et ouvrir le résultat **Activité**.
3. Vérifiez le titre **Journal d’activité** et notez le total dessous.
4. Ouvrez **Catégorie**, dont la valeur sans filtre est **Toutes les catégories**.
5. Cochez une ou plusieurs catégories. Chaque case déclenche immédiatement une nouvelle requête : aucun bouton **Valider** distinct.
6. Relisez le total. dosya ajoute **(après filtrage)** et revient à la **Page 1** à chaque changement de catégorie.
7. Ajoutez au besoin **Membre** ou **Action**. Plusieurs catégories acceptent tout événement de l’une d’elles ; les autres menus imposent aussi leurs conditions. Par exemple, **Fichiers** avec le membre Ada désigne les événements de fichiers attribués à Ada.

Changer de catégories efface tous les choix **Action**, car la liste d’actions est reconstruite à partir des groupes choisis. Sélectionnez les catégories d’abord pour utiliser les deux menus.

<figure class="help-screenshot"><a href="/screenshots/workspace-activity-log-2026-10-12.webp"><img src="/screenshots/workspace-activity-log-2026-10-12.webp" alt="Journal d’activité web dosya : menus Catégorie, Membre et Action au-dessus des événements de l’espace, du plus récent au plus ancien, et pagination." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Le journal web place **Toutes les catégories** près des autres filtres et affiche le total au-dessus des pages de 30 lignes. <a href="/screenshots/workspace-activity-log-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

L’en-tête compte les événements correspondant à tous les filtres, puis indique **(après filtrage)**. Les événements restent classés du plus récent au plus ancien. Au-delà de 30 lignes, **Page 1 sur N** s’affiche avec les boutons suivant et précédent.

## Si le résultat semble incorrect

**Une catégorie ne donne aucune ligne.** La page indique **Aucune activité trouvée** et **Essayez de modifier vos filtres**. Retirez une condition **Membre** ou **Action**, ou choisissez **Réinitialiser** pour rétablir l’état `All` des trois menus.

**L’action voulue manque après le choix d’une catégorie.** Ouvrez **Catégorie** et ajoutez son groupe, ou décochez toutes les catégories pour que **Action** propose tous les types du catalogue.

**L’activité est indisponible.** Une fois le contrôle des droits terminé, la page affiche **Vous n’avez pas accès à cette page.** Demandez à un propriétaire ou administrateur d’accorder **Voir le journal d’activité**. L’accès limité à un dossier ne peut être élargi ici.

**La requête échoue au lieu de renvoyer zéro événement.** La carte indique **Impossible de charger le journal d’activité.** et propose **Réessayer**. Vérifiez la connexion, puis réessayez. Une requête réussie sans résultat utilise l’état distinct **Aucune activité trouvée**.

## Guides associés

- [Lire les champs et limites de confidentialité des événements](/workspaces/activity)
- [Comprendre les droits des rôles](/workspaces/roles)
- [Filtrer le journal par actions exactes](/workspaces/activity-filter-action)
- [Examiner les événements de certains membres](/workspaces/activity-filter-member)
