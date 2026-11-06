---
{
  "articleId": "hc-lightroom-collect-client-favourites",
  "locale": "fr",
  "revision": 1,
  "title": "Recueillir les favoris client dans une galerie Lightroom",
  "summary": "Testez le parcours client : identification, favoris, notes et envoi, puis vérifiez que Lightroom récupère la sélection enregistrée et son état.",
  "category": "integrations",
  "articleSlug": "lightroom-collect-client-favourites",
  "status": "published",
  "lastReviewed": "2026-10-30",
  "verification": "Vérifié dans apps/api/src/pages/api/galleries/[id]/selections.ts, apps/api/src/pages/api/share/[token]/gallery/clients.ts, apps/api/src/pages/api/share/[token]/gallery/selections.ts, apps/api/src/pages/api/share/[token]/gallery/submit.ts, apps/api/src/lib/galleries/limits.ts, apps/lightroom/dosya.lrdevplugin/DosyaSelections.lua, apps/lightroom/dosya.lrdevplugin/DosyaMenu.lua le 14/10/2026. Aucun comportement en production testé ; cette révision attend sa publication.",
  "related": [
    "hc-lightroom-enable-client-favourites",
    "hc-lightroom-publish-gallery"
  ],
  "keywords": [
    "recueillir les favoris client Lightroom",
    "sélections client Lightroom",
    "aide dosya",
    "intégration au stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "c74cd0874b3dd2992f680c5f73a60f23ee7e5314f8c20075e00568bb1b7cd6f1"
}
---
Une galerie dosya enregistre les favoris de chaque client identifié si **Let clients pick favourites** est activé. Utilisez une identité de test reconnaissable ensuite ; Lightroom importe les noms des clients, leurs choix actuels, l’état d’envoi et les notes sans modifier les photos originales du catalogue.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-collect-client-favourites-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-collect-client-favourites-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-collect-client-favourites-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-collect-client-favourites-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-collect-client-favourites-help-workflow-2026-10-14.webp" alt="Processus de collecte des favoris client Lightroom : ouvrez la galerie publiée en privé et suivez le parcours d’accès du destinataire. Choisissez des photos connues comme favoris et ajoutez une courte note si cette option est proposée. Synchronisez les sélections depuis dosya pour la bonne collection publiée. Ouvrez la collection par client et comparez-la aux favoris de test." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Le schéma va de « Ouvrez la galerie publiée en privé et suivez le parcours d’accès du destinataire » à « Ouvrez la collection par client et comparez-la aux favoris de test ». <a class="workflow-map-full" href="/screenshots/lightroom-collect-client-favourites-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-collect-client-favourites-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-collect-client-favourites-help-workflow-2026-10-14-dark.webp">Agrandir la capture</a>.</figcaption></figure>

## Étapes

1. Publiez une galerie avec **Let clients pick favourites** activé, puis ouvrez son lien client dans un navigateur sans session connectée ou en navigation privée pour tester le parcours destinataire.
2. Saisissez un nom client distinctif et les informations d’identité demandées. Si le lien impose aussi un mot de passe ou un contrôle des destinataires, passez ce contrôle avant de sélectionner des photos.
3. Marquez un petit ensemble connu de photos comme favoris. Ajoutez une courte note si la galerie le permet ; Lightroom affiche les notes récupérées, limitées à 500 unités UTF-16, plus des points de suspension en cas de troncature.
4. Utilisez la commande d’envoi de la galerie quand les choix sont définitifs. Les sélections envoyées passent à `submitted` ; les autres restent `in progress` et sont aussi récupérables.
5. Revenez dans Lightroom Classic, sélectionnez la collection publiée dosya correspondante et choisissez **Library > Plug-in Extras > Sync client selections from dosya**.
6. Lisez le bilan **Client selections synced**, puis ouvrez la collection du client dans **dosya client selections** et comparez ses photos aux favoris exacts du test.

**Limites de visiteurs.** Une galerie accepte au plus 200 clients nommés pour les sélections. L’inscription suivante reçoit `This gallery has reached its limit of people picking favourites. Ask the photographer for help.` dosya ne permet pas de supprimer un client de galerie : publiez une nouvelle galerie si d’autres identités doivent s’inscrire après la limite de 200.

**Côté client.** Le visiteur conserve la galerie et ses règles d’accès ; la synchronisation ne l’avertit pas et ne verrouille pas ses choix. Une modification ultérieure des choix du client remplace le contenu de sa collection à la synchronisation suivante.

**En cas d’échec.** Si une galerie est illisible, le bilan indique le nombre de galeries en échec et la première erreur serveur. Une erreur d’authentification ou de connexion qui arrête le lot empêche l’écriture dans le catalogue ; résolvez-la avant de considérer Lightroom à jour.

## Résultat attendu

L’identité de test figure dans le bilan de synchronisation, sa collection Lightroom contient les photos choisies et les métadonnées distinguent une sélection envoyée d’un travail encore en cours.

## Guides associés

- [Activer les favoris client](/integrations/lightroom-enable-client-favourites)
- [Publier une galerie Lightroom](/integrations/lightroom-publish-gallery)