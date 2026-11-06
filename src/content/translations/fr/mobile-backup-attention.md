---
{
  "articleId": "hc-mobile-backup-attention",
  "locale": "fr",
  "revision": 1,
  "title": "Examiner les éléments de sauvegarde mobile à traiter",
  "summary": "Comprenez chaque alerte de sauvegarde mobile, ouvrez le bon réglage de reprise et relancez les échecs plafonnés sans oublier les exclusions de taille ni les attentes.",
  "category": "files",
  "articleSlug": "mobile-backup-attention",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Sauvegarde vérifiée localement avec apps/mobile/src/backup/ui/attention.ts, coverageScope.ts, ledger.ts, orchestrator.ts et apps/mobile/app/(tabs)/backup.tsx, backup-failed.tsx, avec tests ciblés. Cette révision n’est pas encore en production.",
  "related": [
    "hc-mobile-backup-setup",
    "hc-mobile-backup-settings"
  ],
  "keywords": [
    "alertes de sauvegarde mobile",
    "éléments de sauvegarde en échec",
    "alerte de sauvegarde photo",
    "stockage cloud",
    "sauvegarde de fichiers"
  ],
  "sourceRevision": 6,
  "sourceHash": "b1817d83e6a5159da77d148ae5fab10930651a7fc5fe90710097c0aca1e90ac2"
}
---
Sauvegarde distingue les alertes de configuration ou de politique des échecs individuels. Choisissez la reprise d’après le texte de la ligne : elles ne signalent pas toutes une erreur ni une action disponible.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-backup-attention-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-backup-attention-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-backup-attention-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-backup-attention-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-backup-attention-workflow-map-2026-10-14.webp" alt="Parcours de reprise de sauvegarde mobile : configuration, accès photo, dossiers, réseau, pauses, échecs et limite de taille." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Associez l’alerte affichée à son action de reprise : paramètres, autorisation, réseau ou éléments en échec. <a class="workflow-map-full" href="/screenshots/mobile-backup-attention-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-backup-attention-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-backup-attention-workflow-map-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Étapes

1. Ouvrez **Sauvegarde** et vérifiez l’espace de travail dans l’en-tête. Le titre devient **N éléments avant la première sauvegarde** au départ ou **N éléments à traiter** ensuite, dès qu’au moins deux lignes existent.
2. Résolvez d’abord les problèmes de **configuration et accès** :
   - **Terminer la configuration de la sauvegarde** reprend l’accueil.
   - **Accès aux photos** demande l’accès à la photothèque.
   - **Accès limité aux photos** ouvre les paramètres système pour élargir la sélection autorisée.
   - **Aucun dossier sélectionné** ouvre **Dossiers de l’appareil**. Activez au moins une source.
   - **Contenu à sauvegarder** demande de vérifier la couverture de tous les dossiers.
3. Une alerte d’exclusion ouvre **Dossiers de l’appareil** ou **Paramètres de sauvegarde**, selon sa cause : album, média, date de départ ou plafond de taille.
4. Les lignes de connexion sont des états, pas des médias en échec. **Hors ligne** indique **La sauvegarde reprendra dès que la connexion sera rétablie.** **En attente du Wi-Fi** mène aux paramètres, car l’automatisation attend sur réseau mobile. **Wi-Fi désactivé** prévient qu’un cycle manuel utilisera les données mobiles.
5. Pour **Sauvegarde automatique en pause**, corrigez le problème de stockage, d’adhésion ou de droit indiqué. Attendez la fin des tâches du cycle actif, puis touchez la ligne pour réessayer. Elle est volontairement inactive tant que le moteur considère le bouton principal comme Arrêter.
6. Touchez **Échec** pour ouvrir **Éléments en échec**. Un élément apparaît dès sa première erreur. Avant 5 tentatives, il reste admissible à une analyse automatique ultérieure. Le cinquième échec le retire jusqu’à réinitialisation par **Tout réessayer : N**.
7. Lisez le nom, la taille en octets et la dernière erreur. L’écran charge au plus les 200 lignes les plus récentes, garde le vrai total et affiche **Affichage des 200 éléments les plus récents sur N.** au-delà.
8. Choisissez **Réessayer 1 élément** ou **Tout réessayer : N**. Chaque ligne en erreur de cet espace de travail repart à zéro tentative et un cycle de sauvegarde démarre. **Nouvelle tentative pour N éléments** confirme la relance. **Échec de la nouvelle tentative : <message>** signifie que la reprise elle-même a échoué.
9. Traitez **Exclus (limite de taille)** à part. **Modifier la limite de taille** change les décisions futures de taille. Réessayer ne réinitialise pas les exclusions de taille.

Les originaux illisibles peuvent aussi apparaître dans le tableau de bord Sauvegarde. Sur iPhone, le texte signale un problème de téléchargement iCloud ou d’accès ; sur Android, un problème d’accès au fichier. Ils sont réessayés plus tard. Un média Android toujours à zéro octet après une nouvelle vérification à 1,5 seconde consomme une tentative et finit en Échec sans importer de copie vide.

Arrêter annule les tâches en attente et efface la liste des originaux à supprimer après sauvegarde. Une importation native déjà active peut finir côté serveur. Le cycle suivant revérifie les empreintes serveur avant de décider s’il faut renvoyer des octets.

<figure class="help-screenshot"><a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp"><img src="/screenshots/app-choice-mobile-availability-2026-10-12.webp" alt="Clients dosya iPhone et Android pour ouvrir le tableau de bord Sauvegarde et les éléments en échec." width="900" height="766" loading="lazy" decoding="async" /></a><figcaption>Ouvrez les commandes de reprise dans l’application native qui détient les autorisations photo et arrière-plan concernées. <a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

Une ligne de politique ou d’autorisation corrigée disparaît à sa réévaluation. Après importation réussie, le transfert réinitialisé quitte **Éléments en échec**. S’il revient, son erreur la plus récente reste visible pour le diagnostic ou l’action **Signaler ces échecs**.

La liste vide affiche **Aucun échec. Tous les éléments de cet espace de travail sont terminés ou encore en attente.** Elle ne compte pas les médias exclus volontairement par les filtres. La section des tailles limitées est suivie séparément.

L’implémentation locale actuelle ne remet pas en file les lignes déjà `skipped_large` après relèvement du plafond : elles restent historiques. Pour copier aussitôt un tel original, importez-le via Fichiers après vérification de la limite d’importation de l’espace de travail et de vos droits.

## Guides associés

- [Terminer la première protection des photos](/files/mobile-photo-backup)
- [Modifier les conditions de sauvegarde du téléphone](/files/mobile-backup-settings)
