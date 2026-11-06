---
{
  "articleId": "hc-lightroom-connection-code-expired",
  "locale": "fr",
  "revision": 1,
  "title": "Remplacer un code de connexion Lightroom expiré",
  "summary": "Remplacez une demande Lightroom expirée par un nouveau code valable dix minutes, autorisez-le une seule fois et vérifiez la connexion créée à l’espace de travail.",
  "category": "integrations",
  "articleSlug": "lightroom-connection-code-expired",
  "status": "published",
  "lastReviewed": "2026-10-30",
  "verification": "Vérifié dans apps/lightroom/dosya.lrdevplugin/DosyaAccount.lua, apps/lightroom/dosya.lrdevplugin/DosyaUI.lua, apps/api/src/lib/lightroom/connect.ts, apps/api/src/pages/api/lightroom/connect/poll.ts, apps/web/src/pages/connect/lightroom.tsx le 14/10/2026. Aucun comportement en production testé ; cette révision attend sa publication.",
  "related": [
    "hc-lightroom-connect-catalog",
    "hc-lightroom-publish-gallery"
  ],
  "keywords": [
    "code de connexion Lightroom expiré",
    "dépannage de connexion et publication Lightroom",
    "aide dosya",
    "intégration au stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "2a1d888e83da4c5690a8d44eab3a99736dd346805f908f6cbd30ff8dc4d3e128"
}
---
Chaque demande de connexion Lightroom expire après 600 secondes. Une demande expirée, refusée ou déjà consommée ne peut plus être utilisée : le module ne peut pas la prolonger et le navigateur invite à recommencer.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-connection-code-expired-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-connection-code-expired-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-connection-code-expired-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-connection-code-expired-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-connection-code-expired-help-workflow-2026-10-14.webp" alt="Processus de remplacement d’un code Lightroom expiré : fermez la demande, son ancien code est inutilisable. Comparez le nouveau code du navigateur, ignorez l’ancien onglet d’autorisation. Attendez Connected to dosya, ne réutilisez pas une demande consommée. Lancez Check connection après autorisation et vérifiez le nouvel identifiant d’espace de travail." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Le schéma va de « Fermez la demande expirée, son ancien code est inutilisable » à « Lancez Check connection après autorisation et vérifiez le nouvel identifiant d’espace de travail ». <a class="workflow-map-full" href="/screenshots/lightroom-connection-code-expired-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-connection-code-expired-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-connection-code-expired-help-workflow-2026-10-14-dark.webp">Agrandir la capture</a>.</figcaption></figure>

## Étapes

1. Fermez la boîte de progression après le message Lightroom `The connection request expired. Start again.` Un ancien onglet du navigateur peut afficher **Cette demande a expiré.**
2. Revenez dans **File > Plug-in Manager > dosya.dev** et choisissez **Connect...** pour créer un autre jeton de demande et un code à huit caractères.
3. Attendez le nouvel onglet et vérifiez que son code correspond à la nouvelle boîte Lightroom. N’autorisez pas l’ancien onglet, même s’il reste ouvert.
4. Choisissez la valeur voulue dans **Publier des galeries dans l’espace de travail**, puis **Autoriser** avant la fin du nouveau délai de 10 minutes.
5. Laissez Lightroom vérifier jusqu’à l’affichage de **Connected to dosya**. `This connection request was already used. Start again.` signifie qu’une autre vérification a déjà consommé cette demande.
6. Lancez **Check connection** et vérifiez l’utilisateur et l’espace de travail. Si le plafond de clés API bloque l’autorisation, révoquez une clé inutilisée dans **Paramètres → Clés API**, puis créez une autre demande.

**Autres messages définitifs.** `The connection was declined in the browser.` suit **Refuser**. `Canceled.` signifie que l’opération a été annulée dans la boîte de progression Lightroom. Aucun de ces résultats n’enregistre de clé utilisable.

**Erreurs temporaires.** Une erreur réseau ou serveur pendant les vérifications ne supprime pas immédiatement la demande ; elles continuent jusqu’à l’échéance. Cliquer sans cesse sur **Connect...** crée davantage de demandes actives et augmente le risque d’autoriser le mauvais code.

## Résultat attendu

Seule la nouvelle demande est autorisée et consommée. Lightroom conserve la clé émise et **Check connection** indique l’espace de travail choisi sans erreur d’expiration.

## Guides associés

- [Connecter Lightroom](/integrations/lightroom-connect-catalog)
- [Publier une galerie Lightroom](/integrations/lightroom-publish-gallery)