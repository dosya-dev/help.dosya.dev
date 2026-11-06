---
{
  "articleId": "hc-zapier-refresh-trigger-sample",
  "locale": "fr",
  "revision": 1,
  "title": "Actualiser un échantillon du déclencheur dosya dans Zapier",
  "summary": "Créez un fichier témoin dosya actuel pour Zapier, comprenez le parcours limité de l’espace de travail et réassociez les champs sans changer la portée du déclencheur actif.",
  "category": "integrations",
  "articleSlug": "zapier-refresh-trigger-sample",
  "status": "published",
  "lastReviewed": "2026-10-29",
  "verification": "Sources examinées localement le 14/10/2026 : apps/zapier/src/triggers/new-file.js, apps/zapier/src/lib/file-row.js, apps/zapier/src/lib/samples.js, apps/zapier/test/triggers.new-file.test.js. Le comportement en production de « Actualiser un échantillon du déclencheur dosya dans Zapier » n’a pas été testé. Cette révision attend sa publication.",
  "related": [
    "hc-zapier-connect",
    "hc-zapier-troubleshoot"
  ],
  "keywords": [
    "actualiser un échantillon de déclencheur Zapier",
    "détails de fiabilité des processus Zapier",
    "aide dosya",
    "intégration de stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "6480726b7314009d8e3d228d5c9781777decc6ec4f24a2a93f7757440776d50a"
}
---
Tester **New File** charge des fiches de fichiers récents, sans attendre un envoi de webhook ni parcourir l’espace de travail sans limite. Le chargement examine d’abord la racine, puis un nombre limité de dossiers, et renvoie les mêmes champs que les événements réels.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/zapier-refresh-trigger-sample-help-workflow-2026-10-14.webp" data-light-href="/screenshots/zapier-refresh-trigger-sample-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/zapier-refresh-trigger-sample-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/zapier-refresh-trigger-sample-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/zapier-refresh-trigger-sample-help-workflow-2026-10-14.webp" alt="Quatre volets : garder l’espace de travail du déclencheur, créer un échantillon unique à la racine, choisir le fichier actualisé et vérifier son File ID dans une action associée." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Quatre volets : garder l’espace de travail du déclencheur, créer un échantillon unique à la racine, choisir le fichier actualisé et vérifier son File ID dans une action associée. <a class="workflow-map-full" href="/screenshots/zapier-refresh-trigger-sample-help-workflow-2026-10-14.webp" data-light-href="/screenshots/zapier-refresh-trigger-sample-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/zapier-refresh-trigger-sample-help-workflow-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Étapes

1. Confirmez que le Zap utilise **New File** de dosya et le **Workspace** prévu. Actualiser un échantillon ne change pas cet espace de travail enregistré et ne recrée pas à lui seul le webhook actif.
2. Créez si possible un petit fichier au nom unique à la racine. Examinée en premier, elle est l’emplacement le plus fiable pour un échantillon dans un espace de travail riche en dossiers.
3. Si le fichier doit être dans un dossier, choisissez-en un susceptible d’apparaître tôt dans l’arborescence. Le prélèvement examine au plus 12 dossiers et s’arrête après environ 25 lignes.
4. Relancez le test du déclencheur Zapier. Le chargement demande les fichiers les plus récents, jusqu’à 100 par emplacement examiné, puis reprend la vraie valeur `current_version` sans attribuer la version 1 à tous les échantillons.
5. Choisissez le fichier au nouveau nom et réassociez les champs des actions en aval si leur schéma était obsolète. Vérifiez `file_id`, `folder_id` et `version`. Un fichier racine a bien `folder_id: null`.
6. Ne publiez qu’après un test en aval utilisant le File ID actualisé. Ne supprimez le fichier témoin ensuite que si aucune étape publiée n’en dépend encore comme entrée fixe.

Si le nouveau fichier est absent, le parcours limité n’a peut-être pas atteint son dossier. Déplacez un échantillon jetable à la racine plutôt que de créer des fichiers à répétition dans tout l’espace de travail.

<figure class="help-screenshot"><a href="/screenshots/zapier-integration-overview-2026-10-13.webp"><img src="/screenshots/zapier-integration-overview-2026-10-13.webp" alt="Référence pour « Actualiser un échantillon du déclencheur dosya dans Zapier » : présentation de l’intégration Zapier de dosya." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Référence pour « Actualiser un échantillon du déclencheur dosya dans Zapier » : présentation de l’intégration Zapier de dosya. <a href="/screenshots/zapier-integration-overview-2026-10-13.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

L’éditeur affiche un échantillon dosya actuel et identifiable, avec les mêmes clés qu’un événement réel. Son dossier et sa version sont exacts, et le déclencheur actif reste limité à l’espace de travail choisi précédemment.

## Guides associés

- [Connecter dosya à Zapier](/integrations/zapier)
- [Résoudre les problèmes Zapier](/troubleshooting/zapier)
