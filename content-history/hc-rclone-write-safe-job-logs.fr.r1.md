---
{
  "articleId": "hc-rclone-write-safe-job-logs",
  "locale": "fr",
  "revision": 1,
  "title": "Créer des journaux de tâches rclone sans secrets",
  "summary": "Consignez les durées, les nombres d’éléments, le code de sortie et les erreurs rclone utiles, sans clés API, secrets de configuration ni chemins de fichiers sensibles dans les journaux partagés.",
  "category": "integrations",
  "articleSlug": "rclone-write-safe-job-logs",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification locale le 2026-10-14 du guide « Créer des journaux de tâches rclone sans secrets » sur l’implémentation publiée : `apps/web/src/pages/integrations/rclone.tsx`, `apps/web/src/lib/integrations.ts`, `packages/prod-smoke/src/lanes/rclone.ts`, `packages/prod-smoke/src/rclone-config.ts`. La surface de production reste desservie par `apps/web/src/router.tsx` et les gestionnaires API associés. Aucun comportement non publié n’est décrit.",
  "related": [
    "hc-rclone-copy",
    "hc-rclone-sync-dry-run"
  ],
  "keywords": [
    "journaux de tâches rclone sans secrets",
    "détails de l’automatisation rclone",
    "aide dosya",
    "intégration du stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "7319952e365df4898e0fc3aa27001a2aff9362f82a06f45891e06185ae073eab"
}
---
La page rclone publiée de dosya configure une connexion rclone native `dosya:` avec une clé API, un ID d’espace de travail et `https://api.dosya.dev`. Un journal utile décrit les faits sans copier cet identifiant ni un fichier de configuration complet dans une demande d’assistance, un chat ou une sortie CI.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/rclone-write-safe-job-logs-help-workflow-2026-10-14.webp" data-light-href="/screenshots/rclone-write-safe-job-logs-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/rclone-write-safe-job-logs-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/rclone-write-safe-job-logs-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/rclone-write-safe-job-logs-help-workflow-2026-10-14.webp" alt="Processus en quatre étapes : examiner les limites de la clé dédiée et sa portée d’espace, de dossier et de protocole. Tester lsf sans risque avec des délais bornés, relever la version de rclone et le code de sortie. Masquer les clés, URL signées et chemins sensibles, garder les durées et erreurs. Chercher les secrets d’authentification dans le journal final et conserver les nombres et statuts utiles." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Ce schéma présente le processus de création de journaux rclone sans secrets : examinez les limites de la clé dédiée et ses portées d’espace, de dossier et de protocole. Lancez un test lsf sans risque avec des délais bornés et relevez la version de rclone et le code de sortie. Masquez les clés, URL signées et chemins sensibles en gardant les durées et les erreurs. Enfin, cherchez les secrets d’authentification dans le journal final et conservez les nombres et statuts utiles. <a class="workflow-map-full" href="/screenshots/rclone-write-safe-job-logs-help-workflow-2026-10-14.webp" data-light-href="/screenshots/rclone-write-safe-job-logs-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/rclone-write-safe-job-logs-help-workflow-2026-10-14-dark.webp">Voir la capture en taille réelle</a>.</figcaption></figure>

## Avant de commencer

Utilisez une clé API dédiée dont les droits, l’espace de travail, le dossier, le protocole, la plage IP, les horaires et l’expiration conviennent à cette seule automatisation. Le formulaire web affiche le secret une fois. La configuration rclone publiée le stocke dans `api_key`. Traitez la clé et le fichier de configuration comme des secrets.

Le script de vérification rapide en production du dépôt fournit des bornes d’échec testées : délai de connexion `15s`, délai d’opération `60s`, une reprise de haut niveau, deux de bas niveau et plafond strict du processus à `120s`. Ces valeurs bornent un échec sans surveillance et laissent un code de sortie à consigner.

## Étapes

1. Ouvrez **Profil → Clés API**, créez ou repérez la clé restreinte de cette tâche et vérifiez sa portée d’espace de travail et de dossier avant de lancer rclone.
2. Gardez l’identifiant dans la configuration rclone protégée indiquée par `rclone config file`. Ne mettez ni `dos_…`, ni secret S3, ni contenu de configuration dans la ligne de commande ou l’en-tête du journal.
3. Lancez un test `rclone lsf dosya:` sans risque avec cette configuration et les délais permettant un échec rapide. Consignez ensuite l’heure de début UTC, la version de rclone, le verbe de commande et le code de sortie.
4. Placez `--` avant les opérandes de fichier : un nom valide comme `-x.bin` ne sera pas interprété comme une option. Consignez des libellés source et destination expurgés, pas les chemins sensibles complets.
5. Capturez les sorties stdout ou stderr nécessaires au diagnostic. Remplacez les clés API, chaînes au porteur, URL signées, mots de passe, jetons et noms confidentiels avant que le journal quitte son stockage restreint.
6. Vérifiez que l’entrée contient la durée écoulée, les nombres d’éléments transférés ou vérifiés, le code de sortie final et la première erreur exploitable, tandis qu’une recherche de `dos_`, `secret_access_key` et `Authorization` ne renvoie rien.

<figure class="help-screenshot"><a href="/screenshots/developer-rclone-overview-2026-10-13.webp"><img src="/screenshots/developer-rclone-overview-2026-10-13.webp" alt="Référence pour créer des journaux rclone sans secrets : présentation de rclone dans dosya." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Référence pour créer des journaux rclone sans secrets : présentation de rclone dans dosya. <a href="/screenshots/developer-rclone-overview-2026-10-13.webp">Voir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

Le journal indique quand la tâche rclone s’est exécutée, son mode de commande sûr, ce qu’elle a tenté et la raison de sa réussite ou de son échec. Ses durées et nombres suffisent à reproduire le problème. Les éléments d’authentification et noms protégés en sont exclus.

Si rclone ne se termine jamais, appliquez les reprises et délais bornés avant de consigner une nouvelle exécution. Si le journal signale une configuration absente, utilisez `rclone config file` et vérifiez les droits. La version Snap à confinement strict ne peut pas nécessairement lire les chemins cachés ou temporaires.

## Guides associés

- [Utiliser rclone avec dosya](/integrations/rclone)
- [Simuler une synchronisation rclone](/integrations/rclone-sync-dry-run)
