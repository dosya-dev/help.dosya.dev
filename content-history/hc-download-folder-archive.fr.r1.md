---
{
  "articleId": "hc-download-folder-archive",
  "locale": "fr",
  "revision": 1,
  "title": "Téléchargez un dossier cloud en archive ZIP",
  "summary": "Téléchargez un dossier dosya avec ses chemins imbriqués, reconnaissez les contenus protégés ou vides et résolvez les limites exactes de taille et de nombre de fichiers.",
  "category": "uploading",
  "articleSlug": "download-folder-archive",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Action contextuelle du dossier, règles récursives d’entrées et refus vérifiés dans apps/web/src/pages/files.tsx, apps/api/src/lib/archive-entries.ts et apps/api/src/pages/api/files/download-archive.ts. Éléments du dépôt local seulement, aucune requête en production. Contrôle ciblé des sources le 2026-10-23 : apps/api/src/pages/api/files/download-archive.ts, apps/api/src/lib/archive-entries.ts et apps/api/src/lib/workspace-do/repo/gates.ts. Le ZIP respecte les autorisations personnelles des dossiers ancêtres, mais exclut toujours un fichier ayant son propre mode view_only/full_lock. Déverrouiller son aperçu ne change pas ce mode enregistré. Date de vérification complète initiale conservée, aucun téléchargement en production.",
  "related": [
    "hc-large-folder-download",
    "hc-verify-downloaded-archive"
  ],
  "keywords": [
    "télécharger un dossier cloud",
    "archive ZIP de dossier",
    "télécharger une arborescence de dossiers",
    "télécharger depuis le stockage cloud"
  ],
  "sourceRevision": 7,
  "sourceHash": "6856187d640c8a639baf43eb78bfc5cdeabca80049f851e4a86e73e0bc9c6705"
}
---
Le téléchargement d’un dossier crée un ZIP en flux avec ses fichiers téléchargeables et ceux de ses descendants. Les chemins vers les fichiers inclus sont conservés. Les sous-dossiers vides ne sont pas représentés : le ZIP contient des entrées de fichiers, pas des entrées de dossiers isolées.

Il faut un rôle d’espace de travail avec **download_files**. Sans ce droit, l’action **Télécharger** du dossier n’apparaît pas. Le contenu protégé par un périmètre masqué ou verrouillé n’est pas révélé par l’archive. Déverrouillez un dossier ancêtre protégé par mot de passe auquel vous avez accès avant le téléchargement. Le mode **Lecture seule** ou **Mot de passe** propre à un fichier doit être retiré volontairement par un gestionnaire autorisé avant inclusion dans le ZIP. Déverrouiller personnellement son aperçu ne suffit pas.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/download-folder-archive-workflow-map-2026-10-14.webp" data-light-href="/screenshots/download-folder-archive-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/download-folder-archive-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/download-folder-archive-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/download-folder-archive-workflow-map-2026-10-14.webp" alt="Action Télécharger du menu contextuel d’un dossier, puis ZIP en flux conservant les chemins imbriqués de ses fichiers." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Lancez l’archive depuis la ligne du dossier, attendez le téléchargement du navigateur, puis comparez la hiérarchie extraite à celle de dosya. <a class="workflow-map-full" href="/screenshots/download-folder-archive-workflow-map-2026-10-14.webp" data-light-href="/screenshots/download-folder-archive-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/download-folder-archive-workflow-map-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Étapes

1. Dans **Fichiers**, confirmez l’espace de travail et accédez au parent du dossier.
2. Ouvrez d’abord la cible pour examiner son contenu si nécessaire. Revenez au parent quand la liste convient.
3. Ouvrez le menu d’actions de la ligne et choisissez **Télécharger**. Dans un menu contextuel au pointeur, cette action se trouve entre **Ouvrir** et **Partager**.
4. Le navigateur ouvre la requête d’archive et commence à enregistrer `dosya-download.zip`. Quand la pièce jointe est reçue normalement, l’onglet temporaire se ferme et elle apparaît dans le panneau de téléchargements.
5. Attendez la confirmation de fin avant d’ouvrir, déplacer ou renommer le fichier.

<figure class="help-screenshot"><a href="/screenshots/download-multi-select-2026-10-12.webp"><img src="/screenshots/download-multi-select-2026-10-12.webp" alt="Ligne d’un dossier dosya prête pour le téléchargement en archive depuis Fichiers." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>Un seul dossier sélectionné fait l’objet d’une seule requête d’archive, même avec de nombreux descendants. <a href="/screenshots/download-multi-select-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Noms inclus et éléments protégés

Pour chaque fichier inclus, le chemin ZIP commence par le nom du dossier choisi et garde les segments qui mènent au fichier. dosya sécurise chaque segment pour l’extraction locale. Les chemins en conflit sont conservés avec des noms numérotés pour éviter l’écrasement des fichiers.

Les fichiers **Lecture seule**, ceux verrouillés par mot de passe et le contenu masqué hors de votre vue accessible sont exclus. La réponse d’archive ne révèle ainsi pas l’existence d’un nom protégé. Si vous attendiez ce fichier, examinez son verrou et chaque ancêtre. Un déverrouillage personnel de dossier peut autoriser des descendants admissibles. Mais un fichier avec son propre mode **Lecture seule** ou **Mot de passe** reste exclu après déverrouillage de l’aperçu. Demandez à un gestionnaire autorisé de retirer ce verrou seulement si les téléchargements sont voulus, puis demandez une nouvelle archive.

## Limites du téléchargement de dossier

Au-delà de **10 000 fichiers téléchargeables**, la préparation refuse l’arborescence avec **« Too many files to archive at once (max 10000) »**. La taille source totale ne doit pas dépasser **5 Gio**. Au-delà, la réponse est **« Archive too large (max 5 GiB) »**. Ces plafonds par ZIP sont indépendants de l’espace disque libre de votre ordinateur.

Un dossier réellement vide produit **« This folder is empty - there's nothing to download. »**. Si plusieurs dossiers vides sont sélectionnés par l’action groupée, la réponse est **« These folders are empty - there's nothing to download. »**. Un dossier protégé ou indisponible peut renvoyer **« No items found »** sans expliquer ce qui est dissimulé.

## Résultat attendu

Extrayez le ZIP dans un nouveau répertoire local. Comparez le nom du dossier de premier niveau, les chemins descendants et un échantillon de tailles aux valeurs de Fichiers. Ne supprimez pas le dossier cloud avant d’avoir ouvert l’archive, vérifié les branches attendues et lu des fichiers représentatifs.

Si un fichier archivé a disparu du stockage objet tout en restant dans la base de données, dosya place un avis `MISSING - <original filename>.txt` au chemin correspondant. Par exemple, `report.pdf` devient `MISSING - report.pdf.txt`. Les octets originaux sont absents du ZIP. Essayez **Télécharger** pour le fichier seul, puis donnez son nom visible à l’assistance si ce téléchargement échoue aussi.

## Guides associés

- [Gérez le téléchargement d’un gros dossier](/uploading/large-folder-download)
- [Vérifiez le ZIP téléchargé](/uploading/verify-downloaded-archive)
