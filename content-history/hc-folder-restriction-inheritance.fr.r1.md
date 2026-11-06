---
{
  "articleId": "hc-folder-restriction-inheritance",
  "locale": "fr",
  "revision": 1,
  "title": "Comprendre les restrictions héritées des dossiers",
  "summary": "Suivez les règles de dossier : mot de passe, lecture seule, masquage et périmètre du parent à l’enfant pour expliquer l’accès effectif sans l’affaiblir.",
  "category": "files",
  "articleSlug": "folder-restriction-inheritance",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification du code le 2026-10-14 avec apps/web/src/lib/lock-mode.ts, apps/web/src/components/lock-modal.tsx, apps/web/src/components/hide-modal.tsx, apps/api/src/lib/download-guard.ts, apps/api/src/lib/hidden/decide.ts, apps/api/src/lib/hidden/rest-gate.ts, apps/api/src/lib/sync/exclusions.ts, apps/api/src/lib/access/scope.ts, apps/api/src/lib/folder-lock-gate.unit.test.ts et apps/api/src/lib/folder-lock-write-gate.unit.test.ts. Contrôles : effets des parents à mot de passe ou en lecture seule, ascendance des règles de masquage, déverrouillage personnel, partage/synchronisation et restriction des membres à un dossier. Code et tests locaux uniquement ; aucune identité de production utilisée.",
  "related": [
    "hc-lock-hide",
    "hc-workspace-policies"
  ],
  "keywords": [
    "héritage des restrictions de dossier",
    "protection des fichiers et dossiers",
    "aide dosya",
    "stockage cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "995d13cda9d7e1d9bc55dfd3398725b60b8f3efd0d9bac4925ce6fbffe11a340"
}
---
Le badge propre d’un enfant n’est qu’une partie de son accès effectif. dosya évalue l’élément, tous ses dossiers parents, le rôle du membre demandeur et sa limite de dossier éventuelle. Diagnostiquez depuis le haut du chemin au lieu de modifier d’abord l’enfant.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/folder-restriction-inheritance-workflow-map-2026-10-14.webp" data-light-href="/screenshots/folder-restriction-inheritance-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/folder-restriction-inheritance-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/folder-restriction-inheritance-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/folder-restriction-inheritance-workflow-map-2026-10-14.webp" alt="Héritage des restrictions : fichier enfant, masquage, parents en lecture seule ou à mot de passe, périmètre du membre et accès final." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Évaluez toute la chaîne de dossiers et l’identité du lecteur avant de considérer l’état propre **Déverrouillé** ou **Visible** d’un enfant comme son accès effectif. <a class="workflow-map-full" href="/screenshots/folder-restriction-inheritance-workflow-map-2026-10-14.webp" data-light-href="/screenshots/folder-restriction-inheritance-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/folder-restriction-inheritance-workflow-map-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Étapes

1. Notez le membre, l’espace et le chemin complet concernés. Testez avec son compte : les jetons de déverrouillage et les règles de masquage ciblées dépendent de l’identité.
2. Vérifiez sa racine attribuée. Un membre limité à un dossier utilise seulement cet ancrage et ses descendants. Un mot de passe n’autorise pas de chemin au-dessus ou à côté.
3. Examinez chaque dossier de la racine à l’enfant. Le dialogue propose **Déverrouillé**, **Lecture seule** et **Mot de passe** pour chaque dossier.
4. Pour un parent **Mot de passe**, ouvrez-le et saisissez son mot de passe. La bonne valeur donne une heure d’accès à ce membre. Le jeton d’un collègue ne s’applique pas ; un partage public n’emprunte jamais celui du membre.
5. Pour **Lecture seule**, vérifiez que la navigation et l’aperçu de l’enfant fonctionnent, mais que le téléchargement en pièce jointe est refusé. Les clients de synchronisation excluent les arborescences en lecture seule et à mot de passe, même si l’aperçu web autorise volontairement la lecture seule.
6. Examinez le masquage avec un compte ayant **Masquer des fichiers et dossiers**. Le choix propre **Visible** ne supplante pas un parent masqué. Les règles visant tout le monde, des utilisateurs ou des rôles choisis s’étendent aux descendants.
7. Retestez l’action réelle : lister, prévisualiser, télécharger, importer, déplacer, supprimer, partager ou synchroniser. Les contrôles diffèrent volontairement : un aperçu réussi ne prouve pas qu’un téléchargement ou une modification doit réussir.

<figure class="help-screenshot"><a href="/screenshots/file-lock-modes-2026-10-12.webp"><img src="/screenshots/file-lock-modes-2026-10-12.webp" alt="Choix de verrou dosya pour vérifier si un dossier parent est Déverrouillé, en Lecture seule ou protégé par Mot de passe." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Le mode du dossier parent peut être plus strict que celui de la ligne enfant : utilisez la hiérarchie du chemin pour trouver la limite déterminante. <a href="/screenshots/file-lock-modes-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

Un parent à mot de passe ferme sa sous-arborescence aux nouveaux fichiers et dossiers jusqu’au déverrouillage par ce lecteur. Il bloque aussi les métadonnées ordinaires, le téléchargement, la copie, le déplacement et la suppression des descendants. La création de liens et l’accès par lien évaluent les verrous complets sans jeton personnel : un membre temporairement dans l’arborescence protégée ne peut publier un chemin qui contourne le verrou.

L’héritage en lecture seule est plus restreint : il bloque les octets téléchargeables, mais permet la navigation et les aperçus compatibles. Il n’utilise pas d’API de mot de passe. Passer un enfant à **Déverrouillé** ne rétablit donc pas les téléchargements tant qu’un parent reste **Lecture seule**.

Le masquage filtre la visibilité, sans demander de mot de passe. Sans **Masquer des fichiers et dossiers**, un membre reçoit une réponse indiquant que l’élément est introuvable si une règle visant son utilisateur ou son rôle ou une règle pour tous s’applique à l’élément ou à un parent. Avec ce droit, il peut voir et configurer le contenu masqué : vérifiez l’expérience du public avec un compte non privilégié. Chaque configuration de masquage par utilisateur ou rôle accepte au plus 200 cibles stockées.

Retirer ou changer un verrou invalide les caches d’instantanés de synchronisation pour réévaluer l’arborescence. Un client peut encore devoir attendre son actualisation habituelle. Retirer un masquage invalide la visibilité de l’espace ; une règle parente restante continue de masquer l’enfant.

Ne résolvez pas un refus hérité en déplaçant des données sensibles à la racine de l’espace, sauf si ce déplacement est approuvé. Retirez ou changez la règle parente déterminante, ou accordez le bon rôle ou périmètre, puis retestez avec l’identité concernée.

## Résultat attendu

Le comportement de l’enfant correspond à la règle parente et d’identité applicable la plus stricte pour l’action tentée. Après un changement délibéré sur le parent, seul ce contrôle disparaît ; les droits de l’espace, le masquage et la restriction à un dossier indépendants restent applicables.

## Guides associés

- [Verrouiller et masquer les fichiers](/files/lock-and-hide)
- [Règles de l’espace de travail](/workspaces/policies)
