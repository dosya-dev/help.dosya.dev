---
{
  "articleId": "hc-mobile-duplicates-review",
  "locale": "fr",
  "revision": 1,
  "title": "Examiner les doublons exacts sur mobile",
  "summary": "Examinez les fichiers au contenu identique sur mobile, gardez le plus récent, comprenez la limite de 100 groupes affichés et mettez les doublons choisis à la corbeille sans risque.",
  "category": "files",
  "articleSlug": "mobile-duplicates-review",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Sources vérifiées localement le 2026-10-14 : apps/mobile/app/duplicates.tsx, apps/mobile/src/duplicates/api.ts, apps/mobile/src/duplicates/select.ts, apps/api/src/pages/api/duplicates.ts. Comportement en production non testé ; révision en attente de publication.",
  "related": [
    "hc-mobile-browse",
    "hc-review-duplicates"
  ],
  "keywords": [
    "examiner les doublons mobiles",
    "outils de fichiers mobiles",
    "aide dosya",
    "stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "78c5c53291850bc667ebb501650193dfe524d3e53b542e54593bbeb6f2111771"
}
---
**Doublons** regroupe les fichiers par hachage du contenu. Des noms identiques seuls ne créent aucun groupe. L’écran ne concerne que l’espace de travail actif et peut afficher une liste partielle tant que le hachage continue.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-duplicates-review-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-duplicates-review-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-duplicates-review-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-duplicates-review-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-duplicates-review-help-workflow-2026-10-14.webp" alt="Processus de doublons : groupes par hachage, badges du plus récent et chemins de dossiers, Tout sauf le plus récent, avertissement sans copie restante et Mettre à la corbeille." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Processus de doublons : attendez le hachage, examinez chaque groupe au contenu identique, gardez la copie la plus récente ou sélectionnez manuellement, vérifiez les octets récupérables, puis mettez les fichiers choisis à la corbeille. <a class="workflow-map-full" href="/screenshots/mobile-duplicates-review-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-duplicates-review-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-duplicates-review-help-workflow-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

Dans chaque groupe, les fichiers vont du plus récent au plus ancien. Le premier porte **Le plus récent**. Chaque ligne indique son chemin de dossier ou **Racine de l’espace**.

## Étapes

1. Vérifiez l’espace de travail dans l’en-tête, puis ouvrez **Paramètres** → **Doublons**.
2. Si **Analyse en cours pour _N_ fichiers. La liste se complétera au fur et à mesure.** apparaît, attendez le cycle de 15 secondes et laissez le hachage continuer.
3. Ouvrez chaque groupe visible et comparez le nom, le nombre de copies, les octets récupérables, les chemins de dossiers et la mention **Le plus récent**.
4. Sélectionnez des copies, ou utilisez **Tout sauf le plus récent** pour les anciennes copies de chaque groupe visible.
5. Vérifiez le nombre de fichiers sélectionnés et leur taille en octets. Si toutes les copies d’un groupe le sont, lisez l’avertissement qu’aucune copie ne restera.
6. Choisissez **Corbeille**, confirmez **Mettre à la corbeille**, puis vérifiez la notification et la liste de fichiers actualisée.

### Limites d’affichage et de suppression

Le serveur renvoie les 100 plus gros groupes et indique le vrai total. S’il y en a davantage, l’écran affiche **Voici les 100 groupes les plus volumineux sur _N_. Nettoyez-les pour faire remonter les autres.**

La suppression est envoyée par lots de 500 identifiants. Les fichiers vont à la corbeille sans effacement immédiat. **_N_ éléments déplacés vers la corbeille** n’apparaît qu’après tous les lots. La route actuelle ne peut pas produire de décompte en cas de réussite partielle.

Si un lot ultérieur échoue, dosya affiche l’erreur de requête, ou **Impossible de déplacer ces éléments vers la corbeille.** sans message précis, puis actualise les doublons : des lots précédents ont pu déplacer des fichiers. Vérifiez ce qui reste avant de répéter toute la sélection. **Impossible de rechercher les doublons.** propose **Réessayer** et se distingue de **Pas de doublons / Rien dans cet espace de travail n’est stocké deux fois.** L’API renvoie aussi `scan_enabled: false` si l’analyse de doublons est désactivée, mais le client mobile publié ignore ce champ. Il affiche donc le même état **Pas de doublons** pour une analyse active sans doublons et un espace jamais analysé. Vérifiez le paramètre d’analyse de doublons de l’espace de travail hors de cet écran avant de conclure à leur absence.

## Résultat attendu

Seuls les fichiers dont les identifiants ont été confirmés vont à la corbeille, les octets choisis deviennent récupérables et la liste de doublons s’actualise. **Tout sauf le plus récent** garde au moins une copie. Une sélection manuelle de toutes les copies n’est autorisée qu’après avertissement explicite.

## Guides associés

- [Parcourir les fichiers sur mobile](/files/mobile-browse-files)
- [Examiner les doublons](/files/review-duplicates)
