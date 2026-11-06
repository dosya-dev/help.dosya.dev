---
{
  "articleId": "hc-lightroom-export-create-gallery",
  "locale": "fr",
  "revision": 1,
  "title": "Créer une galerie client lors d’un export Lightroom",
  "summary": "Créez une galerie client pendant un export Lightroom, comprenez le dossier daté et les règles de collision, puis vérifiez le lien affiché à la fin de l’importation.",
  "category": "integrations",
  "articleSlug": "lightroom-export-create-gallery",
  "status": "published",
  "lastReviewed": "2026-10-30",
  "verification": "Vérifié dans apps/lightroom/dosya.lrdevplugin/DosyaPublishServiceProvider.lua, apps/lightroom/dosya.lrdevplugin/DosyaGallery.lua, apps/lightroom/README.md le 14/10/2026. Aucun comportement en production testé ; cette révision attend sa publication.",
  "related": [
    "hc-lightroom-configure-publish-service",
    "hc-upload-states"
  ],
  "keywords": [
    "créer une galerie par export Lightroom",
    "exportation et archivage Lightroom",
    "aide dosya",
    "intégration au stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "672776fbe7ff20b4d83b33838baf3746dfd2789bfd0cc1391a287c6f8055aa95"
}
---
Le service d’exportation ordinaire **dosya.dev** peut créer une galerie client ponctuelle sans collection publiée. Avec la destination par défaut, il importe dans `Lightroom Exports/<date>/<title>` et fournit le lien public à la fin.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-export-create-gallery-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-export-create-gallery-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-export-create-gallery-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-export-create-gallery-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-export-create-gallery-help-workflow-2026-10-14.webp" alt="Processus de création d’une galerie par export Lightroom : choisissez le service dosya.dev et vérifiez l’espace cible. Activez Create a client gallery et saisissez un titre distinctif. Exportez les photos rendues, avec des suffixes en cas de conflit de dossiers. Ouvrez Your dosya link et vérifiez le titre et le nombre total de photos." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Le schéma va de « Choisissez le service d’exportation dosya.dev et vérifiez l’espace de travail cible » à « Ouvrez Your dosya link et vérifiez le titre et le nombre total de photos ». <a class="workflow-map-full" href="/screenshots/lightroom-export-create-gallery-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-export-create-gallery-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-export-create-gallery-help-workflow-2026-10-14-dark.webp">Agrandir la capture</a>.</figcaption></figure>

## Étapes

1. Ouvrez Export dans Lightroom et sélectionnez le service **dosya.dev**, puis vérifiez que la section du compte indique l’espace de travail voulu.
2. Gardez **Upload to folder** à `Lightroom Exports/<date>` ou saisissez un autre chemin. Le champ `<date>` est remplacé par la date actuelle au format `YYYY-MM-DD`.
3. Activez **Create a client gallery from this export, titled:** et saisissez le titre visible par le client. Un titre vide devient `Gallery YYYY-MM-DD`.
4. Vérifiez le rendu JPEG et réglez **Uploads at once** de 1 à 4. La création de galerie active par défaut les sélections client et les téléchargements en taille complète.
5. Sélectionnez **Export** et laissez Lightroom fonctionner pendant le rendu et l’importation. Si le dossier du titre par défaut sert déjà à une autre galerie, dosya essaie les suffixes `(2)` à `(5)`.
6. Lisez **Your dosya link**, ouvrez-le en navigation privée et vérifiez le titre, le nombre de photos, l’ordre et les téléchargements avant de le donner au client.

**Limite de collisions.** L’exportation de galerie essaie au plus cinq dossiers candidats. Si le conflit `folder_in_use` persiste, la création s’arrête ; choisissez un titre ou une destination plus distinctifs et exportez à nouveau.

**Bilan des résultats.** Une exécution perturbée affiche `Uploaded N, failed N, not attempted N.` Trois échecs réseau consécutifs arrêtent le reste du travail : vérifiez le lien affiché et le dossier cloud avant de supposer que toute la sélection est arrivée.

## Résultat attendu

dosya crée une galerie dans le dossier d’exportation résolu, Lightroom importe les photos rendues et la boîte de dialogue finale fournit un lien client qui ouvre cette galerie.

## Guides associés

- [Configurer la publication Lightroom](/integrations/lightroom-configure-publish-service)
- [Reprendre une importation interrompue](/uploading/progress-and-states)