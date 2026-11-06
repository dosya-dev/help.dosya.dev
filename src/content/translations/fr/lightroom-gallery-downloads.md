---
{
  "articleId": "hc-lightroom-gallery-downloads",
  "locale": "fr",
  "revision": 1,
  "title": "Gérer les téléchargements pleine résolution d’une galerie Lightroom",
  "summary": "Passez une galerie Lightroom du téléchargement en taille complète à la lecture seule, vérifiez les métadonnées et testez tout le parcours du destinataire.",
  "category": "integrations",
  "articleSlug": "lightroom-gallery-downloads",
  "status": "published",
  "lastReviewed": "2026-10-30",
  "verification": "Vérifié dans apps/lightroom/dosya.lrdevplugin/DosyaPublishServiceProvider.lua, apps/lightroom/dosya.lrdevplugin/DosyaGallery.lua, apps/api/src/lib/share/update.ts, apps/api/src/lib/share/visibility.ts le 14/10/2026. Aucun comportement en production testé ; cette révision attend sa publication.",
  "related": [
    "hc-lightroom-publish-gallery",
    "hc-password-link"
  ],
  "keywords": [
    "téléchargements de galerie Lightroom",
    "options de galerie Lightroom",
    "aide dosya",
    "intégration au stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "5353921e2e10ee33043933ab792a5684c70927d568512eeda8a957a3d7195a01"
}
---
Le menu **Downloads** règle le mode de verrouillage du lien de partage de la galerie. **Clients can download full size** utilise `none` ; **View only, no downloads** utilise `view_only`, qui autorise toujours l’aperçu public en bloquant les téléchargements.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-gallery-downloads-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-gallery-downloads-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-gallery-downloads-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-gallery-downloads-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-gallery-downloads-help-workflow-2026-10-14.webp" alt="Processus de gestion des téléchargements d’une galerie Lightroom : ouvrez Edit Gallery pour la collection, notez son lien client. Choisissez la suppression des métadonnées pour les téléchargements compatibles. Testez la galerie en privé, distinguez aperçu et téléchargement. Lisez toute erreur de mise à jour des paramètres et corrigez sa cause avant de réessayer." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Le schéma va de « Ouvrez Edit Gallery pour la collection cible, notez son lien client » à « Lisez toute erreur de mise à jour des paramètres, corrigez sa cause avant de réessayer ». <a class="workflow-map-full" href="/screenshots/lightroom-gallery-downloads-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-gallery-downloads-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-gallery-downloads-help-workflow-2026-10-14-dark.webp">Agrandir la capture</a>.</figcaption></figure>

## Étapes

1. Faites un clic droit sur la collection publiée voulue et choisissez **Edit Gallery**, puis vérifiez le titre de la galerie et le lien client existant.
2. Dans **Downloads**, choisissez **Clients can download full size** si les destinataires peuvent enregistrer les originaux, ou **View only, no downloads** pour ne fournir que les aperçus.
3. Si les téléchargements restent autorisés, décidez de cocher ou non **Remove photo metadata from downloads**. Cette option modifie les fichiers téléchargés dont le serveur peut réécrire le format sans risque.
4. Enregistrez les paramètres de galerie. Une galerie existante est mise à jour immédiatement ; une collection non publiée applique ce choix à sa première publication.
5. Ouvrez le lien en navigation privée et testez les commandes du destinataire. La lecture seule doit conserver les aperçus sans autoriser le téléchargement des fichiers.
6. Si le comportement n’a pas changé, recherchez `Gallery settings were not updated: <error>` dans Lightroom, résolvez le refus lié à l’espace de travail ou à la connexion, puis enregistrez à nouveau.

**Sens de taille complète.** Le téléchargement fournit le fichier complet stocké pour la galerie. Avec les réglages par défaut du service de publication, c’est un JPEG de qualité 85, de 2 560 pixels maximum sur le bord long, pas l’original de l’appareil photo.

**Sans verrouillage complet.** Ce menu Lightroom à deux choix ne définit pas `full_lock` ; le mot de passe se configure séparément via **Set password...**. La comparaison ordinaire des modes de téléchargement ne réduit pas la protection des liens déjà entièrement verrouillés.

**Portée des métadonnées.** Leur suppression concerne les téléchargements, pas le catalogue Lightroom ni le fichier cloud déjà rendu. Les formats que le service ne peut réécrire sans risque peuvent être refusés plutôt que livrés avec une confidentialité trompeuse.

## Résultat attendu

La galerie en ligne affiche toujours ses aperçus et propose le téléchargement en taille complète ou impose la lecture seule. La règle de métadonnées choisie s’applique aux téléchargements compatibles.

## Guides associés

- [Publier une galerie Lightroom](/integrations/lightroom-publish-gallery)
- [Protéger un partage par mot de passe](/sharing/password-link)