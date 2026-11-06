---
{
  "articleId": "hc-share-recipient-verification",
  "locale": "fr",
  "revision": 1,
  "title": "Utiliser un code de vérification de destinataire",
  "summary": "Utilisez le code e-mail à six chiffres d’un partage privé, en tenant compte des 10 minutes annoncées et des 15 minutes réellement acceptées par le serveur.",
  "category": "sharing",
  "articleSlug": "share-recipient-verification",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Sources vérifiées localement le 2026-10-14 : apps/mobile/app/s/[token].tsx, apps/api/src/lib/share/recipients.ts, apps/api/src/lib/share/email.ts, apps/api/src/lib/auth.ts, apps/api/src/pages/api/share/[token]/request-code.ts et apps/api/src/pages/api/share/[token]/verify-code.ts. Production : aucun code demandé.",
  "related": [
    "hc-create-link",
    "hc-link-activity"
  ],
  "keywords": [
    "vérification du destinataire du partage",
    "code d’accès au fichier partagé",
    "code de partage privé",
    "partage sécurisé de fichiers"
  ],
  "sourceRevision": 6,
  "sourceHash": "3713bf8eacac70188d6c0619652d3379e485f96ea9a26dc0f8bfca0149916204"
}
---
Un partage privé dosya s’ouvre après preuve d’accès à une adresse invitée au lien. Le serveur accepte le code à six chiffres pendant 15 minutes. Une vérification réussie autorise ce navigateur ou cette application pendant 30 minutes. Aucun compte dosya n’est requis.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/share-recipient-verification-workflow-map-2026-10-14.webp" data-light-href="/screenshots/share-recipient-verification-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/share-recipient-verification-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/share-recipient-verification-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/share-recipient-verification-workflow-map-2026-10-14.webp" alt="Parcours du lien privé : adresse e-mail invitée, code à six chiffres, puis fichier partagé déverrouillé." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Utilisez vite l’adresse invitée et le dernier code. L’e-mail annonce 10 minutes, mais le serveur en accepte actuellement 15. <a class="workflow-map-full" href="/screenshots/share-recipient-verification-workflow-map-2026-10-14.webp" data-light-href="/screenshots/share-recipient-verification-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/share-recipient-verification-workflow-map-2026-10-14-dark.webp">Agrandir la capture</a>.</figcaption></figure>

## Avant de saisir un code

Ce contrôle n’apparaît que sur un lien créé avec **Seules ces personnes peuvent l’ouvrir**. Saisissez l’adresse invitée exacte : dosya compare une valeur normalisée en minuscules. La réponse est toujours **If that address was invited, a code is on its way.**, que l’adresse figure dans la liste ou non, pour ne pas révéler les destinataires.

Une nouvelle demande remplace le code en attente. Chaque code tolère cinq essais incorrects. Les demandes sont limitées à cinq par lien et adresse IP du visiteur en 15 minutes ; les vérifications, à dix sur la même période. Ces limites de routes sont distinctes des cinq erreurs permises par code.

## Étapes

1. Ouvrez l’URL du partage privé. Sur mobile, l’écran indique **Ce lien vous est réservé**.
2. Saisissez l’adresse à laquelle le partage a été envoyé et choisissez **M’envoyer un code**.
3. Trouvez l’e-mail intitulé **Your dosya.dev access code**. Il nomme l’expéditeur ou l’élément si ces informations sont disponibles. Il annonce actuellement 10 minutes de validité, mais le serveur conserve et accepte le code pendant 15 minutes.
4. Revenez à la même page de partage et saisissez les six chiffres du code actuel.
5. Choisissez **Vérifier**. dosya actualise le partage après avoir créé l’autorisation destinataire propre à cette URL.
6. Si le lien exige aussi un mot de passe, passez le contrôle distinct **Mot de passe requis**.
7. Ouvrez ou téléchargez le fichier selon les droits. La lecture seule exclut les téléchargements même après vérification d’identité.

<figure class="help-screenshot"><a href="/screenshots/share-activity-overview-2026-10-12.webp"><img src="/screenshots/share-activity-overview-2026-10-12.webp" alt="Activité d’un lien restreint, destinataires marqués Vérifié ou Non ouvert après utilisation du code e-mail." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Un code valide marque l’adresse invitée comme vérifiée pour le propriétaire, mais les lignes du journal d’accès restent anonymes. <a href="/screenshots/share-activity-overview-2026-10-12.webp">Agrandir la capture</a>.</figcaption></figure>

## Résolvez les problèmes de vérification

- **That code is not correct** consomme un des cinq essais. Vérifiez le dernier message et retapez les six chiffres.
- **That code has expired. Request a new one.** signifie que plus de 15 minutes se sont écoulées. Revenez à l’adresse et demandez un nouveau code.
- **Too many incorrect codes. Request a new one.** apparaît après le cinquième essai incorrect et impose un nouveau code.
- **Request a new code to continue** signifie qu’aucun code actif n’est enregistré pour ce destinataire.
- **Could not send the code. Try again shortly.** indique que l’e-mail n’a pas pu être envoyé. Attendez avant une autre demande.
- Une réponse de limitation impose le délai indiqué. Des clics répétés ne prolongent pas l’ancien code.

La réussite marque l’adresse comme vérifiée et envoie au créateur du partage un événement dans l’application nommant l’adresse e-mail invitée validée. L’autorisation expire après 30 minutes : une visite ultérieure peut demander un autre code, même si la liste du propriétaire indique encore **Vérifié**.

Les 10 minutes annoncées dans l’e-mail ne correspondent pas aux 15 minutes du serveur. Entre les minutes 11 et 15, le dernier code peut réussir s’il reste des essais et si le lien est disponible. En demander un autre le remplace aussitôt. Après les 15 minutes du serveur, l’erreur de code expiré s’applique.

## Résultat attendu

L’élément partagé ne se charge qu’après validation du code actuel d’une boîte e-mail invitée. Les adresses non invitées n’accèdent pas au contenu, les codes épuisés ou expirés sont refusés et l’URL transmise seule ne suffit pas.

## Guides associés

- [Créer un lien](/sharing/create-link)
- [Consulter l’activité du lien](/sharing/link-activity)