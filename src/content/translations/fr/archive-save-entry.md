---
{
  "articleId": "hc-archive-save-entry",
  "locale": "fr",
  "revision": 1,
  "title": "Enregistrer une entrée d’archive dans dosya",
  "summary": "Enregistrez une entrée admissible comme nouveau fichier dosya. Choisissez une destination autorisée et vérifiez la taille, les droits, le quota et les règles en cas d’échec.",
  "category": "files",
  "articleSlug": "archive-save-entry",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Vérifié localement dans apps/web/src/components/archive-viewer/archive-viewer.tsx, apps/web/src/lib/archive-save.ts, apps/api/src/pages/api/files/[id]/archive/save.ts, apps/api/src/lib/files/download-gate.ts et apps/api/src/lib/ingest/register.ts. Le comportement en production n’a pas été retesté.",
  "related": [
    "hc-archive-preview",
    "hc-preview-files"
  ],
  "keywords": [
    "enregistrer une entrée d’archive",
    "outils d’archive",
    "aide dosya",
    "stockage cloud",
    "gestion des fichiers"
  ],
  "sourceRevision": 6,
  "sourceHash": "d5675d72e65a714ba8a87a4f0ccde5d32ef8f7228c0fba3c6297706594d26c93"
}
---
**Importer dans dosya** extrait une entrée admissible dans le même espace de travail, sous forme de fichier cloud ordinaire. L’entrée reste dans l’archive source. Si un fichier porte déjà ce nom, un suffixe évite toute collision pour le nouveau fichier.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/archive-save-entry-workflow-map-2026-10-14.webp" data-light-href="/screenshots/archive-save-entry-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/archive-save-entry-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/archive-save-entry-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/archive-save-entry-workflow-map-2026-10-14.webp" alt="Processus d’extraction vers le cloud : entrée sélectionnée, choix de la destination et fichier enregistré dans dosya." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Choisissez une entrée vérifiée, puis un dossier cloud autorisé, et confirmez le nom renvoyé par l’enregistrement. <a class="workflow-map-full" href="/screenshots/archive-save-entry-workflow-map-2026-10-14.webp" data-light-href="/screenshots/archive-save-entry-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/archive-save-entry-workflow-map-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Conditions requises

L’archive source doit être consultable et satisfaire au même contrôle de copie des octets que le téléchargement d’entrées. Son verrou de lecture seule ou un parent bloqué empêche l’extraction. Cette route n’exige pas séparément le droit `download_files` du rôle. L’enregistrement exige le droit **Importer des fichiers** dans l’espace de travail. Un membre restreint à un dossier doit choisir une destination dans son ancrage, jamais à la racine. La destination doit exister, rester visible et accepter du contenu. Les verrouillages complets et les dossiers de sauvegarde WordPress verrouillés refusent les écritures.

L’entrée doit utiliser STORE ou DEFLATE, sans mot de passe, et ne pas dépasser 4 Gio. Le forfait, la politique de taille des fichiers de l’identifiant, le quota de stockage restant, le quota de trafic sortant et le plafond de transferts simultanés peuvent réduire ces limites.

## Étapes

1. Ouvrez l’archive, repérez la ligne voulue et comparez son nom affiché et sa taille décompressée au contenu attendu.
2. Sélectionnez le fichier, puis **Importer dans dosya** dans la barre d’actions.
3. Dans **Enregistrer dans le dossier**, ouvrez une destination autorisée et sélectionnez **Enregistrer ici**. La racine n’est permise que si votre accès de membre n’est pas restreint à un dossier.
4. Attendez **Enregistré dans dosya**. Le détail indique le nom enregistré à destination, avec tout suffixe ajouté pour éviter une collision.
5. Ouvrez le dossier de destination et l’aperçu du nouveau fichier. Comparez sa taille renvoyée et son contenu à l’entrée d’archive avant de vous y fier.

<figure class="help-screenshot"><a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="Image enregistrée pour comparer le fichier extrait dans dosya à l’aperçu de l’entrée choisie dans l’archive." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Ouvrez l’aperçu du fichier extrait et enregistré pour vérifier son contenu en plus de la réussite de l’enregistrement. <a href="/screenshots/preview-supported-image-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Échec et reprise

**You don't have upload permission in this workspace** nécessite un changement de rôle. **Destination folder not found** indique que le dossier choisi a été supprimé, masqué ou rendu indisponible. Rouvrez le sélecteur et choisissez un emplacement disponible. Une destination verrouillée renvoie `folder_locked`. Choisir un autre dossier cloud ne résout pas **This entry is larger than 4 GiB. Download the archive to extract it.**

Le serveur vérifie la longueur déclarée de l’entrée pendant le transfert. **This entry's data does not match its declared size; the archive is malformed.** nécessite une archive source corrigée. **Could not write the extracted file to storage** signifie que l’enregistrement n’a pas abouti. Le service tente de supprimer l’objet partiel. Vérifiez donc la destination avant de réessayer.

L’enregistrement d’une entrée est atomique du point de vue de l’interface : une réponse réussie crée le fichier et une activité `file_uploaded` avec les métadonnées d’extraction. L’archive source reste intacte. Si vous supprimez ensuite la copie, les règles habituelles de corbeille et de conservation s’appliquent à ce fichier distinct.

Pour un dossier ou **Tout importer dans dosya**, votre rôle doit aussi disposer du droit **Créer des dossiers**. Le client traite au plus 500 fichiers admissibles, crée un dossier englobant et les sous-dossiers, puis enregistre les entrées une à une. L’annulation arrête le traitement avant le fichier suivant. Les dossiers et fichiers créés restent en place. Les entrées protégées par mot de passe ou incompatibles sont ignorées. L’échec d’une entrée ultérieure n’annule pas les enregistrements réussis.

## Résultat attendu

L’entrée devient un fichier dosya indépendant dans le dossier autorisé choisi, avec un nom sûr et le nombre d’octets déclaré. L’archive et ses versions restent inchangées.

## Guides associés

- [Inspecter les archives](/files/archive-preview)
- [Afficher l’aperçu des fichiers](/files/preview-files)
