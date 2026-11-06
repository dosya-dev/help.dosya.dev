---
{
  "articleId": "hc-lightroom-catalog-busy",
  "locale": "fr",
  "revision": 1,
  "title": "Réessayer lorsque le catalogue Lightroom est occupé",
  "summary": "Résolvez un conflit d’accès en écriture au catalogue Lightroom sans répéter les importations réussies ni perdre les mises à jour locales différées du module.",
  "category": "integrations",
  "articleSlug": "lightroom-catalog-busy",
  "status": "published",
  "lastReviewed": "2026-10-30",
  "verification": "Sources vérifiées localement le 14/10/2026 dans apps/lightroom/dosya.lrdevplugin/DosyaSelections.lua, apps/lightroom/dosya.lrdevplugin/DosyaGallery.lua, apps/lightroom/dosya.lrdevplugin/DosyaMenu.lua. Le parcours « Réessayer lorsque le catalogue Lightroom est occupé » n’a pas été testé en production ; cette révision attend sa publication.",
  "related": [
    "hc-lightroom-connect-catalog",
    "hc-lightroom-publish-gallery"
  ],
  "keywords": [
    "catalogue Lightroom occupé",
    "dépannage de connexion et publication Lightroom",
    "aide dosya",
    "intégration au stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "e81253f8bc85dde325561b6272e54ae8e21c4b7007ee938a58dd54491d61020c"
}
---
Un catalogue occupé signifie que Lightroom Classic refuse un accès en écriture soumis à un délai. Cela peut empêcher la synchronisation des sélections client ou le marquage de photos déjà importées pour republication, sans signifier que l’importation réseau a échoué.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-catalog-busy-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-catalog-busy-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-catalog-busy-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-catalog-busy-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-catalog-busy-help-workflow-2026-10-14.webp" alt="Processus de reprise quand le catalogue Lightroom est occupé : lisez le message complet et identifiez l’opération différée. Terminez la tâche qui détient l’accès en écriture. Relancez la synchronisation pour récupérer les choix actuels dans la galerie. Vérifiez les marques ou l’inscription dans la galerie et la fin de l’attente." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Le schéma va de « Lisez le message complet de catalogue occupé et identifiez l’opération différée » à « Vérifiez les marques ou l’inscription dans la galerie et la fin de l’attente ». <a class="workflow-map-full" href="/screenshots/lightroom-catalog-busy-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-catalog-busy-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-catalog-busy-help-workflow-2026-10-14-dark.webp">Agrandir la capture</a>.</figcaption></figure>

## Étapes

1. Lisez tout le message de catalogue occupé : les sélections client n’ont-elles pas été écrites, ou les photos importées pas marquées pour republication ?
2. Terminez une autre opération Lightroom pouvant détenir l’accès en écriture : enregistrement de métadonnées, importation, publication ou tâche d’un autre module.
3. Attendez un instant sans fermer le catalogue, puis sélectionnez la même collection dosya ou le même contexte de commande que lors de l’échec.
4. Pour la synchronisation des sélections, relancez **Sync client selections from dosya** ; le module récupère à nouveau les sélections de galerie avant une nouvelle écriture unique dans le catalogue.
5. Pour un avertissement de publication, inspectez **Modified Photos to Re-Publish** et **New Photos to Publish**, puis choisissez encore **Publish**, comme l’indique le message.
6. Vérifiez la mise à jour différée du catalogue : les marques client apparaissent ou les photos importées sont inscrites dans la galerie et quittent la file de republication.

L’erreur exacte de synchronisation des sélections est **Lightroom’s catalog is busy, so the client selections were not written. Try again in a moment.** La publication peut plutôt avertir que des fichiers importés n’ont pas été marqués pour republication ; leurs octets peuvent déjà être dans dosya, donc les supprimer ou les réimporter à la main peut semer la confusion. Relancez la commande Lightroom indiquée.

## Résultat attendu

L’écriture différée aboutit une fois l’accès libéré. Les champs et collections de sélections client reflètent le serveur, ou la publication suivante inscrit les photos déjà importées et efface l’état de republication.

## Guides associés

- [Connecter Lightroom](/integrations/lightroom-connect-catalog)
- [Publier une galerie Lightroom](/integrations/lightroom-publish-gallery)