---
{
  "articleId": "hc-download-choose-method",
  "locale": "fr",
  "revision": 1,
  "title": "Choisissez un téléchargement direct ou une archive ZIP",
  "summary": "Téléchargez directement un fichier cloud, ou regroupez dossiers et éléments sélectionnés en ZIP envoyés en flux, dans les limites d’archive dosya.",
  "category": "uploading",
  "articleSlug": "download-choose-method",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Sources examinées localement le 2026-10-14 : apps/web/src/pages/files.tsx, apps/web/src/lib/archive-download.ts, apps/web/src/lib/archive-download.test.ts, apps/web/src/pages/files.download.test.tsx, apps/api/src/pages/api/files/[id]/download.ts, apps/api/src/pages/api/files/download-archive.ts, apps/api/src/pages/api/files/download-archive.access.unit.test.ts, apps/api/src/pages/api/files/download-archive.get.unit.test.ts, apps/api/src/pages/api/files/download-archive.repo.unit.test.ts, apps/api/src/lib/archive-stream.ts et apps/api/src/lib/archive-stream.unit.test.ts. Vérifications : commandes de téléchargement direct et ZIP, envoi en flux, plafonds des requêtes divisées, limites serveur, filtrage silencieux des entrées inaccessibles, réponse 404 ordinaire si tout est inaccessible et avis de manque uniquement pour un objet illisible. Capture actuelle du menu de fichier examinée ; schéma générique du processus retiré pour ne pas le présenter comme l’interface. Contrôle ciblé des sources le 2026-10-23 : dans apps/web/src/pages/files.tsx, la visibilité de Télécharger dépend de download_files, tandis que apps/api/src/pages/api/files/[id]/download.ts refuse séparément la lecture seule et les autres cibles inaccessibles. Action absente distinguée d’une action visible mais refusée. Date de vérification complète initiale conservée, aucun téléchargement en production.",
  "related": [
    "hc-download-files",
    "hc-verify-downloaded-archive",
    "hc-folder-download-troubleshoot",
    "hc-download-clean-up-local-copy"
  ],
  "keywords": [
    "télécharger directement un fichier",
    "télécharger une archive ZIP",
    "télécharger un dossier cloud",
    "téléchargement cloud groupé",
    "limite d’archive ZIP",
    "télécharger en ZIP dans dosya"
  ],
  "sourceRevision": 6,
  "sourceHash": "b8c54a2263b0aecba2d37f5146670593141dab3091e6ea5cef09028f583ff954"
}
---
Utilisez **Télécharger** sur un fichier pour obtenir ses octets et son nom actuels sans archive. Pour un paquet conservant l’arborescence, utilisez l’action du dossier ou sélectionnez plusieurs éléments et choisissez **Télécharger en ZIP**. Une grande sélection peut arriver en plusieurs ZIP.

## Étapes

### Choisissez la bonne méthode

| Besoin | Action | Résultat |
| --- | --- | --- |
| Un fichier actuel | Ouvrez son menu et choisissez **Télécharger** | Le fichier avec son nom actuel |
| Un dossier | Ouvrez son menu et choisissez le téléchargement | Un ZIP du contenu accessible du dossier |
| Plusieurs fichiers ou dossiers | Cochez-les et choisissez **Télécharger en ZIP** | Une ou plusieurs archives ZIP en flux |
| Une ancienne version de fichier | Ouvrez l’historique et téléchargez cette version | La version historique choisie, hors de ce processus de la page Fichiers |

Cocher un seul fichier et choisir **Télécharger en ZIP** demande tout de même une archive. Ouvrez son menu à trois points ou contextuel pour obtenir directement l’original.

### Avant de télécharger

- Ouvrez **Fichiers** dans l’espace de travail propriétaire du contenu.
- Vérifiez le droit de téléchargement de votre rôle. Sans `download_files`, dosya masque les commandes ordinaires.
- Vérifiez l’espace libre de l’appareil et la destination de téléchargement configurée dans le navigateur.
- Examinez la sélection avant de lancer. Le serveur développe chaque dossier en descendants téléchargeables : une ligne peut représenter des milliers de fichiers.
- Gardez les fichiers cloud jusqu’à vérification locale. Télécharger crée une copie locale sans retirer l’élément stocké.

### Téléchargez directement un fichier

1. Repérez le fichier dans **Fichiers** et vérifiez l’espace de travail actif et le fil d’Ariane.
2. Ouvrez son menu à trois points ou contextuel et repérez **Télécharger**.
3. Choisissez **Télécharger** pour ce fichier nommé.
4. Suivez l’enregistrement du navigateur. Il peut demander un emplacement ou utiliser son dossier de téléchargements configuré.
5. Ouvrez le résultat et comparez son nom et sa taille en octets à l’élément cloud.

Un téléchargement direct évite l’extraction ZIP et convient le mieux à un seul fichier. Le navigateur choisit l’emplacement local final. dosya n’enregistre pas le résultat dans un autre dossier cloud.

### Téléchargez un dossier ou une sélection en ZIP

1. Sous **Fichiers**, cochez les lignes voulues et confirmez le nombre d’éléments de premier niveau avant **Télécharger en ZIP**.
2. Choisissez **Télécharger en ZIP**.
3. Pour une requête d’archive, dosya indique **Votre navigateur prépare le fichier ZIP.**
4. Si la sélection est divisée, dosya indique **Trop d’éléments pour un seul fichier. Archives ZIP à recevoir : _N_.** Autorisez plusieurs téléchargements seulement si ce nombre correspond à votre action.
5. Attendez toutes les archives annoncées, puis ouvrez chaque ZIP et comparez son arborescence à la sélection.

<figure class="help-screenshot">
  <a href="/screenshots/download-single-action-2026-10-12.webp"><img src="/screenshots/download-single-action-2026-10-12.webp" alt="Menu de ligne de Fichiers dosya ouvert sur annual-report.pdf, avec l’action directe Télécharger." width="1160" height="900" loading="lazy" decoding="async" /></a>
  <figcaption>Le menu de ligne de <strong>annual-report.pdf</strong> propose <strong>Télécharger</strong>, qui renvoie le fichier lui-même. Fermez ce menu et cochez des éléments seulement pour obtenir un paquet ZIP. <a href="/screenshots/download-single-action-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption>
</figure>

## Limites d’archive et découpage

- L’application web place au plus 300 identifiants sélectionnés par requête d’archive.
- Un clic peut lancer au plus 20 téléchargements distincts. Au-delà, la page indique le nombre de parties requis et demande de sélectionner moins d’éléments.
- Chaque ZIP créé par le serveur peut contenir au plus 10 000 entrées et 5 Gio de données source. Un dossier peut dépasser l’un des plafonds après comptage de ses descendants.
- Les ZIP arrivent en flux au navigateur. Leur préparation ne crée pas de seconde copie stockée dans l’espace de travail dosya.
- Les entrées sont stockées sans recompresser les médias. Ne supposez pas que le ZIP sera beaucoup plus petit que les sources.

Si une partie échoue, relancez un groupe réduit plutôt que toute la sélection. Un seul dossier peut encore dépasser le plafond par archive. Ouvrez-le et téléchargez des sous-dossiers ou groupes de fichiers plus petits.

## Résultat attendu

Pour un fichier téléchargé directement, confirmez le nom local, la taille et l’application qui l’ouvre. Pour une archive, vérifiez chaque partie ZIP, extrayez-la dans un dossier temporaire et comparez entrées et chemins à tous les éléments voulus que vous pouvez télécharger.

Une entrée texte **MISSING -** signifie que l’élément a passé le filtrage d’accès, mais que son objet n’a pas pu être lu dans le stockage pendant l’envoi du ZIP. Les éléments masqués, verrouillés ou inaccessibles sont filtrés avant création des entrées : ils peuvent être absents d’un ZIP réussi sans avis **MISSING -**. Gardez l’archive contenant cet avis et tentez un téléchargement direct du fichier nommé. Contactez l’assistance si ce téléchargement échoue aussi.

## Dépannage

**Télécharger manque au menu.** Vérifiez le droit de téléchargement du rôle et la vue Fichiers actuelle. Une action visible ne prouve pas que la requête passera les contrôles portant sur le verrouillage, le masquage, le rôle et les ancêtres. Un fichier en lecture seule peut proposer l’action puis refuser le téléchargement. Demandez à un propriétaire ou admin de vérifier le rôle et l’état de l’élément.

**La requête ZIP indique `Too many files to archive at once (max 10000)`.** Répartissez le dossier ou la sélection en groupes ayant moins d’entrées après développement.

**Le navigateur affiche `Archive too large (max 5 GiB)`.** Choisissez un total de données source inférieur. La limite porte sur chaque requête ZIP, pas sur la taille après compression.

**La requête renvoie `No items found`.** Aucun élément téléchargeable n’a subsisté après les contrôles actuels, ou les identifiants sont périmés. Vérifiez l’espace et la sélection, puis demandez à un propriétaire d’examiner masquage et verrous configurés. Une sélection entièrement inaccessible utilise normalement cette réponse 404 sans révéler l’état bloquant.

**Seuls certains ZIP annoncés sont arrivés.** Vérifiez le droit de téléchargements automatiques et le panneau du navigateur. Relancez ensuite seulement le groupe manquant avec une sélection réduite.

**Un ZIP s’ouvre, mais un élément voulu manque.** Comparez les entrées à la sélection. Un élément inaccessible peut être filtré pendant que les fichiers autorisés produisent un ZIP réussi sans avis **MISSING -**. Cet avis visible indique plutôt un échec de lecture d’objet après les contrôles d’accès.

## Guides associés

- [Téléchargez un ou plusieurs fichiers cloud](/uploading/download-files)
- [Vérifiez une archive téléchargée](/uploading/verify-downloaded-archive)
- [Dépannez le téléchargement d’un dossier](/uploading/folder-download-troubleshoot)
- [Retirez une copie téléchargée d’un ordinateur partagé](/uploading/download-clean-up-local-copy)
- [Confirmez l’espace et le dossier d’importation](/uploading/upload-confirm-workspace)
