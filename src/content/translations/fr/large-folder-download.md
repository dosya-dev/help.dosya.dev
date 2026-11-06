---
{
  "articleId": "hc-large-folder-download",
  "locale": "fr",
  "revision": 1,
  "title": "Fractionnez le téléchargement d’un gros dossier cloud",
  "summary": "Comparez un gros dossier dosya aux plafonds de 10 000 fichiers et 5 Gio par archive, divisez-le en sécurité et reprenez si seuls certains ZIP démarrent.",
  "category": "uploading",
  "articleSlug": "large-folder-download",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Envoi en flux, plafonds par archive, délais des parties et messages exacts de reprise vérifiés dans apps/web/src/lib/archive-download.ts, apps/api/src/pages/api/files/download-archive.ts et apps/api/src/lib/archive-stream.ts. Éléments du dépôt local seulement, aucune requête en production.",
  "related": [
    "hc-download-folder-archive",
    "hc-slow-transfer"
  ],
  "keywords": [
    "télécharger un gros dossier",
    "fractionner un téléchargement ZIP",
    "limite d’archive de 5 Gio",
    "exporter le stockage cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "fcf238ac655988e0f588c7d77912518dc3d0d1cfcefa99b74ccaa53a657fa5b3"
}
---
dosya envoie les ZIP de dossiers directement en flux au navigateur. Leurs octets ne s’accumulent donc pas dans la page Fichiers avant l’enregistrement. Deux plafonds stricts par archive restent applicables : **10 000 fichiers inclus** et **5 Gio** de données source.

La limite de cinq gibioctets est vérifiée avant l’envoi du flux. Le navigateur peut demander plus d’espace disque, car il faut garder le ZIP et la copie extraite. Vérifiez le stockage local libre avant un gros export.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/large-folder-download-workflow-map-2026-10-14.webp" data-light-href="/screenshots/large-folder-download-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/large-folder-download-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/large-folder-download-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/large-folder-download-workflow-map-2026-10-14.webp" alt="Gros dossier dosya divisé en sous-arborescences sélectionnées, chacune sous 10 000 fichiers et 5 Gio." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Utilisez les dossiers enfants comme lots stables si le parent complet ne tient pas dans une seule archive. <a class="workflow-map-full" href="/screenshots/large-folder-download-workflow-map-2026-10-14.webp" data-light-href="/screenshots/large-folder-download-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/large-folder-download-workflow-map-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Étapes

1. Ouvrez **Fichiers**, repérez le dossier parent et consultez **Voir les détails** pour sa taille ou son nombre d’éléments affichés si nécessaire.
2. Dans son menu, choisissez **Télécharger**.
3. Suivez le panneau de téléchargements du navigateur. La réponse est envoyée en flux sous le nom `dosya-download.zip`. La progression à cet endroit est l’indicateur fiable de fin.
4. Si le téléchargement du ZIP se termine, ouvrez-le et vérifiez l’arborescence avant de créer une autre copie.

<figure class="help-screenshot"><a href="/screenshots/download-multi-select-2026-10-12.webp"><img src="/screenshots/download-multi-select-2026-10-12.webp" alt="Sélection dans Fichiers dosya pour télécharger de gros dossiers enfants en ZIP distincts." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>Sélectionner séparément les dossiers enfants donne à chaque ZIP ses propres plafonds de taille et d’entrées. <a href="/screenshots/download-multi-select-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Divisez un dossier dépassant un plafond

Si l’onglet temporaire affiche **« Archive too large (max 5 GiB) »**, revenez au parent et téléchargez ses enfants séparément. Pour **« Too many files to archive at once (max 10000) »**, divisez par sous-dossier jusqu’à limiter chaque arborescence demandée à 10 000 fichiers téléchargeables.

Si un répertoire contient de nombreux fichiers isolés, sélectionnez des groupes gérables et choisissez **Télécharger en ZIP**. Le client du navigateur place au plus **300 identifiants sélectionnés** par requête et lance jusqu’à **20 ZIP** par action groupée. Une demande de plus de parties est refusée avant tout téléchargement.

Gardez une liste écrite des noms de dossiers enfants ou plages de sélection. Toutes les archives reçoivent le nom serveur `dosya-download.zip`. Étiquetez les copies locales par lot source seulement après confirmation de fin de chaque téléchargement dans le navigateur.

## Comprenez la progression en plusieurs parties

Pour une sélection groupée exigeant plusieurs ZIP, dosya échelonne les départs et indique immédiatement le nombre prévu : **« Trop d’éléments pour un seul fichier. Archives ZIP à recevoir : N. »** La notification de réussite confirme le lancement des requêtes, pas la fin de l’enregistrement des ZIP.

Si une partie renvoie une page d’erreur au lieu d’une pièce jointe, **Problème de téléchargement** indique ensuite combien de téléchargements prévus ont démarré et combien n’ont pas pu être préparés, sans nommer les identifiants en échec. Parcourez la liste source enregistrée par groupes réduits, puis comparez les chemins des ZIP terminés pour repérer les doublons locaux.

## Résolvez les autres blocages

- **No items found** : actualisez le dossier. Le contenu supprimé, inaccessible, masqué ou verrouillé peut produire cette même réponse neutre.
- **Message de dossier vide** : aucun octet de fichier n’existe sous l’arborescence demandée. Téléchargez un autre enfant au lieu de relancer le même.

## Résultat attendu

Chaque lot de la liste a un ZIP terminé sous les deux plafonds. Créez un répertoire parent local et extrayez chaque lot en dessous. Comparez les chemins des dossiers enfants téléchargés à ceux de dosya et examinez les noms de conflit numérotés ou avis `MISSING - <original filename>.txt`. Gardez la source cloud jusqu’à l’ouverture de tous les lots et la lecture d’un échantillon de chaque branche extraite.

## Guides associés

- [Téléchargez un dossier en ZIP](/uploading/download-folder-archive)
- [Dépannez un transfert lent](/troubleshooting/slow-transfer)
