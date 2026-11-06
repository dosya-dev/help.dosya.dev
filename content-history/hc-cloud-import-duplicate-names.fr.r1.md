---
{
  "articleId": "hc-cloud-import-duplicate-names",
  "locale": "fr",
  "revision": 1,
  "title": "Gérez les noms en doublon lors d’une importation cloud",
  "summary": "Anticipez la fusion de dossiers et les conflits de noms de fichiers à l’importation cloud. Faites un test maîtrisé et ne supprimez aucune source avant vérification attentive.",
  "category": "integrations",
  "articleSlug": "cloud-import-duplicate-names",
  "status": "published",
  "lastReviewed": "2026-10-29",
  "verification": "Revue locale des sources le 14/10/2026 : apps/api/src/lib/cloud-import/discover-d1.ts, apps/api/src/lib/cloud-import/transfer.ts, apps/web/src/lib/cloud-import-toasts.ts, apps/api/src/lib/cloud-import/transfer.repo.unit.test.ts. Le comportement en production du guide « Gérez les noms en doublon lors d’une importation cloud » n’a pas été testé. Cette révision attend sa publication.",
  "related": [
    "hc-cloud-import-connect",
    "hc-cloud-import-progress"
  ],
  "keywords": [
    "noms en doublon d’importation cloud",
    "opérations d’importation cloud",
    "aide dosya",
    "intégration au stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "68af0b8b5d034b7917f16248c1777e82b41c6d41154cd51ea0ece5d45e98493e"
}
---
Les importations cloud n’appliquent pas de renommage universel pour « garder les deux ». Un dossier actif de même nom est réutilisé. Un nom de fichier déjà occupé à destination fait échouer l’élément entrant, sans remplacer ni renommer le fichier existant.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cloud-import-duplicate-names-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cloud-import-duplicate-names-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cloud-import-duplicate-names-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cloud-import-duplicate-names-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/cloud-import-duplicate-names-help-workflow-2026-10-14.webp" alt="Processus en quatre étapes : choisir un dossier fournisseur contenant un nom déjà utilisé dans dosya, noter les deux fichiers et comparer la taille ou le contenu avant importation, lire le nombre final d’échecs pour ce nom en doublon, puis ouvrir le fichier dosya existant pour confirmer qu’il est inchangé." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Le schéma commence par « Choisir un dossier fournisseur contenant un nom déjà utilisé dans dosya » et se termine par « Ouvrir le fichier dosya existant pour confirmer que l’importation ne l’a pas modifié ». <a class="workflow-map-full" href="/screenshots/cloud-import-duplicate-names-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cloud-import-duplicate-names-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cloud-import-duplicate-names-help-workflow-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Étapes

1. Chez le fournisseur, choisissez un petit dossier contenant un nom de fichier déjà présent à la racine de l’espace de travail dosya ou dans le dossier de destination correspondant.
2. Notez la taille ou le contenu des deux versions avant l’importation. Des noms identiques ne disent pas quel fichier est déjà dans dosya.
3. Choisissez ce dossier test au nom de fichier en doublon, confirmez le libellé de racine d’importation et lancez la tâche.
4. Suivez la notification finale. Un nom en doublon augmente le nombre d’échecs, même si d’autres éléments réussissent.
5. Ouvrez le dossier dosya réutilisé et comparez le fichier existant à vos notes initiales. Il doit rester inchangé.
6. Si les deux fichiers doivent coexister dans ce dossier dosya, renommez volontairement l’un des deux fichiers avant une seconde importation limitée aux manquants.

La découverte cherche un dossier actif de même nom sous le même parent et y associe la sous-arborescence distante. L’insertion de fichiers applique l’unicité des noms à destination. Une ligne en conflit fait échouer l’élément après libération de la réservation de stockage. Le moteur d’importation cloud ne crée aucun suffixe `(2)` automatique.

## Résultat attendu

Le contenu existant reste intact. Les enfants sans conflit sont importés dans le dossier créé ou réutilisé et le fichier en doublon compte comme échec. Après un renommage volontaire, une nouvelle importation peut créer une ligne distincte sans écraser aucune version.

## Guides associés

- [Connectez un compte cloud](/integrations/connect-cloud-account)
- [Suivez une importation](/integrations/import-progress)