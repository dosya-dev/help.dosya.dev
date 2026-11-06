---
{
  "articleId": "hc-contacts-backup",
  "locale": "fr",
  "revision": 1,
  "title": "Sauvegarder les contacts de votre téléphone",
  "summary": "Exportez tous les contacts lisibles dans une vCard datée, suivez son importation en file et vérifiez le fichier cloud sans vous fier au seul nombre initial.",
  "category": "files",
  "articleSlug": "contacts-backup",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Vérifié localement dans apps/mobile/app/contacts.tsx, apps/mobile/src/contacts/backupContacts.ts, apps/mobile/src/contacts/contactsSource.ts, apps/mobile/src/contacts/vcard.ts et apps/mobile/src/backup/folders.ts le 2026-10-14. Aucune importation en production lancée.",
  "related": [
    "hc-mobile-permissions",
    "hc-mobile-backup-settings"
  ],
  "keywords": [
    "sauvegarde contacts",
    "sauvegarde contacts mobile",
    "Aide dosya",
    "transfert de fichiers"
  ],
  "sourceRevision": 6,
  "sourceHash": "dd63a614a6c971224154459beb02c19e81acf191213404b53ad967847941aafd"
}
---
La sauvegarde mobile crée une vCard cloud de tout le carnet d’adresses lisible. C’est une copie ponctuelle manuelle, sans synchronisation continue.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/contacts-backup-workflow-map-2026-10-14.webp" data-light-href="/screenshots/contacts-backup-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/contacts-backup-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/contacts-backup-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/contacts-backup-workflow-map-2026-10-14.webp" alt="Sauvegarde des contacts : autorisation, lecture par pages, création vCard, mise en file et vérification cloud." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Suivez la lecture du carnet d’adresses jusqu’à la vCard datée. Distinguez la mise en file de l’enregistrement terminé dans le stockage cloud. <a class="workflow-map-full" href="/screenshots/contacts-backup-workflow-map-2026-10-14.webp" data-light-href="/screenshots/contacts-backup-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/contacts-backup-workflow-map-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Avant la sauvegarde

Choisissez d’abord l’espace de travail. Le rôle doit pouvoir créer les dossiers manquants et importer des fichiers. Destination : **Mobile Backup** > nom de l’appareil > **Contacts**. dosya réutilise les dossiers de nom identique.

dosya lit 100 contacts par page et conserve les noms, ainsi que les numéros de téléphone et adresses e-mail non vides. L’export est en vCard 3.0, type MIME text/vcard. Les photos et les autres champs sont exclus.

## Étapes

1. Examinez le carnet d’adresses : il n’y a pas de sélection par contact.
2. Ouvrez **Paramètres** > **Contacts** et autorisez l’accès.
3. Choisissez **Sauvegarder maintenant** une fois. Le libellé devient **Sauvegarde…**.
4. Notez **Sauvegarde de N contacts**. Le fichier est nommé contacts-YYYY-MM-DD.vcf selon la date locale.
5. Surveillez la file d’importation. La valeur **Dernière sauvegarde** est enregistrée dès la mise en file, avant la réussite côté serveur.
6. Vérifiez le fichier dans le dossier Contacts de l’appareil. Une seconde sauvegarde le même jour utilise le même nom et peut créer une version d’un fichier existant, visible et déverrouillé.

<figure class="help-screenshot"><a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp"><img src="/screenshots/app-choice-mobile-availability-2026-10-12.webp" alt="Cartes mobiles dosya identifiant l’application installée qui lit les contacts et met leur vCard en file pour le cloud." width="900" height="766" loading="lazy" decoding="async" /></a><figcaption>Le client mobile lit les contacts. Fichiers et l’état d’importation confirment que l’export a atteint le stockage cloud. <a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

Une vCard entre dans la file de l’espace de travail actif, puis apparaît dans son dossier propre à l’appareil une fois l’importation terminée. Le carnet d’adresses source reste intact.

L’export contient des données personnelles lisibles. La corbeille garde les octets jusqu’à suppression définitive selon les règles de l’espace de travail.

## Dépannage

- **Actions désactivées.** Accordez l’autorisation système Contacts.
- **Création du dossier impossible.** Vérifiez le rôle et la visibilité de Mobile Backup.
- **Erreurs d’importation.** Résolvez le problème indiqué : règle, quota, verrou, conflit de nom ou réseau.
- **Dernière sauvegarde a changé sans fichier.** Cette heure prouve seulement la mise en file. Vérifiez son état et l’historique du fichier.

## Guides associés

- [Autorisations mobiles](/account/mobile-permissions)
- [Paramètres de sauvegarde mobile](/files/mobile-backup-settings)
