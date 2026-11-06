---
{
  "articleId": "hc-mobile-contacts-export-vcard",
  "locale": "fr",
  "revision": 1,
  "title": "Exporter les contacts sauvegardés en vCard sur mobile",
  "summary": "Créez le VCF de sauvegarde mobile, identifiez son nom exact et son contenu, puis vérifiez la copie cloud mise en file avant tout transfert ou restauration.",
  "category": "files",
  "articleSlug": "mobile-contacts-export-vcard",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Sources examinées localement le 2026-10-14 : apps/mobile/app/contacts.tsx, apps/mobile/src/contacts/backupContacts.ts, apps/mobile/src/contacts/contactsSource.ts, apps/mobile/src/contacts/vcard.ts, apps/mobile/src/backup/folders.ts. Le comportement en production n’a pas été testé. Cette révision attend sa publication.",
  "related": [
    "hc-contacts-backup",
    "hc-contacts-restore"
  ],
  "keywords": [
    "contacts mobile export vCard",
    "Processus avancés de contacts mobiles",
    "Aide dosya",
    "stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "c0bd8f413992a8771dd5f91012dee80f6c6982fb29d9afd1246b07795f2b7bc3"
}
---
L’écran Contacts exporte le carnet d’adresses dans un fichier vCard 3.0, puis le met en file d’importation. Il n’a ni bouton **Export vCard** distinct ni sélecteur de destination locale.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-contacts-export-vcard-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-contacts-export-vcard-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-contacts-export-vcard-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-contacts-export-vcard-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-contacts-export-vcard-help-workflow-2026-10-14.webp" alt="Processus vCard mobile : autorisation Contacts, Back up contacts now, création de contacts-YYYY-MM-DD.vcf, importation en file et vérification cloud dans l’espace de travail actif." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Processus vCard mobile : autorisez l’accès aux contacts, vérifiez l’espace de travail actif, créez le VCF daté avec **Sauvegarder maintenant**, attendez l’importation et vérifiez le fichier cloud. <a class="workflow-map-full" href="/screenshots/mobile-contacts-export-vcard-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-contacts-export-vcard-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-contacts-export-vcard-help-workflow-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

Le nom généré est `contacts-YYYY-MM-DD.vcf`, selon la date locale du téléphone. Répéter l’action le même jour crée une autre importation du même nom. Le service d’importation gère les versions cloud ou les conflits de nom.

## Étapes

1. Ouvrez **Paramètres** et choisissez **Contacts** dans l’espace de travail actif.
2. Touchez **Autoriser l’accès aux contacts** si l’explication apparaît. Après un refus, accordez l’accès dans les paramètres système et revenez.
3. Vérifiez le nom de l’espace de travail avant l’export : la destination de sauvegarde est l’espace actif.
4. Touchez **Sauvegarder maintenant** et notez le message **Sauvegarde de _N_ contacts**.
5. Surveillez le panneau d’importation jusqu’à la fin de l’importation du VCF. Le message de mise en file ne confirme pas la fin du transfert.
6. Dans les **Fichiers** du cloud, ouvrez le dossier de sauvegarde Contacts. Vérifiez la présence du VCF daté et des fiches attendues.

### Données et chronologie

dosya lit le carnet d’adresses par pages de 100 contacts. Il sérialise les noms, numéros de téléphone, adresses e-mail et libellés avec des fins de ligne CRLF et l’échappement vCard 3.0. Le VCF temporaire est écrit dans le cache de l’application, puis mis en file avec le type MIME `text/vcard`.

L’horodatage **Dernière sauvegarde** est enregistré à la mise en file, avant la fin éventuelle du transfert distant. Vérifiez surtout le panneau d’importation et le fichier cloud. Si l’autorisation échoue, l’écran indique **Autorisation d’accès aux contacts refusée.** Les autres échecs affichent l’erreur source ou **Sauvegarde impossible.**

Cette sauvegarde produit un fichier dans l’espace de travail. Pour en placer une copie dans Files, Drive, Mail ou une autre application, ouvrez le VCF terminé dans dosya et utilisez les commandes d’enregistrement ou de partage, selon son mode de verrou.

## Résultat attendu

Un VCF daté contenant les contacts fournis par le téléphone est mis en file dans le dossier Contacts de l’espace de travail actif. Il n’est prêt à transférer ou restaurer qu’après la fin de l’importation et l’ouverture réussie de la copie cloud.

## Guides associés

- [Sauvegarder les contacts](/files/contacts-backup)
- [Restaurer les contacts](/files/contacts-restore)
