---
{
  "articleId": "hc-desktop-duplicates-review",
  "locale": "fr",
  "revision": 1,
  "title": "Examiner les doublons dans l’application de bureau",
  "summary": "Examinez les groupes de doublons selon le chemin, l’ancienneté, le nombre de copies et le volume récupérable avant de choisir, dans chaque espace de travail, les fichiers cloud à conserver.",
  "category": "desktop",
  "articleSlug": "desktop-duplicates-review",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Regroupement et visibilité des doublons vérifiés dans `apps/desktop/src/renderer/pages/DuplicatesPage.tsx`, `renderer/lib/duplicates.ts` et l’API `duplicates.ts`/`lib/duplicates/group.ts` le 14/10/2026. L’état de l’analyse en production n’a pas été échantillonné.",
  "related": [
    "hc-file-map",
    "hc-review-duplicates"
  ],
  "keywords": [
    "examen des doublons sur ordinateur",
    "Carte, doublons et médias sur le bureau",
    "Aide Dosya",
    "stockage cloud sur ordinateur"
  ],
  "sourceRevision": 5,
  "sourceHash": "cafb083de791f234c616ad05bfb1dd972889415cc5767b13c622c29b290ffa1b"
}
---
Ouvrez **Doublons** pour examiner les fichiers actifs ayant le même hachage de contenu. Le regroupement compare le contenu, et non le nom. Un groupe peut contenir des fichiers de noms différents, tandis que les fichiers de même nom mais aux octets différents restent séparés.

<figure class="help-screenshot">
  <a href="/screenshots/desktop-duplicates-review-help-workflow-2026-10-14.webp"><img src="/screenshots/desktop-duplicates-review-help-workflow-2026-10-14.webp" alt="Processus d’examen des doublons : groupes au contenu identique, chemins de dossiers, indication de la copie la plus récente et octets récupérables." width="1200" height="675" loading="lazy" decoding="async" /></a>
  <figcaption>Examinez chaque groupe au contenu identique et ouvrez les liens vers ses dossiers avant de décider quelle copie conserver. <a href="/screenshots/desktop-duplicates-review-help-workflow-2026-10-14.webp">Ouvrir la capture en taille réelle</a>.</figcaption>
</figure>

## Avant de commencer

- Sélectionnez le bon espace de travail. Les résultats restent séparés entre espaces de travail.
- L’accès aux pages de fichiers est requis. Les membres limités à un dossier ne voient que les doublons de leur sous-arborescence autorisée. Les éléments masqués non consultables sont exclus avant le regroupement.
- Attendez que l’indicateur d’analyse se stabilise avant de conclure à l’absence de doublons. Le calcul des hachages lit le contenu des fichiers et s’effectue de manière asynchrone.
- Tenez compte du contexte métier, juridique ou lié au processus. Des fichiers ayant des octets identiques peuvent néanmoins avoir des usages différents selon leur chemin.

## Étapes

1. Choisissez **Doublons** dans le menu de navigation de l’application de bureau. Le sous-titre indique **Fichiers identiques par leur contenu, et non par leur nom.**
2. Si la bannière affiche **Still scanning N files. This list will fill in as it goes.**, laissez la page ouverte. L’application de bureau actualise la page toutes les **15 secondes** tant que des candidats restent en attente.
3. Lisez le récapitulatif : **N duplicate groups · X reclaimable**. Le total récupérable est l’espace libérable en conservant une copie par groupe de contenu identique. Les groupes sont classés par volume récupérable décroissant, et la page affiche au plus **100 groupes**, même si les totaux du récapitulatif couvrent l’ensemble des résultats.
4. Dans chaque carte, comparez le nombre de copies et les octets récupérables. Les copies sont classées de la plus récente à la plus ancienne ; la première porte le badge **Le plus récent**. Ce badge se fonde sur la date de création ; il ne garantit ni que la copie est la bonne ni que son dossier est à privilégier.
5. Sélectionnez l’un des chemins de dossier affichés, comme **Racine de l’espace de travail**, pour ouvrir le fichier dans le panneau de détails Fichiers. Vérifiez le nom, l’importateur, le chemin et l’usage prévu avant de cocher sa case.
6. Si nécessaire, choisissez **Sélectionner tout sauf le plus récent**. Cela sélectionne toutes les copies autres que l’entrée la plus récente dans chaque groupe affiché. Examinez chaque ligne sélectionnée ; utilisez **Effacer** pour annuler la sélection sans modifier les fichiers.

<figure class="help-screenshot">
  <a href="/screenshots/desktop-app-overview-2026-10-13.webp"><img src="/screenshots/desktop-app-overview-2026-10-13.webp" alt="Interface de bureau Dosya utilisée pour accéder à la page Doublons de l’espace de travail actif et examiner les emplacements des fichiers." width="1200" height="630" loading="lazy" decoding="async" /></a>
  <figcaption>Confirmez l’espace de travail actif dans l’interface de bureau, car les groupes de doublons sont limités aux fichiers visibles du membre dans cet espace. <a href="/screenshots/desktop-app-overview-2026-10-13.webp">Ouvrir la capture en taille réelle</a>.</figcaption>
</figure>

Les fichiers de plus de **256 Mio** sont marqués comme trop volumineux par l’analyseur de hachage actuel et ne sont pas hachés dans cette version. Le hachage n’est plus réessayé après **3 tentatives**. Ces limites peuvent expliquer pourquoi des fichiers que vous pensez identiques n’apparaissent pas ensemble.

## Résultat attendu

Chaque carte visible contient au moins deux fichiers actifs ayant le même hachage de contenu, leurs dossiers, leur âge et le volume récupérable calculé. Votre sélection ne contient que des copies que vous avez examinées vous-même. Aucun fichier n’est modifié tant que vous n’utilisez pas **Supprimer** et ne confirmez pas la boîte de dialogue de la corbeille.

Un état **Pas de doublons** signifie qu’aucun groupe de contenu identique n’est actuellement affiché dans le périmètre visible par ce membre. L’analyse des doublons s’active à la demande pour chaque espace de travail, mais la page actuelle de l’application de bureau n’affiche pas l’indicateur d’API `scan_enabled` ; une analyse désactivée peut donc ressembler à un résultat vide. Si l’analyse est en attente, désactivée, a épuisé ses tentatives ou a ignoré un fichier dépassant la limite de hachage, ne considérez pas l’état vide comme la preuve que chaque objet stocké a été comparé.

## Résolution des problèmes

La page indique « Couldn't check for duplicates. » Sélectionnez **Réessayer**. Vérifiez que l’espace de travail existe encore, que votre session est active et que votre rôle a accès aux fichiers.

**Une copie masquée est absente.** L’API applique les mêmes règles de visibilité des éléments masqués que la page Fichiers avant le regroupement. Demandez à un administrateur autorisé de l’espace de travail de l’examiner ; la page des doublons ne divulgue pas les chemins masqués.

**L’option Select all but newest a conservé la mauvaise copie.** Choisissez **Effacer**, puis sélectionnez les lignes individuellement. Le repère du plus récent repose sur `created_at` ; l’ID départage les égalités de façon stable.

**Le récapitulatif dépasse le contenu affiché.** Seuls les 100 premiers groupes sont renvoyés, classés selon les octets récupérables. Nettoyez les groupes examinés, puis actualisez pour afficher les résultats suivants.

## Guides associés

- [Examiner les doublons exacts](/files/review-duplicates)
- [Restaurer les fichiers supprimés](/files/restore-deleted)
