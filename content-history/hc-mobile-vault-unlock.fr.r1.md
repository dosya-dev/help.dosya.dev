---
{
  "articleId": "hc-mobile-vault-unlock",
  "locale": "fr",
  "revision": 1,
  "title": "Déverrouiller Vault sur mobile",
  "summary": "Déverrouillez Vault sur mobile avec le mot de passe du Vault ou la clé de récupération. Comprenez le verrouillage après cinq minutes en arrière-plan et résolvez les erreurs.",
  "category": "files",
  "articleSlug": "mobile-vault-unlock",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Sources examinées localement : apps/mobile/src/vault/ui/UnlockCard.tsx, apps/mobile/src/vault/store.ts, apps/mobile/src/vault/engine.ts, apps/mobile/src/vault/backend.ts et apps/api/src/pages/api/e2ee/oprf-evaluate.ts. Comportement en production non testé pendant cette mise à jour documentaire.",
  "related": [
    "hc-vault-setup",
    "hc-vault-members"
  ],
  "keywords": [
    "déverrouiller Vault mobile",
    "Vault dans l’application mobile",
    "aide dosya",
    "stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "66186b1984c002ace54e91734aa0b909d15ccab8ad28bae8bad773baab57a360"
}
---
Vault se déverrouille localement sur chaque téléphone. Le mot de passe du Vault est renforcé pour déchiffrer l’enveloppe de votre identité chiffrée. dosya ne le reçoit pas et n’en détient aucun remplaçant. Connectez-vous au compte propriétaire de l’identité Vault. Le client mobile n’applique aucun contrôle distinct de forfait ou de rôle d’espace de travail au déverrouillage.

<figure class="help-screenshot"><a href="/screenshots/mobile-vault-unlock-help-workflow-2026-10-14.webp"><img src="/screenshots/mobile-vault-unlock-help-workflow-2026-10-14.webp" alt="Déverrouillage Vault mobile : champ Mot de passe du Vault, bouton Déverrouiller et commande Utiliser la clé de récupération." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>L’accès à Vault accepte un secret à la fois et efface le champ après chaque tentative. <a href="/screenshots/mobile-vault-unlock-help-workflow-2026-10-14.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Avant de commencer

- Installez une version publiée de dosya mobile avec le moteur natif Vault. Expo Go ne fournit pas le module cryptographique requis.
- Vérifiez le compte dosya connecté. Les identités Vault et les adhésions aux espaces appartiennent au compte, pas seulement à l’espace de travail de stockage choisi.
- Préparez le mot de passe du Vault exact ou la clé de récupération créée à la configuration : 64 caractères hexadécimaux minuscules. Les espaces, les sauts de ligne et les tirets collés sont ignorés.
- Restez en ligne. Le mot de passe du Vault nécessite le lot de clés stocké, la clé publique OPRF et une évaluation OPRF authentifiée. La récupération prend le lot stocké sans échange OPRF.

## Étapes

1. Ouvrez l’onglet **Vault**. Attendez la vérification de l’identité Vault du compte actuel.
2. Sur **Déverrouiller votre Vault**, saisissez la valeur dans **Mot de passe du Vault**, puis touchez **Déverrouiller**. Le bouton est indisponible si le champ est vide ou si une tentative est en cours.
3. Sans mot de passe du Vault, touchez **Utiliser la clé de récupération**, collez la clé enregistrée dans **Clé de récupération** et choisissez **Déverrouiller avec la clé de récupération**. **Utiliser le mot de passe du Vault** rétablit l’autre méthode.
4. Après déverrouillage, vérifiez **Mes espaces**. Les espaces partagés par d’autres sont séparés sous **Partagés avec moi**.
5. Pour verrouiller, utilisez **Verrouiller** sur l’écran Vault. L’application verrouille aussi Vault après cinq minutes en arrière-plan. Revenir exige alors un nouveau déverrouillage local.

<figure class="help-screenshot"><a href="/screenshots/vault-overview-2026-10-13.webp"><img src="/screenshots/vault-overview-2026-10-13.webp" alt="Vault dosya déverrouillé : Mes espaces, Partagés avec moi, Nouvel espace et Verrouiller." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>La session déverrouillée affiche les listes d’espaces et l’action explicite Verrouiller. <a href="/screenshots/vault-overview-2026-10-13.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

Le téléphone ne garde l’identité déchiffrée que pendant la session Vault active et peut ouvrir les espaces du compte. Déverrouiller n’exporte aucun fichier en clair et ne modifie ni espace de travail, ni membre, ni forfait, ni objet cloud.

## Dépannage

**Vous voyez « Impossible de vérifier l’état du chiffrement. »** La recherche d’identité a échoué. Vérifiez la connexion et touchez **Réessayer**. Ne lancez pas la configuration : une vérification indisponible ne prouve pas l’absence de Vault sur ce compte.

**Vous voyez « Impossible de déverrouiller le Vault. Vérifiez votre mot de passe du Vault, puis réessayez. »** Ressaisissez le mot de passe du Vault d’origine. Le champ a été effacé dès le toucher précédent. L’évaluation est limitée à 10 tentatives par utilisateur et par heure dans chaque instance API isolée actuelle, sans compteur global partagé. Le mobile remplace tout échec, même HTTP 429, par la même phrase générique, sans `Retry-After` ni heure de réinitialisation. Cessez les tentatives répétées et réessayez plus tard sans attendre de compte à rebours dans l’application.

**Vous voyez « Impossible de déverrouiller votre Vault avec cette clé de récupération. »** Vérifiez que la clé appartient au compte et que tous ses caractères hexadécimaux sont copiés. Les espaces et les tirets de mise en forme sont sans effet. Les caractères manquants ou modifiés ne sont pas récupérables.

**L’application se verrouille pendant une lecture ou un téléchargement.** Cinq minutes en arrière-plan ferment la session Vault, interrompent ses téléchargements, effacent les lignes de transfert et le cache déchiffré. Déverrouillez et rouvrez le fichier. La copie cloud chiffrée reste intacte.

## Guides associés

- [Configurer Vault](/files/vault-setup)
- [Gérer les membres de Vault](/files/vault-member-access)
