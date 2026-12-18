---
{
  "articleId": "hc-mobile-imessage-share-link",
  "locale": "fr",
  "revision": 1,
  "title": "Envoyer un lien dosya depuis l’app Messages",
  "summary": "Utilisez l’app dosya dans le tiroir de l’app Messages de l’iPhone pour choisir un fichier d’un espace de travail et insérer un lien de partage dans la conversation, avec expiration et mot de passe facultatif.",
  "category": "sharing",
  "articleSlug": "mobile-imessage-share-link",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "Vérification locale dans le code source le 18/12/2026, d’après apps/mobile/targets/imessage/{MessagesViewController,MessagesRootView,ShareLinkService,expo-target.config}.swift/js, apps/mobile/targets/_ui/{BrowserView,BrowserModel}.swift, apps/mobile/targets/_core/{APIClient,AppLock}.swift, apps/mobile/app.config.ts et apps/api/src/lib/share/create.ts. Non testé sur un vrai iPhone : le nom et l’emplacement du bouton des apps de Messages viennent d’iOS et varient selon les versions, et l’aperçu de la page de partage vu par les destinataires n’a pas été vérifié.",
  "related": [
    "hc-mobile-share",
    "hc-revoke-link",
    "hc-link-expiry",
    "hc-password-link",
    "hc-mobile-biometric-lock"
  ],
  "keywords": [
    "dosya iMessage",
    "envoyer un lien dosya dans Messages",
    "app iMessage dosya",
    "partager un lien de fichier dans Messages sur iPhone",
    "tiroir Messages dosya",
    "Déverrouiller dosya.dev Messages",
    "expiration et mot de passe d’un lien iMessage"
  ],
  "sourceRevision": 1,
  "sourceHash": "e6bba68d4e837a480d30a1824648ae37dde0334ff19874de81339f26e2cfbbe4"
}
---
L’application dosya pour iPhone comprend une petite app pour Messages. Elle vous permet de parcourir vos espaces de travail depuis une conversation, de toucher un fichier et d’obtenir un lien de partage saisi directement dans le champ du message. Le fichier lui-même n’est pas joint : les destinataires reçoivent un lien, ce qui fonctionne aussi bien avec iMessage qu’avec les SMS et les personnes équipées d’autres téléphones.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-imessage-share-link-help-workflow-2026-12-18.webp" data-light-href="/screenshots/mobile-imessage-share-link-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/mobile-imessage-share-link-help-workflow-2026-12-18-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-imessage-share-link-help-workflow-2026-12-18-dark.webp" type="image/webp" /><img src="/screenshots/mobile-imessage-share-link-help-workflow-2026-12-18.webp" alt="Quatre volets : ouvrir dosya depuis le tiroir des apps de Messages, choisir un fichier, régler les options du lien et envoyer le lien." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Toucher un fichier crée un nouveau lien de partage et le place dans votre message, prêt à être envoyé. <a class="workflow-map-full" href="/screenshots/mobile-imessage-share-link-help-workflow-2026-12-18.webp" data-light-href="/screenshots/mobile-imessage-share-link-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/mobile-imessage-share-link-help-workflow-2026-12-18-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Avant de commencer

Connectez-vous à l’application dosya sur le même iPhone. L’app Messages utilise cette connexion. Si vous êtes déconnecté, elle affiche « Connectez-vous à dosya pour l’utiliser ici. » avec un bouton **Ouvrir dosya**.

Votre rôle dans l’espace de travail doit permettre de créer des liens de partage, et les règles qu’un administrateur a définies pour les liens s’appliquent toujours. Les espaces de travail Vault et les dossiers placés sous un dossier verrouillé ne sont pas listés.

## Trouver votre fichier

Le nom de l’espace de travail, en haut, sert de menu quand vous êtes membre de plusieurs espaces de travail. Au premier niveau d’un espace de travail, vous voyez **Récents**, avec ses fichiers les plus récents, puis les dossiers et **Dans ce dossier**. Faites glisser le tiroir vers le haut pour l’afficher en pleine hauteur et obtenir un champ **Rechercher**. Messages retient l’espace de travail depuis lequel vous avez envoyé un lien en dernier.

## Paramètres du lien

La barre sous la liste indique ce qu’utilisera le prochain lien, par exemple « Expire · Par défaut ». Touchez **Options** pour ouvrir **Paramètres du lien** :

- **Expire :** **Par défaut** (le réglage propre à l’espace de travail), **24 heures**, **7 jours**, **30 jours**, **90 jours** ou **Jamais**. Avec le forfait Free, les liens durent 7 jours au plus, quel que soit votre choix.
- **Mot de passe (facultatif) :** 8 caractères au moins. Il ne s’applique qu’au prochain lien, puis il est effacé, tandis que votre choix d’expiration est conservé.

Après un envoi, la barre affiche la date d’expiration réellement attribuée au lien.

## Étapes

1. Ouvrez une conversation dans Messages et touchez le bouton des apps à côté du champ du message.
2. Choisissez **dosya** dans la liste des apps.
3. Choisissez l’espace de travail dans le menu du haut, puis ouvrez le dossier qui contient votre fichier.
4. Touchez **Options** si vous voulez une autre expiration ou un mot de passe, puis touchez **Terminer**.
5. Touchez le fichier. Un indicateur de chargement s’affiche sur sa ligne pendant la création du lien, puis le lien apparaît dans le champ du message.
6. Appuyez sur Envoyer dans Messages, puis vérifiez que la barre affiche l’expiration attendue.

Chaque toucher crée un lien distinct. Pour qu’un lien cesse de fonctionner plus tard, révoquez-le comme n’importe quel autre lien de partage.

## Avec le verrouillage de l’application

Quand le **Verrouillage de l’application** est configuré dans dosya et que l’application est verrouillée, le tiroir de Messages affiche un cadenas et **Déverrouiller dosya.dev** au lieu de vos espaces de travail et des noms de dossiers. Touchez **Ouvrir dosya**, déverrouillez, puis revenez à la conversation. Aucun lien n’est créé tant que le verrouillage est actif.

## Résultat attendu

Le champ du message contient un lien dosya, la personne le reçoit une fois que vous avez appuyé sur Envoyer, et la barre sous la liste affiche l’expiration réelle du lien.

## Guides associés

- [Partager un fichier dosya depuis votre téléphone](/sharing/mobile-share)
- [Révoquer un lien de partage](/sharing/revoke-link)
- [Définir l’expiration d’un lien et vérifier sa date effective](/sharing/link-expiry)
- [Protéger un lien de partage de fichier par mot de passe](/sharing/password-link)
- [Définir un code PIN et activer la biométrie sur mobile](/account/mobile-biometric-lock)
