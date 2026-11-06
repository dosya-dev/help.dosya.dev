---
{
  "articleId": "hc-share-investigate-unexpected-activity",
  "locale": "fr",
  "revision": 1,
  "title": "Examiner une activité inattendue sur un lien de partage",
  "summary": "Conservez les événements récents, interprétez correctement les données anonymes sur les visiteurs et les pays, révoquez le lien et vérifiez que l’accès est fermé.",
  "category": "sharing",
  "articleSlug": "share-investigate-unexpected-activity",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Comportement vérifié dans les sources locales le 2026-10-14 ; déploiement en production non vérifié. Sources : apps/web/src/pages/share-analytics.tsx, apps/api/src/pages/api/shares/[id]/analytics.ts, apps/api/src/pages/api/shares/[id]/revoke.ts, src/components/share/ShareShell.astro, src/pages/report-abuse.astro.",
  "related": [
    "hc-share-analytics",
    "hc-link-activity"
  ],
  "keywords": [
    "examiner une activité inattendue de partage",
    "détails des statistiques de partage",
    "aide dosya",
    "partage de fichiers"
  ],
  "sourceRevision": 5,
  "sourceHash": "6352ed92c09cfd4da5a2beeff25bdaefefb66ed78bb83667fb02845a2ace05ee"
}
---
Une activité inattendue peut prouver une ouverture ou un téléchargement, sans en identifier l’auteur. Conservez les preuves visibles et révoquez le lien avant de chercher ailleurs à attribuer l’activité.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/share-investigate-unexpected-activity-help-workflow-2026-10-14.webp" data-light-href="/screenshots/share-investigate-unexpected-activity-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/share-investigate-unexpected-activity-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/share-investigate-unexpected-activity-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/share-investigate-unexpected-activity-help-workflow-2026-10-14.webp" alt="Quatre étapes : relever contrôles et événements, révoquer définitivement l’URL et vérifier Link revoked dans une fenêtre privée." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Relevez d’abord les preuves d’activité, limitées pour préserver la confidentialité, puis neutralisez le jeton exact et vérifiez sa révocation définitive. <a class="workflow-map-full" href="/screenshots/share-investigate-unexpected-activity-help-workflow-2026-10-14.webp" data-light-href="/screenshots/share-investigate-unexpected-activity-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/share-investigate-unexpected-activity-help-workflow-2026-10-14-dark.webp">Agrandir la capture</a>.</figcaption></figure>

## Étapes

1. Ouvrez le lien depuis **Partagé** → **Par moi**. Vérifiez URL, règle d’accès, état du mot de passe, expiration et **Téléchargements** dans **Paramètres du lien**.
2. Choisissez 7, 30 ou 90 jours et filtrez les lignes récentes par **Ouvertures** ou **Téléchargements**. Notez horodatage, identifiant opaque du visiteur, appareil et pays ou **Inconnu**.
3. Pour un lien restreint, comparez séparément les lignes des destinataires marquées **Vérifié**. Une adresse vérifiée prouve l’accès à la boîte e-mail, sans permettre d’attribuer une ligne du journal à cette personne.
4. Notez les limites : seuls les 25 derniers événements sont chargés, les visites répétées n’ajoutent pas de premières ouvertures, les visiteurs publics sont anonymes et les répartitions peuvent être tronquées à 5 000 visiteurs distincts.
5. Choisissez **Révoquer**, confirmez **Révoquer le lien** et conservez l’horodatage **Révoqué**. La révocation ferme aussitôt l’URL, définitivement, et conserve les statistiques.
6. Testez l’URL en fenêtre privée pour voir **Link revoked**. Contactez séparément les destinataires prévus. Si le contenu ou l’URL est abusif, **Report abuse** ouvre un formulaire prérempli avec cette URL sur la page publique.

<figure class="help-screenshot"><a href="/screenshots/share-activity-overview-2026-10-12.webp"><img src="/screenshots/share-activity-overview-2026-10-12.webp" alt="Vue d’activité du partage avec accès des destinataires et téléchargements." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Relevez l’heure, l’identifiant du visiteur, la présence d’une localisation et l’appareil dans la vue d’activité avant de révoquer définitivement l’URL concernée. <a href="/screenshots/share-activity-overview-2026-10-12.webp">Agrandir la capture</a>.</figcaption></figure>

## Résultat attendu

L’URL suspecte est fermée définitivement, les preuves disponibles restent dans les statistiques et toute attribution se limite aux données enregistrées par dosya.

**Le mot de passe se modifie sur mobile, mais révoquer est la réponse décisive si tout maintien de l’accès est inacceptable.**
**Examinez séparément les autres liens actifs vers ce contenu.**

## Guides associés

- [Consulter les statistiques de partage](/sharing/analytics)
- [Consulter l’activité du lien](/sharing/link-activity)