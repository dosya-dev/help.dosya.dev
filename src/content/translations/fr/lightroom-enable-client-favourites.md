---
{
  "articleId": "hc-lightroom-enable-client-favourites",
  "locale": "fr",
  "revision": 1,
  "title": "Activer les favoris client dans une galerie Lightroom",
  "summary": "Activez les favoris client d’une galerie Lightroom, vérifiez les commandes des visiteurs et préparez les paramètres du catalogue pour importer leurs sélections ensuite.",
  "category": "integrations",
  "articleSlug": "lightroom-enable-client-favourites",
  "status": "published",
  "lastReviewed": "2026-10-30",
  "verification": "Vérifié dans apps/lightroom/dosya.lrdevplugin/DosyaPublishServiceProvider.lua, apps/lightroom/dosya.lrdevplugin/DosyaGallery.lua, apps/lightroom/dosya.lrdevplugin/DosyaSelections.lua le 14/10/2026. Aucun comportement en production testé ; cette révision attend sa publication.",
  "related": [
    "hc-lightroom-publish-gallery",
    "hc-password-link"
  ],
  "keywords": [
    "activer les favoris client Lightroom",
    "options de galerie Lightroom",
    "aide dosya",
    "intégration au stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "cc7011f50d61fea20bf0e4bcfc61924dd2ac1f41d34748d2d901a7c93be8150b"
}
---
Les favoris sont une option de galerie nommée **Let clients pick favourites**. L’activer modifie la page client sans importer automatiquement les choix dans Lightroom, définir des marques Pick ni attribuer des libellés de couleur.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-enable-client-favourites-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-enable-client-favourites-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-enable-client-favourites-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-enable-client-favourites-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-enable-client-favourites-help-workflow-2026-10-14.webp" alt="Processus d’activation des favoris client Lightroom : ouvrez Edit Gallery pour la collection voulue et vérifiez son titre. Enregistrez les favoris, vérifiez tout refus de mise à jour. Choisissez les marques Pick ou de couleur facultatives à appliquer pendant la synchronisation. Lancez Sync client selections, vérifiez la collection par client." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Le schéma va de « Ouvrez Edit Gallery pour la collection voulue et vérifiez son titre » à « Lancez Sync client selections, vérifiez la collection par client ». <a class="workflow-map-full" href="/screenshots/lightroom-enable-client-favourites-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-enable-client-favourites-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-enable-client-favourites-help-workflow-2026-10-14-dark.webp">Agrandir la capture</a>.</figcaption></figure>

## Étapes

1. Dans Publish Services, faites un clic droit sur la collection dosya voulue et choisissez **Edit Gallery**. Vérifiez son titre pour ne pas modifier une autre galerie client par erreur.
2. Activez **Let clients pick favourites**. Pour une collection non publiée, l’option attend la première publication ; pour une galerie existante, l’enregistrement déclenche une mise à jour immédiate.
3. Enregistrez les modifications dans la boîte de dialogue. Si le serveur refuse le changement, Lightroom affiche `Gallery settings were not updated: <error>` et conserve le fonctionnement précédent en ligne.
4. Ouvrez la galerie en navigation privée et identifiez-vous comme client de test. Marquez au moins une photo et laissez les choix en cours ou envoyez-les pour tester les deux états.
5. Dans Lightroom, modifiez au besoin les options **Client selections** du service de publication : **Set the Pick flag** et **Set color label** règlent les marques du catalogue lors de la synchronisation.
6. Sélectionnez la collection et lancez **Library > Plug-in Extras > Sync client selections from dosya**. Vérifiez le bilan et la nouvelle collection par client.

**Clients existants.** Désactiver l’option retire l’interface de sélection sans pour autant nettoyer le catalogue. Effectuez une synchronisation réussie tant que vous pouvez vérifier l’état voulu et retirez manuellement les marques Pick ou de couleur locales devenues inutiles.

**Sens de l’envoi.** Lightroom inscrit `in progress` si le client n’a pas envoyé sa sélection et `submitted` si `submitted_at` existe. Dans les deux états, les photos choisies peuvent figurer dans la collection par client.

## Résultat attendu

La page client permet aux visiteurs identifiés de choisir des favoris. Une synchronisation Lightroom ultérieure récupère les choix de test avec le bon client et le bon état d’envoi.

## Guides associés

- [Publier une galerie Lightroom](/integrations/lightroom-publish-gallery)
- [Protéger un partage par mot de passe](/sharing/password-link)