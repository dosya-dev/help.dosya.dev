---
{
  "articleId": "hc-remote-download-errors",
  "locale": "fr",
  "revision": 2,
  "title": "Résolvez l’échec d’un téléchargement à distance",
  "summary": "Lisez le message exact au lancement ou sur la ligne en erreur pour distinguer les refus d’URL, taille, quota, verrou, source, HTTP ou réseau avant de créer une tâche.",
  "category": "integrations",
  "articleSlug": "remote-download-errors",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "Revue locale le 2026-10-14 du guide « Résolvez l’échec d’un téléchargement à distance » face à l’implémentation publiée : `apps/web/src/pages/integrations/remote-download.tsx`, `apps/api/src/pages/api/remote-downloads/index.ts`, `apps/api/src/lib/remote-download/types.ts`, `apps/api/src/lib/remote-download/durable-object.ts`. L’interface de production reste routée par `apps/web/src/router.tsx` et les gestionnaires API correspondants. Aucun comportement non publié n’est décrit. Révision du 18/12/2026 pour les limites de téléchargement à distance selon le forfait, dans apps/api/src/lib/remote-download/daily-cap.ts.",
  "related": [
    "hc-remote-download",
    "hc-storage-usage"
  ],
  "keywords": [
    "erreurs téléchargement à distance",
    "opérations de téléchargement à distance",
    "aide dosya",
    "intégration stockage cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "ce576076e0adbd17aa26e23f6617e03a7135591906f6053a0521198b56482025"
}
---
Le téléchargement à distance peut être refusé avant l’envoi ou échouer après création d’une tâche. Les refus de lancement figurent dans la notification **Impossible de lancer le téléchargement**. Les erreurs de transfert laissent une ligne **Échec** avec un motif précis.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/remote-download-errors-help-workflow-2026-10-14.webp" data-light-href="/screenshots/remote-download-errors-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/remote-download-errors-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/remote-download-errors-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/remote-download-errors-help-workflow-2026-10-14.webp" alt="Processus de dépannage du téléchargement : distinguez la notification de lancement d’une tâche en erreur ; une création refusée n’a pas de ligne. Pour une source avec reprise, vérifiez la taille, les validateurs, les plages d’octets et l’ETag fort. Corrigez la cause temporaire à la source ou sur le réseau, puis créez une tâche. Vérifiez Done, les octets à destination et le fichier avant de masquer l’historique." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Ce processus résout un échec de téléchargement à distance. Distinguez la notification de lancement d’une tâche en erreur : une création refusée n’a pas de ligne. Pour une source avec reprise, vérifiez la taille et les validateurs, la gestion des plages d’octets et un ETag fort. Corrigez la cause temporaire à la source ou sur le réseau, puis créez une tâche. Vérifiez Terminé et les octets à destination. Ne masquez l’historique qu’après avoir contrôlé le fichier. <a class="workflow-map-full" href="/screenshots/remote-download-errors-help-workflow-2026-10-14.webp" data-light-href="/screenshots/remote-download-errors-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/remote-download-errors-help-workflow-2026-10-14-dark.webp">Agrandir la capture d’écran</a>.</figcaption></figure>

| Message publié | Signification |
| --- | --- |
| **Adresse non autorisée** | L’URL ou une redirection enfreint les règles d’adresse HTTPS publique. |
| **Ce n’est pas un lien direct vers un fichier** | Le test a reçu du HTML ou XHTML. |
| **Taille du fichier inconnue** | Aucun total positif sûr dans `Content-Range` ou `Content-Length`. |
| **Fichier trop volumineux** | La source dépasse 1 To avec reprise par plages ou 10 Gio en flux continu. |
| **Stockage insuffisant** | Impossible de réserver le quota de destination à l’envoi ou à la fin. |
| **Fichier modifié sur le serveur source** | Le validateur ou le nombre d’octets a changé depuis le test. |
| **Impossible de se connecter à la source** | Les essais réseau sont épuisés. |
| **La destination est une sauvegarde verrouillée** | L’enregistrement final visait une sauvegarde WordPress verrouillée. |
| **La source a renvoyé le code HTTP N** | La source a renvoyé cet état final. |

## Avant de commencer

Gardez la ligne en erreur visible. Notez le nom du fichier, l’heure de début, la progression en octets et le motif exact. Le tableau affiche au plus les 50 tâches non masquées les plus récentes.

## Étapes

1. Repérez si l’erreur apparaît dans la notification de lancement ou sur une ligne créée. Cela détermine si un transfert et une entrée dans le quota quotidien existent.
2. Pour une erreur d’URL, vérifiez l’accès HTTPS direct, le DNS public, les redirections, le type de contenu et une taille positive fiable.
3. Pour **Fichier trop volumineux**, utilisez une source gérant les plages d’octets avec un ETag fort jusqu’à 1 To. Sinon, le transfert en flux continu en un passage est limité à 10 Gio.
4. Pour un refus de quota ou de verrou, libérez de la capacité ou choisissez un dossier non verrouillé avant de réessayer. La tâche en erreur n’a pas d’action de nouvel essai.
5. Pour une erreur réseau ou HTTP, corrigez d’abord la source. En cas de réponses `429` et `5xx` admissibles à un nouvel essai, dosya attend 5, 10, 20, 40 et 80 secondes avant l’arrêt définitif au sixième échec.
6. Lancez une seule tâche de remplacement. Suivez l’actualisation toutes les trois secondes, puis vérifiez **Terminé** et le fichier à destination avant de masquer l’ancienne ligne.

<figure class="help-screenshot"><a href="/screenshots/remote-downloads-overview-2026-10-13.webp"><img src="/screenshots/remote-downloads-overview-2026-10-13.webp" alt="Vue d’ensemble de Remote Downloads dans dosya, pour résoudre l’échec d’un téléchargement à distance." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Vue d’ensemble de Remote Downloads dans dosya, pour résoudre l’échec d’un téléchargement à distance. <a href="/screenshots/remote-downloads-overview-2026-10-13.webp">Agrandir la capture d’écran</a>.</figcaption></figure>

## Résultat attendu

La requête corrigée crée une tâche en attente ou affiche le message exact de la limite restante. Une ligne en erreur ne reprend pas : il faut un nouvel envoi pour réessayer.

Les limites dépendent du forfait du propriétaire de l’espace de travail. Avec le forfait Free, ou avec un forfait payant dont le paiement n’est plus à jour, un espace de travail peut exécuter trois téléchargements à la fois et créer 20 tâches sur 24 heures glissantes. Les forfaits payants et les essais permettent 30 téléchargements simultanés par espace de travail, sans décompte quotidien par espace de travail. Quel que soit le forfait, un compte peut créer jusqu’à 1 000 tâches sur 24 heures glissantes dans l’ensemble des espaces de travail dont il est propriétaire. Si vous avez besoin de plus, nous pouvons convenir d’un autre chiffre avec vous. Le bandeau sous le champ du lien indique le décompte qui s’applique et la part déjà utilisée. Retirer une ligne finale la masque, sans la retirer de ces décomptes.

## Guides associés

- [Téléchargez un fichier depuis une URL distante](/integrations/remote-download)
- [Comprenez les limites de stockage](/uploading/storage-usage)
