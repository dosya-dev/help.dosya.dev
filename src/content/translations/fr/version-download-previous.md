---
{
  "articleId": "hc-version-download-previous",
  "locale": "fr",
  "revision": 1,
  "title": "Télécharger une version précédente d’un fichier",
  "summary": "Téléchargez une ancienne version depuis les détails de Fichiers, vérifiez les métadonnées et les octets locaux, et évitez le lien d’en-tête de la visionneuse qui cible Dernière.",
  "category": "files",
  "articleSlug": "version-download-previous",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification dans apps/web/src/components/file-detail-panel.tsx, apps/web/src/components/file-viewer.tsx et apps/api/src/pages/api/files/[id]/download.ts le 14/10/2026. Comportement en production non interrogé ; révision en attente de publication.",
  "related": [
    "hc-version-history",
    "hc-file-details"
  ],
  "keywords": [
    "téléchargement de version précédente",
    "opérations d’historique des versions",
    "aide dosya",
    "stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "cf8a4a231540ff0e79ad7e16b2b68af389b9be9e63d7844e143462630a5650d1"
}
---
Choisir une ligne de fichier ouvre un panneau de détails : sa rubrique **Versions** offre une icône de téléchargement par révision. C’est le parcours visible pris en charge pour les anciens octets.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/version-download-previous-workflow-map-2026-10-14.webp" data-light-href="/screenshots/version-download-previous-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/version-download-previous-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/version-download-previous-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/version-download-previous-workflow-map-2026-10-14.webp" alt="Carte en quatre étapes adaptée au thème : choisir un fichier, repérer la ligne Versions voulue, télécharger une ancienne révision admissible et vérifier la copie locale." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>La carte suit la commande de téléchargement historique pour un fichier sans verrouillage complet. <a class="workflow-map-full" href="/screenshots/version-download-previous-workflow-map-2026-10-14.webp" data-light-href="/screenshots/version-download-previous-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/version-download-previous-workflow-map-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Étapes

1. Dans **Fichiers**, cliquez une fois sur la ligne cible pour ouvrir ses détails. Confirmez le nom, le badge de version courante, le contexte du dossier et l’aperçu avant tout téléchargement.
2. Trouvez **Versions** dans ce panneau. Chaque ligne montre `vN`, la taille, l’auteur de l’importation ou **Inconnu**, le temps relatif et une icône de téléchargement ; la ligne courante est verte.
3. Pour un fichier sans `full_lock`, choisissez l’icône de la ligne historique voulue. Le lien contient `?version=N` : il demande cette ligne, pas le fichier courant.
4. Gardez l’onglet ouvert pendant que dosya vérifie l’adhésion, l’accès à Fichiers, la restriction de dossier, le droit de téléchargement, le masquage ou les verrous ancêtres et le mode de verrou propre au fichier. Le lien par ligne omet le jeton de déverrouillage `ut` : un téléchargement historique `full_lock` ne fonctionne donc pas, même après déverrouillage de l’aperçu.
5. Enregistrez la réponse sous un nom local distinct. Le serveur utilise le nom cloud ; ajoutez localement un suffixe comme `-v2` pour éviter d’écraser un téléchargement.
6. Comparez la taille locale en octets à celle indiquée sur la ligne choisie et ouvrez le fichier dans une application de confiance. Si l’API répond `Version not found`, actualisez le panneau et confirmez que cette révision existe encore.

<figure class="help-screenshot"><a href="/screenshots/file-versions-2026-10-10.webp"><img src="/screenshots/file-versions-2026-10-10.webp" alt="Panneau Versions du fichier : v3 Dernière et anciennes lignes v2 et v1 sélectionnables." width="400" height="560" loading="lazy" decoding="async" /></a><figcaption>La capture montre les lignes numérotées de l’historique servant à choisir l’ancienne révision voulue. <a href="/screenshots/file-versions-2026-10-10.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

**Attention à l’en-tête de la visionneuse.** L’aperçu complet permet de choisir une ancienne ligne et d’examiner ses octets bruts, mais son lien **Télécharger** d’en-tête n’a toujours pas de paramètre de version et récupère Dernière. Pour télécharger une ancienne version, utilisez l’icône par ligne des détails de Fichiers.

**Limite du verrouillage complet.** Si vous pouvez gérer la protection, retirez ou changez le verrouillage complet du fichier, téléchargez la ligne historique voulue, puis rétablissez la protection souhaitée. Sans ce droit, l’interface web actuelle n’offre aucun lien historique pris en charge transmettant le jeton de déverrouillage.

**Ce qui change.** Le téléchargement décompte les octets de la révision du quota de trafic sortant applicable. Il ne restaure pas la révision, ne crée pas de version et ne modifie pas le fichier cloud.

## Résultat attendu

Pour un fichier admissible, la copie locale correspond au contenu et à la taille de la ligne historique choisie. Le fichier cloud garde sa version Dernière et son historique intact. Un fichier en verrouillage complet reste bloqué jusqu’à modification de sa protection par une personne autorisée.

## Guides associés

- [Examiner l’historique avant téléchargement](/files/version-history)
- [Trouver les métadonnées du fichier utiles à la vérification](/files/file-details)
