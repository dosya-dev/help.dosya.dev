---
{
  "articleId": "hc-share-access-event",
  "locale": "fr",
  "revision": 1,
  "title": "Examiner les détails d’un événement d’accès au partage",
  "summary": "Lisez l’heure, l’événement, l’identifiant opaque du visiteur, le pays et l’appareil d’une ligne du journal sans confondre ces données anonymes avec l’identité d’un destinataire.",
  "category": "sharing",
  "articleSlug": "share-access-event",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Vérification locale du rendu du tableau, des commentaires de réponse statistique, de l’ordre du dépôt et des tests de page : apps/web/src/pages/share-analytics.tsx ; apps/web/src/pages/share-analytics.test.tsx ; apps/api/src/pages/api/shares/[id]/analytics.ts ; apps/api/src/lib/repo/repo-d1/shares.ts. Aucun événement de production ouvert ni généré.",
  "related": [
    "hc-create-link",
    "hc-link-activity"
  ],
  "keywords": [
    "événement d’accès au partage",
    "journal d’accès du partage",
    "détails de l’appareil du visiteur",
    "partage de fichiers"
  ],
  "sourceRevision": 6,
  "sourceHash": "6d45f49fcc9e396812fff557dbd1fca3e5c229bbcca2393ccff1f143a02d526b"
}
---
Un événement d’accès correspond à une ligne du **Journal d’accès**. Les lignes ne sont pas cliquables et dosya n’a pas de volet détaillé : tous les détails disponibles figurent déjà dans le tableau.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/share-access-event-workflow-map-2026-10-14.webp" data-light-href="/screenshots/share-access-event-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/share-access-event-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/share-access-event-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/share-access-event-workflow-map-2026-10-14.webp" alt="Processus de lecture des colonnes Date, Événement, Visiteur, Pays et Appareil, avec leurs limites de confidentialité." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Examinez la ligne visible dans son contexte. Aucun volet caché ne contient d’adresse brute, d’adresse e-mail du destinataire ou de données de requête supplémentaires. <a class="workflow-map-full" href="/screenshots/share-access-event-workflow-map-2026-10-14.webp" data-light-href="/screenshots/share-access-event-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/share-access-event-workflow-map-2026-10-14-dark.webp">Agrandir la capture</a>.</figcaption></figure>

## Étapes

1. Dans l’application web, ouvrez **Partagé → Par moi**, puis le lien. Vous devez être membre et voir la cible. **view_own_shares** permet de voir votre lien ; celui d’un collègue exige **view_all_shares**.
2. Descendez jusqu’à **Journal d’accès — Ouvertures et téléchargements, du plus récent au plus ancien**. dosya renvoie les 25 événements les plus récents. Si **Événements affichés : X sur Y** a une valeur `Y` supérieure, des lignes anciennes existent, mais cet écran n’offre ni pagination ni chargement supplémentaire.
3. Choisissez **Tout**, **Ouvertures** ou **Téléchargements**. Ce filtre agit sur les lignes déjà chargées dans le navigateur. Il ne recherche pas les anciennes entrées correspondantes et ne change pas les compteurs cumulés.
4. **Date** indique l’heure enregistrée. Les événements sont classés du plus récent au plus ancien. Comparez cette valeur, pas seulement la position, à un test contrôlé ou à la chronologie d’un incident.
5. **Événement** vaut **Ouvert** ou **Téléchargé**. Les ouvertures alimentent le compte des premières ouvertures, car les visites répétées d’un même hachage sont dédupliquées. Les téléchargements ne le sont pas.
6. **Visiteur** est un repère de corrélation opaque : les huit premiers caractères d’un hachage IP non réversible, ou `unknown` s’il manque. Ni l’IP brute ni le hachage complet ne sont envoyés à la page. Ce code court n’est pas une identité.
7. **Pays** est le code de localisation à deux lettres fourni en périphérie au moment de l’événement. Survolez une valeur absente pour voir **Inconnu pour cet événement**. Une ancienne activité ou un événement non localisable peut ne pas avoir de pays : n’en devinez aucun.
8. **Appareil** est un libellé lisible tiré du user-agent enregistré. Il décrit le logiciel du navigateur ou de l’appareil, peut être inexact ou commun à plusieurs personnes et n’authentifie pas l’utilisateur.
9. Pour un lien à destinataires désignés, **Invité** fournit seulement du contexte. **Vérifié** prouve qu’une adresse e-mail a validé un code, mais ni le cookie ni la ligne d’événement ne contiennent cette adresse. Cette page ne permet pas d’attribuer une ouverture ou un téléchargement à un destinataire.
10. Si la ligne surprend, vérifiez URL, mode d’accès, mot de passe, expiration et règles de téléchargement avant de décider de révoquer. Lire ou filtrer ne change aucune donnée et n’envoie aucune notification.

<figure class="help-screenshot"><a href="/screenshots/share-activity-overview-2026-10-12.webp"><img src="/screenshots/share-activity-overview-2026-10-12.webp" alt="Tableau d’activité montrant les cinq champs de chaque ligne anonyme d’ouverture ou de téléchargement." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Le tableau donne le contexte d’activité d’un lien, dans les limites des 25 lignes récentes et de l’anonymat des visiteurs. <a href="/screenshots/share-activity-overview-2026-10-12.webp">Agrandir la capture</a>.</figcaption></figure>

## Lignes absentes ou erreurs de page

Une première ouverture contrôlée doit apparaître dans le graphique sous une minute. Actualisez ensuite et vérifiez le lien exact. À 25 lignes, un nouvel événement peut en écarter un ancien de l’affichage, mais le total historique le conserve.

Si la page affiche **Ce lien de partage est indisponible**, choisissez **Revenir aux liens partagés** et vérifiez périmètre et propriété. Les messages API exacts peuvent être **Share link not found**, **Associated resource not found**, **You don't have permission to view share links** ou **You don't have permission to view this share link**.

## Résultat attendu

Vous pouvez décrire l’heure, l’action, l’identifiant court du visiteur, la disponibilité de l’information de pays et l’appareil déduit, avec les limites d’exhaustivité et d’attribution. Sélectionner la ligne ne révèle aucun détail supplémentaire.

## Guides associés

- [Consulter les statistiques d’un lien de partage](/sharing/analytics)
- [Lire les nombres de visiteurs d’un lien](/sharing/share-read-visitors)
- [Examiner les téléchargements de fichiers](/sharing/share-review-download-events)
- [Auditer un envoi sensible](/sharing/audit-delivery)