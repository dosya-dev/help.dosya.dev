---
{
  "articleId": "hc-mobile-preview-office",
  "locale": "fr",
  "revision": 1,
  "title": "Prévisualiser un document Office sur mobile",
  "summary": "Consultez les fichiers Office sur mobile via la conversion PDF du serveur. Comprenez la limite source de 50 Mio et résolvez les erreurs de préparation ou d’accès.",
  "category": "files",
  "articleSlug": "mobile-preview-office",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Sources vérifiées localement le 2026-10-14 : apps/mobile/src/viewer/stages/OfficeStage.tsx, apps/mobile/src/viewer/officePreview.ts, apps/mobile/src/viewer/useFilePreview.ts, apps/api/src/pages/api/files/[id]/preview-pdf.ts. Comportement en production non testé ; révision en attente de publication. Vérification ciblée le 2026-10-23 : apps/mobile/src/files/fileUrl.ts et apps/mobile/src/viewer/useFilePreview.ts demandent preview-pdf sans paramètre de version historique. L’écran mobile Versions propose une restauration, pas une sélection pour l’aperçu. Plafonds source/PDF de 50 * 1024 * 1024 octets confirmés dans apps/api/src/pages/api/files/[id]/preview-pdf.ts et apps/api/src/lib/onlyoffice/convert.ts. Illustration générique du processus inspectée retirée, car elle reprenait l’unité obsolète 50 MB. Étapes conservées. Date de révision complète d’origine conservée. Aucune conversion en production.",
  "related": [
    "hc-mobile-browse",
    "hc-mobile-download-file"
  ],
  "keywords": [
    "aperçu Office mobile",
    "aperçus de documents mobiles",
    "aide dosya",
    "stockage cloud"
  ],
  "sourceRevision": 7,
  "sourceHash": "c4433b46cb759bd6e9a96b6c617534e33f7bbe2246273024a8ec649a2f6c5994"
}
---
dosya mobile demande au serveur de convertir en PDF la version actuelle des fichiers Office pris en charge. La visionneuse est en lecture seule : la modification reste dans l’éditeur web. Un fichier entièrement verrouillé, en lecture seule, masqué ou inaccessible n’est pas converti.

Les formats pris en charge incluent DOCX, XLSX, PPTX et les anciennes familles DOC, XLS et PPT acceptées par le service. La source ne doit pas dépasser 50 Mio (52 428 800 octets), tout comme le PDF converti. La conversion actuelle peut être mise en cache. L’aperçu Office mobile demande la version actuelle. Ouvrir l’historique des versions mobile ne sélectionne pas un ancien rendu pour l’aperçu.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-preview-office-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-preview-office-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-preview-office-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-preview-office-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-preview-office-help-workflow-2026-10-14.webp" alt="Quatre étapes pour ouvrir un document Office, attendre sa conversion et résoudre les problèmes de taille ou de préparation." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Ouvrez le fichier Office actuel et attendez sa conversion PDF. Si la préparation s’arrête, suivez les instructions précises de téléchargement ou de nouvelle tentative. <a class="workflow-map-full" href="/screenshots/mobile-preview-office-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-preview-office-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-preview-office-help-workflow-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Étapes

1. Ouvrez **Fichiers** dans le bon espace de travail et choisissez le document Office par son nom complet.
2. Si dosya affiche un badge de verrouillage, utilisez un téléchargement autorisé. La conversion PDF refuse les sources entièrement verrouillées ou en lecture seule, même après validation du mot de passe mobile.
3. Attendez pendant **Préparation de l’aperçu…**. L’application revérifie toutes les 3 secondes et autorise 20 tentatives de préparation.
4. Quand le PDF apparaît, parcourez ses pages et vérifiez un titre ou une valeur du document source.
5. Si **Ce fichier est trop volumineux pour être prévisualisé. Téléchargez-le plutôt.** apparaît, utilisez le téléchargement : la source ou le PDF converti a dépassé 50 Mio.
6. Pour **Ce type de fichier ne peut pas être prévisualisé** ou **Impossible de préparer un aperçu pour ce fichier.**, vérifiez l’accès et le format, puis téléchargez l’original ou réessayez après rétablissement du service.

Une réponse 503 signifie que la conversion continue, pas que le document est endommagé. Après 20 vérifications, soit environ une minute plus le temps des requêtes, le client mobile arrête de sonder et indique que l’aperçu prend trop de temps. Les formats non pris en charge ont leurs instructions de téléchargement. Pour les fichiers absents, masqués ou verrouillés et les autres échecs, le message de préparation générique s’affiche.

## Résultat attendu

Un PDF lisible de la version actuelle du document pris en charge s’ouvre. Si la conversion ne produit pas ce PDF, la visionneuse affiche un état précis de taille, format, délai ou préparation, et laisse l’original téléchargeable.

## Guides associés

- [Parcourir les fichiers sur mobile](/files/mobile-browse-files)
- [Télécharger sur mobile](/files/mobile-download-file)
