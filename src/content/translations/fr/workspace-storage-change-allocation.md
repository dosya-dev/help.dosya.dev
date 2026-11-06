---
{
  "articleId": "hc-workspace-storage-change-allocation",
  "locale": "fr",
  "revision": 1,
  "title": "Modifier sans risque le stockage attribué à un espace de travail",
  "summary": "Modifiez le plafond de stockage de l’espace de travail en Go entiers sans dépasser le droit du propriétaire, comprenez le dépassement et vérifiez la limite enregistrée sans supprimer de fichiers.",
  "category": "workspaces",
  "articleSlug": "workspace-storage-change-allocation",
  "status": "published",
  "lastReviewed": "2026-10-29",
  "verification": "Vérification locale le 14/10/2026 à partir de apps/web/src/pages/settings.tsx, apps/api/src/pages/api/workspaces/[id]/settings.ts, apps/api/src/lib/workspace.ts, apps/api/src/lib/storage-allowance/revoke.ts et packages/test-harness/tests/workspaces.int.test.ts. Aucun plafond de production modifié.",
  "related": [
    "hc-workspace-storage-allocation",
    "hc-storage-usage"
  ],
  "keywords": [
    "modifier le stockage attribué à un espace de travail",
    "contrôles du stockage d’espace de travail",
    "aide dosya",
    "stockage cloud en équipe"
  ],
  "sourceRevision": 5,
  "sourceHash": "968d2c945914f1899ba8d84dc83f7105be36e51aebdd5920efb36242c4d9570e"
}
---
**Plafond total de stockage de l’espace de travail** impose un plafond strict aux nouveaux ajouts d’octets. Le baisser sous l’usage actuel bloque les importations suivantes, sans supprimer le contenu existant.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/workspace-storage-change-allocation-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-storage-change-allocation-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-storage-change-allocation-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/workspace-storage-change-allocation-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/workspace-storage-change-allocation-help-workflow-2026-10-14.webp" alt="Plafond d’espace de travail en quatre étapes : Plafonds, Go restant à attribuer, confirmation Plafond actualisé et importation jetable à la nouvelle limite." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Enregistrez un plafond en Go entiers compatible avec la réserve partagée du propriétaire ou une valeur vide, puis vérifiez le réglage conservé et son effet sur l’importation. <a class="workflow-map-full" href="/screenshots/workspace-storage-change-allocation-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-storage-change-allocation-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-storage-change-allocation-help-workflow-2026-10-14-dark.webp">Voir la capture en taille réelle</a>.</figcaption></figure>

## Avant de commencer

- Il faut **Accéder aux paramètres** et **Modifier le plafond total de stockage de l’espace de travail**.
- Examinez l’usage de l’espace de travail, le droit du propriétaire et chaque plafond explicite de ses espaces.
- Vider le champ supprime seulement ce plafond propre à l’espace. Ceux du compte et de chaque membre restent applicables.

## Étapes

1. Ouvrez **Paramètres de l’espace → Plafonds** et repérez **Plafond total de stockage de l’espace de travail**.
2. Notez l’usage actuel, le plafond enregistré et l’indicateur **Reste à attribuer : … Go**.
3. Choisissez un entier d’au moins 1 Go ou laissez vide pour lever cette limite.
4. Enregistrez la ligne et attendez **Plafond actualisé — Le plafond a été enregistré.**
5. Rechargez Paramètres et vérifiez la valeur conservée ainsi que tout avertissement d’usage déjà supérieur.
6. Testez la nouvelle limite avec une petite importation jetable, sans chercher à remplir tout le stockage restant.

<figure class="help-screenshot"><a href="/screenshots/storage-breakdown-2026-10-12.webp"><img src="/screenshots/storage-breakdown-2026-10-12.webp" alt="Illustration du changement de stockage attribué à un espace de travail : détail dosya de la capacité utilisée et disponible." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>Illustration du changement de stockage attribué à un espace de travail : détail dosya de la capacité utilisée et disponible. <a href="/screenshots/storage-breakdown-2026-10-12.webp">Voir la capture en taille réelle</a>.</figcaption></figure>

## Règles et effets de l’attribution

La somme des plafonds explicites des espaces du propriétaire ne peut dépasser le droit effectif du compte. Modifier un plafond réintègre son ancienne capacité avant de vérifier le remplacement. Les valeurs sont arrondies en Go entiers, sans dépasser la réserve de stockage du forfait.

Un plafond abaissé peut révoquer une réservation temporaire de stockage en cours qui ne tient plus. Un administrateur autorisé peut annuler le changement, mais les importations refusées pendant le dépassement ne reprennent pas automatiquement.

## Résultat attendu

La valeur en Go entiers réapparaît après rechargement. Les fichiers existants restent intacts. Les nouveaux ajouts d’octets sont autorisés ou refusés selon la plus faible capacité entre espace de travail et compte.

## Dépannage

**All … GB of your plan is already allocated to workspace limits.** Réduisez un autre plafond en Go ou augmentez le droit de stockage.

**You can allocate at most … GB more.** Ne dépassez pas le reste affiché en Go.

**Les nouvelles importations sont bloquées jusqu’à ce que le stockage utilisé repasse sous ce plafond.** Purgez assez de contenu de la corbeille ou relevez le plafond. Y placer des éléments ne suffit pas.

## Guides connexes

- [Examiner le stockage attribué](/workspaces/storage-allocation)
- [Comprendre le stockage utilisé](/uploading/storage-usage)
