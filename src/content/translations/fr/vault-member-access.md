---
{
  "articleId": "hc-vault-members",
  "locale": "fr",
  "revision": 1,
  "title": "Donner ou retirer l’accès à un espace Vault",
  "summary": "Invitez un utilisateur dosya dans un espace chiffré, vérifiez le contact avant de faire confiance à sa clé et révoquez l’accès futur par rotation de clé.",
  "category": "files",
  "articleSlug": "vault-member-access",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Liste Membres de Vault, invitation, avertissement de confiance à la première utilisation et confirmation de révocation vérifiés dans l’application web locale actuelle et le magasin de chiffrement le 12/10/2026. Captures avec membres représentatifs isolés.",
  "related": [
    "hc-vault-overview",
    "hc-vault-setup",
    "hc-vault-files",
    "hc-vault-unlock-troubleshooting"
  ],
  "keywords": [
    "partage d’espace Vault",
    "membres Vault",
    "invitation dans un espace chiffré",
    "révocation d’accès Vault",
    "rotation de clé d’espace",
    "confiance à la première utilisation"
  ],
  "sourceRevision": 1,
  "sourceHash": "0ae680468132bb4a86be121193a74abaa5b6328f0e3aaca309c81ab1e2341b7b"
}
---
L’accès Vault est accordé par espace chiffré. Invitez l’adresse e-mail dosya de la personne dans le panneau **Membres** de l’espace, vérifiez le contact par un autre canal et révoquez-y l’accès quand il doit prendre fin.

## Avant de commencer

- Déverrouillez Vault et ouvrez l’espace exact à partager.
- Confirmez l’adresse e-mail du compte dosya du destinataire par un canal de confiance.
- Demandez-lui de configurer d’abord le chiffrement Vault. Un compte sans identité chiffrée ne peut pas encore être invité.
- Retirez les fichiers qui n’ont pas leur place dans l’espace partagé avant d’accorder l’accès.
- La révocation ne peut pas effacer les copies déjà téléchargées par le membre.

## Étapes : invitez un membre

1. Ouvrez **Vault**, déverrouillez-le et choisissez l’espace voulu.
2. Choisissez **Membres** au-dessus de la liste des fichiers chiffrés.
3. Vérifiez les membres actuels et le nom de l’espace dans le titre du dialogue.
4. Entrez l’adresse e-mail dosya complète du destinataire.
5. Vérifiez-la avec lui hors de dosya : l’accès actuel repose sur la confiance à la première utilisation.
6. Choisissez **Inviter** et attendez l’actualisation des membres.
7. Demandez-lui de déverrouiller Vault et de chercher l’espace dans **Partagés avec moi**.

<figure class="help-screenshot"><a href="/screenshots/vault-members-2026-10-12.webp"><img src="/screenshots/vault-members-2026-10-12.webp" alt="Dialogue Membres de dosya Vault pour l’espace chiffré Board records : membres, consignes de confiance à la première utilisation et champ d’invitation." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Vérifiez le nom de l’espace et ses membres avant l’invitation. Les personnes montrées sont des comptes représentatifs isolés. Vérifiez tout contact réel hors de dosya avant de faire confiance à sa première clé. <a href="/screenshots/vault-members-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Étapes : révoquez un membre

1. Ouvrez l’espace et choisissez **Membres**.
2. Trouvez l’adresse e-mail exacte dont l’accès doit prendre fin.
3. Choisissez sa commande de révocation.
4. Lisez la confirmation. La rotation de clé empêche le membre de lire les futurs contenus, mais il garde les copies déjà téléchargées.
5. Choisissez **Révoquer** et gardez Vault ouvert jusqu’à la fin de la rotation de clé.
6. Rouvrez **Membres** et vérifiez que l’adresse a disparu.

<figure class="help-screenshot"><a href="/screenshots/vault-revoke-access-2026-10-12.webp"><img src="/screenshots/vault-revoke-access-2026-10-12.webp" alt="Confirmation de révocation dans dosya Vault : rotation de clé de l’espace, mais conservation des fichiers déjà téléchargés par l’ancien membre." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>La révocation protège les futurs contenus de l’espace par rotation de clé. Elle ne peut ni récupérer ni effacer un fichier déjà téléchargé par la personne. <a href="/screenshots/vault-revoke-access-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

L’utilisateur invité voit l’espace chiffré dans **Partagés avec moi** après déverrouillage de Vault. Après révocation et rotation de clé réussies, le membre retiré ne peut plus lire les futurs contenus de l’espace et son adresse e-mail ne figure plus dans les membres.

## Limites et confiance

- L’adhésion à un espace Vault est distincte de celle d’un espace de travail ordinaire et des liens de partage ordinaires.
- La protection automatique par transparence des clés n’est pas encore disponible dans l’interface ; vérifiez tout nouveau contact par un autre canal.
- Le destinataire doit déjà avoir une identité de chiffrement Vault.
- La révocation n’efface pas les copies locales déjà téléchargées ou enregistrées autrement par l’ancien membre.
- La rotation de clé d’un grand espace peut durer. Ne fermez pas la session et n’en supposez pas la fin avant confirmation de l’interface.

## Dépannage

**L’invitation indique que le chiffrement n’est pas configuré.** Demandez au destinataire d’ouvrir Vault, de créer son identité de chiffrement et de garder sa clé de récupération. Réessayez une fois terminé.

**La mauvaise adresse e-mail a été invitée.** Révoquez vite ce membre, attendez la fin de la rotation de clé, puis invitez l’adresse vérifiée.

**Le destinataire ne trouve pas l’espace.** Confirmez l’adresse e-mail exacte du compte, faites-lui déverrouiller Vault et consulter **Partagés avec moi**, puis actualiser la session.

**Les membres ne se chargent pas.** Gardez Vault déverrouillé, vérifiez l’espace actif et la connexion, puis réessayez. Ne créez pas d’espace en doublon pour contourner le problème.

**La révocation semble bloquée.** Gardez Vault ouvert pendant la rotation de clé. En cas d’échec, gardez l’erreur et le nom de l’espace pour l’assistance privée, jamais le mot de passe du Vault ni la clé de récupération.

## Guides associés

- [Comprendre dosya Vault](/files/vault-overview)
- [Configurer et déverrouiller dosya Vault](/files/vault-setup)
- [Importer et télécharger des fichiers Vault chiffrés](/files/vault-files)
- [Dépanner un Vault qui ne se déverrouille pas](/troubleshooting/vault-unlock)
