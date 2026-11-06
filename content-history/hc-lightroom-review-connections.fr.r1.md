---
{
  "articleId": "hc-lightroom-review-connections",
  "locale": "fr",
  "revision": 1,
  "title": "Vérifier les catalogues Lightroom connectés",
  "summary": "Examinez chaque connexion de catalogue Lightroom par ordinateur, ancienneté et dernière utilisation, puis repérez les entrées obsolètes avant de révoquer la clé correspondante.",
  "category": "integrations",
  "articleSlug": "lightroom-review-connections",
  "status": "published",
  "lastReviewed": "2026-10-30",
  "verification": "Sources vérifiées localement le 14/10/2026 dans apps/web/src/pages/integrations/lightroom.tsx, apps/api/src/pages/api/me/api-keys/index.ts et apps/api/src/lib/lightroom/connect.ts. Le tableau couvrant tout le compte n’a pas été ouvert en production.",
  "related": [
    "hc-api-key",
    "hc-choose-app"
  ],
  "keywords": [
    "vérifier les connexions Lightroom",
    "configuration de Lightroom Classic",
    "aide dosya",
    "intégration au stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "d1e765aee5ed6e5d02514c59d39f5a6823dea1c30831ea15c851731e84b4cd8c"
}
---
La page web **Intégrations → Lightroom Classic** liste les identifiants de catalogue créés par la connexion du module. Ce tableau couvre tout le compte : changer l’espace de travail actif modifie le tableau des galeries dessous, pas les lignes de connexions Lightroom affichées.


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-review-connections-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-review-connections-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-review-connections-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-review-connections-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-review-connections-help-workflow-2026-10-14.webp" alt="Processus en quatre étapes : identifier l’ordinateur Lightroom, lire l’ancienneté de connexion et Dernière utilisation, puis noter la ligne exacte du catalogue obsolète." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Processus en quatre étapes : identifier l’ordinateur Lightroom, lire l’ancienneté de connexion et Dernière utilisation, puis noter la ligne exacte du catalogue obsolète. <a class="workflow-map-full" href="/screenshots/lightroom-review-connections-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-review-connections-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-review-connections-help-workflow-2026-10-14-dark.webp">Agrandir la capture</a>.</figcaption></figure>

## Étapes

1. Connectez-vous au compte dosya utilisé pour autoriser Lightroom et ouvrez **Intégrations → Lightroom Classic**.
2. Dans **Vos connexions Lightroom**, associez chaque nom **Ordinateur** à une installation Lightroom Classic que vous contrôlez encore. Le nom affiché vient du libellé de clé après `Lightroom Classic:`.
3. Lisez l’ancienneté relative de connexion sous le nom de l’ordinateur, en distinguant création de clé et utilisation du catalogue. Il s’agit de la date de création de la clé API, pas de celle du fichier catalogue.
4. Comparez **Dernière utilisation** aux publications récentes. **Jamais** signifie qu’aucune utilisation authentifiée de cette connexion n’a encore été enregistrée.
5. Si le tableau affiche **Aucun catalogue n’est encore connecté. Suivez les étapes ci-dessous pour en connecter un.**, vérifiez le compte dosya ouvert avant de lancer une autre connexion.
6. Notez la ligne exacte de l’ordinateur obsolète avant d’ouvrir son menu d’actions ; plusieurs connexions peuvent porter des noms d’appareils similaires et la révocation est immédiate.

Une nouvelle connexion Lightroom exige un membre d’espace de travail sans restriction de dossier, avec `upload_files`, `create_share_links` et `create_folders`. L’autorisation crée aussi une clé API et reste donc soumise au plafond de clés du compte.


<figure class="help-screenshot"><a href="/screenshots/lightroom-integration-overview-2026-10-13.webp"><img src="/screenshots/lightroom-integration-overview-2026-10-13.webp" alt="Référence « Vérifier les catalogues Lightroom connectés » : carte de titre de l’intégration Lightroom Classic illustrée d’un diaphragme photo." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Référence « Vérifier les catalogues Lightroom connectés » : carte de titre de l’intégration Lightroom Classic illustrée d’un diaphragme photo. <a href="/screenshots/lightroom-integration-overview-2026-10-13.webp">Agrandir la capture</a>.</figcaption></figure>

## Résultat attendu

Chaque installation Lightroom active a une ligne d’ordinateur reconnaissable avec des dates de connexion et d’utilisation plausibles. Les lignes inconnues, en doublon ou obsolètes sont repérées pour une révocation volontaire, sans confusion avec les galeries de l’espace actif.

**Impossible de charger vos connexions. Réessayez.** signifie que la demande de liste de clés a échoué, pas que tous les catalogues sont déconnectés. Rechargez la page en restant connecté et notez les noms des lignes avant toute modification.

## Guides associés

- [Créer et gérer des clés API](/developers/api-key)
- [Choisir une application dosya](/account/choose-app)