---
{
  "articleId": "hc-mobile-backup-limited-photo-access",
  "locale": "fr",
  "revision": 1,
  "title": "Élargir l’accès limité aux photos pour la sauvegarde mobile",
  "summary": "Autorisez dosya à sauvegarder plus de photos iPhone en élargissant l’accès limité. Analysez à nouveau le périmètre cloud choisi et vérifiez un nouvel élément autorisé.",
  "category": "files",
  "articleSlug": "mobile-backup-limited-photo-access",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Vérifié dans le code source local actuel le 2026-10-14 : détection des autorisations photo, alerte d’accès limité, ouverture des paramètres système, comptage de la photothèque et analyse de sauvegarde. Visuel et texte répété revus selon les instructions existantes du guide et le sujet de la capture. Migration : apps/help/scripts/rewrite-task-copy.mjs. Aucun comportement produit ni fichier image modifié.",
  "related": [
    "hc-mobile-backup-retry-failed",
    "hc-mobile-background"
  ],
  "keywords": [
    "sauvegarde accès limité photos",
    "autorisation sauvegarde photos iPhone",
    "sauvegarde photos cloud",
    "autoriser toutes photos dosya",
    "sauvegarde mobile photos manquantes"
  ],
  "sourceRevision": 3,
  "sourceHash": "fbe6b1e738398dcc33bd9f0c95c6bf723de71a4320ae03361c1eb4958720b925"
}
---
Avec un accès limité aux photos sur iPhone, dosya ne peut analyser et sauvegarder que les photos et vidéos rendues accessibles par le système. La page Sauvegarde affiche **Accès limité aux photos** et **Seules les photos sélectionnées sont sauvegardées**. Élargir l’autorisation ne lance aucune importation : cela rend plus de médias admissibles visibles à la prochaine analyse.

<figure class="help-screenshot"><a href="/screenshots/mobile-limited-photo-access-map-2026-10-14.webp"><img src="/screenshots/mobile-limited-photo-access-map-2026-10-14.webp" alt="Processus pour élargir l’accès limité aux photos : ouvrir l’autorisation Photos. Accorder l’accès complet pour laisser les filtres de sauvegarde dosya définir le périmètre, ou ajouter seulement les photos voulues à la sélection limitée. Ouvrir Files dans l’espace de travail actif et vérifier la copie cloud." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Schéma de l’interface : ouvrez l’alerte d’autorisation, modifiez le paramètre du téléphone, revenez à dosya et relancez l’analyse en vérifiant son résultat. <a href="/screenshots/mobile-limited-photo-access-map-2026-10-14.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Avant de commencer

- Vérifiez l’espace de travail dosya actif dans l’en-tête de l’onglet **Sauvegarde**.
- Choisissez une photo non confidentielle hors de la sélection actuellement autorisée.
- Vérifiez **Contenu de la sauvegarde**. Les filtres portant sur le dossier de l’appareil, le type de média, la date et la taille de fichier restent actifs après l’élargissement de l’accès.
- Gardez le téléphone en ligne et utilisez un espace de travail avec assez de stockage cloud pour l’élément test.

## Étapes : élargissez l’accès aux photos

1. Ouvrez dosya et choisissez **Sauvegarde**.
2. Touchez **Accès limité aux photos** dans la liste des points à traiter. dosya ouvre ses paramètres dans le système.
3. Ouvrez l’autorisation Photos. Choisissez l’accès complet pour laisser les filtres de sauvegarde dosya définir le périmètre, ou ajoutez seulement les photos voulues à la sélection limitée.
4. Revenez à dosya et rouvrez **Sauvegarde**. La page revérifie l’accès aux photos chaque fois qu’elle redevient active.
5. Vérifiez le total à protéger. Il peut augmenter car l’application compte désormais les éléments nouvellement accessibles.
6. Touchez le bouton de sauvegarde pour relancer l’analyse.
7. Observez le passage de la photo test à l’état en attente ou en cours d’importation, puis attendez qu’elle apparaisse sous **Sauvegardés**.
8. Ouvrez **Fichiers** dans l’espace de travail actif et vérifiez la copie cloud.

<figure class="help-screenshot"><a href="/screenshots/mobile-app-overview-2026-10-13.webp"><img src="/screenshots/mobile-app-overview-2026-10-13.webp" alt="Page mobile dosya sur la disponibilité et la sauvegarde automatique des photos en pleine résolution." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>L’autorisation photo définit ce que l’application mobile peut voir. Les filtres dosya définissent quels éléments visibles appartiennent au périmètre de sauvegarde. <a href="/screenshots/mobile-app-overview-2026-10-13.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

L’alerte disparaît après l’octroi de l’accès complet, ou les nouveaux éléments choisis deviennent visibles avec un accès toujours limité. Le total à protéger reflète la photothèque accessible après filtrage. La photo test devient disponible dans l’espace de travail dosya voulu.

## Limites et précisions

- L’accès complet ne remplace pas les paramètres **Dossiers de l’appareil**, **Photos**, **Vidéos**, **À partir de** ou **Ignorer les fichiers volumineux**.
- Les copies cloud déjà importées restent dans dosya quand les autorisations du téléphone changent.
- Retirer l’accès aux photos empêche les nouvelles analyses, sans supprimer les fichiers déjà stockés dans l’espace de travail.
- Un accès élargi peut fortement augmenter le nombre d’éléments en attente à la prochaine analyse.

## Dépannage

**L’alerte reste après modification du paramètre.** Quittez l’onglet Sauvegarde et rouvrez-le. Vérifiez que le système a enregistré l’autorisation pour dosya. Redémarrez l’application si la fermeture des paramètres système ne vous y a pas ramené correctement.

**Une photo nouvellement autorisée manque encore.** Vérifiez les filtres dosya : dossier de l’appareil, type de média, date et taille. La photo doit satisfaire à la fois l’autorisation du téléphone et les filtres de sauvegarde.

**L’élément apparaît mais n’est pas importé.** Lisez l’état de Sauvegarde : Wi-Fi, recharge, stockage, adhésion ou droit d’importation peuvent la suspendre. Réessayez ensuite une fois.

## Guides associés

- [Relancer les éléments en échec](/files/mobile-backup-retry-failed)
- [Dépanner la sauvegarde en arrière-plan](/troubleshooting/mobile-background-backup)
