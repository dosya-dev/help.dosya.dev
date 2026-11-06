---
{
  "articleId": "hc-archive-preview-troubleshoot",
  "locale": "fr",
  "revision": 1,
  "title": "Résoudre un problème d’aperçu d’archive",
  "summary": "Identifiez les archives invalides, trop grandes, incompatibles ou modifiées en reliant l’erreur exacte de dosya aux limites du format, de la liste et des entrées.",
  "category": "files",
  "articleSlug": "archive-preview-troubleshoot",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Vérifié localement dans apps/web/src/components/archive-viewer/archive-viewer.tsx, apps/api/src/lib/container/refusals.ts, apps/api/src/pages/api/files/[id]/archive/index.ts et apps/api/src/pages/api/files/[id]/archive/entry.ts. Les erreurs en production n’ont pas été reproduites.",
  "related": [
    "hc-archive-preview",
    "hc-preview-files"
  ],
  "keywords": [
    "dépannage de l’aperçu d’archive",
    "outils d’archive",
    "aide dosya",
    "stockage cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "911f956164cdc5337ea7e98934073061cfd139b623449437c63178878127a00f"
}
---
L’échec peut survenir quand dosya lit le répertoire de l’archive, récupère une entrée indexée ou quand le navigateur la décode. Le message affiché indique quelle couche tester.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/archive-preview-troubleshoot-workflow-map-2026-10-14.webp" data-light-href="/screenshots/archive-preview-troubleshoot-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/archive-preview-troubleshoot-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/archive-preview-troubleshoot-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/archive-preview-troubleshoot-workflow-map-2026-10-14.webp" alt="Processus de diagnostic : relever l’erreur exacte, distinguer liste et entrée, comparer avec un petit ZIP valide connu, puis choisir la solution adaptée." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Processus de diagnostic : relevez l’erreur exacte, distinguez liste et entrée, comparez avec un petit ZIP valide connu, puis choisissez la solution adaptée. <a class="workflow-map-full" href="/screenshots/archive-preview-troubleshoot-workflow-map-2026-10-14.webp" data-light-href="/screenshots/archive-preview-troubleshoot-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/archive-preview-troubleshoot-workflow-map-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

### Avant de commencer

- Gardez l’archive originale disponible. La reconstituer ou importer un remplacement change les octets et peut créer une nouvelle version dans dosya.
- Testez avec les mêmes compte, espace de travail et chemin de dossier pour comparer les règles de visibilité et de verrouillage des parents.
- Prenez pour fichier témoin un petit ZIP valide connu contenant une image compressée avec Deflate.

## Étapes

1. Rouvrez l’archive stockée et relevez le titre exact. **Fichier non valide (zip)** ou **Fichier non valide (Image disque)** signifie que l’analyse a renvoyé 422.
2. Si le titre est **Archive trop volumineuse à afficher**, téléchargez le fichier entier. Une réponse 413 indique que son répertoire dépasse 16 Mio ou un autre plafond de liste. Réessayer les mêmes octets ne le réduira pas.
3. Si vous voyez **Impossible d’ouvrir cette archive**, vérifiez l’accès à l’archive et à ses parents, actualisez la session réseau et réessayez une fois. Le détail par défaut peut indiquer **Erreur réseau. Réessayez.**
4. Si l’arborescence se charge mais pas une ligne, inspectez son indicateur. Les entrées chiffrées sont refusées avec **Cette entrée est protégée par mot de passe**. Les méthodes autres que Store et Deflate ne sont pas prises en charge dans l’aperçu ZIP.
5. Ouvrez la même archive valide connue contenant une image. Si elle s’affiche, l’archive ou l’entrée originale est en cause. Si elle échoue aussi, réessayez dans un autre navigateur pris en charge et vérifiez l’accès à l’espace de travail.


### Choisissez la solution adaptée à l’échec

Pour un répertoire valide mais trop grand, utilisez **Télécharger le fichier** et inspectez-le localement. Pour un chiffrement ou une compression incompatible, extrayez avec une application locale de confiance. N’importez que le résultat vérifié, si une copie cloud est nécessaire. Pour une entrée trop grande pour son moteur de rendu intégré, utilisez **Télécharger ce fichier** au lieu de modifier l’archive.

Les index d’archives peuvent rester en cache privé jusqu’à 3 600 secondes, mais les requêtes incluent la version choisie. Après remplacement du fichier, fermez la visionneuse et rouvrez la version voulue. Ne supposez pas que l’arborescence d’une version décrit une autre.

## Résultat attendu

Le problème est classé : accès ou réseau, format malformé, limite de répertoire, chiffrement ou compression d’entrée, limite du moteur de rendu. Le diagnostic seul ne réécrit pas, ne supprime pas et n’extrait pas l’objet stocké.

## Guides associés

- [Inspecter une archive avant d’en extraire les fichiers](/files/archive-preview)
- [Afficher l’aperçu des fichiers dans dosya](/files/preview-files)
