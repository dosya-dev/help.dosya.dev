---
{
  "articleId": "hc-desktop-find-in-text",
  "locale": "fr",
  "revision": 1,
  "title": "Rechercher du texte dans l’aperçu d’un fichier sur ordinateur",
  "summary": "Recherchez sans tenir compte de la casse dans un aperçu de texte brut sur ordinateur. Parcourez les occurrences en boucle. Limites : 2 Mio pour l’aperçu, 300 Kicaractères pour la coloration syntaxique.",
  "category": "desktop",
  "articleSlug": "desktop-find-in-text",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Sources locales examinées le 2026-10-14 : apps/desktop/src/renderer/components/files/FileViewer.tsx, apps/desktop/src/renderer/components/files/TextFindBar.tsx, apps/desktop/src/renderer/lib/use-in-file-find.ts et apps/desktop/src/renderer/lib/find-matches.ts. Points vérifiés : occurrences sans distinction de casse et sans chevauchement, navigation en boucle, libellés exacts, limite d’aperçu de 2 Mio, seuil de coloration syntaxique de 300 × 1024 unités de code UTF-16 et échantillon de 8 192 caractères pour détecter les données binaires. Aucun test dédié à la recherche de texte sur ordinateur n’a été trouvé. Le comportement en production n’a pas été testé à nouveau.",
  "related": [
    "hc-desktop-install",
    "hc-preview-files"
  ],
  "keywords": [
    "recherche dans le texte sur ordinateur",
    "visionneuse de fichiers sur ordinateur",
    "aide dosya",
    "stockage cloud sur ordinateur"
  ],
  "sourceRevision": 6,
  "sourceHash": "82e38fe9c16c0c509a2fb2ee9ac611b2292dc092f1155848175ee96368944e8a"
}
---
La recherche porte uniquement sur le texte affiché dans la visionneuse de texte brut sur ordinateur. Elle ignore la casse, surligne les occurrences sans chevauchement et ne modifie jamais le fichier cloud.

<figure class="help-screenshot"><a href="/screenshots/desktop-find-in-text-help-workflow-2026-10-14.webp"><img src="/screenshots/desktop-find-in-text-help-workflow-2026-10-14.webp" alt="Barre de recherche de l’aperçu texte : champ, compteur de l’occurrence active, commandes précédente et suivante." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>La recherche surligne les occurrences sans distinction de casse. La navigation précédente ou suivante reprend à l’autre extrémité du texte. <a href="/screenshots/desktop-find-in-text-help-workflow-2026-10-14.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Avant de commencer

Ouvrez un fichier texte ou de code de **2 Mio** maximum : TXT, JSON, XML, journaux, YAML, TOML, INI, extensions de code courantes, HTML ou CSS. La coloration syntaxique s’applique jusqu’à **300 × 1024 unités de code UTF-16** de texte affiché. Au-delà, le texte reste consultable et la recherche fonctionne, sans coloration. Markdown s’ouvre dans sa propre visionneuse de rendu et de source, et CSV dans Office Preview. Ces deux interfaces ne proposent donc pas cette barre de recherche dans le fichier.

## Étapes

1. Dans l’aperçu, choisissez **Edit > Find…**, ou appuyez sur **Ctrl+F** sous Windows/Linux ou **Command+F** sous macOS.
2. Saisissez le texte dans le champ **Trouver dans le fichier**. Le compteur affiche `current/total`, ou **Aucun résultat** si aucune occurrence n’est trouvée.
3. Appuyez sur **Enter** ou choisissez **Suivant** pour avancer. Utilisez **Shift+Enter** ou **Précédent** pour reculer. Après la dernière ou la première occurrence, la navigation reprend à l’autre extrémité.
4. Appuyez sur **Échap** pour fermer la recherche et effacer le surlignage.

<figure class="help-screenshot"><a href="/screenshots/desktop-app-overview-2026-10-13.webp"><img src="/screenshots/desktop-app-overview-2026-10-13.webp" alt="Liste de fichiers de dosya sur ordinateur pour ouvrir un fichier texte compatible de 2 Mio maximum." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>La recherche n’est activée qu’une fois le fichier correctement ouvert et son aperçu texte affiché. <a href="/screenshots/desktop-app-overview-2026-10-13.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

La recherche d’occurrences porte sur le document affiché et ne modifie pas le fichier. Quitter la visionneuse supprime aussi le surlignage temporaire.

## Résultat attendu

Chaque occurrence visible du texte saisi est surlignée. Le résultat actif avance dans l’ordre du document, puis revient au début.

## Dépannage

Si **Chercher** est indisponible, le fichier est peut-être ouvert dans Markdown, Office Preview ou une autre visionneuse spécialisée, plutôt qu’en texte brut. Au-delà de 2 Mio, un téléchargement remplace l’aperçu permettant la recherche.

**« This file is not text-previewable. »** signale des données binaires dans les 8 192 premiers caractères. **« Failed to load file content. »** signale un échec de la requête de texte brut. Vérifiez vos droits d’accès et votre connexion, puis rouvrez le fichier.

## Guides associés

- [Installer l’application de bureau](/desktop/install-and-sign-in)
- [Afficher un aperçu des fichiers](/files/preview-files)
