---
{
  "articleId": "hc-mobile-biometric-lock",
  "locale": "fr",
  "revision": 2,
  "title": "Définir un code PIN et activer la biométrie sur mobile",
  "summary": "Protégez l’application avec un code PIN à six chiffres, ajoutez Face ID ou une empreinte et récupérez l’accès si vous oubliez le code.",
  "category": "account",
  "articleSlug": "mobile-biometric-lock",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "Traduction comparée le 08/11/2026 au guide anglais de révision 7 et à ses étapes. Les contrôles de la source sont décrits dans la vérification du guide anglais. Aucun essai avec un compte réel ni sur un appareil physique n’a été effectué pour cette traduction.",
  "related": [
    "hc-mobile-signin",
    "hc-sessions",
    "hc-mobile-switch-account"
  ],
  "keywords": [
    "code PIN mobile",
    "Face ID",
    "verrouillage par empreinte",
    "code PIN oublié",
    "délai de verrouillage"
  ],
  "sourceRevision": 7,
  "sourceHash": "3c6e6dc7e9aa0ee2656c91f8b577798ec3932c64805ca95717a90ecd826541f7"
}
---
Le **Verrouillage de l’application** protège la session dosya de ce téléphone avec un code PIN à six chiffres. Après avoir défini ce code, vous pouvez aussi utiliser Face ID ou une empreinte digitale. Ce verrouillage est distinct du mot de passe du compte et de l’authentification à deux facteurs.

## Étapes : définir un code PIN

1. Ouvrez **Paramètres → Sécurité**. L’écran porte le titre **Mot de passe et 2FA**.
2. Sous **Verrouillage de l’application**, activez **Code PIN requis**.
3. À l’écran **Code PIN à 6 chiffres**, saisissez le nouveau code.
4. À l’écran **Confirmer le code PIN**, saisissez le même code. Si les deux entrées diffèrent, recommencez.
5. Sélectionnez **Verrouillage** et choisissez **Immédiatement**, 1 minute, 5 minutes, 15 minutes ou **1 heure**. La valeur par défaut est 1 minute.
6. Passez dans une autre application pendant au moins le délai choisi, puis revenez dans dosya et saisissez le code pour vérifier le verrouillage.

Un nouveau lancement de l’application exige un déverrouillage, même avec un délai plus long. Vous pouvez définir un code PIN sans matériel biométrique.

## Ajouter Face ID ou l’empreinte digitale

1. Enregistrez Face ID, Touch ID ou une empreinte compatible dans les paramètres du téléphone.
2. Définissez un code PIN dosya avec les étapes ci-dessus.
3. Revenez dans **Paramètres → Sécurité → Verrouillage de l’application** et activez **Déverrouiller avec la biométrie**.
4. Effectuez la vérification biométrique du système. L’option ne s’active qu’après une vérification réussie.
5. Placez l’application en arrière-plan pendant le délai choisi et revenez pour tester le déverrouillage.

Si la vérification échoue ou est annulée, saisissez votre code PIN dosya. Le code de déverrouillage du téléphone ne remplace pas celui de dosya. Si l’option biométrique manque, vérifiez que le code PIN dosya est défini et qu’une biométrie compatible est enregistrée. Supprimer cette biométrie ne retire pas le verrouillage par code PIN.

Une ancienne installation avec verrouillage biométrique seul peut demander de **Définir un code PIN** après une vérification réussie. Définissez et confirmez le code, ou choisissez **Désactiver le verrou** si vous n’en voulez plus.

## Modifier ou désactiver le verrouillage

Ouvrez **Paramètres → Sécurité → Verrouillage de l’application → Nouveau code**, saisissez le code actuel, puis saisissez et confirmez le nouveau.

Pour désactiver le verrouillage, désactivez **Code PIN requis** et saisissez le code actuel. Cette action désactive aussi le déverrouillage biométrique. Se déconnecter efface le verrouillage de l’application. La prochaine connexion sur ce téléphone ne demandera donc pas l’ancien code.

## Si vous avez oublié le code PIN

1. Sur l’écran de saisie du code, sélectionnez **Code oublié ?**.
2. Lisez la confirmation. Continuer ferme votre session sur ce téléphone, désactive le verrouillage et efface les données locales de l’application pour ce compte, y compris les copies hors ligne. Les fichiers de votre compte cloud restent intacts.
3. Sélectionnez **Se déconnecter** seulement lorsque vous êtes prêt à vous reconnecter avec votre méthode habituelle et, si nécessaire, l’authentification à deux facteurs.
4. Reconnectez-vous et définissez un nouveau code sous **Paramètres → Sécurité**. Enregistrez de nouveau les fichiers dont vous avez besoin hors ligne.

Après dix saisies erronées, dosya ferme votre session sur ce téléphone et efface le verrouillage. Redémarrer l’application ne remet pas le compteur à zéro. Utilisez **Code oublié ?** au lieu de continuer à deviner.

## Résultat attendu

Lorsque vous revenez après le délai choisi, dosya demande un déverrouillage. Le code PIN fonctionne et la biométrie activée offre une autre méthode pour ouvrir la même session.

## Guides associés

- [Se connecter à dosya sur mobile](/account/mobile-sign-in)
- [Vérifier et révoquer les sessions](/account/sessions)
- [Changer de compte dans l’application mobile](/account/mobile-switch-account)
