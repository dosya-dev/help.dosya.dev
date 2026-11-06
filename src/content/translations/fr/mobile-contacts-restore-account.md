---
{
  "articleId": "hc-mobile-contacts-restore-account",
  "locale": "fr",
  "revision": 1,
  "title": "Restaurer les contacts dans le bon compte du téléphone",
  "summary": "Restaurez le VCF le plus récent de l’espace de travail sur mobile. Comprenez l’absence de sélecteur de compte, puis vérifiez les ajouts et les échecs dans Contacts sur le téléphone.",
  "category": "files",
  "articleSlug": "mobile-contacts-restore-account",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Sources examinées localement le 2026-10-14 : apps/mobile/app/contacts.tsx, apps/mobile/src/contacts/restoreContacts.ts, apps/mobile/src/contacts/contactsSource.ts, apps/mobile/src/contacts/vcard.ts. Le comportement en production n’a pas été testé. Cette révision attend sa publication.",
  "related": [
    "hc-contacts-backup",
    "hc-contacts-restore"
  ],
  "keywords": [
    "restauration contacts mobile compte",
    "Processus avancés de contacts mobiles",
    "Aide dosya",
    "stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "1f3df700e3063232aa4d957d46a39f72e432f56c429287a3f8df9be699866050"
}
---
**Restaurer la dernière sauvegarde** ajoute les contacts via l’API Contacts du système. dosya n’affiche aucun sélecteur de compte de destination et ne transmet aucun identifiant de compte Google, iCloud, Exchange ou de l’appareil lors de la création d’un contact.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-contacts-restore-account-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-contacts-restore-account-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-contacts-restore-account-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-contacts-restore-account-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-contacts-restore-account-help-workflow-2026-10-14.webp" alt="Processus de restauration de sauvegarde : espace de travail actif, Restore from latest backup, absence de sélecteur de compte de destination, nombres d’ajouts et d’échecs, puis vérification dans Contacts." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Processus de restauration : vérifiez l’espace de travail, restaurez le VCF le plus récent en tenant compte de l’absence de choix de compte dans dosya, lisez les nombres du résultat et vérifiez sur le téléphone. <a class="workflow-map-full" href="/screenshots/mobile-contacts-restore-account-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-contacts-restore-account-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-contacts-restore-account-help-workflow-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

Le téléphone choisit où créer les contacts selon ses paramètres Contacts et le comportement de sa plateforme. Si le compte cible importe, définissez le compte préféré ou par défaut dans le système avant de restaurer.

## Étapes

1. Dans les paramètres Contacts du téléphone, vérifiez le compte par défaut des nouveaux contacts.
2. Ouvrez **Paramètres** dans dosya, choisissez **Contacts** et autorisez l’accès aux contacts.
3. Vérifiez l’espace de travail actif. **Restaurer la dernière sauvegarde** cherche dans son dossier Contacts.
4. Touchez **Restaurer la dernière sauvegarde** une fois et gardez l’application active pendant les ajouts successifs.
5. Lisez **Contacts ajoutés : _N_** ou **Contacts ajoutés : _N_ ; échecs : _M_**. L’échec d’une fiche n’arrête pas les suivantes.
6. Dans l’application Contacts du téléphone, vérifiez le compte cible ainsi que quelques noms, numéros de téléphone et adresses e-mail restaurés.

### Sauvegarde choisie

dosya liste jusqu’à 500 fichiers dans le dossier Contacts, garde les noms finissant par `.vcf` et choisit le `created_at` le plus récent. Ce bouton ne montre aucun aperçu et ne permet pas de choisir un ancien fichier. Pour restaurer un VCF précis, ouvrez-le dans dosya et utilisez **Plus** → **Restaurer sur le téléphone**.

### Ce que crée la restauration

L’analyseur simple de sauvegarde restaure le nom d’affichage, le prénom, le nom, les numéros de téléphone, les adresses e-mail et les libellés. Chaque fiche devient un contact de type Personne. Le processus ajoute ces contacts sans annulation possible. Supprimez les résultats indésirables dans l’application Contacts.

Si l’accès est refusé, dosya affiche **Autorisation d’accès aux contacts refusée.** Sans dossier Contacts ni VCF, il affiche **Aucune sauvegarde trouvée.** Une exécution partielle compte les ajouts échoués sans annuler ceux déjà réussis.

## Résultat attendu

Les fiches analysables du VCF choisi sont ajoutées au téléphone, avec les nombres exacts d’ajouts et d’échecs. Le système détermine leur compte selon son mode de création des contacts : dosya n’a pas de sélecteur de compte de restauration.

## Guides associés

- [Sauvegarder les contacts](/files/contacts-backup)
- [Restaurer les contacts](/files/contacts-restore)
