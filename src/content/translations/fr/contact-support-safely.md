---
{
  "articleId": "hc-contact-support-safely",
  "locale": "fr",
  "revision": 1,
  "title": "Que mettre dans une demande d’assistance dosya ?",
  "summary": "Préparez une demande d’assistance avec heure exacte, étapes et preuves expurgées, en gardant privés mots de passe, codes de récupération et clés API.",
  "category": "troubleshooting",
  "articleSlug": "contact-support-safely",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revue locale le 2026-10-14 de l’interface Obtenir de l’aide et Nouvelle demande d’assistance dans apps/web/src/pages/support.tsx, de la validation des pièces jointes dans apps/web/src/components/support/attach-images.tsx et des longueurs dans apps/api/src/lib/validation-policy.generated.ts. Limite : 5 Mio (5 242 880 octets), conforme à MAX_BYTES et à la constante partagée MB.",
  "related": [
    "hc-contact-support",
    "hc-support-privacy",
    "hc-suspicious-activity"
  ],
  "keywords": [
    "contenu d’une demande d’assistance dosya",
    "informations sûres pour une demande d’assistance",
    "expurger une capture pour l’assistance",
    "ne jamais partager les clés API avec l’assistance"
  ],
  "sourceRevision": 2,
  "sourceHash": "e1db40f21ffcd059bfdf272f41aeac16a50d7adfc9013e1b9d1d23e7c1140f9f"
}
---
Avant envoi depuis **Profil → Obtenir de l’aide**, notez action, heure exacte et fuseau, résultat attendu et réel, version du client et erreur visible. Retirez mots de passe, codes de connexion/récupération, clés API, cookies et jetons de liens privés du message et des pièces jointes.

Utilisez **Obtenir de l’aide** après connexion pour une aide propre au compte. Pour le processus complet, consultez [comment contacter l’assistance dosya](/troubleshooting/contact-support).

<figure class="help-screenshot">
  <a href="/screenshots/support-ticket-form-2026-10-12.webp"><img src="/screenshots/support-ticket-form-2026-10-12.webp" alt="Nouvelle demande d’assistance dosya avec objet concis, catégorie technique et détails d’un problème reproductible." width="1160" height="900" loading="lazy" decoding="async" /></a>
  <figcaption>Utilisez le formulaire Nouvelle demande d’assistance pour une conversation privée sur le compte. Relisez l’objet, la description et les images avant de choisir Créer une demande. <a href="/screenshots/support-ticket-form-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption>
</figure>

## Étapes : préparez les détails utiles à l’assistance

1. Depuis **Profil**, ouvrez **Obtenir de l’aide**, puis **Nouvelle demande**.
2. Dans **Objet**, nommez la tâche qui a échoué et son résultat en une ligne.
3. Dans **Description**, listez les actions exactes à l’origine du problème, dans l’ordre.
4. Ajoutez des lignes **Attendu** et **Réel** pour montrer l’écart.
5. Dans **Description**, ajoutez date, heure locale et fuseau, ainsi que la dernière réussite si le problème est intermittent.
6. Ajoutez la version de l’application dosya ou du navigateur, et le système d’exploitation.
7. Dans **Description**, collez l’erreur exacte après retrait des jetons, URL privées et données personnelles.

Utilisez un exemple inoffensif si la reproduction est sûre. Pour une importation ou un téléchargement : type, taille approximative, destination et progression visible du fichier. Pour un protocole ou une API : méthode, statut HTTP, horodatage et identifiant de requête expurgé.

## Informations à retirer

N’envoyez ni mot de passe, ni code de vérification, à deux facteurs ou de récupération, ni cookie de session, ni clé API, ni secret S3, ni identifiant WebDAV, ni URL de partage privée, ni numéro complet de carte. L’assistance dosya n’a pas besoin d’un secret d’authentification pour enquêter.

Si un secret figure dans le brouillon ou une capture, retirez la pièce jointe et expurgez le texte. S’il a été envoyé ou exposé, révoquez-le ou remplacez-le d’abord, puis prévenez l’assistance. Suivez [les étapes en cas d’activité suspecte](/account/suspicious-activity) si vous ne reconnaissez pas un accès au compte.

## Préparez une capture expurgée

- Capturez seulement la commande, l’état ou l’erreur expliquant le problème.
- Masquez noms de fichiers privés, e-mails, chemins personnels, données de paiement et jetons de lien.
- Vérifiez l’image expurgée en taille réelle avant ajout.
- Gardez libellé et erreur lisibles pour que l’assistance repère l’étape en échec.

Le formulaire accepte au plus trois images PNG, JPEG, WebP ou GIF par message, de 5 Mio (5 242 880 octets) maximum chacune ; il affiche « moins de 5 Mo ». Pour en savoir plus, consultez [comment partager des diagnostics sans risque](/troubleshooting/support-privacy).

## Résultat attendu

La demande décrit un problème reproductible avec assez de contexte non secret pour enquêter. Après réussite de **Créer une demande**, la conversation s’ouvre sous **Ouvert** ; gardez les preuves ultérieures dans ce fil.

## Guides associés

- [Contacter l’assistance avec les informations utiles](/troubleshooting/contact-support)
- [Partager des diagnostics avec l’assistance sans risque](/troubleshooting/support-privacy)
- [Réagir à une activité suspecte sur le compte](/account/suspicious-activity)
