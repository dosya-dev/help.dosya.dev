---
{
  "articleId": "hc-billing-request-refund",
  "locale": "fr",
  "revision": 1,
  "title": "Demander un remboursement et comprendre les conséquences",
  "summary": "Demandez un remboursement depuis Facturation si vous êtes éligible, vérifiez les paiements inclus et anticipez le passage immédiat aux règles de stockage du forfait gratuit.",
  "category": "account",
  "articleSlug": "request-refund",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Sources examinées le 2026-10-15 : apps/web/src/pages/billing.tsx, apps/web/src/components/billing/refund-dialog.tsx, apps/api/src/pages/api/billing/refund.ts et src/pages/terms-of-service.astro. Aucun paiement, remboursement, résiliation d’abonnement ni changement de compte en production n’a été effectué.",
  "related": [
    "hc-plan-cancel-downgrade",
    "hc-free-plan",
    "hc-contact-support",
    "hc-family-plan"
  ],
  "keywords": [
    "remboursement dosya",
    "remboursement stockage cloud",
    "demander un remboursement",
    "remboursement sous 14 jours",
    "remboursement abonnement",
    "remboursement facturation"
  ],
  "sourceRevision": 1,
  "sourceHash": "577837f0cdb2fa35b73b144df89d1f6172955ba170364e2030f3e780b514a918"
}
---
Demandez le remboursement intégral d’un forfait payant ou d’une capacité de stockage dans les **14 jours suivant le paiement**, renouvellements compris. Si votre compte est éligible, faites la demande sur **Facturation** sans attendre l’assistance. Le remboursement met fin au forfait payant immédiatement. Lisez le résumé des conséquences avant de confirmer.

Le remboursement couvre les paiements récents éligibles indiqués dans la boîte de dialogue de confirmation. Les fonds sont reversés sur le **moyen de paiement initial sous 5 à 10 jours ouvrés**. Pour un achat auprès d’un revendeur comme Gumroad, demandez-lui le remboursement.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/billing-request-refund-workflow-map-2026-10-15.webp" data-light-href="/screenshots/billing-request-refund-workflow-map-2026-10-15.webp" data-dark-href="/screenshots/billing-request-refund-workflow-map-2026-10-15-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/billing-request-refund-workflow-map-2026-10-15-dark.webp" type="image/webp" /><img src="/screenshots/billing-request-refund-workflow-map-2026-10-15.webp" alt="Quatre étapes : éligibilité dans la facturation, paiements à vérifier, fin immédiate du forfait et délai de remboursement." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Vérifiez les paiements indiqués et les conséquences immédiates du passage au forfait gratuit avant de choisir le bouton de remboursement, qui met fin au forfait payant. <a class="workflow-map-full" href="/screenshots/billing-request-refund-workflow-map-2026-10-15.webp" data-light-href="/screenshots/billing-request-refund-workflow-map-2026-10-15.webp" data-dark-href="/screenshots/billing-request-refund-workflow-map-2026-10-15-dark.webp">Ouvrir la capture d’écran en taille réelle</a>.</figcaption></figure>

## Demandez un remboursement

1. Connectez-vous au compte utilisé pour payer le forfait, puis ouvrez **Facturation**.
2. Dans la fiche de l’abonnement actuel, choisissez **Demander un remboursement**. Si la page affiche plutôt **Contacter l’assistance pour un remboursement**, suivez ce lien : l’action en libre-service est indisponible.
3. Dans **Refund [total] and end your plan?**, vérifiez chaque date, description et montant par rapport aux paiements à rembourser.
4. Lisez les avis sur le stockage, la corbeille, la famille et le délai de remboursement. Choisissez **Conserver mon forfait** si une conséquence mérite réflexion.
5. Choisissez **Refund [total]** une seule fois. Gardez la boîte de dialogue ouverte pendant le traitement. Un résultat partiel empêche tout nouveau clic.
6. Une fois le traitement terminé, rechargez Facturation et vérifiez que le forfait payant a pris fin. Vérifiez ensuite le moyen de paiement initial dans le délai annoncé de 5 à 10 jours ouvrés.

## Ce qui change immédiatement

Votre compte repasse au forfait gratuit avec **5 Go** de stockage. La fin du forfait ne supprime pas à elle seule les fichiers existants. Au-delà de 5 Go stockés, les importations sont suspendues jusqu’à ce que vous supprimiez assez de données ou rachetiez de la capacité. Les éléments déjà dans la corbeille suivent les règles du forfait gratuit : ils sont supprimés dès qu’ils sont dans la corbeille depuis plus de **7 jours**.

Les membres actifs de la famille retrouvent leur propre forfait gratuit lorsque la personne qui paie fait rembourser l’abonnement partagé. Leurs fichiers restent dans leurs comptes, mais chacun doit respecter le quota du forfait gratuit de 5 Go. Consultez [le fonctionnement du forfait Family](/account/family-plan) avant de demander un remboursement pour un compte qui paie pour d’autres personnes.

Le remboursement en libre-service n’est possible qu’**une fois**. Passé 14 jours, les paiements sont en principe non remboursables, sauf obligation légale. Selon les conditions publiées, dosya n’accorde aucun avoir partiel pour le temps inutilisé.

## Résolution des erreurs

Si seuls certains paiements sont remboursés, le service peut afficher : « **Part of your refund could not be processed. We have been notified and will finish it within one business day.** » Ne faites pas de seconde demande. Conservez le message et la liste des paiements, actualisez Facturation et contactez l’assistance si le problème persiste passé ce délai.

Si les fonds sont reversés mais que l’abonnement ne peut pas être résilié automatiquement, la page actualise l’état de facturation et vous oriente vers l’assistance. Indiquez l’adresse e-mail du compte, la date, le montant affiché et l’erreur exacte. N’envoyez jamais les coordonnées complètes de votre carte.

## Résultat attendu

Facturation indique que l’abonnement payant a pris fin. Le compte bénéficie des droits actuels du forfait gratuit, et le total des paiements éligibles est en cours de remboursement sur le moyen de paiement initial.

## Questions fréquentes

### Résilier un abonnement déclenche-t-il un remboursement ?

Non. Une résiliation programmée garde le forfait actif jusqu’à la fin de la période payée. **Demander un remboursement** est une action distincte : elle rembourse les paiements récents éligibles et met fin au forfait immédiatement.

### L’assistance peut-elle rembourser sur une autre carte ?

Le remboursement s’effectue normalement sur le moyen de paiement initial. La date de réception dépend du traitement bancaire, dans le délai annoncé.

## Guides associés

- [Résilier ou passer à un forfait inférieur sans perdre le suivi des fichiers](/account/cancel-or-downgrade)
- [Comprendre les quotas du forfait gratuit](/account/free-plan-allowances)
- [Contacter l’assistance avec les informations utiles](/troubleshooting/contact-support)
- [Configurer et gérer un forfait Family](/account/family-plan)

