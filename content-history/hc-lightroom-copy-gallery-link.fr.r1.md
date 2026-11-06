---
{
  "articleId": "hc-lightroom-copy-gallery-link",
  "locale": "fr",
  "revision": 1,
  "title": "Copier et partager un lien de galerie Lightroom",
  "summary": "Copiez l’URL distante d’une collection publiée, utilisez la copie manuelle si le presse-papiers Lightroom échoue et vérifiez la galerie client exacte avant de la partager.",
  "category": "integrations",
  "articleSlug": "lightroom-copy-gallery-link",
  "status": "published",
  "lastReviewed": "2026-10-30",
  "verification": "Vérifié dans apps/lightroom/dosya.lrdevplugin/DosyaMenu.lua, apps/lightroom/dosya.lrdevplugin/DosyaUI.lua, apps/lightroom/dosya.lrdevplugin/Info.lua le 14/10/2026. Aucun comportement en production testé ; cette révision attend sa publication.",
  "related": [
    "hc-lightroom-enable-client-favourites",
    "hc-lightroom-publish-gallery"
  ],
  "keywords": [
    "copier un lien de galerie Lightroom",
    "sélections client Lightroom",
    "aide dosya",
    "intégration au stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "344ae3d92359902a001755c6014716f6906350c9feef9d76f9a4ea7e84d5ef17"
}
---
**Copy gallery link** lit l’URL distante déjà enregistrée dans la collection publiée dosya active, sans créer de lien. La collection doit avoir terminé sa première publication et être la bonne collection sélectionnée dans le panneau Publish Services.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-copy-gallery-link-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-copy-gallery-link-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-copy-gallery-link-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-copy-gallery-link-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-copy-gallery-link-help-workflow-2026-10-14.webp" alt="Processus de copie et de partage d’un lien Lightroom : sélectionnez une collection publiée dosya, pas une collection ordinaire. Lisez Gallery link copied, vérifiez l’URL HTTPS dans la confirmation. Testez l’URL en navigation privée et vérifiez la galerie voulue. Envoyez l’adresse validée et remplacez-la après toute notification de nouveau lien." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Le schéma va de « Sélectionnez une collection publiée dosya, pas une collection ordinaire » à « Envoyez l’adresse validée et remplacez-la après toute notification de nouveau lien ». <a class="workflow-map-full" href="/screenshots/lightroom-copy-gallery-link-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-copy-gallery-link-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-copy-gallery-link-help-workflow-2026-10-14-dark.webp">Agrandir la capture</a>.</figcaption></figure>

## Étapes

1. Dans Publish Services, cliquez sur la collection publiée dosya exacte à partager. Une collection ordinaire ou publiée par un autre module n’est pas acceptée.
2. Choisissez **Library > Plug-in Extras > Copy gallery link**. Si la collection n’a pas d’URL distante, Lightroom affiche `Select a dosya.dev published collection in the Publish Services panel first, then publish it at least once.`
3. Sur macOS ou Windows, attendez **Gallery link copied** et l’URL. La commande ne copie que des URL HTTPS manifestement sûres via la commande de presse-papiers du système.
4. Si la copie est indisponible ou échoue, Lightroom ouvre **Gallery link** avec un champ d’URL sélectionnable ; sélectionnez-le et copiez-le manuellement.
5. Collez l’URL dans un navigateur privé avant de l’envoyer. Vérifiez que le titre, la couverture, les photos, la demande de mot de passe, l’expiration, les favoris et les téléchargements correspondent au client voulu.
6. Envoyez cette URL validée par le canal choisi. Si une publication ultérieure signale que l’ancien lien est révoqué ou expiré et affiche une nouvelle URL, remplacez le message ou le modèle enregistré.

**L’accès reste contrôlé.** Copier ne contourne ni le mot de passe, ni la règle de destinataire, ni la lecture seule, ni l’expiration. Le destinataire accède à la même page de galerie publique que via **Open dosya gallery**.

**Fonctionnement du presse-papiers.** Après validation de l’URL, le module utilise `pbcopy` sur macOS et `clip` sur Windows. Les autres systèmes affichent le champ sélectionnable de secours, sans annoncer à tort une réussite.

## Résultat attendu

L’URL HTTPS copiée ou sélectionnée manuellement ouvre la galerie en ligne choisie avec ses paramètres d’accès actuels. Le message partagé contient cette même adresse vérifiée.

## Guides associés

- [Activer les favoris client](/integrations/lightroom-enable-client-favourites)
- [Publier une galerie Lightroom](/integrations/lightroom-publish-gallery)