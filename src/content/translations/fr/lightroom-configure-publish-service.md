---
{
  "articleId": "hc-lightroom-configure-publish-service",
  "locale": "fr",
  "revision": 1,
  "title": "Configurer le service de publication dosya dans Lightroom",
  "summary": "Configurez le service de publication dosya avec ses commandes de rendu, de destination, de retrait, de sélection et de transferts simultanés avant de publier une galerie.",
  "category": "integrations",
  "articleSlug": "lightroom-configure-publish-service",
  "status": "published",
  "lastReviewed": "2026-10-30",
  "verification": "Vérifié dans apps/lightroom/dosya.lrdevplugin/DosyaPublishServiceProvider.lua, apps/lightroom/dosya.lrdevplugin/DosyaGallery.lua, apps/lightroom/README.md le 14/10/2026. Aucun comportement en production testé ; cette révision attend sa publication.",
  "related": [
    "hc-lightroom-connect-catalog",
    "hc-create-link"
  ],
  "keywords": [
    "configurer le service de publication Lightroom",
    "publication de galeries Lightroom",
    "aide dosya",
    "intégration au stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "6e55173f9fc61a5aca3dc6a95acbe1c849176548c2cf79b18f21442506b086be"
}
---
Le service **dosya.dev** de Lightroom Classic définit le rendu JPEG et la correspondance entre collections et dossiers dosya. Ses réglages par défaut conviennent aux galeries web, mais les choix de retrait et de sélection client ont des effets durables : vérifiez-les avant la première publication.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-configure-publish-service-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-configure-publish-service-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-configure-publish-service-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-configure-publish-service-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-configure-publish-service-help-workflow-2026-10-14.webp" alt="Processus de configuration du service de publication Lightroom dosya en quatre étapes : ouvrez dosya.dev, vérifiez l’utilisateur et l’espace de travail. Choisissez de conserver le fichier ou de le mettre à la corbeille dosya lors du retrait. Réglez Uploads at once de 1 à 4, avec 3 par défaut. Enregistrez les paramètres JPEG : qualité 85, bord long 2 560." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Le schéma va de « Ouvrez le service de publication dosya.dev, vérifiez l’utilisateur et l’espace de travail » à « Enregistrez les paramètres JPEG : qualité 85, bord long 2 560 ». <a class="workflow-map-full" href="/screenshots/lightroom-configure-publish-service-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-configure-publish-service-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-configure-publish-service-help-workflow-2026-10-14-dark.webp">Agrandir la capture</a>.</figcaption></figure>

## Étapes

1. Ouvrez Publishing Manager dans Lightroom Classic, ajoutez ou modifiez le service de publication **dosya.dev** et vérifiez que la ligne du compte indique l’utilisateur et l’espace de travail voulus.
2. Dans **dosya options**, définissez **Folder in dosya**. La racine par défaut est `Lightroom` ; chaque collection publiée devient un sous-dossier et les ensembles de collections ajoutent des segments parents au chemin.
3. Pour **When a photo is removed**, choisissez **Hide it from the gallery (keep the file)** ou **Hide it and move the file to dosya trash**. Aucune de ces options ne supprime définitivement le fichier.
4. Choisissez si la synchronisation doit appliquer **Set the Pick flag** ou **Set color label**. Les valeurs disponibles sont Red, Yellow, Green, Blue et Purple.
5. Réglez **Uploads at once** de 1 à 4, avec 3 par défaut. Sur une connexion lente ou instable, réduisez ce nombre plutôt que la qualité d’image pour diagnostiquer les erreurs de transfert.
6. Vérifiez les paramètres de sortie de Lightroom et enregistrez. Valeurs initiales : JPEG qualité 85, sRGB, bord long 2 560 pixels, sans agrandissement, métadonnées de droits d’auteur seules et localisation supprimée.

**Formats acceptés.** Ce service de publication accepte le JPEG en sRGB et ne publie pas de vidéo. Lightroom Classic 10 ou ultérieur est requis ; l’application Lightroom cloud ne peut pas charger ce module.

**Portée de l’identifiant.** La connexion crée une clé API à accès complet restreinte à l’espace choisi. Le membre qui autorise doit être sans restriction de dossier et avoir le droit d’importer des fichiers, de créer des dossiers et des liens de partage.

## Résultat attendu

Le service reste dans Publish Services, avec la racine dosya, la règle de retrait, les marques de sélection, le nombre de transferts simultanés et les paramètres de rendu prêts pour les photos nouvelles ou modifiées.

## Guides associés

- [Connecter un catalogue Lightroom](/integrations/lightroom-connect-catalog)
- [Créer un lien de partage](/sharing/create-link)