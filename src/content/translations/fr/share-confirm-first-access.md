---
{
  "articleId": "hc-share-confirm-first-access",
  "locale": "fr",
  "revision": 1,
  "title": "Confirmer le premier accès d’un destinataire",
  "summary": "Confirmez une première ouverture dans les statistiques sans assimiler identifiant de visiteur haché, vérification d’adresse ou téléchargement à une preuve d’accès nominatif.",
  "category": "sharing",
  "articleSlug": "share-confirm-first-access",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Comportement vérifié dans les sources locales le 2026-10-14 ; déploiement en production non vérifié. Sources : apps/web/src/pages/share-analytics.tsx, apps/api/src/pages/api/shares/[id]/analytics.ts, apps/api/src/pages/api/share/[token].ts, apps/api/src/pages/api/share/[token]/verify-code.ts.",
  "related": [
    "hc-create-link",
    "hc-share-delivery-audit"
  ],
  "keywords": [
    "confirmer le premier accès à un partage",
    "cycle d’envoi d’un lien de partage",
    "aide dosya",
    "partage de fichiers"
  ],
  "sourceRevision": 5,
  "sourceHash": "bdb71f5f8a08bc827ec911c8dee7d7a4137d9d12745c5ab34ed6058bc78adf5c"
}
---
Les statistiques distinguent premières ouvertures, téléchargements et vérification des destinataires. Choisissez le bon indicateur : aucune ligne d’événement ne peut être attribuée à une adresse invitée nommée.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/share-confirm-first-access-help-workflow-2026-10-14.webp" data-light-href="/screenshots/share-confirm-first-access-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/share-confirm-first-access-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/share-confirm-first-access-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/share-confirm-first-access-help-workflow-2026-10-14.webp" alt="Quatre étapes : ouvrir les statistiques du propriétaire, choisir la période, vérifier les destinataires restreints et ne pas attribuer les événements anonymes." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Confirmez l’accès avec les preuves fournies par dosya, en distinguant la vérification d’adresse des ouvertures et téléchargements anonymes. <a class="workflow-map-full" href="/screenshots/share-confirm-first-access-help-workflow-2026-10-14.webp" data-light-href="/screenshots/share-confirm-first-access-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/share-confirm-first-access-help-workflow-2026-10-14-dark.webp">Agrandir la capture</a>.</figcaption></figure>

## Étapes

1. Ouvrez **Partagé** → **Par moi** et choisissez le lien. Les statistiques sont côté propriétaire. Les destinataires n’ont pas ses compteurs à l’échelle de l’espace de travail.
2. Choisissez **7 j**, **30 j** ou **90 j** sous **Accès au fil du temps**. Une première ouverture publique doit apparaître sous une minute. Revenir depuis la même IP hachée n’ajoute pas de première ouverture.
3. Pour un lien public, examinez la dernière ligne **Ouvert**, son heure, l’identifiant opaque de visiteur à huit caractères, le pays s’il est connu et l’appareil. Aucun de ces champs n’identifie une personne.
4. Pour un lien restreint, cherchez **Vérifié** dans **Invité**. Cet horodatage prouve qu’une adresse invitée a validé son code unique, sans dater chaque ouverture.
5. N’attribuez aucun événement **Ouvert** ou **Téléchargé** à une adresse invitée. Le tableau n’a pas de champ destinataire et le cookie d’autorisation n’identifie pas l’adresse vérifiée.
6. Comparez l’heure et le canal attendus avec le destinataire dans une conversation séparée. Si l’activité reste inexpliquée, conservez les lignes affichées et révoquez le lien.

<figure class="help-screenshot"><a href="/screenshots/share-created-2026-10-10.webp"><img src="/screenshots/share-created-2026-10-10.webp" alt="Confirmation de création du partage pour copier l’URL exacte envoyée au destinataire prévu." width="454" height="331" loading="lazy" decoding="async" /></a><figcaption>Gardez l’URL créée avec la trace d’envoi, puis comparez les statistiques du propriétaire pour ce lien exact avec la confirmation du destinataire. <a href="/screenshots/share-created-2026-10-10.webp">Agrandir la capture</a>.</figcaption></figure>

## Résultat attendu

Un signe concordant de première ouverture ou de vérification apparaît. La preuve nominative reste distincte des événements d’accès anonymes et du nombre de téléchargements.

L’interface charge les 25 événements les plus récents. **Événements affichés : N sur total** indique que des lignes anciennes ne figurent pas dans le tableau.
Le pays repose seulement sur les événements chargés et peut être **Inconnu**.

## Guides associés

- [Créer un lien](/sharing/create-link)
- [Auditer l’envoi](/sharing/audit-delivery)