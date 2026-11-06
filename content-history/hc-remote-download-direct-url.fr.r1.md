---
{
  "articleId": "hc-remote-download-direct-url",
  "locale": "fr",
  "revision": 1,
  "title": "Distinguez une URL directe de fichier d’une page de partage",
  "summary": "Vérifiez sans risque qu’une URL HTTPS renvoie un fichier de taille fiable, et non une page HTML de partage, un écran de connexion ou une suite de redirections bloquée.",
  "category": "integrations",
  "articleSlug": "remote-download-direct-url",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revue locale le 2026-10-14 du guide « Distinguez une URL directe de fichier d’une page de partage » face à l’implémentation publiée : `apps/web/src/pages/integrations/remote-download.tsx`, `apps/api/src/lib/remote-download/probe.ts`, `apps/api/src/lib/ssrf-guard.ts`. L’interface de production reste routée par `apps/web/src/router.tsx` et les gestionnaires API correspondants. Aucun comportement non publié n’est décrit.",
  "related": [
    "hc-remote-download-errors",
    "hc-remote-download-start"
  ],
  "keywords": [
    "téléchargement à distance URL directe",
    "détails des erreurs de téléchargement à distance",
    "aide dosya",
    "intégration stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "1150e8134b1169e54fdcb73030e26cce571049899607e0416e456b8648279960"
}
---
Le formulaire de téléchargement à distance attend une URL qui renvoie directement les octets du fichier. dosya la teste avec `GET` et `Range: bytes=0-0`. Les réponses HTML et XHTML sont des pages de partage, même si le navigateur affiche un bouton de téléchargement.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/remote-download-direct-url-help-workflow-2026-10-14.webp" data-light-href="/screenshots/remote-download-direct-url-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/remote-download-direct-url-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/remote-download-direct-url-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/remote-download-direct-url-help-workflow-2026-10-14.webp" alt="Processus en quatre étapes : ouvrez l’URL sans cookies du fournisseur et vérifiez qu’elle renvoie les octets du fichier. Inspectez chaque redirection : HTTPS public et port 443 requis. Vérifiez la taille totale dans Content-Range ou Content-Length de la réponse finale. Comparez le nom et la taille du fichier en attente à ceux du fichier chez le fournisseur." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Ce processus distingue une URL directe de fichier d’une page de partage. Ouvrez l’URL sans cookies du fournisseur et vérifiez qu’elle renvoie les octets du fichier. Inspectez chaque redirection : HTTPS public et port 443 requis. Vérifiez les en-têtes de taille de la réponse finale : total Content-Range ou Content-Length requis. Comparez enfin le nom et la taille du fichier en attente à ceux du fichier chez le fournisseur. <a class="workflow-map-full" href="/screenshots/remote-download-direct-url-help-workflow-2026-10-14.webp" data-light-href="/screenshots/remote-download-direct-url-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/remote-download-direct-url-help-workflow-2026-10-14-dark.webp">Agrandir la capture d’écran</a>.</figcaption></figure>

## Avant de commencer

Utilisez une URL HTTPS publique autorisée sur le port 443. La source doit fonctionner sans votre session de navigateur : dosya ne transmet ni cookies, ni état de connexion interactive, ni en-têtes de requête personnalisés.

Une réponse utilisable annonce une taille totale positive via `Content-Range` pour une réponse `206`, ou via un `Content-Length` numérique sinon. dosya suit au plus cinq redirections et vérifie à chaque étape que l’adresse est publique.

## Étapes

1. Ouvrez le lien à tester dans une fenêtre privée, sans connexion au compte du fournisseur.
2. Écartez toute page qui demande une connexion, affiche des commandes de partage ou renvoie du HTML au lieu de commencer à renvoyer le fichier.
3. Inspectez l’adresse HTTPS finale après redirection : aucun nom d’hôte local, aucune IP privée ni aucun port autre que 443.
4. Vérifiez que la réponse indique une taille positive en octets. Un flux envoyé par morceaux sans total ne permet pas de réserver le téléchargement à distance.
5. Collez l’URL directe finale dans **Intégrations → Téléchargement à distance**, choisissez la destination et cliquez sur **Récupérer le fichier**.
6. Attendez **Téléchargement lancé**, puis comparez le nom et le total d’octets du fichier en attente à ceux du fournisseur avant de quitter la page.

<figure class="help-screenshot"><a href="/screenshots/remote-downloads-overview-2026-10-13.webp"><img src="/screenshots/remote-downloads-overview-2026-10-13.webp" alt="Vue d’ensemble de Remote Downloads dans dosya, pour distinguer une URL directe de fichier d’une page de partage." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Vue d’ensemble de Remote Downloads dans dosya, pour distinguer une URL directe de fichier d’une page de partage. <a href="/screenshots/remote-downloads-overview-2026-10-13.webp">Agrandir la capture d’écran</a>.</figcaption></figure>

## Résultat attendu

La vérification accepte la réponse, déduit le nom du fichier de `Content-Disposition` ou de l’URL finale et crée une tâche dont le total d’octets est connu. Le nom enregistré est nettoyé et limité à 200 caractères.

**Ce n’est pas un lien direct vers un fichier** indique que la source a renvoyé du HTML. **La source a renvoyé le code HTTP N** indique un état d’erreur HTTP dans la réponse finale. Générez une URL de téléchargement chez le fournisseur sans réutiliser sa page de partage.

## Guides associés

- [Résolvez les problèmes de téléchargement à distance](/integrations/remote-download-errors)
- [Lancez un téléchargement à distance](/integrations/remote-download-start)
