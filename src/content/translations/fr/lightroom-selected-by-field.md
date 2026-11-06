---
{
  "articleId": "hc-lightroom-selected-by-field",
  "locale": "fr",
  "revision": 1,
  "title": "Trouver qui a sélectionné une photo dans Lightroom",
  "summary": "Synchronisez les sélections, filtrez sur Selected by (dosya), lisez les noms des clients et l’état d’envoi, puis vérifiez la disparition des choix retirés après synchronisation.",
  "category": "integrations",
  "articleSlug": "lightroom-selected-by-field",
  "status": "published",
  "lastReviewed": "2026-10-30",
  "verification": "Sources vérifiées localement le 14/10/2026 dans apps/lightroom/dosya.lrdevplugin/DosyaMetadata.lua, apps/lightroom/dosya.lrdevplugin/DosyaSelections.lua et apps/lightroom/tests/selections_test.lua. Le filtrage Library de Lightroom n’a pas été testé sur un catalogue de production. Vérification ciblée le 23/10/2026 : apps/lightroom/dosya.lrdevplugin/DosyaSelections.lua agrège les noms et l’état d’envoi des clients sélectionnant encore la photo et n’efface ses métadonnées que s’il n’en reste aucun. Seule l’étape de vérification de la désélection a été corrigée ; aucun catalogue ni galerie de production modifié.",
  "related": [
    "hc-lightroom-enable-client-favourites",
    "hc-lightroom-publish-gallery"
  ],
  "keywords": [
    "champ Selected by dans Lightroom",
    "sélections client Lightroom",
    "aide dosya",
    "intégration au stockage cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "871ee4f863d3f2042a5cbe15b96a67bc526cc0d1ae61f82d082a45ed766734c5"
}
---
**Selected by (dosya)** est une métadonnée du module en lecture seule, écrite par **Sync client selections from dosya**. Consultable et recherchable dans Library de Lightroom, elle peut contenir plusieurs noms de clients triés et séparés par des virgules.


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-selected-by-field-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-selected-by-field-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-selected-by-field-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-selected-by-field-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-selected-by-field-help-workflow-2026-10-14.webp" alt="Processus en quatre étapes : synchroniser un choix connu, filtrer Selected by (dosya), lire l’état agrégé avec l’identité de la collection par client et vérifier l’effacement après désélection." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Processus en quatre étapes : synchroniser un choix connu, filtrer Selected by (dosya), lire l’état agrégé avec l’identité de la collection par client et vérifier l’effacement après désélection. <a class="workflow-map-full" href="/screenshots/lightroom-selected-by-field-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-selected-by-field-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-selected-by-field-help-workflow-2026-10-14-dark.webp">Agrandir la capture</a>.</figcaption></figure>

## Étapes

1. Publiez la collection avec les favoris activés, laissez le client choisir des photos, puis choisissez **Library → Plug-in Extras → Sync client selections from dosya**.
2. Attendez **Client selections synced** et vérifiez que le bilan contient les nombres de galeries et de clients voulus.
3. Dans le module **Library** de Lightroom Classic, affichez les métadonnées du module et choisissez **Selected by (dosya)** dans le filtre Metadata ou la liste des champs de recherche.
4. Sélectionnez une valeur client. Une photo choisie par Anna et Ben est enregistrée sous `Anna, Ben` ; utilisez le nom exact affiché pour affiner le résultat.
5. Lisez **Selection status (dosya)** comme état agrégé de la photo : `submitted` signifie qu’au moins un client l’ayant choisie a envoyé sa sélection, `in progress` qu’aucun ne l’a fait. N’attribuez pas `submitted` à chaque nom affiché ; consultez les collections **dosya client selections → _gallery_ - _client_** contenant la photo pour savoir qui l’a choisie, puis vérifiez sa valeur **dosya gallery**.
6. Après la désélection d’une photo par un client, synchronisez à nouveau et vérifiez son retrait de la collection de ce client. Les noms et l’état agrégés reflètent les clients qui la sélectionnent encore ; ils ne s’effacent que s’il n’en reste aucun.

Le module associe les identifiants de fichiers distants aux photos publiées, puis utilise si nécessaire l’UUID Lightroom enregistré dans `source_ref`. Les noms des clients sont ceux saisis par les visiteurs, pas des identités de comptes dosya authentifiées. Les collections par client gardent les appartenances individuelles, même si **Selection status (dosya)** résume tous les clients ayant choisi la photo en une valeur agrégée.


<figure class="help-screenshot"><a href="/screenshots/lightroom-integration-overview-2026-10-13.webp"><img src="/screenshots/lightroom-integration-overview-2026-10-13.webp" alt="Référence « Trouver qui a sélectionné une photo dans Lightroom » : carte de titre de l’intégration Lightroom Classic illustrée d’un diaphragme photo." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Référence « Trouver qui a sélectionné une photo dans Lightroom » : carte de titre de l’intégration Lightroom Classic illustrée d’un diaphragme photo. <a href="/screenshots/lightroom-integration-overview-2026-10-13.webp">Agrandir la capture</a>.</figcaption></figure>

## Résultat attendu

Le filtre Library renvoie les photos actuellement choisies par le client nommé. Les collections par client identifient chacun des auteurs des choix, l’état de la photo suit la règle « au moins un envoi » et une synchronisation ultérieure retire les métadonnées des sélections disparues.

Si le champ reste vide après une synchronisation réussie, vérifiez que la photo appartient à la collection publiée synchronisée. Une erreur de lecture de galerie apparaît dans le bilan ; **Lightroom’s catalog is busy, so the client selections were not written. Try again in a moment.** signifie qu’aucune modification n’a été effectuée.

## Guides associés

- [Activer les favoris client](/integrations/lightroom-enable-client-favourites)
- [Publier une galerie Lightroom](/integrations/lightroom-publish-gallery)