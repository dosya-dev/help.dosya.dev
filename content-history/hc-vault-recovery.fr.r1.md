---
{
  "articleId": "hc-vault-recovery",
  "locale": "fr",
  "revision": 1,
  "title": "Récupérer l’accès à dosya Vault",
  "summary": "Déverrouillez Vault avec la clé de récupération si le mot de passe du Vault est indisponible et comprenez les conséquences définitives de la destruction d’une identité Vault.",
  "category": "files",
  "articleSlug": "vault-recovery",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Déverrouillage par clé de récupération et réinitialisation destructive vérifiés dans l’application web locale actuelle et le magasin de chiffrement le 12/10/2026. Clé illustrée fictive et isolée. Vérification ciblée du code source le 23/10/2026 : suppression limitée à l’identité, aux autorisations et adhésions du membre appelant, préservation des données partagées dans apps/api/src/pages/api/e2ee/user-keys.ts et user-keys.delete.unit.test.ts ; portée de la perte irréversible d’accès corrigée. Réauthentification par mot de passe du compte/TOTP et refus explicite de la 2FA par code e-mail confirmés. Date de revue complète initiale conservée ; aucune action Vault en production.",
  "related": [
    "hc-vault-setup",
    "hc-vault-overview",
    "hc-vault-files",
    "hc-password-reset"
  ],
  "keywords": [
    "récupération Vault",
    "clé de récupération",
    "oubli du mot de passe du Vault",
    "destruction de Vault",
    "réinitialisation d’identité chiffrée",
    "fichiers irrécupérables"
  ],
  "sourceRevision": 2,
  "sourceHash": "7d765a18dd241cb9db5c33c2eaf6668a3aee029f4f051eae89328020a127fb97"
}
---
Utilisez la clé de récupération si vous ne pouvez pas saisir le mot de passe du Vault. Elle rétablit l’accès à l’identité chiffrée. Détruire cette identité est une action distincte de dernier recours : elle retire définitivement votre accès au déchiffrement par cette identité, sans détruire celles des autres membres ni leur accès existant aux données d’espaces partagés.

## Avant de commencer

- Cherchez la clé de récupération dans le gestionnaire de mots de passe ou le registre hors ligne choisi à la configuration.
- Travaillez en privé. Ne collez la clé ni dans un chat, ni dans un e-mail, une demande d’assistance ou un enregistrement d’écran.
- Gardez toute session Vault déverrouillée sur un autre appareil de confiance jusqu’à récupération réussie.
- **Détruire le Vault et recommencer** est une perte définitive de données, pas une réinitialisation normale du mot de passe.

## Étapes : déverrouillez avec la clé de récupération

1. Connectez-vous à dosya et ouvrez **Vault**.
2. Sur l’écran de déverrouillage, choisissez **Utiliser la clé de récupération**.
3. Collez ou saisissez la clé de récupération entière. Le champ accepte la clé avec ou sans espaces et tirets.
4. Choisissez **Déverrouiller**.
5. Ouvrez les espaces voulus et vérifiez que vous pouvez télécharger et ouvrir les fichiers importants.
6. Utilisez les commandes de sécurité disponibles pour établir un accès que vous pourrez conserver. Gardez la clé de récupération en lieu sûr jusqu’à vérification de ce nouvel accès.

<figure class="help-screenshot"><a href="/screenshots/vault-recovery-unlock-2026-10-12.webp"><img src="/screenshots/vault-recovery-unlock-2026-10-12.webp" alt="Écran de déverrouillage dosya Vault par clé de récupération : champ de clé, action Déverrouiller et réinitialisation destructive en dessous." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Choisissez **Utiliser la clé de récupération** si le mot de passe du Vault est indisponible. La réinitialisation destructive en dessous est réservée aux cas où les données chiffrées peuvent être abandonnées. <a href="/screenshots/vault-recovery-unlock-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

<figure class="help-screenshot"><a href="/screenshots/vault-recovery-key-2026-10-12.webp"><img src="/screenshots/vault-recovery-key-2026-10-12.webp" alt="Dialogue unique de clé de récupération dosya Vault : exemple fictif et conseils pour garder la clé dans un gestionnaire de mots de passe ou hors ligne." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>La clé de récupération provient du dialogue unique de configuration. La clé montrée ici est fictive et ne déverrouille aucun Vault. Ne partagez jamais votre vraie clé. <a href="/screenshots/vault-recovery-key-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

Une clé de récupération valide déverrouille l’identité Vault existante et ses espaces chiffrés dans le navigateur. Confirmez en ouvrant ou téléchargeant un fichier connu, sans vous fier au seul écran déverrouillé.

## Étapes : recommencez uniquement si les données chiffrées peuvent être perdues

1. Explorez toutes les pistes pour retrouver le mot de passe du Vault, la clé de récupération et un appareil de confiance avec une session déverrouillée active.
2. Lisez tout l’avertissement destructif.
3. Choisissez **Détruire le Vault et recommencer** uniquement si vous pouvez abandonner définitivement votre accès par l’ancienne identité, y compris aux espaces partagés. Les autres membres gardent leurs identités et accès ; plus personne ne peut ouvrir un espace sans membre restant.
4. Confirmez avec le mot de passe du compte et la confirmation requise. La 2FA par application d’authentification exige aussi un code actuel. Un compte en 2FA par code e-mail ne peut pas terminer la destruction ; passez à une application d’authentification avant ce parcours.
5. Créez une nouvelle identité chiffrée et gardez sa nouvelle clé de récupération.

## Limites et conséquences irréversibles

- dosya ne peut ni réinitialiser le mot de passe du Vault ni générer l’ancienne clé de récupération.
- Si les deux sont perdus, l’assistance dosya ne peut pas récupérer les anciens fichiers chiffrés.
- Détruire l’identité ne déchiffre ni ne migre les anciens fichiers. Cela supprime votre ensemble de clés d’identité, vos autorisations et adhésions aux espaces : ces fichiers deviennent illisibles par cette identité détruite. Les identités des autres membres et les données des espaces partagés sont conservées ; les copies locales déjà gardées restent intactes.
- Le mot de passe du compte et son e-mail de réinitialisation ne déchiffrent pas Vault.
- Retirer les espaces ou les tirets peut normaliser une clé copiée, mais les caractères manquants ou modifiés ne peuvent être reconstitués.

## Dépannage

**La clé de récupération est refusée.** Recopiez-la depuis l’original sécurisé. Retirez les espaces autour, vérifiez ses premiers et derniers caractères et n’utilisez pas la clé d’un autre compte ou d’une autre identité.

**Une session reste déverrouillée ailleurs.** Gardez-la ouverte. Téléchargez les fichiers essentiels depuis cette session de confiance avant de modifier ou détruire quoi que ce soit.

**L’authentification à deux facteurs bloque la réinitialisation destructive.** Récupérez d’abord l’accès à deux facteurs du compte. Cela ne récupère pas le mot de passe du Vault, mais peut être requis pour autoriser la destruction.

**Mot de passe du Vault et clé de récupération perdus.** Cherchez dans les sauvegardes et l’historique du gestionnaire de mots de passe avant l’option destructive. L’assistance ne peut ni contourner le chiffrement ni restaurer les fichiers ensuite.

## Guides associés

- [Configurer et déverrouiller dosya Vault](/files/vault-setup)
- [Comprendre dosya Vault](/files/vault-overview)
- [Importer et télécharger des fichiers Vault chiffrés](/files/vault-files)
- [Réinitialiser le mot de passe du compte dosya](/account/reset-password)
