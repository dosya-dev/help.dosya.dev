---
{
  "articleId": "hc-share-close-after-review",
  "locale": "fr",
  "revision": 1,
  "title": "Fermer un lien de partage après la revue",
  "summary": "Conservez les preuves d’activité utiles, révoquez le bon lien et vérifiez que son URL indique la révocation définitive, sans supprimer les journaux.",
  "category": "sharing",
  "articleSlug": "share-close-after-review",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Comportement vérifié dans les sources locales le 2026-10-14 ; déploiement en production non vérifié. Sources : apps/web/src/pages/shared.tsx, apps/web/src/pages/share-analytics.tsx, apps/api/src/pages/api/shares/[id]/revoke.ts, src/components/share/ShareShell.astro.",
  "related": [
    "hc-create-link",
    "hc-share-delivery-audit"
  ],
  "keywords": [
    "fermer un partage après la revue",
    "cycle d’envoi d’un lien de partage",
    "aide dosya",
    "partage de fichiers"
  ],
  "sourceRevision": 5,
  "sourceHash": "9b8416b715249585fae2647ea5923f214f1ccd43b54750d4e095e425b5532bd9"
}
---
La révocation est définitive. Elle désactive aussitôt l’URL choisie, sans supprimer les statistiques ni le fichier, dossier ou lot concerné.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/share-close-after-review-help-workflow-2026-10-14.webp" data-light-href="/screenshots/share-close-after-review-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/share-close-after-review-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/share-close-after-review-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/share-close-after-review-help-workflow-2026-10-14.webp" alt="Quatre étapes : repérer le partage exact, conserver les statistiques, confirmer la révocation définitive et tester Link revoked sur l’ancienne URL." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Conservez les preuves utiles côté propriétaire avant de révoquer le jeton exact, puis vérifiez que l’URL publique répond par un état indiquant sa fermeture définitive. <a class="workflow-map-full" href="/screenshots/share-close-after-review-help-workflow-2026-10-14.webp" data-light-href="/screenshots/share-close-after-review-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/share-close-after-review-help-workflow-2026-10-14-dark.webp">Agrandir la capture</a>.</figcaption></figure>

## Étapes

1. Ouvrez **Partagé** → **Par moi**, choisissez le lien exact et comparez nom et URL. Il faut `view_all_shares`, ou `view_own_shares` pour votre propre lien. Le périmètre de dossiers s’applique.
2. Examinez les statistiques avant fermeture. Notez la période de 7, 30 ou 90 jours et les événements récents utiles. La révocation ne les efface pas, mais conserver d’abord leur contexte aide la revue.
3. Choisissez **Révoquer**, lisez **Révoquer ce lien**, puis confirmez **Révoquer le lien**. La boîte annonce la perte d’accès immédiate et définitive.
4. Attendez **Lien révoqué**. La page passe à **Révoqué**, retire **Copier l’URL** et propose **Créer un lien**. Une seconde révocation renvoie **Already revoked**.
5. Ouvrez l’ancienne URL en fenêtre privée. Elle doit afficher **Link revoked** et **The owner revoked this share link.** L’API publique renvoie HTTP 410.
6. Revenez à **Partagé** et conservez la ligne révoquée comme trace d’audit. Ne créez un autre lien que pour rétablir l’accès : l’ancien jeton ne redevient jamais actif.

<figure class="help-screenshot"><a href="/screenshots/share-created-2026-10-10.webp"><img src="/screenshots/share-created-2026-10-10.webp" alt="Confirmation de création : URL et contrôles d’envoi identifiant le lien à fermer plus tard." width="454" height="331" loading="lazy" decoding="async" /></a><figcaption>Notez l’URL exacte à sa création pour que la commande **Révoquer** et le test privé visent ensuite le bon lien. <a href="/screenshots/share-created-2026-10-10.webp">Agrandir la capture</a>.</figcaption></figure>

## Résultat attendu

L’ancienne URL est définitivement inutilisable. Les statistiques et l’horodatage de révocation restent visibles, et le contenu source reste dans son espace de travail.

**La révocation ne concerne qu’un lien. Les autres liens vers ce contenu fonctionnent encore.**
**Une cible absente peut empêcher la révocation côté propriétaire : la route exige la ressource associée.**

## Guides associés

- [Créer un lien](/sharing/create-link)
- [Auditer l’envoi](/sharing/audit-delivery)