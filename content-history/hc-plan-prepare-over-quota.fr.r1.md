---
{
  "articleId": "hc-plan-prepare-over-quota",
  "locale": "fr",
  "revision": 1,
  "title": "Préparer un compte au-delà du quota avant un changement de forfait",
  "summary": "Préparez un compte au-delà de sa future limite : mesurez le déficit, choisissez entre capacité accrue et nettoyage, et protégez chaque fichier existant contre toute perte de données.",
  "category": "account",
  "articleSlug": "plan-prepare-over-quota",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification effectuée localement avec apps/web/src/pages/billing.tsx, apps/web/src/components/billing/cancel-dialog.tsx, apps/api/src/pages/api/billing/status.ts, apps/api/src/pages/api/billing/subscription.ts et apps/api/src/pages/api/billing/cron.ts le 14/10/2026. Le quota de production n’a pas été modifié.",
  "related": [
    "hc-plan-upgrade-storage",
    "hc-checkout-verify"
  ],
  "keywords": [
    "préparer un compte au-delà du quota",
    "détails du changement de forfait et de stockage",
    "aide dosya",
    "stockage cloud sécurisé"
  ],
  "sourceRevision": 5,
  "sourceHash": "0713a3cb32a893b2bad856473413d98aad122e5796da1c726bc82c4e3829f5e3"
}
---
Dans la section de facturation, la bannière de dépassement indique que les espaces de travail dont vous êtes propriétaire dépassent le plafond effectif du compte. dosya suspend partout les importations sans supprimer les fichiers stockés.


<figure class="help-screenshot"><a href="/screenshots/plan-prepare-over-quota-help-workflow-2026-10-14.webp"><img src="/screenshots/plan-prepare-over-quota-help-workflow-2026-10-14.webp" alt="Bannière de limite dépassée : stockage utilisé, plafond actuel, déficit et actions Add storage et Free up space." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Comblez le déficit affiché en augmentant la capacité ou en réduisant le nombre de fichiers pris en compte, puis attendez que le stockage utilisé soit inférieur ou égal à la **Limite totale**. <a href="/screenshots/plan-prepare-over-quota-help-workflow-2026-10-14.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Étapes

1. Relevez la quantité utilisée, la limite et la valeur **[size] over** dans la bannière.
2. Choisissez entre **Ajouter du stockage** et **Libérer de l’espace**. Couvrez le déficit et la prochaine importation prévue. Le nettoyage doit ramener le stockage comptabilisé des espaces de travail dont vous êtes propriétaire sous la limite.
3. Avant un passage à un forfait inférieur ou l’expiration d’une offre, calculez la limite future : forfait de base visé et suppléments restant actifs.
4. Terminez ou arrêtez les importations actives avant de modifier la facturation. Gardez les originaux locaux jusqu’à confirmation de la nouvelle limite.
5. Après nettoyage ou achat, rechargez **Billing** et attendez que le stockage utilisé soit inférieur ou égal à **Limite totale** avant de réessayer une petite importation.

Après annulation, vous conservez le stockage payant jusqu’à la fin de la période, puis durant 14 jours de grâce. Un passage confirmé à un forfait inférieur peut prendre effet via la mise à jour de l’abonnement et entraîner un calcul au prorata. Ne supposez pas que ce délai de grâce s’applique à un changement volontaire de niveau de forfait.


<figure class="help-screenshot"><a href="/screenshots/storage-breakdown-2026-10-12.webp"><img src="/screenshots/storage-breakdown-2026-10-12.webp" alt="Répartition du stockage pour déterminer quelles lignes de forfait, d’option, de licence et de parrainage resteront après le changement prévu." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Calculez le plafond futur à partir des contributions qui resteront actives afin que les importations ne restent pas suspendues après les changements de facturation. <a href="/screenshots/storage-breakdown-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

L’état rouge **Limite dépassée** disparaît si la capacité augmente ou les données comptabilisées diminuent. Les fichiers cloud existants restent présents durant toute la restriction.

Si les importations restent suspendues, vérifiez les limites de chaque espace de travail et l’autorisation d’importation du rôle, en plus du total du compte. Évitez un deuxième paiement tant que la synchronisation Stripe est en cours.

## Guides associés

- [Annuler ou passer à un forfait inférieur](/account/cancel-or-downgrade)
- [Vérifier une augmentation du stockage](/account/plan-verify-storage-upgrade)
