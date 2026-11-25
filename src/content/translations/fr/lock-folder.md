---
{
  "articleId": "hc-lock-folder",
  "locale": "fr",
  "revision": 3,
  "title": "Verrouiller un dossier par mot de passe",
  "summary": "Définissez un mot de passe de dossier d’au moins huit caractères, découvrez comment fonctionnent les blocages hérités et testez le déverrouillage personnel d’une heure sans partager le secret.",
  "category": "files",
  "articleSlug": "lock-folder",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification du code le 2026-10-14 avec apps/web/src/components/lock-modal.tsx, apps/web/src/lib/lock-mode.ts, apps/web/src/pages/files.tsx, apps/web/src/components/folder-locked-panel.tsx, apps/api/src/pages/api/folders/[id]/lock.ts, apps/api/src/pages/api/folders/[id]/unlock.ts, apps/api/src/lib/rate-limit.ts, apps/api/src/lib/unlock-throttle.ts, apps/api/src/lib/repo/repo-d1/folders.ts, apps/api/src/lib/download-guard.ts, apps/api/src/lib/folder-lock-gate.unit.test.ts et apps/api/src/lib/folder-lock-write-gate.unit.test.ts. Contrôles : libellés, minimum de huit caractères hors espaces aux extrémités, droit lock_files, limites distinctes par isolate et persistantes, verrouillage complet hérité, jeton personnel d’une heure et effets sur partage/synchronisation. Code local et tests ciblés uniquement ; aucun dossier de production verrouillé.",
  "related": [
    "hc-lock-hide",
    "hc-workspace-policies"
  ],
  "keywords": [
    "verrouiller un dossier",
    "protection des fichiers et dossiers",
    "aide dosya",
    "stockage cloud",
    "gestion des fichiers"
  ],
  "sourceRevision": 6,
  "sourceHash": "2ddf1a0899ca82d02e91934f0d25ea591ad780cc07c2b95cfaf63cc53fabccb6"
}
---
Le mot de passe d’un dossier protège celui-ci et ses descendants des membres n’ayant pas déverrouillé ce parent. Il complète l’appartenance à l’espace, les droits de rôle, les restrictions à un dossier et le masquage. Connaître le secret ne crée pas d’appartenance et n’accorde pas un droit absent du rôle.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lock-folder-workflow-map-2026-10-14.webp" data-light-href="/screenshots/lock-folder-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/lock-folder-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lock-folder-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lock-folder-workflow-map-2026-10-14.webp" alt="Processus de mot de passe de dossier dosya : menu Verrouiller, mode Mot de passe, minimum de huit caractères et déverrouillage par un membre pour une heure." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Appliquez **Mot de passe** à un dossier connu, puis testez le blocage et le déverrouillage d’une heure propre à un membre avant de vous fier à cette limite. <a class="workflow-map-full" href="/screenshots/lock-folder-workflow-map-2026-10-14.webp" data-light-href="/screenshots/lock-folder-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/lock-folder-workflow-map-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Étapes

1. Dans **Fichiers**, faites un clic droit sur le dossier et choisissez **Verrouiller**. Le menu n’apparaît que si la liste indique que votre rôle peut verrouiller ; l’API exige **Verrouiller des fichiers et dossiers**, sinon elle renvoie `You don't have permission to lock folders`.
2. Vérifiez le badge de dossier dans **Verrouiller le dossier** : nom, nombre de fichiers et taille totale connue. Un verrou existant peut afficher **Actuellement verrouillé par mot de passe** ou le membre et l’heure relative de sa mise en place.
3. Choisissez **Mot de passe**. La description précise que l’ouverture exige un mot de passe, qu’aucun ajout n’est possible sous verrou, que les liens de contenu cessent de fonctionner et que le déverrouillage dure une heure.
4. Saisissez au moins huit caractères après retrait des espaces de début et de fin. Les espaces internes comptent. Le client indique **Utilisez au moins 8 caractères.** ; le serveur refuse une valeur plus courte avec `Password must be at least 8 characters`.
5. Conservez le secret dans un gestionnaire de mots de passe approuvé, puis choisissez **Verrouiller par mot de passe**. **Verrouillé par mot de passe** confirme que l’ouverture exige désormais ce secret.
6. Quittez le dossier et rouvrez-le. La page affiche **Le dossier « _Folder_ » est verrouillé** ou **Ce dossier est verrouillé**, un champ **Mot de passe du dossier**, **Déverrouiller** et **Retour**.
7. Saisissez le bon secret. Ce membre reçoit un jeton d’accès personnel de 3 600 secondes. Testez un second membre séparément : le jeton d’autrui ne lui ouvre pas le dossier.

<figure class="help-screenshot"><a href="/screenshots/file-lock-modes-2026-10-12.webp"><img src="/screenshots/file-lock-modes-2026-10-12.webp" alt="Dialogue Verrouiller le dossier de dosya : choix Déverrouillé, Lecture seule et Mot de passe, avec saisie du secret." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Le dialogue propose aussi **Lecture seule**, qui autorise la navigation et l’aperçu mais bloque les téléchargements, et **Déverrouillé**, qui retire le verrou. <a href="/screenshots/file-lock-modes-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

Un verrouillage complet se propage à tous les sous-dossiers. Avant déverrouillage du parent verrouillé, les lectures de fichiers, les métadonnées, les déplacements, les suppressions et les ajouts internes sont contrôlés. Les instantanés de synchronisation excluent les arborescences à mot de passe et en lecture seule. La création et l’utilisation des partages publics n’empruntent pas le jeton personnel du membre : les liens des descendants restent bloqués tant que le parent garde son mot de passe.

Un membre ayant **Verrouiller des fichiers et dossiers** n’a pas besoin du secret pour changer la protection dans le dialogue. Choisir à nouveau **Mot de passe** sur un verrou existant exige **Nouveau mot de passe** et **Modifier le mot de passe** ; la nouvelle valeur remplace l’ancienne. **Supprimer le verrou** définit le mode stocké sur **Déverrouillé**, contrairement à la saisie du mot de passe pour un accès temporaire.

L’API de déverrouillage applique d’abord une limite par instance de traitement isolée : cinq requêtes pour le même dossier et la même IP sur 900 secondes. Cette couche peu coûteuse peut renvoyer `Too many requests`, HTTP 429 et l’en-tête `Retry-After`. Ses compteurs ne sont pas partagés entre instances de traitement isolées Worker : elle est distincte du verrou persistant suivant.

Chaque mauvais mot de passe augmente aussi le compteur stocké du dossier, quels que soient le délai entre essais et l’IP. Le cinquième crée un blocage de 900 secondes, mais renvoie encore `Incorrect password` ; les demandes suivantes atteignant le contrôle stocké renvoient `Too many attempts, try again later.` Un bon secret, son remplacement ou le retrait du verrou réinitialise ce compteur persistant. `Folder not found` peut plutôt indiquer un dossier hors de votre sous-arborescence ou masqué pour vous.

## Résultat attendu

Le dossier conserve le mode **Mot de passe**. Les membres non vérifiés ne peuvent entrer dans son arborescence ; un mot de passe correct l’ouvre uniquement au membre demandeur pour une heure. Retirer ou remplacer le verrou reste une action explicite distincte.

## Guides associés

- [Verrouiller et masquer les fichiers](/files/lock-and-hide)
- [Règles de l’espace de travail](/workspaces/policies)
