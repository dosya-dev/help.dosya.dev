---
{
  "articleId": "hc-lightroom-connection-browser-not-open",
  "locale": "fr",
  "revision": 1,
  "title": "Ouvrir une page de connexion Lightroom qui ne se lance pas",
  "summary": "Si Lightroom ne lance pas le navigateur, reconstituez l’URL officielle avec le code, autorisez la connexion et gardez la boîte de vérification ouverte.",
  "category": "integrations",
  "articleSlug": "lightroom-connection-browser-not-open",
  "status": "published",
  "lastReviewed": "2026-10-30",
  "verification": "Vérifié dans apps/lightroom/dosya.lrdevplugin/DosyaUI.lua, apps/lightroom/dosya.lrdevplugin/DosyaAccount.lua, apps/lightroom/dosya.lrdevplugin/DosyaHttp.lua, apps/api/src/lib/lightroom/connect.ts, apps/web/src/pages/connect/lightroom.tsx le 14/10/2026. Aucun comportement en production testé ; cette révision attend sa publication.",
  "related": [
    "hc-lightroom-connect-catalog",
    "hc-lightroom-publish-gallery"
  ],
  "keywords": [
    "navigateur de connexion Lightroom fermé",
    "dépannage de connexion et publication Lightroom",
    "aide dosya",
    "intégration au stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "96c1700a94fcbed6450973fe3cd5ccc67410a57633f5a3f6363029773ba5e5ca"
}
---
Lightroom demande au système d’ouvrir l’URL d’autorisation, mais le module ne l’affiche pas et ne propose aucun bouton de copie si le lancement échoue. La boîte de dialogue affiche le code utilisateur : vous pouvez reconstituer l’adresse officielle sans annuler la demande active.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-connection-browser-not-open-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-connection-browser-not-open-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-connection-browser-not-open-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-connection-browser-not-open-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-connection-browser-not-open-help-workflow-2026-10-14.webp" alt="Processus d’ouverture de la page de connexion Lightroom : gardez la boîte ouverte, recopiez son code XXXX-XXXX à la main. Connectez-vous sur l’adresse officielle en conservant la valeur du paramètre code. Revenez à la boîte de vérification et attendez Connected to dosya. Remplacez une demande expirée après dix minutes, sans réutiliser son code." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Le schéma va de « Gardez la boîte de connexion ouverte, recopiez son code XXXX-XXXX à la main » à « Remplacez une demande expirée après dix minutes, sans réutiliser son code ». <a class="workflow-map-full" href="/screenshots/lightroom-connection-browser-not-open-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-connection-browser-not-open-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-connection-browser-not-open-help-workflow-2026-10-14-dark.webp">Agrandir la capture</a>.</figcaption></figure>

## Étapes

1. Gardez **Connect to dosya** ouvert et recopiez à la main le code `XXXX-XXXX` affiché. Annuler arrête les vérifications locales, même si la demande serveur peut rester en attente.
2. Ouvrez vous-même un navigateur à jour et saisissez `https://app.dosya.dev/connect/lightroom?code=XXXX-XXXX`, en remplaçant le code d’exemple par celui de Lightroom exactement.
3. Connectez-vous avec une session normale du titulaire du compte. Si la page indique une demande incomplète, vérifiez la valeur du paramètre `code=` et conservez le tiret ou saisissez les mêmes huit caractères.
4. Comparez le grand code du navigateur à celui affiché dans Lightroom, choisissez l’espace requis et sélectionnez **Autoriser** seulement si le nom d’appareil correspond à votre ordinateur Lightroom Classic.
5. Revenez dans Lightroom sans fermer sa boîte de progression. Il vérifie toutes les 3 secondes et doit afficher **Connected to dosya** après réception de la clé à usage unique.
6. À 10 minutes, lancez une nouvelle demande **Connect...** ; une URL expirée ne peut pas être réactivée et son code ne doit pas être réutilisé.

**Pourquoi le navigateur reste fermé.** Le module appelle directement `LrHttp.openUrlInBrowser` de Lightroom. Il n’intègre ni navigateur ni rappel vers Lightroom : les problèmes de navigateur par défaut ou de gestionnaire d’URL du système ne relèvent pas du service d’autorisation.

**Ne partagez pas l’URL.** La page avertit que toute personne ayant reçu le lien doit choisir **Refuser**. Faire correspondre les codes des deux côtés relie votre action locale volontaire à l’autorisation dans le navigateur.

## Résultat attendu

La page d’autorisation ouverte manuellement accepte le code encore actif, Lightroom reçoit l’autorisation avant expiration et sa section de compte indique l’espace de travail choisi.

## Guides associés

- [Connecter Lightroom](/integrations/lightroom-connect-catalog)
- [Publier une galerie Lightroom](/integrations/lightroom-publish-gallery)