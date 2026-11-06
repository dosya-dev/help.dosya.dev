---
{
  "articleId": "hc-extension-save-confirmation-missing",
  "locale": "fr",
  "revision": 1,
  "title": "Vérifier un enregistrement de l’extension sans confirmation",
  "summary": "Sans notification, consultez Recent saves, lisez l’état exact de la file et relancez la ligne existante sans créer une autre capture.",
  "category": "extension",
  "articleSlug": "extension-save-confirmation-missing",
  "status": "published",
  "lastReviewed": "2026-10-30",
  "verification": "Code source examiné localement le 2026-10-14 dans apps/extension/src/entrypoints/popup/components/RecentSaves.tsx, apps/extension/src/entrypoints/popup/state.ts, apps/extension/src/lib/upload/one-shot.ts, apps/extension/src/lib/queue/runner.ts, apps/extension/src/lib/background/handlers.ts, apps/extension/src/entrypoints/background.ts. Le parcours « Vérifier un enregistrement de l’extension sans confirmation » n’a pas été testé en production ; cette révision attend sa publication.",
  "related": [
    "hc-extension-reconnect",
    "hc-extension-permissions"
  ],
  "keywords": [
    "confirmation enregistrement extension absente",
    "dépannage extension navigateur",
    "aide dosya",
    "importer fichier navigateur"
  ],
  "sourceRevision": 5,
  "sourceHash": "ebbb33fb36f9995721a42a8a20a3aebc65b8e1add16e0c727d6ddc7b3b14b86d"
}
---
L’absence de notification système ne signifie pas un échec. Safari n’a pas d’API de notification d’extension ; d’autres navigateurs peuvent les masquer alors que la confirmation d’importation reste dans **Recent saves**.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/extension-save-confirmation-missing-help-workflow-2026-10-14.webp" data-light-href="/screenshots/extension-save-confirmation-missing-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/extension-save-confirmation-missing-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/extension-save-confirmation-missing-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/extension-save-confirmation-missing-help-workflow-2026-10-14.webp" alt="Quatre panneaux : trouver le nom généré, lire son état dans la file, relancer la ligne existante et ouvrir le fichier terminé via son identifiant." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Sans notification, utilisez Recent saves comme confirmation et relancez l’importation enregistrée plutôt que de recapturer la page. <a class="workflow-map-full" href="/screenshots/extension-save-confirmation-missing-help-workflow-2026-10-14.webp" data-light-href="/screenshots/extension-save-confirmation-missing-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/extension-save-confirmation-missing-help-workflow-2026-10-14-dark.webp">Agrandir la capture d’écran</a>.</figcaption></figure>

## Étapes

1. Ouvrez la fenêtre et trouvez le nom généré sous **Recent saves**, sans chercher un nom saisi : l’extension ne permet pas de nommer le fichier avant l’enregistrement.
2. Patientez pendant les états **Waiting for network**, **Rate limited** ou **Finishing an earlier attempt** actifs. L’état de la file s’actualise environ toutes les deux secondes.
3. Si la ligne indique **Signed out**, reconnectez-vous et revenez-y. Si elle indique **Capture is gone**, ses octets stockés ont disparu et elle ne peut pas se terminer.
4. Pour un échec d’importation qui peut être relancé, choisissez **Retry now** une fois : l’élément garde son identité d’idempotence. Une relance après un blocage lié à une permission d’image recapture la source et remplace sa ligne en échec ; répéter vous-même l’action sur la page crée toujours un élément distinct.
5. Quand la coche de fin apparaît, cliquez sur le corps de la ligne. Son lien mène directement à `app.dosya.dev/files?view=<fileId>`.
6. Vérifiez le fichier exact et sa destination dans dosya. Fiez-vous à la ligne si aucune notification système **Saved to dosya** n’est apparue.

<figure class="help-screenshot"><a href="/screenshots/extension-consent-2026-10-10.webp"><img src="/screenshots/extension-consent-2026-10-10.webp" alt="Page d’autorisation dosya utilisée quand l’état Signed out exige une nouvelle connexion." width="448" height="554" loading="lazy" decoding="async" /></a><figcaption>Après connexion, revenez à la ligne en échec existante et choisissez Retry now au lieu de recapturer. <a href="/screenshots/extension-consent-2026-10-10.webp">Agrandir la capture d’écran</a>.</figcaption></figure>

## Résultat attendu

La ligne initiale ouvre un fichier terminé ou indique une raison précise d’arrêt définitif. Une notification masquée, notamment sur Safari, ne provoque plus une seconde capture inutile.

La fenêtre montre uniquement les dix dernières lignes locales. Des confirmations plus anciennes peuvent encore exister dans dosya après avoir quitté cette vue abrégée.

## Guides associés

- [Reconnecter l’extension navigateur](/extension/extension-reconnect)
- [Examiner les permissions de l’extension](/extension/extension-permissions)