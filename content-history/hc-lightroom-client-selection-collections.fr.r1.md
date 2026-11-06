---
{
  "articleId": "hc-lightroom-client-selection-collections",
  "locale": "fr",
  "revision": 1,
  "title": "Vérifier les collections de sélections par client dans Lightroom",
  "summary": "Inspectez la collection exacte créée pour un client par la synchronisation dosya, ses photos et ses métadonnées, puis vérifiez le retrait des anciens choix aux synchronisations suivantes.",
  "category": "integrations",
  "articleSlug": "lightroom-client-selection-collections",
  "status": "published",
  "lastReviewed": "2026-10-30",
  "verification": "Vérifié dans apps/lightroom/dosya.lrdevplugin/DosyaSelections.lua, apps/lightroom/dosya.lrdevplugin/DosyaPublishServiceProvider.lua, apps/lightroom/dosya.lrdevplugin/DosyaMenu.lua le 14/10/2026. Aucun comportement en production testé ; cette révision attend sa publication.",
  "related": [
    "hc-lightroom-enable-client-favourites",
    "hc-lightroom-publish-gallery"
  ],
  "keywords": [
    "collections de sélections client Lightroom",
    "sélections client Lightroom",
    "aide dosya",
    "intégration au stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "d3287a52e3232aa8f5571fc1d63da1175d1aa1bbef1eaa7bb4fbecabd881e248"
}
---
La synchronisation des sélections crée un ensemble de collections nommé **dosya client selections**. Le module y garde une collection Lightroom ordinaire par paire galerie/client, nommée d’après le titre de galerie et le nom du client. Chaque collection reflète exactement les choix : une synchronisation ultérieure ajoute les nouveaux favoris et retire les photos désélectionnées.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-client-selection-collections-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-client-selection-collections-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-client-selection-collections-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-client-selection-collections-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-client-selection-collections-help-workflow-2026-10-14.webp" alt="Processus de vérification d’une collection Lightroom par client : sélectionnez une galerie dosya, comparez les totaux de synchronisation, vérifiez la collection client et interprétez les métadonnées agrégées des photos." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Le schéma commence par limiter la synchronisation à une collection publiée dosya et finit par la lecture des métadonnées agrégées, séparément de la collection par client. <a class="workflow-map-full" href="/screenshots/lightroom-client-selection-collections-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-client-selection-collections-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-client-selection-collections-help-workflow-2026-10-14-dark.webp">Agrandir la capture</a>.</figcaption></figure>

## Étapes

1. Dans Publish Services, sélectionnez la collection publiée dosya dont vous voulez examiner les clients. La synchronisation se limite à cette galerie ; sans collection dosya active, la commande parcourt toutes les collections publiées dosya du catalogue.
2. Choisissez **Library > Plug-in Extras > Sync client selections from dosya**. Si Lightroom affiche `Connect your dosya account in File > Plug-in Manager.`, reconnectez-vous avant de réessayer.
3. Attendez **Client selections synced**. Lisez les nombres de galeries, de clients, de photos marquées et de photos dont les marques ont été effacées ; les échecs de lecture de galerie et les notes client y figurent aussi.
4. Dans Collections, développez **dosya client selections** et ouvrez `<gallery title> - <client name>`. Les noms en doublon créés lors d’une même exécution reçoivent les suffixes `(2)`, `(3)`, puis les suivants.
5. Comparez les photos aux choix actuels du client dans la galerie. Le module utilise d’abord les identifiants distants des fichiers publiés, et, si cette correspondance ne permet pas d’identifier la photo, utilise l’UUID de la photo Lightroom originale lorsqu’il est disponible.
6. Vérifiez **Selected by (dosya)**, **Selection status (dosya)** et **dosya gallery**. Ces champs sont agrégés par photo : l’état vaut `submitted` si au moins un client ayant choisi cette photo a envoyé sa sélection, et `in progress` seulement si aucun ne l’a fait. Utilisez la collection par client pour distinguer des clients aux états différents.

**Écriture dans le catalogue.** Le module actualise les métadonnées et les collections en une seule écriture, avec un délai de 10 secondes. S’il affiche `Lightroom's catalog is busy, so the client selections were not written. Try again in a moment.`, terminez une autre tâche d’écriture du catalogue et relancez la commande ; ne vous fiez à aucune mise à jour partielle des collections.

**Marques facultatives.** **Set the Pick flag** et **Set color label** sont des options du service de publication. Elles peuvent ajouter Pick et une couleur parmi Red, Yellow, Green, Blue ou Purple pendant la synchronisation ; les désactiver ensuite ne retire pas les marques déjà écrites.

## Résultat attendu

La collection client choisie contient exactement les photos actuellement renvoyées pour cette paire galerie/client, sans favoris obsolètes. Chaque photo sélectionnée indique les clients qui l’ont choisie et les galeries, avec un état d’envoi agrégé.

## Guides associés

- [Activer les favoris client](/integrations/lightroom-enable-client-favourites)
- [Publier une galerie Lightroom](/integrations/lightroom-publish-gallery)