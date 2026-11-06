---
{
  "articleId": "hc-vault-unlock-troubleshooting",
  "locale": "fr",
  "revision": 1,
  "title": "Dépanner un Vault qui ne se déverrouille pas",
  "summary": "Diagnostiquez état du chiffrement, mot de passe du Vault et clé de récupération sans exposer de secrets ni détruire le Vault par erreur.",
  "category": "troubleshooting",
  "articleSlug": "vault-unlock",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Nouvel essai de l’état d’identité, échec générique du mot de passe du Vault, échec de clé et garde-fous de réinitialisation destructive revus dans l’application web et le store locaux le 2026-10-12. Capture sans secret réel. Vérification ciblée du code source le 2026-10-23 : suppression de l’identité, des autorisations et adhésions du seul membre appelant, données partagées préservées dans apps/api/src/pages/api/e2ee/user-keys.ts et user-keys.delete.unit.test.ts ; portée de la perte d’accès irréversible corrigée. Réauthentification par mot de passe de compte/TOTP et refus explicite de la 2FA par e-mail confirmés. Date de revue globale initiale conservée ; aucune action Vault en production.",
  "related": [
    "hc-vault-recovery",
    "hc-vault-setup",
    "hc-vault-overview",
    "hc-two-factor-recovery"
  ],
  "keywords": [
    "Vault ne se déverrouille pas",
    "mot de passe du Vault incorrect",
    "clé de récupération refusée",
    "erreur d’état du chiffrement",
    "dépannage Vault",
    "avertissement de destruction du Vault"
  ],
  "sourceRevision": 2,
  "sourceHash": "1b55c18384e87f6f99519802c3f64d35a8d178948c41e7bc8870c96dd56cc133"
}
---
L’échec se situe souvent à l’une de ces trois étapes : dosya ne peut vérifier l’existence de l’identité chiffrée, le mot de passe du Vault est refusé ou la clé de récupération est refusée. Identifiez l’étape avant tout changement.

## Avant de commencer

- Gardez ouverte toute session Vault déjà déverrouillée sur un appareil de confiance.
- N’envoyez ni mot de passe du Vault ni clé de récupération à l’assistance et ne les collez que dans le formulaire de déverrouillage.
- Vérifiez disposition du clavier, verrouillage des majuscules et sélection du gestionnaire de mots de passe.
- Considérez **Détruire le Vault et recommencer** comme une perte définitive de données.
- Résolvez tout doute de connexion ou d’état du service avant de retester les secrets à répétition.

## Étapes : identifiez et corrigez l’échec

1. Ouvrez **Vault** et lisez exactement titre et erreur de la carte.
2. Si elle indique **Impossible de vérifier l’état du chiffrement.**, vérifiez la connexion puis choisissez **Réessayer**. Ne créez pas d’identité : l’application n’a pas établi si celle existante est présente.
3. Pour **Déverrouiller le Vault**, saisissez le mot de passe du Vault dédié, distinct de celui du compte dosya.
4. S’il est refusé, vérifiez clavier et remplissage automatique, puis saisissez-le manuellement une fois. L’échec reste volontairement générique pour ne pas révéler de détails sur l’identité chiffrée.
5. Si le mot de passe du Vault manque, choisissez **Utiliser la clé de récupération** et collez la clé complète sauvegardée à la configuration. Espaces et tirets sont ignorés.
6. Après déverrouillage par clé, ouvrez ou téléchargez un fichier connu pour confirmer la bonne identité chiffrée.

<figure class="help-screenshot"><a href="/screenshots/vault-recovery-unlock-2026-10-12.webp"><img src="/screenshots/vault-recovery-unlock-2026-10-12.webp" alt="Déverrouillage Vault par clé de récupération : champ de clé, action Déverrouiller et option destructive de nouveau départ séparée en dessous." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Utilisez le mode clé de récupération uniquement avec la clé conservée à la configuration. Recommencer est destructif et ne récupère pas les fichiers chiffrés. <a href="/screenshots/vault-recovery-unlock-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

Un mot de passe du Vault valide ou une clé valide ouvre les espaces chiffrés existants. Une nouvelle vérification réussie du chiffrement affiche le bon écran de configuration ou de déverrouillage sans écraser l’identité existante.

## Limites et actions irréversibles

- dosya ne peut réinitialiser le mot de passe du Vault ni reconstruire une clé de récupération perdue.
- Réinitialiser le mot de passe du compte ne déchiffre pas Vault.
- Si la version actuelle signale le déverrouillage par clé indisponible, mettez à jour et réessayez ; ne détruisez pas Vault pour contourner un problème de version.
- Détruire votre identité Vault retire définitivement votre accès par cette identité, vos autorisations et vos adhésions aux espaces. Les identités des autres membres et leur accès aux données partagées restent intacts. Sans membre restant, personne ne peut ouvrir l’espace.
- La réinitialisation destructive exige mot de passe du compte, confirmation et code actuel d’application d’authentification si cette 2FA est active. La 2FA par e-mail ne permet pas l’opération : passez à une application d’authentification avant. Ces contrôles autorisent la destruction, sans déchiffrer les anciennes données.

## Résolvez les erreurs signalées par les messages

**Impossible de vérifier l’état du chiffrement.** Il s’agit d’un contrôle d’identité ou de connexion, pas d’une preuve d’absence d’identité. Choisissez **Réessayer** après rétablissement de la connexion.

**Mot de passe du Vault incorrect ou identité introuvable.** Confirmez le mot de passe du Vault dédié, le clavier et le compte. Si le mot de passe reste indisponible, utilisez la clé de récupération.

**Impossible de déverrouiller votre Vault avec cette clé de récupération.** Recopiez-la depuis l’original conservé en lieu sûr, retirez les espaces autour et vérifiez début et fin. Elle doit appartenir à l’identité Vault de ce compte.

**Le déverrouillage par clé de récupération n’est pas encore disponible dans cette version.** Mettez à jour ou rechargez le client, puis réessayez plus tard. Préservez les données chiffrées ; l’indisponibilité de ce parcours ne justifie pas une réinitialisation destructive.

**Un autre appareil est déverrouillé.** Gardez-le en ligne et téléchargez les fichiers essentiels avant toute action destructive.

**Les deux secrets sont perdus.** Cherchez l’historique du gestionnaire de mots de passe, les archives hors ligne et les appareils de confiance. Sans eux, l’assistance ne peut contourner le chiffrement. Ne recommencez que si vous pouvez abandonner tous les anciens fichiers chiffrés.

## Guides associés

- [Récupérer l’accès à dosya Vault](/files/vault-recovery)
- [Configurer et déverrouiller dosya Vault](/files/vault-setup)
- [Comprendre dosya Vault](/files/vault-overview)
- [Récupérer l’accès au compte avec deux facteurs](/account/two-factor-recovery)
