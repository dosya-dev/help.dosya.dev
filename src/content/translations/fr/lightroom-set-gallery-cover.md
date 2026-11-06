---
{
  "articleId": "hc-lightroom-set-gallery-cover",
  "locale": "fr",
  "revision": 1,
  "title": "Définir la couverture d’une galerie Lightroom",
  "summary": "Sélectionnez une photo déjà publiée, lancez Set as gallery cover, vérifiez la confirmation et assurez-vous que la galerie publique s’ouvre avec cette couverture.",
  "category": "integrations",
  "articleSlug": "lightroom-set-gallery-cover",
  "status": "published",
  "lastReviewed": "2026-10-30",
  "verification": "Sources vérifiées localement le 14/10/2026 dans apps/lightroom/dosya.lrdevplugin/DosyaMenu.lua, apps/lightroom/dosya.lrdevplugin/Info.lua, apps/api/src/pages/api/galleries/[id].ts et apps/api/src/lib/galleries/store.ts. Le parcours « Définir la couverture d’une galerie Lightroom » n’a pas été testé en production ; cette révision attend sa publication.",
  "related": [
    "hc-lightroom-publish-gallery",
    "hc-lightroom-edit-gallery-options"
  ],
  "keywords": [
    "définir la couverture d’une galerie Lightroom",
    "cycle de vie des galeries Lightroom",
    "aide dosya",
    "intégration au stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "aa99c762c3b3bba43ca17177af073e68e450f46ae8e35cb96f5c99a5787c4480"
}
---
La commande de couverture accepte la photo cible actuelle de Lightroom uniquement si elle est déjà publiée dans la collection dosya sélectionnée. Elle ne peut utiliser ni une photo non publiée ni une photo publiée dans une autre galerie.


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-set-gallery-cover-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-set-gallery-cover-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-set-gallery-cover-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-set-gallery-cover-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-set-gallery-cover-help-workflow-2026-10-14.webp" alt="Processus en quatre étapes : sélectionner une collection publiée et une photo, choisir Set as gallery cover, distinguer la réussite de l’erreur de photo non publiée." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Processus en quatre étapes : sélectionner une collection publiée et une photo, choisir Set as gallery cover, distinguer la réussite de l’erreur de photo non publiée. <a class="workflow-map-full" href="/screenshots/lightroom-set-gallery-cover-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-set-gallery-cover-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-set-gallery-cover-help-workflow-2026-10-14-dark.webp">Agrandir la capture</a>.</figcaption></figure>

## Étapes

1. Dans le module **Library**, sélectionnez la collection publiée dosya voulue dans le panneau **Publish Services**.
2. Publiez la collection au moins une fois. Sans identifiant de galerie distante, le module affiche **Select a dosya.dev published collection in the Publish Services panel first, then publish it at least once.**
3. Définissez une photo déjà publiée comme photo cible. Sélectionner simplement une image locale non publiée ne suffit pas.
4. Choisissez **Library → Plug-in Extras → Set as gallery cover**.
5. Attendez **Gallery cover updated**. **This photo is not published in this gallery yet. Publish first.** signifie que l’enregistrement de la photo publiée est introuvable dans cette collection.
6. Ouvrez le lien de galerie dans un navigateur sans session connectée et vérifiez que l’image voulue sert de couverture sans modifier l’ordre des éléments de la galerie.

L’API accepte `cover_file_id` seulement si le fichier est enregistré dans cette même galerie. Changer la couverture met à jour les métadonnées de galerie sans copier, recalculer le rendu, versionner ni supprimer la photo.


<figure class="help-screenshot"><a href="/screenshots/lightroom-integration-overview-2026-10-13.webp"><img src="/screenshots/lightroom-integration-overview-2026-10-13.webp" alt="Référence « Définir la couverture d’une galerie Lightroom » : carte de titre de l’intégration Lightroom Classic illustrée d’un diaphragme photo." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Référence « Définir la couverture d’une galerie Lightroom » : carte de titre de l’intégration Lightroom Classic illustrée d’un diaphragme photo. <a href="/screenshots/lightroom-integration-overview-2026-10-13.webp">Agrandir la capture</a>.</figcaption></figure>

## Résultat attendu

La confirmation apparaît et la galerie publique utilise la photo publiée sélectionnée comme couverture. Le fichier reste dans le même dossier dosya et aucun élément de galerie supplémentaire n’est créé.

Un avertissement de connexion indique l’absence d’identifiant de compte utilisable. Un refus API peut aussi signaler une galerie hors de l’espace de la clé, appartenant à un autre membre sans que vous ayez `view_all_shares`, ou ne contenant plus la photo.

## Guides associés

- [Publier une galerie](/integrations/lightroom-publish-gallery)
- [Modifier les options de galerie](/integrations/lightroom-edit-gallery-options)