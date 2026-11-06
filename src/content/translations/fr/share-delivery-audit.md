---
{
  "articleId": "hc-share-delivery-audit",
  "locale": "fr",
  "revision": 1,
  "title": "Auditer un envoi de fichier sensible",
  "summary": "Vérifiez l’audience, le mot de passe, l’expiration, les téléchargements, la vérification des destinataires, les événements et la révocation finale d’un partage sensible.",
  "category": "sharing",
  "articleSlug": "audit-delivery",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Vérification locale de la liste, des statistiques, de la route de révocation, de la résolution publique et des tests de droits : apps/web/src/pages/shared.tsx ; apps/web/src/pages/share-analytics.tsx ; apps/api/src/pages/api/shares/[id]/analytics.ts ; apps/api/src/pages/api/shares/[id]/revoke.ts ; apps/api/src/lib/repo/contract/shares.contract.unit.test.ts. Aucun envoi actif de production modifié.",
  "related": [
    "hc-link-activity",
    "hc-named-recipients",
    "hc-revoke-link"
  ],
  "keywords": [
    "audit d’envoi",
    "partage sensible",
    "revue des accès au lien",
    "partage de fichiers"
  ],
  "sourceRevision": 6,
  "sourceHash": "52e2003fe93a1694655f05e863ad6fe436bb1ddda30fdcfe0ddf07f923870e5b"
}
---
L’audit relie les contrôles actuels d’un lien aux preuves conservées par dosya. Il peut montrer qu’une adresse a été vérifiée pour un partage restreint et que des ouvertures ou téléchargements ont eu lieu, sans identifier l’utilisateur de l’appareil ni récupérer une copie téléchargée.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/audit-delivery-workflow-map-2026-10-14.webp" data-light-href="/screenshots/audit-delivery-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/audit-delivery-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/audit-delivery-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/audit-delivery-workflow-map-2026-10-14.webp" alt="Processus d’audit d’envoi sensible : identité du lien, destinataires, contrôles de sécurité, limites des événements et révocation définitive." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Ancrez la revue sur un lien, distinguez configuration et événements observés, puis coupez l’accès seulement si les preuves et la décision métier le justifient. <a class="workflow-map-full" href="/screenshots/audit-delivery-workflow-map-2026-10-14.webp" data-light-href="/screenshots/audit-delivery-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/audit-delivery-workflow-map-2026-10-14-dark.webp">Agrandir la capture</a>.</figcaption></figure>

## Étapes

1. Ouvrez **Partagé → Par moi** dans le navigateur et repérez l’envoi exact par nom, région, expiration et statut. Notez vues et téléchargements cumulés dans **Vues**. En cas de noms proches, gardez la route `/shared/{link_id}` ou l’URL affichée comme référence d’audit.
2. Ouvrez la ligne et vérifiez élément, créateur et ancienneté dans l’en-tête. Le lien est-il **Accessible à toute personne disposant de l’URL** ou **Accès limité aux adresses invitées : N** ? Un lien public n’identifie pas son audience, même avec un mot de passe transmis séparément.
3. Lisez **Paramètres du lien**. Notez fin ou expiration, état **Mot de passe**, mode **Accès** et valeur **Téléchargements**. **Lecture seule** retire le téléchargement de l’interface du destinataire ; **Autorisé** l’autorise. Les statistiques n’affichent ni plafond, ni téléchargements restants, ni total historique relevé dans **Partagé**.
4. Pour un partage restreint, comparez **Invité** aux adresses approuvées. **Vérifié** indique que l’adresse a validé son code à usage unique au moins une fois avant de recevoir des octets. **Pas encore ouvert** indique l’absence de vérification enregistrée, sans garantir réception ni lecture de l’invitation.
5. Réglez **Accès au fil du temps** sur **7 j**, **30 j** ou **90 j**. Le graphique présente premières ouvertures et téléchargements quotidiens de la période. Il ne remplace pas les totaux historiques de **Partagé** : les premières ouvertures sont dédupliquées et la période ne filtre pas les autres volets.
6. Examinez **Journal d’accès**. Il renvoie au plus 25 lignes, récentes en premier. **Événements affichés : X sur Y** signale les preuves anciennes hors écran. Pour vos notes privées, relevez heure, événement **Ouvert** ou **Téléchargé**, identifiant opaque de huit caractères, disponibilité du pays et appareil déduit.
7. Séparez vérification et événements. La base ne relie aucune adresse e-mail invitée aux lignes d’ouverture ou de téléchargement. Aucun événement ne prouve quel destinataire nommé a agi. Les liens publics donnent encore moins d’identité : les visiteurs distincts viennent d’un hachage IP non réversible.
8. Rapprochez les anomalies de l’expiration, des règles de téléchargement et des horaires attendus. Un événement ancien ou non localisable peut manquer de pays. Un hachage déjà vu n’ajoute pas de première ouverture. Les pays résumés ne couvrent que les lignes chargées. Notez ces limites avec vos conclusions.
9. Si l’envoi doit rester disponible, ne changez rien et notez le statut. Sinon, choisissez **Révoquer**, ouvrez **Révoquer ce lien** et lisez la confirmation : l’accès cesse dès validation, le journal est conservé et **Cette action est irréversible.**
10. Confirmez avec **Révoquer le lien**. La réussite affiche **Lien révoqué — Le lien de partage ne fonctionne plus.** L’URL publique renvoie alors `410 Gone`. Les statistiques restent accessibles aux relecteurs autorisés. La révocation ne supprime pas les fichiers déjà enregistrés par les destinataires.

<figure class="help-screenshot"><a href="/screenshots/share-activity-overview-2026-10-12.webp"><img src="/screenshots/share-activity-overview-2026-10-12.webp" alt="Preuves d’envoi : vérification des destinataires, événements anonymes, contrôles actuels et historique conservé après révocation." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Notez les limites des preuves avec le résultat : la vérification nomme une adresse, les ouvertures et téléchargements restent anonymes. <a href="/screenshots/share-activity-overview-2026-10-12.webp">Agrandir la capture</a>.</figcaption></figure>

## Rôles et erreurs

Le relecteur doit être membre et respecter sa sous-arborescence de dossiers. **view_own_shares** couvre ses liens ; **view_all_shares**, ceux d’un autre membre. Une cible masquée ou supprimée renvoie **Share link not found** ou **Associated resource not found** sans révéler le contenu inaccessible.

La révocation applique les mêmes règles de périmètre et de propriété, et exige aussi le droit de partage. Un refus peut indiquer **You don't have permission to revoke this share link**. En cas d’échec dans l’interface, dosya affiche **Révocation impossible**, puis le message API ou **Impossible de révoquer le lien de partage.** Rouvrez les statistiques avant de réessayer : un bouton périmé ne prouve pas que l’action est terminée.

## Résultat attendu

L’audit identifie l’envoi exact, consigne les contrôles et les preuves avec leurs limites, et précise le statut actif, expiré ou révoqué. La révocation coupe définitivement l’accès, tout en gardant les lignes précédentes pour une revue autorisée.

## Guides associés

- [Consulter les statistiques d’un lien de partage](/sharing/analytics)
- [Utiliser des destinataires désignés](/sharing/named-recipients)
- [Examiner les téléchargements](/sharing/share-review-download-events)
- [Révoquer un lien de partage](/sharing/revoke-link)