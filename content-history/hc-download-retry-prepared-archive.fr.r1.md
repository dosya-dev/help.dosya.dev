---
{
  "articleId": "hc-download-retry-prepared-archive",
  "locale": "fr",
  "revision": 1,
  "title": "Relancez un téléchargement d’archive en échec",
  "summary": "Recréez la sélection initiale dans Fichiers et lancez un nouveau ZIP en flux après un échec. dosya ne garde pas de tâche préparée avec expiration à rouvrir.",
  "category": "uploading",
  "articleSlug": "download-retry-prepared-archive",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Sources examinées localement le 2026-10-15. Le comportement en production n’a pas été testé pour cette révision. Vérification dans : apps/web/src/lib/archive-download.ts, apps/web/src/pages/files.tsx, apps/web/src/pages/files.download.test.tsx, apps/api/src/pages/api/files/download-archive.ts.",
  "related": [
    "hc-download-files",
    "hc-verify-downloaded-archive"
  ],
  "keywords": [
    "relancer le téléchargement d’une archive préparée",
    "préparer et vérifier un téléchargement",
    "aide dosya",
    "importation de fichiers"
  ],
  "sourceRevision": 5,
  "sourceHash": "81b69200ece67f48f7fa7378ef7706ddb483fb6fc28828304fb1674e0b63977c"
}
---
Un ZIP dosya est envoyé directement en flux au navigateur. Il n’existe ni tâche de préparation stockée, ni page de fin réutilisable, ni minuterie d’expiration d’archive. Si l’onglet affiche une erreur ou le transfert échoue, revenez à la vue Fichiers actuelle et soumettez une sélection à jour.

Au-delà de 300 identifiants, la sélection est divisée en parties d’au plus 300. Une action ne peut lancer plus de 20 téléchargements ZIP. Les identifiants de dossiers et de fichiers sont répartis séparément : le nombre exact de parties peut dépasser le total simplement divisé par 300.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/download-retry-prepared-archive-help-workflow-2026-10-14.webp" data-light-href="/screenshots/download-retry-prepared-archive-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/download-retry-prepared-archive-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/download-retry-prepared-archive-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/download-retry-prepared-archive-help-workflow-2026-10-14.webp" alt="Relance en quatre étapes : échec noté, sélection actuelle réduite, départs automatiques des parties sur 11,6 secondes au plus et examen d’un bilan d’échec limité aux nombres." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Lancez un nouveau flux depuis une sélection réduite, laissez la séquence automatique se terminer et comparez le contenu des ZIP. Le bilan d’échec indique des nombres, pas les parties concernées. <a class="workflow-map-full" href="/screenshots/download-retry-prepared-archive-help-workflow-2026-10-14.webp" data-light-href="/screenshots/download-retry-prepared-archive-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/download-retry-prepared-archive-help-workflow-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Étapes

1. Fermez l’onglet d’erreur ou annulez le transfert en échec du navigateur, mais notez sa réponse exacte avant de réessayer.
2. Revenez à **Fichiers** et rouvrez le dossier initial pour sélectionner des éléments encore existants et actuellement visibles avec votre rôle.
3. Resélectionnez les lignes source. Si la réponse précédente indiquait la limite de 10 000 entrées ou 5 Gio, répartissez le contenu en dossiers ou lots plus petits.
4. Choisissez **Télécharger en ZIP** une fois. Si dosya refuse plus de 20 téléchargements dans le navigateur, sélectionnez moins d’identifiants et recommencez après la fin du lot réduit.
5. Pour une sélection divisée, laissez la séquence automatique du navigateur se dérouler : les parties démarrent à 400 millisecondes d’intervalle et le dernier cadre masqué se stabilise quatre secondes après son lancement. Cela prend `(N - 1) × 400 ms + 4 s`, soit environ 11,6 secondes pour le maximum autorisé de 20 parties.
6. Vérifiez la liste de téléchargements, ouvrez chaque ZIP terminé et comparez le contenu à la sélection. En cas d’échec d’une partie, dosya donne seulement des nombres. Relancez un sous-ensemble connu et volontairement réduit pour identifier les manquants.

<figure class="help-screenshot"><a href="/screenshots/download-multi-select-2026-10-12.webp"><img src="/screenshots/download-multi-select-2026-10-12.webp" alt="Barre de sélection de Fichiers dosya : deux éléments et bouton Télécharger en ZIP pour lancer un nouveau flux d’archive." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>Recréez la sélection dans Fichiers et utilisez <strong>Télécharger en ZIP</strong>. Un transfert antérieur du navigateur n’est pas une tâche d’archive dosya enregistrée. <a href="/screenshots/download-multi-select-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

Chaque partie acceptée apparaît comme un nouveau téléchargement du navigateur. Pour une partie, la notification dit **Votre navigateur prépare le fichier ZIP.** Pour plusieurs : **Trop d’éléments pour un seul fichier. Archives ZIP à recevoir : N.**

**Cette sélection nécessiterait N téléchargements distincts. Une action ne peut en lancer que 20.** est un refus du client : réduisez le nombre de lignes sélectionnées. **Téléchargements lancés : X sur N.** signifie qu’au moins une partie a affiché une erreur au lieu de devenir un téléchargement. Le bilan n’identifie ni partie en échec ni identifiants source. Comparez le contenu des ZIP terminés à la sélection initiale, ou relancez des lots connus volontairement réduits. Relancer peut produire un autre ZIP complet : retirez les doublons locaux seulement après ouverture et comparaison.

## Guides associés

- [Lancez un nouveau téléchargement depuis Fichiers](/uploading/download-files)
- [Vérifiez une archive ZIP dosya téléchargée](/uploading/verify-downloaded-archive)
