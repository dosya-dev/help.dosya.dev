---
{
  "articleId": "hc-plan-cancel-downgrade",
  "locale": "fr",
  "revision": 2,
  "title": "Résilier ou passer à un forfait inférieur sans perdre de vue vos fichiers",
  "summary": "Programmez la résiliation ou confirmez le forfait inférieur, comprenez le prorata et l’effet sur le stockage, et corrigez la situation avant que les importations soient suspendues.",
  "category": "account",
  "articleSlug": "cancel-or-downgrade",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "Vérification locale effectuée à partir de apps/web/src/components/billing/cancel-dialog.tsx, apps/web/src/components/billing/plan-chooser.tsx, apps/api/src/pages/api/billing/cancel.ts, apps/api/src/pages/api/billing/subscription.ts et apps/api/src/pages/api/billing/cron.ts le 2026-10-14. La facturation en production n’a pas été modifiée.",
  "related": [
    "hc-plan-choose",
    "hc-storage-usage",
    "hc-download-files",
    "hc-account-deletion"
  ],
  "keywords": [
    "résilier l’abonnement",
    "passer à un forfait inférieur",
    "date de fin de facturation",
    "limite de stockage dépassée",
    "reprendre l’abonnement",
    "stockage cloud"
  ],
  "sourceRevision": 7,
  "sourceHash": "929bc3a82636a0bc3235e4b9cff8924884e78bf023604412553512d5a96b7f04"
}
---
La résiliation et le passage à un forfait inférieur diffèrent. **Résilier l’abonnement** programme la fin de chaque élément de l’abonnement. **Changer de forfait** transmet immédiatement à Stripe la nouvelle composition de l’abonnement, avec un prorata.


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cancel-or-downgrade-workflow-map-2026-10-14.webp" data-light-href="/screenshots/cancel-or-downgrade-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/cancel-or-downgrade-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cancel-or-downgrade-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/cancel-or-downgrade-workflow-map-2026-10-14.webp" alt="Schéma de facturation : Cancel subscription à échéance ou Change plan avec mise à jour immédiate." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>La résiliation affiche **Résiliation en cours** et une date de fin. Un forfait inférieur confirmé remplace le forfait actif via la procédure de mise à jour de l’abonnement. <a class="workflow-map-full" href="/screenshots/cancel-or-downgrade-workflow-map-2026-10-14.webp" data-light-href="/screenshots/cancel-or-downgrade-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/cancel-or-downgrade-workflow-map-2026-10-14-dark.webp">Ouvrez la capture en taille réelle</a>.</figcaption></figure>

## Étapes

1. Dans la facturation, comparez l’usage des espaces dont vous êtes propriétaire à **Limite totale** et à la capacité du forfait visé.
2. Pour arrêter le renouvellement, sélectionnez **Résilier l’abonnement**, lisez **Résilier l’abonnement ?**, puis confirmez. **Conserver l’abonnement** ferme la fenêtre sans modifier la facturation.
3. Le forfait et toutes les options restent actifs jusqu’à la date de fin affichée. L’ancienne limite reste ensuite appliquée pendant un délai de grâce de 14 jours, puis la limite de 5 Go du forfait gratuit s’applique.
4. Pour choisir plutôt un forfait payant inférieur, sélectionnez **Changer de forfait**. dosya exige une seconde confirmation précisant exactement le forfait et la capacité actuels, et ceux qui les remplacent.
5. Dans les deux cas, actualisez la facturation. Après une résiliation, la page affiche **Résiliation en cours**, **Ends [date]** et **Reprendre l’abonnement**. Un changement de forfait ouvre une page indiquant que l’opération a réussi, ainsi que le reçu.

Aucun fichier n’est supprimé automatiquement en cas de résiliation ou de dépassement de quota. Au-delà de la limite effective, les importations sont suspendues dans tous les espaces dont vous êtes propriétaire jusqu’à libération d’espace ou rétablissement de la capacité.


<figure class="help-screenshot"><a href="/screenshots/storage-breakdown-2026-10-12.webp"><img src="/screenshots/storage-breakdown-2026-10-12.webp" alt="Total limit et registre de stockage : usage des espaces dont vous êtes propriétaire comparé à la capacité après résiliation ou passage à un forfait inférieur." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Notez chaque contribution à la capacité et le total en gras avant de choisir un quota inférieur susceptible de suspendre les futures importations. <a href="/screenshots/storage-breakdown-2026-10-12.webp">Ouvrez la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

Une résiliation à échéance est programmée et reste annulable, ou le forfait inférieur confirmé est appliqué. Les fichiers existants restent lisibles selon leurs autorisations habituelles.

Utilisez **Reprendre l’abonnement** avant la date de fin pour annuler la résiliation. Si vous avez choisi un forfait inférieur par erreur, rouvrez **Changer de forfait** et sélectionnez le forfait voulu. Cette correction peut entraîner un nouveau calcul au prorata par Stripe.

Vous avez acheté votre forfait dans l’App Store ou Google Play ? Résiliez-le plutôt là-bas, comme l’explique [gérer un forfait acheté en boutique](/account/store-plan-manage). Pour savoir ce que deviennent vos fichiers à la fin d’un forfait, lisez [ce qu’il advient d’un compte inactif ou d’un forfait terminé](/account/inactive-account-ended-plan).

## Guides associés

- [Préparer un compte en dépassement de quota](/account/plan-prepare-over-quota)
- [Examiner un passage à un forfait inférieur en attente](/account/plan-review-pending-downgrade)
