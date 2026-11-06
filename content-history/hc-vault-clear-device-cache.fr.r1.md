---
{
  "articleId": "hc-vault-clear-device-cache",
  "locale": "fr",
  "revision": 1,
  "title": "Vider sans risque un cache Vault périmé sur l’appareil",
  "summary": "Effacez uniquement l’état local de Vault : terminez les transferts, verrouillez-le, comprenez les repères d’espaces conservés et évitez la destruction irréversible de Vault.",
  "category": "files",
  "articleSlug": "vault-clear-device-cache",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification dans apps/web/src/stores/e2ee.ts, apps/web/src/components/e2ee/unlock-gate.tsx, apps/web/src/components/e2ee/encrypted-browser.tsx, apps/api/src/pages/api/e2ee/user-keys.ts et packages/e2ee-client/src/file.ts le 14/10/2026. Comportement en production non interrogé ; révision en attente de publication.",
  "related": [
    "hc-vault-recovery",
    "hc-vault-unlock-troubleshooting"
  ],
  "keywords": [
    "effacement du cache Vault de l’appareil",
    "récupération et diagnostic Vault",
    "aide dosya",
    "stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "9eee254bd96f13bfc97434a972d99714ec673adcb98c8d69a86c886ca5898de1"
}
---
Les secrets Vault restent en mémoire seulement. Le stockage persistant du navigateur garde des repères d’espaces non secrets : ID, noms, ancrages de propriété, regroupement par espace de travail et partage. Aucun mot de passe du Vault, clé de récupération, clé privée, session ni octet de fichier.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/vault-clear-device-cache-workflow-map-2026-10-14.webp" data-light-href="/screenshots/vault-clear-device-cache-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/vault-clear-device-cache-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/vault-clear-device-cache-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/vault-clear-device-cache-workflow-map-2026-10-14.webp" alt="Carte en quatre étapes adaptée au thème : finir les transferts Vault, choisir Verrouiller, effacer les données du site dosya et télécharger un fichier connu de l’espace attendu." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Ce nettoyage utilise les commandes existantes du navigateur et de Vault, sans inventer de bouton de réinitialisation dans l’application. <a class="workflow-map-full" href="/screenshots/vault-clear-device-cache-workflow-map-2026-10-14.webp" data-light-href="/screenshots/vault-clear-device-cache-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/vault-clear-device-cache-workflow-map-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Étapes

1. Attendez la disparition du squelette de chargement Vault et, pour toute importation, l’état **Importé** ou **Échec de l’import**. Il n’existe pas de file de transfert persistante à reprendre après effacement de l’état du navigateur.
2. Choisissez **Verrouiller** dans l’en-tête de Vault. Cela retire immédiatement de la mémoire la session, l’espace ouvert, les entrées déchiffrées, les membres et l’erreur actuelle.
3. Rechargez Vault et déverrouillez-le. Essayez d’abord cette réinitialisation prise en charge : elle garde la liste locale non secrète des espaces et récupère leur état chiffré avec une nouvelle session.
4. Si des noms d’espaces périmés persistent, déconnectez-vous et effacez les données du site dosya dans les paramètres du navigateur. Cela retire l’enregistrement localStorage `dosya_e2ee` et les autres données du site ; prévoyez de vous reconnecter.
5. Revenez à **Vault** et déverrouillez-le avec le mot de passe du Vault ou en choisissant **Utiliser la clé de récupération**. Laissez dosya lister les espaces accessibles à l’identité côté serveur.
6. Ouvrez l’espace et le dossier attendus, puis téléchargez un petit fichier connu. Un déchiffrement réussi prouve que les données cloud et l’identité actuelle concordent.

<figure class="help-screenshot"><a href="/screenshots/vault-recovery-unlock-2026-10-12.webp"><img src="/screenshots/vault-recovery-unlock-2026-10-12.webp" alt="Déverrouillage dosya Vault par récupération : Clé de récupération, Déverrouiller, Utiliser le mot de passe et Détruire le Vault et recommencer." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Après effacement de l’état local, utilisez le mot de passe du Vault ou la clé de récupération gardée pour recréer la session en mémoire. <a href="/screenshots/vault-recovery-unlock-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

**Évitez la mauvaise commande.** **Détruire le Vault et recommencer** ne nettoie pas le cache. Elle supprime définitivement l’identité Vault, les autorisations et adhésions de l’appelant après confirmation du mot de passe du compte. Les autres membres gardent leurs identités et accès aux données des espaces partagés. La 2FA par application d’authentification exige aussi un code actuel ; un compte en 2FA par code e-mail doit passer à une application d’authentification pour pouvoir détruire l’identité.

## Résultat attendu

Une nouvelle session en mémoire charge les métadonnées et les fichiers chiffrés des espaces sans supprimer le contenu serveur. Effacer les données du site ne fait perdre que les repères non secrets du navigateur ; l’identité Vault reste intacte.

## Guides associés

- [Récupérer l’accès Vault avec les identifiants gardés](/files/vault-recovery)
- [Dépanner les erreurs de déverrouillage de Vault](/troubleshooting/vault-unlock)
