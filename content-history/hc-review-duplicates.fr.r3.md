---
{
  "articleId": "hc-review-duplicates",
  "locale": "fr",
  "revision": 3,
  "title": "Examiner les doublons exacts avant de retirer des copies",
  "summary": "Comparez les groupes de fichiers identiques octet par octet, gardez la bonne copie, placez les copies sélectionnées à la corbeille et ne les purgez définitivement qu’après vérification.",
  "category": "files",
  "articleSlug": "review-duplicates",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Page anglaise Doublons, code source web/API actuel et tests ciblés vérifiés le 12/10/2026. Captures dans un espace de travail propriétaire local isolé, avec données contrôlées de l’API actuelle et groupes fictifs de copies exactes. Vérification du regroupement SHA-256 après filtrage de visibilité, ordre du plus récent au plus ancien, sélection sauf le plus récent, cases manuelles, calcul des octets sélectionnés, avertissement toutes copies, mise en corbeille par lots, progression, plafond d’affichage de 100 groupes et plafond d’analyse de 256 Mio. Aucune analyse ni suppression destructive en production.",
  "related": [
    "hc-permanent-delete",
    "hc-restore-deleted",
    "hc-organize-files",
    "hc-storage-usage"
  ],
  "keywords": [
    "fichiers en doublon",
    "copies exactes",
    "suppression de doublons",
    "Sélectionner tout sauf le plus récent",
    "récupération de stockage",
    "analyse des doublons",
    "mise à la corbeille",
    "garder le plus récent"
  ],
  "sourceRevision": 1,
  "sourceHash": "e838cbf45efe05d6b3980ae250502da78334582f84558e4393270d781037fd4e"
}
---
La page Doublons de dosya regroupe les fichiers dont les octets stockés ont la même empreinte cryptographique. Les noms et les dossiers peuvent différer. Des photos ressemblantes, exports redimensionnés ou documents modifiés séparément ne sont des doublons que si leurs octets sont strictement identiques.

Les copies mises à la corbeille restent récupérables, mais leurs octets comptent dans le stockage jusqu’à suppression définitive depuis la corbeille. Vérifiez la copie à garder dans chaque groupe avant l’une ou l’autre action.

## Avant de commencer

- Confirmez l’espace de travail actif. Les résultats de doublons ne mêlent pas les espaces de travail.
- Dans la recherche de l’en-tête, entrez `Doublons` et choisissez **Doublons** pour ouvrir la page.
- Attendez la fin de tout décompte **en cours d’analyse** avant de considérer les résultats complets.
- Vérifiez si une copie a un nom, un dossier, un lien de partage, des commentaires ou un historique de processus plus utiles. Des contenus identiques ne rendent pas leurs enregistrements interchangeables.
- Vérifiez que votre rôle permet l’accès à Fichiers et la suppression des copies choisies.
- Utilisez d’abord **Mettre à la corbeille**. Ne supprimez définitivement qu’après vérification de la copie gardée.

## Étapes : comparez les groupes de doublons

1. Ouvrez **Doublons** dans le bon espace de travail.
2. Lisez le nombre de groupes de doublons et le total d’octets récupérables en haut.
3. Examinez chaque carte : nombre de copies identiques, taille de chacune et octets de toutes les copies au-delà de celle à garder.
4. Comparez le nom, le dossier et la date de création de chaque fichier.
5. Ouvrez le dossier via le chemin près d’une copie pour davantage de contexte.
6. Identifiez la copie à garder. La première ligne porte **Le plus récent**, selon sa création dans dosya.

<figure class="help-screenshot">
  <a href="/screenshots/duplicate-groups-2026-10-12.webp"><img src="/screenshots/duplicate-groups-2026-10-12.webp" alt="Page Doublons de dosya : deux groupes fictifs de copies exactes, badges Le plus récent, chemins des dossiers et totaux d’octets récupérables." width="1440" height="1000" loading="lazy" decoding="async" /></a>
  <figcaption>Chaque carte contient des fichiers identiques octet par octet, avec leur emplacement et leurs dates pour choisir la copie à garder. Les noms et les données sont des exemples locaux fictifs. <a href="/screenshots/duplicate-groups-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption>
</figure>

## Étapes : choisissez les copies sans risque

1. Pour un groupe, choisissez **Sélectionner tout sauf le plus récent** dans sa carte si vous voulez garder la copie dosya la plus récente.
2. Pour tous les groupes visibles, choisissez **Sélectionner tout sauf le plus récent** en haut de page.
3. Ajustez les cases si une autre copie a le nom ou l’emplacement préféré. Laissez au moins la copie à garder décochée dans chaque groupe.
4. Vérifiez le nombre sélectionné et les lignes surlignées avant de continuer.
5. Si toutes les copies d’un groupe sont cochées, arrêtez-vous et décochez-en au moins une. La confirmation vous avertit, sans choisir la copie à garder.

## Étapes : placez les copies choisies à la corbeille

1. Choisissez **Mettre à la corbeille (_n_)**.
2. Lisez le nombre confirmé et l’estimation des octets sélectionnés.
3. Choisissez **Mettre à la corbeille**.
4. Attendez le message de fin et l’actualisation de Doublons.
5. Ouvrez la copie gardée dans son dossier et vérifiez qu’elle fonctionne.
6. Ouvrez la rubrique des fichiers supprimés dans **Fichiers** et vérifiez que seules les copies voulues y ont été placées.
7. Restaurez toute copie sélectionnée par erreur. Après vérification, supprimez définitivement les copies inutiles pour libérer réellement le stockage de l’espace de travail.

<figure class="help-screenshot">
  <a href="/screenshots/duplicate-cleanup-confirmation-2026-10-12.webp"><img src="/screenshots/duplicate-cleanup-confirmation-2026-10-12.webp" alt="Confirmation dosya pour mettre trois fichiers en doublon à la corbeille, avec un volume estimé à 55 Mo pour les fichiers sélectionnés." width="1440" height="1000" loading="lazy" decoding="async" /></a>
  <figcaption>Le dialogue confirme le nombre de copies mises à la corbeille et le volume de données sélectionné. Les fichiers restent récupérables et comptent dans le stockage jusqu’à suppression définitive. <a href="/screenshots/duplicate-cleanup-confirmation-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption>
</figure>

## Résultat attendu

Les copies choisies passent dans la corbeille ; la copie décochée reste dans son dossier d’origine. Doublons s’actualise et retire les groupes qui comptent désormais moins de deux copies actives visibles.

Le stockage de l’espace de travail n’est libéré qu’après suppression définitive des copies inutiles depuis la corbeille. Jusque-là, la corbeille offre un délai de récupération.

## Limites d’analyse des doublons et droits

- Le regroupement des doublons dépend de l’empreinte du contenu stocké, pas du nom, de l’extension, de l’apparence ou de métadonnées similaires.
- L’analyse s’active par espace de travail et s’exécute en arrière-plan. Tant qu’elle est inachevée, certains groupes peuvent temporairement manquer.
- L’analyseur actuel ne calcule pas l’empreinte d’un fichier de plus de 256 Mio. Sans empreinte complète, il ne figure pas dans les groupes : une page vide ne prouve pas que toutes les copies possibles ont été comparées.
- La page affiche au maximum les 100 plus grands groupes, avec les totaux des groupes et des octets récupérables sur tous les résultats. D’autres groupes peuvent apparaître après nettoyage.
- Le masquage et la restriction aux dossiers s’appliquent avant le regroupement. Seules les copies accessibles à votre rôle sont visibles.
- **Le plus récent** désigne l’enregistrement de copie créé le plus récemment dans dosya. Lorsque les octets sont identiques, c’est un choix pratique par défaut, pas un jugement sur le meilleur nom, dossier ou historique d’activité.
- L’estimation des octets sélectionnés compte chaque copie entière. La mettre à la corbeille ne réduit pas encore le compteur de stockage.
- Les demandes de suppression sont envoyées par lots de taille limitée. Un échec peut laisser une partie d’une grande sélection à la corbeille et laisser l’autre active ; consultez la page actualisée pour voir ce qui reste.

## Dépannage

**Doublons affiche Analyse de vos fichiers.** Laissez tourner l’analyse de l’espace de travail et revenez plus tard. La page s’actualise tant que des candidats attendent.

**Aucun doublon malgré des noms identiques.** Les noms ne suffisent pas. Les octets peuvent différer, l’analyse être désactivée ou inachevée, les fichiers dépasser son plafond actuel, ou la visibilité exclure une copie.

**Des photos similaires sont séparées ou absentes.** Redimensionner, recompresser, recadrer, modifier les métadonnées ou réexporter change les octets. La recherche de doublons vise les copies exactes, pas la ressemblance visuelle.

**J’ai choisi toutes les copies.** Décochez-en au moins une avant confirmation. Si elles ont déjà été déplacées, restaurez celle à garder depuis la corbeille avant toute suppression définitive.

**L’espace récupérable n’a pas réduit le compteur.** La corbeille conserve les fichiers, qui continuent d’occuper du stockage. Supprimez définitivement les copies inutiles vérifiées depuis la corbeille pour libérer ces octets.

**Des copies sélectionnées restent visibles.** Lisez le message de fin et actualisez. Résolvez les refus liés à la propriété, au verrou ou aux droits, puis réessayez uniquement les copies restantes.

## Questions fréquentes

### Les photos ressemblantes sont-elles des doublons ?

Uniquement si leurs octets stockés sont identiques. Des images similaires avec des exports, des métadonnées ou des retouches différents ne forment pas un groupe de copies exactes.

### Quelle copie reste après Sélectionner tout sauf le plus récent ?

La première copie de chaque groupe, la plus récente dans dosya, reste décochée. Changez les cases si un autre nom ou dossier doit être conservé.

### Mettre à la corbeille libère-t-il immédiatement les octets affichés ?

Non. La corbeille permet la récupération. Après vérification de la copie gardée, supprimez définitivement les copies inutiles depuis la corbeille.

## Guides associés

- [Supprimer définitivement et libérer du stockage](/files/permanently-delete-files)
- [Restaurer un fichier ou dossier supprimé](/files/restore-deleted)
- [Organiser les fichiers en dossiers, favoris et groupes](/files/organize-files)
- [Comprendre le stockage utilisé et les refus liés aux quotas](/uploading/storage-usage)
