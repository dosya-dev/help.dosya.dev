---
{
  "articleId": "hc-web-command-search",
  "locale": "fr",
  "revision": 1,
  "title": "Rechercher dans dosya avec Command-K ou Ctrl-K",
  "summary": "Ouvrez la recherche globale au clavier, trouvez des fichiers, des paramètres, des intégrations et de l’aide, puis choisissez le bon groupe de résultats en gardant le contexte d’espace de travail.",
  "category": "files",
  "articleSlug": "search-with-command-k",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérifié dans apps/web/src/components/layout/global-search.tsx et ses tests actuels le 2026-10-15 : raccourcis, requêtes de fichiers dès deux caractères, limites de résultats, clavier, réinitialisation d’espace, éléments récents et liens d’aide. Aucune recherche n’a été envoyée en production.",
  "related": [
    "hc-search-files",
    "hc-search-exact-file-name",
    "hc-navigate-web-app",
    "hc-image-editor"
  ],
  "keywords": [
    "recherche Command K",
    "recherche Ctrl K",
    "recherche globale dosya",
    "rechercher des fichiers cloud",
    "trouver les paramètres",
    "recherche du centre d’aide"
  ],
  "sourceRevision": 1,
  "sourceHash": "8cb89d908cbeefd66c66894c07d8836be8d74c1e4b2ea5a1912e7511718ce973"
}
---
Le grand champ d’en-tête **Rechercher des fichiers, paramètres, intégrations ou de l’aide** est la recherche globale dosya. Appuyez sur **Command-K** sous macOS ou **Ctrl-K** sous Windows et Linux pour lui donner le focus. Utilisez `/` hors d’un autre champ pour ouvrir le même champ.

La recherche globale combine destinations, intégrations, articles d’aide et fichiers ou dossiers de l’espace actif. Elle diffère de la petite commande **Rechercher des fichiers…** de la page Fichiers, qui limite la vue courante de cette page.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/web-command-search-workflow-map-2026-10-15.webp" data-light-href="/screenshots/web-command-search-workflow-map-2026-10-15.webp" data-dark-href="/screenshots/web-command-search-workflow-map-2026-10-15-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/web-command-search-workflow-map-2026-10-15-dark.webp" type="image/webp" /><img src="/screenshots/web-command-search-workflow-map-2026-10-15.webp" alt="Processus de recherche globale au clavier : raccourci, requête, résultats regroupés et vérification de la destination finale." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Ouvrez la recherche d’en-tête au clavier, distinguez le groupe de résultats et vérifiez l’espace actif avant d’ouvrir un fichier. <a class="workflow-map-full" href="/screenshots/web-command-search-workflow-map-2026-10-15.webp" data-light-href="/screenshots/web-command-search-workflow-map-2026-10-15.webp" data-dark-href="/screenshots/web-command-search-workflow-map-2026-10-15-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Étapes : recherchez au clavier

1. Vérifiez l’espace de travail actif pour un fichier ou dossier, car les résultats de fichiers en proviennent.
2. Appuyez sur **Command-K** ou **Ctrl-K** ; utilisez `/` seulement si le focus est hors d’un champ ou d’un éditeur de texte enrichi.
3. Saisissez au moins **deux caractères** pour déclencher la requête différée de fichiers et dossiers ; dosya attend 250 millisecondes après la dernière frappe.
4. Lisez les groupes : **Fichiers et dossiers**, **Aller à**, **Intégrations** et **Aide**. Une destination très pertinente peut apparaître en tête, déjà sélectionnée.
5. Utilisez Flèche bas ou Flèche haut puis Entrée, ou choisissez une ligne au pointeur. Choisissez **Voir tout** à côté de Fichiers ou Aide si la liste courte ne suffit pas.
6. Vérifiez la destination, l’espace, le dossier ou l’adresse du centre d’aide après la navigation ; **Escape** ferme la liste sans ouvrir de résultat.

## Fonctionnement des résultats

La liste courte montre au plus cinq fichiers et trois dossiers correspondants. **Voir tout** près de Fichiers ouvre la recherche complète avec la même requête. Les articles d’aide ouvrent help.dosya.dev dans un onglet séparé ; **Voir tout** près d’Aide ouvre toute la liste correspondante du centre d’aide.

Sans requête, le champ montre les destinations récentes hors aide de l’utilisateur connecté dans l’espace actif. Choisir un fichier, dossier, paramètre ou une intégration l’enregistre comme élément récent. Les articles d’aide n’y sont pas ajoutés.

Sans ligne sélectionnée, Entrée ouvre `/search` avec la requête. Si un résultat très pertinent est présélectionné, Entrée l’ouvre à la place. Les flèches passent de la dernière ligne à la première et inversement.

Changer d’espace de travail efface la requête, ferme le menu, retire les anciens fichiers et invalide la requête en cours. Une réponse tardive de l’ancien espace ne peut donc pas apparaître sous le nouveau.

## Résultat attendu

Le raccourci donne le focus à la recherche globale, la liste sépare les résultats par fonction et le résultat choisi s’ouvre dans le bon espace ou dans l’onglet externe d’aide.

## Dépannage

**Aucun fichier n’apparaît avec un caractère.** Continuez jusqu’à deux caractères. Les destinations statiques peuvent apparaître plus tôt, mais l’API de fichiers n’est pas appelée sous ce seuil.

**Le raccourci n’ouvre pas la recherche pendant l’édition.** Command-K et Ctrl-K sont laissés au champ de texte enrichi pour sa commande de lien. Cliquez hors de l’éditeur ou directement dans le champ d’en-tête.

**Le message indique « Impossible de rechercher des fichiers ».** Les paramètres, les intégrations et l’aide chargée localement peuvent rester visibles. Vérifiez la connexion, réessayez, puis utilisez la recherche complète de Fichiers si la requête de l’espace échoue encore.

**Un fichier connu manque.** Vérifiez d’abord l’espace. Les résultats globaux respectent les règles d’appartenance et de visibilité ; ils ne combinent pas les contenus privés de tous les espaces.

**Entrée a ouvert une page plutôt que la recherche complète.** Un résultat pertinent était présélectionné. Appuyez sur Flèche bas pour changer de ligne, cliquez sur **Voir tout** ou précisez la requête.

## Guides associés

- [Rechercher les fichiers dans le bon espace](/files/search-files)
- [Rechercher un nom de fichier exact](/files/search-exact-file-name)
- [Se repérer dans l’application web](/account/navigate-web-app)
- [Modifier une image dans l’application web](/files/edit-image)
