---
{
  "articleId": "hc-cloud-import-cancel",
  "locale": "fr",
  "revision": 1,
  "title": "Annulez une importation cloud",
  "summary": "Arrêtez une importation cloud active, distinguez annulation et fin simultanée, et comprenez quels fichiers copiés et travaux ignorés subsistent.",
  "category": "integrations",
  "articleSlug": "cloud-import-cancel",
  "status": "published",
  "lastReviewed": "2026-10-29",
  "verification": "Revue locale des sources le 14/10/2026 : apps/web/src/components/cloud-import/import-progress-card.tsx, apps/web/src/lib/cloud-import-toasts.ts, apps/api/src/pages/api/cloud/imports/[id]/cancel.ts, apps/api/src/lib/cloud-import/durable-object.ts. Le comportement en production du guide « Annulez une importation cloud » n’a pas été testé. Cette révision attend sa publication.",
  "related": [
    "hc-cloud-import-connect",
    "hc-cloud-import-progress"
  ],
  "keywords": [
    "annulation d’importation cloud",
    "opérations d’importation cloud",
    "aide dosya",
    "intégration au stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "d92287e71edcd7c8d38136d84d9f3cc61df3d9714f9cbe849f8640c3ddf3248c"
}
---
Une importation ne peut être annulée que lorsque sa carte affiche **Préparation de l’importation** ou **Fichiers en cours d’importation**. L’annulation arrête la découverte ou les transferts à venir, sans retirer les fichiers et dossiers déjà arrivés à destination.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cloud-import-cancel-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cloud-import-cancel-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cloud-import-cancel-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cloud-import-cancel-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/cloud-import-cancel-help-workflow-2026-10-14.webp" alt="Processus en quatre étapes : repérer l’importation par fournisseur et adresse e-mail source, lire l’état de préparation ou les compteurs de transfert, choisir Annuler une fois et attendre la réponse, puis ouvrir la racine de l’espace de travail et garder les fichiers terminés avant l’annulation." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Le schéma commence par « Repérer l’importation active par fournisseur et adresse e-mail source » et se termine par « Ouvrir la racine de l’espace de travail et garder les fichiers terminés avant l’annulation ». <a class="workflow-map-full" href="/screenshots/cloud-import-cancel-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cloud-import-cancel-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cloud-import-cancel-help-workflow-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Étapes

1. Ouvrez **Fichiers** ou la page du fournisseur. Repérez la carte active par fournisseur et adresse e-mail du compte source.
2. Lisez d’abord son état et ses nombres. **Préparation de l’importation** a un total inconnu, tandis que **Fichiers en cours d’importation : X sur Y** suit la fin de la découverte.
3. Choisissez **Annuler** une seule fois sur cette carte et attendez la fin de la requête, sans cliquer à répétition.
4. Guettez **Importation annulée** avec **Depuis account@example.com**. Une tâche terminée pendant la requête peut plutôt annoncer son véritable résultat final.
5. Après **Importation annulée**, ouvrez la racine de l’espace de travail de destination. Les fichiers terminés sont volontairement conservés.
6. Comparez le résultat conservé à l’arborescence du fournisseur avant une nouvelle importation, pour ne pas resélectionner les fichiers déjà arrivés.

Le serveur marque comme ignorés les éléments restants en attente ou en traitement et interrompt les importations multipart inachevées. Il conserve les fichiers terminés et l’espace de stockage qu’ils occupent. Annuler à nouveau une tâche terminée, en échec ou déjà annulée est refusé avec **Job is already …**. Un clic tardif ne réécrit jamais l’état final.

## Résultat attendu

La carte active disparaît et une notification d’annulation identifie le compte fournisseur. Aucun nouvel élément ne poursuit son transfert. Les fichiers entièrement importés restent accessibles dans dosya et exigent une suppression ordinaire si vous ne les voulez plus.

## Guides associés

- [Connectez un compte cloud](/integrations/connect-cloud-account)
- [Suivez une importation](/integrations/import-progress)