---
{
  "articleId": "hc-share-deliver-file-bundle",
  "locale": "fr",
  "revision": 1,
  "title": "Envoyer plusieurs fichiers dans un même partage",
  "summary": "Créez un lien pour 1 à 100 fichiers d’un même espace de travail, réglez destinataires et téléchargements, puis vérifiez le lot public complet avant l’envoi.",
  "category": "sharing",
  "articleSlug": "share-deliver-file-bundle",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Comportement vérifié dans les sources locales le 2026-10-14 ; déploiement en production non vérifié. Sources : apps/api/src/lib/share/access.ts, apps/web/src/components/share-modal.tsx, apps/api/src/pages/api/files/share-bundle.ts, apps/api/src/lib/share/recipients.ts, apps/api/src/lib/share/downloads.ts, src/components/share/ShareShell.astro. Correction ciblée vérifiée le 2026-10-23 dans apps/web/src/components/share-modal.tsx, apps/api/src/pages/api/files/share-bundle.ts, apps/api/src/lib/share/create.ts, apps/api/src/pages/api/share/[token]/download-all.ts et src/components/share/ShareShell.astro. Champs de création de lots et fonctionnement ZIP corrigés. Consignes de téléchargement précisées pour ne promettre ni contrôles ignorés sur les lots ni dérivés pour toutes les images. La date de revue complète et les captures gardent leur portée initiale. Aucune action de partage en production.",
  "related": [
    "hc-create-link",
    "hc-share-delivery-audit"
  ],
  "keywords": [
    "envoyer un lot de fichiers partagés",
    "cycle d’envoi d’un lien de partage",
    "aide dosya",
    "partage de fichiers"
  ],
  "sourceRevision": 6,
  "sourceHash": "a0e2f01842054776112b86ca0d688d52f1e6e230a1f9812b9760912fe59f63fc"
}
---
Un lot regroupe plusieurs fichiers sous une URL. Ils doivent être actifs, visibles, dans votre périmètre et dans un même espace de travail. Le lien peut contenir au plus 100 fichiers.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/share-deliver-file-bundle-help-workflow-2026-10-14.webp" data-light-href="/screenshots/share-deliver-file-bundle-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/share-deliver-file-bundle-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/share-deliver-file-bundle-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/share-deliver-file-bundle-help-workflow-2026-10-14.webp" alt="Quatre étapes : choisir des fichiers d’un espace de travail, envoyer par lien ou e-mail, vérifier les envois partiels et tester chaque vignette du lot." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Créez un lien pour la sélection de fichiers vérifiée, examinez les échecs d’envoi avant de réessayer, puis vérifiez le lot côté destinataire et ses commandes de téléchargement. <a class="workflow-map-full" href="/screenshots/share-deliver-file-bundle-help-workflow-2026-10-14.webp" data-light-href="/screenshots/share-deliver-file-bundle-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/share-deliver-file-bundle-help-workflow-2026-10-14-dark.webp">Agrandir la capture</a>.</figcaption></figure>

## Étapes

1. Dans **Fichiers**, sélectionnez 1 à 100 fichiers actifs du même espace de travail. Le droit `create_share_links` est requis. Chaque élément doit être visible et dans votre périmètre de dossiers autorisé.
2. Choisissez **Partager** et vérifiez que la boîte indique **un lien pour tous ces éléments**. Identifiants en double, fichiers absents, d’un autre espace de travail ou masqués sont refusés.
3. Choisissez **Par e-mail** pour l’envoi ou **Par lien** pour une URL au porteur. L’e-mail accepte au plus 50 adresses dédupliquées. Gardez **Seules ces personnes peuvent l’ouvrir** coché si transmettre le lien ne doit pas ouvrir l’accès.
4. Réglez **Expire dans** et, au besoin, un mot de passe d’au moins 8 caractères. La route des lots conserve expiration, mot de passe, accès des destinataires, titre et message. Les champs web de lecture seule, retrait des métadonnées et limite de téléchargement ne sont pas appliqués à la création du lot.
5. Créez ou envoyez le lot. Un résultat partiel nomme les adresses non jointes. Si tous les e-mails échouent, **Could not send email** apparaît après création du lien. Vérifiez **Partagé** avant de réessayer pour éviter un autre lien actif. Ajoutez ensuite le mode lecture seule ou une limite de téléchargement sur mobile.
6. Ouvrez l’URL en fenêtre privée et vérifiez le nombre de fichiers et leurs noms. Si plusieurs sont visibles, la page affiche une grille **Bundle**. Ouvrez chaque vignette. Si le téléchargement est autorisé, **Download all** demande un ZIP des membres visibles du lot, dans le respect des plafonds de 10 000 entrées et 5 Gio et des limites d’accès et de téléchargement du lien.

<figure class="help-screenshot"><a href="/screenshots/share-created-2026-10-10.webp"><img src="/screenshots/share-created-2026-10-10.webp" alt="Confirmation de création du partage avec la nouvelle URL et la commande de copie." width="454" height="331" loading="lazy" decoding="async" /></a><figcaption>Après création du lot, copiez son URL unique et testez cette adresse exacte avant de l’envoyer par le canal choisi. <a href="/screenshots/share-created-2026-10-10.webp">Agrandir la capture</a>.</figcaption></figure>

## Résultat attendu

Une URL active ouvre le lot vérifié avec expiration, mot de passe et restriction de destinataires appliqués. Toute modification ultérieure sur mobile conserve cette URL.

**Modifier ou supprimer un fichier source change le contenu servi : le lot n’est pas une archive indépendante.**
**Créer un autre lot ne révoque aucun ancien lien visant les mêmes fichiers.**

## Guides associés

- [Créer un lien](/sharing/create-link)
- [Auditer l’envoi](/sharing/audit-delivery)