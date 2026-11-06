---
{
  "articleId": "hc-cloud-import-verify-hierarchy",
  "locale": "fr",
  "revision": 1,
  "title": "Vérifiez la hiérarchie des dossiers importés",
  "summary": "Vérifiez que les racines et les dossiers imbriqués conservent la hiérarchie du fournisseur, en tenant compte des éléments renommés, fusionnés, exportés, ignorés ou en échec.",
  "category": "integrations",
  "articleSlug": "cloud-import-verify-hierarchy",
  "status": "published",
  "lastReviewed": "2026-10-29",
  "verification": "Revue locale des sources le 14/10/2026 : apps/web/src/components/cloud-import/provider-picker-dialog.tsx, apps/api/src/pages/api/cloud/imports/index.ts, apps/api/src/lib/cloud-import/discover.ts, apps/api/src/lib/cloud-import/discover-d1.ts, apps/api/src/lib/cloud-import/transfer.ts et apps/web/src/components/file-detail-panel.tsx. Aucun compte fournisseur de production utilisé.",
  "related": [
    "hc-cloud-import-progress",
    "hc-cloud-import-verify-folders"
  ],
  "keywords": [
    "vérification de hiérarchie d’importation cloud",
    "conservation de la structure des dossiers cloud",
    "importation de dossiers Google Drive",
    "migration de stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "f42b96f17f2ba06b20f71f8c9e33110a8bd25285189fc0cfd13b7912c1aa8269"
}
---
Si vous choisissez un dossier chez le fournisseur, l’importateur l’importe comme racine réelle sous la destination dosya, puis parcourt ses descendants. Vous n’avez pas à développer chaque niveau avant de le cocher. Un fichier choisi séparément arrive directement à destination.

<figure class="help-screenshot"><a href="/screenshots/cloud-import-verify-hierarchy-help-workflow-2026-10-14.webp"><img src="/screenshots/cloud-import-verify-hierarchy-help-workflow-2026-10-14.webp" alt="Vérification de hiérarchie : deux racines fournisseur et leurs dossiers imbriqués comparés à l’arborescence Fichiers dosya." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Suivez chaque racine choisie sur au moins une branche profonde et distinguez l’imbrication conservée des changements de nom ou de format voulus. <a href="/screenshots/cloud-import-verify-hierarchy-help-workflow-2026-10-14.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Avant de commencer

Notez un petit inventaire source : nom de chaque racine choisie, chemin imbriqué représentatif et nom d’un fichier terminal. Si possible, incluez deux racines ayant un dossier enfant de même nom, pour prouver que ces branches restent séparées par leurs parents.

Attendez **Importation terminée** ou notez les totaux **En erreur** et **Éléments ignorés**. Annuler ou fermer après une progression partielle ne retire pas les fichiers livrés. Une tâche partiellement terminée ne prouve donc pas la hiérarchie complète.

## Étapes

1. Ouvrez **Fichiers** dans l’espace de travail actif au lancement. Les fenêtres d’intégration actuelles envoient vers sa racine.
2. Retrouvez chaque dossier fournisseur coché au premier niveau. Un dossier actif de même nom peut être réutilisé : confirmez la branche par ses descendants. Un fichier coché directement doit être à côté de ces racines, à la racine de l’espace de travail.
3. Ouvrez chaque racine importée et suivez le chemin de votre inventaire, niveau par niveau. Comparez le parent à chaque étape, pas seulement le nom du fichier terminal.
4. Pour deux racines ayant un enfant tel que `2026`, vérifiez que chacun reste sous son propre parent importé. L’importateur associe les dossiers par identité fournisseur et parent local : les arbres frères ne doivent pas fusionner entre racines.
5. En cas de doute sur la provenance, ouvrez les détails du fichier livré. **Client** et **Compte** identifient le fournisseur et le compte connecté utilisés.
6. Comparez le nombre d’éléments manquants aux nombres **En erreur** et **Éléments ignorés** de la notification finale avant une nouvelle tâche.

<figure class="help-screenshot"><a href="/screenshots/import-google-import-result-2026-10-11.webp"><img src="/screenshots/import-google-import-result-2026-10-11.webp" alt="Dossiers Google Drive importés dans Fichiers dosya, pour vérifier les chemins parent-enfant et des fichiers en bout de branche." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>La destination dosya doit contenir chaque racine de dossier sélectionnée, puis le chemin de ses descendants découverts. <a href="/screenshots/import-google-import-result-2026-10-11.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Différences prévues

dosya normalise les noms de dossiers avant création. Les barres obliques et les antislashs deviennent des traits d’union. Les points, les traits d’union et les espaces initiaux sont retirés. Un résultat vide devient `Untitled`. Les noms sont limités à **255 caractères**. Appliquez ces règles de comparaison avant de considérer un nom normalisé comme une perte.

Si un dossier actif de même nom existe sous le même parent, l’importateur le réutilise. Le nouveau contenu peut donc fusionner avec un dossier préexistant à destination. Ce n’est pas un nouvel instantané isolé : inspectez le contenu existant avant d’importer dans un espace de travail rempli.

Les documents natifs sont exportés au format indiqué près de l’entrée, tel que PDF ou Microsoft Office. Les descendants incompatibles sont ignorés. Si un fichier de même nom occupe déjà le dossier de destination, l’importateur ne l’écrase pas. Après l’échec des essais, le fichier est compté parmi les échecs.

## Dépannage

- Une racine manque mais des enfants sont à la racine de l’espace de travail : vérifiez si vous avez coché les fichiers plutôt que le dossier.
- Une branche s’arrête tôt : vérifiez les totaux finaux des éléments ignorés ou en échec, puis les types incompatibles ou les noms de fichiers déjà présents à destination.
- Le contenu apparaît dans un ancien dossier de même nom : la recherche ou création réutilise volontairement un dossier actif correspondant sous ce parent.
- Un dossier source a changé après sélection : la tâche parcourt l’état du fournisseur pendant son exécution. Utilisez l’inventaire et une nouvelle importation maîtrisée pour les changements ultérieurs.

## Résultat attendu

Chaque dossier choisi correspond à sa racine dosya nommée, éventuellement un dossier actif réutilisé. Les descendants compatibles gardent leurs relations parent-enfant. Chaque exception s’explique par normalisation, réutilisation, conversion, omission ou échec.

## Guides associés

- [Suivez la progression d’importation](/integrations/import-progress)
- [Vérifiez la structure des dossiers](/integrations/cloud-import-verify-folders)