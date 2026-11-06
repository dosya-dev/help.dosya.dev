---
{
  "articleId": "hc-desktop-sync-invalid-name",
  "locale": "fr",
  "revision": 1,
  "title": "Corriger une erreur de nom invalide dans la synchronisation sur ordinateur",
  "summary": "Appuyez-vous sur l’erreur exacte de synchronisation pour décider s’il faut renommer l’élément, relancez la synchronisation et vérifiez que le chemin corrigé apparaît dans le cloud.",
  "category": "desktop",
  "articleSlug": "desktop-sync-invalid-name",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Code source examiné localement le 2026-10-15 dans apps/desktop/src/main/sync/index.ts, apps/desktop/src/renderer/pages/SyncPage.tsx, apps/api/src/pages/api/upload/init.ts, apps/api/src/pages/api/sync/commit.ts, apps/api/src/lib/entity-name.ts et apps/api/src/lib/validation-policy.generated.ts. Le traitement des noms invalides en production n’a pas été retesté.",
  "related": [
    "hc-desktop-sync-issues",
    "hc-desktop-sync-conflicts"
  ],
  "keywords": [
    "synchronisation sur ordinateur nom invalide",
    "détails des erreurs de synchronisation sur ordinateur",
    "aide dosya",
    "stockage cloud sur ordinateur"
  ],
  "sourceRevision": 6,
  "sourceHash": "1593ca1d3e90265e18e0c668f2da80557da33bda9f6b934a147ec7747f23be81"
}
---
Un nom inhabituel n’est pas forcément invalide. Consultez le message exact dans **Problèmes** avant tout renommage : le service d’importation corrige certains caractères et les règles locales varient selon le système d’exploitation.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-sync-invalid-name-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-sync-invalid-name-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-sync-invalid-name-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-sync-invalid-name-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-sync-invalid-name-help-workflow-2026-10-14.webp" alt="Parcours en quatre étapes : repérer le problème, raccourcir le nom de plus de 255 caractères, utiliser Retry pour la paire, puis vérifier le résultat dans le cloud." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Corrigez l’erreur de nom enregistrée, préparez tous les éléments en échec, puis utilisez **Retry** pour la paire et vérifiez ce chemin. <a class="workflow-map-full" href="/screenshots/desktop-sync-invalid-name-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-sync-invalid-name-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-sync-invalid-name-help-workflow-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Avant de commencer

Ouvrez **Synchronisation** et dépliez la pastille **N files not synced**. La liste **N files could not be synced** affiche le chemin, l’erreur du serveur ou du système, puis **nouvelle tentative prévue** ou **won’t retry**. Gardez une copie avant de renommer un chemin utilisé par une autre application.

Le point de terminaison d’importation directe de dosya retire les espaces aux extrémités, remplace `/` et `\` par `_`, supprime les caractères de contrôle et remplace un nom égal à `.` ou `..` par `_`. Si le nom de fichier est alors vide, le service renvoie **file_name is required** ; s’il dépasse 255 caractères, **Name too long (max 255)**. Cette règle serveur ne rejette pas systématiquement `<`, `>`, les guillemets doubles ou les apostrophes.

## Étapes

1. Dépliez la liste des fichiers en échec de la paire et repérez l’élément non synchronisé. **Réessayer** agit sur toutes les erreurs de cette paire.
2. Copiez le chemin complet et l’erreur exacte avant de décider s’il faut renommer l’élément.
3. Pour **Name too long (max 255)**, réduisez le nom final à 255 caractères maximum en gardant toute extension utile.
4. Si le système de fichiers local refuse le nom, retirez seulement le caractère ou la forme de chemin signalés par le système d’exploitation. Gardez un nom unique dans le dossier.
5. Revenez à la paire. Utilisez son unique commande **Réessayer** seulement quand tous les éléments en échec sont prêts à être relancés. Évitez **Effacer** : cette commande efface seulement les problèmes enregistrés.
6. Vérifiez que la ligne disparaît après le transfert, puis contrôlez le chemin corrigé dans le cloud, la taille du fichier et la lisibilité du contenu.

Un élément en échec fait normalement l’objet de cinq nouvelles tentatives au plus avant que le registre n’indique **won’t retry**. Renommer de nombreux fichiers selon une liste générique de compatibilité peut créer des changements inutiles ou des collisions. Corrigez d’abord un chemin représentatif.

## Résultat attendu

L’élément corrigé est importé sous le nom unique prévu et disparaît de la liste des fichiers en échec. L’original local reste disponible sous son nouveau nom. Les autres fichiers restent inchangés.

Si l’élément renommé ne se synchronise toujours pas, notez l’erreur exacte. Un séparateur a peut-être déjà été corrigé. Un problème de droits, de collision, de longueur du chemin ou de fichier verrouillé exige une autre solution.

## Guides associés

- [Diagnostiquer les problèmes de synchronisation](/desktop/sync-issues)
- [Régler les conflits](/desktop/sync-conflicts)
