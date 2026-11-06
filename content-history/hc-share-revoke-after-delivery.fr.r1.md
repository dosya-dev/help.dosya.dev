---
{
  "articleId": "hc-share-revoke-after-delivery",
  "locale": "fr",
  "revision": 1,
  "title": "Révoquer un lien de partage après l’envoi",
  "summary": "Consultez l’historique d’accès d’un lien envoyé, révoquez-le depuis Partagé et comprenez la coupure définitive de l’accès des destinataires et la conservation du journal d’audit.",
  "category": "sharing",
  "articleSlug": "share-revoke-after-delivery",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Sources vérifiées localement le 2026-10-14 : apps/web/src/pages/shared.tsx, apps/web/src/pages/share-analytics.tsx, apps/mobile/app/shares/[id].tsx et apps/api/src/pages/api/shares/[id]/revoke.ts. Production : aucune URL révoquée. Vérification ciblée le 2026-10-23 dans apps/api/src/pages/api/shares/[id]/revoke.ts et apps/web/src/pages/share-analytics.tsx : le dépôt valide la révocation avant la réponse de réussite, mais le client peut signaler un échec sans prouver l’absence d’écriture. Refus explicite distingué d’une réponse incertaine ; nouvelle vérification de l’URL exacte et du statut requise. Date de revue complète initiale conservée ; aucune URL active révoquée.",
  "related": [
    "hc-create-link",
    "hc-password-link"
  ],
  "keywords": [
    "révoquer un lien de partage",
    "arrêter le partage de fichiers",
    "désactiver un lien envoyé",
    "partage de fichiers"
  ],
  "sourceRevision": 6,
  "sourceHash": "4aeec7ecc6e714ddce83cdb60713c92af152190612be784bab1d7afaabcce7c3"
}
---
Révoquez un lien une fois l’envoi terminé, s’il a atteint le mauvais public ou si l’accès doit cesser avant expiration. Cette action est définitive : l’URL ne peut être réactivée, mais son historique reste accessible aux membres autorisés de l’espace de travail.

<figure class="help-screenshot"><a href="/screenshots/share-revoke-after-delivery-help-workflow-2026-10-14.webp"><img src="/screenshots/share-revoke-after-delivery-help-workflow-2026-10-14.webp" alt="Arrêt d’un lien envoyé : examen des accès, confirmation Révoquer et ancienne URL renvoyant Gone." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Examinez d’abord l’activité, puis n’utilisez la commande irréversible que sur le lien dont la mise à disposition doit cesser. <a href="/screenshots/share-revoke-after-delivery-help-workflow-2026-10-14.webp">Agrandir la capture</a>.</figcaption></figure>

## Droits et périmètre

Le créateur peut révoquer son lien avec le droit **Voir ses propres liens partagés**. Un rôle ayant **Voir tous les liens partagés** peut arrêter celui d’un collègue. Être membre de l’espace de travail ne suffit pas. Un membre limité à une sous-arborescence de dossiers ne peut gérer une cible extérieure. Une cible masquée peut apparaître comme **Share link not found** pour ne pas révéler son existence.

La révocation est disponible dans la liste web **Partagé**, les statistiques web du lien et son détail mobile. Les deux confirmations web utilisent **Révoquer** ou **Révoquer le lien**. Le mobile demande **Révoquer ce lien ?**.

## Étapes

1. Ouvrez **Partagé** et repérez l’URL envoyée avec **Par moi**, les filtres de statut et le nom du fichier.
2. Ouvrez la ligne pour consulter les statistiques et décider si l’envoi est terminé. Examinez **Journal d’accès**, **Ouvertures** et **Téléchargements**. Le journal affiche les événements récents en premier.
3. Confirmez le nom et le statut du lien. Ne révoquez pas un autre envoi actif au nom similaire.
4. Dans la liste web, choisissez **Révoquer le lien de partage** sur la ligne ; dans les statistiques, **Révoquer le lien** ; dans le détail mobile, **Révoquer**.
5. Lisez l’avertissement : tous les détenteurs perdent l’accès immédiatement et l’action est définitive.
6. Confirmez **Révoquer**, puis attendez **Lien révoqué — Le lien de partage ne fonctionne plus.** sur le web ou **Révoqué** sur mobile.
7. Ouvrez l’ancienne URL dans une fenêtre déconnectée. La route destinataire renvoie désormais `410 Gone`. Un lien créé plus tard aura une autre adresse.

<figure class="help-screenshot"><a href="/screenshots/share-links-overview-2026-10-13.webp"><img src="/screenshots/share-links-overview-2026-10-13.webp" alt="Vue Partagé de dosya, statuts actifs et révoqués et commande de révocation d’un lien envoyé sur sa ligne." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Vérifiez ensemble le statut et le nom de la cible avant d’utiliser l’action destructive de la ligne. <a href="/screenshots/share-links-overview-2026-10-13.webp">Agrandir la capture</a>.</figcaption></figure>

## Après révocation

Le destinataire perd aussitôt l’accès aux aperçus et aux téléchargements, même s’il restait du temps ou des téléchargements. Les statistiques restent visibles, le graphique peut marquer la date de révocation et le journal d’accès est conservé. Révoquer préserve ainsi les preuves après l’envoi au lieu de les supprimer.

**Already revoked** avec le statut 409 signifie qu’une autre session a déjà agi. **You don't have permission to revoke this share link** indique l’absence du droit sur ses propres liens ou tous les liens. **Associated resource not found** indique que la cible nécessaire à l’autorisation a été supprimée. Un refus explicite du serveur laisse le lien inchangé par cette requête. Si la réponse est perdue ou incertaine, la révocation peut déjà être faite : ouvrez l’URL exacte en nouvelle fenêtre déconnectée et actualisez son statut dans Partagé avant de réessayer.

## Résultat attendu

La ligne Partagé indique **Révoqué**, l’ancienne URL répond `410 Gone`, et les ouvertures et téléchargements passés restent consultables par les membres encore autorisés à voir les statistiques du lien.

## Guides associés

- [Créer un lien de partage](/sharing/create-link)
- [Ajouter un mot de passe](/sharing/password-link)