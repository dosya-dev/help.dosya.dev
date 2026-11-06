---
{
  "articleId": "hc-lightroom-resume-archive-upload",
  "locale": "fr",
  "revision": 1,
  "title": "Reprendre une importation d’archive Lightroom interrompue",
  "summary": "Reprenez un archivage d’originaux Lightroom dans le délai de session de 23 heures, sans renvoyer les parties reçues, puis vérifiez la taille stockée et les totaux du bilan.",
  "category": "integrations",
  "articleSlug": "lightroom-resume-archive-upload",
  "status": "published",
  "lastReviewed": "2026-10-30",
  "verification": "Sources vérifiées localement le 14/10/2026 dans apps/lightroom/dosya.lrdevplugin/DosyaArchive.lua, apps/lightroom/dosya.lrdevplugin/DosyaUploader.lua, apps/lightroom/tests/archive_test.lua et apps/lightroom/tests/upload_test.lua. Le parcours « Reprendre une importation d’archive Lightroom interrompue » n’a pas été testé en production ; cette révision attend sa publication. Vérification ciblée le 23/10/2026 : apps/lightroom/dosya.lrdevplugin/Info.lua nomme le service d’exportation dosya Archive (originals) et apps/lightroom/dosya.lrdevplugin/DosyaArchiveServiceProvider.lua nomme le champ de dossier racine Folder in dosya. Seules ces commandes citées ont été corrigées ; le fonctionnement des sessions est inchangé. Aucune importation en production.",
  "related": [
    "hc-lightroom-configure-publish-service",
    "hc-upload-states"
  ],
  "keywords": [
    "reprendre une importation d’archive Lightroom",
    "exportation et archivage Lightroom",
    "aide dosya",
    "intégration au stockage cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "fe86fac8e362a6705bcc11c6f2d4ec93dcc05ddbcca4ee1f4acf88ee4a696135"
}
---
L’export **dosya Archive (originals)** lit directement les originaux sans les rendre. Au-delà du plafond en un appel, une session multipart est identifiée par le chemin source, la taille en octets et la date de modification ; un export ultérieur identique peut reprendre les parties manquantes.


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-resume-archive-upload-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-resume-archive-upload-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-resume-archive-upload-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-resume-archive-upload-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-resume-archive-upload-help-workflow-2026-10-14.webp" alt="Processus en quatre étapes : conserver le fichier source après l’interruption, relancer dans les 23 heures, lire le bilan d’archivage et vérifier le nom et la taille du fichier." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Processus en quatre étapes : conserver le fichier source après l’interruption, relancer dans les 23 heures, lire le bilan d’archivage et vérifier le nom et la taille du fichier. <a class="workflow-map-full" href="/screenshots/lightroom-resume-archive-upload-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-resume-archive-upload-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-resume-archive-upload-help-workflow-2026-10-14-dark.webp">Agrandir la capture</a>.</figcaption></figure>

## Étapes

1. Gardez l’original dont l’importation a été interrompue au même chemin, avec les mêmes taille et date de modification. Changer l’une de ces valeurs crée volontairement une autre identité d’importation.
2. Rouvrez **Export** dans Lightroom Classic, choisissez **dosya Archive (originals)** et gardez le même **Folder in dosya** et le même choix de fichiers XMP associés.
3. Relancez l’exportation avant 23 heures d’inactivité de la session enregistrée. Le module demande son état à dosya et ignore les parties déjà acceptées.
4. Laissez Lightroom ouvert jusqu’à la réussite de l’importation ou à l’erreur indiquée pour chaque original. Des octets locaux manquants produisent **Could not read the local file (…)**, pas une importation vide.
5. Lisez le bilan **dosya archive** : **Archived _ files, skipped _ already in dosya, failed _.** Il indique séparément les copies virtuelles et les photos dont l’archivage n’a pas été tenté.
6. Dans dosya, vérifiez le nom exact de l’original et sa taille stockée en octets. La finalisation refuse le résultat avec **Size check failed** si les tailles serveur et locale diffèrent.

Les fichiers de 50 Mio ou moins sont normalement importés en un appel ; une session Lightroom avec mise en mémoire peut abaisser ce seuil à 8 Mio. Au-delà, le multipart s’applique. Un original déjà présent de même nom et taille est ignoré ; un fichier XMP associé l’est seulement si son SHA-256 stocké correspond aussi, car les retouches peuvent conserver sa taille.


<figure class="help-screenshot"><a href="/screenshots/lightroom-integration-overview-2026-10-13.webp"><img src="/screenshots/lightroom-integration-overview-2026-10-13.webp" alt="Référence « Reprendre une importation d’archive Lightroom interrompue » : carte de titre de l’intégration Lightroom Classic illustrée d’un diaphragme photo." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Référence « Reprendre une importation d’archive Lightroom interrompue » : carte de titre de l’intégration Lightroom Classic illustrée d’un diaphragme photo. <a href="/screenshots/lightroom-integration-overview-2026-10-13.webp">Agrandir la capture</a>.</figcaption></figure>

## Résultat attendu

Une importation multipart interrompue compatible reprend sans renvoyer les parties acceptées, puis efface sa session enregistrée après finalisation. Les originaux terminés inchangés sont ignorés, les sources locales restent intactes et le bilan rend compte de chaque photo sélectionnée.

Si une session est expirée, en échec, absente ou incompatible, une nouvelle importation est lancée. Relancer ne contourne ni quotas, ni authentification, ni erreurs bloquant le lot ; résolvez la cause signalée avant un nouvel export.

## Guides associés

- [Configurer la publication Lightroom](/integrations/lightroom-configure-publish-service)
- [Reprendre une importation interrompue](/uploading/progress-and-states)