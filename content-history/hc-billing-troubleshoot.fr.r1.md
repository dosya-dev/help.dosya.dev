---
{
  "articleId": "hc-billing-troubleshoot",
  "locale": "fr",
  "revision": 1,
  "title": "Résoudre un échec de paiement ou une facture inattendue",
  "summary": "Rapprochez abonnement, registre de stockage, prochaine facture et état du paiement avant de relancer l’achat ou de signaler un débit inattendu en privé.",
  "category": "troubleshooting",
  "articleSlug": "billing",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Code source examiné localement le 2026-10-14 dans apps/web/src/pages/billing.tsx, apps/web/src/api/billing.ts, apps/api/src/pages/api/billing/status.ts, apps/api/src/pages/api/billing/portal.ts, apps/api/src/pages/api/billing/checkout.ts, apps/api/src/pages/api/billing/sync.ts, apps/api/src/pages/api/billing/receipt.ts, apps/api/src/lib/billing/cart.ts, apps/api/src/lib/billing/sync-items.ts. Comportement en production non testé pour « Résoudre un échec de paiement ou une facture inattendue » ; révision en attente de publication.",
  "related": [
    "hc-billing-invoices",
    "hc-plan-upgrade-storage",
    "hc-plan-cancel-downgrade",
    "hc-contact-support"
  ],
  "keywords": [
    "échec de paiement",
    "facture inattendue",
    "erreur de facturation",
    "double débit",
    "paiement en attente",
    "problème d’abonnement",
    "stockage cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "f030d88340ee3545b152277156cdbcf2fb81550d6e73537cc6eada13c5ceb1dc"
}
---
Facturation sépare état de l’abonnement, droits au stockage, prochaine facture et factures finalisées. Rapprochez ces justificatifs avant de relancer un paiement ou de signaler un débit.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/billing-workflow-map-2026-10-14.webp" data-light-href="/screenshots/billing-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/billing-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/billing-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/billing-workflow-map-2026-10-14.webp" alt="Quatre panneaux : noter le chargement de Facturation, rapprocher le Détail du stockage, comparer Prochaine facture et Factures, transmettre des références sûres." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Identifiez le droit ou la facture concernés dans Facturation avant de modifier le paiement ou de contacter l’assistance en privé. <a class="workflow-map-full" href="/screenshots/billing-workflow-map-2026-10-14.webp" data-light-href="/screenshots/billing-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/billing-workflow-map-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Étapes

1. Ouvrez **Facturation**. Si **Impossible de charger les informations de facturation.** s’affiche, actualisez une fois et notez l’heure sans conclure à la disparition de l’abonnement.
2. Lisez **Abonnement**, son état, sa périodicité, sa date d’annulation et **Limite totale**. **Limite dépassée** signifie que les importations sont suspendues dans tous les espaces de travail, pas que les fichiers sont supprimés.
3. Rapprochez les lignes de **Détail du stockage** : forfait de base, options d’abonnement ou stockage personnalisé, offres de licences externes actives et **Bonus de parrainage**. Une ligne peut avoir quelques secondes de retard sur le dernier changement.
4. Comparez **Prochaine facture** à **Factures**. L’historique contient au plus 12 factures, hors brouillons et factures annulées ; l’absence de données à venir ne prouve pas l’absence de débit.
5. Pour un problème de carte, choisissez **Gérer le moyen de paiement** et patientez pendant **Ouverture…**. Un abonnement impayé doit être régularisé là ; un nouveau paiement d’abonnement est refusé pour éviter une seconde tentative d’abonnement.
6. Si les données divergent encore, contactez l’assistance en privé avec ID de facture, montant, date, état affiché, changement attendu et seulement la marque et les quatre derniers chiffres de la carte. Aucun numéro complet ni URL privée du portail.

<figure class="help-screenshot"><a href="/screenshots/storage-breakdown-2026-10-12.webp"><img src="/screenshots/storage-breakdown-2026-10-12.webp" alt="Répartition du stockage dosya séparant forfait et sources de stockage supplémentaire." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>Rapprochez chaque source de droits du registre de stockage dans Facturation avant de traiter le total comme un débit inattendu. <a href="/screenshots/storage-breakdown-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

Le problème est isolé : chargement, retard des droits, facture à venir ou finalisée, abonnement impayé ou erreur du portail du prestataire, avec un reçu sûr pour le résoudre.

Un achat alors qu’un abonnement est déjà actif renvoie **You already have an active subscription. Use 'Update subscription' to change it.** Un abonnement impayé renvoie **Your subscription has an unpaid invoice. Fix the payment via 'Manage billing' instead of starting a new subscription.**

L’ancienne redirection après paiement `?success` synchronise puis revérifie après environ 2,5 secondes. Ce délai ne garantit pas que chaque mise à jour du prestataire soit effective en 2,5 secondes.

## Guides associés

- [Trouver factures et détails de paiement](/account/invoices-and-payment)
- [Mettre à niveau ou ajouter du stockage](/account/upgrade-storage)
- [Résilier ou préparer le passage à un forfait inférieur](/account/cancel-or-downgrade)
- [Contacter l’assistance en privé](/troubleshooting/contact-support)
