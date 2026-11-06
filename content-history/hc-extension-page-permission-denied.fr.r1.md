---
{
  "articleId": "hc-extension-page-permission-denied",
  "locale": "fr",
  "revision": 1,
  "title": "Résoudre un refus de permission de page",
  "summary": "Distinguez une page incompatible des hôtes d’images bloqués, examinez toutes les origines de la bannière et relancez les lignes concernées en sécurité.",
  "category": "extension",
  "articleSlug": "extension-page-permission-denied",
  "status": "published",
  "lastReviewed": "2026-10-30",
  "verification": "Code source examiné localement le 2026-10-14 dans apps/extension/src/lib/permissions.ts, apps/extension/src/lib/capture/capture.ts, apps/extension/src/entrypoints/page.content.ts, apps/extension/src/entrypoints/popup/components/PermissionBanner.tsx, apps/extension/src/entrypoints/background.ts, apps/extension/wxt.config.ts. Le parcours « Résoudre un refus de permission de page » n’a pas été testé en production ; cette révision attend sa publication.",
  "related": [
    "hc-extension-reconnect",
    "hc-extension-permissions"
  ],
  "keywords": [
    "permission page extension refusée",
    "dépannage extension navigateur",
    "aide dosya",
    "importer fichier navigateur"
  ],
  "sourceRevision": 5,
  "sourceHash": "04326dc9061845992692949a72280339dd169a5510dbbe2bad4d57259afeb918"
}
---
L’échec d’une capture de page diffère d’un accès à une image bloqué. Seul le parcours d’enregistrement d’une image HTTP ou HTTPS bloquée propose une demande de permission d’origine.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/extension-page-permission-denied-help-workflow-2026-10-14.webp" data-light-href="/screenshots/extension-page-permission-denied-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/extension-page-permission-denied-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/extension-page-permission-denied-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/extension-page-permission-denied-help-workflow-2026-10-14.webp" alt="Quatre panneaux : lire l’erreur, examiner tous les hôtes bloqués de la bannière, autoriser cette liste entière et vérifier les images après la relance." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Distinguez les pages incompatibles des images bloquées et examinez toute la liste d’hôtes avant la demande groupée d’accès à toutes les origines HTTP affichées. <a class="workflow-map-full" href="/screenshots/extension-page-permission-denied-help-workflow-2026-10-14.webp" data-light-href="/screenshots/extension-page-permission-denied-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/extension-page-permission-denied-help-workflow-2026-10-14-dark.webp">Agrandir la capture d’écran</a>.</figcaption></figure>

## Étapes

1. Lisez la ligne en échec ou la notification. **This page cannot be captured** signifie que la page du navigateur ou la page interne actuelle ne peut pas fournir de contenu à l’extension.
2. Pour ce message de page protégée, passez à une page HTTP ou HTTPS ordinaire si cela convient. Changer les paramètres généraux d’accès aux sites ne rend pas capturables les pages du navigateur.
3. Si un enregistrement d’image par clic droit est bloqué, rouvrez la fenêtre et repérez **A site blocked saving an image. Allow dosya to read images from `<hosts>`?** La bannière peut énumérer plusieurs hôtes mémorisés, séparés par des virgules.
4. Vérifiez que chaque hôte correspond à une image voulue. **Allow** demande toutes les origines de la bannière en une seule opération de permission ; **Not now** efface cette liste entière et laisse les lignes en échec.
5. Après autorisation, laissez l’extension relancer les lignes bloquées dont les origines d’images correspondent à la liste approuvée. Ne rechargez pas la page et n’autorisez pas manuellement tous les sites, sauf si le navigateur l’exige pour rétablir l’accès.
6. Ouvrez la ligne terminée et vérifiez l’image attendue. Une URL `data:`, `blob:` ou d’extension ne peut pas recevoir cette invite de permission d’origine HTTP.

<figure class="help-screenshot"><a href="/screenshots/extension-consent-2026-10-10.webp"><img src="/screenshots/extension-consent-2026-10-10.webp" alt="Autorisation de l’extension dosya : capacités d’enregistrement et actions de compte exclues." width="448" height="554" loading="lazy" decoding="async" /></a><figcaption>L’autorisation du compte est distincte de la permission facultative d’origine de site demandée après le blocage d’une image. <a href="/screenshots/extension-consent-2026-10-10.webp">Agrandir la capture d’écran</a>.</figcaption></figure>

## Résultat attendu

L’accès aux origines HTTP(S) affichées n’est demandé qu’après le choix de **Allow** ; les lignes correspondantes peuvent être relancées. Une page incompatible reste signalée par **This page cannot be captured**.

L’extension installée dispose déjà de `activeTab`, de scripting et de l’accès aux hôtes API/application dosya. L’accès facultatif à tous les sites n’est pas demandé à l’installation.

## Guides associés

- [Reconnecter l’extension navigateur](/extension/extension-reconnect)
- [Examiner les permissions de l’extension](/extension/extension-permissions)