---
{
  "articleId": "hc-preview-vcard-contact",
  "locale": "fr",
  "revision": 1,
  "title": "Prévisualiser un fichier de contacts vCard",
  "summary": "Prévisualisez un ou plusieurs contacts vCard, vérifiez les champs, modifiez les valeurs prises en charge et conservez les données non affichées à l’enregistrement d’une version.",
  "category": "files",
  "articleSlug": "preview-vcard-contact",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification locale avec apps/web/src/components/vcard-viewer.tsx, apps/web/src/lib/vcard.ts, apps/web/src/lib/vcard.test.ts et apps/mobile/src/contacts/vcardFile.ts. Aucun fichier de contacts de production modifié, aucune action en production.",
  "related": [
    "hc-preview-files",
    "hc-archive-preview"
  ],
  "keywords": [
    "aperçu de contacts vCard",
    "aperçus de documents et données",
    "aide dosya",
    "stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "8411ec110a9e96d192f2b3a15c8de6d4b4f79e8f8e5ec241d451302515f9ed49"
}
---
dosya reconnaît VCF et vCard avant le texte général. La vue web analyse une ou plusieurs fiches et affiche les noms, l’organisation, la fonction, les numéros de téléphone, les adresses e-mail, les adresses, les URL, l’anniversaire, les notes et la photo intégrée.

<figure class="help-screenshot"><a href="/screenshots/preview-vcard-contact-help-workflow-2026-10-14.webp"><img src="/screenshots/preview-vcard-contact-help-workflow-2026-10-14.webp" alt="Processus vCard : rechercher un contact, vérifier les champs analysés, Modifier, Enregistrer et confirmer la version." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Examinez les champs avant Modifier : Enregistrer importe une nouvelle version du fichier de contacts. <a href="/screenshots/preview-vcard-contact-help-workflow-2026-10-14.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Avant de commencer

- Vérifiez l’espace actif, le nom et la version. L’aperçu seul ne modifie rien ; **Enregistrer** dans l’éditeur remplace le contenu actuel par une nouvelle version du fichier.
- Les numéros de téléphone, les adresses, les notes, les anniversaires et les photos sont des données personnelles. Ouvrir un lien peut transmettre des informations aux applications téléphone, e-mail, carte ou navigateur.
- Sur mobile, l’analyse en contacts ne s’effectue qu’à 5 Mio ou moins ; les gros fichiers évitent l’analyse synchrone. La visionneuse web récupère le contenu vCard sans cette limite mobile.

## Étapes

1. Ouvrez le fichier VCF ou vCard depuis **Fichiers** et attendez la fin de **Chargement du contact…**.
2. Pour plusieurs contacts, utilisez **Rechercher un contact**. La recherche compare le nom affiché, l’adresse e-mail, le numéro de téléphone ou l’organisation et indique **Aucun résultat** sans résultat.
3. Choisissez un contact et comparez le nom visible, l’organisation ou la fonction, les numéros de téléphone, les adresses e-mail, l’adresse, l’URL, l’anniversaire, la note et la photo à la source attendue.
4. Vérifiez la destination avant d’ouvrir un lien de téléphone, e-mail, carte ou URL. Pour la valeur littérale, survolez le champ et choisissez **Copier**.
5. Pour modifier les champs compatibles, choisissez **Modifier**. L’édition web couvre **Nom**, **Téléphone** et **E-mail**, avec types de téléphone mobile, home, work, main, fax ou other et types d’e-mail home, work ou other.
6. Choisissez **Enregistrer**. La réussite affiche **Enregistré** et **Nouvelle version du contact enregistrée.** L’adresse, l’organisation, les notes, la photo et les autres propriétés intactes sont conservées dans la vCard sérialisée.

<figure class="help-screenshot"><a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="Cadre de visionneuse dosya pour vérifier le nom et la version du fichier vCard choisi avant modification des contacts." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Vérifiez l’identité dans la visionneuse pour ne pas modifier une sauvegarde homonyme d’un autre dossier ou d’une autre version. <a href="/screenshots/preview-supported-image-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Erreurs et récupération

**Impossible de lire ce fichier de contacts.** apparaît si le téléchargement est impossible ou si aucune entrée vCard n’est reconnue. Téléchargez l’original et cherchez `BEGIN:VCARD`. Le `END:VCARD` correspondant est standard mais pas exigé ici : une fiche commencée sans fin est acceptée avec au moins une propriété séparée par deux-points ; un bloc fermé vide `BEGIN:VCARD`/`END:VCARD` est reconnu comme fiche sans nom.

L’initialisation peut afficher **Enregistrement impossible** avec **Impossible de lancer l’importation** ; l’importation peut plutôt indiquer **Impossible d’enregistrer**. Le contact affiché reste inchangé si l’une des requêtes échoue. Après réussite, utilisez **Versions** pour examiner ou restaurer la version précédente.

## Résultat attendu

dosya présente les contacts et champs attendus sans les importer dans le carnet de l’appareil. Une modification réussie crée une nouvelle version cloud récupérable, tout en gardant les champs non exposés par l’éditeur.

## Guides associés

- [Prévisualiser les fichiers](/files/preview-files)
- [Examiner une archive](/files/archive-preview)
