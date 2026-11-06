---
{
  "articleId": "hc-lightroom-edit-gallery-options",
  "locale": "fr",
  "revision": 1,
  "title": "Modifier les options d’une galerie client Lightroom",
  "summary": "Modifiez le titre, les favoris, les téléchargements, l’expiration, les métadonnées ou le mot de passe d’une galerie Lightroom et testez son lien dès l’enregistrement.",
  "category": "integrations",
  "articleSlug": "lightroom-edit-gallery-options",
  "status": "published",
  "lastReviewed": "2026-10-30",
  "verification": "Vérifié dans apps/lightroom/dosya.lrdevplugin/DosyaPublishServiceProvider.lua, apps/lightroom/dosya.lrdevplugin/DosyaGallery.lua, apps/api/src/lib/share/update.ts le 14/10/2026. Aucun comportement en production testé ; cette révision attend sa publication.",
  "related": [
    "hc-lightroom-publish-gallery",
    "hc-password-link"
  ],
  "keywords": [
    "modifier les options de galerie Lightroom",
    "options de galerie Lightroom",
    "aide dosya",
    "intégration au stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "bac00c1d022e38f5b69e87c5da23e24df477094af037a327332a2e30aff5ff90"
}
---
**Edit Gallery** permet de modifier une galerie publiée sans republier ses photos. Enregistrer une collection existante met immédiatement à jour la galerie ; les paramètres d’une collection non publiée s’appliquent à sa première publication.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-edit-gallery-options-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-edit-gallery-options-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-edit-gallery-options-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-edit-gallery-options-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-edit-gallery-options-help-workflow-2026-10-14.webp" alt="Processus de modification d’une galerie Lightroom : ouvrez Edit Gallery pour la collection, vérifiez son lien actif. Choisissez les téléchargements complets ou la lecture seule et la suppression des métadonnées. Définissez ou retirez le mot de passe, d’au moins huit caractères sans les espaces aux extrémités. Enregistrez, testez le lien client et lisez toute erreur de mise à jour des paramètres." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Le schéma va de « Ouvrez Edit Gallery pour la collection cible, vérifiez son lien actif » à « Enregistrez et testez le lien client, lisez toute erreur de mise à jour des paramètres ». <a class="workflow-map-full" href="/screenshots/lightroom-edit-gallery-options-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-edit-gallery-options-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-edit-gallery-options-help-workflow-2026-10-14-dark.webp">Agrandir la capture</a>.</figcaption></figure>

## Étapes

1. Dans Publish Services, faites un clic droit sur la collection dosya visée et choisissez **Edit Gallery**. Vérifiez qu’elle possède déjà le lien client à modifier.
2. Modifiez **Gallery title** ou activez ou désactivez **Let clients pick favourites**. Un titre vide reprend le nom de la collection Lightroom ; activer les favoris rend la sélection client accessible.
3. Choisissez **Clients can download full size** ou **View only, no downloads**, puis décidez d’activer ou non **Remove photo metadata from downloads**.
4. Saisissez un entier de 0 à 365 dans **Link expires after** ; 0 demande une durée illimitée. Le plafond d’expiration de l’espace de travail ou du forfait peut la raccourcir.
5. Utilisez **Set password...** pour un mot de passe d’au moins huit caractères après retrait des espaces aux extrémités, ou **Remove password**. Vérifiez les deux champs de mot de passe avant d’enregistrer.
6. Enregistrez les modifications dans la boîte de dialogue et ouvrez le lien client en navigation privée. Si Lightroom affiche `Gallery settings were not updated: ...`, la publication des photos peut continuer, mais ces modifications d’options n’ont pas toutes été transmises à dosya.

**Continuité du lien.** Les modifications ordinaires mettent à jour le partage existant sans créer de nouvelle URL. Si ce partage a été révoqué ou a expiré, la prochaine publication peut relier la galerie à un nouveau lien et indique l’URL créée.

**Priorité aux règles de l’espace.** Un espace de travail peut imposer un mot de passe ou limiter la durée. Lightroom signale toute date d’expiration avancée par dosya ; un réglage refusé est un avertissement, pas la preuve d’un changement des anciennes règles d’accès.

## Résultat attendu

Une mise à jour ordinaire conserve l’URL de la galerie et applique le titre, la sélection, les téléchargements, les métadonnées, l’expiration et le mot de passe autorisés par les règles de l’espace de travail.

## Guides associés

- [Publier une galerie Lightroom](/integrations/lightroom-publish-gallery)
- [Protéger un partage par mot de passe](/sharing/password-link)