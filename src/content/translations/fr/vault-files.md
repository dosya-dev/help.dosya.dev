---
{
  "articleId": "hc-vault-files",
  "locale": "fr",
  "revision": 1,
  "title": "Importer et télécharger des fichiers Vault chiffrés",
  "summary": "Créez ou choisissez un espace chiffré, importez les fichiers chiffrés par le navigateur, téléchargez-les et vérifiez-les en respectant les limites actuelles de Vault.",
  "category": "files",
  "articleSlug": "vault-files",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Sélection d’espace Vault, importation chiffrée, liste de fichiers et téléchargement dans le navigateur vérifiés dans l’application web locale actuelle et l’API le 12/10/2026. Capture avec fichiers représentatifs isolés. Vérification ciblée du code source le 23/10/2026 : navigation de dossiers chiffrés, importations currentFolderId et filtrage du dépôt dans apps/web/src/components/e2ee/encrypted-browser.tsx, méthodes tenant compte des dossiers dans apps/web/src/stores/e2ee.ts. Distinction entre navigation de dossiers existants et importation d’arborescence non prise en charge. Date de revue complète initiale conservée ; aucune action Vault en production.",
  "related": [
    "hc-vault-overview",
    "hc-vault-setup",
    "hc-vault-recovery",
    "hc-download-files"
  ],
  "keywords": [
    "importation Vault",
    "téléchargement Vault",
    "fichiers chiffrés",
    "espace chiffré",
    "chiffrement à l’importation",
    "déchiffrement au téléchargement"
  ],
  "sourceRevision": 2,
  "sourceHash": "e24cc385f5913c9c6ae8856e0c335ed0b0f13a2f81e5910408793d3d5ed3d999"
}
---
Les fichiers Vault appartiennent à un espace chiffré. Le navigateur chiffre le fichier avant l’importation et le déchiffre après réception au téléchargement. Gardez Vault déverrouillé jusqu’à la fin de l’opération.

## Avant de commencer

- Configurez et déverrouillez Vault.
- Choisissez l’espace destiné au fichier et confirmez votre accès.
- Gardez assez de place sur le disque local pour l’original et le téléchargement terminé.
- Importez des fichiers individuels à la racine de l’espace ou dans un dossier chiffré existant. Le navigateur parcourt les dossiers existants, sans importer d’arborescence déposée.
- Pour un fichier important, gardez la source jusqu’à avoir téléchargé et ouvert une copie de vérification.

## Étapes : importez un fichier chiffré

1. Ouvrez **Vault** et déverrouillez-le.
2. Choisissez un espace dans **Mes espaces** ou **Partagés avec moi**, ou créez l’espace voulu si cette option est proposée. Pour importer dans un dossier chiffré existant, ouvrez-le d’abord ; confirmez la destination dans le fil d’Ariane.
3. Choisissez **Importer**, puis un ou plusieurs fichiers.
4. Gardez l’onglet ouvert pendant que le navigateur chiffre et importe chaque fichier.
5. Attendez que les fichiers figurent dans l’espace choisi sans état de transfert actif.
6. Vérifiez les noms et tailles affichés avant de supprimer vos originaux locaux.

<figure class="help-screenshot"><a href="/screenshots/vault-encrypted-files-2026-10-12.webp"><img src="/screenshots/vault-encrypted-files-2026-10-12.webp" alt="Liste de fichiers dosya Vault déverrouillé : espaces privés et partagés, état chiffré, bouton Importer et actions sur les fichiers chiffrés stockés." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Choisissez l’espace chiffré voulu avant l’importation. La capture utilise des noms et tailles de fichiers représentatifs isolés. <a href="/screenshots/vault-encrypted-files-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Étapes : téléchargez et vérifiez un fichier

1. Déverrouillez Vault et ouvrez l’espace du fichier.
2. Ouvrez son menu d’actions et choisissez **Télécharger**.
3. Gardez Vault déverrouillé et l’onglet ouvert pendant la réception et le déchiffrement.
4. Ouvrez la copie téléchargée localement.
5. Pour des données critiques, comparez la taille, le format et le contenu avec l’original attendu avant de considérer la copie comme vérifiée.

## Résultat attendu

Le fichier importé apparaît dans l’espace choisi et reste accessible après verrouillage et déverrouillage de Vault. Une fois le téléchargement terminé, le fichier s’ouvre comme l’original lisible sur votre appareil ; le résultat final n’est pas du texte chiffré.

## Limites et périmètre du partage

- Le navigateur ouvre les dossiers chiffrés existants, mais déposer un dossier ne recrée ni son arborescence ni ses contenus imbriqués. Seuls les fichiers isolés déposés avec lui sont importés dans le dossier chiffré actuel.
- Les liens de partage dosya ordinaires ne donnent pas accès au déchiffrement d’un fichier Vault. Ajoutez les personnes voulues à l’espace chiffré.
- Fermer l’onglet, verrouiller Vault ou perdre la connexion peut interrompre une opération en cours.
- Les actions disponibles dépendent de votre accès à cet espace chiffré.
- Le chiffrement Vault n’analyse ni ne répare un fichier source endommagé. Vérifiez la source avant l’importation et la copie locale après téléchargement.

## Dépannage

**L’importation s’est arrêtée.** Déverrouillez Vault au besoin, vérifiez la connexion réseau et réessayez en gardant l’onglet actif. Vérifiez si le fichier figure déjà dans la liste pour éviter un doublon.

**Seuls les fichiers isolés sont apparus après le dépôt.** Le navigateur accepte les fichiers déposés avec un dossier, mais ignore son arborescence et ses contenus imbriqués. Vérifiez le dossier chiffré actuel, puis importez les fichiers nécessaires directement. L’arborescence ignorée n’a pas été importée.

**Le fichier téléchargé ne s’ouvre pas.** Attendez la fin du téléchargement du navigateur, puis réessayez avec Vault déverrouillé. Comparez la taille avec celle de la liste et vérifiez qu’une application locale adaptée prend en charge son format.

**Un collaborateur ne voit pas le fichier.** Confirmez son accès au même espace chiffré. Être membre de l’espace de travail ordinaire ou posséder un lien de partage standard ne suffit pas pour déchiffrer les fichiers Vault.

## Guides associés

- [Comprendre dosya Vault](/files/vault-overview)
- [Configurer et déverrouiller dosya Vault](/files/vault-setup)
- [Récupérer l’accès à dosya Vault](/files/vault-recovery)
- [Télécharger des fichiers du stockage ordinaire](/uploading/download-files)
