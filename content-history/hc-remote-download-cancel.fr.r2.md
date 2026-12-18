---
{
  "articleId": "hc-remote-download-cancel",
  "locale": "fr",
  "revision": 2,
  "title": "Annulez un téléchargement à distance actif",
  "summary": "Annulez un téléchargement à distance en attente ou en cours. Comprenez ce qui se passe s’il finit avant l’annulation et retirez sa ligne finale sans supprimer le fichier déjà terminé.",
  "category": "integrations",
  "articleSlug": "remote-download-cancel",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "Revue locale le 2026-10-14 du guide « Annulez un téléchargement à distance actif » face à l’implémentation publiée : `apps/web/src/pages/integrations/remote-download.tsx`, `apps/api/src/pages/api/remote-downloads/[id].ts`, `apps/api/src/lib/remote-download/durable-object.ts`. L’interface de production reste routée par `apps/web/src/router.tsx` et les gestionnaires API correspondants. Aucun comportement non publié n’est décrit. Révision du 18/12/2026 pour les limites de téléchargement à distance selon le forfait, dans apps/api/src/lib/remote-download/daily-cap.ts.",
  "related": [
    "hc-remote-download",
    "hc-storage-usage"
  ],
  "keywords": [
    "annuler téléchargement à distance",
    "opérations de téléchargement à distance",
    "aide dosya",
    "intégration stockage cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "a6f2ad1329ac6b395892df84e79f0103405fc73b8281c1cd244a2abbc643691b"
}
---
Dans le tableau publié de téléchargement à distance, le X a deux fonctions : **Annuler le téléchargement** sur une ligne active, **Retirer de la liste** sur une ligne terminée, en erreur ou annulée. Aucune boîte de confirmation n’apparaît.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/remote-download-cancel-help-workflow-2026-10-14.webp" data-light-href="/screenshots/remote-download-cancel-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/remote-download-cancel-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/remote-download-cancel-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/remote-download-cancel-help-workflow-2026-10-14.webp" alt="Processus d’annulation de téléchargement : repérez la ligne active par nom de fichier et heure de début, puis vérifiez l’espace de travail. Cliquez une fois sur son X quand l’infobulle dit Cancel download. Pour Cancelled, vérifiez qu’aucun fichier partiel n’a été enregistré à destination. Pour Done, gardez ou supprimez le fichier séparément : retirer la ligne masque seulement l’historique." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Ce processus annule un téléchargement à distance actif. Repérez la ligne par nom de fichier et heure de début, puis vérifiez l’espace de travail. Cliquez une seule fois sur son X quand l’infobulle indique Annuler le téléchargement. Pour Annulé, vérifiez qu’aucun fichier partiel n’a été enregistré à destination. Pour Terminé, gardez ou supprimez le fichier séparément : retirer la ligne masque seulement l’historique. <a class="workflow-map-full" href="/screenshots/remote-download-cancel-help-workflow-2026-10-14.webp" data-light-href="/screenshots/remote-download-cancel-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/remote-download-cancel-help-workflow-2026-10-14-dark.webp">Agrandir la capture d’écran</a>.</figcaption></figure>

## Avant de commencer

Utilisez le compte dosya qui a lancé le téléchargement. Un autre membre reçoit **Only the person who started this download can remove it**, même s’il peut voir l’espace de travail.

Les tâches en attente, en téléchargement ou en finalisation sont actives. L’annulation est tentée sans garantie, jusqu’à une limite précise de validation. Si la fin la devance, la ligne reste à l’état **Terminé** et le fichier enregistré est conservé.

## Étapes

1. Ouvrez **Intégrations → Téléchargement à distance** dans l’espace de travail affiché à l’envoi. Repérez le nom du fichier et l’heure de début.
2. Vérifiez l’état **Queued**, **Downloading** ou **Finalizing** et l’infobulle **Annuler le téléchargement** du X.
3. Cliquez une fois sur le X. La page envoie aussitôt l’annulation, sans autre confirmation.
4. Attendez l’actualisation suivante, toutes les trois secondes tant qu’une tâche est active sur la page. Lisez l’état obtenu au lieu de supposer l’annulation réussie.
5. Si l’état devient **Annulé**, vérifiez qu’aucun fichier issu de cette tâche n’a été enregistré dans le dossier choisi. Le stockage partiel du téléchargement distant est nettoyé.
6. Si la ligne affiche **Terminé**, gardez ou supprimez séparément le fichier complet. N’utilisez le X de la ligne finale que pour masquer la tâche avec **Retirer de la liste**.

<figure class="help-screenshot"><a href="/screenshots/remote-downloads-overview-2026-10-13.webp"><img src="/screenshots/remote-downloads-overview-2026-10-13.webp" alt="Vue d’ensemble de Remote Downloads dans dosya, pour annuler un téléchargement à distance actif." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Vue d’ensemble de Remote Downloads dans dosya, pour annuler un téléchargement à distance actif. <a href="/screenshots/remote-downloads-overview-2026-10-13.webp">Agrandir la capture d’écran</a>.</figcaption></figure>

## Résultat attendu

Si l’annulation arrive à temps, elle arrête le transfert, supprime le stockage partiel et laisse la ligne à l’état **Annulé**. Si la fin l’emporte, la ligne reste à l’état **Terminé** et le fichier intact. Retirer une ligne finale ne masque que l’historique : cela ne supprime pas le fichier complet et ne rend pas le lancement que la tâche a utilisé dans les décomptes sur 24 heures glissantes.

Si le X affiche **Impossible de retirer le téléchargement**, rechargez l’espace de travail et vérifiez que vous utilisez le compte qui a lancé la tâche. Ne multipliez pas les clics avant de connaître l’issue de la finalisation.

## Guides associés

- [Téléchargez un fichier depuis une URL distante](/integrations/remote-download)
- [Comprenez les limites de stockage](/uploading/storage-usage)
