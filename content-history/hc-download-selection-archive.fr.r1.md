---
{
  "articleId": "hc-download-selection-archive",
  "locale": "fr",
  "revision": 1,
  "title": "Téléchargez les fichiers sélectionnés en archives ZIP",
  "summary": "Utilisez Télécharger en ZIP pour une sélection mixte de fichiers, comprenez la création de plusieurs archives et résolvez les erreurs de taille, nombre ou droit.",
  "category": "uploading",
  "articleSlug": "download-selection-archive",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Commandes de sélection, découpage, messages et archives en flux vérifiés dans apps/web/src/pages/files.tsx, apps/web/src/lib/archive-download.ts et apps/api/src/pages/api/files/download-archive.ts. Éléments du dépôt local seulement, aucune requête en production. Contrôle ciblé des sources le 2026-10-23 : apps/api/src/pages/api/files/download-archive.ts, apps/api/src/lib/archive-entries.ts et apps/api/src/lib/workspace-do/repo/gates.ts. Le ZIP respecte les autorisations personnelles des dossiers ancêtres, mais exclut toujours un fichier ayant son propre mode view_only/full_lock. Déverrouiller son aperçu ne change pas ce mode enregistré. Date de vérification complète initiale conservée, aucun téléchargement en production.",
  "related": [
    "hc-download-files",
    "hc-verify-downloaded-archive"
  ],
  "keywords": [
    "télécharger les fichiers sélectionnés",
    "télécharger un ZIP",
    "plusieurs téléchargements ZIP",
    "télécharger un fichier cloud"
  ],
  "sourceRevision": 7,
  "sourceHash": "c2c552bd418a37fdb38a8d07639e679570ff45859331eb335528f218053470f5"
}
---
Utilisez **Télécharger en ZIP** pour télécharger localement plusieurs fichiers ou dossiers sélectionnés. dosya envoie chaque archive en flux au navigateur sans construire tout le ZIP dans la mémoire de la page.

La commande apparaît seulement si votre rôle dans l’espace de travail a le droit **download_files**. Le contenu verrouillé ou masqué reste protégé pendant la création de l’archive : un fichier ou une sous-arborescence non téléchargeable est omis sans révéler son nom. Déverrouillez les dossiers ancêtres protégés par mot de passe autorisés avant de sélectionner leur contenu admissible. Un fichier ayant son propre mode **Mot de passe** ou **Lecture seule** reste exclu même après déverrouillage personnel de l’aperçu. Un gestionnaire autorisé doit retirer volontairement ce verrou si l’inclusion dans un ZIP est voulue.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/download-selection-archive-workflow-map-2026-10-14.webp" data-light-href="/screenshots/download-selection-archive-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/download-selection-archive-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/download-selection-archive-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/download-selection-archive-workflow-map-2026-10-14.webp" alt="Fichiers dosya sélectionnés, action Télécharger en ZIP, préparation par le navigateur et vérification de chaque entrée attendue." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Sélectionnez les lignes voulues, lancez Télécharger en ZIP et examinez l’archive avant de partager ou supprimer les copies cloud. <a class="workflow-map-full" href="/screenshots/download-selection-archive-workflow-map-2026-10-14.webp" data-light-href="/screenshots/download-selection-archive-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/download-selection-archive-workflow-map-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Étapes

1. Ouvrez **Fichiers** et accédez à l’espace de travail et au dossier des éléments.
2. Sélectionnez chaque fichier ou dossier. La barre d’actions groupées indique le nombre choisi.
3. Examinez les noms surlignés, puis choisissez **Télécharger en ZIP**.
4. Lisez la confirmation. Une archive affiche **Téléchargement lancé** avec « Votre navigateur prépare le fichier ZIP. » Une sélection plus grande peut annoncer « Trop d’éléments pour un seul fichier. Archives ZIP à recevoir : *N*. »
5. Dans la liste de téléchargements du navigateur, confirmez la fin de chaque ZIP prévu.

<figure class="help-screenshot"><a href="/screenshots/download-multi-select-2026-10-12.webp"><img src="/screenshots/download-multi-select-2026-10-12.webp" alt="Vue Fichiers de dosya : plusieurs lignes sélectionnées et action Télécharger en ZIP dans la barre groupée." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>La barre groupée transmet les identifiants des fichiers et dossiers sélectionnés pour lancer le téléchargement de l’archive. <a href="/screenshots/download-multi-select-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Quand la sélection produit plusieurs ZIP

Une requête du navigateur peut contenir jusqu’à **300 identifiants sélectionnés**. Au-delà, la sélection est divisée en parties d’au plus 300, en séparant dossiers et fichiers. Une action peut lancer au plus **20 téléchargements**.

Si plus de 20 parties sont nécessaires, rien ne démarre. **Problème de téléchargement** indique le nombre requis et le maximum de 20. Retirez une partie de la sélection, téléchargez le reste, puis recommencez pour les éléments retirés.

Chaque ZIP reste soumis aux limites serveur : au plus **10 000 fichiers inclus** et **5 Gio** d’octets source par archive. Un dossier sélectionné compte tous les fichiers téléchargeables de son arborescence. Un seul dossier peut donc dépasser un plafond même s’il n’occupe qu’une ligne de sélection.

## Contenu du ZIP

Les fichiers directement sélectionnés apparaissent à la racine de l’archive. Un dossier sélectionné garde son nom dans les chemins inclus. Les sous-dossiers vides n’ont pas d’entrée ZIP. Si deux entrées partagent un chemin, le nom de la suivante reçoit un nombre comme `report (2).pdf`, sans remplacer la première copie. dosya fournit le nom de pièce jointe `dosya-download.zip`.

## Corrigez une sélection refusée ou incomplète

- **« Too many files to archive at once (max 10000) »** : sélectionnez moins de dossiers ou téléchargez séparément une grande sous-arborescence.
- **« Archive too large (max 5 GiB) »** : répartissez les éléments en groupes dont la taille source totale est inférieure à 5 Gio.
- **« You don't have download permission »** : demandez à un administrateur de l’espace de travail un rôle permettant de télécharger des fichiers. Réessayer ne contourne pas le rôle.
- **« No items found »** : actualisez Fichiers. Les identifiants peuvent ne plus correspondre à des éléments, ou tout le contenu demandé peut être masqué ou verrouillé pour cette vue.
- **« This folder/file is outside the folder you're confined to »** : revenez au dossier attribué à votre accès membre et sélectionnez du contenu dans ce périmètre.
- **« Nothing to download - the selection contains no files »** : choisissez des lignes contenant des fichiers téléchargeables.
- **Seule une partie des téléchargements a démarré** : la notification **Problème de téléchargement** donne des nombres, pas les identifiants en échec. Utilisez votre liste source pour relancer de petits groupes connus et vérifier les chemins, sans créer de doublons locaux.

## Résultat attendu

Chaque ZIP prévu atteint l’état terminé dans le navigateur. Ouvrez chacun avec un outil d’archive fiable, comparez les chemins aux fichiers téléchargeables attendus et ouvrez au moins un fichier de chaque dossier imbriqué inclus. Si un objet a disparu du stockage pendant l’envoi du flux, le ZIP contient `MISSING - <original filename>.txt` à sa place. Téléchargez l’original seul et contactez l’assistance si ce téléchargement échoue aussi.

## Guides associés

- [Téléchargez des fichiers individuels](/uploading/download-files)
- [Vérifiez une archive avant partage](/uploading/verify-downloaded-archive)
