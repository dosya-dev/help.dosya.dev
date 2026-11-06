---
{
  "articleId": "hc-mobile-contacts-review-before-backup",
  "locale": "fr",
  "revision": 1,
  "title": "Vérifier les contacts avant la sauvegarde mobile",
  "summary": "Vérifiez les champs exportés par dosya et le carnet d’adresses du téléphone, puis contrôlez la vCard mise en file avant de la considérer comme une sauvegarde.",
  "category": "files",
  "articleSlug": "mobile-contacts-review-before-backup",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Vérifié localement dans apps/mobile/app/contacts.tsx, apps/mobile/src/contacts/contactsSource.ts, apps/mobile/src/contacts/vcard.ts et apps/mobile/src/viewer/stages/ContactsStage.tsx le 2026-10-14. Aucun accès aux données de contacts en production.",
  "related": [
    "hc-contacts-backup",
    "hc-contacts-restore"
  ],
  "keywords": [
    "vérification contacts avant sauvegarde mobile",
    "Processus avancés de contacts mobiles",
    "Aide dosya",
    "stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "7365dfaf745622db3f7c8a0457ef44ff0fd74b2d2afa9d68a1a76270922c727e"
}
---
dosya n’a ni sélecteur de contacts ni liste préalable. **Sauvegarder maintenant** lit tous les contacts fournis par le système. Examinez donc d’abord le carnet d’adresses du téléphone.

<figure class="help-screenshot"><a href="/screenshots/mobile-contacts-review-before-backup-help-workflow-2026-10-14.webp"><img src="/screenshots/mobile-contacts-review-before-backup-help-workflow-2026-10-14.webp" alt="Avant sauvegarde : champs pris en charge, export de tous les contacts, nombre mis en file et vérification de la vCard cloud." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Examinez les fiches de l’appareil avant leur lecture intégrale, puis la vCard importée. Le nombre mis en file ne prouve pas la fin de l’importation. <a href="/screenshots/mobile-contacts-review-before-backup-help-workflow-2026-10-14.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Champs inclus

dosya demande le nom, le prénom, le nom de famille, les numéros de téléphone et les adresses e-mail par pages de 100. Sans nom d’affichage, il utilise le prénom et le nom, puis **Unnamed**. Les numéros ou adresses vides sont ignorés. Les libellés vides deviennent other.

La vCard exclut le compte source, les identifiants, les adresses, les organisations, les anniversaires, les notes, les relations, les photos et les propriétés personnalisées. Aucun sélecteur de compte ni case par contact n’existe.

## Étapes

1. Dans Contacts sur le téléphone, examinez des noms représentatifs, les numéros de téléphone et adresses e-mail nécessaires, ainsi que les doublons.
2. Corrigez les fiches indésirables ou incomplètes avant d’exporter tous les contacts lisibles.
3. Choisissez l’espace de travail dosya cible, ouvrez **Paramètres** > **Contacts** et autorisez l’accès.
4. Choisissez **Sauvegarder maintenant**. **Sauvegarde de N contacts** compte les contacts sérialisés et mis en file, sans prouver l’importation.
5. Une fois la file terminée, ouvrez **Fichiers** > **Mobile Backup** > nom de l’appareil > **Contacts**.
6. Ouvrez la vCard datée. Jusqu’à 5 Mio, l’aperçu mobile affiche jusqu’à quatre noms, **et N de plus** et le nombre total.

<figure class="help-screenshot"><a href="/screenshots/mobile-app-overview-2026-10-13.webp"><img src="/screenshots/mobile-app-overview-2026-10-13.webp" alt="Application mobile dosya pour lire tout le carnet d’adresses et examiner ensuite la vCard." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Utilisez le client mobile pour lire le carnet d’adresses, puis vérifier le fichier de contacts obtenu. <a href="/screenshots/mobile-app-overview-2026-10-13.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

La vCard stockée contient tous les contacts lisibles, limités aux champs de nom, de numéro de téléphone et d’adresse e-mail pris en charge. Le nombre et les identités présentés correspondent au carnet d’adresses voulu.

L’examen ne modifie rien. Supprimer des contacts source peut se synchroniser via leur fournisseur. Utilisez ses outils de récupération si nécessaire.

## Dépannage

- **Aucun écran de sélection.** Le processus actuel exporte tout le carnet d’adresses lisible.
- **Le nombre est trop élevé.** Examinez les comptes liés et les doublons du téléphone.
- **Un champ manque.** Vérifiez qu’il s’agit d’un nom, d’un numéro de téléphone ou d’une adresse e-mail pris en charge.
- **Aucun fichier n’arrive.** Vérifiez le droit d’importation, le quota, le dossier et les erreurs de file.

## Guides associés

- [Sauvegarder les contacts](/files/contacts-backup)
- [Restaurer les contacts](/files/contacts-restore)
