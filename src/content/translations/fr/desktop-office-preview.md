---
{
  "articleId": "hc-desktop-office-preview",
  "locale": "fr",
  "revision": 1,
  "title": "Prévisualiser un document Office dans l’application de bureau",
  "summary": "Prévisualisez dans l’application de bureau des fichiers source Office convertis en PDF côté serveur, comprenez la limite de taille de 50 MiB et corrigez les erreurs de conversion ou de réseau.",
  "category": "desktop",
  "articleSlug": "desktop-office-preview",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification locale effectuée le 14/10/2026 à partir de apps/desktop/src/renderer/components/files/OfficePreview.tsx, apps/desktop/src/renderer/lib/file-type.ts, apps/api/src/pages/api/files/[id]/preview-pdf.ts, apps/api/src/lib/onlyoffice/convert.ts et apps/desktop/tests/e2e/office-preview.spec.ts. Formats source vérifiés, limites de 50 MiB, intervalle entre les nouvelles tentatives de 3 secondes, délai d’expiration après 20 tentatives, gestion des versions et messages d’échec exacts. Le comportement en production n’a pas été testé à nouveau.",
  "related": [
    "hc-desktop-install",
    "hc-preview-files"
  ],
  "keywords": [
    "prévisualisation Office sur ordinateur",
    "visionneuse de fichiers sur ordinateur",
    "assistance Dosya",
    "stockage cloud sur ordinateur"
  ],
  "sourceRevision": 5,
  "sourceHash": "7fdcd5371b128691fc7b5cc81f968b257ba8c24d4bcf615a9bbc45161ec08a58"
}
---
L’application de bureau demande au serveur de convertir le fichier en PDF et affiche le PDF renvoyé dans une visionneuse intégrée en lecture seule. Le document n’est pas converti sur votre appareil uniquement, et sa prévisualisation ne modifie pas la source.

<figure class="help-screenshot"><a href="/screenshots/desktop-office-preview-help-workflow-2026-10-14.webp"><img src="/screenshots/desktop-office-preview-help-workflow-2026-10-14.webp" alt="Prévisualisation Office : conversion côté serveur vers un PDF en lecture seule dans la fenêtre de l’application de bureau." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>dosya convertit une source Office compatible sur le serveur et intègre le PDF temporaire pour permettre sa lecture. <a href="/screenshots/desktop-office-preview-help-workflow-2026-10-14.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Avant de commencer

Utilisez un fichier DOCX, XLSX, PPTX, DOC, XLS, PPT, ODT, ODS, ODP, RTF ou CSV de 50 MiB maximum. Vous devez être connecté et autorisé à afficher le fichier sélectionné ; aucun contrôle de rôle distinct pour la prévisualisation sur ordinateur n’est disponible.

## Étapes

1. Ouvrez le fichier Office depuis **Fichiers**.
2. Pendant sa conversion par le serveur, laissez la visionneuse ouverte sur **Préparation de l’aperçu…**. Une conversion en cours fait l’objet d’une nouvelle tentative toutes les **3 secondes**, jusqu’à **20 tentatives**.
3. Lisez le résultat PDF avec les contrôles PDF intégrés. Cette interface sert à l’affichage ; utilisez le processus d’édition distinct du produit lorsque vous devez modifier le contenu du document.
4. Si vous avez sélectionné une ancienne version du fichier avant d’ouvrir la visionneuse, vérifiez les pages de cette version ; la version actuelle est mise en cache séparément des demandes associées à cette version.

<figure class="help-screenshot"><a href="/screenshots/desktop-app-overview-2026-10-13.webp"><img src="/screenshots/desktop-app-overview-2026-10-13.webp" alt="Zone Fichiers de l’application de bureau Dosya contenant la source Office avant sa conversion en PDF côté serveur." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Le PDF est une version destinée à l’affichage ; la source Office reste l’objet de référence dans le stockage. <a href="/screenshots/desktop-app-overview-2026-10-13.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

L’URL blob du PDF temporaire est révoquée à la fermeture du composant. Ce nettoyage concerne uniquement la ressource de prévisualisation locale, et non le document Office stocké.

## Résultat attendu

Les pages converties sont lisibles dans la fenêtre de l’application de bureau, tandis que l’original dans le stockage cloud et l’historique des versions restent inchangés.

## Résolution des problèmes

Après la période de nouvelles tentatives, l’application affiche **« This preview is taking too long. Download the file instead. »**. Une source qui dépasse la limite entraîne **« This file is too large to preview. Download it instead. »**

**« This file type cannot be previewed. Download it instead. »** signale un type de conversion non pris en charge. **« Could not reach the server. »** indique un problème de connexion, tandis que **« Could not prepare a preview for this file. »** couvre une autre erreur de conversion. Téléchargez l’original lorsque les nouvelles tentatives ne permettent pas de produire une prévisualisation.

## Guides associés

- [Installer l’application de bureau](/desktop/install-and-sign-in)
- [Prévisualiser des fichiers](/files/preview-files)
