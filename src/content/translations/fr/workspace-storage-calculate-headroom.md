---
{
  "articleId": "hc-workspace-storage-calculate-headroom",
  "locale": "fr",
  "revision": 1,
  "title": "Comparer le stockage utilisé et disponible d’un espace de travail",
  "summary": "Calculez la capacité disponible selon le plafond facultatif de l’espace de travail et la réserve du propriétaire, puis comparez le plus petit résultat au transfert prévu.",
  "category": "workspaces",
  "articleSlug": "workspace-storage-calculate-headroom",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Examen local le 2026-10-14 de apps/web/src/pages/dashboard.tsx, apps/web/src/components/layout/profile-menu.tsx, apps/api/src/lib/quota.ts, apps/api/src/lib/kv-cache.ts et apps/api/src/lib/upload/measured-quota.ts. Aucun stockage de production modifié.",
  "related": [
    "hc-workspace-storage-allocation",
    "hc-storage-usage"
  ],
  "keywords": [
    "calculer la capacité de stockage disponible d’un espace de travail",
    "réglages du stockage d’espace de travail",
    "aide dosya",
    "stockage cloud en équipe"
  ],
  "sourceRevision": 5,
  "sourceHash": "5c380671702a05da4d17c806171adede8dbc62e33d3c92862fefd7c27de9c7e1"
}
---
La capacité disponible dépend de l’espace de travail actif et du compte propriétaire. Le plafond explicite de l’espace ne réserve aucune capacité : les autres espaces du même propriétaire peuvent consommer la réserve commune du compte.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/workspace-storage-calculate-headroom-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-storage-calculate-headroom-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-storage-calculate-headroom-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/workspace-storage-calculate-headroom-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/workspace-storage-calculate-headroom-help-workflow-2026-10-14.webp" alt="Capacité disponible en quatre étapes : totaux du menu du compte, usage et plafond de l’espace, soustraction au niveau du propriétaire et minimum avec marge pour les réservations." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Le tableau de bord indique le stockage de l’espace de travail, le menu du compte ses totaux. Les réservations temporaires peuvent rendre la capacité affichée supérieure à celle autorisée pour l’importation. <a class="workflow-map-full" href="/screenshots/workspace-storage-calculate-headroom-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-storage-calculate-headroom-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-storage-calculate-headroom-help-workflow-2026-10-14-dark.webp">Voir la capture en taille réelle</a>.</figcaption></figure>

## Avant de commencer

- Vérifiez que l’espace de travail appartient au compte dont vous consultez les droits : les espaces partagés consomment la réserve de leur propriétaire.
- Notez le nombre exact d’octets du transfert prévu, avec chaque fichier à ajouter.
- La corbeille reste comptabilisée jusqu’à la fin de la suppression définitive.

## Étapes

1. Dans le menu du compte, notez le stockage utilisé et total du propriétaire. Le tableau de bord ne décrit que l’espace de travail actif.
2. Passez à l’espace de destination et ouvrez **Paramètres de l’espace → Plafonds**.
3. Notez l’usage actuel et **Plafond total de stockage de l’espace de travail**. Un plafond vide signifie aucune limite propre à l’espace.
4. Calculez la capacité affichée du compte : `owner entitlement − usage across owned workspaces`.
5. S’il existe un plafond d’espace, calculez sa capacité affichée : `cap bytes − workspace used bytes`. Convertissez chaque Go en 1 073 741 824 octets.
6. Prenez le plus petit reste non négatif et comparez-le au transfert prévu, avec une marge pour les importations simultanées.

<figure class="help-screenshot"><a href="/screenshots/storage-breakdown-2026-10-12.webp"><img src="/screenshots/storage-breakdown-2026-10-12.webp" alt="Comparaison du stockage utilisé et disponible : détail dosya des capacités utilisées et restantes de l’espace de travail." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>Comparaison du stockage utilisé et disponible : détail dosya des capacités utilisées et restantes de l’espace de travail. <a href="/screenshots/storage-breakdown-2026-10-12.webp">Voir la capture en taille réelle</a>.</figcaption></figure>

## Autres limites à vérifier

Atteindre exactement un plafond est autorisé, mais une validation simultanée peut consommer la place avant la vôtre. **Stockage par membre** peut bloquer malgré la capacité restante de l’espace. Taille maximale de fichier, règles d’extension, limites de rôle et d’identifiant sont distinctes.

Les valeurs affichées sont arrondies et omettent les réservations temporaires de stockage des écritures en cours. Le contrôle d’importation soustrait la réservation de l’espace et le total des réservations pour l’ensemble des espaces du propriétaire : la capacité affichée peut dépasser celle disponible à la validation. Le serveur tranche atomiquement à la validation selon les octets mesurés. Ce calcul sert à planifier, sans réserver de capacité.

## Résultat attendu

Vous repérez le plafond probable du compte ou de l’espace et estimez si les octets prévus tiennent, avec une marge pour les réservations invisibles, les écritures simultanées et les autres règles.

## Dépannage

**La place libre est inférieure au calcul du plafond.** Un autre espace du même propriétaire consomme les droits de stockage communs du compte.

**L’importation est refusée malgré la place totale.** Examinez **Stockage par membre**, la taille maximale des fichiers, les limites du rôle et l’erreur exacte de quota.

**Les valeurs ont changé pendant le calcul.** Actualisez les deux vues et recalculez : consulter la capacité ne la réserve pas.

**Le contrôle refuse une importation plus petite que l’espace libre affiché.** Une opération en cours peut réserver du stockage pour l’espace ou le propriétaire sans figurer dans les totaux utilisés visibles. Attendez sa résolution, puis refaites le calcul.

## Guides associés

- [Examiner la répartition du stockage](/workspaces/storage-allocation)
- [Comprendre l’utilisation du stockage](/uploading/storage-usage)
