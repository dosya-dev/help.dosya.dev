---
{
  "articleId": "hc-share-match-recipient-activity",
  "locale": "fr",
  "revision": 1,
  "title": "Rapprocher un destinataire de l’activité d’un partage",
  "summary": "Utilisez correctement la vérification des destinataires et le journal anonyme, sans attribuer une ouverture ou un téléchargement à une personne nommée sans preuve.",
  "category": "sharing",
  "articleSlug": "share-match-recipient-activity",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Sources vérifiées localement le 2026-10-14 : apps/web/src/pages/share-analytics.tsx, apps/api/src/pages/api/shares/[id]/analytics.ts et apps/api/src/lib/repo/repo-d1/shares.unit.test.ts. Production : aucune activité destinataire générée.",
  "related": [
    "hc-share-analytics",
    "hc-link-activity"
  ],
  "keywords": [
    "activité des destinataires d’un partage",
    "journal d’accès au lien de fichier",
    "statistiques de vérification des destinataires",
    "confidentialité du partage"
  ],
  "sourceRevision": 5,
  "sourceHash": "8a88cdddc0413e10b2db6fc0c55d5f956dde8042e329a6259610ce4b01b267db"
}
---
dosya montre les adresses invitées ayant validé leur vérification et, séparément, les événements anonymes du lien. Il ne peut prouver qu’une ligne **Ouvert** ou **Téléchargé** appartient à un destinataire nommé. Lisez les deux volets sans relier des faits que le produit ne stocke pas.

<figure class="help-screenshot"><a href="/screenshots/share-match-recipient-activity-help-workflow-2026-10-14.webp"><img src="/screenshots/share-match-recipient-activity-help-workflow-2026-10-14.webp" alt="Processus de lecture séparant vérification de destinataires nommés et lignes anonymes d’ouverture ou de téléchargement." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Vérifiez dans Invité qui a prouvé l’accès à sa boîte e-mail, puis lisez le Journal d’accès comme une activité anonyme, sans preuve d’identité. <a href="/screenshots/share-match-recipient-activity-help-workflow-2026-10-14.webp">Agrandir la capture</a>.</figcaption></figure>

## Sens des données

Pour un lien restreint, **Invité** marque chaque adresse e-mail **Vérifié** ou **Pas encore ouvert**. L’horodatage est écrit quand son code à usage unique est accepté. Il prouve l’accès à la boîte et au contrôle du partage, sans dater chaque ouverture ultérieure.

Le **Journal d’accès** stocke l’heure, **Ouvert** ou **Téléchargé**, le préfixe de huit caractères de l’adresse réseau hachée, le pays fourni en périphérie et l’appareil déduit. Aucune colonne ne contient l’adresse e-mail du destinataire. Le cookie d’autorisation destinataire de 30 minutes ne nomme pas non plus l’adresse vérifiée dans un événement. Même pour un lien restreint, les lignes restent sans attribution.

Un lien public n’a aucune liste d’invités. Toute personne ayant l’URL peut l’utiliser et le bilan indique à juste titre que le propriétaire ignore qui sont ces personnes.

## Étapes

1. Ouvrez **Partagé**, choisissez le lien concerné et consultez ses statistiques.
2. Vérifiez si **Accès** indique **Personnes invitées : N** ou **Toute personne disposant du lien**. Seul le premier mode fournit des vérifications nominatives.
3. Pour un lien restreint, consultez **Invité**. Notez seulement si chaque adresse est **Vérifié** ou **Pas encore ouvert**.
4. Lisez le nombre d’invités vérifiés dans le bilan. Ce n’est pas le total des visites.
5. Choisissez **7 j**, **30 j** ou **90 j** pour examiner premières ouvertures et téléchargements sur cette période.
6. Dans **Journal d’accès**, filtrez par **Tout**, **Ouvertures** ou **Téléchargements**. L’identifiant opaque du visiteur, le pays et l’appareil donnent du contexte.
7. Si un destinataire demande si son téléchargement a réussi, utilisez sa propre confirmation ou un lien contrôlé distinct. Ne lui attribuez pas une ligne anonyme d’après l’heure, le lieu ou l’appareil seuls.

<figure class="help-screenshot"><a href="/screenshots/share-activity-overview-2026-10-12.webp"><img src="/screenshots/share-activity-overview-2026-10-12.webp" alt="Statistiques dosya avec le volet Invité à côté du Journal d’accès anonyme des ouvertures et téléchargements." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Le volet latéral indique qui a été vérifié. Le tableau indique l’action, son heure et l’identifiant opaque du visiteur. <a href="/screenshots/share-activity-overview-2026-10-12.webp">Agrandir la capture</a>.</figcaption></figure>

## Limites du comptage et de la confidentialité

Les ouvertures sont dédupliquées par hachage d’adresse : le graphique compte les premières ouvertures, pas les visites répétées. Les téléchargements ne le sont pas. Les répartitions sont calculées sur au plus 5 000 visiteurs et affichent **Comptage sur les 5 000 premiers visiteurs.** en cas de troncature. L’API du journal renvoie 25 lignes à la fois. L’écran précise le nombre affiché sur le total.

Le pays peut être `-` si l’événement n’a pu être localisé ou précède la collecte des pays. Navigateur et appareil sont déduits du user-agent enregistré. Aucun champ n’est assez fiable pour transformer l’identifiant anonyme en identité.

La page exige **Voir ses propres liens partagés** pour votre propre lien ou **Voir tous les liens partagés** pour celui d’un autre membre, plus les droits sur l’espace de travail et la cible. Une cible masquée répond comme un lien inconnu.

## Résultat attendu

La revue distingue invités vérifiés et événements anonymes. Les rapports peuvent nommer les adresses e-mail vérifiées et décrire l’usage du lien, sans attribuer une ouverture ou un téléchargement précis à une personne.

## Guides associés

- [Consulter les statistiques de partage](/sharing/analytics)
- [Consulter l’activité du lien](/sharing/link-activity)