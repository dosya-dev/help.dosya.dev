---
{
  "articleId": "hc-mobile-contacts-account-scope",
  "locale": "fr",
  "revision": 1,
  "title": "Sauvegarder un seul compte de contacts sur mobile",
  "summary": "Comprenez les contacts sauvegardés par dosya sur mobile, l’absence de sélecteur de compte et la vérification du nombre exporté avant de vous fier au VCF.",
  "category": "files",
  "articleSlug": "mobile-contacts-account-scope",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Sources examinées localement le 2026-10-14 : apps/mobile/app/contacts.tsx, apps/mobile/src/contacts/contactsSource.ts, apps/mobile/src/contacts/backupContacts.ts. Le comportement en production n’a pas été testé. Cette révision attend sa publication.",
  "related": [
    "hc-contacts-backup",
    "hc-contacts-restore"
  ],
  "keywords": [
    "contacts mobile périmètre compte",
    "Processus avancés de contacts mobiles",
    "Aide dosya",
    "stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "8ad6494159c4558112e4850d98bf12cbfdab981a6353ef3c662c79b5050a5069"
}
---
dosya n’a aucun sélecteur de compte source Appareil, Google, iCloud ou autre. **Sauvegarder maintenant** lit chaque contact que l’API Contacts du système lui fournit avec l’autorisation accordée.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-contacts-account-scope-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-contacts-account-scope-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-contacts-account-scope-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-contacts-account-scope-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-contacts-account-scope-help-workflow-2026-10-14.webp" alt="Processus du périmètre des contacts : autorisation Contacts, absence de sélecteur de compte, Back up contacts now, nombre de contacts annoncé et espace de travail actif de destination." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Processus du périmètre des contacts : autorisez l’accès aux contacts, vérifiez l’espace de travail actif, notez l’absence de sélecteur de compte source, sauvegardez tous les contacts fournis et vérifiez leur nombre. <a class="workflow-map-full" href="/screenshots/mobile-contacts-account-scope-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-contacts-account-scope-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-contacts-account-scope-help-workflow-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

Si l’application Contacts réunit plusieurs comptes, le VCF peut contenir des fiches de chacun. Les libellés et identifiants de compte ne font pas partie du modèle de contacts normalisé de dosya.

## Étapes

1. Ouvrez **Paramètres**, choisissez **Contacts** et lisez l’explication avant de toucher **Autoriser l’accès aux contacts**.
2. Si l’accès a été refusé, autorisez Contacts dans les paramètres système du téléphone et revenez à dosya.
3. Utilisez le sélecteur d’espace de travail avant la sauvegarde. L’écran écrit un VCF dans l’espace actif.
4. Examinez les sources de contacts visibles du téléphone hors de dosya : cet écran n’a pas de filtre par compte source.
5. Touchez **Sauvegarder maintenant** une fois et attendez **Sauvegarde de _N_ contacts**.
6. Ouvrez le dossier de sauvegarde Contacts de l’espace de travail actif et vérifiez le nouveau fichier `contacts-YYYY-MM-DD.vcf` avant d’y voir une sauvegarde au périmètre défini.

### Contenu exact de l’export

dosya demande les contacts par pages de 100 jusqu’à ce que le système n’en ait plus. Pour chaque personne fournie, il garde le nom d’affichage, le prénom et le nom s’ils existent, ainsi que les numéros de téléphone et adresses e-mail non vides. Les libellés de téléphone ou d’e-mail absents deviennent `other`. Sans nom utilisable, le contact devient **Unnamed**.

Le fichier est en vCard 3.0. Les champs hors de ce modèle normalisé, dont l’appartenance au compte d’origine, ne sont pas exportés par cette sauvegarde. Le nombre annoncé est celui des contacts lus, sans prouver qu’ils viennent d’un seul compte.

### Si vous devez sauvegarder un seul compte

Avant de lancer dosya, utilisez les outils du téléphone pour gérer la visibilité des comptes ou exporter les contacts et définir la source souhaitée. Vérifiez ensuite le VCF généré. dosya ne peut ni choisir ni mémoriser un compte du carnet d’adresses. Ne désactivez ou supprimez pas de comptes pour modifier la sauvegarde sans comprendre la synchronisation du téléphone.

## Résultat attendu

Un VCF daté est mis en file dans l’espace de travail actif. Le message indique le nombre de contacts système inclus. La sauvegarde couvre tous les contacts accessibles, sans se limiter à un compte Google, iCloud, Exchange ou de l’appareil.

## Guides associés

- [Sauvegarder les contacts](/files/contacts-backup)
- [Restaurer les contacts](/files/contacts-restore)
