---
{
  "articleId": "hc-upload-destination-locked",
  "locale": "fr",
  "revision": 1,
  "title": "Débloquez une importation refusée par sa destination",
  "summary": "Vérifiez le verrou de destination et les restrictions du rôle, choisissez un dossier accessible en écriture et relancez volontairement l’importation concernée.",
  "category": "uploading",
  "articleSlug": "upload-destination-locked",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Sources examinées le 2026-10-14 : apps/api/src/lib/upload/open.ts, apps/api/src/lib/upload/init-gates.ts, apps/api/src/lib/download-guard.ts, apps/api/src/lib/folder-lock-write-gate.unit.test.ts, apps/api/src/pages/api/folders/[id]/unlock.ts, apps/web/src/pages/uploads.tsx, apps/web/src/lib/upload-runner.ts, apps/web/src/api/error-copy.ts et tests locaux ciblés. Le schéma du processus associé illustre les branches de reprise après verrouillage établies par les sources, avec des détails de fichiers fictifs.",
  "related": [
    "hc-failed-upload",
    "hc-lock-folder",
    "hc-workspace-folder-access"
  ],
  "keywords": [
    "destination d’importation verrouillée",
    "droit d’importation refusé",
    "dossier cloud accessible en écriture",
    "accès au dossier d’importation",
    "stockage cloud dosya"
  ],
  "sourceRevision": 5,
  "sourceHash": "5e1283a017d6b748f490fdae56f8f2b42c30aad4022e50099539bb1010aa2a96"
}
---
Une importation ne peut pas ajouter de contenu sous un **verrouillage complet** du dossier de destination ou d’un ancêtre. L’application web affiche le code serveur `folder_locked` sous la forme **Ce dossier est verrouillé. Saisissez son mot de passe pour l’ouvrir.** Un verrou **Lecture seule** régit le téléchargement et ne bloque pas à lui seul une nouvelle importation.

La ligne en échec garde l’espace de travail et le dossier choisis à sa création. **Réessayer** utilise cette même destination. Modifier **Options d’importation → Dossier** affecte les fichiers ajoutés ensuite. Décidez de déverrouiller le chemin initial ou de créer une ligne pour un autre dossier accessible en écriture.

## Avant de commencer

- Gardez le fichier source original disponible dans cet onglet. Après rechargement, un échec ne peut pas être relancé avant resélection de la source.
- Confirmez l’espace de travail actif et développez la liste d’importations ou ouvrez **Importations → File d’importation**.
- Lisez tout le message avant de changer l’accès. **Destination folder not found**, **This folder is outside the folder you're confined to** et une erreur de droit de rôle sur un dossier demandent des corrections différentes.

## Étapes : débloquez la destination de l’importation

1. Repérez le nom du fichier en échec et notez la destination affichée sur sa ligne. Ne retirez pas la ligne avant d’avoir noté l’erreur.
2. Ouvrez **Fichiers** et accédez à ce dossier. Si un ancêtre a un verrouillage complet, la page affiche un champ de mot de passe et **Déverrouiller**. L’accès accordé ainsi dure **une heure** pour votre compte.
3. Saisissez le mot de passe du dossier. Déverrouiller la session d’un autre membre ne déverrouille pas la vôtre. Renouvelez une autorisation expirée.
4. Revenez à la ligne d’importation existante et sélectionnez **Réessayer** tant que l’onglet détient les octets source. Un déverrouillage réussi lui permet de garder sa cible initiale.
5. Si vous ne devez pas déverrouiller cette zone, ouvrez **Importations**, choisissez une destination autorisée sous **Options d’importation → Dossier**, puis resélectionnez la source. Une ligne distincte est créée.
6. Attendez **Terminé**, choisissez **Ouvrir dans Fichiers** et vérifiez dossier final, nom et taille.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/upload-destination-locked-workflow-map-2026-10-14.webp" data-light-href="/screenshots/upload-destination-locked-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/upload-destination-locked-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/upload-destination-locked-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/upload-destination-locked-workflow-map-2026-10-14.webp" alt="Reprise d’importation en quatre étapes après verrouillage de destination : noter le dossier en échec, déverrouiller l’ancêtre protégé ou choisir une destination accessible en écriture, relancer volontairement et vérifier le fichier terminé." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Notez le dossier concerné, déverrouillez son ancêtre protégé ou choisissez une destination accessible en écriture, puis vérifiez le fichier terminé dans Fichiers. <a class="workflow-map-full" href="/screenshots/upload-destination-locked-workflow-map-2026-10-14.webp" data-light-href="/screenshots/upload-destination-locked-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/upload-destination-locked-workflow-map-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

**Précaution.** La nouvelle destination peut déjà contenir le même nom. dosya peut traiter une importation de même nom comme une autre version. Examinez donc la cible avant de lancer la ligne de remplacement.

## Résultat attendu

La ligne voulue atteint **Terminé** dans un dossier accessible en écriture à votre compte. Retirez l’autre échec de la liste après vérification du résultat stocké. Retirer l’historique de file ne supprime pas de fichier cloud.

## Limites et précisions importantes

- Un verrouillage complet de dossier ferme toute sa sous-arborescence, même les enfants sans verrou. Déverrouiller l’ancêtre concerné pour votre compte autorise les importations jusqu’à expiration de l’autorisation d’une heure.
- Un dossier manquant ou masqué renvoie volontairement **Destination folder not found**. Demandez à un administrateur de confirmer le chemin sans deviner l’existence d’un dossier dissimulé.
- Un membre limité à un dossier peut importer seulement sous sa racine attribuée. Le refus exact est **This folder is outside the folder you're confined to**.
- Ouvrir la page d’importation exige **Accéder aux importations**. Envoyer un fichier exige **Importer des fichiers**. La page affiche **Votre rôle n’autorise pas l’importation de fichiers** si ce dernier droit manque.
- Modifier un verrou exige le droit de verrouillage du rôle. Un membre connaissant seulement le mot de passe peut déverrouiller temporairement le dossier sans retirer son verrou configuré.

## Dépannage

**Le dossier s’ouvre, mais Réessayer le dit encore verrouillé.** Vérifiez le déverrouillage de l’ancêtre avec le compte propriétaire de la ligne d’importation. Si plusieurs ancêtres sont protégés, ouvrez chaque dossier requis avant de réessayer.

**Réessayer renvoie la même erreur de destination.** La ligne vise encore le dossier initial. Retirez-la, choisissez une destination accessible en écriture sous **Options d’importation** et ajoutez le fichier source comme nouvelle importation.

**La ligne a survécu à l’actualisation et Réessayer est désactivé.** Le navigateur n’a plus les octets locaux. Si la ligne est **Interrompu**, utilisez **Reprendre** et resélectionnez un fichier de même nom et de même taille en octets. Sinon, retirez-la et créez une nouvelle ligne.

**L’erreur dit Destination folder not found.** Le dossier est supprimé, masqué pour votre rôle ou devenu inaccessible. Choisissez un dossier visible. Réessayer ne peut pas réparer cette référence.

**La page refuse l’importation pour votre rôle.** Demandez le droit **Importer des fichiers** au gestionnaire des rôles. Un dossier déverrouillé ne contourne pas les droits de l’espace de travail.

## Guides associés

- [Dépannez une importation en échec](/troubleshooting/failed-upload)
- [Verrouillez un dossier par mot de passe](/files/lock-folder)
- [Limitez un membre d’espace de travail à un dossier](/workspaces/folder-access)
