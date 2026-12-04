---
{
  "articleId": "hc-lightroom-revoke-connection",
  "locale": "fr",
  "revision": 2,
  "title": "Révoquer une connexion de catalogue Lightroom",
  "summary": "Révoquez la clé d’un catalogue Lightroom, vérifiez la déconnexion immédiate de cet ordinateur et comprenez pourquoi les galeries déjà publiées restent en ligne.",
  "category": "integrations",
  "articleSlug": "lightroom-revoke-connection",
  "status": "published",
  "lastReviewed": "2026-12-03",
  "verification": "Sources vérifiées localement le 14/10/2026 dans apps/web/src/pages/integrations/lightroom.tsx, apps/api/src/pages/api/me/api-keys/[id].ts, apps/api/src/pages/api/lightroom/connection.ts et apps/api/src/lib/lightroom/connect.ts. Le parcours « Révoquer une connexion de catalogue Lightroom » n’a pas été testé en production ; cette révision attend sa publication.",
  "related": [
    "hc-api-key",
    "hc-choose-app"
  ],
  "keywords": [
    "révoquer une connexion Lightroom",
    "configuration de Lightroom Classic",
    "aide dosya",
    "intégration au stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "1c713ec390378722bf50a4eaa7a188ff2c9c5fb976375519621bf347e31d1b97"
}
---
Révoquer une connexion Lightroom supprime la clé API créée pour cet ordinateur. Le catalogue est déconnecté immédiatement après invalidation du cache, sans révocation des liens de galerie ni retrait des fichiers déjà publiés.


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-revoke-connection-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-revoke-connection-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-revoke-connection-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-revoke-connection-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-revoke-connection-help-workflow-2026-10-14.webp" alt="Processus en quatre étapes : repérer la ligne du catalogue Lightroom, choisir Révoquer, lire l’avertissement et vérifier Connexion révoquée." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Processus en quatre étapes : repérer la ligne du catalogue Lightroom, choisir Révoquer, lire l’avertissement et vérifier Connexion révoquée. <a class="workflow-map-full" href="/screenshots/lightroom-revoke-connection-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-revoke-connection-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-revoke-connection-help-workflow-2026-10-14-dark.webp">Agrandir la capture</a>.</figcaption></figure>

## Étapes

1. Ouvrez **Intégrations → Lightroom Classic** dans le compte dosya qui a autorisé le catalogue.
2. Dans **Vos connexions Lightroom**, faites correspondre **Ordinateur**, **Connexion** et **Dernière utilisation** à l’installation qui doit cesser de publier.
3. Ouvrez le menu d’actions de cette ligne et choisissez **Révoquer**.
4. Lisez **Révoquer _ordinateur_ ?** et son avertissement : **Lightroom Classic sera déconnecté sur cet ordinateur et ne pourra plus publier. Les galeries déjà publiées restent en ligne.**
5. Confirmez la suppression une seule fois avec le bouton **Révoquer**, puis attendez **Connexion révoquée — Ce catalogue est déconnecté de dosya.** La ligne doit disparaître sans rechargement de page.
6. Sur l’ordinateur concerné, actualisez l’état sans rien modifier. Si ce catalogue doit republier, reconnectez-le via l’autorisation du navigateur. La clé révoquée ne peut pas être restaurée.

Cette action retire une clé API, pas le catalogue Lightroom, la collection, la galerie, l’URL de partage ni la photo stockée. Une reconnexion crée un nouvel identifiant et exige toujours les droits d’importation, de dossiers et de liens de partage dans l’espace de travail.


<figure class="help-screenshot"><a href="/screenshots/lightroom-integration-overview-2026-10-13.webp"><img src="/screenshots/lightroom-integration-overview-2026-10-13.webp" alt="Référence « Révoquer une connexion de catalogue Lightroom » : carte de titre de l’intégration Lightroom Classic illustrée d’un diaphragme photo." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Référence « Révoquer une connexion de catalogue Lightroom » : carte de titre de l’intégration Lightroom Classic illustrée d’un diaphragme photo. <a href="/screenshots/lightroom-integration-overview-2026-10-13.webp">Agrandir la capture</a>.</figcaption></figure>

## Résultat attendu

La ligne de connexion choisie disparaît et cette installation Lightroom ne peut plus s’authentifier. Les galeries déjà publiées restent accessibles selon l’expiration, le mot de passe et les paramètres de révocation de leurs propres liens.

**Révocation impossible** laisse la ligne en place et inclut le message serveur. Ne considérez pas l’accès comme révoqué avant la notification de réussite ou l’absence de la clé dans **Profil → Clés API**.

## Guides associés

- [Créer et gérer des clés API](/developers/api-key)
- [Choisir une application dosya](/account/choose-app)