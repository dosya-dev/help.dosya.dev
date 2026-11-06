---
{
  "articleId": "hc-share-analytics",
  "locale": "fr",
  "revision": 1,
  "title": "Consulter les statistiques d’un lien de partage",
  "summary": "Interprétez les premières ouvertures, les téléchargements, les visiteurs, la vérification des destinataires et les 25 derniers événements d’accès d’un lien de partage dosya.",
  "category": "sharing",
  "articleSlug": "analytics",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Vérification dans les sources et tests locaux : liste des partages, page de statistiques, route, requête du dépôt, analyseur user-agent et compteur de téléchargements : apps/web/src/pages/shared.tsx ; apps/web/src/pages/share-analytics.tsx ; apps/api/src/pages/api/shares/[id]/analytics.ts ; apps/api/src/lib/repo/repo-d1/shares.ts ; apps/api/src/lib/repo/contract/shares.contract.unit.test.ts. Statistiques de production non consultées.",
  "related": [
    "hc-link-activity",
    "hc-share-delivery-audit",
    "hc-revoke-link"
  ],
  "keywords": [
    "statistiques de partage",
    "vues du lien",
    "statistiques de téléchargement",
    "partage de fichiers"
  ],
  "sourceRevision": 6,
  "sourceHash": "d75f0245f3b5f66d939555d840c5d2548a1956feadfeac3a3409e469695e1e21"
}
---
Les statistiques enregistrent l’activité d’un partage par navigateur. Elles montrent audience et horaires, sans identifier la personne derrière une visite publique ni prouver quel destinataire vérifié a produit un événement.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/analytics-workflow-map-2026-10-14.webp" data-light-href="/screenshots/analytics-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/analytics-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/analytics-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/analytics-workflow-map-2026-10-14.webp" alt="Processus de lecture des statistiques depuis Par moi : audience, période, journal, contrôles, vérification des destinataires et visiteurs." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Lisez la configuration et les données de toute la durée du lien avant d’interpréter la période choisie ou d’agir sur une ligne suspecte. <a class="workflow-map-full" href="/screenshots/analytics-workflow-map-2026-10-14.webp" data-light-href="/screenshots/analytics-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/analytics-workflow-map-2026-10-14-dark.webp">Agrandir la capture</a>.</figcaption></figure>

## Étapes

1. Dans l’application web dosya, ouvrez **Partagé**, puis **Par moi**. Recherchez avec **Filtrer par nom ou personne…** et filtrez par **Tout**, **Actif**, **Expire bientôt**, **Expiré** ou **Révoqué**. La cellule **Vues** affiche les vues depuis la création, puis les téléchargements cumulés en dessous. Notez-les si besoin avant d’ouvrir la ligne : la route de détail `/shared/{link_id}` ne reprend pas ces compteurs.
2. Vérifiez nom d’affichage, taille, région, auteur du partage et ancienneté dans l’en-tête. Le statut devient **Expire bientôt** à moins de trois jours de l’échéance, **Expiré** après expiration et **Révoqué** après révocation définitive. La bande d’URL indique **Accessible à toute personne disposant de l’URL**, **Accès limité aux adresses invitées : N** ou **Ce lien ne fonctionne plus**.
3. Lisez le bilan d’audience. Pour une URL publique, dosya compte les visiteurs distincts par hachage IP non réversible et précise que leur identité est inconnue. Les visites d’un même hachage sont dédupliquées sans limite de temps. Pour une URL restreinte, le titre compte les adresses invitées ayant prouvé l’accès à leur boîte par code unique avant réception des octets du fichier.
4. Dans **Accès au fil du temps**, choisissez **7 j**, **30 j** ou **90 j**. La période par défaut est de 30 jours. **Premières ouvertures** compte la première ouverture observée par adresse hachée ; **Téléchargements**, chaque téléchargement enregistré sans déduplication. Ce choix ne change que le graphique. Le bilan d’audience, les visiteurs et le total du journal restent inchangés. Les compteurs cumulés restent dans **Partagé**.
5. Interprétez précisément un graphique vide. Sans activité enregistrée, il affiche **Aucune activité enregistrée pour le moment** et **Aucune donnée à afficher pour le moment. La première ouverture apparaîtra ici dans un délai d’une minute.** Si l’activité est hors période, il affiche **Aucune ouverture sur la période récente (N j). Essayez une période plus longue.**
6. Examinez **Journal d’accès — Ouvertures et téléchargements, du plus récent au plus ancien**. La route charge au plus 25 lignes à la fois et la page n’offre pas de commande pour en charger davantage. **Tout**, **Ouvertures** et **Téléchargements** filtrent localement les lignes chargées. **Événements affichés : X sur Y** compare les lignes affichées au total historique.
7. Lisez **Date**, **Événement**, **Visiteur**, **Pays** et **Appareil** sur chaque ligne. **Visiteur** contient les huit premiers caractères d’un hachage IP ou `unknown`. Ni le hachage complet ni l’adresse brute ne parviennent au navigateur. Le pays est le code à deux lettres fourni en périphérie ; une valeur absente a l’infobulle **Inconnu pour cet événement**. Appareil et navigateur proviennent du user-agent enregistré.
8. Vérifiez à droite la fin ou l’expiration, le mode d’accès, le mot de passe et **Téléchargements**. Le statut est **Autorisé** ou **Lecture seule**. Ce volet n’affiche ni limite maximale, ni téléchargements restants, ni total cumulé des téléchargements.
9. Pour un lien restreint, **Invité** indique **Vérifié** ou **Pas encore ouvert** pour chaque adresse. « Vérifié » enregistre le premier code accepté, pas chaque ouverture. dosya ne peut relier une ligne d’accès à cette adresse e-mail, même si seuls des destinataires désignés sont autorisés.
10. Consultez **Qui a accédé au lien** pour la répartition des appareils et navigateurs des visiteurs distincts. Le calcul est plafonné à 5 000 visiteurs. Les pays proviennent des dernières lignes d’accès chargées ; les événements plus anciens ou sans localisation sont regroupés comme inconnus. Ce n’est pas un rapport géographique sur toute la durée du lien.

<figure class="help-screenshot"><a href="/screenshots/share-activity-overview-2026-10-12.webp"><img src="/screenshots/share-activity-overview-2026-10-12.webp" alt="Statistiques d’un lien : statut, chronologie, journal anonyme, contrôles, destinataires invités et visiteurs." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>La page associe données historiques et chronologie limitée à une période. Libellés et limites déterminent les conclusions permises par chaque volet. <a href="/screenshots/share-activity-overview-2026-10-12.webp">Agrandir la capture</a>.</figcaption></figure>

## Accès et erreurs

Aucun forfait spécifique n’est requis pour les statistiques. Vous devez être membre de l’espace de travail avec un périmètre de dossiers incluant la cible. Le droit **view_own_shares** permet de consulter ses propres liens ; **view_all_shares** est requis pour ceux d’un collègue. Les cibles masquées répondent comme absentes pour cacher leur existence.

En cas de chargement impossible, la page affiche **Ce lien de partage est indisponible**, puis le détail API ou **Ce lien a peut-être été supprimé ou vous n’avez pas l’autorisation nécessaire pour le consulter.** Choisissez **Revenir aux liens partagés** et rouvrez la ligne. Les réponses serveur incluent **Share link not found**, **Associated resource not found**, **Not a member**, **You don't have permission to view share links** ou **You don't have permission to view this share link**. Seules les périodes 7, 30 et 90 sont valides. Toute autre valeur est refusée avec **range must be one of 7, 30, 90**.

## Réagissez à une activité inattendue

Interprétez les horaires en tenant compte du public et des règles prévus. Pour couper l’accès, choisissez **Révoquer**, lisez **Révoquer ce lien** et confirmez en sachant que l’accès cesse aussitôt, que le journal reste conservé et que l’action est définitive. La révocation ne supprime pas les copies déjà téléchargées.

## Résultat attendu

Vous distinguez les chiffres cumulés de ceux de la période choisie, les événements des vérifications des destinataires et les données échantillonnées. Consulter les statistiques ne modifie aucun lien et n’envoie aucune notification.

## Guides associés

- [Examiner un événement d’accès](/sharing/share-access-event)
- [Lire les nombres de visiteurs](/sharing/share-read-visitors)
- [Comprendre les limites d’export des statistiques](/sharing/export-analytics)
- [Auditer un envoi sensible](/sharing/audit-delivery)
- [Révoquer un lien de partage](/sharing/revoke-link)