---
{
  "articleId": "hc-vault-verify-recovery-key",
  "locale": "fr",
  "revision": 1,
  "title": "Vérifier une clé de récupération Vault",
  "summary": "Testez une clé de récupération Vault par le vrai parcours de déverrouillage mobile, identifiez le message d’erreur exact et préservez l’unique copie de récupération hors ligne.",
  "category": "files",
  "articleSlug": "vault-verify-recovery-key",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification locale dans apps/mobile/src/vault/ui/onboarding/RecoveryKeyStep.tsx, apps/mobile/src/vault/ui/UnlockCard.tsx, apps/mobile/src/vault/store.ts, apps/mobile/src/vault/engine.ts, packages/e2ee-client/src/session.ts et packages/e2ee-core/src/keys.ts. Comportement en production non testé lors de cette mise à jour documentaire. Vérification ciblée du code source le 23/10/2026 : référence RecoveryKeyCard supprimée remplacée par onboarding/RecoveryKeyStep.tsx actuel. UnlockCard.tsx gère le changement de mode, le champ et la validation de récupération, et efface la valeur avant chaque tentative asynchrone. RecoveryKeyStep.tsx affiche la clé unique et l’efface via Finish setup. Consignes existantes inchangées. Date de revue complète initiale conservée ; aucun test de récupération en production.",
  "related": [
    "hc-vault-recovery",
    "hc-vault-unlock-troubleshooting"
  ],
  "keywords": [
    "vérification de clé de récupération Vault",
    "récupération et diagnostic Vault",
    "aide dosya",
    "stockage cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "d5028d36de1848d9739be34a5419f21bc95a46a2f9bc943cf10251458b1e109f"
}
---
dosya n’a pas de vérificateur distinct de clé de récupération. La méthode prise en charge est un vrai déverrouillage de l’identité Vault existante avec la clé gardée. La réussite prouve qu’elle déchiffre la même identité utilisée par vos espaces ; elle ne renouvelle pas la clé et ne valide pas une copie imprimée non saisie.

<figure class="help-screenshot"><a href="/screenshots/vault-verify-recovery-key-help-workflow-2026-10-14.webp"><img src="/screenshots/vault-verify-recovery-key-help-workflow-2026-10-14.webp" alt="Vérification mobile par Utiliser la clé de récupération puis Déverrouiller avec la clé de récupération." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Vérifiez la clé sur l’identité existante du compte en conservant l’original de récupération hors ligne. <a href="/screenshots/vault-verify-recovery-key-help-workflow-2026-10-14.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Avant de commencer

- Gardez la clé de récupération de référence hors ligne à sa place. Faites une copie de travail temporaire pour la saisie ; ne déplacez ni ne détruisez l’unique copie pendant ce contrôle.
- Confirmez que le compte connecté est celui qui a créé la clé. Une clé correcte d’un autre compte dosya ne passe pas l’authentification.
- Le secret généré contient 32 octets aléatoires affichés sous forme de 64 caractères hexadécimaux minuscules. Le mobile accepte les espaces, les sauts de ligne et les tirets autour de cette valeur.
- Connectez-vous au réseau pour récupérer l’ensemble de clés chiffrées du compte. Le déverrouillage par récupération n’envoie pas la clé à dosya et n’appelle pas le point de terminaison OPRF du mot de passe du Vault.

## Étapes

1. Si Vault est ouvert, touchez **Verrouiller**. Cela efface la session active et le cache Vault déchiffré sans changer les données cloud ni l’enveloppe de récupération stockée.
2. Sur **Déverrouiller votre Vault**, touchez **Utiliser la clé de récupération**.
3. Collez la copie de travail dans **Clé de récupération**. Comparez visuellement ses premiers et derniers groupes avec l’original hors ligne.
4. Touchez **Déverrouiller avec la clé de récupération**. Le champ s’efface dès la validation, que la tentative réussisse ou non.
5. Confirmez la présence des entrées attendues dans **Mes espaces** et **Partagés avec moi**. Ouvrez un espace et un dossier connus pour prouver que l’identité récupérée peut utiliser ses autorisations existantes.
6. Verrouillez à nouveau Vault, effacez la copie temporaire du presse-papiers ou de la note, et conservez l’original protégé hors ligne.

<figure class="help-screenshot"><a href="/screenshots/vault-recovery-unlock-2026-10-12.webp"><img src="/screenshots/vault-recovery-unlock-2026-10-12.webp" alt="Récupération dosya Vault : champ Clé de récupération et action de déverrouillage par récupération." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Un déverrouillage par récupération réussi rétablit la même identité en mémoire pour cette session. <a href="/screenshots/vault-recovery-unlock-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

Vault se déverrouille et le contenu de l’espace connu se déchiffre avec l’identité existante. Ce contrôle ne change ni le mot de passe du Vault, ni l’enveloppe de récupération, ni les clés publiques, ni les adhésions, ni les fichiers, ni le forfait. La clé reste le seul recours si le mot de passe du Vault est perdu ensuite.

## Dépannage

**Le message « Impossible de déverrouiller votre Vault avec cette clé de récupération. » apparaît.** Vérifiez le compte et les 64 caractères hexadécimaux. Les espaces et tirets sont retirés d’office, mais un chiffre absent, un caractère non hexadécimal, la clé d’un autre compte ou une enveloppe stockée altérée empêche l’authentification.

**Le message « Impossible de vérifier l’état du chiffrement. » apparaît.** La recherche des clés du compte a échoué avant le contrôle. Rétablissez la connexion et touchez **Réessayer** ; ne configurez rien tant que l’état de l’identité est inconnu.

**Le déverrouillage réussit, mais un espace manque.** La clé de récupération rétablit l’identité du compte, pas une adhésion révoquée. Actualisez les espaces et, pour un espace partagé, demandez à un membre actuel d’en vérifier l’accès.

**Vous avez fermé « Enregistrer votre clé de récupération » sans garder la clé lors de la configuration.** Cette valeur générée n’est montrée qu’une fois, puis le magasin mobile l’oublie. dosya ne peut ni la révéler ni la reconstituer. Gardez le mot de passe du Vault : si les deux secrets sont perdus, l’identité chiffrée et ses données sont irrécupérables.

**Vous pensiez définir un nouveau mot de passe du Vault.** Le parcours mobile actuel ouvre seulement une session avec la clé dérivée de récupération. Il ne rechiffre pas l’enveloppe d’identité et ne remplace pas l’ancien mot de passe du Vault.

## Guides associés

- [Récupérer Vault](/files/vault-recovery)
- [Dépanner le déverrouillage de Vault](/troubleshooting/vault-unlock)
