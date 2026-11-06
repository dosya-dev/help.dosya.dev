---
{
  "articleId": "hc-lightroom-connect-catalog",
  "locale": "fr",
  "revision": 1,
  "title": "Connecter un catalogue Lightroom à dosya",
  "summary": "Connectez Lightroom Classic par une autorisation de dix minutes dans le navigateur, vérifiez le code à huit caractères, choisissez l’espace de travail et confirmez le compte enregistré.",
  "category": "integrations",
  "articleSlug": "lightroom-connect-catalog",
  "status": "published",
  "lastReviewed": "2026-10-30",
  "verification": "Vérifié dans apps/lightroom/dosya.lrdevplugin/DosyaUI.lua, apps/lightroom/dosya.lrdevplugin/DosyaAccount.lua, apps/api/src/lib/lightroom/connect.ts, apps/web/src/pages/connect/lightroom.tsx, apps/api/src/pages/api/lightroom/connect/decide.ts le 14/10/2026. Aucun comportement en production testé ; cette révision attend sa publication.",
  "related": [
    "hc-api-key",
    "hc-choose-app"
  ],
  "keywords": [
    "connecter un catalogue Lightroom",
    "configuration de Lightroom Classic",
    "aide dosya",
    "intégration au stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "72158d6b91ddce90cdd97338383e5c21bf679d00ca98be42aaaee5e340d15b9e"
}
---
Le module utilise un code d’appareil car Lightroom Classic ne peut pas recevoir de redirection du navigateur. Une demande dure 600 secondes, le module vérifie toutes les 3 secondes et l’autorisation web crée une clé API distincte à accès complet pour l’espace de travail choisi.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-connect-catalog-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-connect-catalog-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-connect-catalog-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-connect-catalog-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-connect-catalog-help-workflow-2026-10-14.webp" alt="Processus de connexion d’un catalogue Lightroom à dosya en quatre étapes : lancez une demande de dix minutes avec Connect dans Plug-in Manager. Connectez-vous comme titulaire, sans session d’emprunt d’identité ni clé API. Laissez Lightroom vérifier l’autorisation toutes les trois secondes. Lisez Connected as et l’espace de travail, lancez Check connection une fois." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Le schéma va de « Lancez une demande de dix minutes avec Connect dans Plug-in Manager » à « Lisez Connected as et l’espace de travail, lancez Check connection une fois ». <a class="workflow-map-full" href="/screenshots/lightroom-connect-catalog-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-connect-catalog-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-connect-catalog-help-workflow-2026-10-14-dark.webp">Agrandir la capture</a>.</figcaption></figure>

## Étapes

1. Dans Lightroom Classic, ouvrez **File > Plug-in Manager**, sélectionnez **dosya.dev** et choisissez **Connect...** dans la section **dosya account**.
2. Gardez la boîte de progression **Connect to dosya** ouverte. Elle affiche `Waiting for approval in your browser, code XXXX-XXXX` une fois la demande créée par dosya.
3. Dans le navigateur ouvert, connectez-vous comme titulaire du compte. Une session d’emprunt d’identité, une authentification par clé API ou un accès limité à un dossier ne permettent pas d’autoriser cette connexion.
4. Vérifiez que le code à huit caractères du navigateur correspond exactement à celui de Lightroom, choisissez **Publier des galeries dans l’espace de travail**, puis **Autoriser**. Choisissez **Refuser** si la demande n’est pas la vôtre.
5. Attendez les vérifications de Lightroom. Les requêtes qui échouent temporairement à cause du réseau ou du serveur sont retentées jusqu’au délai de 10 minutes ; une réponse de limitation augmente l’intervalle de 2 secondes, jusqu’à 30 secondes.
6. Vérifiez **Connected to dosya**, puis lisez `Connected as <user>, workspace <name>`. Utilisez **Check connection** une fois pour actualiser l’état du serveur et du stockage si nécessaire.

**Droits requis.** L’autorisation exige un accès sans restriction à l’espace de travail avec `upload_files`, `create_folders` et `create_share_links`. La page refuse aussi si le plafond de clés API du compte est atteint et vous renvoie vers **Paramètres → Clés API**.

**Confirmation de sécurité.** La première vérification après autorisation reçoit une seule fois la clé en clair, l’enregistre dans le gestionnaire de mots de passe de Lightroom et consomme la demande. dosya consigne la création de la clé API et envoie la même notification d’intégration obligatoire que pour les autres nouvelles clés.

## Résultat attendu

Lightroom indique la connexion de l’identité et de l’espace de travail voulus, **Check connection** réussit et le navigateur invite à revenir dans Lightroom Classic et à fermer l’onglet.

## Guides associés

- [Créer et gérer des clés API](/developers/api-key)
- [Choisir une application dosya](/account/choose-app)