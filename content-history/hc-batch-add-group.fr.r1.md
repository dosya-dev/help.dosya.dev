---
{
  "articleId": "hc-batch-add-group",
  "locale": "fr",
  "revision": 1,
  "title": "Ajouter plusieurs fichiers à un groupe",
  "summary": "Ajoutez plusieurs fichiers à un groupe dosya, un par un, en tenant compte des doublons, des droits d’accès, des restrictions à un dossier et de l’absence d’action groupée.",
  "category": "files",
  "articleSlug": "batch-add-group",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification locale avec apps/web/src/pages/files.tsx, apps/mobile/src/groups/AddToGroupSheet.tsx, apps/api/src/pages/api/groups/[id].ts et apps/api/src/pages/api/groups/index.ts. Les mises à jour de groupes en production n’ont pas été testées à nouveau.",
  "related": [
    "hc-organize-files",
    "hc-move-rename"
  ],
  "keywords": [
    "ajouter plusieurs fichiers à un groupe",
    "actions groupées sur les fichiers",
    "aide dosya",
    "stockage cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "edf204b1deedbe58097288b121c03bc1b8f04eb95742cf76b2358f0d76b50d52"
}
---
dosya n’a pas de commande groupée **Ajouter au groupe**. Les parcours web et mobile envoient un seul `file_id` ou `folder_id` par requête : chaque fichier doit donc être ajouté séparément.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/batch-add-group-workflow-map-2026-10-14.webp" data-light-href="/screenshots/batch-add-group-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/batch-add-group-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/batch-add-group-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/batch-add-group-workflow-map-2026-10-14.webp" alt="Processus d’ajout à un groupe : ouvrez le dialogue d’un élément, choisissez le groupe, attendez la réussite, répétez pour chaque élément et vérifiez chaque appartenance dans la barre latérale." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Processus d’ajout à un groupe : ouvrez le dialogue Ajouter au groupe d’un élément, choisissez le groupe, attendez la réussite, répétez pour chaque élément et vérifiez chaque appartenance dans la barre latérale. <a class="workflow-map-full" href="/screenshots/batch-add-group-workflow-map-2026-10-14.webp" data-light-href="/screenshots/batch-add-group-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/batch-add-group-workflow-map-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

### Avant de commencer

- Créez le groupe de destination dans le même espace de travail. Son nom peut contenir au plus 100 caractères.
- Vous devez être membre de l’espace de travail, voir l’élément visé et posséder le groupe propre à votre utilisateur. Un accès limité à un dossier restreint les cibles à son arborescence.
- L’ajout modifie uniquement les métadonnées d’organisation : il ne déplace, copie, renomme, partage ni supprime l’objet cloud.

## Étapes

1. Dans **Fichiers** sur le web, ouvrez le menu contextuel du premier élément et choisissez **Ajouter au groupe**. Sélectionner plusieurs lignes ne donne pas accès à une action groupée.
2. Dans le dialogue **Ajouter au groupe**, vérifiez la ligne **Choisir un groupe pour name**, puis choisissez le groupe voulu.
3. Attendez **Ajouté au groupe** et le détail **Le fichier a été ajouté à group-name.**
4. Répétez pour chaque autre fichier vérifié. Gardez une liste de contrôle : chaque requête réussit ou échoue indépendamment.
5. Ouvrez le groupe dans la barre latérale et comparez ses membres à la liste. Actualisez avant de réessayer un ajout dont le résultat est incertain.
6. Sur mobile, ouvrez la fiche d’un seul élément, utilisez **Ajouter name au groupe** et choisissez un groupe existant ou **Créer un groupe** ; la cible reste unique.

<figure class="help-screenshot"><a href="/screenshots/organize-files-overview-2026-10-12.webp"><img src="/screenshots/organize-files-overview-2026-10-12.webp" alt="Liste Fichiers de dosya pour Acme Studio, avec la barre latérale Groupes et le groupe Q4 Launch contenant deux membres." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>Le groupe **Q4 Launch** visible et ses deux éléments dans la barre latérale permettent de vérifier chaque ajout effectué séparément. <a href="/screenshots/organize-files-overview-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

### Erreurs et résultats partiels

Si aucun groupe n’existe, le web affiche **Aucun groupe** et **Aucun groupe pour le moment. Créez-en un dans la barre latérale.** Si leur chargement est impossible, il affiche **Une erreur s’est produite.** et **Impossible de charger vos groupes.** Un ajout impossible affiche **Impossible d’ajouter le fichier au groupe.** L’API renvoie `File already in this group` avec le statut 409 en cas de doublon, mais le web peut afficher une notification générique.

Chaque fichier a sa requête : une interruption peut laisser l’ensemble partiellement traité. Les ajouts réussis sont conservés ; vérifiez le groupe et reprenez uniquement les éléments manquants. Retirer ensuite un élément du groupe modifie la liste, pas le fichier stocké.

## Résultat attendu

Le groupe choisi contient chaque fichier ajouté par une requête réussie, sans doublon d’appartenance. Tous les éléments d’origine restent dans leurs dossiers, avec les mêmes octets et droits d’accès.

## Guides associés

- [Organiser les fichiers](/files/organize-files)
- [Sélectionner plusieurs fichiers](/files/select-multiple-files)
