---
{
  "articleId": "hc-remote-download-source-changed",
  "locale": "fr",
  "revision": 1,
  "title": "Réessayez après une modification du fichier source distant",
  "summary": "Remplacez l’URL source variable si dosya détecte un changement de taille ou de validateur. Lancez une nouvelle tâche et vérifiez le nouveau fichier en repartant de zéro.",
  "category": "integrations",
  "articleSlug": "remote-download-source-changed",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revue locale le 2026-10-14 du guide « Réessayez après une modification du fichier source distant » face à l’implémentation publiée : `apps/web/src/pages/integrations/remote-download.tsx`, `apps/api/src/lib/remote-download/chunks.ts`, `apps/api/src/lib/remote-download/durable-object.ts`. L’interface de production reste routée par `apps/web/src/router.tsx` et les gestionnaires API correspondants. Aucun comportement non publié n’est décrit.",
  "related": [
    "hc-remote-download-errors",
    "hc-remote-download-start"
  ],
  "keywords": [
    "téléchargement à distance source modifiée",
    "détails des erreurs de téléchargement à distance",
    "aide dosya",
    "intégration stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "4655b68664fc2589958d315d03eb0868d03d65fe8c8bb493955f2e2d965cd455"
}
---
dosya teste la source avant le transfert et attend le même objet jusqu’à la fin. Une tâche par plages d’octets envoie l’ETag fort via `If-Range`. Une réponse `200` au lieu de `206` prouve que le validateur ne correspond plus. Le mode en flux continu compare aussi le nombre d’octets reçus à la taille mesurée.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/remote-download-source-changed-help-workflow-2026-10-14.webp" data-light-href="/screenshots/remote-download-source-changed-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/remote-download-source-changed-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/remote-download-source-changed-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/remote-download-source-changed-help-workflow-2026-10-14.webp" alt="Processus en quatre étapes : notez la taille attendue et la progression, gardez la ligne en erreur comme preuve. Obtenez l’URL d’une version immuable, pas un lien variable vers le dernier fichier. Relancez depuis l’octet zéro : les données partielles d’une source modifiée ne sont pas réutilisables. Comparez la taille stockée à celle de la source finale. Ne nettoyez qu’après concordance des octets." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Ce processus reprend un téléchargement dont la source a changé. Notez la taille attendue et la progression, puis gardez la ligne en erreur comme preuve. Obtenez l’URL d’une version immuable, sans lien variable vers le dernier fichier. Lancez un nouveau transfert depuis l’octet zéro : les données partielles d’une source modifiée ne permettent pas de reprendre. Comparez la taille stockée à celle de la source finale et ne nettoyez qu’après concordance des octets. <a class="workflow-map-full" href="/screenshots/remote-download-source-changed-help-workflow-2026-10-14.webp" data-light-href="/screenshots/remote-download-source-changed-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/remote-download-source-changed-help-workflow-2026-10-14-dark.webp">Agrandir la capture d’écran</a>.</figcaption></figure>

## Avant de commencer

Considérez **Fichier modifié sur le serveur source** comme un arrêt définitif de cette tâche. dosya supprime l’objet partiel et ne mélange pas les octets de deux versions pour continuer.

Même une URL signée peut devenir variable si le fournisseur régénère le contenu à la même adresse. Préférez l’URL d’une version immuable ou un nouvel export dont le contenu restera inchangé pendant tout le transfert.

## Étapes

1. Notez le nom du fichier, le total attendu et la progression de la ligne en erreur. Gardez-la visible pendant la vérification de la source.
2. Demandez au propriétaire si l’objet a été remplacé, régénéré ou tronqué, ou s’il était encore en cours d’importation après le début de la tâche dosya.
3. Terminez la production du fichier source et obtenez une nouvelle URL HTTPS publique liée à sa version finale, au lieu de réutiliser une adresse au contenu variable.
4. Testez cette URL en privé et vérifiez que le total annoncé reste identique sur deux requêtes. Une source gérant les plages d’octets doit renvoyer `206` avec un total et un ETag fort.
5. Lancez une nouvelle tâche de téléchargement à distance vers le dossier voulu. La ligne en erreur n’offre aucune commande de reprise des données partielles.
6. Exigez **Terminé**, comparez la taille stockée en octets à celle de la source finale, puis utilisez seulement ensuite le X de la tâche terminée pour retirer l’ancienne ligne.

<figure class="help-screenshot"><a href="/screenshots/remote-downloads-overview-2026-10-13.webp"><img src="/screenshots/remote-downloads-overview-2026-10-13.webp" alt="Vue d’ensemble de Remote Downloads dans dosya, pour réessayer après une modification du fichier source distant." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Vue d’ensemble de Remote Downloads dans dosya, pour réessayer après une modification du fichier source distant. <a href="/screenshots/remote-downloads-overview-2026-10-13.webp">Agrandir la capture d’écran</a>.</figcaption></figure>

## Résultat attendu

Le nouveau transfert repart de l’octet zéro et utilise une seule version jusqu’à la fin. Aucun octet partiel de la tâche dont la source a changé ne devient un fichier dosya.

Si le fournisseur réécrit sans cesse le contenu à la même URL, téléchargez l’objet final localement, puis importez-le dans dosya. Une nouvelle tâche distante vers cette adresse instable peut rencontrer le même arrêt définitif.

## Guides associés

- [Résolvez les problèmes de téléchargement à distance](/integrations/remote-download-errors)
- [Lancez un téléchargement à distance](/integrations/remote-download-start)
