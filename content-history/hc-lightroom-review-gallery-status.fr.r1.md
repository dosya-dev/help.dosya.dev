---
{
  "articleId": "hc-lightroom-review-gallery-status",
  "locale": "fr",
  "revision": 1,
  "title": "Vérifier l’état d’une galerie Lightroom dans dosya",
  "summary": "Consultez la ligne de galerie de l’espace actif : photos, clients, sélections et état du lien. Ouvrez ensuite le lien pour vérifier la collection publiée.",
  "category": "integrations",
  "articleSlug": "lightroom-review-gallery-status",
  "status": "published",
  "lastReviewed": "2026-10-30",
  "verification": "Sources vérifiées localement le 14/10/2026 dans apps/web/src/pages/integrations/lightroom.tsx, apps/api/src/pages/api/galleries/index.ts, apps/api/src/lib/galleries/store.ts, apps/api/src/lib/galleries/limits.ts et apps/api/src/lib/galleries/access.ts. Aucune donnée de galerie de production demandée.",
  "related": [
    "hc-lightroom-publish-gallery",
    "hc-lightroom-edit-gallery-options"
  ],
  "keywords": [
    "vérifier l’état d’une galerie Lightroom",
    "cycle de vie des galeries Lightroom",
    "aide dosya",
    "intégration au stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "d16d27b08133cfb73b042ff76a4ddfd7e54b3e5f84d039436064527cb9669ddd"
}
---
Le tableau **Galeries** dans **Intégrations → Lightroom Classic** concerne l’espace de travail dosya actif. Cette vue d’état est en lecture seule ; la publication et les modifications de galerie restent dans Lightroom Classic.


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-review-gallery-status-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-review-gallery-status-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-review-gallery-status-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-review-gallery-status-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-review-gallery-status-help-workflow-2026-10-14.webp" alt="Processus en quatre étapes : choisir l’espace de travail actif, vérifier le nombre de photos, interpréter l’état du lien et tester la galerie sans session connectée." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Processus en quatre étapes : choisir l’espace de travail actif, vérifier le nombre de photos, interpréter l’état du lien et tester la galerie sans session connectée. <a class="workflow-map-full" href="/screenshots/lightroom-review-gallery-status-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-review-gallery-status-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-review-gallery-status-help-workflow-2026-10-14-dark.webp">Agrandir la capture</a>.</figcaption></figure>

## Étapes

1. Dans dosya, passez à l’espace de travail qui a reçu la collection publiée, puis ouvrez **Intégrations → Lightroom Classic**.
2. Repérez le titre de la galerie et lisez le nombre de photos en dessous. Le serveur accepte jusqu’à 10 000 éléments enregistrés par galerie.
3. Consultez la colonne **Clients**. Si les favoris sont activés, elle indique les totaux des clients nommés et des sélections ; sinon, elle affiche **Sélections désactivées**.
4. Interprétez exactement **Lien** : **En ligne**, **Protection par mot de passe**, **Lien expiré**, **Lien révoqué** ou **Lien supprimé**. Un lien révoqué ou expiré ne fonctionne pas simplement parce que son URL reste enregistrée.
5. Utilisez **Copier** seulement si un lien existe, ou choisissez l’icône d’ouverture. Si l’accès au presse-papiers échoue, dosya affiche **Impossible de copier le lien** et invite à copier depuis la barre d’adresse.
6. Ouvrez le lien dans un navigateur sans session connectée et comparez son titre et ses photos visibles à la collection Lightroom voulue avant de l’envoyer à un client.

La page charge les galeries via l’API, des plus récentes aux plus anciennes, sur 20 pages maximum dans l’interface actuelle. Une page serveur contient 50 lignes par défaut, 100 au plus. La galerie d’un autre membre n’est visible que si votre rôle peut voir tous les partages et si son dossier est dans votre périmètre autorisé.


<figure class="help-screenshot"><a href="/screenshots/lightroom-integration-overview-2026-10-13.webp"><img src="/screenshots/lightroom-integration-overview-2026-10-13.webp" alt="Référence « Vérifier l’état d’une galerie Lightroom dans dosya » : carte de titre de l’intégration Lightroom Classic illustrée d’un diaphragme photo." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Référence « Vérifier l’état d’une galerie Lightroom dans dosya » : carte de titre de l’intégration Lightroom Classic illustrée d’un diaphragme photo. <a href="/screenshots/lightroom-integration-overview-2026-10-13.webp">Agrandir la capture</a>.</figcaption></figure>

## Résultat attendu

La ligne de l’espace de travail actif affiche le titre voulu, le nombre de photos enregistrées, les clients, les sélections et l’état actuel du lien. La galerie publique ouverte correspond à la collection publiée, pas à une autre ligne de nom similaire.

Si la carte affiche **Aucune galerie pour le moment. Publiez une collection depuis Lightroom Classic pour la voir ici.**, vérifiez l’espace de travail et le compte. **Impossible de charger vos galeries. Réessayez.** signale un échec de récupération, pas une galerie vide.

## Guides associés

- [Publier une galerie](/integrations/lightroom-publish-gallery)
- [Modifier les options de galerie](/integrations/lightroom-edit-gallery-options)