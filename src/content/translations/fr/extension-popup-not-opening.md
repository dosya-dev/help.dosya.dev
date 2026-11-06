---
{
  "articleId": "hc-extension-popup-not-opening",
  "locale": "fr",
  "revision": 1,
  "title": "Rétablir une fenêtre d’extension qui ne s’ouvre pas",
  "summary": "Rétablissez la fenêtre Save to dosya en vérifiant son activation selon le navigateur, tout en préservant les captures locales dont l’importation n’est pas terminée.",
  "category": "extension",
  "articleSlug": "extension-popup-not-opening",
  "status": "published",
  "lastReviewed": "2026-10-30",
  "verification": "Code source examiné localement le 2026-10-14 dans src/lib/extension-stores.ts, apps/extension/README.md, apps/extension/wxt.config.ts, apps/extension/src/entrypoints/popup/App.tsx, apps/extension/src/lib/auth/sign-in.ts. Le parcours « Rétablir une fenêtre d’extension qui ne s’ouvre pas » n’a pas été testé en production ; cette révision attend sa publication.",
  "related": [
    "hc-extension-reconnect",
    "hc-extension-permissions"
  ],
  "keywords": [
    "fenêtre extension ne s’ouvre pas",
    "dépannage extension navigateur",
    "aide dosya",
    "importer fichier navigateur"
  ],
  "sourceRevision": 5,
  "sourceHash": "9d4337cd7126a3af71c4264dc82bfdb77b141ec60c5e403a40e94f8a934a01e5"
}
---
Une fenêtre qui ne s’affiche jamais ne peut pas montrer de diagnostic dosya. Vérifiez d’abord la version installée pour le navigateur et son profil ; préservez les captures locales inachevées avant réinitialisation.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/extension-popup-not-opening-help-workflow-2026-10-14.webp" data-light-href="/screenshots/extension-popup-not-opening-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/extension-popup-not-opening-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/extension-popup-not-opening-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/extension-popup-not-opening-help-workflow-2026-10-14.webp" alt="Quatre panneaux : vérifier le profil, activer et épingler l’extension, respecter les prérequis Safari et préserver les captures en attente avant réinitialisation." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Rétablissez la fenêtre avec les commandes du navigateur et notez le contexte avant toute réinitialisation qui effacerait les captures locales. <a class="workflow-map-full" href="/screenshots/extension-popup-not-opening-help-workflow-2026-10-14.webp" data-light-href="/screenshots/extension-popup-not-opening-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/extension-popup-not-opening-help-workflow-2026-10-14-dark.webp">Agrandir la capture d’écran</a>.</figcaption></figure>

## Étapes

1. Vérifiez que le profil actif contient **Save to dosya** version 0.1.3 issue de sa fiche publiée pour Chrome, Edge, Firefox ou Safari.
2. Dans Chrome, ouvrez le menu des extensions de la barre d’outils, activez l’extension et épinglez-la ; dans Edge, activez-la sous Extensions et épinglez son icône.
3. Dans Firefox, utilisez la version 140 ou ultérieure, activez l’extension et épinglez-la. Aucune version minimale de Chrome ou Edge n’est déclarée localement.
4. Dans Safari, utilisez macOS 13 ou ultérieur, ouvrez une fois l’application contenant l’extension, puis activez **Save to dosya** sous Safari Settings → Extensions.
5. Revenez à un onglet ordinaire et choisissez l’icône. Une version fonctionnelle ouvre la fenêtre configurée de 360 × 560 avec **Save to dosya** en haut.
6. Si elle reste invisible, notez navigateur, version et profil avant de désactiver ou réinstaller. Évitez toute réinitialisation si le badge ou la fenêtre précédente signalait des enregistrements inachevés.

<figure class="help-screenshot"><a href="/screenshots/extension-consent-2026-10-10.webp"><img src="/screenshots/extension-consent-2026-10-10.webp" alt="Page de connexion dosya ouverte après le lancement réussi de la connexion depuis l’extension." width="448" height="554" loading="lazy" decoding="async" /></a><figcaption>Atteindre la page de connexion prouve que l’extension installée peut ouvrir son parcours d’autorisation compatible. <a href="/screenshots/extension-consent-2026-10-10.webp">Agrandir la capture d’écran</a>.</figcaption></figure>

## Résultat attendu

L’action de la barre d’outils ouvre la fenêtre dans le bon profil. Les échecs s’expliquent par l’activation de l’extension ou les prérequis de plateforme, sans supposer une erreur affichée dans une fenêtre restée invisible.

La déconnexion efface les lignes locales en attente et les blobs capturés. Les fichiers dosya déjà terminés restent dans l’application web.

## Guides associés

- [Reconnecter l’extension navigateur](/extension/extension-reconnect)
- [Examiner les permissions de l’extension](/extension/extension-permissions)