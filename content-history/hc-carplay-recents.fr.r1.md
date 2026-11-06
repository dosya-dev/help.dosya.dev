---
{
  "articleId": "hc-carplay-recents",
  "locale": "fr",
  "revision": 1,
  "title": "Ouvrir les audios dosya récemment écoutés",
  "summary": "Utilisez l’historique racine de CarPlay sur iPhone. Distinguez reprise et redémarrage de l’audio, et réagissez si une piste cloud enregistrée devient inaccessible.",
  "category": "files",
  "articleSlug": "carplay-recents",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Vérifié localement dans apps/mobile/src/incar/browseScreen.ts, apps/mobile/src/incar/recents.ts, apps/mobile/src/incar/historyHooks.ts et apps/mobile/src/incar/browseScreen.test.ts le 2026-10-14. Aucun matériel CarPlay de production connecté.",
  "related": [
    "hc-media-preview",
    "hc-mobile-browse"
  ],
  "keywords": [
    "CarPlay écoutes récentes",
    "audio en voiture",
    "Aide dosya",
    "stockage cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "0bfb68d082dacc89681340c55c2e42ab9cfbf88ecbc6dfd41ce4db08af505448"
}
---
dosya place l’historique en haut de la liste racine CarPlay. Il n’existe aucun écran ou bouton **Recents** distinct.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/carplay-recents-workflow-map-2026-10-14.webp" data-light-href="/screenshots/carplay-recents-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/carplay-recents-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/carplay-recents-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/carplay-recents-workflow-map-2026-10-14.webp" alt="Historique CarPlay : Continue Listening à la position sauvegardée, autres pistes récentes depuis zéro." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Choisissez entre la ligne de reprise et les pistes récentes filtrées par espace de travail. Une piste récente ordinaire repart du début. <a class="workflow-map-full" href="/screenshots/carplay-recents-workflow-map-2026-10-14.webp" data-light-href="/screenshots/carplay-recents-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/carplay-recents-workflow-map-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Fonctionnement de l’historique

CarPlay exige un iPhone, l’autorisation audio d’Apple, une session connectée restaurable et un espace de travail actif.

Quand l’audio devient actif, dosya enregistre localement son identité et sa source. La position est sauvegardée toutes les 2 secondes. L’appareil garde au plus 20 identifiants de fichiers récents tous espaces confondus, puis affiche ceux de l’espace de travail actif.

**Reprendre l’écoute** reprend l’unique élément actuel à sa position sauvegardée positive. Les autres lignes démarrent à 0:00. Dans les deux cas, dosya récupère le seul fichier choisi et le lit seul, sans reconstituer l’ancienne file du dossier.

## Étapes

1. À l’arrêt, connectez l’iPhone et ouvrez **dosya** dans CarPlay.
2. Vérifiez l’espace de travail actif du téléphone. Sans session, **Ouvrez dosya sur votre iPhone pour vous connecter.** apparaît.
3. Choisissez **Reprendre l’écoute** pour reprendre à la position enregistrée.
4. Choisissez une ligne suivante de l’historique pour recommencer cette piste.
5. Vérifiez le titre dans Now Playing avant de conduire.

<figure class="help-screenshot"><a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="Aperçu sur téléphone pour vérifier un fichier audio cloud si sa ligne enregistrée dans CarPlay ne lance rien." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Si choisir une ligne d’historique CarPlay ne fait rien, vérifiez sur le téléphone que le fichier enregistré reste accessible. <a href="/screenshots/preview-supported-image-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

Reprendre l’écoute atteint la position sauvegardée après ouverture du fichier. Une piste récente ordinaire repart de zéro. Les données cloud restent intactes. Se déconnecter efface les deux tables d’historique pour les cacher à un autre compte.

Une piste enregistrée supprimée, inaccessible ou hors ligne n’ouvre aucun dialogue CarPlay : l’appui ne fait rien. Une ligne périmée peut rester jusqu’à son éviction par la limite de 20 entrées d’historique ou la purge du compte.

## Dépannage

- **Aucun historique.** Lisez un audio déverrouillé sur le téléphone, vérifiez l’espace de travail et reconnectez-le.
- **La reprise est un peu en retard.** La sauvegarde suit l’intervalle de 2 secondes.
- **Une ligne ne fait rien.** Vérifiez la connexion du téléphone et l’accessibilité du fichier.
- **La ligne de connexion apparaît.** Rétablissez la session sur iPhone.

## Guides associés

- [Commandes d’aperçu multimédia](/files/media-preview-controls)
- [Parcourir les fichiers sur mobile](/files/mobile-browse-files)
