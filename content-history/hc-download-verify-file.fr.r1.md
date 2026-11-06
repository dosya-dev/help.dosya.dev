---
{
  "articleId": "hc-download-verify-file",
  "locale": "fr",
  "revision": 1,
  "title": "Vérifiez le nom et la taille d’un fichier téléchargé",
  "summary": "Comparez le nom et la taille affichée du téléchargement aux Détails du fichier de dosya, puis ouvrez la copie locale pour confirmer la réception de l’élément voulu.",
  "category": "uploading",
  "articleSlug": "download-verify-file",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Sources examinées localement le 2026-10-15. Le comportement en production n’a pas été testé pour cette révision. Vérification dans : apps/web/src/components/file-detail-panel.tsx, apps/web/src/components/file-viewer.tsx, apps/web/src/pages/files.tsx, apps/api/src/pages/api/files/[id]/download.ts. Contrôle ciblé le 2026-10-23 : handleDownload de apps/web/src/pages/files.tsx et les liens Télécharger de apps/web/src/components/file-detail-panel.tsx et apps/web/src/components/file-viewer.tsx omettent le jeton personnel du fichier. apps/api/src/pages/api/files/[id]/download.ts exige ut pour le full_lock propre au fichier, mais résout les autorisations des dossiers ancêtres par l’identité du lecteur. Date de vérification complète initiale conservée, aucun téléchargement en production.",
  "related": [
    "hc-download-files",
    "hc-verify-downloaded-archive"
  ],
  "keywords": [
    "vérifier un fichier téléchargé",
    "préparer et vérifier un téléchargement",
    "aide dosya",
    "importation de fichiers"
  ],
  "sourceRevision": 6,
  "sourceHash": "83ee361d079f4f975977131c77095492a280f07857c6633338713916225f5f8b"
}
---
Pour un fichier unique, **Télécharger** ouvre `/api/files/:id/download`, qui vérifie l’adhésion, l’accès à Fichiers, le droit `download_files`, la restriction, l’état masqué et les verrous. Une requête acceptée redirige vers une URL d’objet signée valable 300 secondes. Le téléchargement ne modifie pas l’élément dosya.

Le panneau **Détails du fichier** de dosya montre le nom stocké et une taille lisible. Utilisez ces valeurs pour identifier le résultat du navigateur. dosya n’affiche ni ne joint de somme de contrôle pour cette comparaison manuelle.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/download-verify-file-help-workflow-2026-10-14.webp" data-light-href="/screenshots/download-verify-file-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/download-verify-file-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/download-verify-file-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/download-verify-file-help-workflow-2026-10-14.webp" alt="Processus en quatre étapes : Détails du fichier, relevé du nom et de la taille dans dosya, téléchargement et comparaison de la copie locale avant ouverture." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Relevez le nom source et la taille affichée dans <strong>Détails du fichier</strong>, puis comparez-les à ceux du fichier local une fois le téléchargement terminé dans le navigateur. <a class="workflow-map-full" href="/screenshots/download-verify-file-help-workflow-2026-10-14.webp" data-light-href="/screenshots/download-verify-file-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/download-verify-file-help-workflow-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Étapes

1. Dans **Fichiers**, sélectionnez l’élément voulu et ouvrez **Détails du fichier**. Notez son nom complet, son extension et la **Taille** affichée.
2. Vérifiez qu’il s’agit du fichier actuel et non d’une version historique : un téléchargement depuis une ligne de version peut avoir une taille en octets différente.
3. Choisissez **Télécharger** et attendez la fin du transfert dans le navigateur. Repartez de Fichiers si une ancienne redirection signée de 300 secondes ne fonctionne plus.
4. Dans la liste de téléchargements du navigateur ou les propriétés système, comparez le nom enregistré au nom dosya. Le navigateur peut ajouter un suffixe local si le nom existe déjà.
5. Comparez le nombre d’octets local ou la taille formatée à la valeur indiquée dans **Détails du fichier**. Tolérez seulement l’arrondi d’affichage des unités lisibles.
6. Ouvrez la copie locale dans une application fiable et examinez un contenu représentatif avant de l’utiliser, de la partager ou de supprimer une autre copie.

<figure class="help-screenshot"><a href="/screenshots/download-multi-select-2026-10-12.webp"><img src="/screenshots/download-multi-select-2026-10-12.webp" alt="Liste Fichiers de dosya : noms et colonne Taille avant vérification locale d’un téléchargement." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>La liste Fichiers fournit le nom source et la taille affichée pour les comparer aux valeurs du fichier téléchargé localement. <a href="/screenshots/download-multi-select-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

Le fichier local représente l’élément dosya sélectionné : nom original reconnaissable, taille conforme aux Détails du fichier après arrondi des unités et lecture possible dans une application fiable. La source reste dans son espace de travail.

Un suffixe local comme `report (1).pdf` signifie normalement que le navigateur a évité d’écraser un fichier local. Vérifiez taille et contenu sans supposer un renommage dans dosya. **This file is view-only and cannot be downloaded** exige un autre élément ou un changement de verrou par un membre autorisé. Pour **This file is locked. Enter the lock password to access it**, l’API directe exige le jeton personnel de déverrouillage émis pour le fichier dans la requête de téléchargement. Le menu Fichiers actuel, le bouton Télécharger des détails et celui de l’en-tête de la visionneuse n’envoient pas ce jeton. Déverrouiller l’aperçu puis recliquer ne suffit donc pas. Utilisez un client qui envoie le jeton valide, ou demandez à un gestionnaire autorisé de retirer le verrou seulement si un accès normal au téléchargement est voulu. Les dossiers ancêtres protégés par mot de passe utilisent une autorisation personnelle distincte, résolue par votre compte.

## Guides associés

- [Téléchargez le fichier source à vérifier](/uploading/download-files)
- [Vérifiez une archive ZIP dosya téléchargée](/uploading/verify-downloaded-archive)
