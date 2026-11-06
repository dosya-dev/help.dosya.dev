---
{
  "articleId": "hc-file-map",
  "locale": "fr",
  "revision": 1,
  "title": "Explorer les fichiers sur la carte",
  "summary": "Utilisez Carte pour retrouver les fichiers et dossiers par position EXIF ou origine d’importation, filtrer par date et dossier, et comprendre la confidentialité et les droits d’accès.",
  "category": "files",
  "articleSlug": "file-map",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérifié localement le 2026-10-14 dans apps/api/src/pages/api/map/pins.ts, apps/api/src/lib/location/origin.ts, apps/web/src/pages/map.tsx et apps/web/src/components/map-filter-panel.tsx ; Carte en production n’a pas été interrogée indépendamment. Vérification ciblée le 2026-10-23 dans apps/api/src/lib/location/origin.ts et apps/api/src/lib/location/exif.ts : la validation exclut la paire Null Island (0,0), pas toute latitude ou longitude valide égale à zéro. Date de vérification complète d’origine conservée ; aucune interrogation de Carte en production.",
  "related": [
    "hc-search-files",
    "hc-preview-files"
  ],
  "keywords": [
    "carte des fichiers",
    "photos géolocalisées",
    "métadonnées de position",
    "stockage cloud",
    "gestion de fichiers"
  ],
  "sourceRevision": 7,
  "sourceHash": "2c4e75f99da34f2c859372639f23daa01b33f9a9b3ecf89d28f1110b43da6539"
}
---
Carte place les repères géolocalisés de fichiers et dossiers renvoyés pour l’espace de travail actuel et le périmètre de dossier attribué. Un fichier peut utiliser les coordonnées GPS exactes de l’image ou l’origine approximative de l’importation. Les dossiers utilisent toujours l’origine d’importation.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/file-map-workflow-map-2026-10-14.webp" data-light-href="/screenshots/file-map-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/file-map-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/file-map-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/file-map-workflow-map-2026-10-14.webp" alt="Processus Carte dosya : repères GPS EXIF, origines approximatives d’importation, analyses en attente et filtres de dossiers ou dates." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Utilisez les compteurs et les filtres pour distinguer les positions EXIF exactes des origines approximatives d’importation avant d’ouvrir un élément. <a class="workflow-map-full" href="/screenshots/file-map-workflow-map-2026-10-14.webp" data-light-href="/screenshots/file-map-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/file-map-workflow-map-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Avant d’utiliser les positions

dosya obtient l’origine d’importation depuis la position réseau fournie avec la requête. Approximative, elle peut désigner une sortie VPN, une passerelle de bureau ou un réseau mobile plutôt que le lieu de création du fichier. Si une analyse trouve ensuite des coordonnées GPS EXIF, ces coordonnées exactes remplacent l’origine d’importation du fichier. Un dossier n’a pas d’EXIF et garde son origine approximative.

Désactiver l’enregistrement des origines dans l’espace de travail retire de Carte les repères de fichiers et dossiers issus des IP ; les repères EXIF peuvent rester. Les coordonnées manquantes, hors limites et la paire `(0, 0)` ne sont pas enregistrées. Un point valide sur l’équateur ou le méridien d’origine n’est pas refusé parce qu’une seule coordonnée vaut zéro. Les positions peuvent révéler des déplacements ou des habitudes de travail sensibles : vérifiez le libellé d’origine avant de partager la carte.

## Étapes

1. Ouvrez **Carte** dans l’espace voulu. Votre rôle doit donner accès à la page des fichiers, sinon l’API renvoie `You don't have access to the files page`.
2. Lisez les états : `Par GPS` compte les repères GPS EXIF, `Positions approximatives` ceux d’origine d’importation et `En attente d’analyse` les fichiers en attente d’extraction de position.
3. Sur le web ou sur ordinateur, choisissez **Afficher les positions approximatives** seulement si les origines approximatives sont utiles. Elles sont visibles par défaut et ce réglage commande leur affichage.
4. Utilisez **Tous les dossiers** sur le web ou **Partout** sur ordinateur pour choisir un dossier et tous ses descendants. Les membres limités à un dossier ne peuvent pas filtrer hors de leur sous-arborescence attribuée.
5. Renseignez les dates **De** ou **À** si nécessaire. Le web utilise les bornes de journées UTC ; l’application de bureau celles du jour local. Les fichiers sont filtrés par date de prise de vue si elle est disponible, sinon par date d’importation ; les dossiers par date de création.
6. Déplacez ou zoomez la carte vers la zone voulue, sélectionnez un repère ou un groupe de repères et vérifiez le nom du fichier ou du dossier avant de continuer.

<figure class="help-screenshot"><a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="Référence de la visionneuse dosya pour vérifier l’identité et les détails d’un fichier ouvert depuis un repère de carte." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Après ouverture depuis la carte, comparez les détails du fichier au repère choisi pour éviter de confondre des positions proches. <a href="/screenshots/preview-supported-image-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

Carte limite les coordonnées à l’espace actuel et à toute sous-arborescence de dossiers attribuée. Les repères de fichiers excluent les fichiers supprimés, masqués et verrouillés. Ceux des dossiers excluent les dossiers supprimés et suivent les mêmes filtres de sous-arborescence et de dates, sans appliquer les conditions de masquage et de verrouillage des fichiers. Les images matricielles peuvent avoir une vignette ; les autres fichiers et dossiers ont des icônes. Un repère de fichier ouvre sa visionneuse, un repère de dossier ouvre ce dossier dans Fichiers.

Les réponses de Carte portent `Cache-Control: no-store`. Sur mobile, le client considère la requête de repères comme récente pendant cinq minutes et utilise des repères simples, sans le panneau de filtres web et de bureau.

## Dépannage

- **`Pas encore de photos géolocalisées` ou `Aucun fichier ni dossier associé à un lieu pour l’instant` apparaît.** Vérifiez les coordonnées GPS EXIF, l’activation de l’enregistrement des origines et les analyses encore en attente.
- **`Les positions de tous les éléments sont approximatives. Activez l’option ci-dessus pour les afficher.` apparaît.** Activez **Afficher les positions approximatives** ou importez une image avec des coordonnées GPS EXIF.
- **`Aucune épingle à afficher` apparaît après filtrage.** Choisissez un dossier plus large, retirez une borne de date ou choisissez **Effacer**. Dans Carte, **Effacer** réinitialise le dossier, **De** et **À**, pas le réglage de positions approximatives.
- **Le mobile indique `Impossible de charger la carte.`** Vérifiez l’espace actif et la connexion, puis choisissez **Réessayer**.

## Guides associés

- [Rechercher des fichiers](/files/search-files)
- [Prévisualiser les fichiers](/files/preview-files)
