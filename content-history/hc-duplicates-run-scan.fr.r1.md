---
{
  "articleId": "hc-duplicates-run-scan",
  "locale": "fr",
  "revision": 1,
  "title": "Lancer une analyse des doublons exacts",
  "summary": "Comprenez quand dosya peut analyser les fichiers en doublon exact, sa restriction au stockage D1, le plafond de 256 Mio, la progression, la visibilité et le sens d’un résultat vide.",
  "category": "files",
  "articleSlug": "duplicates-run-scan",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Code source vérifié le 14/10/2026 dans apps/web/src/pages/duplicates.tsx, apps/web/src/lib/duplicates.ts, apps/api/src/pages/api/duplicates.ts, apps/api/src/pages/api/internal/duplicate-hash-scan.ts, apps/api/src/lib/duplicates/plan.ts, apps/api/src/lib/duplicates/group.ts, apps/api/src/pages/api/workspaces/[id]/settings.ts, apps/cron/src/index.ts et apps/cron/wrangler.jsonc. Vérification de l’activation, limite de l’analyseur D1 pour data_home=do, cadence automatique de deux minutes, interrogation de page toutes les 15 secondes, limites de 100 candidats et 384 Mio par passage, 256 Mio par fichier, trois tentatives, accès et visibilité, plafond de groupes et libellés exacts de vide/erreur. Sources et tests locaux uniquement ; ni planification ni lectures d’objets en production testées.",
  "related": [
    "hc-review-duplicates",
    "hc-restore-deleted"
  ],
  "keywords": [
    "lancement d’analyse des doublons",
    "nettoyage des fichiers en doublon",
    "aide dosya",
    "stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "4171217d0406f061c47534097cd47b6035fb19f1f42443ddac730e1c5ce46eea"
}
---
dosya trouve les doublons exacts en arrière-plan. Ouvrir **Doublons** ne lance pas d’analyse à la demande ; la page web actuelle n’a pas de bouton **Run scan**. Le réglage doit être activé via l’API des paramètres de l’espace de travail, par une session dont le rôle dispose des autorisations **Accéder aux paramètres** et **Modifier la recherche de doublons**, ou par un opérateur. Aucun client livré ne propose ce réglage.

<figure class="help-screenshot"><a href="/screenshots/duplicates-run-scan-help-workflow-2026-10-14.webp"><img src="/screenshots/duplicates-run-scan-help-workflow-2026-10-14.webp" alt="Carte en quatre étapes de l’analyse des doublons : activation par espace de travail, hachage planifié, compteur et groupes de contenu identique dans dosya." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Après activation, dosya met les fichiers admissibles en file, calcule les empreintes par lots planifiés et actualise Doublons tant qu’il reste du travail. <a href="/screenshots/duplicates-run-scan-help-workflow-2026-10-14.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Étapes

1. Confirmez l’activation de l’analyse des doublons avec l’administrateur, puis ouvrez **Doublons** dans l’espace de travail voulu. Votre rôle doit avoir l’autorisation **Accéder aux fichiers**, sinon l’API répond `You don't have access to the files page`. La page ne montre pas sa réponse `scan_enabled: false` et peut afficher **Aucun doublon trouvé** quand l’analyse est désactivée : un écran vide seul ne prouve pas l’activation.
2. Faites confirmer l’emplacement du contenu par un opérateur ou l’assistance. L’analyseur planifié lit encore les fichiers directement dans D1. Quand `data_home` vaut `do`, activer le réglage réarme la file côté objet, mais l’analyseur D1 ne la consomme pas : le hachage automatique est actuellement indisponible pour ces fichiers.
3. Cherchez la puce de progression, par exemple **24 fichiers en cours d’analyse**. Tant que le nombre en attente dépasse zéro, la page demande des résultats toutes les 15 secondes. Vous pouvez la quitter : l’analyseur suit son calendrier indépendamment pour un espace de travail en stockage D1.
4. Laissez se vider une file planifiée fonctionnelle. Le cron de production est réglé toutes les deux minutes et demande au plus 100 candidats par passage. Un passage lit au plus 384 Mio de contenu admissible ; un grand nombre de fichiers en attente exige plusieurs cycles.
5. Examinez les groupes à leur apparition. dosya compare d’abord les tailles, puis lit tous les octets uniquement pour les fichiers ayant un autre fichier de même taille. Des hachages identiques forment un groupe exact ; les noms, extensions et dossiers peuvent différer.
6. Utilisez la commande de dossier par ligne pour examiner l’emplacement. Les fichiers sont triés par création décroissante ; la première copie porte **Le plus récent**.
7. Lisez le total avant nettoyage. La réponse contient au plus les 100 groupes au plus grand total récupérable. S’il y en a davantage, la page affiche **Affichage limité aux plus grands groupes : 100 sur _N_. Nettoyez-les pour faire apparaître les suivants.** Les totaux de tête couvrent toujours tous les groupes.

<figure class="help-screenshot"><a href="/screenshots/duplicate-groups-2026-10-12.webp"><img src="/screenshots/duplicate-groups-2026-10-12.webp" alt="Doublons dosya : groupes de copies exactes, badges Le plus récent, dossiers, tailles par groupe et totaux d’octets récupérables." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Chaque résultat regroupe des fichiers identiques octet par octet et montre le dossier et l’ordre de création pour choisir la copie à garder. <a href="/screenshots/duplicate-groups-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

Les fichiers de plus de 268 435 456 octets (256 Mio) sont marqués trop grands et ne sont pas hachés par cette version. Le hachage d’un fichier est tenté au plus trois fois en cas d’échec. **Aucun doublon trouvé** signifie donc qu’aucun groupe exact n’est actuellement connu parmi les fichiers admissibles visibles ; cela ne prouve pas que les fichiers trop grands ou en échec répété diffèrent.

Pour un espace de travail `data_home = do`, un compteur qui ne baisse pas concorde avec cette limite connue. Des hachages existants peuvent encore produire des groupes, mais davantage de cycles cron ne hacheront pas les lignes en file de l’objet ; contactez l’assistance tant que le produit n’a pas d’analyseur tenant compte des dépôts.

Les résultats respectent aussi le périmètre du lecteur. Un membre limité à un dossier ne voit que sa sous-arborescence. Les fichiers masqués sont retirés avant regroupement : une copie masquée n’apparaît pas et ne laisse pas un faux groupe d’un fichier. Les membres avec **Masquer les fichiers** voient le contenu masqué selon la règle de visibilité privilégiée.

Si le chargement échoue, la page affiche **Impossible de charger les doublons** avec **Réessayer**. **Analyse de vos fichiers** signifie qu’il reste du travail admissible. Une fois le compteur à zéro, l’état vide stabilisé affiche **Aucun doublon trouvé** et **Chaque fichier de cet espace de travail est unique. Les nouvelles importations sont vérifiées automatiquement.**

## Résultat attendu

Dans un espace de travail D1 avec analyse activée, les fichiers admissibles sont traités automatiquement, le compteur baisse au fil des passages et les groupes exacts apparaissent sans modifier le contenu. Un espace de travail `data_home = do` n’obtiendra pas ce résultat avec l’analyseur actuel. Le hachage est en lecture seule ; la suppression exige de choisir séparément des copies et de confirmer leur mise à la corbeille.

## Guides associés

- [Examiner les doublons exacts](/files/review-duplicates)
- [Restaurer des fichiers supprimés](/files/restore-deleted)
