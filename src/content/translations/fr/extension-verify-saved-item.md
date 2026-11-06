---
{
  "articleId": "hc-extension-verify-saved-item",
  "locale": "fr",
  "revision": 1,
  "title": "Vérifier un enregistrement de l’extension dans dosya",
  "summary": "Depuis la ligne terminée de Recent saves, ouvrez le fichier par son identifiant exact, puis vérifiez le nom généré, la destination, le type et le contenu capturé.",
  "category": "extension",
  "articleSlug": "extension-verify-saved-item",
  "status": "published",
  "lastReviewed": "2026-10-30",
  "verification": "Code source examiné localement le 2026-10-14 dans apps/extension/src/entrypoints/popup/components/RecentSaves.tsx, apps/extension/src/lib/background/handlers.ts, apps/extension/src/lib/store/items.ts, apps/extension/src/lib/capture/selection.ts. Le parcours « Vérifier un enregistrement de l’extension dans dosya » n’a pas été testé en production ; cette révision attend sa publication.",
  "related": [
    "hc-extension-save",
    "hc-extension-save-folder"
  ],
  "keywords": [
    "vérifier élément enregistré extension",
    "détails capture extension navigateur",
    "aide dosya",
    "importer fichier navigateur"
  ],
  "sourceRevision": 5,
  "sourceHash": "c129ddfe8645624a268e195e75f53a1a0bbdd03e92b305545f2b8ac6f03752bd"
}
---
La ligne terminée de **Recent saves** est la confirmation la plus fiable : elle ouvre le fichier dosya grâce à l’identifiant exact renvoyé par l’importation.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/extension-verify-saved-item-help-workflow-2026-10-14.webp" data-light-href="/screenshots/extension-verify-saved-item-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/extension-verify-saved-item-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/extension-verify-saved-item-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/extension-verify-saved-item-help-workflow-2026-10-14.webp" alt="Quatre panneaux : trouver la ligne terminée, ouvrir le fichier grâce à son identifiant exact, comparer les pixels capturés et partager après vérification." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Utilisez la ligne terminée de Recent saves pour vérifier l’objet stocké exact avant d’en copier un lien ou de vous y fier. <a class="workflow-map-full" href="/screenshots/extension-verify-saved-item-help-workflow-2026-10-14.webp" data-light-href="/screenshots/extension-verify-saved-item-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/extension-verify-saved-item-help-workflow-2026-10-14-dark.webp">Agrandir la capture d’écran</a>.</figcaption></figure>

## Étapes

1. Ouvrez la fenêtre et trouvez le nom voulu sous **Recent saves**. Une ligne terminée porte une coche verte, pas un message de nouvelle tentative.
2. Lisez son dossier et le temps écoulé depuis l’enregistrement, puis choisissez le corps de la ligne. dosya ouvre `app.dosya.dev/files?view=<fileId>` pour ce résultat exact.
3. Vérifiez la destination et le nom généré. Les captures se terminent par `.png`, les sélections par `.txt` ; les images de page utilisent leur type source ou déduit.
4. Pour une capture, comparez les pixels stockés à la zone visible capturée à cet instant ; le PNG ne contient pas d’URL source enregistrée séparément.
5. Pour une sélection, vérifiez `Title:`, `Source:`, la ligne vide et le texte choisi. Pour une image, comparez ses dimensions et son contenu stockés.
6. Gardez le fichier si tout concorde. Utilisez **Copy link** après vérification : créer ou copier un lien de partage ne valide pas les octets stockés.

<figure class="help-screenshot"><a href="/screenshots/extension-save-controls-2026-10-10-r2.webp"><img src="/screenshots/extension-save-controls-2026-10-10-r2.webp" alt="Fenêtre Save to dosya dont les lignes Recent saves identifient les importations terminées et leurs destinations." width="360" height="560" loading="lazy" decoding="async" /></a><figcaption>Une ligne terminée ouvre le fichier par son identifiant, évitant l’ambiguïté des noms répétés ou générés. <a href="/screenshots/extension-save-controls-2026-10-10-r2.webp">Agrandir la capture d’écran</a>.</figcaption></figure>

## Résultat attendu

La ligne terminée ouvre un fichier dont le nom, le type, le dossier et le contenu correspondent à la capture. Le lien par identifiant exact sert de confirmation d’importation.

La fenêtre n’affiche que les dix lignes les plus récentes. Les entrées locales restent 30 jours ; les données blob des lignes en échec sont supprimées après sept jours.

## Guides associés

- [Enregistrer depuis un navigateur](/extension/save-from-browser)
- [Choisir un dossier d’enregistrement](/extension/extension-save-folder)