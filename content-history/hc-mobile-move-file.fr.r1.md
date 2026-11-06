---
{
  "articleId": "hc-mobile-move-file",
  "locale": "fr",
  "revision": 1,
  "title": "Déplacer un fichier sur mobile",
  "summary": "Déplacez un fichier cloud vers un dossier visible du même espace, traitez les refus de périmètre, verrou ou conflit et vérifiez que seules les métadonnées changent.",
  "category": "files",
  "articleSlug": "mobile-move-file",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Vérifié localement dans apps/mobile/app/pick-destination.tsx, src/files/FileActionsSheet.tsx, mutations.ts, mutationHooks.ts, apps/api/src/pages/api/files/[id]/move.ts et les tests de contrôle. Guide révisé en attente de publication en production.",
  "related": [
    "hc-mobile-browse",
    "hc-mobile-permissions"
  ],
  "keywords": [
    "déplacer un fichier sur mobile",
    "actions sur fichiers mobiles",
    "déplacer un fichier cloud",
    "stockage cloud",
    "sauvegarde de fichiers"
  ],
  "sourceRevision": 6,
  "sourceHash": "f20737d1b506147608771fee977aec1bd3b829ed443a8eb264d079b0ab65befe"
}
---
Déplacer change le dossier d’un fichier stocké dans son espace actuel. Seules les métadonnées cloud changent, sans téléchargement ni duplication des octets. Le sélecteur mobile ne transfère pas vers un autre espace de travail.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-move-file-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-move-file-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-move-file-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-move-file-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-move-file-workflow-map-2026-10-14.webp" alt="Déplacement de fichier mobile : actions de la source, navigation limitée aux dossiers et contrôle serveur de la destination." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Parcourez les dossiers de l’espace actuel, choisissez celui affiché et laissez l’API valider source et destination. <a class="workflow-map-full" href="/screenshots/mobile-move-file-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-move-file-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-move-file-workflow-map-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Étapes

1. Ouvrez **Fichiers**, choisissez le bon espace et repérez l’objet.
2. Ouvrez ses actions et touchez **Déplacer**. L’action apparaît si les droits chargés du rôle incluent `upload_files` ; l’API revérifie à l’envoi.
3. Dans **Déplacer vers…**, descendez en touchant les dossiers. Seuls les sous-dossiers sont listés, triés par nom. **Aucun sous-dossier** signifie qu’aucun enfant visible n’existe, mais le dossier courant reste sélectionnable.
4. Touchez **Déplacer ici** pour utiliser le dossier affiché. Au premier niveau, c’est la racine de l’espace.
5. Attendez **Déplacé**. Le sélecteur se ferme et les requêtes de fichiers s’actualisent. Ouvrez la destination et confirmez l’absence dans l’ancien dossier.

Le sélecteur de destination reste dans l’espace actif. Un membre restreint ne peut parcourir les dossiers et déplacer les fichiers que dans son dossier racine autorisé. Choisir la racine globale hors périmètre produit **You cannot move a file outside the folder you're confined to** ; une source hors périmètre renvoie **This file is outside the folder you're confined to**.

Autres refus exacts indiquant le contrôle en échec :

- **You don't have permission to move files** : le rôle n’a pas `upload_files`.
- **This file is locked and cannot be moved** protège une source verrouillée.
- **This file is inside a locked folder. Unlock the folder to move it.** concerne un dossier parent verrouillé.
- **Target folder not found** indique une destination absente ou masquée.
- **Target folder is locked** interdit d’y écrire.
- **File is already in this folder** refuse une opération sans changement.
- **A file with this name already exists in the target folder** bloque un conflit ; le mobile ne renomme pas automatiquement le fichier déplacé.

Un verrou de sauvegarde WordPress actif peut aussi refuser source ou destination, avec l’heure UTC de fin de protection. Le message vient du serveur, le sélecteur reste ouvert et aucun déplacement partiel n’est validé.

L’API modifie la référence de dossier, invalide listes source/destination et instantanés de synchronisation, puis consigne `file_moved`. ID, octets et historique de versions restent identiques. L’état cloud partagé change immédiatement, sans bouton d’annulation dédié. Déplacez manuellement le fichier en sens inverse si nécessaire.

<figure class="help-screenshot"><a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp"><img src="/screenshots/app-choice-mobile-availability-2026-10-12.webp" alt="Cartes de téléchargement iPhone et Android pour le sélecteur natif de destination de fichier cloud." width="900" height="766" loading="lazy" decoding="async" /></a><figcaption>Utilisez le client mobile actuel pour accéder au sélecteur **Déplacer vers…** limité aux dossiers décrit plus haut. <a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

Après actualisation, l’objet existant apparaît une fois dans le dossier choisi et disparaît de la source. Aucune copie sur l’appareil ; l’espace de stockage utilisé ne devrait pas augmenter du seul fait du déplacement.

Si l’erreur persiste, corrigez rôle, périmètre, verrou, destination ou conflit indiqué avant reprise. Changer l’en-tête d’espace change Fichiers, sans transformer Déplacer en transfert entre espaces.

## Guides associés

- [Trouver les fichiers stockés depuis un mobile](/files/mobile-browse-files)
- [Comprendre les contrôles d’accès mobiles](/account/mobile-permissions)
