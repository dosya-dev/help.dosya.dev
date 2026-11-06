---
{
  "articleId": "hc-lightroom-choose-workspace",
  "locale": "fr",
  "revision": 1,
  "title": "Choisir l’espace de travail pour publier depuis Lightroom",
  "summary": "Associez un catalogue Lightroom Classic au bon espace de travail dosya, vérifiez le code d’appareil et les droits d’importation, de création de dossiers et de partage.",
  "category": "integrations",
  "articleSlug": "lightroom-choose-workspace",
  "status": "published",
  "lastReviewed": "2026-10-30",
  "verification": "Sources vérifiées localement le 14/10/2026 dans apps/web/src/pages/connect/lightroom.tsx, apps/api/src/pages/api/lightroom/connect/decide.ts, apps/api/src/lib/lightroom/connect.ts, apps/lightroom/dosya.lrdevplugin/DosyaAccount.lua, apps/lightroom/dosya.lrdevplugin/DosyaPluginInfoProvider.lua. Le parcours « Choisir l’espace de travail pour publier depuis Lightroom » n’a pas été testé en production ; cette révision attend sa publication.",
  "related": [
    "hc-api-key",
    "hc-choose-app"
  ],
  "keywords": [
    "choisir l’espace de travail Lightroom",
    "configuration de Lightroom Classic",
    "aide dosya",
    "intégration au stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "19b67ae9dec57f9a8b809b2266de38f39a6f999cba0d89f707de01f8bd4b28dd"
}
---
L’espace de travail se choisit sur la page d’autorisation dosya du navigateur, pas dans les paramètres de publication après connexion. La clé API Lightroom créée est restreinte à tout cet espace et ne peut pas être modifiée ; reconnectez-vous pour choisir un autre espace.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-choose-workspace-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-choose-workspace-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-choose-workspace-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-choose-workspace-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-choose-workspace-help-workflow-2026-10-14.webp" alt="Processus en quatre étapes pour choisir l’espace de travail Lightroom : choisissez Connect et gardez le code visible. Connectez-vous normalement, comparez les codes du navigateur et de Lightroom. Choisissez la valeur exacte de Publier des galeries dans l’espace de travail. Après Autoriser, revenez dans Lightroom ou fermez l’onglet ; les vérifications continuent." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Le schéma va de « Choisissez Connect dans Lightroom et gardez le code visible » à « Après Autoriser, revenez dans Lightroom ou fermez l’onglet ; les vérifications continuent ». <a class="workflow-map-full" href="/screenshots/lightroom-choose-workspace-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-choose-workspace-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-choose-workspace-help-workflow-2026-10-14-dark.webp">Agrandir la capture</a>.</figcaption></figure>

## Étapes

1. Dans Lightroom Classic, choisissez **Connect**, gardez son code `XXXX-XXXX` visible et laissez le module ouvrir la page d’autorisation dosya.
2. Connectez-vous comme titulaire du compte et comparez le code du navigateur à celui de Lightroom ; refusez la demande si une autre personne a fourni le lien.
3. Sous **Publier des galeries dans l’espace de travail**, choisissez l’espace de travail exact ; l’espace dosya actif est présélectionné s’il est disponible, sinon le premier dont vous êtes membre est utilisé.
4. Vérifiez que votre rôle sans restriction dispose des droits **upload_files**, **create_folders** et **create_share_links**, puis choisissez **Autoriser**.
5. Lisez **Revenir à Lightroom Classic**. Après **Autoriser**, vous pouvez revenir dans Lightroom ou fermer l’onglet ; le module vérifie seul toutes les 3 secondes et enregistre la clé approuvée et le nom de l’espace.
6. Dans File → Plug-in Manager, lancez la vérification de connexion, puis confirmez les noms de l’utilisateur connecté et de l’espace de travail.

La demande expire après 600 secondes et utilise un code lisible de 8 caractères ; choisissez à nouveau **Connect** pour en obtenir un autre. Une liste vide indique **Vous n’avez aucun espace de travail où publier.** Les comptes gratuits peuvent avoir 3 clés API, tous les comptes au plus 20 ; un refus lié au plafond invite à révoquer une clé inutilisée dans **Paramètres → Clés API**. Pour changer d’espace ensuite, déconnectez-vous puis reconnectez-vous.

## Résultat attendu

Le module enregistre une clé nommée `Lightroom Classic: <device>` et indique l’espace de travail choisi. La publication peut créer des dossiers, importer des fichiers et créer des liens de galerie uniquement dans les limites des droits de cet espace.

## Guides associés

- [Créer et gérer des clés API](/developers/api-key)
- [Choisir une application dosya](/account/choose-app)