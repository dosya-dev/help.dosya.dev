---
{
  "articleId": "hc-license-redeem",
  "locale": "fr",
  "revision": 1,
  "title": "Activer une licence de stockage ou un code promotionnel",
  "summary": "Activez une licence Gumroad ou un code promotionnel dosya en toute sécurité, confirmez l’offre et sa durée, puis vérifiez son apport dans le registre de stockage du compte.",
  "category": "account",
  "articleSlug": "redeem-license",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification locale effectuée le 2026-10-14 à partir de apps/web/src/pages/redeem.tsx, apps/api/src/pages/api/licenses/redemption-intents.ts, apps/api/src/pages/api/licenses/redemption-claims/[claim].ts et apps/api/src/pages/api/licenses/redemption-claims/[claim]/activate.ts. Aucune activation n’a été tentée en production.",
  "related": [
    "hc-license-manage",
    "hc-checkout-verify",
    "hc-storage-usage",
    "hc-contact-support"
  ],
  "keywords": [
    "activer une licence",
    "licence Gumroad",
    "code promotionnel",
    "offre de stockage",
    "activer un code",
    "stockage cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "9d60b77eae70f48d9c7414a801c7fea75b4a5540917693df4bda5f2a4e1b34ea"
}
---
La page d’activation accepte une **Licence Gumroad** ou un **Code promotionnel**, échange le code secret contre un jeton d’activation opaque à usage unique et ne conserve que ce jeton pendant la connexion.


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/redeem-license-workflow-map-2026-10-14.webp" data-light-href="/screenshots/redeem-license-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/redeem-license-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/redeem-license-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/redeem-license-workflow-map-2026-10-14.webp" alt="Processus d’activation : licence Gumroad ou code promotionnel, jeton sécurisé, confirmation du compte et état du stockage « Storage live »." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Saisissez le code secret une seule fois, poursuivez avec le jeton opaque, activez l’offre après vérification et vérifiez que le stockage est actif sur le compte prévu. <a class="workflow-map-full" href="/screenshots/redeem-license-workflow-map-2026-10-14.webp" data-light-href="/screenshots/redeem-license-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/redeem-license-workflow-map-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Étapes

1. Ouvrez `/redeem`, choisissez la bonne source et saisissez le code. Limites : 128 caractères pour Gumroad, 64 pour les codes promotionnels. Les caractères de contrôle sont refusés dans les deux cas. Les codes promotionnels suivent le format `DOSYA-…`.
2. Passez par **Sécurisation de votre code de licence**. La page indique que le code est échangé contre un jeton d’activation et n’est pas enregistré dans le navigateur.
3. Connectez-vous au compte dosya prévu ou créez-le, puis vérifiez son adresse e-mail. Sinon, l’activation est refusée avec **Verify your dosya.dev email before redeeming a license.**
4. Vérifiez le nom de l’offre, le stockage ajouté, le fournisseur, la période ou la date de fin et le total cumulé actuel. Confirmez l’activation une seule fois.
5. Vérifiez **Stockage actif**, puis ouvrez **Billing** → **Offres activées** et rapprochez le stockage ajouté de **Limite totale**.

Le jeton opaque est valable 15 minutes. Cinq essais de codes promotionnels inconnus bloquent l’accès 15 minutes. La création de jetons est limitée à 10 essais par IP et par heure. Si le fournisseur est indisponible, **We could not verify this license right now. Please try again.** s’affiche et le jeton reste utilisable. L’API autorise un nouvel essai en cas de conflit temporaire de réservation ou si le message **This redemption is already in progress. Please try again shortly.** s’affiche. Pour un jeton réservé à un autre compte ou un code utilisé, expiré, invalide ou indisponible, utilisez le compte détenteur ou un autre jeton valide.


<figure class="help-screenshot"><a href="/screenshots/storage-breakdown-2026-10-12.webp"><img src="/screenshots/storage-breakdown-2026-10-12.webp" alt="Registre de stockage montrant l’apport de l’offre utilisée et son effet sur Total limit, affiché en gras." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Comparez le stockage indiqué par Adds pour l’offre avec celui du registre pour ne pas confondre une activation en double ou obsolète avec du stockage supplémentaire. <a href="/screenshots/storage-breakdown-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

L’offre ajoute une seule fois les octets annoncés. Le code brut est absent de l’état de reprise du navigateur. La facturation consigne le cycle de vie du droit de stockage.

Si **This coupon code was already used** ou **Ce lien d’activation a expiré** s’affiche, obtenez un nouveau code valide. Utilisez **Activer une autre offre** uniquement pour une offre différente.

## Guides associés

- [Gérer les offres utilisées](/account/manage-license-storage)
- [Vérifier le stockage après une mise à niveau](/account/plan-verify-storage-upgrade)
