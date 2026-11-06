---
{
  "articleId": "hc-media-troubleshoot-missing-artwork",
  "locale": "fr",
  "revision": 1,
  "title": "Résoudre un problème de pochette d’album manquante",
  "summary": "Retrouvez une pochette mobile manquante en vérifiant l’analyse au lancement de lecture, les tags compatibles, la limite du fichier audio de 50 Mio et celle d’image de 2 Mio.",
  "category": "files",
  "articleSlug": "media-troubleshoot-missing-artwork",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification du code local le 2026-10-14 avec apps/mobile/src/player/metadata/extract.ts, apps/mobile/src/player/metadata/id3.ts, apps/mobile/src/player/metadata/mp4.ts et apps/mobile/src/player/InfoSheet.tsx. Le comportement en production n’a pas été testé ; cette révision attend sa publication.",
  "related": [
    "hc-preview-files",
    "hc-file-details"
  ],
  "keywords": [
    "résoudre une pochette manquante",
    "détails d’inspection des métadonnées média",
    "aide dosya",
    "stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "975d1b153b783dde83c3b2daeec5ce66dbf747ca6da5ab487c7c3e292184c979"
}
---
La pochette apparaît seulement si le lecteur mobile extrait une image intégrée compatible et l’écrit dans le cache local de métadonnées. Aucune commande ne rafraîchit les pochettes côté serveur.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/media-troubleshoot-missing-artwork-help-workflow-2026-10-14.webp" data-light-href="/screenshots/media-troubleshoot-missing-artwork-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/media-troubleshoot-missing-artwork-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/media-troubleshoot-missing-artwork-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/media-troubleshoot-missing-artwork-help-workflow-2026-10-14.webp" alt="Processus clair : lire la piste actuelle, examiner Détails du titre, valider la pochette intégrée et vérifier la version corrigée." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Le processus présente les instructions complètes : vérifiez la piste actuelle, lisez Détails du titre, validez la pochette intégrée et vérifiez la version corrigée. <a class="workflow-map-full" href="/screenshots/media-troubleshoot-missing-artwork-help-workflow-2026-10-14.webp" data-light-href="/screenshots/media-troubleshoot-missing-artwork-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/media-troubleshoot-missing-artwork-help-workflow-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

**Conditions des pochettes**

Lancez la lecture pour mettre l’audio en cache et déclencher l’analyse. Les sources compatibles sont les images ID3 des MP3 et les pochettes des conteneurs MP4. Le fichier audio entier doit faire au plus 50 Mio pour que ses tags soient analysés ; les images intégrées de plus de 2 Mio sont ignorées dans les deux familles.

## Étapes

1. Lisez la piste voulue dans l’application mobile dosya. Vérifiez le nom, la taille et la date de modification de la version attendue.
2. Ouvrez **Détails du titre**. Si le titre, l’artiste ou l’album apparaissent sans pochette, l’image peut être absente, trop grosse, mal formée ou impossible à écrire en cache.
3. Examinez l’audio source dans un éditeur de tags fiable. Intégrez une pochette JPEG ou PNG au conteneur compatible, sans dépasser 2 Mio.
4. Importez l’audio corrigé comme nouvelle version ou remplacement voulu. Relire l’ancienne version ne répare pas des octets sans pochette utilisable.
5. Lisez la version actuelle et rouvrez **Détails du titre**. La clé de cache inclut l’identifiant, la taille en octets, la date de modification et la version de l’analyseur : un fichier changé est donc réanalysé.

<figure class="help-screenshot"><a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="Campaign overview.png dans l’aperçu web, avec Détails du fichier ouvert." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Le panneau web illustré aide à confirmer l’identité et la version du fichier ; la pochette est produite par l’analyseur mobile après lecture. <a href="/screenshots/preview-supported-image-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

**Si l’icône de note de musique reste**

Au-delà de 50 Mio, la lecture complète des tags est volontairement omise. Un conteneur incompatible peut se lire sans fournir d’image. Une erreur d’écriture de pochette conserve les tags texte : titre et artiste peuvent donc apparaître près de l’icône de repli. Réinstaller l’application peut vider le cache, mais ne crée pas de pochette absente de la source.

La capture d’aperçu web ne montre pas un outil de traitement des pochettes. Utilisez-la seulement pour identifier le fichier et la version actuels avant de revenir au lecteur mobile.

## Résultat attendu

Une piste compatible d’au plus 50 Mio affiche sa pochette JPEG ou PNG intégrée d’au plus 2 Mio après une analyse locale réussie déclenchée par la lecture.

## Guides associés

- [Prévisualiser les fichiers](/files/preview-files)
- [Détails du fichier](/files/file-details)
