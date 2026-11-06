---
{
  "articleId": "hc-remote-download-unknown-size",
  "locale": "fr",
  "revision": 1,
  "title": "Résolvez un téléchargement à distance de taille inconnue",
  "summary": "Choisissez une source avec un Content-Length positif ou un total Content-Range positif, ou téléchargez localement si dosya ne peut réserver un nombre d’octets inconnu.",
  "category": "integrations",
  "articleSlug": "remote-download-unknown-size",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revue locale le 2026-10-14 du guide « Résolvez un téléchargement à distance de taille inconnue » face à l’implémentation publiée : `apps/web/src/pages/integrations/remote-download.tsx`, `apps/api/src/lib/remote-download/probe.ts`, `apps/api/src/lib/remote-download/chunks.ts`, `apps/api/src/lib/remote-download/types.ts`. L’interface de production reste routée par `apps/web/src/router.tsx` et les gestionnaires API correspondants. Aucun comportement non publié n’est décrit.",
  "related": [
    "hc-remote-download-errors",
    "hc-remote-download-start"
  ],
  "keywords": [
    "téléchargement à distance taille inconnue",
    "détails des erreurs de téléchargement à distance",
    "aide dosya",
    "intégration stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "20a21c43d191fdb75d3431cf213eb070d545124c0008f7991d469fbceb987628"
}
---
dosya doit connaître le nombre total d’octets pour choisir une méthode de transfert et vérifier le quota. Le test demande `bytes=0-0`. Une réponse `206` doit fournir un total numérique dans `Content-Range`. Une réponse sans plage d’octets doit fournir un `Content-Length` numérique.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/remote-download-unknown-size-help-workflow-2026-10-14.webp" data-light-href="/screenshots/remote-download-unknown-size-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/remote-download-unknown-size-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/remote-download-unknown-size-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/remote-download-unknown-size-help-workflow-2026-10-14.webp" alt="Processus de téléchargement en quatre étapes : inspectez l’état et les en-têtes de taille de la réponse finale après redirections. Pour 206, exigez un total Content-Range positif : un astérisque indique un total inconnu. Pour 200, exigez un Content-Length positif : taille nulle ou absente refusée. Envoyez une fois et vérifiez un total d’octets réel dans la ligne Queued." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Ce processus résout un téléchargement à distance de taille inconnue. Inspectez l’état et les en-têtes de taille de la réponse finale après redirections. Pour 206, exigez un total Content-Range positif : un astérisque signifie qu’il est inconnu. Pour 200, exigez un Content-Length positif : les tailles nulles ou absentes sont refusées. Envoyez une seule fois, puis vérifiez que la ligne Queued indique un total d’octets réel. <a class="workflow-map-full" href="/screenshots/remote-download-unknown-size-help-workflow-2026-10-14.webp" data-light-href="/screenshots/remote-download-unknown-size-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/remote-download-unknown-size-help-workflow-2026-10-14-dark.webp">Agrandir la capture d’écran</a>.</figcaption></figure>

## Avant de commencer

Pour ce fichier, la notification indique **The server didn’t report a file size, so this link can’t be fetched**. Le test échoue avant insertion : aucune tâche en erreur n’apparaît et l’essai ne consomme aucune place du quota quotidien de tâches.

Les totaux nuls, négatifs, absents, mal formés ou hors de la plage des entiers sûrs de JavaScript sont refusés. `Transfer-Encoding: chunked` seul ne fournit pas la taille de réservation requise par dosya.

## Étapes

1. Testez le lien HTTPS direct hors de votre session de navigateur connectée et repérez la réponse finale après redirections.
2. Inspectez la réponse au test de plage d’octets : acceptez `206` uniquement si `Content-Range` se termine par un total positif, comme `/1048576`.
3. Si le serveur répond `200`, exigez un `Content-Length` décimal positif. Une taille estimée dans le texte de la page ne suffit pas.
4. Générez une autre URL d’export ou de téléchargement du fournisseur qui renvoie un de ces en-têtes exacts et les octets du fichier, pas du HTML.
5. Collez la nouvelle URL dans Téléchargement à distance, choisissez le dossier cible et cliquez une fois sur **Récupérer le fichier**.
6. Vérifiez **Téléchargement lancé**, puis un total réel dans la ligne en attente au lieu de `-`, avant de compter sur le transfert.

<figure class="help-screenshot"><a href="/screenshots/remote-downloads-overview-2026-10-13.webp"><img src="/screenshots/remote-downloads-overview-2026-10-13.webp" alt="Vue d’ensemble de Remote Downloads dans dosya, pour résoudre un téléchargement à distance de taille inconnue." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Vue d’ensemble de Remote Downloads dans dosya, pour résoudre un téléchargement à distance de taille inconnue. <a href="/screenshots/remote-downloads-overview-2026-10-13.webp">Agrandir la capture d’écran</a>.</figcaption></figure>

## Résultat attendu

Le test renvoie une taille positive connue. dosya vérifie les règles et le quota, puis crée une tâche en attente. Le mode par plages d’octets accepte jusqu’à 1 To avec un ETag fort. Le transfert de repli en flux continu est limité à 10 Gio.

Si la source ne peut fournir une taille stable, téléchargez le fichier localement puis importez-le normalement dans dosya. L’API publiée de téléchargement à distance n’a pas de mode en flux continu de taille inconnue.

## Guides associés

- [Résolvez les problèmes de téléchargement à distance](/integrations/remote-download-errors)
- [Lancez un téléchargement à distance](/integrations/remote-download-start)
