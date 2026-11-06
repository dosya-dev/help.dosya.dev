---
{
  "articleId": "hc-mobile-preview-vcard",
  "locale": "fr",
  "revision": 1,
  "title": "Ouvrir une vCard sur mobile",
  "summary": "Consultez une vCard sur mobile jusqu’au plafond d’aperçu de 200 Kio, ouvrez son lecteur de contacts et distinguez sa limite d’analyse séparée de 5 Mio.",
  "category": "files",
  "articleSlug": "mobile-preview-vcard",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Sources vérifiées localement le 2026-10-14 : apps/mobile/src/viewer/useFilePreview.ts, apps/mobile/src/viewer/viewerModel.ts, apps/mobile/src/viewer/stages/ContactsStage.tsx, apps/mobile/src/contacts/vcardFile.ts et apps/mobile/app/(tabs)/(files)/file/[id]/contacts.tsx. Comportement en production non testé ; révision en attente de publication.",
  "related": [
    "hc-mobile-browse",
    "hc-mobile-download-file"
  ],
  "keywords": [
    "aperçu vCard mobile",
    "aperçus de documents mobiles",
    "aide dosya",
    "stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "9c488b6e21a1f4bc233dda9245e41a15742b141a95cee494a827e00e9f918a67"
}
---
Un fichier `.vcf` accède à l’aperçu de contacts seulement s’il ne dépasse pas 200 Kio. Le premier écran montre jusqu’à quatre fiches au lieu du texte `BEGIN:VCARD` brut. **View contact** ou **Afficher les contacts** ouvre le lecteur avec recherche.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-preview-vcard-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-preview-vcard-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-preview-vcard-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-preview-vcard-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-preview-vcard-help-workflow-2026-10-14.webp" alt="Processus vCard mobile : plafond intégré de 200 Kio, Afficher les contacts, actions sur les contacts et enregistrement d’une nouvelle version si le fichier est déverrouillé." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Le processus distingue le plafond de récupération de 200 Kio de la visionneuse de la limite de protection de 5 Mio appliquée ensuite par l’analyseur du lecteur de contacts. <a class="workflow-map-full" href="/screenshots/mobile-preview-vcard-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-preview-vcard-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-preview-vcard-help-workflow-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

L’aperçu affiche le nom d’affichage du contact et le premier numéro, l’adresse e-mail, l’organisation ou **Aucun numéro**. Au-delà de quatre fiches, il ajoute **et _N_ de plus**. La route dédiée refuse aussi un contenu de plus de 5 Mio. Cette protection d’analyse ultérieure ne relève pas le plafond de récupération de 200 Kio de la visionneuse.

## Étapes

1. Ouvrez le fichier `.vcf` dans **Fichiers**. Vérifiez que sa taille affichée ne dépasse pas 200 Kio pour obtenir l’aperçu intégré.
2. Examinez les quatre fiches de l’aperçu vCard et le nombre de contacts restants avant d’ouvrir toute la liste.
3. Touchez **Afficher 1 contact** ou **Afficher _N_ contacts** pour ouvrir le lecteur de contacts.
4. Dans ce lecteur vCard, recherchez un nom, un numéro, une adresse e-mail ou une organisation sans rien importer dans le carnet d’adresses de l’appareil.
5. Touchez un numéro ou une adresse e-mail seulement pour transmettre cette coordonnée au composeur ou à l’application e-mail de l’appareil. Ouvrir le VCF seul n’effectue aucune importation.
6. Si le fichier n’a aucun verrou, choisissez **Enregistrer** seulement pour créer une nouvelle version cloud. Les champs masqués inchangés sont préservés.

Les fichiers entièrement verrouillés exigeant encore un mot de passe et ceux de plus de 200 Kio restent dans la visionneuse, où le repli pour texte volumineux propose de télécharger sans analyser. La route de contacts a sa propre limite de 5 Mio pour un accès direct ou déjà ouvert. La lecture seule reste non modifiable. Sans verrou, le fichier se modifie dans dosya, mais enregistrer importe une nouvelle version VCF, sans ajouter discrètement de fiches aux Contacts du téléphone.

## Résultat attendu

Un VCF respectant le plafond de 200 Kio de la visionneuse affiche les noms analysés et les champs utilisables sans importation sur l’appareil. Au-delà, le téléchargement est proposé. Une modification volontaire crée une nouvelle version dosya.

## Guides associés

- [Parcourir les fichiers sur mobile](/files/mobile-browse-files)
- [Télécharger sur mobile](/files/mobile-download-file)
