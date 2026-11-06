---
{
  "articleId": "hc-zapier-inspect-failed-run",
  "locale": "fr",
  "revision": 1,
  "title": "Examiner une exécution Zapier en échec",
  "summary": "Examinez une tâche Zapier en échec, classez l’erreur dosya d’authentification, de portée, de fréquence ou d’entrée, et conservez les éléments nécessaires pour réessayer sans risque.",
  "category": "integrations",
  "articleSlug": "zapier-inspect-failed-run",
  "status": "published",
  "lastReviewed": "2026-10-29",
  "verification": "Sources examinées localement le 14/10/2026 : apps/zapier/src/middleware.js, apps/zapier/src/authentication.js, apps/zapier/src/lib/files.js, apps/zapier/test/middleware.test.js. Le comportement en production de « Examiner une exécution Zapier en échec » n’a pas été testé. Cette révision attend sa publication.",
  "related": [
    "hc-zapier-connect",
    "hc-zapier-troubleshoot"
  ],
  "keywords": [
    "examiner une exécution Zapier en échec",
    "détails de fiabilité des processus Zapier",
    "aide dosya",
    "intégration de stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "b9a59fe304bc89c0198e355cfc1c5355f8d17fad7f118058910eb03b61a73d32"
}
---
Une étape dosya conserve le texte d’erreur et le statut HTTP de la plupart des échecs API. Authentification, clé avec ancrage et limite de fréquence des requêtes produisent des erreurs Zapier distinctes. La classe de réponse détermine donc l’action suivante.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/zapier-inspect-failed-run-help-workflow-2026-10-14.webp" data-light-href="/screenshots/zapier-inspect-failed-run-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/zapier-inspect-failed-run-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/zapier-inspect-failed-run-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/zapier-inspect-failed-run-help-workflow-2026-10-14.webp" alt="Quatre volets : ouvrir la première étape dosya en échec, consigner des preuves expurgées, traiter un 401 comme exigeant une reconnexion et vérifier dosya avant de relancer." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Quatre volets : ouvrir la première étape dosya en échec, consigner des preuves expurgées, traiter un 401 comme exigeant une reconnexion et vérifier dosya avant de relancer. <a class="workflow-map-full" href="/screenshots/zapier-inspect-failed-run-help-workflow-2026-10-14.webp" data-light-href="/screenshots/zapier-inspect-failed-run-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/zapier-inspect-failed-run-help-workflow-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Étapes

1. Ouvrez l’exécution du Zap en échec dans l’historique Zapier et choisissez la première étape dosya défaillante, pas une étape suivante ignorée à cause d’elle.
2. Notez le nom du Zap, l’ID d’exécution, le libellé d’étape, l’heure, le statut HTTP et la réponse dosya expurgée. Ne copiez jamais la clé API `dos_…`, l’en-tête Authorization, le code d’accès ni un secret de destinataire.
3. Classez `401` comme échec de connexion. L’intégration exige une reconnexion dans Zapier. Remplacez l’identifiant par une clé valide à accès total, sans ancrage de dossier.
4. Pour `403`, lisez le message exact. Une clé avec ancrage de dossier produit **Create a key with no folder anchor and full scope, then reconnect.** Une clé de lecture ou d’importation ne suffit pas non plus aux déclencheurs webhook.
5. Pour `429`, conservez `Retry-After`. dosya signale une limitation de fréquence avec ce délai, ou 60 secondes si l’en-tête est absent ou inutilisable.
6. Pour les autres statuts, corrigez le problème indiqué dans le message dosya conservé ou l’entrée associée avant de relancer. Après un délai dépassé, cherchez un résultat déjà créé dans dosya : une action peut avoir réussi avant la perte de réponse par Zapier.

La couche d’authentification ne joint la clé qu’à l’origine exacte de l’API dosya et désactive le suivi des redirections des requêtes authentifiées. Un échec de source de fichier tierce reste donc une erreur de ce fournisseur, sans être classé à tort comme un problème de reconnexion dosya.

<figure class="help-screenshot"><a href="/screenshots/zapier-integration-overview-2026-10-13.webp"><img src="/screenshots/zapier-integration-overview-2026-10-13.webp" alt="Référence pour « Examiner une exécution Zapier en échec » : présentation de l’intégration Zapier de dosya." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Référence pour « Examiner une exécution Zapier en échec » : présentation de l’intégration Zapier de dosya. <a href="/screenshots/zapier-integration-overview-2026-10-13.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

L’échec est rattaché à une étape, une classe de requête et des preuves sans secret. Les échecs d’authentification mènent à une reconnexion, en cas de limitation de fréquence, le délai fourni est respecté, les erreurs d’entrée ou de droits sont corrigées et les écritures ambiguës sont vérifiées avant relance.

## Guides associés

- [Connecter dosya à Zapier](/integrations/zapier)
- [Résoudre les problèmes Zapier](/troubleshooting/zapier)
