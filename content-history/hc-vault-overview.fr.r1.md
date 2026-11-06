---
{
  "articleId": "hc-vault-overview",
  "locale": "fr",
  "revision": 1,
  "title": "Comprendre dosya Vault",
  "summary": "Découvrez la protection de Vault, le chiffrement dans le navigateur et les espaces, et quand préférer les fichiers ordinaires ou les liens de partage protégés par mot de passe.",
  "category": "files",
  "articleSlug": "vault-overview",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Configuration, déverrouillage, espaces, importation, téléchargement et verrouillage de Vault vérifiés dans l’application web locale actuelle et le magasin de chiffrement le 12/10/2026. Captures avec données représentatives isolées. Vérification ciblée du code source le 23/10/2026 : navigation des dossiers chiffrés, importations currentFolderId et filtrage du dépôt dans apps/web/src/components/e2ee/encrypted-browser.tsx, méthodes tenant compte des dossiers dans apps/web/src/stores/e2ee.ts. Distinction entre navigation de dossiers existants et importation d’arborescence non prise en charge. Date de revue complète initiale conservée. Aucune action Vault en production.",
  "related": [
    "hc-vault-setup",
    "hc-vault-files",
    "hc-vault-recovery",
    "hc-password-link"
  ],
  "keywords": [
    "Vault",
    "chiffrement de bout en bout",
    "fichiers chiffrés",
    "espace chiffré",
    "chiffrement côté client",
    "verrouillage de Vault"
  ],
  "sourceRevision": 2,
  "sourceHash": "e870663279e4dacd1ee330d4d7a427ccb1ed758814cd3eafe3f52f0b62beb60f"
}
---
dosya Vault est une zone distincte de fichiers chiffrés de bout en bout. Le navigateur chiffre le fichier avant sa sortie de l’appareil. dosya stocke le texte chiffré. Vous déverrouillez Vault localement avec le mot de passe du Vault ou la clé de récupération.

## Avant de commencer

- Décidez si le fichier exige la protection Vault ou les fonctions de collaboration du stockage ordinaire.
- Utilisez un navigateur à jour sur un appareil de confiance.
- Prévoyez où garder la clé de récupération avant la configuration. dosya ne la montre qu’une fois.
- Le mot de passe du compte dosya et celui du Vault protègent des choses différentes.

## Choisissez la bonne méthode de stockage

1. Utilisez les **fichiers ordinaires** pour le navigateur de fichiers et les processus de partage habituels.
2. Utilisez un **lien de partage protégé par mot de passe** si le destinataire a besoin de cette protection. Cela ne transforme pas le fichier stocké en fichier Vault.
3. Utilisez **Vault** pour le chiffrement dans le navigateur, si vous pouvez gérer un mot de passe du Vault distinct et une clé de récupération.
4. Dans Vault, choisissez ou créez un **Espace**. **Mes espaces** vous appartiennent. **Partagés avec moi** contient les espaces chiffrés auxquels un autre membre vous a donné accès.
5. Verrouillez Vault après usage, surtout sur un appareil partagé. Cela efface la session Vault active en mémoire.

<figure class="help-screenshot"><a href="/screenshots/vault-setup-passphrase-2026-10-12.webp"><img src="/screenshots/vault-setup-passphrase-2026-10-12.webp" alt="Configuration dosya Vault : mot de passe du Vault distinct et confirmation avant création de l’identité chiffrée." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>La configuration commence par un mot de passe du Vault distinct. Perdre ce mot de passe et la clé de récupération rend les fichiers chiffrés irrécupérables. <a href="/screenshots/vault-setup-passphrase-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

<figure class="help-screenshot"><a href="/screenshots/vault-encrypted-files-2026-10-12.webp"><img src="/screenshots/vault-encrypted-files-2026-10-12.webp" alt="dosya Vault déverrouillé : espaces chiffrés privés et partagés, badge de chiffrement de bout en bout, commande d’importation et fichiers chiffrés." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Vault déverrouillé organise les fichiers chiffrés en espaces. Les noms de fichiers et d’espaces de cette capture sont des exemples isolés. <a href="/screenshots/vault-encrypted-files-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

Vault déverrouillé affiche les espaces disponibles et permet d’utiliser leurs fichiers chiffrés. Le chiffrement à l’importation et le déchiffrement au téléchargement se font dans le navigateur. Après verrouillage ou fin de session, déverrouillez à nouveau pour lire ces fichiers.

## Limites et périmètre de sécurité

- dosya ne peut ni réinitialiser un mot de passe du Vault oublié, ni reconstituer une clé de récupération perdue.
- Le navigateur parcourt les dossiers chiffrés existants et importe des fichiers individuels dans le dossier actuel. Il n’importe pas d’arborescence : déposer un dossier ne recrée ni sa hiérarchie ni ses contenus imbriqués. Seuls les fichiers isolés déposés avec lui sont importés dans le dossier chiffré actuel.
- Les liens de partage ordinaires et leurs mots de passe sont distincts de l’accès Vault. Ils ne déchiffrent pas ses fichiers.
- Toute personne ayant votre clé de récupération peut déverrouiller votre identité Vault. Gardez-la comme un secret majeur.
- Le chiffrement de bout en bout protège le contenu dans le processus Vault. Il reste nécessaire de sécuriser l’appareil, la session du navigateur et le compte.

## Dépannage

**Vault demande un autre mot de passe.** Saisissez le mot de passe du Vault créé lors de la configuration, pas celui de votre compte.

**Un dossier déposé n’apparaît pas.** Le navigateur n’importe pas d’arborescences. Importez directement les fichiers nécessaires dans l’espace ou le dossier chiffré existant voulu. Ne supposez pas que les contenus imbriqués ont été importés.

**Un collègue ne peut pas ouvrir un lien de partage ordinaire vers un fichier Vault.** Vault utilise l’adhésion aux espaces chiffrés. Ajoutez le membre par le processus d’accès Vault, sans envoyer de lien de fichier standard.

**Les fichiers ont disparu après verrouillage.** Déverrouillez Vault. Le verrouillage retire la session locale, sans supprimer l’espace chiffré ni ses fichiers.

## Guides associés

- [Configurer et déverrouiller dosya Vault](/files/vault-setup)
- [Importer et télécharger des fichiers Vault chiffrés](/files/vault-files)
- [Récupérer l’accès à dosya Vault](/files/vault-recovery)
- [Protéger un lien de partage par mot de passe](/sharing/password-link)
