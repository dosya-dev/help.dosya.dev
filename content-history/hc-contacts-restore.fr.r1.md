---
{
  "articleId": "hc-contacts-restore",
  "locale": "fr",
  "revision": 1,
  "title": "Restaurer des contacts sur un téléphone",
  "summary": "Ajoutez les contacts d’une vCard choisie ou de la plus récente. Comprenez les doublons et les échecs partiels, puis vérifiez précisément le nombre d’ajouts sur le téléphone.",
  "category": "files",
  "articleSlug": "contacts-restore",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Vérifié localement dans apps/mobile/app/contacts.tsx, apps/mobile/src/contacts/restoreContacts.ts, apps/mobile/src/contacts/vcard.ts et apps/mobile/app/(tabs)/(files)/file/[id].tsx le 2026-10-14. Aucun carnet d’adresses de production modifié. Vérification ciblée du dossier le 2026-10-22 : apps/mobile/src/backup/folders.ts cherche cette installation, son ancien nom d’appareil, puis les autres dossiers d’appareils. apps/mobile/app/contacts.tsx choisit le .vcf au created_at le plus récent uniquement dans le premier dossier Contacts trouvé.",
  "related": [
    "hc-mobile-permissions",
    "hc-mobile-backup-settings"
  ],
  "keywords": [
    "restauration contacts",
    "sauvegarde contacts mobile",
    "Aide dosya",
    "stockage cloud"
  ],
  "sourceRevision": 7,
  "sourceHash": "ab72c82e2b59b8b5a17782d506c7939524de3868655af3fe1f510a4fed755fbe"
}
---
La restauration ajoute les fiches d’une vCard dosya. Elle ne les fusionne jamais avec les contacts existants. Restaurer deux fois la même sauvegarde peut donc créer des doublons.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/contacts-restore-workflow-map-2026-10-14.webp" data-light-href="/screenshots/contacts-restore-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/contacts-restore-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/contacts-restore-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/contacts-restore-workflow-map-2026-10-14.webp" alt="Restauration par ajout : dernière sauvegarde choisie, insertions successives, échecs partiels et risque de doublons." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Vérifiez la vCard avant d’ajouter les fiches : un échec ultérieur n’annule pas les ajouts déjà réussis. <a class="workflow-map-full" href="/screenshots/contacts-restore-workflow-map-2026-10-14.webp" data-light-href="/screenshots/contacts-restore-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/contacts-restore-workflow-map-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Choisissez une source

**Restaurer la dernière sauvegarde** cherche dans les dossiers **Mobile Backup** de l’espace de travail actif : cette installation, son ancien nom d’appareil, puis les autres dossiers d’appareils par nom. Le premier contenant **Contacts** est retenu. La recherche y demande jusqu’à 500 éléments, garde les .vcf et choisit le created_at maximal dans ce dossier. Elle ne compare pas les dates de sauvegarde entre appareils. Sans contenu, **Aucune sauvegarde trouvée.** apparaît. Ce chemin exige une URL téléchargeable.

Pour une vCard précise, ouvrez-la dans Fichiers sur mobile et choisissez **Restaurer sur le téléphone**. L’action apparaît pour l’extension .vcf ou le MIME text/vcard. L’aperçu en lecture seule permet de restaurer même si l’enregistrement est interdit. Déverrouillez d’abord un verrouillage complet.

## Étapes

1. Vérifiez la date du fichier, quelques noms et le nombre de contacts.
2. Autorisez l’accès aux contacts pour insérer les fiches.
3. Restaurez la dernière sauvegarde ou utilisez **Restaurer sur le téléphone** pour le fichier choisi.
4. Gardez dosya actif pendant les ajouts successifs.
5. Lisez **Contacts ajoutés : N** ou le résultat partiel **Contacts ajoutés : N ; échecs : M**.
6. Vérifiez les noms, numéros de téléphone et adresses e-mail dans l’application Contacts du téléphone.

<figure class="help-screenshot"><a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp"><img src="/screenshots/app-choice-mobile-availability-2026-10-12.webp" alt="Page mobile dosya identifiant l’application qui ajoute les fiches d’une vCard cloud au carnet d’adresses du téléphone." width="900" height="766" loading="lazy" decoding="async" /></a><figcaption>La restauration s’exécute sur le téléphone : chaque fiche analysée est transmise au fournisseur de contacts de l’appareil. <a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

Chaque fiche compatible crée un contact avec le nom, les numéros de téléphone et les adresses e-mail lus. Les propriétés inconnues sont ignorées. Un échec d’insertion n’arrête pas les fiches suivantes.

Il n’existe ni rétablissement atomique ni annulation dans dosya. Les ajouts restent sur le téléphone et la source cloud reste intacte. Leur suppression dans Contacts peut se synchroniser avec le fournisseur.

## Dépannage

- **Autorisation refusée.** Activez l’accès dans les paramètres de l’appareil.
- **Aucune sauvegarde trouvée.** Vérifiez l’espace de travail actif et le dossier de l’appareil, ou ouvrez un fichier.
- **Contacts ajoutés : 0.** Vérifiez les blocs complets BEGIN:VCARD et END:VCARD.
- **Échecs partiels.** Aucune liste d’échecs par contact n’existe. Comparez manuellement.
- **Restauration impossible.** Vérifiez la disponibilité, le verrou, le réseau et le droit de téléchargement avant de relancer : les ajouts réussis peuvent créer des doublons.

## Guides associés

- [Autorisations mobiles](/account/mobile-permissions)
- [Paramètres de sauvegarde mobile](/files/mobile-backup-settings)
