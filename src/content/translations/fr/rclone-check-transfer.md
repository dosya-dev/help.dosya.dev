---
{
  "articleId": "hc-rclone-check-transfer",
  "locale": "fr",
  "revision": 1,
  "title": "Vérifier un transfert rclone par sommes de contrôle",
  "summary": "Comparez les octets téléchargés après un transfert WebDAV rclone, consignez les chemins absents ou différents et considérez une fin de commande réussie comme un contrôle parmi d’autres.",
  "category": "integrations",
  "articleSlug": "rclone-check-transfer",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Sources examinées localement le 2026-10-14 dans apps/help/src/content/articles/rclone-download.md, apps/api/src/lib/webdav/methods/get.ts, apps/api/src/lib/webdav/xml.ts et apps/api/src/lib/webdav/methods/get.content-headers.unit.test.ts. Les commandes n’ont pas été exécutées sur le stockage de production.",
  "related": [
    "hc-rclone-copy",
    "hc-rclone-download"
  ],
  "keywords": [
    "vérifier un transfert rclone",
    "processus rclone avancés",
    "aide dosya",
    "intégration du stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "b72881067502cf714f3c1a07cbb2bf1ef5bc1b06b1b9930ee8b2a61a5e4e6f69"
}
---
Un bilan de copie réussie ne compare pas les octets. Pour le processus WebDAV dosya publié, utilisez une destination locale distincte et `rclone check --download` : le moteur générique `other` lit alors le contenu sans supposer un hachage distant compatible.


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/rclone-check-transfer-help-workflow-2026-10-14.webp" data-light-href="/screenshots/rclone-check-transfer-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/rclone-check-transfer-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/rclone-check-transfer-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/rclone-check-transfer-help-workflow-2026-10-14.webp" alt="Processus en quatre étapes : conserver les deux chemins, comparer les octets téléchargés, relever le statut des différences et vérifier un fichier téléchargé." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Processus en quatre étapes : conserver les deux chemins, comparer les octets téléchargés, relever le statut des différences et vérifier un fichier téléchargé. <a class="workflow-map-full" href="/screenshots/rclone-check-transfer-help-workflow-2026-10-14.webp" data-light-href="/screenshots/rclone-check-transfer-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/rclone-check-transfer-help-workflow-2026-10-14-dark.webp">Voir la capture en taille réelle</a>.</figcaption></figure>

## Étapes

1. Conservez la source et la destination exactes du transfert terminé. Notez si une connexion rclone ordinaire nécessite le préfixe `All/` ou si une connexion ancrée expose directement son dossier.
2. Listez récursivement les deux arborescences et conservez les sorties avant vérification : `rclone lsf ./sample-source --recursive` et `rclone lsf dosya-webdav:All/rclone-checks --recursive`.
3. Lancez une comparaison en lecture seule : `rclone check ./sample-source dosya-webdav:All/rclone-checks --download`.
4. N’ajoutez `--one-way` que si des fichiers présents uniquement à destination sont attendus et ne doivent pas compter comme erreurs. Ne masquez pas ainsi les fichiers source absents à destination.
5. Examinez chaque chemin absent, différent ou illisible, puis relevez immédiatement le statut du processus avec `echo $?` ou `$LASTEXITCODE` dans PowerShell.
6. Vérifiez un fichier téléchargé avant d’en supprimer la source locale. Le contrôle `--download` relit les octets distants et consomme du quota.

WebDAV dosya peut exposer des dates, des ETag et une propriété SHA-256 stockée. Le moteur générique `other` ne garantit toutefois pas une comparaison complète de hachages compatibles. La comparaison explicite par téléchargement ne modifie aucune arborescence.


<figure class="help-screenshot"><a href="/screenshots/developer-rclone-overview-2026-10-13.webp"><img src="/screenshots/developer-rclone-overview-2026-10-13.webp" alt="Référence pour vérifier un transfert rclone par sommes de contrôle : présentation de rclone dans dosya." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Référence pour vérifier un transfert rclone par sommes de contrôle : présentation de rclone dans dosya. <a href="/screenshots/developer-rclone-overview-2026-10-13.webp">Voir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

Le contrôle ne se termine sans erreur que si chaque chemin source requis a des octets identiques à destination. Les éléments attendus uniquement à destination ne sont ignorés que si `--one-way` a été choisi délibérément. Toutes les différences restent consignées pour correction.

Les erreurs HTTP `401`, `403`, `404`, `423` et `429` sont des échecs de vérification, pas des contenus identiques. Corrigez les problèmes d’identifiant, de droits, de chemin ou de verrou et respectez Retry-After avant de relancer le contrôle.

## Guides associés

- [Copier avec rclone](/integrations/rclone)
- [Télécharger avec rclone](/integrations/rclone-download)
