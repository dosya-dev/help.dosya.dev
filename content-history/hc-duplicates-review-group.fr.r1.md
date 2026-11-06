---
{
  "articleId": "hc-duplicates-review-group",
  "locale": "fr",
  "revision": 1,
  "title": "Examiner un groupe de doublons avant nettoyage",
  "summary": "Examinez les noms, dossiers, tailles, ancienneté et auteurs d’importation d’un groupe de doublons exacts avant de choisir la copie à garder ou d’en mettre une à la corbeille.",
  "category": "files",
  "articleSlug": "duplicates-review-group",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification dans apps/web/src/pages/duplicates.tsx, apps/web/src/lib/duplicates.ts et apps/api/src/lib/duplicates/group.ts le 14/10/2026. Aucun fichier de production mis à la corbeille.",
  "related": [
    "hc-review-duplicates",
    "hc-restore-deleted"
  ],
  "keywords": [
    "examen d’un groupe de doublons",
    "nettoyage des fichiers en doublon",
    "aide dosya",
    "stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "b217efaed738a192fe20a57238e3b79677cfcf602701a50305e581062bfa82c7"
}
---
Un groupe de doublons dosya réunit des fichiers ayant le même hachage de contenu et la même taille en octets. Vérifiez les emplacements et les usages avant de choisir la copie à garder ; le badge `Le plus récent` indique l’ordre de création, pas la qualité ou l’importance.

<figure class="help-screenshot"><a href="/screenshots/duplicates-review-group-help-workflow-2026-10-14.webp"><img src="/screenshots/duplicates-review-group-help-workflow-2026-10-14.webp" alt="Carte en quatre étapes : ouvrir Doublons, comparer noms et dossiers des copies, choisir celle à garder et revérifier le groupe." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>La carte montre les éléments à vérifier avant toute action destructive sur les doublons. <a href="/screenshots/duplicates-review-group-help-workflow-2026-10-14.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

**Ce que compte la page.** Chaque groupe a au moins deux copies exactes. dosya les trie par `created_at` décroissant, puis ID en cas d’égalité. La taille récupérable est celle d’un fichier multipliée par le nombre de copies moins une. La page trie les groupes par espace récupérable décroissant et en affiche au plus 100 ; les totaux couvrent tous les groupes.

## Étapes

1. Ouvrez **Doublons** dans le bon espace de travail. L’adhésion et l’autorisation `access_files` sont requises ; un membre limité à un dossier ne voit que sa sous-arborescence autorisée, et le masquage est filtré avant regroupement.
2. Lisez l’en-tête du groupe, par exemple **Copies identiques : 3**, et son espace récupérable. C’est une estimation de stockage, pas une recommandation de suppression.
3. Comparez le nom, le chemin de dossier, la taille, l’ancienneté, l’infobulle d’auteur de l’importation et le badge `Le plus récent` de chaque ligne. Utilisez **Ouvrir le dossier contenant le fichier** pour voir comment chaque copie intervient dans le travail actuel.
4. Décidez quel ID de fichier doit rester hors de la corbeille. Un fichier renommé ou ancien peut rester la copie active de l’équipe.
5. Cochez uniquement les entrées dont vous avez confirmé le retrait. Si vous cochez tout un groupe, dosya avertit qu’aucune de ses copies ne restera hors de la corbeille.

<figure class="help-screenshot"><a href="/screenshots/duplicate-groups-2026-10-12.webp"><img src="/screenshots/duplicate-groups-2026-10-12.webp" alt="Doublons : deux groupes exacts, 53 Mo récupérables, cases par fichier, noms, chemins des dossiers, tailles et heures." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>La capture montre les totaux des groupes et les éléments de chaque ligne nécessaires pour comparer les copies. <a href="/screenshots/duplicate-groups-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

**Ce que l’examen ne fait pas.** Ouvrir les dossiers et cocher ne déplace aucun fichier. **Mettre à la corbeille (N)** ouvre une confirmation distincte : **Mettre N fichiers à la corbeille ?**, expliquant que les fichiers restent restaurables. **Effacer** efface la sélection sans risque.

**Nombreux résultats.** Au-delà de 100 groupes, dosya affiche **Affichage limité aux plus grands groupes : {shown} sur {total}. Nettoyez-les pour faire apparaître les suivants.** Revenez après nettoyage ; ne supposez pas que les groupes omis ont disparu.

## Résultat attendu

Vous identifiez une copie à garder et comprenez l’effet sur les dossiers de chaque copie choisie avant la demande de mise en corbeille. Rien ne change avant confirmation de **Mettre à la corbeille (N)**.

## Guides associés

- [Utiliser la page complète de nettoyage des doublons exacts](/files/review-duplicates)
- [Récupérer un doublon mis à la corbeille par erreur](/files/restore-deleted)
