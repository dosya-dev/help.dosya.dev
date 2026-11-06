---
{
  "articleId": "hc-account-deletion",
  "locale": "fr",
  "revision": 1,
  "title": "Supprimer votre compte dosya",
  "summary": "Vérifiez les données supprimées, levez les blocages liés aux espaces de travail, planifiez la suppression avec un code reçu par e-mail ou annulez-la pendant le délai d’attente.",
  "category": "account",
  "articleSlug": "delete-account",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification de l’aperçu, de la confirmation, du délai d’attente et de l’annulation de la suppression dans l’application web locale et l’API à jour le 2026-10-12. La capture utilise des données de compte représentatives et isolées.",
  "related": [
    "hc-profile-settings",
    "hc-password-reset",
    "hc-two-factor-recovery"
  ],
  "keywords": [
    "supprimer le compte",
    "fermer le compte",
    "suppression du compte",
    "code de suppression",
    "annuler la suppression",
    "espace de travail dont vous êtes propriétaire"
  ],
  "sourceRevision": 1,
  "sourceHash": "ab1fbb24ad2969ff9f957736ee59f32bf64155d3705c173c0e3fc2e97a2a7882"
}
---
La suppression efface définitivement votre compte et ses données après un délai d’attente. dosya affiche un récapitulatif avant d’envoyer le code de confirmation. Vous pouvez ainsi copier vos données et régler les questions de propriété des espaces de travail au préalable.

## Avant de commencer

- Téléchargez les fichiers, documents de facturation et informations de compte à conserver.
- Vérifiez chaque espace de travail dont vous êtes propriétaire. La présence d’autres membres bloque la suppression : transférez la propriété ou retirez ces membres.
- Pour arrêter un forfait payant ou quitter un seul espace de travail, utilisez plutôt ses commandes de facturation ou de gestion des membres.
- Gardez l’accès à l’adresse e-mail de votre compte. dosya y envoie un code de confirmation à six chiffres.
- Ne commencez pas tant que des importations, transferts ou téléchargements importants sont en cours.

## Étapes : vérifiez et planifiez la suppression du compte

1. Connectez-vous à dosya et ouvrez **Profil**.
2. Sélectionnez **Supprimer le compte**.
3. Lisez le récapitulatif. Vérifiez le nombre d’espaces de travail détenus et de fichiers, ainsi que le délai d’attente et les blocages.
4. Si un espace de travail bloque la suppression, ouvrez-le et transférez sa propriété ou retirez les membres restants. Revenez à la page de suppression et actualisez le récapitulatif.
5. Sélectionnez l’option d’envoi du code de confirmation.
6. Ouvrez le message reçu à l’adresse e-mail de votre compte et saisissez le code à six chiffres. Le code expire : demandez-en un autre s’il n’est plus accepté.
7. Confirmez la demande de suppression. dosya planifie la suppression et vous déconnecte.

<figure class="help-screenshot"><a href="/screenshots/account-delete-review-2026-10-12.webp"><img src="/screenshots/account-delete-review-2026-10-12.webp" alt="Page de suppression du compte dosya : espaces de travail détenus, fichiers, délai et blocages liés aux espaces de travail avant confirmation." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Lisez tout le récapitulatif de suppression avant de demander le code par e-mail. Les valeurs affichées ici sont des données représentatives et isolées. <a href="/screenshots/account-delete-review-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

dosya confirme la planification de la suppression, affiche sa date définitive et vous déconnecte. Le délai d’attente en vigueur figure dans votre propre récapitulatif de suppression. Ne le calculez pas à partir de ce guide.

Vous pouvez vous reconnecter avant cette échéance et annuler la suppression planifiée. Une fois l’annulation confirmée, votre compte reste actif et vous pouvez l’utiliser normalement.

## Limites et conséquences

- Cette action concerne tout le compte. Elle va au-delà de la résiliation d’un abonnement ou du départ d’un espace de travail.
- La suppression ne peut pas être planifiée si un espace de travail dont vous êtes propriétaire compte encore d’autres membres.
- Tout ce qui figure dans le récapitulatif de suppression est détruit à la fin du délai. Considérez cette échéance comme définitive.
- Le code confirme seulement l’accès à l’adresse e-mail. Il ne lève pas les blocages liés aux espaces de travail.
- Si vous utilisez Vault, faites les copies locales nécessaires tant que vous pouvez encore déverrouiller les fichiers chiffrés.

## Dépannage

**La page indique qu’un espace de travail bloque la suppression.** Ouvrez cet espace. Transférez sa propriété à un membre approprié s’il doit continuer à exister, ou retirez les autres membres s’il doit être supprimé avec votre compte. Rechargez ensuite le récapitulatif.

**Vous n’avez pas reçu le code.** Vérifiez l’adresse e-mail affichée, les courriers indésirables et les dossiers de filtrage. Attendez quelques minutes, puis demandez un autre code. Utilisez uniquement le dernier code valide reçu.

**Le code est refusé.** Saisissez les six chiffres sans espace avant ni après. Demandez un nouveau code si le précédent a expiré ou si vous en avez demandé un autre entre-temps.

**Vous avez changé d’avis.** Connectez-vous avant l’échéance de suppression affichée et utilisez l’action d’annulation. Si l’échéance est déjà passée, cette procédure ne permet plus d’annuler la suppression.

**Pour mettre fin à la facturation.** Allez aux paramètres de facturation de l’espace de travail concerné. Ne planifiez pas la suppression du compte uniquement pour arrêter un forfait.

## Guides associés

- [Modifier les paramètres de votre profil](/account/profile-settings)
- [Réinitialiser votre mot de passe](/account/reset-password)
- [Récupérer l’accès lorsque l’authentification à deux facteurs est indisponible](/account/two-factor-recovery)
