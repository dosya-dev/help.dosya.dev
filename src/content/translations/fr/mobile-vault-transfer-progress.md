---
{
  "articleId": "hc-mobile-vault-transfer-progress",
  "locale": "fr",
  "revision": 1,
  "title": "Suivre les transferts Vault sur mobile",
  "summary": "Suivez les octets importés et téléchargés dans Vault, relancez les importations en échec, gérez les échecs de téléchargement et comprenez le verrouillage après cinq minutes.",
  "category": "files",
  "articleSlug": "mobile-vault-transfer-progress",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Sources vérifiées localement le 2026-10-14 : apps/mobile/src/vault/ui/TransferBar.tsx, apps/mobile/src/vault/store.ts, apps/mobile/app/(tabs)/vault/space/[id]/[folderId].tsx, apps/mobile/app/(tabs)/vault/file.tsx. Comportement en production non testé ; révision en attente de publication.",
  "related": [
    "hc-vault-setup",
    "hc-vault-members"
  ],
  "keywords": [
    "progression de transfert Vault mobile",
    "Vault dans l’application mobile",
    "aide dosya",
    "stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "4117b0decf4475559dc66893d1112ef22783d8bec9d4d7f2f3a53d177d514f62"
}
---
Les transferts Vault n’existent que dans la session déverrouillée. Chaque ligne montre le nom du fichier et les octets écrits sous la forme `_done_ of _total_`. Les lignes terminées disparaissent seules.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-vault-transfer-progress-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-vault-transfer-progress-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-vault-transfer-progress-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-vault-transfer-progress-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-vault-transfer-progress-help-workflow-2026-10-14.webp" alt="Processus de transfert Vault mobile : garder l’espace déverrouillé, réessayer l’importation dans la même ligne, vérifier l’élément chiffré à destination et terminer avant cinq minutes en arrière-plan." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Processus de transfert Vault mobile : gardez l’espace déverrouillé, réessayez l’importation en échec dans sa ligne, vérifiez l’élément chiffré à destination et terminez avant le verrouillage après cinq minutes en arrière-plan. <a class="workflow-map-full" href="/screenshots/mobile-vault-transfer-progress-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-vault-transfer-progress-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-vault-transfer-progress-help-workflow-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

Une importation en échec affiche **Impossible d’importer _name_.**, avec **Réessayer** et **Fermer**. Réessayer réutilise la même ligne et la même source, sans seconde ligne en échec susceptible d’importer un doublon. Un téléchargement en échec affiche **Impossible de télécharger _name_.**, sans données de reprise. Fermez-le, revenez au dossier et rouvrez le fichier.

## Étapes

1. Gardez Vault déverrouillé et restez dans l’espace concerné pendant le transfert.
2. Lisez le nom et le compteur d’octets. Sans total connu, seuls les octets transférés s’affichent.
3. Pour **Impossible d’importer _name_.**, corrigez la connexion ou le rattachement à l’espace de travail et touchez **Réessayer** sur cette même ligne.
4. Pour **Impossible de télécharger _name_.**, touchez **Fermer**, revenez au dossier de l’espace et rouvrez le fichier pour un nouveau téléchargement.
5. Après disparition d’une ligne d’importation terminée, actualisez ou inspectez le dossier de destination et ouvrez le nouvel élément chiffré.
6. Terminez ou abandonnez volontairement les transferts avant cinq minutes de Vault en arrière-plan : le verrouillage automatique interrompt les téléchargements et efface le cache déchiffré.

Après une réponse 412, l’importation peut retenter une fois le rattachement à l’espace de travail. **Fermer** retire seulement la ligne d’état, sans interrompre une importation active. Fermer une importation en échec supprime aussi la copie en clair du sélecteur dans le cache : **Réessayer** disparaît. Verrouiller efface toutes les lignes, interrompt les téléchargements vers le cache et retire les fichiers déchiffrés de la session.

## Résultat attendu

La ligne d’un transfert réussi disparaît : l’élément importé est présent ou le fichier téléchargé s’ouvre depuis le cache de session. Une importation en échec peut explicitement être réessayée. Un téléchargement en échec se relance en fermant sa ligne puis en rouvrant le fichier.

## Guides associés

- [Configurer Vault](/files/vault-setup)
- [Gérer les membres de Vault](/files/vault-member-access)
