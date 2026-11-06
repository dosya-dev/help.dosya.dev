---
{
  "articleId": "hc-referrals-troubleshoot",
  "locale": "fr",
  "revision": 1,
  "title": "Diagnostiquer une récompense de parrainage manquante",
  "summary": "Suivez la récompense manquante via le statut public, les critères de sept jours et 50 Mio, l’attribution quotidienne et le plafond de 25 Go.",
  "category": "troubleshooting",
  "articleSlug": "referral-rewards",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Code source examiné localement le 2026-10-14 dans apps/web/src/pages/referrals.tsx, apps/web/src/api/referrals.ts, apps/api/src/pages/api/referrals.ts, apps/api/src/lib/referrals.ts, apps/api/src/lib/referral-rules.ts, apps/api/src/lib/referral-bonus.ts, apps/cron/src/index.ts. Comportement en production non testé pour « Diagnostiquer une récompense de parrainage manquante » ; révision en attente de publication.",
  "related": [
    "hc-referrals-earn",
    "hc-free-plan",
    "hc-billing-troubleshoot",
    "hc-contact-support"
  ],
  "keywords": [
    "récompense de parrainage manquante",
    "parrainage en attente",
    "bonus non crédité",
    "dépannage du parrainage",
    "stockage cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "b06320d4f0cc1013e3b03fedc6f20a3097f0478ad6dce00852fe462fbb7f4499"
}
---
Les récompenses dépendent de l’attribution à l’inscription, de l’âge du compte, de l’adresse e-mail vérifiée, du stockage détenu, du traitement quotidien et de l’examen anti-abus. La ligne publique masque volontairement les règles privées.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/referral-rewards-workflow-map-2026-10-14.webp" data-light-href="/screenshots/referral-rewards-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/referral-rewards-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/referral-rewards-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/referral-rewards-workflow-map-2026-10-14.webp" alt="Quatre panneaux : trouver l’invité masqué, lire le statut public, attendre le traitement quotidien, vérifier Comptabilisé et Bonus de parrainage." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Vérifiez attribution à l’inscription et délais d’éligibilité publiés avant de rapprocher le stockage accordé ou de contacter l’assistance en privé. <a class="workflow-map-full" href="/screenshots/referral-rewards-workflow-map-2026-10-14.webp" data-light-href="/screenshots/referral-rewards-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/referral-rewards-workflow-map-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Étapes

1. Ouvrez **Parrainer des amis** et repérez l’adresse e-mail masquée sous **Amis invités**. Sans ligne, confirmez en privé l’utilisation de l’URL d’invitation complète lors de l’inscription initiale.
2. Lisez le libellé : **En attente d’activité**, **En cours d’examen**, **Comptabilisé** ou **Conditions non remplies**. Les noms internes des états en attente ou crédité ne sont pas montrés aux parrains.
3. Pour **En attente d’activité**, l’invité doit vérifier son adresse e-mail, attendre sept jours d’ancienneté du compte et posséder au moins 50 Mio de fichiers stockés. Ne demandez ni mot de passe ni liens privés.
4. Attendez le contrôle quotidien d’éligibilité. La réponse peut aussi rester en cache privé jusqu’à 30 secondes : actualiser aussitôt plusieurs fois ne force pas l’attribution.
5. Une fois **Comptabilisé** affiché, comparez la progression à la ligne **Bonus de parrainage** du relevé Facturation. Chaque ami admissible donne droit à 5 Go, jusqu’à cinq amis et 25 Go au total.
6. Si l’écart persiste, contactez l’assistance en privé avec l’adresse e-mail masquée, heure approximative d’inscription, URL d’invitation utilisée et libellé visible. Les motifs anti-abus restent privés même si le personnel peut examiner le cas.

<figure class="help-screenshot"><a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp"><img src="/screenshots/free-plan-at-a-glance-2026-10-12.webp" alt="Capacité du compte dosya après passage du parrainage à Comptabilisé." width="704" height="657" loading="lazy" decoding="async" /></a><figcaption>Ne confirmez la capacité qu’après l’affichage du statut public Comptabilisé pour le parrainage et le traitement quotidien. <a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

L’absence de récompense s’explique par une attribution manquante à l’inscription, **En attente d’activité**, **En cours d’examen**, **Conditions non remplies**, l’horaire quotidien, le plafond ou un écart de relevé ; une récompense comptée apparaît sous **Bonus de parrainage**.

Un parrainage jamais admissible expire après 30 jours. Une récompense comptée peut être reprise pendant la période de 30 jours si le compte invité est banni ou demande sa suppression.

Codes inconnus, auto-parrainages et comptes invités en doublon sont ignorés sans message à l’inscription. Visiter le lien après création du compte ne peut y rattacher rétroactivement cette inscription.

## Guides associés

- [Gagner du stockage par parrainage](/account/referral-storage)
- [Comprendre les capacités du forfait Gratuit](/account/free-plan-allowances)
- [Dépanner la facturation](/troubleshooting/billing)
- [Contacter l’assistance](/troubleshooting/contact-support)
