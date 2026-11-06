---
{
  "articleId": "hc-rclone-retry-timeout",
  "locale": "fr",
  "revision": 1,
  "title": "Dépanner les reprises et délais dépassés de rclone",
  "summary": "Classez les échecs WebDAV rclone d’authentification, de verrou, de fréquence et de délai. Bornez les reprises et vérifiez avant de relancer une exécution peut-être partielle.",
  "category": "integrations",
  "articleSlug": "rclone-retry-timeout",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Sources examinées localement le 2026-10-14 dans apps/api/src/pages/webdav/[...path].ts, apps/api/src/lib/webdav/auth.ts, apps/api/src/lib/webdav/methods/put.ts, apps/api/src/lib/webdav/methods/backup-lock.unit.test.ts et apps/help/src/content/articles/rclone-copy.md. Seuls les comportements d’échec locaux ont été examinés. Aucune reprise ni aucun transfert testés en production.",
  "related": [
    "hc-rclone-copy",
    "hc-rclone-download"
  ],
  "keywords": [
    "reprise et délai dépassé rclone",
    "processus rclone avancés",
    "aide dosya",
    "intégration du stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "ed14436df1533ad63b451387b46b1451e0defc74a8012c16b6a4a1ee3cd611b6"
}
---
Distinguez d’abord les refus WebDAV permanents des échecs passagers. Corrigez l’authentification, la portée, les droits, le chemin ou les verrous. `429` et certains échecs du service peuvent justifier une reprise différée et bornée.


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/rclone-retry-timeout-help-workflow-2026-10-14.webp" data-light-href="/screenshots/rclone-retry-timeout-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/rclone-retry-timeout-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/rclone-retry-timeout-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/rclone-retry-timeout-help-workflow-2026-10-14.webp" alt="Processus en quatre étapes : consigner l’échec détaillé, corriger les refus permanents, respecter Retry-After et vérifier la destination avant de relancer." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Processus en quatre étapes : consigner l’échec détaillé, corriger les refus permanents, respecter Retry-After et vérifier la destination avant de relancer. <a class="workflow-map-full" href="/screenshots/rclone-retry-timeout-help-workflow-2026-10-14.webp" data-light-href="/screenshots/rclone-retry-timeout-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/rclone-retry-timeout-help-workflow-2026-10-14-dark.webp">Voir la capture en taille réelle</a>.</figcaption></figure>

## Étapes

1. Relancez une fois la commande en échec avec `-vv --log-file /protected/path/rclone.log`, puis consignez le premier statut HTTP et son message sans exposer d’identifiants.
2. Cessez les reprises sur `401 Unauthorized`, `403`, `404 Resource not found` ou `423 Locked`. Corrigez d’abord la clé ou l’adresse e-mail, le droit de protocole ou de rôle, le chemin ou le verrou dosya.
3. Pour `429`, respectez `Retry-After` et vérifiez qu’aucune autre instance du planificateur ne tourne. Réduisez `--transfers` et `--checkers` si les requêtes parallèles ont atteint la limite.
4. Pour un délai de transport dépassé ou une erreur serveur passagère, choisissez des contrôles bornés comme `--retries 3 --low-level-retries 3 --timeout 1m`. Gardez le journal et le code de sortie final.
5. Avant de relancer une écriture, listez la destination. Le remplacement WebDAV peut avoir déjà créé une version de fichier même si le client a perdu la réponse.
6. Relancez le plus petit sous-ensemble en échec, puis comparez les noms, tailles et octets représentatifs. Ne marquez pas la tâche terminée sur la seule réussite d’un élément ultérieur.

dosya renvoie `503` avec `Retry-After: 5` lorsqu’une mutation WebDAV épuise le budget de reprises lié à l’occupation du dépôt. Un `429` peut venir d’une règle de requêtes, de transferts ou de trafic sortant. Allonger le délai client ne corrige ni clé expirée, ni élément verrouillé, ni quota quotidien épuisé.


<figure class="help-screenshot"><a href="/screenshots/developer-rclone-overview-2026-10-13.webp"><img src="/screenshots/developer-rclone-overview-2026-10-13.webp" alt="Référence pour dépanner les reprises et délais dépassés de rclone : présentation de rclone dans dosya." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Référence pour dépanner les reprises et délais dépassés de rclone : présentation de rclone dans dosya. <a href="/screenshots/developer-rclone-overview-2026-10-13.webp">Voir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

L’exécution corrigée borne ses reprises, respecte les délais serveur, évite les relances parallèles en boucle rapide et se termine par un contenu vérifié à destination. Les opérations refusées restent à l’arrêt tant que la cause du refus permanent ne change pas.

Une exécution au code non nul peut laisser des fichiers ou versions déjà validés : une opération sur plusieurs fichiers n’est pas transactionnelle. Gardez les journaux et inspectez la destination avant de réessayer, surtout après un délai dépassé sur PUT.

## Guides associés

- [Copier avec rclone](/integrations/rclone)
- [Télécharger avec rclone](/integrations/rclone-download)
