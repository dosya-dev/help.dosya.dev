---
{
  "articleId": "hc-mobile-vault-open-file",
  "locale": "fr",
  "revision": 1,
  "title": "Ouvrir un fichier Vault sur mobile",
  "summary": "Ouvrez et déchiffrez un fichier Vault sur mobile. Découvrez les formats avec aperçu intégré et résolvez les erreurs d’espace, de réseau ou d’intégrité sans risque.",
  "category": "files",
  "articleSlug": "mobile-vault-open-file",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Sources examinées localement : apps/mobile/app/(tabs)/vault/file.tsx, apps/mobile/src/vault/store.ts, apps/mobile/src/vault/cache.ts, apps/mobile/src/vault/client.ts, packages/e2ee-client/src/file.ts, packages/e2ee-core/src/file.ts, apps/mobile/src/files/saveToDevice.ts et apps/mobile/src/files/download.ts. Comportement en production non testé pendant cette mise à jour documentaire.",
  "related": [
    "hc-vault-setup",
    "hc-vault-members"
  ],
  "keywords": [
    "ouvrir un fichier Vault mobile",
    "Vault dans l’application mobile",
    "aide dosya",
    "stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "5579c7324fa74d485780108cad09ac7e709d52c2f15ae588ff964525ff8cebec"
}
---
Ouvrir un fichier Vault le déchiffre localement. Le téléphone obtient des URL temporaires pour les blocs chiffrés, vérifie chaque bloc avec son identifiant SHA-256, l’authentifie avec XChaCha20-Poly1305 et écrit son contenu en clair dans le cache privé Vault de l’application.

<figure class="help-screenshot"><a href="/screenshots/mobile-vault-open-file-help-workflow-2026-10-14.webp"><img src="/screenshots/mobile-vault-open-file-help-workflow-2026-10-14.webp" alt="Parcours de fichier Vault mobile : ligne d’un dossier chiffré, téléchargement de blocs, déchiffrement local et aperçu." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>La visionneuse ne transmet pas les URL du contenu chiffré au système. dosya déchiffre le fichier avant de l’afficher. <a href="/screenshots/mobile-vault-open-file-help-workflow-2026-10-14.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Avant de commencer

- Déverrouillez **Vault**, ouvrez le bon espace et rejoignez le dossier du fichier.
- Le compte doit toujours être membre de cet espace et posséder une autorisation valide pour sa clé. Les rôles d’espace de travail ordinaires ne contrôlent pas séparément les lectures Vault.
- Gardez assez de stockage libre pour une copie déchiffrée. Les téléchargements Vault n’ont pas de quota distinct de cache de 1 Gio : les limites pratiques sont le stockage disponible et la taille réelle du fichier.
- Les images et les vidéos s’affichent sur place. Les autres types montrent le nom et la taille connue avec **Enregistrer sur l’appareil** et **Partager** après déchiffrement.

## Étapes

1. Touchez le fichier dans le dossier de l’espace. L’écran vérifie d’abord que l’espace demandé est ouvert.
2. Gardez l’écran actif pendant l’affichage des octets téléchargés. Les données chiffrées arrivent en blocs définis par le contenu, de 4 Mio au plus en clair.
3. Attendez l’**Aperçu**. Les images et les vidéos s’ouvrent dans leur vue. Un type non pris en charge affiche une fiche de document.
4. Utilisez **Enregistrer sur l’appareil** seulement pour une copie durable en clair hors de Vault. Les images et les vidéos vont dans Photos ou la galerie. Les fichiers non multimédias Android de 64 Mio au plus passent par un sélecteur de dossier. Seuls les fichiers non multimédias iOS ou les documents Android plus gros ouvrent la feuille de partage. **Partager** transmet toujours le fichier de cache déchiffré à une autre application via la feuille système.
5. Revenez avec la commande en haut à gauche. Utilisez **Verrouiller** dans la vue d’ensemble Vault pour effacer immédiatement le cache déchiffré de la session.

<figure class="help-screenshot"><a href="/screenshots/vault-overview-2026-10-13.webp"><img src="/screenshots/vault-overview-2026-10-13.webp" alt="Vue d’ensemble Vault avec Verrouiller pour terminer la session après consultation d’un fichier chiffré." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Verrouiller annule les téléchargements Vault actifs et supprime le cache en clair créé pour la consultation. <a href="/screenshots/vault-overview-2026-10-13.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

Le fichier choisi s’ouvre depuis le cache déchiffré localement. L’objet cloud reste chiffré. Le consulter ne l’exporte pas, ne le partage pas, ne le renomme pas, ne le modifie pas et ne le supprime pas. Une seconde ouverture pendant la même session déverrouillée peut réutiliser le cache.

## Dépannage

**Vous voyez « Impossible d’ouvrir l’espace. »** L’écran n’a pas pu ouvrir l’espace demandé avant de récupérer le contenu. Rouvrez-le depuis **Vault** et vérifiez que votre adhésion n’a pas été révoquée.

**Vous voyez « Impossible de télécharger filename. »** Échec du transfert chiffré, du déchiffrement du manifeste, de la vérification des blocs, de l’écriture ou du stockage disponible. Les erreurs réseau et 5xx sur les blocs sont réessayées après 500 ms, 1,5 et 4 secondes. Les 4xx ne le sont pas. Corrigez le problème de réseau ou de stockage, puis rouvrez le fichier depuis le dossier.

**Vous voyez « Impossible d’ouvrir ce fichier. »** Aucun chemin local utilisable n’a été produit. Revenez en arrière au lieu d’attendre l’indicateur. Déverrouillez à nouveau si nécessaire et réessayez depuis la liste du dossier.

**Vault s’est verrouillé pendant l’ouverture.** Après cinq minutes en arrière-plan, verrouillage explicite, déconnexion ou changement de compte, l’application redirige vers **Vault**, interrompt les téléchargements et efface le cache en clair. Déverrouiller puis rouvrir le fichier retélécharge les blocs chiffrés.

**Seuls le nom et la taille s’affichent.** Ce repli concerne un format sans vue d’image ou de vidéo. **Enregistrer sur l’appareil** l’exporte vers la destination propre à la plateforme décrite plus haut. **Partager** le transmet à une application compatible. Les deux actions sortent du contenu en clair de Vault.

## Guides associés

- [Configurer Vault](/files/vault-setup)
- [Gérer les membres de Vault](/files/vault-member-access)
