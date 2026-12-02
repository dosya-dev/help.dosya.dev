---
{
  "articleId": "hc-account-inactivity-ended-plan",
  "locale": "fr",
  "revision": 2,
  "title": "Ce qu’il advient d’un compte inactif ou d’un forfait terminé",
  "summary": "Ne plus vous connecter ne supprime pas votre compte. Découvrez ce qui se passe à la fin d’un forfait payant ou après un échec de paiement, et comment garder une copie de vos fichiers.",
  "category": "account",
  "articleSlug": "inactive-account-ended-plan",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "Vérification locale dans le code source le 2026-11-27, d’après src/pages/terms-of-service.astro (sections 5.2, 5.3, 5.4, 16.4), src/pages/privacy-policy.astro (section 6), src/lib/faq-data.ts, src/pages/lifetime.astro, apps/api/src/lib/plans.ts (getEffectivePlan), apps/api/src/pages/api/billing/webhook.ts, apps/api/src/pages/api/billing/cron.ts et apps/api/src/lib/account/preview.ts. Aucune résiliation, aucun échec de paiement, aucun remboursement ni aucun passage à un forfait inférieur n’a été effectué en conditions réelles pour ce guide, et la fin des forfaits App Store ou Google Play n’a pas été vérifiée.",
  "related": [
    "hc-plan-cancel-downgrade",
    "hc-account-data-export",
    "hc-account-deletion"
  ],
  "keywords": [
    "compte inactif",
    "compte supprimé si je ne me connecte pas",
    "arrêter de payer",
    "forfait terminé",
    "échec de paiement",
    "forfait à vie",
    "conservation des données"
  ],
  "sourceRevision": 2,
  "sourceHash": "d07b3850a7a62a97c09fcfbf2d511ec8c5c54a25511062b31fb0ef04d9d07869"
}
---
Votre compte n’expire pas parce que vous cessez de vous connecter. Si un forfait payant prend fin, le compte revient aux limites du forfait gratuit et vos fichiers restent où ils sont.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/account-inactivity-ended-plan-help-workflow-2026-11-27.webp" data-light-href="/screenshots/account-inactivity-ended-plan-help-workflow-2026-11-27.webp" data-dark-href="/screenshots/account-inactivity-ended-plan-help-workflow-2026-11-27-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/account-inactivity-ended-plan-help-workflow-2026-11-27-dark.webp" type="image/webp" /><img src="/screenshots/account-inactivity-ended-plan-help-workflow-2026-11-27.webp" alt="Quatre volets : l’inactivité ne supprime pas un compte, un forfait terminé repasse au forfait gratuit, les importations s’arrêtent au-delà de la limite, et comment exporter vos données." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Rien n’est supprimé à la fin d’un forfait. Exportez une copie à tout moment depuis <strong>Confidentialité</strong>. <a class="workflow-map-full" href="/screenshots/account-inactivity-ended-plan-help-workflow-2026-11-27.webp" data-light-href="/screenshots/account-inactivity-ended-plan-help-workflow-2026-11-27.webp" data-dark-href="/screenshots/account-inactivity-ended-plan-help-workflow-2026-11-27-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Si vous ne vous connectez pas pendant longtemps

Nous ne supprimons ni comptes ni fichiers faute de connexion. C’est vrai pour les comptes gratuits comme pour les comptes payants. Nos conditions nous engagent à vous prévenir par e-mail au moins 30 jours à l’avance si cette règle change un jour.

Le forfait gratuit n’a pas de date de fin. Vous gardez ses 5 Go aussi longtemps que vous conservez le compte.

## Quand vous résiliez un forfait payant

1. Ouvrez **Facturation** et sélectionnez **Résilier l’abonnement**, puis confirmez.
2. Le forfait et son stockage restent actifs jusqu’à la date de fin indiquée dans **Facturation**.
3. Après cette date, votre ancienne limite de stockage reste valable 14 jours de plus.
4. Une fois ces 14 jours écoulés, le compte passe aux limites du forfait gratuit.

Vous avez changé d’avis ? Sélectionnez **Reprendre l’abonnement** avant la date de fin, et rien ne change.

Un remboursement fonctionne autrement. Quand nous remboursons un paiement, le forfait payé prend fin aussitôt et le compte passe aux limites du forfait gratuit. Vos fichiers sont conservés.

## En cas d’échec de paiement

Si un prélèvement de renouvellement échoue, **Facturation** indique que l’abonnement est impayé. Sélectionnez **Gérer le moyen de paiement** et ajoutez une carte valide. N’essayez pas de racheter le forfait : le paiement est bloqué tant qu’une facture reste impayée.

Si le paiement n’aboutit jamais, l’abonnement prend fin. Vous bénéficiez alors des mêmes 14 jours avec votre ancienne limite, puis des limites du forfait gratuit.

Une exception : si le premier prélèvement après un essai gratuit échoue, le forfait prend fin aussitôt. Rien n’ayant été prélevé, il n’y a pas de délai de 14 jours.

## Fichiers au-delà de la limite gratuite

Rien n’est supprimé si votre utilisation dépasse la limite du forfait gratuit. Vous pouvez toujours ouvrir et télécharger vos fichiers. Seule l’importation s’arrête : elle est suspendue dans tous les espaces dont vous êtes propriétaire, et **Facturation** affiche **Limite dépassée**.

Les importations reprennent dès que vous libérez de l’espace ou ajoutez du stockage. Le [guide du dépassement de quota](/account/plan-prepare-over-quota) décrit ces deux options.

## Quand des fichiers peuvent être supprimés

Les fichiers ne sont supprimés que dans ces cas :

- **Vous les supprimez.** Ils restent d’abord dans la corbeille : 7 jours avec le forfait gratuit, 30 jours avec un forfait payant. Ensuite, ils disparaissent définitivement. Consultez [la durée de conservation de la corbeille](/files/trash-retention).
- **Vous supprimez votre compte.** Nous supprimons ses fichiers sous 30 jours, et vous pouvez annuler pendant ce délai. Consultez [supprimer votre compte](/account/delete-account).
- **Nous fermons un compte pour non-respect de nos conditions.** Nous conservons d’abord les données 14 jours. Pendant ce délai, vous pouvez demander une copie ou faire appel par e-mail.

Les anciennes versions sont conservées selon la durée d’historique du forfait. La version actuelle de chaque fichier n’est pas concernée.

## Étapes : garder votre propre copie

Vos fichiers ne risquent rien, mais en garder une copie sur votre disque reste prudent.

1. Pour quelques fichiers, téléchargez-les depuis l’application web. Consultez [télécharger des fichiers](/uploading/download-files).
2. Pour tout récupérer, ouvrez **Profil** et allez dans **Confidentialité**.
3. Choisissez **Obtenir une copie de vos données** et sélectionnez **En faire la demande**.
4. Saisissez le code reçu par e-mail. Nous préparons alors un rapport et des archives ZIP de vos fichiers.
5. Téléchargez chaque partie. Les liens sont valables 7 jours. Le [guide d’exportation](/account/account-data-export) donne les détails.

## Résultat attendu

Votre compte reste ouvert, que vous vous connectiez ou non. Si un forfait prend fin, vous gardez chaque fichier et pouvez le télécharger. Seules les importations sont suspendues au-delà de la limite gratuite.

## Existe-t-il un forfait à vie ?

Pas pour l’instant. Nos forfaits se paient au mois ou à l’année. Nous mesurons l’intérêt pour un forfait à paiement unique avant de décider. Si un tel forfait vous intéresse, inscrivez votre nom sur [dosya.dev/lifetime](https://dosya.dev/lifetime/). C’est gratuit, sans compte, et ce n’est pas un achat.

## Guides associés

- [Résilier ou passer à un forfait inférieur](/account/cancel-or-downgrade)
- [Demander l’exportation des données de votre compte](/account/account-data-export)
- [Supprimer votre compte](/account/delete-account)
