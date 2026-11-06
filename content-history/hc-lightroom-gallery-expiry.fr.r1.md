---
{
  "articleId": "hc-lightroom-gallery-expiry",
  "locale": "fr",
  "revision": 1,
  "title": "Définir l’expiration d’un lien de galerie Lightroom",
  "summary": "Réglez l’expiration d’un lien de galerie Lightroom de zéro à 365 jours, tenez compte des limites de l’espace de travail et vérifiez la date effective du serveur après enregistrement.",
  "category": "integrations",
  "articleSlug": "lightroom-gallery-expiry",
  "status": "published",
  "lastReviewed": "2026-10-30",
  "verification": "Vérifié dans apps/lightroom/dosya.lrdevplugin/DosyaPublishServiceProvider.lua, apps/lightroom/dosya.lrdevplugin/DosyaGallery.lua, apps/api/src/lib/share/expiry.ts, apps/api/src/lib/share/settings.ts le 14/10/2026. Aucun comportement en production testé ; cette révision attend sa publication.",
  "related": [
    "hc-lightroom-publish-gallery",
    "hc-password-link"
  ],
  "keywords": [
    "expiration de galerie Lightroom",
    "options de galerie Lightroom",
    "aide dosya",
    "intégration au stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "70a5102f6c214d8c2fbe38e18575ab3d83ed67bc80d2610d05e1268618e9a70c"
}
---
**Link expires after** accepte un entier de 0 à 365. Zéro demande un lien sans expiration, mais une limite de l’espace de travail ou du forfait peut remplacer cette demande par une date serveur plus proche.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-gallery-expiry-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-gallery-expiry-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-gallery-expiry-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-gallery-expiry-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-gallery-expiry-help-workflow-2026-10-14.webp" alt="Processus de définition de l’expiration d’une galerie Lightroom : ouvrez Edit Gallery, notez l’URL actuelle avant modification. Enregistrez la durée ; la mise à jour n’a lieu que si le réglage change. Notez toute date avancée par les règles comme échéance réelle. Vérifiez l’expiration effective dans dosya et, si l’URL est recréée, remplacez l’ancienne." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Le schéma va de « Ouvrez Edit Gallery pour la collection, notez l’URL actuelle avant modification » à « Vérifiez l’expiration effective dans dosya et, si l’URL est recréée, remplacez l’ancienne ». <a class="workflow-map-full" href="/screenshots/lightroom-gallery-expiry-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-gallery-expiry-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-gallery-expiry-help-workflow-2026-10-14-dark.webp">Agrandir la capture</a>.</figcaption></figure>

## Étapes

1. Ouvrez **Edit Gallery** pour la collection dosya voulue et notez le lien actuel avant de modifier sa durée.
2. Saisissez un entier de 1 à 365 pour ce nombre de jours, ou 0 pour demander un lien **sans expiration**. Lightroom ramène la valeur de collection dans cet intervalle.
3. Enregistrez les modifications dans la boîte de dialogue. Pour une galerie existante, le module transmet la nouvelle durée en jours seulement si elle diffère du dernier réglage appliqué.
4. Lisez les avertissements : `dosya set the link to expire on YYYY-MM-DD instead of never (your plan's limit).` signifie que le serveur a remplacé une demande de zéro jour.
5. Si une durée finie est raccourcie, notez la date `YYYY-MM-DD` indiquée dans `sooner than the N days asked for (your plan's limit)` comme échéance effective.
6. Ouvrez ou inspectez le lien dans dosya et vérifiez cette date. Après expiration, l’ancienne URL ne doit plus fonctionner ; une publication ultérieure peut créer et signaler un nouveau lien.

**Calcul de la durée.** Le serveur calcule l’expiration relative à partir de l’acceptation de la mise à jour. Réenregistrer le même nombre déjà appliqué ne prolonge pas le lien à chaque modification sans rapport de la collection.

**Un nouveau lien change l’adresse.** Si un partage manque, est révoqué ou expiré, la publication peut le remplacer et affiche `The gallery's old link was revoked or had expired, so it has a new link: <url>` ; mettez à jour les messages aux destinataires.

## Résultat attendu

La galerie indique l’expiration effective permise par les règles, le lien actuel fonctionne jusqu’à cette échéance et toute date avancée par le serveur est relevée dans l’avertissement de Lightroom.

## Guides associés

- [Publier une galerie Lightroom](/integrations/lightroom-publish-gallery)
- [Protéger un partage par mot de passe](/sharing/password-link)