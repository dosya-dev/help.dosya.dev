---
{
  "articleId": "hc-two-factor",
  "locale": "fr",
  "revision": 1,
  "title": "Activer l’authentification à deux facteurs",
  "summary": "Ouvrez Mot de passe et 2FA, ajoutez une application d’authentification, conservez vos codes de récupération et gérez la seconde étape de connexion.",
  "category": "account",
  "articleSlug": "two-factor",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Configuration, confirmation TOTP et statut activé vérifiés sur l’application web et l’API actuelles dans un environnement local isolé le 2026-10-10. Captures réelles examinées, sans capture des secrets de configuration ni des codes de récupération. Autres contrôles vérifiés dans le code source actuel. Production et activation par e-mail non vérifiées.",
  "related": [
    "hc-sessions"
  ],
  "keywords": [
    "2fa",
    "authentification à deux facteurs",
    "application d’authentification",
    "codes de récupération",
    "connexion",
    "mot de passe"
  ],
  "sourceRevision": 2,
  "sourceHash": "0ae60e1f075cf753c285cc6c9df640fbbc23cdc9514bed8f6d2d7587977ebd8b"
}
---
Ouvrez **Profil → Mot de passe et 2FA** pour ajouter une application d’authentification à votre compte. La configuration n’est terminée qu’après saisie d’un code généré par l’application et sélection de **Vérifier et activer**. Conservez les codes de récupération avant de fermer la fenêtre.

## Avant de commencer

- Connectez-vous au compte à protéger. Ces paramètres s’appliquent à votre compte, pas seulement à l’espace de travail sélectionné.
- Prévoyez sur votre appareil une application d’authentification compatible avec les codes à six chiffres basés sur l’heure.
- Prévoyez un endroit privé où conserver vos codes de récupération, par exemple un gestionnaire de mots de passe accessible même si vous perdez l’appareil d’authentification.
- Votre compte doit avoir un mot de passe pour cette configuration sur le web. Si vous vous êtes d’abord connecté avec Google, GitHub ou Apple et voyez **Non défini** à côté de **Mot de passe**, sélectionnez **Définir un mot de passe**, remplissez **Nouveau mot de passe** et **Confirmer le nouveau mot de passe**, puis terminez cette étape. Le mot de passe doit comporter au moins huit caractères. Rechargez la page si les commandes de configuration n’apparaissent pas après l’enregistrement.

## Étapes : ajoutez une application d’authentification

1. **Ouvrez les paramètres de sécurité.** Dans la barre supérieure, ouvrez **Menu du compte** via l’avatar, sélectionnez **Profil**, puis **Mot de passe et 2FA** dans la navigation du profil. Vous pouvez aussi ouvrir directement [Mot de passe et 2FA](https://app.dosya.dev/profile/password). Le titre de la page est **Mot de passe et 2FA**.
2. **Lancez la configuration.** À la ligne **Authentification à deux facteurs**, sélectionnez **Activer l’application d’authentification**. La fenêtre **Configurer l’application d’authentification** affiche un code QR et un secret de configuration.
3. **Ajoutez le compte à votre application d’authentification.** Utilisez sa commande d’ajout de compte pour scanner le code QR affiché. Si ce n’est pas possible, utilisez sa configuration manuelle avec le secret affiché sous le code QR. Gardez le code QR et le secret confidentiels.
4. **Confirmez la connexion.** Saisissez le code actuel de l’application dans **Code à 6 chiffres**, puis sélectionnez **Vérifier et activer**. Ouvrir la fenêtre du code QR ne suffit pas à activer l’authentification à deux facteurs.
5. **Conservez vos codes de récupération.** Quand la fenêtre affiche **Codes de récupération**, utilisez **Copier tout** ou **Télécharger** pour les conserver en lieu sûr. **Télécharger** crée un fichier texte nommé `dosya-recovery-codes.txt`. Chaque code est utilisable une seule fois si vous perdez l’accès à l’application d’authentification.
6. **Terminez et vérifiez le statut.** Sélectionnez **Terminer**. Les paramètres du compte doivent afficher **Application d’authentification**, **Activée avec une application d’authentification.** et une ligne **Codes de récupération** indiquant le nombre de codes restants.

<figure class="help-screenshot">
  <a href="/screenshots/two-factor-start-2026-10-10.webp">
    <img src="/screenshots/two-factor-start-2026-10-10.webp" alt="Paramètres de sécurité avant activation : repère 1, Password and 2FA dans la navigation du profil ; repère 2, Enable authenticator." width="1440" height="820" loading="lazy" decoding="async" />
  </a>
  <figcaption><strong>1.</strong> Ouvrez Password &amp; 2FA dans Profile. <strong>2.</strong> Sélectionnez Enable authenticator à la ligne Two-factor authentication. <a href="/screenshots/two-factor-start-2026-10-10.webp">Ouvrir la capture en taille réelle</a>.</figcaption>
</figure>

## Résultat attendu

L’authentification à deux facteurs par application est activée. Si une connexion demande une seconde étape de vérification, saisissez le code actuel à six chiffres de l’application sur la page **Authentification à deux facteurs**, puis sélectionnez **Vérifier**.

Si vous ne pouvez pas utiliser l’application à ce moment-là, choisissez **Utiliser plutôt un code de récupération**, entrez un code inutilisé dans **Code de récupération**, puis sélectionnez **Utiliser un code de récupération**. Marquez-le comme utilisé dans votre copie.

<figure class="help-screenshot">
  <a href="/screenshots/two-factor-enabled-2026-10-10.webp">
    <img src="/screenshots/two-factor-enabled-2026-10-10.webp" alt="Paramètres de sécurité après activation : repère 1, navigation Password and 2FA ; repère 2, badge Authenticator ; repère 3, Recovery codes avec 10 codes restants sur 10." width="1440" height="820" loading="lazy" decoding="async" />
  </a>
  <figcaption><strong>1.</strong> Revenez à Password &amp; 2FA pour vérifier la configuration. <strong>2.</strong> Authenticator est la méthode activée. <strong>3.</strong> Vérifiez le nombre de codes de récupération restants ; les codes eux-mêmes restent confidentiels. <a href="/screenshots/two-factor-enabled-2026-10-10.webp">Ouvrir la capture en taille réelle</a>.</figcaption>
</figure>

## Remplacez les codes de récupération ou désactivez la 2FA

Pour remplacer les codes de récupération, revenez à **Mot de passe et 2FA**, sélectionnez **Régénérer les codes**, remplissez **Mot de passe actuel**, puis sélectionnez **Régénérer**. Les anciens codes deviennent invalides. Conservez les nouveaux avec **Copier tout** ou **Télécharger**, puis sélectionnez **Terminer**.

Pour désactiver la seconde étape, sélectionnez **Désactiver** à la ligne **Authentification à deux facteurs**, remplissez **Mot de passe actuel**, puis sélectionnez **Désactiver la 2FA**. Vérifiez le message **Désactivé** et le statut mis à jour dans les paramètres.

## Limites

- L’authentification à deux facteurs du compte et le chiffrement du Vault sont distincts. Activer la 2FA ne déplace pas les fichiers dans le Vault ni ne modifie leur chiffrement.
- Les codes de récupération servent à la 2FA par application. Ce ne sont ni le mot de passe du compte ni l’identifiant de récupération du Vault.
- La page propose aussi **Activer la 2FA par e-mail**. Si l’activation par e-mail ne fonctionne pas, utilisez la procédure par application ou contactez l’assistance.
- Activer la 2FA ne dispense pas de vérifier les appareils déjà connectés. Consultez [Vérifier les sessions actives](/account/sessions).

## Dépannage

Si **Vérifier et activer** reste indisponible, saisissez les six chiffres. En cas d’échec, utilisez dans l’application d’authentification un nouveau code associé au bon compte et vérifiez les paramètres d’heure de l’appareil. Si l’application demande d’abord de lancer la configuration, fermez la fenêtre et reprenez avec **Activer l’application d’authentification**.

Si vous ne pouvez pas désactiver la 2FA ou régénérer les codes, utilisez le mot de passe actuel de votre compte dosya. Le mot de passe d’un compte Google, GitHub ou Apple associé est un identifiant distinct.

Si vous êtes connecté, utilisez l’[assistance privée](https://app.dosya.dev/support). Si vous ne pouvez pas vous connecter, utilisez le [formulaire de contact public](https://dosya.dev/contact/). Décrivez l’étape qui pose problème et son message d’erreur. N’envoyez jamais votre mot de passe, le code QR ou le secret de configuration, votre code de vérification actuel ni vos codes de récupération.

## Questions fréquentes

### Scanner le code QR suffit-il à activer la 2FA ?

Non. Entrez le code de l’application, puis choisissez **Vérifier et activer**. L’écran des codes de récupération et le statut **Application d’authentification** mis à jour montrent que vous avez franchi l’étape du code QR.

### Puis-je revoir mes codes de récupération d’origine plus tard ?

Les paramètres indiquent le nombre de codes restants, sans afficher les codes d’origine. Si vous êtes connecté et disposez du mot de passe du compte, utilisez **Régénérer les codes** pour les remplacer. Conservez les nouveaux codes : les anciens ne fonctionnent plus.

### Que faire si je perds mon appareil d’authentification ?

Utilisez un code de récupération conservé et inutilisé à l’étape de vérification de la connexion. Si un autre appareil est encore connecté, gardez cette session ouverte pendant l’examen des options de récupération. L’assistance privée peut aider à examiner un problème d’accès ; ce guide ne garantit aucun contournement de la vérification du compte.

## Guides associés

- [Vérifier les sessions actives](/account/sessions)
- [Regarder le tutoriel existant sur l’authentification à deux facteurs](https://dosya.dev/tutorials/turn-on-two-factor-login/)
- [Découvrir le processus distinct du Vault](https://dosya.dev/vault/)
