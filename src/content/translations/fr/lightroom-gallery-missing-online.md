---
{
  "articleId": "hc-lightroom-gallery-missing-online",
  "locale": "fr",
  "revision": 1,
  "title": "Rétablir une galerie Lightroom introuvable en ligne",
  "summary": "Diagnostiquez une URL de galerie Lightroom inaccessible, distinguez une galerie absente d’un partage inutilisable et publiez une fois pour rétablir le lien.",
  "category": "integrations",
  "articleSlug": "lightroom-gallery-missing-online",
  "status": "published",
  "lastReviewed": "2026-10-30",
  "verification": "Vérifié dans apps/lightroom/dosya.lrdevplugin/DosyaMenu.lua, apps/lightroom/dosya.lrdevplugin/DosyaGallery.lua, apps/lightroom/dosya.lrdevplugin/DosyaAccount.lua le 14/10/2026. Aucun comportement en production testé ; cette révision attend sa publication.",
  "related": [
    "hc-lightroom-connect-catalog",
    "hc-lightroom-publish-gallery"
  ],
  "keywords": [
    "galerie Lightroom introuvable en ligne",
    "dépannage de connexion et publication Lightroom",
    "aide dosya",
    "intégration au stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "608b486ee3d4398ae5271b20990c062b8c41b52b4cd8316ca93bfbb354b271ba"
}
---
Lightroom mémorise un identifiant de galerie distante et une URL publique. Publier peut rétablir une galerie absente ou remplacer un partage absent, révoqué ou expiré ; la manière de récupérer l’adresse actuelle dépend du cas rencontré.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-gallery-missing-online-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-gallery-missing-online-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-gallery-missing-online-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-gallery-missing-online-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-gallery-missing-online-help-workflow-2026-10-14.webp" alt="Processus de réparation d’une galerie Lightroom absente : notez l’échec d’ouverture, distinguez une galerie absente d’un partage inutilisable, publiez une fois, puis copiez ou ouvrez le lien actuel et testez-le en navigation privée." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Le schéma distingue la recréation d’une galerie absente du remplacement d’un partage inutilisable, puis montre comment récupérer l’adresse actuelle avec <strong>Copy gallery link</strong> ou <strong>Open dosya gallery</strong>. <a class="workflow-map-full" href="/screenshots/lightroom-gallery-missing-online-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-gallery-missing-online-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-gallery-missing-online-help-workflow-2026-10-14-dark.webp">Agrandir la capture</a>.</figcaption></figure>

## Étapes

1. Sélectionnez la collection publiée dosya et choisissez **Library > Plug-in Extras > Open dosya gallery**. Si Lightroom demande de publier d’abord, la collection n’a pas d’URL distante enregistrée.
2. Lancez **Check connection** dans **File > Plug-in Manager > dosya.dev**. Reconnectez-vous si le message `dosya connection expired or was revoked. Reconnect in File > Plug-in Manager.` apparaît.
3. Inspectez la galerie ou son dossier dans dosya. Déterminez si la galerie manque ou si seul son partage est révoqué, expiré ou absent.
4. Revenez dans Lightroom et cliquez une fois sur **Publish**. Si l’identifiant distant renvoie une galerie introuvable, le module la crée ou la récupère grâce à sa référence source stable et à des dossiers candidats évitant les collisions, puis enregistre l’identifiant et l’URL renvoyés dans Lightroom.
5. Suivez le cas rencontré. Pour une galerie existante au partage absent, révoqué ou expiré, lisez `The gallery's old link was revoked or had expired, so it has a new link: <url>`. Si la galerie elle-même manquait, n’attendez pas cette phrase : après publication, utilisez **Library > Plug-in Extras > Copy gallery link** ou **Open dosya gallery** pour récupérer l’adresse enregistrée.
6. Ouvrez le lien actuel en navigation privée, vérifiez les éléments et les paramètres d’accès, puis actualisez chaque message client ou emplacement enregistré contenant encore une ancienne URL.

**Ce que la publication répare.** Un fichier cloud absent ou déplacé est importé à nouveau dans le dossier de galerie ; les photos non enregistrées sont marquées pour republication. Un refus de paramètres de galerie est signalé séparément et ne prouve pas l’échec d’importation des photos.

**Ne vous fiez pas aux noms.** La référence source lie la collection à sa galerie. Un dossier homonyme d’un autre catalogue n’est pas repris automatiquement ; un conflit peut créer un dossier avec suffixe.

## Résultat attendu

La collection mène à nouveau à une galerie en ligne. Un partage inutilisable produit la notification de nouveau lien ; une galerie recréée ou récupérée fournit son adresse via **Copy gallery link** ou **Open dosya gallery**. Le test en navigation privée réussit avant l’envoi aux clients.

## Guides associés

- [Connecter Lightroom](/integrations/lightroom-connect-catalog)
- [Publier une galerie Lightroom](/integrations/lightroom-publish-gallery)