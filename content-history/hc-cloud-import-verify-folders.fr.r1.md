---
{
  "articleId": "hc-cloud-import-verify-folders",
  "locale": "fr",
  "revision": 1,
  "title": "Vérifiez la structure des dossiers importés",
  "summary": "Validez la hiérarchie importée en comparant source et dosya : noms fusionnés, objets ignorés, conversions et nombres finaux de la tâche.",
  "category": "integrations",
  "articleSlug": "cloud-import-verify-folders",
  "status": "published",
  "lastReviewed": "2026-10-29",
  "verification": "Revue locale des sources le 14/10/2026 : apps/api/src/lib/cloud-import/discover.ts, apps/api/src/lib/cloud-import/discover-d1.ts, apps/api/src/lib/cloud-import/transfer.ts, apps/web/src/lib/cloud-import-toasts.ts. Le comportement en production du guide « Vérifiez la structure des dossiers importés » n’a pas été testé. Cette révision attend sa publication.",
  "related": [
    "hc-cloud-import-connect",
    "hc-cloud-import-progress"
  ],
  "keywords": [
    "vérification des dossiers d’importation cloud",
    "opérations d’importation cloud",
    "aide dosya",
    "intégration au stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "a44337d0388b0d5c83d9b5bc8e2cdfac91da0be9c535ab52232af919d1b406ce"
}
---
Vérifiez la structure des dossiers après la notification finale, pas pendant la découverte : les totaux croissent pendant le parcours du fournisseur. Prenez plusieurs points de contrôle à différentes profondeurs plutôt qu’un seul nombre au premier niveau.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cloud-import-verify-folders-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cloud-import-verify-folders-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cloud-import-verify-folders-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cloud-import-verify-folders-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/cloud-import-verify-folders-help-workflow-2026-10-14.webp" alt="Processus en quatre étapes : noter des points de contrôle à la racine, à mi-profondeur et au plus profond des dossiers sources, conserver les totaux finaux des éléments terminés, ignorés et en échec, comparer les trois points dosya aux noms et conversions sources, puis ouvrir un fichier à chaque point pour vérifier son contenu." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Le schéma commence par « Noter des points de contrôle à la racine, à mi-profondeur et au plus profond des dossiers sources » et se termine par « Ouvrir un fichier à chaque point pour vérifier le contenu transféré ». <a class="workflow-map-full" href="/screenshots/cloud-import-verify-folders-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cloud-import-verify-folders-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cloud-import-verify-folders-help-workflow-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Étapes

1. Notez les racines sources choisies et le nombre d’enfants à la racine, dans un dossier intermédiaire et dans la branche pertinente la plus profonde.
2. Attendez **Importation terminée** ou une autre notification finale, puis conservez les nombres d’éléments terminés, ignorés et en échec.
3. Ouvrez la racine de l’espace de travail dosya actif et associez chaque dossier distant choisi au dossier de premier niveau créé ou réutilisé.
4. Suivez les trois points de contrôle importés. Comparez les noms, les éléments incompatibles ignorés et les extensions d’export des documents natifs.
5. Ouvrez au moins un fichier à chaque point et vérifiez son contenu. Un nom visible ne prouve pas l’intégrité du transfert.
6. Cherchez les collisions de noms et les règles de l’espace de travail expliquant les fichiers absents avant de déconnecter le fournisseur ou de supprimer la source.

Un dossier choisi est associé avant la découverte de ses descendants. Les dossiers actifs de même nom sous le même parent sont réutilisés. Les dates sources sont enregistrées si disponibles, mais les dossiers Dropbox n’en fournissent pas et les racines choisies directement ne transmettent pas de dates. L’interface web ne conserve pas les cartes finales en historique.

## Résultat attendu

Chaque chemin source vérifié mène au bon dossier dosya. Les fichiers compatibles s’ouvrent et les différences s’expliquent par conversion, omission, collision, annulation ou règles. Le fournisseur reste connecté jusqu’à la fin de cette comparaison.

## Guides associés

- [Connectez un compte cloud](/integrations/connect-cloud-account)
- [Suivez une importation](/integrations/import-progress)