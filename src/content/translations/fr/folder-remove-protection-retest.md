---
{
  "articleId": "hc-folder-remove-protection-retest",
  "locale": "fr",
  "revision": 1,
  "title": "Retirer la protection d’un dossier et retester l’accès",
  "summary": "Retirez uniquement le verrou de dossier voulu, puis retestez l’héritage, le masquage, les droits de rôle, la racine attribuée, les partages et la synchronisation.",
  "category": "files",
  "articleSlug": "folder-remove-protection-retest",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification du code local le 2026-10-14 avec apps/web/src/components/lock-modal.tsx, apps/api/src/pages/api/folders/[id]/lock.ts et apps/api/src/lib/folder-lock-gate.unit.test.ts. Le comportement en production n’a pas été testé ; cette révision attend sa publication.",
  "related": [
    "hc-lock-folder",
    "hc-folder-restriction-inheritance"
  ],
  "keywords": [
    "retirer la protection du dossier et retester",
    "détails de protection et d’accès des dossiers",
    "aide dosya",
    "stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "85ccd72b08b143ebf905179ed232240c073e65c10ba5739b7c10e0cb87bd1112"
}
---
Choisir **Déverrouillé** retire le verrou du dossier. Les autres contrôles d’accès restent en place : vérifiez chaque voie réellement utilisée par la personne concernée.

<figure class="help-screenshot"><a href="/screenshots/folder-remove-protection-retest-help-workflow-2026-10-14.webp"><img src="/screenshots/folder-remove-protection-retest-help-workflow-2026-10-14.webp" alt="Processus de retrait de protection d’un dossier en quatre étapes : noter, retirer, retester et actualiser." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>L’image du processus indique clairement de noter l’accès actuel, de retirer un contrôle, de retester avec un membre concerné et de rouvrir la vue. <a href="/screenshots/folder-remove-protection-retest-help-workflow-2026-10-14.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

**Ce qui change**

Retirer **Lecture seule** rétablit les téléchargements pour les membres dont le rôle les autorise. Retirer **Mot de passe** rétablit la navigation et les écritures ordinaires selon les droits requis. Les descendants cessent d’hériter de ce verrou, sauf si un autre parent protégé s’applique. Le masquage existant, la racine attribuée, les verrous propres aux fichiers et les droits de rôle de l’espace restent en vigueur.

## Étapes

1. Notez le chemin du dossier, le mode de verrouillage, le masquage, le rôle et la racine attribuée d’un membre représentatif.
2. Ouvrez le dialogue de verrouillage du dossier. Choisissez **Déverrouillé** et appliquez. **Verrou supprimé** confirme l’ouverture à tous les membres de l’espace, sous réserve des autres règles d’accès.
3. Actualisez **Fichiers** et rouvrez le dossier. Testez l’aperçu, le téléchargement, l’importation et le déplacement avec le membre représentatif, pas un propriétaire.
4. Si le dossier avait un mot de passe, ouvrez séparément un lien de partage existant. Il n’héritait jamais du jeton de déverrouillage personnel d’une heure ; après retrait, ses paramètres propres d’expiration, de révocation, de destinataires et de téléchargement s’appliquent.
5. Si un client de synchronisation dépend de cette sous-arborescence, lancez une synchronisation contrôlée et vérifiez un fichier test inoffensif. Les arborescences verrouillées sont exclues : le retrait peut rendre admissible du contenu jusque-là absent.

<figure class="help-screenshot"><a href="/screenshots/file-lock-modes-2026-10-12.webp"><img src="/screenshots/file-lock-modes-2026-10-12.webp" alt="Verrou du fichier Launch review.pdf dans dosya : choix Déverrouillé, Lecture seule et Mot de passe." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Le fichier illustre les mêmes modes que les dossiers ; choisissez Déverrouillé dans le dialogue du dossier réel pour retirer son verrou. <a href="/screenshots/file-lock-modes-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

**Si l’accès reste bloqué**

Remontez le chemin pour trouver un autre dossier parent **Mot de passe** ou **Lecture seule**. Vérifiez ensuite si l’élément est lui-même verrouillé, masqué pour le membre, hors de sa racine attribuée ou interdit par son rôle d’espace. Une cible masquée peut renvoyer **Folder not found** pour ne pas révéler son existence.

Retirer la protection élargit immédiatement l’accès ; ce n’est pas une mise à la corbeille. Aucun élément ne permet de restaurer l’ancien paramètre, mais un gestionnaire autorisé peut poser un nouveau verrou. Réappliquer un mot de passe crée une nouvelle décision d’accès : ne supposez pas qu’un ancien secret ou déverrouillage web reste approprié.

## Résultat attendu

Le verrou retiré ne bloque plus l’action testée ; les restrictions indépendantes de rôle, de masquage, de racine attribuée, de partage et de parents restent applicables.

## Guides associés

- [Verrouiller un dossier](/files/lock-folder)
- [Comprendre les restrictions héritées des dossiers](/files/folder-restriction-inheritance)
