---
{
  "articleId": "hc-mobile-rename-file",
  "locale": "fr",
  "revision": 1,
  "title": "Renommer un fichier sur mobile",
  "summary": "Renommez un fichier cloud selon les règles mobiles, comprenez les refus de rôle ou de verrou et vérifiez que le même objet garde contenu et dossier.",
  "category": "files",
  "articleSlug": "mobile-rename-file",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Vérifié localement dans le code source apps/mobile/src/files/FileActionsSheet.tsx, mutations.ts, mutationHooks.ts, packages/shared/src/validation/policy.ts, apps/api/src/pages/api/files/[id]/rename.ts et les tests de route. Révision 6 non publiée en production.",
  "related": [
    "hc-mobile-browse",
    "hc-mobile-permissions"
  ],
  "keywords": [
    "renommer un fichier sur mobile",
    "actions sur fichiers mobiles",
    "renommer un fichier cloud",
    "stockage cloud",
    "sauvegarde de fichiers"
  ],
  "sourceRevision": 6,
  "sourceHash": "9aaef4f4b7f40712746b2094cc548eb81ce4f1e606b654ad415792b9a6012d9e"
}
---
Renommer change le nom stocké du fichier cloud dans son dossier, sans changer son identité ni son contenu. Cela ne renomme pas l’original distinct de la photothèque du téléphone.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-rename-file-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-rename-file-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-rename-file-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-rename-file-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-rename-file-workflow-map-2026-10-14.webp" alt="Renommage mobile : actions du fichier, validation du nom, droits contrôlés côté serveur et confirmation du dossier actualisé." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Ouvrez les actions de l’objet cloud, envoyez un nom valide et unique, puis vérifiez le même objet après actualisation. <a class="workflow-map-full" href="/screenshots/mobile-rename-file-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-rename-file-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-rename-file-workflow-map-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Étapes

1. Dans **Fichiers**, choisissez l’espace et le dossier du fichier. Les membres restreints n’agissent que dans leur sous-arbre autorisé.
2. Ouvrez les actions puis **Renommer**. La liste masque l’action si les droits chargés excluent `rename_files` ; si ces données manquent ou sont périmées, le serveur reste décisionnaire.
3. Dans **Renommer le fichier**, remplacez le nom prérempli et touchez **Renommer**. Gardez l’extension pour conserver la reconnaissance du format.
4. Utilisez 1 à 255 caractères après retrait des espaces autour. `/`, `\`, caractères de contrôle, `.` seul et `..` seul sont refusés. Guillemets, apostrophes, chevrons et espaces sont permis.
5. Attendez **Renommé**, puis actualisez le dossier ou recherchez le nouveau nom. Ouvrez le résultat pour confirmer le contenu.

Messages exacts de validation côté client :

- **Le nom est requis** pour une valeur vide ou composée d’espaces.
- **Le nom dépasse 255 caractères.** au-delà de la limite du nom de fichier.
- **Le nom contient des caractères non valides** pour un séparateur de chemin, un caractère de contrôle, `.` ou `..`.

L’API peut refuser avec **You don't have permission to rename files**, **This file is locked and cannot be renamed** ou **A file with this name already exists in this folder**. Un objet masqué ou indisponible renvoie **File not found**. Hors dossier racine autorisé d’un membre restreint, elle indique **This file is outside the folder you're confined to**. Un fichier dans une sauvegarde WordPress verrouillée par rétention renvoie le message de verrou avec l’heure de déverrouillage.

Le mobile affiche l’erreur dans une notification et garde l’ancien nom. Les droits sont en cache 60 secondes côté interface : un rôle modifié peut brièvement masquer ou montrer l’action à tort. L’API ne dépend pas de ce cache.

Le renommage réussi met à jour métadonnées et état modifié du dossier, invalide les caches de chemins/listes et enregistre `file_renamed` avec anciens et nouveaux noms. Aucun second fichier ni nouvelle version importée. Ce changement de métadonnées cloud partagées devient visible sur les autres clients après actualisation.

<figure class="help-screenshot"><a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp"><img src="/screenshots/app-choice-mobile-availability-2026-10-12.webp" alt="Cartes d’installation mobile dosya pour accéder aux actions Fichiers et renommer les objets cloud." width="900" height="766" loading="lazy" decoding="async" /></a><figcaption>La boîte de renommage appartient à Fichiers dans les versions natives iPhone et Android compatibles. <a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

Le dossier actualisé contient un objet au nouveau nom, au même emplacement, avec les octets précédents toujours lisibles. L’ancien nom ne désigne plus de fichier dans ce dossier.

En cas de conflit, choisissez un autre nom ou renommez d’abord l’élément existant. Pour un refus de rôle, périmètre, masquage ou verrou, un administrateur autorisé de l’espace doit changer cette condition ; répéter la demande ne la contourne pas.

## Guides associés

- [Trouver l’objet cloud sur téléphone](/files/mobile-browse-files)
- [Examiner les autorisations d’application et de rôle](/account/mobile-permissions)
