---
{
  "articleId": "hc-desktop-vault-upload",
  "locale": "fr",
  "revision": 1,
  "title": "Importer un fichier Vault chiffré sur ordinateur",
  "summary": "Importez des fichiers dans un espace Vault déverrouillé, comprenez le chiffrement local et les limites de stockage, puis résolvez les échecs liés aux dossiers ou aux quotas sur ordinateur.",
  "category": "desktop",
  "articleSlug": "desktop-vault-upload",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérifié localement avec apps/desktop/src/renderer/components/vault/VaultBrowser.tsx, apps/desktop/src/renderer/lib/vault/store.ts, packages/e2ee-core/src/chunker.ts et apps/api/src/pages/api/e2ee/chunk-upload-url.ts. Le comportement en production n’a pas été testé et aucune action de production n’a été effectuée.",
  "related": [
    "hc-vault-overview",
    "hc-vault-recovery"
  ],
  "keywords": [
    "importation Vault sur ordinateur",
    "Vault dans l’application de bureau",
    "Aide dosya",
    "stockage cloud sur ordinateur"
  ],
  "sourceRevision": 5,
  "sourceHash": "7d0ddfbc90654f7ef7cf55f748aad175b35deb8efea9fc8400a4131c131f42a3"
}
---
Vault chiffre chaque fichier sélectionné sur l’ordinateur avant son importation. L’importateur actuel sur ordinateur charge d’abord tout le fichier en mémoire, puis le divise en blocs définis par le contenu avec une taille minimale visée de 256 Kio, une taille moyenne d’environ 1 Mio et une taille maximale de 4 Mio en texte en clair ; le dernier bloc peut être inférieur à 256 Kio.

<figure class="help-screenshot"><a href="/screenshots/desktop-vault-upload-help-workflow-2026-10-14.webp"><img src="/screenshots/desktop-vault-upload-help-workflow-2026-10-14.webp" alt="Processus d’importation Vault sur ordinateur, de la sélection d’un espace déverrouillé à la confirmation « Importé »." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Sélectionnez les fichiers dans l’espace voulu et attendez que la confirmation d’importation s’affiche. <a href="/screenshots/desktop-vault-upload-help-workflow-2026-10-14.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Avant de commencer

- Déverrouillez **Vault**, ouvrez un espace et accédez au dossier indiqué dans le fil d’Ariane.
- Vérifiez le stockage disponible pour l’espace de travail associé à cet espace. Les octets Vault comptent dans le forfait actif du propriétaire et dans tout plafond de stockage de l’espace de travail en Go entiers ; un refus pour dépassement de quota vous indique de vider la corbeille ou d’augmenter la capacité.
- Choisissez des fichiers tenant dans la mémoire disponible. Le moteur de rendu sur ordinateur met chaque fichier en mémoire tampon avant chiffrement : les très gros fichiers peuvent donc échouer localement malgré un quota cloud suffisant.
- Vous devez rester membre de l’espace chiffré. L’importation n’est pas limitée par un forfait Vault distinct, mais l’espace de travail de destination doit exister et avoir un quota disponible.

## Étapes

1. Dans **Vault**, sélectionnez l’espace voulu et ouvrez le dossier de destination.
2. Cliquez sur **Importer**, sélectionnez un ou plusieurs fichiers, puis confirmez dans le sélecteur du système d’exploitation. La grille affiche un état d’activité pendant le traitement séquentiel des fichiers.
3. Vous pouvez aussi faire glisser des fichiers isolés vers la zone Vault en pointillés. Si la sélection déposée contient un dossier, l’application affiche **Le Vault ne prend pas encore en charge les dossiers.**. Seuls les fichiers isolés du niveau supérieur sont importés ; le contenu des sous-dossiers ne l’est pas.
4. Laissez l’application ouverte jusqu’à ce que la notification indique **Importé** et précise le nom ou le nombre de fichiers.
5. Vérifiez que chaque nouvelle carte de fichier chiffré apparaît dans le même dossier. L’étiquette d’extension de la carte est dérivée de son nom ; il ne s’agit pas d’un aperçu déchiffré.

<figure class="help-screenshot"><a href="/screenshots/vault-overview-2026-10-13.webp"><img src="/screenshots/vault-overview-2026-10-13.webp" alt="Vue du chiffrement Vault : le texte en clair reste sur l’appareil, les blocs chiffrés sont envoyés vers le stockage cloud." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Le flux d’importation envoie des blocs chiffrés et des métadonnées chiffrées, et non le contenu original des fichiers. <a href="/screenshots/vault-overview-2026-10-13.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Stockage, chiffrement et récupération

Chaque bloc chiffré peut contenir au maximum 4 194 304 octets de texte en clair ; le chiffrement authentifié ajoute 16 octets à ce bloc lors de son envoi. Un manifeste de fichier chiffré enregistre la séquence des blocs et la racine d’intégrité, tandis qu’un manifeste racine signé séparément lie la racine de Merkle de l’index des dossiers. La limite des blocs n’est pas une limite de taille de fichier de 4 Mio.

Si un ancien espace n’a pas d’association active avec un espace de travail de stockage, la première importation peut recevoir HTTP 412. L’application de bureau associe alors l’espace à l’espace de travail de stockage actif et réessaie une fois. Cette association détermine à quel espace de travail sont attribués les octets ; vérifiez donc l’espace de travail actif avant l’importation.

## Résolution des problèmes

- **Échec de l’import** suivi d’un message de quota : videz la corbeille de cet espace de travail, augmentez son plafond de stockage administrateur ou passez à un forfait disposant d’un stockage suffisant pour l’ensemble du compte.
- **This Space is not attached to a storage workspace yet - attach it to one of your workspaces before adding files** signifie qu’aucun espace de travail valide ne peut être facturé. Sélectionnez un espace de travail actif valide et réessayez.
- **Impossible d’importer le fichier.** Réessayez avec un petit fichier pour distinguer un problème de mémoire ou de connectivité d’un problème propre à un fichier. Les fichiers précédents importés avec succès dans une sélection multiple restent importés ; l’opération n’est pas un traitement groupé tout ou rien.
- Ne supposez pas que le dépôt d’un dossier a conservé son arborescence. Créez d’abord la structure nécessaire avec un client pris en charge ou importez ses fichiers dans le dossier Vault actuel.

## Résultat attendu

dosya affiche **Importé**, actualise le dossier sélectionné et affiche chaque élément enregistré avec succès. Le contenu des fichiers a été chiffré localement ; le stockage reçoit des blocs de texte chiffré, un manifeste de fichier chiffré et des données d’index de dossiers chiffrées. Un manifeste racine signé séparément lie la racine de Merkle de l’index des dossiers. L’échec d’un fichier ultérieur n’annule pas les fichiers déjà traités.

## Guides associés

- [Comprendre Vault](/files/vault-overview)
- [Récupérer Vault](/files/vault-recovery)
