---
{
  "articleId": "hc-mobile-pdf-viewer",
  "locale": "fr",
  "revision": 1,
  "title": "Lire un PDF sur mobile",
  "summary": "Consultez et lisez vos PDF sur mobile : reprise à la page enregistrée, sommaire, signets, partage d’une copie locale et solutions si le document ne s’ouvre pas.",
  "category": "files",
  "articleSlug": "mobile-pdf-viewer",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Vérifié localement avec apps/mobile/src/viewer/stages/PdfStage.tsx, apps/mobile/src/reader/PdfReader.tsx, apps/mobile/src/viewer/useFilePreview.ts et apps/mobile/src/reader/PdfReader.test.tsx. La distribution mobile en production n’a pas été testée. Aucune action en production effectuée.",
  "related": [
    "hc-media-preview",
    "hc-mobile-download-file"
  ],
  "keywords": [
    "lecteur PDF mobile",
    "consultation de médias sur mobile",
    "aide dosya",
    "stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "59f980449c370b35bbaace152eff5d425563c8d2bce254381d57de447b94c9bf"
}
---
La visionneuse mobile affiche d’abord un aperçu PDF natif avec le badge **Page _n_ sur _total_**. **Lire** ouvre le lecteur dédié, qui enregistre sur l’appareil la page et les signets pour cet identifiant de fichier.

<figure class="help-screenshot"><a href="/screenshots/mobile-pdf-viewer-help-workflow-2026-10-14.webp"><img src="/screenshots/mobile-pdf-viewer-help-workflow-2026-10-14.webp" alt="Processus PDF mobile : aperçu avec compteur de pages, Lire, position enregistrée, sommaire et commandes de signet." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Vérifiez le compteur de pages, puis passez en mode Lire pour la reprise, le sommaire et les signets. <a href="/screenshots/mobile-pdf-viewer-help-workflow-2026-10-14.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Avant de commencer

- Connectez-vous au compte et à l’espace de travail propriétaires du PDF. Un fichier entièrement verrouillé exige son mot de passe avant la récupération du contenu d’aperçu.
- L’application mobile met les PDF ordinaires en cache sur l’appareil après la première ouverture via le réseau. Un fichier en lecture seule utilise toujours la route brute authentifiée, sans cache de téléchargement.
- La première ouverture peut consommer autant de données mobiles que le contenu nécessaire à la bibliothèque PDF native. Préférez le Wi-Fi pour un gros document et gardez assez d’espace local pour le cache.

## Étapes

1. Ouvrez le PDF dans la visionneuse mobile. Attendez la fin du chargement, puis vérifiez **Page 1 sur _total_** ou la page où l’aperçu s’arrête.
2. Pincez pour zoomer et balayez ou faites défiler jusqu’à une page ultérieure connue. Un toucher affiche ou masque les commandes.
3. Choisissez **Lire** pour le lecteur complet. Après chargement de l’état enregistré, dosya reprend à la dernière page mémorisée, sauf si vous avez déjà changé de page pendant cette ouverture.
4. Tournez une page et laissez les commandes se masquer. dosya attend 2 secondes après le dernier changement avant d’enregistrer la position. Touchez pour réafficher les commandes, puis ouvrez le menu du lecteur.
5. Utilisez **Sommaire** pour le plan du PDF, s’il existe. Activez ou désactivez le signet de la **Page _n_** actuelle, puis ouvrez l’onglet distinct **Signets** pour retrouver ou retirer des pages enregistrées. **Sommaire** liste seulement les entrées du plan.
6. Partagez depuis le lecteur uniquement si une copie locale peut sortir de dosya. Les commandes de recherche et de thème sont volontairement indisponibles pour les PDF.
7. Fermez normalement le lecteur. L’enregistrement différé sauvegarde la position actuelle lors de la fermeture du lecteur.

<figure class="help-screenshot"><a href="/screenshots/mobile-app-overview-2026-10-13.webp"><img src="/screenshots/mobile-app-overview-2026-10-13.webp" alt="Vue d’ensemble de l’application mobile dosya représentant les clients iPhone et Android qui intègrent le lecteur PDF natif." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Le lecteur natif utilise la même identité de fichier enregistrée sur les clients iPhone et Android pris en charge. <a href="/screenshots/mobile-app-overview-2026-10-13.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Erreurs, stockage et reprise

Si l’URL ou le contenu d’aperçu ne peut être récupéré, utilisez **Réessayer** dans la visionneuse. Le lecteur complet affiche **Impossible d’ouvrir ce livre.**, avec **Fermer** et **Détails du fichier** si cette action est disponible. Vérifiez la version du fichier et réessayez sur une connexion stable avant de télécharger une autre copie.

Le cache PDF accélère l’ouverture suivante sans modifier l’objet cloud. Partager ou enregistrer crée une copie gérée par le téléphone et l’application destinataire. Supprimer ensuite le fichier dosya ne la retire pas. Signets et position sont un état de lecture local, pas des annotations intégrées au PDF.

## Résultat attendu

Le badge de page correspond au document. Le mode Lire reprend à la position enregistrée et les signets ouvrent les pages mémorisées. Aperçu et lecture laissent le PDF cloud inchangé.

## Guides associés

- [Utiliser les aperçus multimédias](/files/media-preview-controls)
- [Télécharger sur mobile](/files/mobile-download-file)
