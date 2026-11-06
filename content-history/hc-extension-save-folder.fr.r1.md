---
{
  "articleId": "hc-extension-save-folder",
  "locale": "fr",
  "revision": 1,
  "title": "Choisir où l’extension navigateur enregistre les fichiers",
  "summary": "Choisissez un espace de travail et un dossier accessibles, comprenez où se crée un sous-dossier et testez la destination avant de capturer du contenu privé.",
  "category": "extension",
  "articleSlug": "extension-save-folder",
  "status": "published",
  "lastReviewed": "2026-10-30",
  "verification": "Vérifié dans apps/extension/src/entrypoints/popup/components/FolderPicker.tsx, DestinationRow.tsx, state.ts, lib/store/prefs.ts et lib/background/handlers.ts : libellés, cinq destinations récentes, cache d’une heure, dossier parent à la création et destination liée à chaque capture. Preuves du dépôt local uniquement ; aucune requête en production.",
  "related": [
    "hc-extension-connect",
    "hc-extension-save",
    "hc-extension-destination-missing"
  ],
  "keywords": [
    "dossier enregistrement extension navigateur",
    "destination Saving to",
    "choisir dossier stockage cloud",
    "espace de travail extension",
    "créer dossier extension"
  ],
  "sourceRevision": 6,
  "sourceHash": "81d9fa0be69670c1890e5c6c3b3cf38929e21384a6099d00556e3c028f355094"
}
---
La ligne **Saving to** détermine où chaque nouvelle capture est importée. Choisissez la destination avant la capture : la modifier ensuite ne déplace pas un fichier en attente ou terminé.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/extension-save-folder-workflow-map-2026-10-14.webp" data-light-href="/screenshots/extension-save-folder-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/extension-save-folder-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/extension-save-folder-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/extension-save-folder-workflow-map-2026-10-14.webp" alt="Processus de destination : ligne Saving to, sélecteur d’espace de travail, recherche de dossier et capture de test dans le dossier dosya choisi." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Ouvrez <strong>Saving to</strong>, choisissez l’espace de travail et le dossier, puis confirmez ce choix avec une petite capture retrouvée à cet emplacement. <a class="workflow-map-full" href="/screenshots/extension-save-folder-workflow-map-2026-10-14.webp" data-light-href="/screenshots/extension-save-folder-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/extension-save-folder-workflow-map-2026-10-14-dark.webp">Agrandir la capture d’écran</a>.</figcaption></figure>

## Contenu du sélecteur

L’extension répertorie les espaces de travail ordinaires accessibles au compte connecté ; Vault est exclu. S’il y en a plusieurs, un sélecteur d’espace de travail apparaît. À la première connexion, la destination par défaut est la racine du premier espace de travail disponible, jusqu’au choix d’un dossier.

Sous **Recent**, le sélecteur conserve jusqu’à cinq destinations choisies, de la plus récente à la plus ancienne. **Folders** contient l’arborescence de l’espace de travail actuel ; **Search folders** cherche un nom sans distinction de casse. Les résultats peuvent rester en cache une heure : un dossier créé ailleurs peut tarder à apparaître.

## Choisissez une destination existante

1. Ouvrez **Save to dosya** dans la barre d’outils et vérifiez l’adresse e-mail du compte.
2. Choisissez le bouton de dossier à côté de **Saving to**.
3. Choisissez l’espace de travail voulu si le sélecteur est présent.
4. Saisissez une partie du nom dans **Search folders** ou parcourez la liste sous **Folders**.
5. Choisissez le dossier exact. Le sélecteur se ferme et la destination devient `Workspace / Folder`.
6. Capturez un exemple sans risque, attendez sa coche verte sous **Recent saves**, puis choisissez la ligne terminée pour ouvrir le fichier stocké.

<figure class="help-screenshot"><a href="/screenshots/extension-save-controls-2026-10-10-r2.webp"><img src="/screenshots/extension-save-controls-2026-10-10-r2.webp" alt="Fenêtre Save to dosya où Saving to affiche l’espace de travail et le dossier choisis au-dessus des commandes de capture." width="360" height="560" loading="lazy" decoding="async" /></a><figcaption>Le chemin près de <strong>Saving to</strong> est la destination de la prochaine capture d’écran, sélection de texte ou image enregistrée. <a href="/screenshots/extension-save-controls-2026-10-10-r2.webp">Agrandir la capture d’écran</a>.</figcaption></figure>

## Créez un dossier depuis l’extension

Saisissez un nom dans **New folder here**, puis choisissez le bouton plus. Votre rôle dans l’espace de travail doit autoriser la création de dossiers.

L’emplacement dépend de l’espace de travail choisi :

- Si vous restez dans l’espace de travail de la destination actuelle, le nouveau dossier est créé dans ce dossier de destination.
- Si vous passez à un autre espace de travail, le nouveau dossier est créé à sa racine.

Le nouveau dossier devient aussitôt la destination affichée sous **Saving to**. Le cache de son espace de travail est vidé pour l’inclure dans la liste actualisée. Sa création ne déplace pas les captures précédentes.

## Destination des éléments en attente

L’extension mémorise l’espace de travail et le dossier lors de la capture. Si vous changez de destination pendant qu’une importation attend, sa ligne conserve le dossier d’origine ; seules les captures suivantes utilisent la nouvelle destination.

Les éléments terminés affichent le dossier sous le nom du fichier. La fenêtre montre jusqu’à 10 lignes récentes : utilisez **Open dosya** pour voir la liste complète des fichiers, sans vous limiter à cette vue d’activité.

## Résultat attendu

Le chemin de destination indique l’espace de travail et le dossier choisis. Une nouvelle capture de test arrive exactement à cet emplacement ; les éléments capturés avant le changement conservent leur dossier mémorisé auparavant.

## Retrouvez un dossier absent ou inutilisable

**Un dossier récent manque.** S’il a été créé dans le sélecteur, fermez puis rouvrez ce dernier une fois la création terminée. Pour un dossier créé dans un autre client, l’extension peut continuer à utiliser son arborescence en cache jusqu’à une heure.

**Le bouton plus ne crée pas le dossier.** Vérifiez que votre rôle le permet. Le serveur refuse un rôle dépourvu de ce droit avec **You don't have permission to create folders** ; un propriétaire ou un admin peut vous l’accorder ou créer la destination pour vous.

**Le test indique You don't have upload permission in this workspace.** Voir le dossier ne donne pas le droit d’importer des fichiers. Demandez ce droit à un administrateur de l’espace de travail ou choisissez un espace où votre rôle l’a déjà.

**L’importation indique Destination folder not found.** Le dossier choisi a été supprimé, masqué pour votre rôle ou est devenu indisponible. Revenez à **Saving to**, choisissez un dossier disponible et faites une nouvelle capture. Relancer l’ancienne ligne conserve sa destination mémorisée.

**La liste est vide après connexion.** Vérifiez l’adresse e-mail et l’appartenance du compte à un espace de travail ordinaire. Un compte disposant seulement de Vault n’a aucune destination admissible.

## Guides associés

- [Enregistrer des images, du texte et des captures depuis le navigateur](/extension/save-from-browser)
- [Retrouver une destination d’extension absente](/extension/extension-destination-missing)
- [Importer des fichiers et des dossiers](/uploading/files-and-folders)