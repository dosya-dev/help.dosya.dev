---
{
  "articleId": "hc-lightroom-sync-client-selections",
  "locale": "fr",
  "revision": 1,
  "title": "Synchroniser les sélections client dosya dans Lightroom",
  "summary": "Importez les favoris client dans les métadonnées en lecture seule et les collections par client, ajoutez au besoin Pick ou une couleur et vérifiez le bilan de synchronisation.",
  "category": "integrations",
  "articleSlug": "lightroom-sync-client-selections",
  "status": "published",
  "lastReviewed": "2026-10-30",
  "verification": "Sources vérifiées localement le 14/10/2026 dans apps/lightroom/dosya.lrdevplugin/DosyaSelections.lua, apps/lightroom/dosya.lrdevplugin/DosyaPublishServiceProvider.lua, apps/lightroom/dosya.lrdevplugin/DosyaMetadata.lua, apps/lightroom/tests/selections_test.lua et apps/api/src/lib/galleries/limits.ts. Le parcours « Synchroniser les sélections client dosya dans Lightroom » n’a pas été testé en production ; cette révision attend sa publication.",
  "related": [
    "hc-lightroom-enable-client-favourites",
    "hc-lightroom-publish-gallery"
  ],
  "keywords": [
    "synchroniser les sélections client Lightroom",
    "sélections client Lightroom",
    "aide dosya",
    "intégration au stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "5bb0924ceef3857ef87fe7350cda33c193b303ad9598df780c82ec739b3bb351"
}
---
La commande de synchronisation lit les favoris dosya et effectue une seule écriture dans le catalogue Lightroom. Elle actualise les métadonnées du module et une collection par client, avec ajout facultatif de marques Pick ou d’un libellé de couleur choisi.


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-sync-client-selections-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-sync-client-selections-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-sync-client-selections-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-sync-client-selections-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-sync-client-selections-help-workflow-2026-10-14.webp" alt="Processus en quatre étapes : choisir les paramètres des marques, lancer Sync client selections from dosya, lire les totaux et inspecter les collections client." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Processus en quatre étapes : choisir les paramètres des marques, lancer Sync client selections from dosya, lire les totaux et inspecter les collections client. <a class="workflow-map-full" href="/screenshots/lightroom-sync-client-selections-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-sync-client-selections-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-sync-client-selections-help-workflow-2026-10-14-dark.webp">Agrandir la capture</a>.</figcaption></figure>

## Étapes

1. Ouvrez les paramètres du service de publication et choisissez si **Set the Pick flag** ou **Set color label** doit modifier les métadonnées à la prochaine synchronisation des sélections.
2. Pour une seule galerie, sélectionnez sa collection publiée dosya. Sans collection dosya sélectionnée, la commande parcourt toutes les collections publiées du module.
3. Choisissez **Library → Plug-in Extras → Sync client selections from dosya**.
4. Attendez la lecture des clients et identifiants de fichiers de chaque galerie. Une erreur d’authentification qui arrête le lot n’écrit rien ; les échecs non bloquants de galeries figurent dans le bilan final.
5. Lisez **Client selections synced** et les nombres de galeries, de clients, de photos sélectionnées et de sélections effacées. Les notes client sont ajoutées une seule fois, avec une limite de 500 unités UTF-16.
6. Inspectez **dosya client selections** et ses collections enfants `_gallery_ - _client_`, puis vérifiez **Selected by (dosya)** et **Selection status (dosya)** sur des photos représentatives.

Le serveur autorise au plus 200 clients nommés par galerie. Le module stocke les noms saisis par les clients, pas des identités de comptes vérifiées. Le champ **Selection status (dosya)** d’une photo est agrégé : `submitted` si au moins un client l’ayant choisie a envoyé sa sélection, `in progress` seulement si aucun ne l’a fait. Consultez les collections par client contenant la photo pour savoir qui l’a choisie ; le champ agrégé n’attribue pas l’envoi à un client précis. Désélectionner puis synchroniser retire les métadonnées et appartenances aux collections devenues obsolètes.


<figure class="help-screenshot"><a href="/screenshots/lightroom-integration-overview-2026-10-13.webp"><img src="/screenshots/lightroom-integration-overview-2026-10-13.webp" alt="Référence « Synchroniser les sélections client dosya dans Lightroom » : carte de titre de l’intégration Lightroom Classic illustrée d’un diaphragme photo." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Référence « Synchroniser les sélections client dosya dans Lightroom » : carte de titre de l’intégration Lightroom Classic illustrée d’un diaphragme photo. <a href="/screenshots/lightroom-integration-overview-2026-10-13.webp">Agrandir la capture</a>.</figcaption></figure>

## Résultat attendu

Chaque collection client contient exactement ses choix actuels. Les photos concernées affichent les bonnes métadonnées dosya en lecture seule, les marques Pick ou de couleur suivent les paramètres du service, et le bilan précise les sélections effacées et les échecs partiels de lecture des galeries.

Face à **Lightroom’s catalog is busy, so the client selections were not written. Try again in a moment.**, terminez les autres écritures du catalogue et réessayez. Un message de reconnexion après 401 exige une nouvelle autorisation Lightroom ; répéter la synchronisation ne peut pas réactiver une clé révoquée.

## Guides associés

- [Activer les favoris client](/integrations/lightroom-enable-client-favourites)
- [Publier une galerie Lightroom](/integrations/lightroom-publish-gallery)