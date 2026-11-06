---
{
  "articleId": "hc-contacts-source",
  "locale": "fr",
  "revision": 1,
  "title": "Contrôler les contacts du téléphone sauvegardés par dosya",
  "summary": "Comprenez quels contacts dosya sauvegarde, vérifiez le carnet d’adresses du téléphone avant l’export et créez une copie vCard vérifiée dans l’espace de travail cloud actif.",
  "category": "files",
  "articleSlug": "contacts-source",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Vérifié dans le code source local actuel le 2026-10-14 : écran Contacts, autorisation système, lecture paginée du carnet d’adresses, export vCard, chemin de dossier dans l’espace de travail et restauration.",
  "related": [
    "hc-mobile-permissions",
    "hc-mobile-backup-settings"
  ],
  "keywords": [
    "choisir compte contacts sauvegarde",
    "contacts téléphone sauvegarde cloud",
    "sauvegarde vCard",
    "sauvegarde contacts mobile",
    "contacts dosya"
  ],
  "sourceRevision": 2,
  "sourceHash": "2dc5141d58d3960f6449c5808b6d1514b9cc1336e3b22cc936256106cd519a6a"
}
---
dosya sauvegarde les contacts accessibles grâce à l’autorisation système du carnet d’adresses. L’application mobile actuelle n’a aucun sélecteur de source Google, iCloud, Exchange, SIM ou locale. En touchant **Sauvegarder maintenant**, vous lancez la lecture de tous les contacts accessibles à dosya et leur écriture dans un seul fichier `.vcf`.

<figure class="help-screenshot"><a href="/screenshots/mobile-contacts-backup-map-2026-10-14.webp"><img src="/screenshots/mobile-contacts-backup-map-2026-10-14.webp" alt="Schéma d’autorisation d’accès aux contacts et de création d’une sauvegarde vCard." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Schéma de l’interface : vérifiez l’espace de travail, autorisez l’accès aux contacts, lancez la sauvegarde et vérifiez le fichier vCard daté. <a href="/screenshots/mobile-contacts-backup-map-2026-10-14.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Avant de commencer

### Vérifiez la source avant de sauvegarder

1. Ouvrez l’application Contacts du téléphone et examinez les contacts disponibles sur l’appareil.
2. Si elle filtre par compte ou liste, utilisez cette vue pour identifier les comptes qui fournissent des fiches. Une vue filtrée ne change pas forcément les contacts lisibles par les autres applications.
3. Fusionnez ou supprimez les doublons indésirables dans le carnet d’adresses avant la sauvegarde pour les en exclure.
4. Dans dosya, vérifiez l’espace de travail actif. Les sauvegardes de contacts y sont écrites sous **Mobile Backup / [device name] / Contacts**.
5. Ouvrez **Paramètres → Contacts** dans dosya.

<figure class="help-screenshot"><a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp"><img src="/screenshots/app-choice-mobile-availability-2026-10-12.webp" alt="Choix de téléchargement dosya pour iPhone et Android." width="900" height="766" loading="lazy" decoding="async" /></a><figcaption>Utilisez la version publiée actuelle de l’application mobile pour sauvegarder les contacts. Le processus Contacts fonctionne sur le téléphone car il requiert l’autorisation d’accès à son carnet d’adresses. <a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Étapes : autorisez l’accès et créez la sauvegarde vCard

1. Lisez l’explication de l’autorisation sur l’écran **Contacts**.
2. Touchez **Autoriser l’accès aux contacts** et acceptez la demande système. dosya la déclenche depuis cet écran pour expliquer le besoin avant l’ouverture du dialogue système.
3. Touchez **Sauvegarder maintenant**.
4. Attendez la confirmation indiquant le nombre de contacts mis en file et le nom du fichier généré, par exemple `contacts-2026-10-14.vcf`.
5. Vérifiez **Dernière sauvegarde** sur l’écran Contacts, puis parcourez l’espace de travail actif pour confirmer la présence du fichier dans le dossier Contacts.

La vCard contient les noms, les numéros de téléphone et les adresses e-mail disponibles. Les photos et les métadonnées du fournisseur de compte sont exclues. dosya lit le carnet d’adresses par pages : même une longue liste est exportée dans un seul fichier.

## Sauvegardez un seul compte

dosya n’a pas de sélecteur de source. Ne supposez donc pas qu’une liste filtrée dans Contacts limite l’export. Pour sauvegarder un seul fournisseur, exportez ce compte dans un fichier `.vcf` distinct depuis le fournisseur ou les outils de gestion des contacts du téléphone, puis importez-le dans dosya. Vous conservez ainsi le périmètre voulu sans supprimer temporairement des contacts de l’appareil.

## Dépannage

### Si l’accès aux contacts manque

Si l’accès a été refusé, dosya indique de l’activer dans les paramètres de l’appareil. Ouvrez les paramètres système de dosya, autorisez l’accès aux contacts, revenez à dosya et rouvrez **Contacts**. L’écran revérifie l’autorisation chaque fois qu’il redevient actif.

Avant d’utiliser **Restaurer la dernière sauvegarde**, rappelez-vous que la restauration ajoute des fiches sans les fusionner avec les contacts existants. Examinez d’abord le dernier fichier `.vcf` : restaurer deux fois la même sauvegarde peut créer des doublons.

## Résultat attendu

L’écran Contacts affiche une heure récente sous **Dernière sauvegarde**. L’espace de travail actif contient une vCard datée dans **Mobile Backup / [device name] / Contacts**.

## Limites et précisions

dosya exporte tous les contacts accessibles par le système, sans sélecteur par compte. La restauration ajoute des fiches sans fusion : des doublons sont donc possibles.

## Guides associés

- [Gérer les autorisations mobiles](/account/mobile-permissions)
- [Choisir les paramètres de sauvegarde mobile](/files/mobile-backup-settings)
