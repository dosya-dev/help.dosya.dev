---
{
  "articleId": "hc-contacts-permission-troubleshoot",
  "locale": "fr",
  "revision": 1,
  "title": "Dépanner l’autorisation des contacts sur mobile",
  "summary": "Rétablissez l’accès aux contacts pour dosya, comprenez quand la demande apparaît et réactivez la sauvegarde ou la restauration sans exposer le carnet d’adresses par surprise.",
  "category": "files",
  "articleSlug": "contacts-permission-troubleshoot",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Vérifié localement dans apps/mobile/app/contacts.tsx, apps/mobile/app/(tabs)/(files)/file/[id].tsx, apps/mobile/src/contacts/contactsSource.ts, restoreContacts.ts et leurs tests le 2026-10-14. Les demandes d’autorisation sur appareil en production n’ont pas été testées.",
  "related": [
    "hc-mobile-permissions",
    "hc-mobile-backup-settings"
  ],
  "keywords": [
    "contacts autorisation dépannage",
    "sauvegarde contacts mobile",
    "Aide dosya",
    "stockage cloud",
    "gestion de fichiers"
  ],
  "sourceRevision": 6,
  "sourceHash": "5fde51e8320955319727c5ed9d93b06e55ae2bce3b4b9c7970da6a081b0def15"
}
---
dosya peut demander l’accès au carnet d’adresses depuis l’écran mobile **Contacts** ou lors de la restauration d’une vCard ouverte sur le téléphone. L’autorisation du téléphone et les règles cloud de l’espace de travail sont distinctes.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/contacts-permission-troubleshoot-workflow-map-2026-10-14.webp" data-light-href="/screenshots/contacts-permission-troubleshoot-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/contacts-permission-troubleshoot-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/contacts-permission-troubleshoot-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/contacts-permission-troubleshoot-workflow-map-2026-10-14.webp" alt="Rétablir l’accès aux contacts : explication dosya, paramètres de l’appareil, puis commandes de sauvegarde activées." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Suivez l’autorisation depuis dosya jusqu’à la décision système, puis revenez vérifier que les deux actions de contacts sont activées. <a class="workflow-map-full" href="/screenshots/contacts-permission-troubleshoot-workflow-map-2026-10-14.webp" data-light-href="/screenshots/contacts-permission-troubleshoot-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/contacts-permission-troubleshoot-workflow-map-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Fonctionnement de l’autorisation

Avant l’autorisation, l’écran **Contacts** explique que le carnet d’adresses devient un fichier .vcf dans l’espace de travail et indique **L’accès n’est autorisé qu’après un appui sur « Autoriser ».** Son ouverture vérifie l’état sans afficher de demande. **Sauvegarder maintenant** et **Restaurer la dernière sauvegarde** restent désactivés tant que l’accès aux contacts n’est pas accordé ou qu’aucun espace de travail n’est actif.

Sur l’écran **Contacts**, seul **Autoriser l’accès aux contacts** peut ouvrir la demande d’autorisation avant l’activation des deux actions. Son libellé devient **Autorisation…**. Un second appui simultané est ignoré. Après un refus, le bouton disparaît et dosya indique **L’accès aux contacts a été refusé. Vous pouvez l’autoriser dans les réglages de votre appareil, puis revenir ici.**

Un autre chemin existe hors de cet écran : ouvrez un fichier `.vcf` dans **Fichiers**, ouvrez ses actions et choisissez **Restaurer sur le téléphone**. La restauration demande l’accès aux contacts avant tout ajout. En cas de refus, le message **Autorisation d’accès aux contacts refusée.** apparaît et aucun contact n’est ajouté.

## Étapes

1. Sur mobile, ouvrez **Paramètres** > **Contacts**.
2. Choisissez **Autoriser l’accès aux contacts** une fois et acceptez la demande système.
3. Après un refus antérieur, autorisez Contacts pour dosya dans les paramètres de l’appareil.
4. Revenez à dosya. L’écran revérifie l’autorisation quand il redevient actif.
5. Vérifiez qu’un espace de travail est actif, puis lancez une sauvegarde ou une restauration. Les deux actions de l’écran **Contacts** exigent cet espace et l’accès aux contacts. Un refus à un niveau inférieur affiche **Autorisation d’accès aux contacts refusée.**

<figure class="help-screenshot"><a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp"><img src="/screenshots/app-choice-mobile-availability-2026-10-12.webp" alt="Cartes de disponibilité mobile dosya : l’autorisation des contacts concerne l’application installée sur le téléphone." width="900" height="766" loading="lazy" decoding="async" /></a><figcaption>L’accès aux contacts dépend du client installé et des paramètres de confidentialité du téléphone, pas du site d’aide dans le navigateur. <a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

L’explication disparaît quand le système confirme l’autorisation. Avec un espace de travail actif, les deux actions de l’écran **Contacts** s’activent. Le rôle, le verrou, le dossier, le quota et le réseau peuvent encore empêcher l’opération cloud.

Révoquer l’accès bloque les nouvelles lectures et restaurations. Cela ne supprime ni les vCards cloud, ni les contacts déjà ajoutés au téléphone, ni les copies partagées depuis Fichiers.

## Dépannage

- **La demande ne réapparaît pas.** Autorisez l’accès dans les paramètres de l’appareil, puis rouvrez Contacts.
- **Les boutons restent désactivés.** Activez un espace de travail, quittez l’écran et rouvrez-le pour terminer la vérification d’accès.
- **La sauvegarde échoue encore.** Vérifiez la création de dossiers, le droit d’importation et le stockage.
- **La dernière restauration échoue.** Vérifiez la disponibilité et le droit de téléchargement.

## Guides associés

- [Autorisations mobiles](/account/mobile-permissions)
- [Paramètres de sauvegarde mobile](/files/mobile-backup-settings)
