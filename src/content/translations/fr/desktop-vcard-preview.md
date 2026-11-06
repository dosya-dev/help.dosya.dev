---
{
  "articleId": "hc-desktop-vcard-preview",
  "locale": "fr",
  "revision": 1,
  "title": "Prévisualiser une vCard dans l’application de bureau",
  "summary": "Consultez un ou plusieurs contacts dans un aperçu VCF, recherchez dans les champs analysés, copiez les valeurs exactes et repérez quand les liens externes partagent des données.",
  "category": "desktop",
  "articleSlug": "desktop-vcard-preview",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification locale du 14/10/2026 dans les fichiers source apps/desktop/src/renderer/components/files/VCardView.tsx, apps/desktop/src/renderer/lib/vcard.ts, apps/desktop/src/renderer/lib/file-type.ts et apps/desktop/src/main/index.ts. Le routage VCF/vCard, l’analyse dans le moteur de rendu, les champs de recherche pour plusieurs contacts, l’indicateur visuel de copie de 1,2 seconde, la politique des liens externes HTTP/HTTPS et les états exacts de chargement et d’erreur ont été vérifiés. Aucun test dédié de vCard sur ordinateur n’a été trouvé ; le comportement en production n’a pas été testé à nouveau.",
  "related": [
    "hc-desktop-install",
    "hc-preview-files"
  ],
  "keywords": [
    "aperçu vCard sur ordinateur",
    "visionneuse de fichiers de bureau",
    "aide dosya",
    "stockage cloud sur ordinateur"
  ],
  "sourceRevision": 5,
  "sourceHash": "6610e81e88e776fa395a2e560a39c00bb9f81c76d8e951521705bd6bf80de754"
}
---
La visionneuse vCard récupère un fichier `.vcf` ou `.vcard` et analyse ses contacts dans le moteur de rendu de bureau. Consultation et recherche sont en lecture seule : aucune importation dans un carnet d’adresses.

<figure class="help-screenshot"><a href="/screenshots/desktop-vcard-preview-help-workflow-2026-10-14.webp"><img src="/screenshots/desktop-vcard-preview-help-workflow-2026-10-14.webp" alt="Aperçu d’une vCard avec recherche de plusieurs contacts, détails analysés, actions de copie et liens externes." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Les fiches de contact analysées restent en lecture seule ; les actions liées au presse-papiers et aux liens externes ont des effets distincts sur la confidentialité. <a href="/screenshots/desktop-vcard-preview-help-workflow-2026-10-14.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Avant de commencer

Ouvrez un fichier de contacts que vous avez le droit de consulter. Les coordonnées sont sensibles : leur copie place leur valeur exacte dans le presse-papiers du système, et l’ouverture d’une carte ou d’un site web peut divulguer cette valeur à un service externe.

## Étapes

1. Ouvrez le fichier et patientez pendant l’affichage de **Chargement du contact…**.
2. Consultez le nom, le poste, l’organisation, les numéros de téléphone, les adresses e-mail et postales, les sites web, la date d’anniversaire, la note et la photo intégrée de la fiche sélectionnée, si ces champs existent.
3. Si le fichier contient plusieurs contacts, utilisez **Rechercher un contact**. La recherche porte sur le nom complet, l’e-mail, le téléphone et l’organisation. Si aucun contact ne correspond, **Aucun résultat** s’affiche.
4. Sélectionnez une adresse pour l’ouvrir dans Google Maps en HTTP/HTTPS, ou un site web pour l’ouvrir dans le navigateur du système. La politique de navigation de l’application de bureau bloque les destinations `tel:` et `mailto:` ; utilisez donc le bouton de copie du numéro de téléphone ou de l’adresse e-mail plutôt que d’attendre l’ouverture d’une application de téléphonie ou de messagerie.
5. Utilisez le bouton de copie d’un champ pour obtenir sa valeur exacte. L’indicateur de réussite reste affiché pendant environ **1,2 seconde**.

<figure class="help-screenshot"><a href="/screenshots/desktop-app-overview-2026-10-13.webp"><img src="/screenshots/desktop-app-overview-2026-10-13.webp" alt="Navigateur de fichiers de bureau dosya utilisé pour choisir la source VCF sans importer ses contacts." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>La consultation de ce fichier ne crée ni fiche de carnet d’adresses ni nouvelle version du fichier dans dosya. <a href="/screenshots/desktop-app-overview-2026-10-13.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

Google Maps reçoit l’adresse intégrée dans l’URL, et le navigateur accède aux sites web comme lors d’une visite ordinaire. Effacez ensuite le presse-papiers lorsque les données copiées ne doivent pas rester accessibles aux autres applications locales.

## Résultat attendu

La visionneuse sépare chaque contact analysé et n’expose que les champs présents dans le fichier. La prévisualisation ne crée aucun fichier Dosya, aucune fiche de contact ni aucune version.

## Dépannage

**« This contact file couldn't be read. »** indique que la requête brute ou l’analyse de la vCard n’a pas abouti. Vérifiez que le fichier stocké contient un texte vCard valide et que votre session peut y accéder, puis rouvrez l’aperçu.

Si certains détails attendus sont absents, examinez la source à l’aide d’un autre outil vCard ; la visionneuse ne peut pas afficher un champ absent ou mal formé dans la fiche analysée.

Si un numéro de téléphone ou une adresse e-mail ne s’ouvre pas, il s’agit d’une limitation de la navigation vers l’extérieur de l’application de bureau. Survolez la ligne et sélectionnez **Copier** pour utiliser la valeur dans une autre application.

## Guides associés

- [Installer l’application de bureau](/desktop/install-and-sign-in)
- [Prévisualiser des fichiers](/files/preview-files)
