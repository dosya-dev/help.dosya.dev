---
{
  "articleId": "hc-carplay-search",
  "locale": "fr",
  "revision": 1,
  "title": "Rechercher des audios dosya depuis la voiture",
  "summary": "Utilisez la recherche audio dosya en voiture, réservée à Siri. Comprenez ses règles exactes et les silences en cas de résultats ambigus ou absents, ou de session manquante.",
  "category": "files",
  "articleSlug": "carplay-search",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Vérifié localement dans apps/mobile/src/incar/search.ts, voice.ts, apps/mobile/src/player/queue.ts, controller.ts, apps/mobile/src/files/api.ts, apps/mobile/app.config.ts et apps/api/src/pages/api/search.ts le 2026-10-14. Siri et CarPlay n’ont pas été invoqués en production.",
  "related": [
    "hc-media-preview",
    "hc-mobile-browse"
  ],
  "keywords": [
    "recherche CarPlay",
    "audio en voiture",
    "Aide dosya",
    "stockage cloud",
    "gestion de fichiers"
  ],
  "sourceRevision": 7,
  "sourceHash": "815520cdad8eac9be26ce8a1b338d633451b9108825df1d60d777bea969a2117"
}
---
dosya n’a ni commande **Recherche** avec saisie ni vue de recherche CarPlay. La recherche Siri en voiture n’existe que dans une version iOS autorisée compilée avec `DOSYA_CARPLAY=1`. Les versions standard omettent les modules Siri et CarPlay tant que l’autorisation restreinte CarPlay Audio d’Apple reste indisponible. Quand elle est activée, l’intention Siri cherche dans l’espace de travail actif et ne lit qu’un résultat audio sans ambiguïté.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/carplay-search-workflow-map-2026-10-14.webp" data-light-href="/screenshots/carplay-search-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/carplay-search-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/carplay-search-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/carplay-search-workflow-map-2026-10-14.webp" alt="Recherche audio Siri : espace de travail actif, filtre audio, résultat unique lu et silence en cas d’ambiguïté." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Utilisez une requête distinctive : la recherche dans l’espace de travail doit trouver exactement un fichier audio et aucun dossier correspondant pour lancer la lecture. <a class="workflow-map-full" href="/screenshots/carplay-search-workflow-map-2026-10-14.webp" data-light-href="/screenshots/carplay-search-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/carplay-search-workflow-map-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Règles de recherche

Le module Siri natif accepte une requête pendant l’exécution ou au lancement à froid. dosya restaure la session enregistrée avant de lire l’espace de travail actif.

La recherche dans l’espace de travail exige le droit `access_files` du rôle et renvoie au plus 50 fichiers et 50 dossiers sur sa première page par défaut. dosya garde les dossiers correspondants mais ne garde que les fichiers reconnus comme audio. La résolution vocale ne tente la lecture qu’avec exactement un audio et aucun dossier, dans une file à une piste nommée **Résultats de recherche**.

Plusieurs audios, un audio avec un dossier, ou des dossiers sans audio sont ambigus. Aucun dossier ni audio signifie aucun résultat. Aucun choix de secours ni annonce n’est fourni : la lecture reste inchangée dans les deux cas. Siri ne demande pas de seconde page. Les résultats au-delà des 50 premiers fichiers ou 50 premiers dossiers n’influencent donc pas la décision.

L’unique audio doit aussi être déverrouillé. La recherche peut trouver un fichier dont `lock_mode` est défini. Le résolveur vocal rapporte alors encore `played` en interne. Le lecteur écarte ensuite la piste verrouillée, laisse la lecture intacte et affiche **Impossible de lire ce fichier.** sur le téléphone.

## Étapes

1. Connectez-vous sur l’iPhone, choisissez l’espace de travail voulu et un rôle disposant de `access_files`.
2. Choisissez un fragment distinctif du nom d’un audio déverrouillé, qui ne soit pas aussi un nom de dossier.
3. À l’arrêt, invoquez l’intention audio dosya de Siri et prononcez-le.
4. Attendez le démarrage de l’unique résultat.
5. Comparez le titre affiché dans Now Playing au nom de fichier attendu.
6. En cas de silence, précisez la phrase plus tard ou parcourez les dossiers plutôt que de manipuler l’appareil en conduisant.

<figure class="help-screenshot"><a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="Aperçu sur téléphone pour vérifier le nom exact d’un fichier audio avant une requête Siri unique." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Vérifiez le nom et le dossier sur le téléphone pour que les mots prononcés ne correspondent pas à un autre résultat cloud. <a href="/screenshots/preview-supported-image-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

Un seul audio déverrouillé, sans dossier correspondant, démarre seul dans la file. La recherche ne modifie aucun élément.

Sans session, requête, espace de travail ou résultat, comme en cas d’échec API ou d’ambiguïté, la lecture reste inchangée. Les erreurs sont journalisées sur le téléphone, sans alerte CarPlay.

## Dépannage

- **Aucun bouton Recherche.** Utilisez Siri : la saisie de recherche en voiture n’existe pas.
- **Un titre précis ne lance rien.** Cherchez un dossier correspondant, un second nom audio ou un résultat au-delà des 50 premiers.
- **Le téléphone indique Impossible de lire ce fichier.** L’unique audio trouvé est verrouillé. Déverrouillez-le dans Fichiers avant de relancer Siri.
- **Aucun résultat pour ce rôle.** Demandez `access_files` à un administrateur de l’espace de travail ou passez à un rôle qui le possède.
- **La recherche vise le mauvais espace.** Changez d’abord l’espace de travail actif du téléphone.
- **Le lancement à froid reste silencieux.** Reconnectez-vous au compte et réessayez à l’arrêt.
- **Un PDF correspond aux mots.** Les fichiers non audio sont exclus.

## Guides associés

- [Commandes d’aperçu multimédia](/files/media-preview-controls)
- [Parcourir les fichiers sur mobile](/files/mobile-browse-files)
