---
{
  "articleId": "hc-share-read-visitors",
  "locale": "fr",
  "revision": 1,
  "title": "Lire les nombres de visiteurs d’un lien de partage",
  "summary": "Distinguez le nombre cumulé de visiteurs identifiés par hachage, les destinataires vérifiés et les premières ouvertures sur 7, 30 ou 90 jours pour mesurer l’audience d’un fichier partagé.",
  "category": "sharing",
  "articleSlug": "share-read-visitors",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Vérification locale des calculs d’audience, chronologie, visiteurs et destinataires, et des contrats de statistiques : apps/web/src/pages/share-analytics.tsx ; apps/api/src/pages/api/shares/[id]/analytics.ts ; apps/api/src/lib/repo/repo-d1/shares.ts ; apps/api/src/lib/repo/contract/shares.contract.unit.test.ts. Aucun nombre de visiteurs de production consulté.",
  "related": [
    "hc-share-analytics",
    "hc-link-activity"
  ],
  "keywords": [
    "lire les visiteurs d’un partage",
    "visiteurs uniques du partage",
    "destinataires vérifiés",
    "partage de fichiers"
  ],
  "sourceRevision": 5,
  "sourceHash": "ca7e12017977c324bfdde539aa7b754214b6371e35f9da7a3bc8b00355c783fa"
}
---
dosya mesure l’audience de trois façons : visiteurs publics distincts cumulés, adresses invitées vérifiées et premières ouvertures sur la période choisie. Ces mesures répondent à des questions différentes. Ne les additionnez pas.

<figure class="help-screenshot"><a href="/screenshots/share-read-visitors-help-workflow-2026-10-14.webp"><img src="/screenshots/share-read-visitors-help-workflow-2026-10-14.webp" alt="Processus de lecture distinguant visiteurs publics identifiés par hachage, destinataires restreints vérifiés et premières ouvertures sur une période." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Identifiez le mode d’accès avant de choisir visiteurs cumulés, destinataires vérifiés ou premières ouvertures sur une période. <a href="/screenshots/share-read-visitors-help-workflow-2026-10-14.webp">Agrandir la capture</a>.</figcaption></figure>

## Étapes

1. Ouvrez **Partagé → Par moi** dans le navigateur, puis le lien. Vérifiez nom d’affichage et URL pour ne pas confondre avec un autre lien vers le même fichier.
2. Lisez la bande d’URL. **Accessible à toute personne disposant de l’URL** indique un partage public ; **Accès limité aux adresses invitées : N**, un partage à destinataires désignés. Un lien désactivé indique **Ce lien ne fonctionne plus**, mais ses données antérieures restent disponibles.
3. Pour un lien public, le bilan d’audience donne les visiteurs distincts cumulés. dosya déduplique sans limite de temps par hachage IP non réversible : revenir avec le même hachage n’ajoute pas une personne. Un réseau commun peut regrouper plusieurs personnes, un changement de réseau peut faire compter une même personne plusieurs fois. Le nombre mesure l’audience, pas l’identité.
4. Pour un lien restreint, consultez le bilan des destinataires vérifiés et **Invité**. **Vérifié** signifie que l’adresse e-mail a validé son code avant réception des octets ; **Pas encore ouvert**, qu’aucune heure de vérification n’est enregistrée. Cet état historique n’identifie pas l’auteur d’un événement ultérieur.
5. Choisissez **7 j**, **30 j** ou **90 j** dans **Accès au fil du temps**. La période par défaut est de 30 jours. **Premières ouvertures** compte la première ouverture de chaque hachage distinct enregistré si elle tombe dans cette période. Ce choix ne recalcule ni audience, ni total de destinataires vérifiés, ni total du journal, ni répartition des visiteurs.
6. Lisez **Téléchargements** séparément. Chaque téléchargement enregistré compte dans la période, sans déduplication des premières ouvertures. Pour le total depuis la création, revenez à la ligne **Partagé → Par moi** : le détail statistique ne l’affiche pas.
7. Consultez **Qui a accédé au lien** pour les appareils et navigateurs des visiteurs distincts. Le serveur lit au plus 5 000 lignes de visiteurs. En cas de troncature, la page indique **Comptage sur les 5 000 premiers visiteurs.**
8. Les pays reflètent les événements d’accès chargés, pas tous les visiteurs. Ce tableau utilise au plus les 25 événements récents et regroupe les pays absents comme inconnus.
9. Notez la mesure et sa portée, par exemple « 12 visiteurs identifiés par hachage depuis la création », « 4 adresses vérifiées sur 7 invitées » ou « 8 premières ouvertures sur les 30 derniers jours ». Ajoutez identifiant du lien et heure du relevé.

<figure class="help-screenshot"><a href="/screenshots/share-activity-overview-2026-10-12.webp"><img src="/screenshots/share-activity-overview-2026-10-12.webp" alt="Vue des statistiques montrant les règles de comptage distinctes de l’audience, des périodes, de la vérification et des visiteurs." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Un bilan d’audience exact précise le mode du lien, la période et la règle de déduplication du volet concerné. <a href="/screenshots/share-activity-overview-2026-10-12.webp">Agrandir la capture</a>.</figcaption></figure>

## États vides ou indisponibles

Sans trafic, le graphique affiche **Aucune activité enregistrée pour le moment** et annonce la première ouverture sous une minute. Si toutes les ouvertures précèdent la période, il indique **Aucune ouverture sur la période récente (N j). Essayez une période plus longue.** Élargissez la période avant de conclure à l’absence de visites.

L’accès dépend du périmètre de l’espace de travail, sans forfait statistique distinct. Il faut **view_own_shares** pour votre lien, **view_all_shares** pour celui d’autrui. Une cible masquée, supprimée ou hors périmètre peut apparaître comme **Ce lien de partage est indisponible**.

## Résultat attendu

Le bilan nomme la bonne mesure, cumulée ou limitée à une période, sans identifier une personne à partir d’un hachage, d’un appareil ou d’un événement. Consulter ces chiffres ne contacte aucun destinataire et ne modifie pas le lien.

## Guides associés

- [Consulter les statistiques d’un lien de partage](/sharing/analytics)
- [Examiner un événement d’accès](/sharing/share-access-event)
- [Examiner les téléchargements de fichiers](/sharing/share-review-download-events)