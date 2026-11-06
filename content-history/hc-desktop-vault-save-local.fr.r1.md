---
{
  "articleId": "hc-desktop-vault-save-local",
  "locale": "fr",
  "revision": 1,
  "title": "Enregistrer localement un fichier de Vault depuis l’application de bureau",
  "summary": "Déverrouillez Vault, téléchargez et déchiffrez un fichier vers une destination locale fiable, puis protégez la copie en texte clair qui reste sur le disque, hors de Vault.",
  "category": "desktop",
  "articleSlug": "desktop-vault-save-local",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification de la source effectuée le 15/10/2026 à partir de apps/desktop/src/renderer/components/vault/VaultBrowser.tsx, apps/desktop/src/renderer/components/vault/UnlockGate.tsx, apps/desktop/src/renderer/lib/vault/store.ts et apps/desktop/src/main/vault-save.ts ; aucun fichier Vault de production n’a été déchiffré.",
  "related": [
    "hc-vault-overview",
    "hc-vault-recovery"
  ],
  "keywords": [
    "enregistrer localement un fichier Vault depuis l’application de bureau",
    "Vault dans l’application de bureau",
    "aide dosya",
    "stockage cloud sur ordinateur"
  ],
  "sourceRevision": 5,
  "sourceHash": "28b317edd887186da6163720b2137d7299bcac872caaeba27909ecbd2386ce5f"
}
---
L’enregistrement depuis Vault déchiffre l’objet sélectionné sur l’appareil et écrit une copie locale en texte clair. Cette copie n’est plus protégée par le chiffrement de Vault : choisissez donc soigneusement sa destination et sa durée de conservation.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-vault-save-local-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-vault-save-local-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-vault-save-local-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-vault-save-local-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-vault-save-local-help-workflow-2026-10-14.webp" alt="Carte en quatre étapes pour enregistrer un fichier Vault : déverrouiller Vault, choisir « télécharger », valider « Save decrypted file », vérifier et protéger le résultat en texte clair." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Téléchargez et déchiffrez un élément de Vault tout en gardant le contrôle de la copie locale non chiffrée obtenue. <a class="workflow-map-full" href="/screenshots/desktop-vault-save-local-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-vault-save-local-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-vault-save-local-help-workflow-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Avant de commencer

Ouvrez **Vault** et utilisez **Déverrouiller le Vault** avec le mot de passe du Vault ou **Déverrouiller avec la clé de récupération**. Vérifiez le nom et la taille de l’élément ciblé avant de commencer. L’application de bureau autorise jusqu’à quatre enregistrements simultanés ou en attente ; une autre tentative peut renvoyer **Trop de téléchargements en cours**.

## Étapes

1. Déverrouillez Vault et sélectionnez l’élément chiffré concerné dans l’espace de travail Vault actif.
2. Utilisez le contrôle **Télécharger** de l’élément ; la boîte de dialogue du système d’exploitation intitulée **Enregistrer le fichier déchiffré** s’ouvre.
3. Choisissez une destination fiable, vérifiez le nom de sortie nettoyé, puis confirmez l’enregistrement ; l’annulation à ce stade empêche le début du déchiffrement.
4. Attendez pendant que le contenu de Vault est déchiffré par blocs de 4 Mio en texte clair et transmis à la destination locale.
5. Vérifiez la notification **Enregistré** et son reçu **Enregistré dans {path}**, puis ouvrez le fichier et comparez son contenu attendu.
6. Déplacez, chiffrez ou supprimez la copie en texte clair conformément à la politique locale lorsque vous n’en avez plus besoin.

<figure class="help-screenshot"><a href="/screenshots/vault-overview-2026-10-13.webp"><img src="/screenshots/vault-overview-2026-10-13.webp" alt="Référence : page de présentation de Dosya Vault." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Référence pour « Enregistrer localement un fichier de Vault depuis l’application de bureau » : page de présentation de Dosya Vault. <a href="/screenshots/vault-overview-2026-10-13.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

Un nouveau fichier reçoit le mode `0600`, réservé au propriétaire si la plateforme le permet. Le remplacement d’un fichier conserve ses autorisations. En cas d’erreur d’écriture ou de déchiffrement, **Téléchargement impossible** s’affiche, l’écriture est interrompue et la sortie partielle en texte clair est supprimée.

L’opération d’enregistrement ne supprime ni ne modifie l’élément chiffré de Vault. Ce flux ne comporte aucune limite globale de taille de fichier, même si chaque bloc IPC est limité à 64 Mio.

## Résultat attendu

L’élément sélectionné reste chiffré dans Vault et une copie lisible en texte clair existe à l’emplacement local approuvé. Le reçu « Enregistré » indique précisément où cette copie a été écrite.

Traitez le résultat local comme une donnée sensible ordinaire. Les clés de récupération de Vault et le chiffrement ne le protègent plus après un déchiffrement réussi.

## Guides associés

- [Comprendre Vault](/files/vault-overview)
- [Récupérer Vault](/files/vault-recovery)
