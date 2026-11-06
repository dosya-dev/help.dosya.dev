---
{
  "articleId": "hc-duplicates-select-all-but-newest",
  "locale": "fr",
  "revision": 1,
  "title": "Sélectionner les doublons sauf le plus récent",
  "summary": "Partez de Sélectionner tout sauf le plus récent, vérifiez le choix par ordre de création dans chaque groupe et évitez de jeter l’unique copie utile.",
  "category": "files",
  "articleSlug": "duplicates-select-all-but-newest",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification dans apps/web/src/pages/duplicates.tsx, apps/api/src/lib/duplicates/group.ts et apps/api/src/pages/api/files/batch-delete.ts le 14/10/2026. Aucune suppression en production.",
  "related": [
    "hc-review-duplicates",
    "hc-restore-deleted"
  ],
  "keywords": [
    "sélection des doublons sauf le plus récent",
    "nettoyage des fichiers en doublon",
    "aide dosya",
    "stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "d90c573aa30db5502301d602ab4593c8e3edd6bcc76c78f6836f798389789c24"
}
---
**Sélectionner tout sauf le plus récent** coche les anciennes entrées des groupes de doublons et laisse décochée la première par ordre de création. Ce raccourci facilite la sélection, sans prouver que le fichier décoché est celui à garder.

<figure class="help-screenshot"><a href="/screenshots/duplicates-select-all-but-newest-help-workflow-2026-10-14.webp"><img src="/screenshots/duplicates-select-all-but-newest-help-workflow-2026-10-14.webp" alt="Carte en quatre étapes : utiliser Sélectionner tout sauf le plus récent, examiner les cases obtenues et confirmer que la copie la plus récente voulue reste décochée." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>La carte montre le résultat de la sélection globale, à vérifier avant toute confirmation de mise à la corbeille. <a href="/screenshots/duplicates-select-all-but-newest-help-workflow-2026-10-14.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

**Comment est choisi Le plus récent.** Les fichiers sont triés par `created_at` décroissant, puis ID en cas d’égalité. dosya ne compare ni l’importance du dossier, ni les commentaires, ni les partages, ni la clarté du nom, ni les préférences humaines pour attribuer ce badge.

## Étapes

1. Ouvrez **Doublons** et vérifiez le total de l’espace de travail et les groupes visibles. La vue affiche au plus les 100 groupes à l’espace récupérable le plus élevé.
2. Choisissez **Sélectionner tout sauf le plus récent** en haut de page, ou dans un seul groupe pour réduire le périmètre.
3. Examinez chaque ligne cochée. L’entrée `Le plus récent` doit rester décochée et les anciennes copies cochées. Décochez tout ancien fichier restant la copie de travail de référence.
4. Ouvrez les dossiers si les noms et les dates n’établissent pas l’usage professionnel. La sélection seule ne modifie rien.
5. Lisez le bouton global **Mettre à la corbeille (N)** et l’espace récupérable. Si dosya avertit **Dans N groupes, vous avez sélectionné TOUTES les copies. Aucun de ces fichiers ne restera en dehors de la corbeille.**, arrêtez-vous et décochez au moins une copie à garder.
6. Continuez seulement pour utiliser la confirmation distincte de mise en corbeille. **Effacer** abandonne la sélection actuelle.

<figure class="help-screenshot"><a href="/screenshots/duplicate-groups-2026-10-12.webp"><img src="/screenshots/duplicate-groups-2026-10-12.webp" alt="Doublons : commande globale Sélectionner tout sauf le plus récent au-dessus de deux groupes, et cases près des copies exactes." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>L’image montre le début de la sélection globale et les détails par fichier disponibles pour l’examen manuel. <a href="/screenshots/duplicate-groups-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

**Si vous confirmez le nettoyage.** Le dialogue affiche **Mettre N fichiers à la corbeille ?** et **Cela libère X. Les fichiers sont placés dans la corbeille et peuvent être restaurés depuis celle-ci.** Les requêtes partent par lots de 500. Les premiers lots peuvent rester à la corbeille si un suivant échoue : vérifiez le résultat sans supposer une opération entièrement atomique.

**Récupération.** Les fichiers choisis sont supprimés sans purge et restent restaurables selon la durée de conservation de la corbeille. Leur ancien dossier compte pour décider si un fichier restauré doit réintégrer le travail actif.

## Résultat attendu

Le raccourci laisse décochée la copie la plus récente par création dans chaque groupe concerné et sélectionne les anciennes copies identiques. Vous gardez le dernier mot sur chaque case avant qu’un fichier entre en corbeille.

## Guides associés

- [Examiner chaque groupe exact avant sélection](/files/review-duplicates)
- [Restaurer les copies choisies après un nettoyage erroné](/files/restore-deleted)
