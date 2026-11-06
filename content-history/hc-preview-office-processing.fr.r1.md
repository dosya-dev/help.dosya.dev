---
{
  "articleId": "hc-preview-office-processing",
  "locale": "fr",
  "revision": 1,
  "title": "Attendre la fin du traitement d’un aperçu Office",
  "summary": "Comprenez le traitement Office, attendez les deux nouveaux essais web ou vingt interrogations mobiles et choisissez Télécharger si la conversion n’aboutit pas.",
  "category": "files",
  "articleSlug": "preview-office-processing",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification du code local le 2026-10-14 avec apps/web/src/components/office-preview.tsx, apps/mobile/src/viewer/officePreview.ts, apps/api/src/pages/api/files/[id]/preview-pdf.ts, apps/api/src/lib/onlyoffice/convert.ts. Le comportement en production n’a pas été testé ; cette révision attend sa publication.",
  "related": [
    "hc-preview-files",
    "hc-preview-unsupported-download"
  ],
  "keywords": [
    "traitement d’aperçu Office",
    "détails de dépannage des aperçus de fichiers",
    "aide dosya",
    "stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "cb99cf9863553b3f2d8c9bbbbb4749a161c2165e47069041fffe31044bf7b177"
}
---
**Préparation de l’aperçu…** indique qu’une autre conversion détient le verrou de version du fichier. Le serveur renvoie 503 avec **Retry-After: 3** tant qu’il est actif : c’est temporaire, pas une demande de réimporter le document.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/preview-office-processing-help-workflow-2026-10-14.webp" data-light-href="/screenshots/preview-office-processing-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/preview-office-processing-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/preview-office-processing-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/preview-office-processing-help-workflow-2026-10-14.webp" alt="Processus Office : garder la version choisie ouverte pendant les essais limités, rouvrir après expiration du verrou, puis télécharger et signaler le message exact affiché en repli si celui-ci persiste." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Processus Office : gardez la version choisie ouverte pendant les essais limités, rouvrez après expiration du verrou, puis téléchargez et signalez le message exact affiché en repli si celui-ci persiste. <a class="workflow-map-full" href="/screenshots/preview-office-processing-help-workflow-2026-10-14.webp" data-light-href="/screenshots/preview-office-processing-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/preview-office-processing-help-workflow-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

Le web envoie une première requête et deux nouveaux essais. Le mobile interroge toutes les 3 secondes, au plus 20 fois, en accord avec la durée de 60 secondes du verrou serveur. Remplacer le fichier en boucle crée une nouvelle version et une autre clé de conversion.

## Étapes

1. Gardez la version voulue ouverte tant que **Préparation de l’aperçu…** s’affiche.
2. N’importez pas un homonyme pour relancer le traitement : cela créerait une autre version.
3. Sur le web, attendez la première requête et les deux essais différés ; sur mobile, laissez finir les interrogations espacées de 3 secondes.
4. À l’apparition du PDF Office, vérifiez la version et un contenu connu.
5. Si le web revient à la carte ou si le mobile indique un aperçu trop long, fermez et rouvrez une fois après expiration du verrou.
6. Utilisez **Télécharger** si le même repli revient et signalez la version, la taille, le format et le message exact.

Une source de plus de 50 Mo renvoie `too_large` sans conversion. Une entrée incompatible renvoie 415. Les erreurs du service donnent 502 ; l’interface revient au repli sans interroger indéfiniment. Le PDF actuel n’est mis en cache qu’après la réussite de la conversion : un échec ne remplace pas l’original Office.

## Résultat attendu

Le traitement donne un PDF de la version inchangée du fichier ou s’arrête sur une solution de repli limitée, avec l’original téléchargeable. Le processus ne crée pas de version de remplacement pour supprimer un verrou temporaire.

## Guides associés

- [Prévisualiser les fichiers](/files/preview-files)
- [Gérer les aperçus non pris en charge](/files/preview-unsupported-download)
