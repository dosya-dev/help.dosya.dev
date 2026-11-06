---
{
  "articleId": "hc-share-recipient-open-link",
  "locale": "fr",
  "revision": 1,
  "title": "Ouvrir un lien de partage dosya pour la première fois",
  "summary": "Ouvrez l’URL dosya.dev entière, distinguez les contrôles de destinataire et de mot de passe des erreurs bloquant le lien, puis vérifiez l’élément révélé avant d’agir.",
  "category": "sharing",
  "articleSlug": "share-recipient-open-link",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Comportement vérifié dans les sources locales le 2026-10-14 ; déploiement en production non vérifié. Sources : src/pages/s/[token].astro, src/components/share/ShareShell.astro, apps/api/src/pages/api/share/[token].ts, apps/api/src/pages/api/share/[token]/meta.ts.",
  "related": [
    "hc-unavailable-link",
    "hc-share-recipient-verification"
  ],
  "keywords": [
    "ouvrir un lien de partage reçu",
    "accès du destinataire au lien de partage",
    "aide dosya",
    "partage de fichiers"
  ],
  "sourceRevision": 5,
  "sourceHash": "e4f656d098689b905f091ac8259ca4e3074f50aab24d89d2de51ad494af85dcf"
}
---
Un partage public dosya utilise `/s/<token>` sans exiger de compte. Traitez l’URL entière comme une donnée sensible, puis suivez le contrôle ou le statut bloquant affiché.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/share-recipient-open-link-help-workflow-2026-10-14.webp" data-light-href="/screenshots/share-recipient-open-link-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/share-recipient-open-link-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/share-recipient-open-link-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/share-recipient-open-link-help-workflow-2026-10-14.webp" alt="Quatre étapes : vérifier l’URL dosya complète, passer les contrôles d’adresse e-mail puis de mot de passe, et vérifier l’élément révélé avant usage." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Ouvrez l’URL exacte au porteur sans compte, passez uniquement les contrôles présentés et vérifiez le partage révélé avant aperçu ou téléchargement. <a class="workflow-map-full" href="/screenshots/share-recipient-open-link-help-workflow-2026-10-14.webp" data-light-href="/screenshots/share-recipient-open-link-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/share-recipient-open-link-help-workflow-2026-10-14-dark.webp">Agrandir la capture</a>.</figcaption></figure>

## Étapes

1. Vérifiez le chemin `dosya.dev/s/` attendu et la présence du long jeton entier. Les liens coupés sur plusieurs lignes d’e-mail donnent souvent **Invalid share link** ou **Link unavailable**.
2. Ouvrez l’URL dans un navigateur à jour. Aucun compte dosya n’est nécessaire. La page est volontairement exclue de l’indexation des moteurs de recherche.
3. Si la page indique **This file was shared privately**, saisissez l’adresse e-mail invitée et vérifiez son code. Pour un lien restreint et protégé par mot de passe, l’adresse e-mail est vérifiée en premier.
4. Si la page demande **Password**, obtenez-le par le canal distinct convenu avec l’expéditeur, puis choisissez **Unlock**. Le verrouillage complet masque nom, taille, compteurs et expéditeur avant validation.
5. Face à **Link expired**, **Link revoked**, **File deleted** ou **Region restricted**, cessez les essais et envoyez ce titre exact au propriétaire. Lui seul peut fournir un autre lien ou contenu utilisable.
6. Après accès, vérifiez nom, taille, type, expiration et ligne de l’expéditeur en haut avant de consulter ou télécharger. Utilisez **Copy link** seulement si l’expéditeur autorise la transmission.

<figure class="help-screenshot"><a href="/screenshots/password-recipient-2026-10-10.webp"><img src="/screenshots/password-recipient-2026-10-10.webp" alt="Page du destinataire demandant le mot de passe ou la vérification avant d’afficher les détails du partage protégé." width="660" height="600" loading="lazy" decoding="async" /></a><figcaption>Suivez le contrôle affiché pour ce lien. Si les deux sont actifs, l’accès restreint est vérifié avant le mot de passe. <a href="/screenshots/password-recipient-2026-10-10.webp">Agrandir la capture</a>.</figcaption></figure>

## Résultat attendu

Le navigateur révèle le partage prévu et ses contrôles actuels, ou affiche un état bloquant précis qui indique à l’expéditeur ce qu’il doit modifier.

Le message générique **Something went wrong**, accompagné de **Could not load the shared file.**, indique un problème de réseau ou de service. Actualisez la page.
**Tout détenteur de l’URL peut ouvrir un lien public au porteur.**

## Guides associés

- [Ouvrir un lien indisponible](/sharing/unavailable-link)
- [Vérifier l’identité du destinataire](/sharing/share-recipient-verification)