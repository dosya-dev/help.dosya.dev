---
{
  "articleId": "hc-account-data-export",
  "locale": "fr",
  "revision": 1,
  "title": "Demander une exportation des données de votre compte",
  "summary": "Demandez une copie vérifiée des données du compte. Téléchargez le rapport et les ZIP sous sept jours. Respectez les limites liées au code, aux archives, à la conservation et aux réessais.",
  "category": "account",
  "articleSlug": "account-data-export",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification locale à partir de apps/web/src/components/account/privacy-section.tsx, apps/web/src/lib/data-rights.ts, apps/api/src/pages/api/me/data/index.ts, apps/api/src/pages/api/me/data/verify.ts et apps/api/src/lib/account/export/constants.ts le 2026-10-14. L’interface de production n’a pas été testée.",
  "related": [
    "hc-profile-settings",
    "hc-sessions"
  ],
  "keywords": [
    "exportation des données du compte",
    "confidentialité et accès au compte",
    "aide dosya",
    "stockage cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "8b36e26367ecb04636699785d4f2bc355a988a52ad829717934434e049a5b0bd"
}
---
Ouvrez **Profil → Confidentialité → Obtenir une copie de vos données** dans un navigateur où vous êtes connecté. Une clé API ne peut ni lire ni lancer cette demande pour votre compte.


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/account-data-export-workflow-map-2026-10-14.webp" data-light-href="/screenshots/account-data-export-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/account-data-export-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/account-data-export-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/account-data-export-workflow-map-2026-10-14.webp" alt="Commandes de confidentialité : Request it, validation par code à six chiffres, préparation, puis rapport et ZIP téléchargeables pendant sept jours." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Dans **Confidentialité**, le parcours passe par **En faire la demande**, puis **Confirmer**, avant de donner accès au rapport, au manifeste et aux archives numérotées, qui expirent après sept jours. <a class="workflow-map-full" href="/screenshots/account-data-export-workflow-map-2026-10-14.webp" data-light-href="/screenshots/account-data-export-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/account-data-export-workflow-map-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Étapes

1. Sélectionnez **En faire la demande**. dosya enregistre une demande d’accès avec un délai de réponse de 30 jours et envoie par e-mail un code de confirmation à six chiffres.
2. Saisissez le code sous **Nous vous avons envoyé un code par e-mail**, puis sélectionnez **Confirmer**. Il est valable 15 minutes. Vous pouvez demander un renvoi toutes les 60 secondes au maximum. Cinq erreurs invalident le code.
3. Gardez la page ouverte tant que **Your code was accepted and we are putting your copy together** s’affiche. Après 15 minutes de blocage, une erreur de préparation est signalée et **Réessayer** devient disponible.
4. Téléchargez le rapport lisible, le manifeste et toutes les archives ZIP numérotées affichées. Ces téléchargements expirent sept jours après leur création.
5. Si vous refaites la demande dans l’heure, dosya renvoie la copie existante au lieu de parcourir à nouveau le compte.

Le rapport contient les données du compte et des espaces de travail, ainsi que des données structurées en JSON/CSV. Les archives incluent vos fichiers importés si leur téléchargement est autorisé. Leur préparation se limite à 50 000 fichiers, avec 5 000 entrées ou 4 Gio par partie, et conserve au plus 10 000 activités récentes. Une livraison tronquée reste ouverte et précise ce qui reste à fournir.


<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="Champs d’identité du profil permettant de vérifier à quel compte connecté sera rattachée la demande de données personnelles." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Vérifiez l’adresse e-mail du profil avant de demander la copie, car la copie générée est rattachée à ce compte connecté. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

Le panneau **Confidentialité** enregistre la demande et son échéance. La réponse complète donne accès au rapport et à toutes les parties d’archive disponibles jusqu’à leur expiration. La demande ne modifie ni les fichiers, ni les paramètres, ni les sessions.

Si **That code is not correct** s’affiche, réessayez le code actuel avant le cinquième échec. Si **That code has expired. Request a new one.** s’affiche, utilisez **M’envoyer un code** à la fin du compte à rebours. Conservez la trace de la demande affichée quand une exportation a expiré. Cette trace à valeur juridique subsiste même après la disparition des liens de téléchargement.

## Guides associés

- [Vérifier les sessions actives](/account/sessions)
- [Supprimer un compte](/account/delete-account)
