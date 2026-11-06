---
{
  "articleId": "hc-carplay-voice",
  "locale": "fr",
  "revision": 1,
  "title": "Commander l’audio dosya à la voix",
  "summary": "Utilisez Siri pour trouver un unique fichier audio dosya. Comprenez l’espace de travail actif, les ambiguïtés, les absences de résultat, le lancement à froid et les limites de sécurité.",
  "category": "files",
  "articleSlug": "carplay-voice",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Vérifié localement dans apps/mobile/src/incar/voice.ts, apps/mobile/src/incar/search.ts, apps/mobile/modules/dosya-siri-search/ios/SiriSearchModule.swift, apps/mobile/modules/dosya-siri-search/ios/DosyaPlayMediaIntentHandler.swift, apps/mobile/src/incar/carplayNative.ts et apps/mobile/app.config.ts. La reconnaissance Siri en production n’a pas été testée sur route.",
  "related": [
    "hc-media-preview",
    "hc-mobile-browse"
  ],
  "keywords": [
    "commande vocale CarPlay",
    "audio en voiture",
    "Aide dosya",
    "stockage cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "749977d1a0fa58d40d90cfc573259daf0165fffe1ade9eae1a7b118d2b2bc301"
}
---
Le code d’intention multimédia Siri n’est inclus que dans une version iOS de dosya compilée avec `DOSYA_CARPLAY=1`. Les versions de production standard l’omettent tant que l’autorisation restreinte CarPlay Audio d’Apple reste indisponible. Dans une version autorisée, le module transmet le texte prononcé du média, de l’artiste ou de l’album à la recherche de l’espace de travail actif.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/carplay-voice-workflow-map-2026-10-14.webp" data-light-href="/screenshots/carplay-voice-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/carplay-voice-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/carplay-voice-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/carplay-voice-workflow-map-2026-10-14.webp" alt="Processus Siri avec autorisation Apple : vérifier les intentions multimédias dosya, demander un fichier audio unique déverrouillé et vérifier son titre dans l’écran natif Now Playing." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Processus Siri avec autorisation Apple : vérifiez les intentions multimédias dosya, demandez un fichier audio unique déverrouillé et vérifiez son titre dans l’écran natif Now Playing. <a class="workflow-map-full" href="/screenshots/carplay-voice-workflow-map-2026-10-14.webp" data-light-href="/screenshots/carplay-voice-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/carplay-voice-workflow-map-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

### Avant de commencer

- Vérifiez que la version dosya installée expose son intégration multimédia Siri. Connectez-vous sur l’iPhone et choisissez le bon espace de travail avant de le raccorder au véhicule.
- Choisissez un nom de fichier audio ou une phrase de chemin donnant un résultat unique. La recherche utilise les résultats dosya, sans correspondance sémantique avec les tags d’artiste ou d’album analysés par le navigateur.
- Entraînez-vous à l’arrêt. Le gestionnaire JavaScript n’implémente ni choix à l’écran en cas d’ambiguïté ni aide vocale à la reprise.

## Étapes

1. Vérifiez l’objet audio voulu dans **Fichiers** sur le téléphone et notez une partie distinctive de son nom enregistré.
2. Dans une version autorisée, invoquez la lecture multimédia Siri pour dosya avec cette phrase unique. Les mots exacts dépendent de la langue Siri et du vocabulaire de l’application disponible.
3. dosya restaure la session mobile et lit le dernier espace de travail actif. Une requête au lancement à froid attend que le gestionnaire JavaScript soit prêt. Une requête pendant l’exécution arrive comme événement.
4. La recherche garde les résultats audio sans exclure les fichiers verrouillés. Avec exactement un audio et aucun dossier, dosya demande au lecteur une file **Résultats de recherche** d’une piste. Un fichier lisible et déverrouillé démarre. Un résultat verrouillé ou inadmissible est écarté à la création de la file, ne démarre pas et peut afficher **Impossible de lire ce fichier.**
5. Vérifiez le titre voulu dans l’écran natif Now Playing. Si rien ne démarre, cherchez d’abord un verrou ou un refus de lecture sur le téléphone. Vérifiez ensuite l’espace de travail actif et précisez la phrase si le résultat était ambigu.


### Aucun résultat, ambiguïtés et erreurs

Sans fichier ni dossier correspondant, aucune lecture ni explication visible n’apparaît. Un audio unique verrouillé ou illisible peut afficher **Impossible de lire ce fichier.**, même si le résolveur vocal renvoie `played` en interne après en avoir demandé la lecture. Les erreurs de recherche vont uniquement dans le journal de l’application. Plusieurs fichiers, ou même un dossier avec un fichier, sont ambigus et ne lancent rien non plus. Une requête vide, l’absence d’espace de travail actif ou de session connectée ne produit aucune action.

La commande vocale ne renomme pas l’audio, ne le déplace pas, ne le supprime pas et ne le modifie pas. Renommer un fichier cloud pour le distinguer est une opération persistante séparée pouvant affecter les liens et les collaborateurs. Préférez donc un élément test distinctif avant de changer les noms en production.

## Résultat attendu

Dans une version autorisée, un seul résultat audio lisible et déverrouillé démarre dans une file d’un élément. En cas de résultats ambigus ou vides, d’absence de session, d’échec ou de fichiers verrouillés ou illisibles, une vérification sur le téléphone est nécessaire.

## Guides associés

- [Parcourir la bibliothèque audio CarPlay](/files/carplay-browse-library)
- [Parcourir les fichiers sauvegardés sur mobile](/files/mobile-browse-files)
