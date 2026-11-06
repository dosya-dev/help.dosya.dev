---
{
  "articleId": "hc-mobile-file-remove-local-copy",
  "locale": "fr",
  "revision": 1,
  "title": "Supprimer sans risque un téléchargement mobile inutile",
  "summary": "Videz sans risque le cache des fichiers mobiles. La commande agit sur tout le cache, sans supprimer les copies enregistrées dans la galerie ou Fichiers.",
  "category": "files",
  "articleSlug": "mobile-file-remove-local-copy",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Sources vérifiées localement le 2026-10-14 : apps/mobile/app/(tabs)/settings.tsx, apps/mobile/src/files/cacheControl.ts, apps/mobile/src/files/fileCache.ts, apps/mobile/src/files/cachePolicy.ts, apps/mobile/src/upload/store.ts. Comportement en production non testé ; révision en attente de publication.",
  "related": [
    "hc-mobile-browse",
    "hc-mobile-download-file"
  ],
  "keywords": [
    "supprimer une copie locale de fichier mobile",
    "gestion détaillée des fichiers mobiles",
    "aide dosya",
    "stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "794c5e7d25f8bb5081604cc28821239a6ec8349698650a75380b509e79e2af25"
}
---
L’application mobile ne propose pas d’action **Remove local copy** par fichier. Utilisez **Paramètres** → **Stockage** → **Espace occupé par le cache** → **Effacer** pour vider ensemble les caches reconstituables de l’application.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-file-remove-local-copy-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-file-remove-local-copy-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-file-remove-local-copy-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-file-remove-local-copy-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-file-remove-local-copy-help-workflow-2026-10-14.webp" alt="Processus de vidage du cache : stockage occupé, vérification de l’absence de ligne en attente, en cours, préparée ou en erreur réessayable, Effacer, Cache vidé et vérification cloud." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Processus de vidage : vérifiez **Espace occupé par le cache**, terminez ou résolvez chaque ligne d’importation pouvant être réessayée, touchez **Effacer**, vérifiez **Cache vidé**, puis rouvrez le fichier cloud. <a class="workflow-map-full" href="/screenshots/mobile-file-remove-local-copy-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-file-remove-local-copy-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-file-remove-local-copy-help-workflow-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

Cette action ne supprime pas les copies enregistrées dans Téléchargements sur Android, sur une carte SD, dans Fichiers sur iOS, dans Photos ou dans la galerie. Hors du cache privé de dosya, elles doivent être supprimées dans l’application système correspondante.

## Étapes

1. Ouvrez **Paramètres** et trouvez **Espace occupé par le cache** sous **Stockage**.
2. Lisez la taille mesurée du cache : miniatures, fichiers ouverts, copies temporaires, données d’extraction Live Photo et cache Vault déchiffré.
3. Avant de vider, terminez ou résolvez chaque ligne d’importation `queued`, `uploading`, préparée ou `error` pouvant être réessayée. dosya refuse les transferts actifs, mais une ligne en erreur seule ne bloque pas l’action.
4. Touchez **Effacer** et attendez **Cache vidé** sans quitter pendant que le bouton affiche **Vidage…**.
5. Vérifiez que la valeur mesurée baisse. Le nettoyage fait au mieux : certains octets peuvent rester si le système refuse de supprimer un composant.
6. Rouvrez un fichier cloud sans restriction et vérifiez qu’il se télécharge à nouveau sans modifier la copie serveur.

### Protection pendant le nettoyage

Une ligne d’importation inachevée peut pointer vers la seule copie préparée d’un fichier reçu d’une autre application. Si un élément est `queued` ou `uploading`, le nettoyage s’arrête avec **Un import est en cours. Attendez qu’il se termine, puis videz le cache.**

Le nettoyage général du cache de fichiers reçoit les URI des lignes non terminées. Les nettoyages précédents de Live Photo, du stockage temporaire et de Vault ignorent cette liste. Une source préparée ou en erreur réessayable dans ces zones peut être supprimée alors que sa ligne reste. Terminez l’importation, supprimez la ligne en échec après avoir gardé son original ailleurs, ou assurez-vous qu’aucune ligne préparée/en erreur réessayable ne dépend du cache avant de toucher **Effacer**. Chaque nettoyage fait au mieux : un échec n’arrête pas les étapes suivantes.

### Ce qui est irréversible

Les téléchargements en cache peuvent être récupérés à nouveau sur le serveur. Le fichier cloud, les commentaires, les versions, les liens de partage et l’adhésion à l’espace de travail restent inchangés. Supprimer une copie externe dans Fichiers/Téléchargements/Galerie est distinct et peut être irréversible selon sa corbeille.

## Résultat attendu

Les données réutilisables et temporaires du cache dosya sont supprimées dans la mesure du possible. Les fichiers cloud restent disponibles. Le contrôle préalable ayant éliminé toute dépendance des lignes préparées ou en erreur réessayables au stockage du cache, aucune source en attente n’est perdue. Les exports restent dans leurs destinations système jusqu’à leur suppression sur place.

## Guides associés

- [Parcourir les fichiers sur mobile](/files/mobile-browse-files)
- [Télécharger un fichier sur mobile](/files/mobile-download-file)
