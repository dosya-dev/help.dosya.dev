---
{
  "articleId": "hc-lightroom-open-gallery-command",
  "locale": "fr",
  "revision": 1,
  "title": "Ouvrir une galerie dosya depuis Lightroom",
  "summary": "Sélectionnez la bonne collection publiée, lancez Open dosya gallery dans Lightroom et recherchez la cause d’une URL manquante sans modifier la galerie.",
  "category": "integrations",
  "articleSlug": "lightroom-open-gallery-command",
  "status": "published",
  "lastReviewed": "2026-10-30",
  "verification": "Sources vérifiées le 14/10/2026 ; commande non exécutée sur une galerie de production. Fonctions vérifiées dans apps/lightroom/dosya.lrdevplugin/Info.lua ; apps/lightroom/dosya.lrdevplugin/DosyaMenu.lua ; apps/lightroom/dosya.lrdevplugin/DosyaMenuOpenGallery.lua ; apps/lightroom/dosya.lrdevplugin/DosyaPublishServiceProvider.lua ; apps/lightroom/dosya.lrdevplugin/DosyaHttp.lua et apps/lightroom/README.md. Les images de processus et de présentation sont explicatives.",
  "related": [
    "hc-lightroom-publish-gallery",
    "hc-lightroom-edit-gallery-options"
  ],
  "keywords": [
    "commande d’ouverture de galerie Lightroom",
    "cycle de vie des galeries Lightroom",
    "ouvrir une galerie dosya",
    "intégration au stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "bcfa44098563ba93d8f68e3932b103ca425834ab3556c91876c464916f5cb665"
}
---
Ouvrez l’URL de galerie publique enregistrée dans une collection publiée dosya sans la copier-coller. La commande lance le navigateur système sans modifier la galerie, les fichiers ni le catalogue.

<figure class="help-screenshot"><a href="/screenshots/lightroom-open-gallery-command-help-workflow-2026-10-14.webp"><img src="/screenshots/lightroom-open-gallery-command-help-workflow-2026-10-14.webp" alt="Parcours Lightroom Classic d’une collection publiée dosya sélectionnée à sa galerie dans le navigateur, via Plug-in Extras." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Sélectionnez la collection publiée elle-même, puis lancez **Open dosya gallery** pour que Lightroom utilise son URL distante enregistrée. <a href="/screenshots/lightroom-open-gallery-command-help-workflow-2026-10-14.webp">Agrandir la capture</a>.</figcaption></figure>

## Avant de commencer

- Utilisez Lightroom Classic 10 ou ultérieur avec le module `dosya.dev` installé. Le module actuel déclare le SDK 14 et la version 0.1.0.
- La collection doit appartenir au service de publication **dosya.dev** et avoir été publiée au moins une fois. Une collection ordinaire, une collection d’un autre service ou une collection dosya non publiée n’a pas d’URL de galerie utilisable.
- Ouvrir le lien enregistré n’exige pas que la clé API Lightroom soit valide à cet instant. L’accès dans le navigateur reste soumis au mot de passe, à l’expiration et à l’état de révocation actuels de la galerie.

Le dépôt vérifie la sélection et la logique d’URL de cette commande par des tests Lua, mais ne consigne aucun test réalisé dans Lightroom même. Essayez-la sur une collection publiée non critique avant de l’intégrer à vos vérifications de livraison.

## Étapes

1. Dans le module **Library** de Lightroom Classic, trouvez **Publish Services → dosya.dev**.
2. Sélectionnez la collection publiée exacte dont vous voulez ouvrir la galerie. Une photo seule ou un ensemble de collections parent ne suffit pas au contrôle du module.
3. Choisissez **Library → Plug-in Extras → Open dosya gallery**.
4. Considérez l’exécution de **Open dosya gallery** comme réussie seulement si le navigateur par défaut charge l’URL distante enregistrée dans cette collection.
5. Comparez le titre et les photos visibles de la galerie à la collection Lightroom sélectionnée avant de partager l’URL du navigateur.

Vous pouvez aussi faire un clic droit sur une collection publiée dosya et choisir **Open gallery in browser**. Pour une photo publiée individuelle, Lightroom propose **Show in dosya gallery** ; les deux parcours utilisent l’URL fournie par Lightroom pour l’élément publié.

<figure class="help-screenshot"><a href="/screenshots/lightroom-integration-overview-2026-10-13.webp"><img src="/screenshots/lightroom-integration-overview-2026-10-13.webp" alt="Présentation de l’intégration Lightroom Classic et du service de publication dosya utilisé par la commande d’ouverture de galerie." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>La commande appartient à l’intégration de publication Lightroom Classic ; elle se trouve dans les menus Lightroom, pas dans la navigation de l’application web dosya. <a href="/screenshots/lightroom-integration-overview-2026-10-13.webp">Agrandir la capture</a>.</figcaption></figure>

## Résultat attendu

Lightroom transmet l’URL distante existante de la collection sélectionnée au système d’exploitation, et le navigateur par défaut ouvre la galerie. Aucune requête API n’est nécessaire pour obtenir un nouveau lien et la commande ne publie pas les photos en attente.

## Si la galerie ne s’ouvre pas

- Le module affiche **Select a dosya.dev published collection in the Publish Services panel first, then publish it at least once.** Sélectionnez la ligne de la collection et terminez son premier **Publish**.
- Si aucune fenêtre de navigateur n’apparaît, testez un autre lien web ordinaire depuis Lightroom ou le système ; la commande confie l’ouverture à l’API de navigateur de Lightroom.
- Si la page indique un lien indisponible, revenez aux paramètres de collection. Un lien révoqué ou expiré exige une nouvelle publication ou un nouveau lien avant que l’URL enregistrée puisse fonctionner à nouveau.
- Si des modifications ne sont pas encore publiées, ouvrir le lien affiche la galerie actuellement en ligne. Cliquez séparément sur **Publish** pour importer ces retouches.

## Guides associés

- [Publier une galerie](/integrations/lightroom-publish-gallery)
- [Modifier les options de galerie](/integrations/lightroom-edit-gallery-options)