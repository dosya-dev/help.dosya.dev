---
{
  "articleId": "hc-billing-portal",
  "locale": "fr",
  "revision": 1,
  "title": "Ouvrir le portail de gestion de la facturation",
  "summary": "Ouvrez le portail client Stripe depuis dosya pour gérer le moyen de paiement enregistré ou consulter l’historique des factures du prestataire, puis revenez à Facturation sans changer de forfait.",
  "category": "account",
  "articleSlug": "billing-portal",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérifié à partir de apps/web/src/pages/billing.tsx, apps/web/src/api/billing.ts, apps/api/src/pages/api/billing/portal.ts et apps/api/src/lib/stripe.ts. Aucune session du portail ni aucun compte client Stripe de production n’ont été ouverts lors de la vérification.",
  "related": [
    "hc-billing-invoices",
    "hc-plan-choose"
  ],
  "keywords": [
    "portail de facturation Stripe",
    "gérer le moyen de paiement",
    "factures dosya",
    "facturation du stockage cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "ea1138b8afae486f3a871af2a0d427f81aa89a98152e34dbeee1aaafb2a1a333"
}
---
dosya ouvre le portail client Stripe du compte de facturation lié au compte connecté. Gérez-y le moyen de paiement enregistré et consultez l’historique des factures du prestataire. Le changement de forfait et la résiliation se font sur la page **Facturation** de dosya pour permettre les contrôles du stockage, des options et du passage à un forfait inférieur.

Deux commandes dosya créent le même type de session du portail : **Gérer le moyen de paiement** dans la carte d’abonnement et **Ouvrir le portail Stripe** dans l’en-tête des factures. La session est temporaire et vous ramène à `/billing` quand vous quittez le portail.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/billing-portal-workflow-map-2026-10-14.webp" data-light-href="/screenshots/billing-portal-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/billing-portal-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/billing-portal-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/billing-portal-workflow-map-2026-10-14.webp" alt="Processus de facturation dosya ouvrant le portail client Stripe pour gérer le moyen de paiement ou les factures, puis revenant à la facturation." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Ouvrez le portail depuis la page **Facturation** du compte, vérifiez-y les informations du client, puis revenez à dosya une fois les opérations terminées. <a class="workflow-map-full" href="/screenshots/billing-portal-workflow-map-2026-10-14.webp" data-light-href="/screenshots/billing-portal-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/billing-portal-workflow-map-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Étapes

1. Connectez-vous au compte dosya dont vous voulez gérer l’abonnement et ouvrez **Facturation**. Changer d’espace de travail ne change pas le compte de facturation.
2. Dans la carte d’abonnement, vérifiez le forfait, le statut, la date de renouvellement ou de fin et, si disponibles, le réseau de la carte et ses quatre derniers chiffres.
3. Pour gérer le moyen de paiement, sélectionnez **Gérer le moyen de paiement**. Pour l’historique des factures du prestataire, sélectionnez **Ouvrir le portail Stripe** au-dessus de **Factures**.
4. Patientez tant que le bouton indique **Ouverture…**. dosya demande l’URL du portail client et y redirige le navigateur.
5. Dans Stripe, vérifiez le client ou l’adresse e-mail de facturation et l’abonnement avant de modifier les données de paiement ou de télécharger un document.
6. Effectuez l’opération chez le prestataire, puis utilisez sa commande pour revenir à la page **Facturation** de dosya.
7. Rechargez **Facturation** et vérifiez le récapitulatif de la carte enregistrée ou la liste des factures. Les modifications effectuées chez le prestataire peuvent mettre un peu de temps à apparaître dans le statut affiché par dosya.

<figure class="help-screenshot"><a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp"><img src="/screenshots/free-plan-at-a-glance-2026-10-12.webp" alt="Récapitulatif d’abonnement dosya pour vérifier le compte et le forfait avant d’ouvrir le portail de facturation externe." width="704" height="657" loading="lazy" decoding="async" /></a><figcaption>Prenez comme référence le récapitulatif du forfait et du paiement dans dosya avant d’ouvrir le portail client externe. <a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Accès et périmètre

L’accès au portail exige une session de compte authentifiée et un identifiant client Stripe existant. Les clés API servent à accéder aux fichiers, pas à créer des sessions du portail de facturation. Les rôles d’espace de travail ne donnent pas accès au compte de facturation d’un autre utilisateur.

Si le compte n’a jamais eu d’abonnement, le serveur renvoie **No billing account found. Subscribe to a plan first.** Utilisez plutôt **Choisir un forfait** pour vous abonner.

L’URL du portail donne accès à quiconque la possède. Ne la collez pas dans les messages à l’assistance, les captures ou les documents partagés. Si un lien a expiré, ouvrez une nouvelle session depuis **Facturation**.

## Dépannage

Si dosya signale une erreur du portail, restez sur **Facturation**, actualisez et réessayez. **Failed to create portal session** signifie qu’aucune URL utilisable du prestataire n’a été reçue. Si Stripe affiche le mauvais client, fermez le portail sans rien modifier, déconnectez-vous du compte dosya ouvert par erreur et recommencez depuis le bon compte.

Pour changer de forfait, gérer les options ou résilier, revenez à dosya. Ces actions passent par **Changer de forfait**, **Ajouter du stockage** ou **Résilier l’abonnement**, et non par le processus de gestion du moyen de paiement.

## Résultat attendu

Le portail s’ouvre pour le bon compte de facturation dosya, l’opération de paiement ou de gestion des factures demandée aboutit, puis le navigateur revient à la page **Facturation**.

## Guides associés

- [Consulter les factures et les paiements](/account/invoices-and-payment)
- [Choisir ou changer de forfait](/account/choose-plan)
