---
{
  "articleId": "hc-share-email-message",
  "locale": "fr",
  "revision": 1,
  "title": "Envoyer un lien de partage par e-mail avec un message",
  "summary": "Envoyez par e-mail une URL dosya et un message de 500 caractères à 50 personnes maximum, puis interprétez le bilan détaillé du web et le résultat simplifié du mobile.",
  "category": "sharing",
  "articleSlug": "share-email-message",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Sources vérifiées localement le 2026-10-14 : apps/web/src/components/share-modal.tsx, apps/mobile/src/share/CreateShareSheet.tsx, apps/mobile/src/share/hooks.ts, apps/api/src/lib/share/email.ts, apps/api/src/pages/api/files/[id]/share-email.ts et apps/api/src/pages/api/files/share-message-cap.unit.test.ts. Production : aucun e-mail envoyé.",
  "related": [
    "hc-create-link",
    "hc-link-activity"
  ],
  "keywords": [
    "message e-mail avec lien de partage",
    "envoyer un fichier cloud par e-mail",
    "destinataires du partage de fichiers",
    "partage dosya par e-mail"
  ],
  "sourceRevision": 6,
  "sourceHash": "874a252ad81f323f577bf9272123dddf4765654a136a06f9adaa54ac3b2e1f01"
}
---
dosya peut créer une URL de partage, l’envoyer à une liste d’adresses et ajouter un message personnel dans le même e-mail reprenant votre identité visuelle. Ce texte donne du contexte. Les contrôles d’accès restent l’expiration, le mot de passe, la lecture seule, les limites de téléchargement et la vérification des destinataires.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/share-email-message-workflow-map-2026-10-14.webp" data-light-href="/screenshots/share-email-message-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/share-email-message-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/share-email-message-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/share-email-message-workflow-map-2026-10-14.webp" alt="Processus de partage par e-mail : destinataires, message de longueur limitée, règles du lien et résultat d’envoi." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Donnez le contexte utile dans le message, transmettez les secrets par un autre canal et contrôlez l’accès avec les paramètres du lien. <a class="workflow-map-full" href="/screenshots/share-email-message-workflow-map-2026-10-14.webp" data-light-href="/screenshots/share-email-message-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/share-email-message-workflow-map-2026-10-14-dark.webp">Agrandir la capture</a>.</figcaption></figure>

## Limites et fonctionnement de l’envoi

Un lien accepte au plus 50 adresses e-mail uniques normalisées. Le message facultatif est limité à 500 caractères après retrait des espaces aux extrémités. Au-delà, l’API refuse avec **Message is too long (max 500 characters)** avant de créer le partage. N’y mettez ni mot de passe du lien, ni code, ni contenu confidentiel : chaque destinataire sélectionné le reçoit.

L’envoi exige le droit **Créer des liens de partage** et l’accès à la cible. Les règles de l’espace de travail et les limites du forfait gratuit s’appliquent. Les destinataires inscrits peuvent aussi recevoir un élément dans la boîte de l’application et une notification push. Les destinataires externes reçoivent l’e-mail contenant l’URL.

## Étapes

1. Ouvrez **Partager** pour le fichier ou dossier. Sur le web, vous pouvez sélectionner plusieurs fichiers pour envoyer un lien de lot.
2. Choisissez **Par e-mail** dans la boîte web ou **Envoyer par e-mail** dans le volet mobile.
3. Ajoutez les adresses prévues dans **Destinataires** ou **À**. Retirez toute puce correspondant à une personne qui ne doit pas recevoir le partage.
4. Saisissez un texte bref dans **Message**, par exemple l’action attendue et l’échéance. Ne dépassez pas 500 caractères.
5. Décidez d’activer **Seules ces personnes peuvent l’ouvrir.** Si l’option est cochée, chaque destinataire doit vérifier l’adresse invitée. Sinon, toute personne recevant l’URL transmise peut l’utiliser.
6. Vérifiez **Expire dans** ou **Expire**, puis configurez le mot de passe et les restrictions de téléchargement.
7. Appuyez sur **Envoyer** sur le web ou **Envoyer à N personnes** sur mobile.
8. Lisez le résultat avant de fermer. Sur le web, un envoi entièrement réussi indique **Partagé avec N destinataires.** Un envoi partiel nomme les adresses non jointes. Le mobile affiche **Message envoyé** après toute réponse HTTP réussie.

<figure class="help-screenshot"><a href="/screenshots/share-activity-overview-2026-10-12.webp"><img src="/screenshots/share-activity-overview-2026-10-12.webp" alt="Statistiques du lien après envoi : vérification des destinataires, ouvertures et téléchargements, sans suivi du transport de l’e-mail." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Les statistiques commencent à la vérification des destinataires et à l’accès au lien. Elles ne confirment pas la réception du message personnel par e-mail. <a href="/screenshots/share-activity-overview-2026-10-12.webp">Agrandir la capture</a>.</figcaption></figure>

## Interprétez le résultat d’envoi

Le web affiche **Partage privé envoyé** pour un envoi restreint, **Partage envoyé** pour un envoi public. Si certains messages échouent, il indique **Envois réussis : X sur N. Destinataires non joints : adresse...**. Ces échecs n’annulent ni les e-mails envoyés ni le lien déjà créé.

Le mobile ignore les données reçues : le nombre d’envois et la liste des adresses en échec. Il affiche **Message envoyé** pour une réponse HTTP réussie, même partielle. Utilisez le web pour savoir quelles adresses ont échoué. Si tous les envois échouent, le serveur renvoie **Could not send email** aux deux clients. Consultez **Partagé** avant de réessayer : le lien est créé avant l’envoi des e-mails.

Côté propriétaire, **Journal d’accès** suit ouvertures et téléchargements, pas la livraison SMTP. Sur un lien restreint, le volet **Invité** passe de **Pas encore ouvert** à **Vérifié** après validation du code. Un partage public par e-mail ne prouve pas quel détenteur de boîte a utilisé une URL transmise.

## Résultat attendu

Chaque adresse jointe reçoit la même URL, soumise aux contrôles définis, et le message écrit. Le web détaille l’envoi complet ou partiel ; le mobile confirme seulement la réussite de la requête. Les statistiques commencent à la vérification, à l’ouverture ou au téléchargement.

## Guides associés

- [Créer un lien](/sharing/create-link)
- [Consulter l’activité du lien](/sharing/link-activity)