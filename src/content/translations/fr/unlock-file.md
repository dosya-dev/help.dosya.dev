---
{
  "articleId": "hc-unlock-file",
  "locale": "fr",
  "revision": 1,
  "title": "Déverrouiller un fichier protégé",
  "summary": "Ouvrez un fichier cloud à mot de passe avec son secret actuel, gérez le blocage après cinq essais et comprenez l’accès personnel d’une heure.",
  "category": "files",
  "articleSlug": "unlock-file",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification du code le 2026-10-14 avec apps/web/src/pages/files.tsx, apps/web/src/components/file-detail-panel.tsx, apps/api/src/pages/api/files/[id]/unlock.ts, apps/api/src/lib/rate-limit.ts, apps/api/src/lib/unlock-throttle.ts, apps/api/src/lib/repo/repo-d1/files.ts, apps/api/src/lib/download-guard.ts et apps/api/src/pages/api/files/[id]/lock.ts. Contrôles : demande et erreurs exactes, limite par isolate de cinq requêtes/900 secondes, blocage persistant de 900 secondes au cinquième échec, jeton personnel de 3 600 secondes remplaçant les précédents, masquage et périmètre de dossier, distinction accès temporaire/retrait du verrou. Code local uniquement ; aucun identifiant de production saisi.",
  "related": [
    "hc-lock-hide",
    "hc-workspace-policies"
  ],
  "keywords": [
    "déverrouiller un fichier",
    "protection des fichiers et dossiers",
    "aide dosya",
    "stockage cloud",
    "gestion des fichiers"
  ],
  "sourceRevision": 6,
  "sourceHash": "b51f124f9ded1a9261e0b30cde5ddf78a0913bfe639e9dcd7cdcb49796fee5cf"
}
---
Ouvrir un fichier à mot de passe donne un accès temporaire à votre compte ; cela ne retire ni n’affaiblit son verrou stocké. Le fichier doit aussi être visible, dans votre périmètre de dossier et autorisé par votre appartenance à l’espace.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/unlock-file-workflow-map-2026-10-14.webp" data-light-href="/screenshots/unlock-file-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/unlock-file-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/unlock-file-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/unlock-file-workflow-map-2026-10-14.webp" alt="Processus de déverrouillage du fichier : ouvrir la ligne, saisir le mot de passe, gérer les erreurs et obtenir un jeton d’accès personnel d’une heure." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Ouvrez le fichier voulu, envoyez une fois son mot de passe actuel et vérifiez l’apparition de la visionneuse ou des détails sous votre autorisation temporaire. <a class="workflow-map-full" href="/screenshots/unlock-file-workflow-map-2026-10-14.webp" data-light-href="/screenshots/unlock-file-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/unlock-file-workflow-map-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Étapes

1. Trouvez le fichier dans **Fichiers** et cliquez sur sa ligne, son nom ou l’action de visionneuse. La protection **Mot de passe** ouvre **Le fichier est verrouillé** au lieu d’exposer l’aperçu ou les détails.
2. Vérifiez le nom dans **Entrez le mot de passe pour accéder à _filename_.** pour ne pas envoyer un secret valide à un homonyme d’un autre dossier.
3. Saisissez l’identifiant actuel dans **Saisir le mot de passe**, puis choisissez **Déverrouiller**. Une requête API vide ou faite d’espaces est refusée avec `Password is required`.
4. Après réussite, continuez vers la vue demandée. dosya émet un jeton par utilisateur et fichier de 3 600 secondes, remplaçant tout ancien jeton du même compte et fichier.
5. Revérifiez les actions sensibles avant usage. L’accès temporaire satisfait le mot de passe ; le téléchargement, l’édition, le partage, le déplacement et la suppression gardent leurs règles propres de rôle, de mode et de dossiers parents.

<figure class="help-screenshot"><a href="/screenshots/file-lock-modes-2026-10-12.webp"><img src="/screenshots/file-lock-modes-2026-10-12.webp" alt="Dialogue de protection de fichier dosya distinguant l’accès Mot de passe des modes Déverrouillé et Lecture seule." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>L’accès temporaire par mot de passe laisse le fichier en mode **Mot de passe** ; seule l’action distincte des paramètres permet de choisir **Déverrouillé** et retirer la protection. <a href="/screenshots/file-lock-modes-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

Le client web garde le jeton dans la session actuelle de la page Fichiers. Recharger ou ouvrir une autre session peut redemander le mot de passe avant la fin de l’heure serveur : le client n’a plus le jeton. L’expiration impose aussi le secret à la prochaine requête protégée. Aucun autre membre ne reçoit votre autorisation.

Un mauvais secret renvoie `Incorrect password` et vide la saisie. Avant vérification de l’état stocké, une instance de traitement isolée accepte au plus cinq requêtes pour le même fichier et la même IP sur 900 secondes. Cette limite locale renvoie `Too many requests`, HTTP 429 et l’en-tête `Retry-After` ; son compteur n’est pas partagé avec les autres isolates.

Les mots de passe incorrects augmentent séparément un compteur persistant par fichier, quels que soient l’adresse IP et les délais. Le cinquième bloque 900 secondes tout en renvoyant `Incorrect password` ; les requêtes suivantes atteignant ce contrôle reçoivent `Too many attempts, try again later.` Un bon secret, son remplacement ou le retrait du verrou réinitialise le compteur stocké.

`This file is not locked with a password` indique un mode changé avant envoi. `File not found` peut aussi protéger un fichier masqué ou hors du périmètre d’un membre limité à un dossier. `Access denied` indique l’absence d’appartenance à l’espace. Une erreur de connexion affiche **Serveur inaccessible. Vérifiez votre connexion, puis réessayez.** et garde la saisie pour réessayer après rétablissement.

Ne confondez pas **Déverrouiller** dans le menu avec cette demande d’accès. Avec **Verrouiller des fichiers et dossiers**, ce menu ouvre les paramètres et permet de choisir **Supprimer le verrou** sans demander le mot de passe actuel. Retirer le mode affecte tous les membres et entraîne une réévaluation du partage et de la synchronisation ; saisir le secret n’affecte que la session temporaire du demandeur.

## Résultat attendu

La vue du fichier s’ouvre pour votre compte, le mode reste **Mot de passe** et les autres membres voient toujours un verrou. L’accès prend fin après une heure ou à la perte du jeton client, selon ce qui rend d’abord la requête protégée non authentifiée.

## Guides associés

- [Verrouiller et masquer les fichiers](/files/lock-and-hide)
- [Règles de l’espace de travail](/workspaces/policies)
