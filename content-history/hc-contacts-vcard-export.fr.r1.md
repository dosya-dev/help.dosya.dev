---
{
  "articleId": "hc-contacts-vcard-export",
  "locale": "fr",
  "revision": 1,
  "title": "Exporter les contacts en vCard",
  "summary": "Créez l’export vCard mobile dosya, comprenez ses champs et sa destination cloud, puis téléchargez ou partagez le fichier vérifié avec précaution.",
  "category": "files",
  "articleSlug": "contacts-vcard-export",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Vérifié localement dans apps/mobile/src/contacts/backupContacts.ts, apps/mobile/src/contacts/vcard.ts, apps/mobile/app/contacts.tsx et apps/mobile/app/(tabs)/(files)/file/[id].tsx le 2026-10-14. Aucun export ni partage créé en production.",
  "related": [
    "hc-mobile-permissions",
    "hc-mobile-backup-settings"
  ],
  "keywords": [
    "export contacts vCard",
    "sauvegarde contacts mobile",
    "Aide dosya",
    "stockage cloud",
    "gestion de fichiers"
  ],
  "sourceRevision": 6,
  "sourceHash": "d5d31d5e5de145f571c55fcc3bc498866eb539b85ed4780ccd65456f84960b6f"
}
---
L’export des contacts dosya passe par **Sauvegarder maintenant**. Il crée une vCard cloud. L’écran Contacts n’a ni sélecteur d’export distinct, ni commande d’enregistrement local, ni feuille de partage.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/contacts-vcard-export-workflow-map-2026-10-14.webp" data-light-href="/screenshots/contacts-vcard-export-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/contacts-vcard-export-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/contacts-vcard-export-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/contacts-vcard-export-workflow-map-2026-10-14.webp" alt="Export vCard des contacts : fiches lisibles du téléphone, fichier dosya daté, puis partage facultatif depuis Fichiers." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Créez et vérifiez d’abord la vCard cloud. Choisissez ensuite de la télécharger ou de la partager si une autre destination a besoin des données. <a class="workflow-map-full" href="/screenshots/contacts-vcard-export-workflow-map-2026-10-14.webp" data-light-href="/screenshots/contacts-vcard-export-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/contacts-vcard-export-workflow-map-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Format et confidentialité

Le fichier contacts-YYYY-MM-DD.vcf, daté en heure locale, est importé en text/vcard. Les fiches vCard 3.0 utilisent N, FN, TEL et EMAIL. Les noms, numéros de téléphone et adresses e-mail non vides sont inclus. Les photos, comptes, notes, organisations, adresses, anniversaires et identifiants sont exclus.

## Étapes

1. Choisissez l’espace de travail et examinez tout le carnet d’adresses : aucun sélecteur de sous-ensemble n’existe.
2. Ouvrez **Paramètres** > **Contacts**, autorisez l’accès et choisissez **Sauvegarder maintenant**.
3. Attendez la fin de l’importation, au-delà de **Sauvegarde de N contacts**.
4. Ouvrez **Fichiers** > **Mobile Backup** > nom de l’appareil > **Contacts**.
5. Comparez le nombre et quelques noms. L’aperçu structuré mobile s’applique jusqu’à 5 Mio.
6. Téléchargez normalement ou utilisez **Partager via…** seulement si le rôle et le verrou l’autorisent.

<figure class="help-screenshot"><a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp"><img src="/screenshots/app-choice-mobile-availability-2026-10-12.webp" alt="Cartes du client mobile dosya : création de la vCard du carnet d’adresses avant son partage externe." width="900" height="766" loading="lazy" decoding="async" /></a><figcaption>Le téléphone crée la vCard dans le stockage cloud. Sa distribution passe par les actions du fichier stocké. <a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

Une vCard compatible avec les champs pris en charge apparaît dans le dossier Contacts de l’appareil. L’export ne modifie pas les fiches source.

Télécharger ou partager crée une copie en clair hors des contrôles de l’espace de travail. Révoquer un lien dosya n’efface pas la copie enregistrée du destinataire.

## Dépannage

- **Aucun bouton Export n’existe.** La sauvegarde produit l’export.
- **Une propriété manque.** Vérifiez qu’il s’agit d’un nom, d’un numéro de téléphone ou d’une adresse e-mail pris en charge.
- **Le nom du jour existe.** Vérifiez l’historique : une importation du même nom peut créer une version.
- **Partager via… est absent.** Ce rôle et ce mode de verrou doivent autoriser le téléchargement du fichier.
- **L’importation échoue ailleurs.** Vérifiez l’intégrité de l’importation et utilisez une application compatible vCard 3.0.

## Guides associés

- [Autorisations mobiles](/account/mobile-permissions)
- [Paramètres de sauvegarde mobile](/files/mobile-backup-settings)
