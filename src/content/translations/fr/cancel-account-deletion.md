---
{
  "articleId": "hc-cancel-account-deletion",
  "locale": "fr",
  "revision": 1,
  "title": "Annuler la suppression programmée d’un compte",
  "summary": "Annulez la suppression pendant le délai de récupération de 30 jours pour conserver le compte et ses fichiers. Découvrez pourquoi un abonnement déjà résilié le reste.",
  "category": "account",
  "articleSlug": "cancel-account-deletion",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérifié dans apps/web/src/pages/profile/delete.tsx, apps/web/src/components/deletion-banner.tsx, apps/api/src/pages/api/me/delete-cancel.ts, apps/api/src/pages/api/me.ts et apps/api/src/lib/account/preview.ts. Aucune action sur un compte de production, les e-mails ou le prestataire de facturation. Correction ciblée des sources vérifiée le 2026-10-22 dans apps/api/src/pages/api/me.ts, apps/api/src/lib/auth/credential-revocation.ts, apps/api/src/pages/api/me/delete.password.unit.test.ts, apps/web/src/pages/profile/delete.tsx, apps/api/src/lib/account/preview.ts et apps/api/src/lib/account/purge.ts : la programmation conserve l’identifiant de l’appelant et les identifiants liés du même appareil, mais révoque les autres. La suppression des espaces de travail vise ceux dont le compte est propriétaire et qui n’ont aucun autre membre. La date de révision de l’article complet et les captures existantes conservent leur portée initiale. Aucune action sur un compte ou la facturation.",
  "related": [
    "hc-profile-settings",
    "hc-sessions"
  ],
  "keywords": [
    "annuler la suppression du compte",
    "délai de récupération de 30 jours",
    "restaurer un compte dosya",
    "suppression d’un compte de stockage cloud"
  ],
  "sourceRevision": 7,
  "sourceHash": "8505dfacfacf4c356fe1b3dede74e98ffdec251bfde91d4f9ef473f4c0f1b1ff"
}
---
Lorsque vous confirmez la suppression du compte, elle est programmée pour **30 jours** plus tard, sans effacer les fichiers immédiatement. Après votre reconnexion, dosya affiche une bannière persistante avec la date exacte de suppression et les jours restants. L’annulation doit être explicite : vous connecter pour télécharger un dernier fichier n’annule pas la suppression.

Utilisez **Annuler la suppression** avant la date prévue. L’annulation efface les horodatages de suppression et le compteur de tentatives, invalide tout code de suppression non utilisé et conserve le compte, les espaces de travail concernés et les fichiers.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cancel-account-deletion-workflow-map-2026-10-14.webp" data-light-href="/screenshots/cancel-account-deletion-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/cancel-account-deletion-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cancel-account-deletion-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/cancel-account-deletion-workflow-map-2026-10-14.webp" alt="Processus d’annulation avant l’échéance via la bannière persistante indiquant la date et la commande Cancel deletion de la page Profile, sur l’écran en anglais." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Lisez la date prévue dans la bannière, ouvrez la page de suppression et annulez pendant le délai de 30 jours. <a class="workflow-map-full" href="/screenshots/cancel-account-deletion-workflow-map-2026-10-14.webp" data-light-href="/screenshots/cancel-account-deletion-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/cancel-account-deletion-workflow-map-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Étapes

1. Utilisez le compte à supprimer. La session ou le jeton ayant servi à programmer la suppression et les identifiants liés restent actifs. Les autres sessions de navigateur, jetons mobiles et identifiants d’extension liés sont révoqués. Dans la session de navigateur utilisée pour la programmation, continuez sans vous reconnecter. Sur un autre appareil, connectez-vous à ce compte.
2. Lisez la bannière : **Your account is scheduled for deletion on [date] — [n] days left.** Sélectionnez son lien **Annuler la suppression**.
3. Sur **Profil → Supprimer le compte**, vérifiez la mention **Suppression programmée** et la même date. La page indique aussi **Nothing has been deleted yet.**
4. Sélectionnez **Annuler la suppression**. Aucun code par e-mail ni confirmation du mot de passe n’est requis pour empêcher la suppression.
5. Attendez le message **Deletion cancelled — Your account will not be deleted.**
6. Vérifiez que la section de suppression programmée disparaît. La bannière globale doit disparaître après actualisation de l’état du compte. Rechargez une fois la page si elle reste affichée temporairement.
7. Ouvrez un espace de travail que vous vous attendez à retrouver et un fichier connu pour vérifier que l’accès est maintenu.

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="Profil affiché en anglais pour vérifier l’adresse e-mail du compte dont vous annulez la suppression programmée." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Après votre reconnexion, vérifiez l’adresse e-mail du profil pour annuler la suppression du bon compte. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Éléments conservés après l’annulation

L’aperçu compte les fichiers, corbeille comprise, des espaces de travail qui seraient supprimés avec le compte. Les fichiers importés dans l’espace de travail d’un tiers sont exclus de ce décompte et subsistent sous une identité de compte supprimé. L’annulation avant l’exécution du processus de purge préserve le compte et ses données encore présentes en l’état.

La programmation de la suppression déclenche aussi une tentative de résiliation immédiate de l’abonnement Stripe pour éviter toute facturation pendant le délai de récupération. **Annuler la suppression ne réactive pas cet abonnement.** Après récupération du compte, ouvrez **Billing** et vérifiez si un nouvel abonnement ou une autre option payante est nécessaire.

À l’échéance, un processus horaire peut lancer la purge définitive. Une fois le compte et les données des espaces de travail dont il est propriétaire et qui n’ont aucun autre membre supprimés, l’assistance ne peut pas les restaurer au moyen de cette action d’annulation. Considérez la date affichée comme l’échéance, sans attendre la dernière heure.

## Dépannage

**No deletion is scheduled for this account.** signifie que le serveur n’a plus d’horodatage de suppression en attente. Actualisez le profil et vérifiez l’adresse e-mail du compte connecté : la suppression peut déjà avoir été annulée ou effectuée.

Si le bouton signale une autre erreur et que la bannière reste affichée, réessayez dans une session classique de navigateur dans laquelle vous êtes connecté. Les clés API ne peuvent pas annuler la suppression du compte. Communiquez à l’assistance la date exacte prévue et le texte de l’erreur, sans mot de passe, code de suppression ni cookie de session.

## Résultat attendu

La bannière et la date de suppression disparaissent. Le compte et les fichiers encore présents dans le cloud restent accessibles. La rubrique de facturation **Billing** indique si vous devez réactiver un service payant.

## Guides associés

- [Modifier les paramètres du profil](/account/profile-settings)
- [Examiner les sessions](/account/sessions)
