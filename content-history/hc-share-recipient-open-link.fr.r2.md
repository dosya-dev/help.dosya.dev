---
{
  "articleId": "hc-share-recipient-open-link",
  "locale": "fr",
  "revision": 2,
  "title": "Ouvrir un lien de partage dosya pour la première fois",
  "summary": "Ouvrez l’URL dosya.dev complète, distinguez les vérifications (destinataire, mot de passe) des erreurs qui bloquent le lien, puis contrôlez l’élément partagé avant de l’utiliser.",
  "category": "sharing",
  "articleSlug": "share-recipient-open-link",
  "status": "published",
  "lastReviewed": "2026-11-27",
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
  "sourceRevision": 6,
  "sourceHash": "2817ad5e397f637114a492d796b7c2c0f01f47f78272fa46a49bf3da68a1e1e5"
}
---
Un lien de partage public dosya a la forme `/s/<token>` et ne demande pas de compte. Traitez l’URL complète comme une donnée sensible, puis suivez la vérification ou le blocage affiché.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/share-recipient-open-link-help-workflow-2026-10-14.webp" data-light-href="/screenshots/share-recipient-open-link-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/share-recipient-open-link-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/share-recipient-open-link-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/share-recipient-open-link-help-workflow-2026-10-14.webp" alt="Quatre étapes : vérifier l’URL dosya complète, passer les contrôles d’adresse e-mail puis de mot de passe, et contrôler l’élément partagé avant de l’utiliser." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Ouvrez l’URL exacte, sans compte, passez uniquement les vérifications demandées et contrôlez le partage affiché avant de le prévisualiser ou de le télécharger. <a class="workflow-map-full" href="/screenshots/share-recipient-open-link-help-workflow-2026-10-14.webp" data-light-href="/screenshots/share-recipient-open-link-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/share-recipient-open-link-help-workflow-2026-10-14-dark.webp">Agrandir la capture</a>.</figcaption></figure>

## Étapes

1. Vérifiez que l’adresse utilise le chemin `dosya.dev/s/` attendu et contient le long jeton entier. Les liens coupés sur plusieurs lignes d’un e-mail donnent souvent **Invalid share link** ou **Link unavailable**.
2. Ouvrez l’URL dans un navigateur à jour. Aucun compte dosya n’est nécessaire. La page est volontairement exclue de l’indexation des moteurs de recherche.
3. Si la page indique **This file was shared privately**, saisissez l’adresse e-mail invitée et vérifiez son code. Pour un lien à la fois restreint et protégé par mot de passe, la vérification de l’adresse e-mail apparaît en premier.
4. Si la page demande **Mot de passe**, obtenez-le auprès de l’expéditeur par le canal distinct convenu, puis choisissez **Déverrouiller**. Le verrouillage complet masque le nom du fichier, la taille, les compteurs et l’expéditeur tant que cette étape n’a pas réussi.
5. Si vous voyez **Lien expiré**, **Lien révoqué**, **Fichier supprimé** ou **Region restricted**, arrêtez de réessayer et envoyez ce titre exact au propriétaire. Lui seul peut fournir un autre lien ou contenu utilisable.
6. Une fois l’accès obtenu, vérifiez le nom, la taille, le type, l’expiration et la ligne de l’expéditeur dans la barre supérieure avant de prévisualiser ou de télécharger. Utilisez **Copier l’URL** seulement si l’expéditeur autorise la transmission.

<figure class="help-screenshot"><a href="/screenshots/password-recipient-2026-10-10.webp"><img src="/screenshots/password-recipient-2026-10-10.webp" alt="Page du destinataire demandant le mot de passe ou la vérification avant d’afficher les détails du partage protégé." width="660" height="600" loading="lazy" decoding="async" /></a><figcaption>Suivez le contrôle affiché pour ce lien. Si les deux sont actifs, l’accès restreint est vérifié avant le mot de passe. <a href="/screenshots/password-recipient-2026-10-10.webp">Agrandir la capture</a>.</figcaption></figure>

## Résultat attendu

Le navigateur affiche le partage attendu et ses réglages actuels, ou un état bloquant précis qui indique à l’expéditeur ce qu’il doit modifier.

**Le message générique **Something went wrong**, accompagné de **Could not load the shared file.** Try refreshing the page., indique un problème de réseau ou de service.**
**Tout détenteur de l’URL peut ouvrir un lien public au porteur.**

Si vous avez un compte dosya, vous pouvez garder votre propre copie du fichier partagé. Consultez [Enregistrer un fichier partagé dans votre propre dosya](/sharing/share-recipient-save-to-dosya).

## Guides associés

- [Ouvrir un lien indisponible](/sharing/unavailable-link)
- [Utiliser la vérification du destinataire](/sharing/share-recipient-verification)
