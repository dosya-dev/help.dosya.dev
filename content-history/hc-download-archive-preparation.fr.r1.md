---
{
  "articleId": "hc-download-archive-preparation",
  "locale": "fr",
  "revision": 1,
  "title": "Lancez un téléchargement ZIP en flux",
  "summary": "Depuis Fichiers, lancez un ZIP en flux, laissez le navigateur l’accepter et vérifiez le début du téléchargement sans créer de demandes d’archive en doublon.",
  "category": "uploading",
  "articleSlug": "download-archive-preparation",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Sources examinées localement le 2026-10-15. Le comportement en production n’a pas été testé pour cette révision. Vérification dans : apps/web/src/pages/files.tsx, apps/web/src/lib/archive-download.ts, apps/api/src/pages/api/files/download-archive.ts, apps/api/src/lib/archive-stream.ts. Contrôle ciblé le 2026-10-23 : apps/api/src/pages/api/files/download-archive.ts, apps/api/src/lib/archive-entries.ts et apps/api/src/lib/workspace-do/repo/gates.ts. Le ZIP respecte les autorisations personnelles des dossiers ancêtres, mais exclut toujours un fichier ayant son propre mode view_only/full_lock. Déverrouiller son aperçu ne change pas ce mode enregistré. Date de vérification complète initiale conservée, aucun téléchargement en production.",
  "related": [
    "hc-download-files",
    "hc-verify-downloaded-archive"
  ],
  "keywords": [
    "préparer le téléchargement d’une archive",
    "préparer et vérifier un téléchargement",
    "aide dosya",
    "importation de fichiers"
  ],
  "sourceRevision": 6,
  "sourceHash": "ce43a3e599b5bf191776bd4e74bc34abf07bb6f70e6b9115def432f6eb1983de"
}
---
dosya ne crée pas de tâche d’archive avec un écran de disponibilité distinct. **Télécharger en ZIP** dirige le navigateur vers une réponse d’archive en flux. La page Fichiers affiche immédiatement **Téléchargement lancé** avec **Votre navigateur prépare le fichier ZIP.** Gardez le nouvel onglet d’archive ou le téléchargement actif pendant le démarrage du flux.

Une requête peut inclure au plus 10 000 fichiers et 5 Gio de données source. L’archive s’appelle `dosya-download.zip`. Il faut accéder à Fichiers et avoir le droit `download_files`. Si votre rôle ne l’autorise pas, vous recevez **You don't have download permission**.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/download-archive-preparation-help-workflow-2026-10-14.webp" data-light-href="/screenshots/download-archive-preparation-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/download-archive-preparation-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/download-archive-preparation-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/download-archive-preparation-help-workflow-2026-10-14.webp" alt="Démarrage en quatre étapes : Télécharger en ZIP disponible, réponse directe en flux, dosya-download.zip dans le navigateur et examen final du ZIP." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Vérifiez <strong>Télécharger en ZIP</strong>, lancez un seul flux direct, vérifiez la présence de <code>dosya-download.zip</code> dans le navigateur et examinez ses noms de premier niveau. <a class="workflow-map-full" href="/screenshots/download-archive-preparation-help-workflow-2026-10-14.webp" data-light-href="/screenshots/download-archive-preparation-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/download-archive-preparation-help-workflow-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Étapes

1. Ouvrez **Fichiers** dans l’espace de travail des sources et vérifiez que votre rôle vous donne accès aux actions de téléchargement.
2. Sélectionnez les fichiers ou dossiers requis. La barre indique le nombre sélectionné et propose **Télécharger en ZIP**.
3. Choisissez **Télécharger en ZIP** une seule fois. Pour une archive, dosya ouvre le point de terminaison en flux dans un nouvel onglet et affiche **Téléchargement lancé**.
4. Gardez l’onglet ouvert ou le transfert actif pendant que le serveur parcourt les dossiers et commence le flux ZIP. Aucune carte de progression dosya n’est à attendre.
5. Ouvrez la liste de téléchargements du navigateur et cherchez `dosya-download.zip`. Une page d’erreur JSON visible signifie que l’archive a été refusée avant téléchargement.
6. Après la fin du transfert, ouvrez le ZIP et comparez ses noms de premier niveau à la sélection avant de supprimer ou déplacer des originaux.

<figure class="help-screenshot"><a href="/screenshots/download-multi-select-2026-10-12.webp"><img src="/screenshots/download-multi-select-2026-10-12.webp" alt="Liste Fichiers de dosya : deux lignes sélectionnées et action Télécharger en ZIP dans la barre de sélection." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>La barre de sélection de Fichiers montre l’action exacte <strong>Télécharger en ZIP</strong> pour une archive regroupée. <a href="/screenshots/download-multi-select-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

Le navigateur lance un seul téléchargement nommé `dosya-download.zip`. dosya enregistre le transfert d’archive avant l’envoi du flux. Les fichiers et dossiers originaux restent intacts.

Si le nouvel onglet affiche **Too many files to archive at once (max 10000)** ou **Archive too large (max 5 GiB)**, réduisez le dossier ou la sélection et lancez des archives distinctes. **This folder is empty - there's nothing to download** signifie que le dossier n’a aucun fichier téléchargeable. Le message neutre **No items found** peut aussi signifier que tous les candidats sont masqués ou bloqués par un verrou. Revenez à Fichiers et vérifiez visibilité, verrous propres aux fichiers et dossiers ancêtres. Déverrouiller un ancêtre admissible protégé par mot de passe peut aider. Le mode **Mot de passe** ou **Lecture seule** propre à un fichier doit être retiré volontairement par un gestionnaire autorisé pour l’inclure dans le ZIP. Déverrouiller seulement l’aperçu ne l’inclut pas dans une archive.

## Guides associés

- [Choisissez les fichiers et dossiers à archiver](/uploading/download-files)
- [Vérifiez une archive ZIP dosya téléchargée](/uploading/verify-downloaded-archive)
