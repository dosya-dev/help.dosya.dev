---
{
  "articleId": "hc-vault-lost-passphrase-plan",
  "locale": "fr",
  "revision": 1,
  "title": "Prévoir la perte du mot de passe du Vault",
  "summary": "Récupérez Vault avec la clé de récupération montrée une seule fois, identifiez les erreurs exactes et ne détruisez l’identité qu’en acceptant que ses données deviennent définitivement illisibles.",
  "category": "files",
  "articleSlug": "vault-lost-passphrase-plan",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification dans apps/web/src/stores/e2ee.ts, apps/web/src/components/e2ee/unlock-gate.tsx, apps/web/src/components/e2ee/encrypted-browser.tsx, apps/api/src/pages/api/e2ee/user-keys.ts et packages/e2ee-client/src/file.ts le 14/10/2026. Comportement en production non interrogé ; révision en attente de publication.",
  "related": [
    "hc-vault-recovery",
    "hc-vault-unlock-troubleshooting"
  ],
  "keywords": [
    "perte du mot de passe du Vault",
    "récupération et diagnostic Vault",
    "aide dosya",
    "stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "ebba2e723bff2bcd64ba38c30c161af1b08b485ec3c75b28e53cce4b7abafc3f"
}
---
dosya ne peut révéler ni réinitialiser le mot de passe du Vault. La clé de récupération montrée une fois à la configuration est l’alternative prise en charge ; espaces et tirets d’une clé collée sont ignorés.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/vault-lost-passphrase-plan-workflow-map-2026-10-14.webp" data-light-href="/screenshots/vault-lost-passphrase-plan-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/vault-lost-passphrase-plan-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/vault-lost-passphrase-plan-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/vault-lost-passphrase-plan-workflow-map-2026-10-14.webp" alt="Carte en quatre étapes adaptée au thème : passer en récupération, déverrouiller, vérifier un espace et réserver la destruction puis la recréation au dernier recours." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Ce plan distingue la récupération d’accès de la destruction irréversible de l’identité. <a class="workflow-map-full" href="/screenshots/vault-lost-passphrase-plan-workflow-map-2026-10-14.webp" data-light-href="/screenshots/vault-lost-passphrase-plan-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/vault-lost-passphrase-plan-workflow-map-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Étapes

1. Dans la carte **Déverrouiller le Vault**, choisissez **Utiliser la clé de récupération**. Ne créez pas de nouvelle identité tant que les fichiers chiffrés existants restent nécessaires.
2. Collez la clé dans **Clé de récupération**. Elle peut contenir des espaces ou des tirets : la normalisation les retire sans changer la casse.
3. Choisissez **Déverrouiller** et attendez l’écran Vault. Une mauvaise clé produit `Impossible de déverrouiller votre Vault avec cette clé de récupération.` Une version sans récupération indique que ce déverrouillage y est indisponible.
4. Ouvrez chaque espace important et téléchargez un fichier connu. Le déverrouillage seul est une preuve moins solide que le déchiffrement de contenu réel.
5. Gardez les éléments d’accès récupérés hors ligne. La clé du dialogue de configuration n’est montrée qu’une fois et jamais conservée par le magasin web.
6. Si la récupération est impossible, utilisez **Détruire le Vault et recommencer** uniquement pour supprimer définitivement votre identité, vos autorisations et vos adhésions aux espaces.

<figure class="help-screenshot"><a href="/screenshots/vault-recovery-unlock-2026-10-12.webp"><img src="/screenshots/vault-recovery-unlock-2026-10-12.webp" alt="Récupération Vault : champ de clé, Déverrouiller, Utiliser le mot de passe et Détruire le Vault et recommencer." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Le mode clé de récupération est le parcours pris en charge si le mot de passe du Vault est indisponible. <a href="/screenshots/vault-recovery-unlock-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

**Qui perd l’accès.** La destruction retire uniquement l’identité et l’accès de l’appelant. Les autres membres gardent leurs identités et accès aux données partagées ; plus personne ne peut ouvrir un espace sans membre restant.

**Confirmation de dernier recours.** Détruire l’identité exige de saisir le mot de passe du compte dosya et de cocher la case `Je comprends que mes fichiers chiffrés seront irrécupérables après cette opération.` La 2FA par application d’authentification exige aussi un code actuel. La 2FA par code e-mail ne permet pas cette opération ; passez à une application d’authentification dans les paramètres de sécurité avant de réessayer. Aucune annulation possible : l’assistance ne peut reconstituer les clés d’identité détruites.

## Résultat attendu

Une clé de récupération valide rétablit l’accès au déchiffrement et au téléchargement de fichiers connus. Sans identifiant conservé, vous prenez une décision irréversible explicite, sans confondre une nouvelle configuration de Vault et une récupération.

## Guides associés

- [Suivre le guide complet de récupération Vault](/files/vault-recovery)
- [Interpréter les échecs de déverrouillage de Vault](/troubleshooting/vault-unlock)
