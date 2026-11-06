---
{
  "articleId": "hc-vault-wrong-workspace",
  "locale": "fr",
  "revision": 1,
  "title": "Afficher les espaces Vault du bon espace de travail",
  "summary": "Sur mobile, passez à l’espace de travail lié à l’espace Vault attendu, distinguez Mes espaces de Partagés avec moi et actualisez sans risque la liste propre au compte.",
  "category": "files",
  "articleSlug": "vault-wrong-workspace",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification dans le code source local actuel : en-tête d’espace de travail mobile, découverte et filtrage des espaces Vault par espace de travail actif, espaces partagés, persistance par compte et déverrouillage le 14/10/2026. Visuel et textes répétés vérifiés selon les consignes et le sujet de capture existants du guide ; migration : apps/help/scripts/rewrite-task-copy.mjs. Aucun comportement produit ni visuel modifié.",
  "related": [
    "hc-vault-recovery",
    "hc-vault-unlock-troubleshooting"
  ],
  "keywords": [
    "Vault mauvais espace de travail",
    "espace de travail de stockage cloud chiffré",
    "espace Vault manquant",
    "changement d’espace de travail Vault",
    "dosya Vault"
  ],
  "sourceRevision": 3,
  "sourceHash": "396550a4814383f20dca5cab24c8ece703b6679ea3519a9c507da4eba0e442df"
}
---
Vault mobile filtre **Mes espaces** selon l’espace de travail de son en-tête. Un espace Vault lié à un autre espace de travail n’y apparaît qu’après changement de contexte. Les espaces partagés par autrui figurent séparément dans **Partagés avec moi**.

<figure class="help-screenshot"><a href="/screenshots/vault-workspace-scope-map-2026-10-14.webp"><img src="/screenshots/vault-workspace-scope-map-2026-10-14.webp" alt="Processus « Afficher les espaces Vault du bon espace de travail » : touchez l’en-tête pour ouvrir Espaces de travail, puis ouvrez l’espace Vault et vérifiez un dossier attendu ou un fichier sans risque." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Carte de l’interface : lisez l’en-tête d’espace de travail Vault, changez de contexte, consultez Mes espaces puis Partagés avec moi. <a href="/screenshots/vault-workspace-scope-map-2026-10-14.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Avant de commencer

- Confirmez quel compte dosya possède ou reçoit l’espace Vault attendu.
- Identifiez l’espace de travail dosya ordinaire qui lui est associé.
- Gardez le mot de passe du Vault et la clé de récupération hors ligne privés. Changer d’espace de travail ne demande pas de les ressaisir tant que Vault reste déverrouillé.
- Ne créez pas d’espace de remplacement au seul motif que l’espace attendu manque dans la vue de l’espace de travail actuel.

## Étapes : changez le périmètre d’espace de travail de Vault

1. Ouvrez l’onglet **Vault** et déverrouillez-le normalement.
2. Lisez le nom de l’espace de travail dans l’en-tête au-dessus du contenu Vault.
3. Touchez cet en-tête pour ouvrir **Espaces de travail**.
4. Choisissez l’espace de travail associé à l’espace Vault manquant. Attendez la fin de la transition.
5. Revenez à **Mes espaces** et cherchez le nom attendu.
6. S’il a été créé ou renommé sur un autre appareil, laissez le nom provisoire découvert s’actualiser depuis les métadonnées chiffrées de l’espace.
7. Consultez **Partagés avec moi** si quelqu’un a partagé l’espace avec vous. Les espaces partagés sont listés séparément du filtre **Mes espaces** de l’espace de travail actif.
8. Ouvrez l’espace Vault et vérifiez un dossier attendu ou un fichier sans risque.

<figure class="help-screenshot"><a href="/screenshots/vault-recovery-unlock-2026-10-12.webp"><img src="/screenshots/vault-recovery-unlock-2026-10-12.webp" alt="Récupération dosya Vault pour déverrouiller les espaces chiffrés avec une clé de récupération hors ligne." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>La récupération rétablit l’accès à l’identité Vault. Elle ne choisit pas d’espace de travail et ne déplace pas d’espace Vault entre espaces de travail. <a href="/screenshots/vault-recovery-unlock-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

**Mes espaces** affiche les espaces Vault liés à l’espace de travail choisi. Ouvrir celui attendu affiche son contenu déchiffré. Un espace partagé reste dans **Partagés avec moi**, quel que soit l’espace de travail actif.

## Limites et précisions

- La liste des espaces connus est stockée par compte connecté sur le téléphone. Changer de compte dosya change l’identité Vault et la liste disponibles.
- Les anciens espaces sans association stockée à un espace de travail global peuvent apparaître dans plusieurs contextes.
- Créer un espace avec **Nouvel espace** le rattache à l’espace de travail actif à ce moment. Vérifiez l’en-tête avant la création.
- Changer d’espace de travail modifie le filtre de liste ; cela ne déchiffre ni ne copie, ne renomme ni ne déplace les fichiers chiffrés.

## Dépannage

**Le bon espace de travail n’affiche aucun espace Vault.** Confirmez le compte dosya, déverrouillez Vault et attendez la fin de la découverte initiale. Utilisez **Réessayer** si le contrôle d’identité ou d’espaces signale une erreur.

**Un espace a un nom provisoire.** Gardez brièvement la liste déverrouillée ouverte. dosya résout les noms en arrière-plan depuis les métadonnées chiffrées des espaces.

**L’espace est partagé avec vous, vous n’en êtes pas propriétaire.** Consultez **Partagés avec moi**, volontairement séparé de **Mes espaces**.

**Vault demande des données de récupération.** Terminez d’abord le déverrouillage ou la récupération. L’assistance ne peut reconstituer un mot de passe du Vault ou une clé de récupération perdus.

## Guides associés

- [Récupérer Vault](/files/vault-recovery)
- [Dépanner le déverrouillage de Vault](/troubleshooting/vault-unlock)
