---
{
  "articleId": "hc-sftp-retry-interrupted-transfer",
  "locale": "fr",
  "revision": 1,
  "title": "Relancer un transfert SFTP interrompu",
  "summary": "Reprenez seulement un téléchargement inchangé, recommencez les importations à l’octet zéro et vérifiez tous les octets pour récupérer un transfert SFTP interrompu.",
  "category": "integrations",
  "articleSlug": "sftp-retry-interrupted-transfer",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Sources examinées localement le 2026-10-14 dans apps/ftp-server/src/sftp.ts, apps/ftp-server/src/api.ts, apps/ftp-server/src/streaming-writer.ts, apps/ftp-server/src/sftp.stale-read.unit.test.ts, packages/test-harness/tests/sftp.int.test.ts et apps/help/src/content/articles/sftp-resume-transfer.md. Aucun transfert interrompu en production. Correction ciblée vérifiée le 2026-10-23 dans apps/ftp-server/src/api.ts, apps/ftp-server/src/access.ts, apps/ftp-server/src/config.ts, apps/api/src/lib/api-key-auth.ts et apps/api/src/lib/kv-cache.ts. Distinction des durées de vie des caches SFTP et de la propagation séparée des caches d’autorisation API ; latence de liste configurable et remplacement de version précisés si applicable. La date de revue complète et les captures gardent leur portée initiale. Aucune action en production.",
  "related": [
    "hc-sftp-connect",
    "hc-sftp-troubleshoot"
  ],
  "keywords": [
    "relancer un transfert SFTP interrompu",
    "fiabilité de la connexion SFTP",
    "aide dosya",
    "intégration du stockage cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "9b8945d5dc1d53631311e990ef3fb5d4ddca142854a50b49b1551f83b99a97ec"
}
---
La passerelle SFTP traite différemment la reprise d’un téléchargement et d’une importation. La lecture accepte un décalage et permet de reprendre un téléchargement distant inchangé. Les descripteurs d’écriture commencent vides et sont validés seulement à CLOSE. Le serveur ne recharge pas le préfixe existant : Resume, Append, `reput` et `put -a` peuvent donc omettre les premiers octets d’une importation. Ne les utilisez pas.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/sftp-retry-interrupted-transfer-help-workflow-2026-10-14.webp" data-light-href="/screenshots/sftp-retry-interrupted-transfer-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/sftp-retry-interrupted-transfer-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/sftp-retry-interrupted-transfer-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/sftp-retry-interrupted-transfer-help-workflow-2026-10-14.webp" alt="Processus en quatre étapes : classer le transfert interrompu, reprendre seulement un téléchargement inchangé, recommencer une importation incomplète et vérifier le résultat CLOSE et les octets." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Processus en quatre étapes : classer le transfert interrompu, reprendre seulement un téléchargement inchangé, recommencer une importation incomplète et vérifier le résultat CLOSE et les octets. <a class="workflow-map-full" href="/screenshots/sftp-retry-interrupted-transfer-help-workflow-2026-10-14.webp" data-light-href="/screenshots/sftp-retry-interrupted-transfer-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/sftp-retry-interrupted-transfer-help-workflow-2026-10-14-dark.webp">Voir la capture en taille réelle</a>.</figcaption></figure>

Une importation interrompue avant un CLOSE réussi ne laisse normalement aucun fichier distant validé. Si le client a perdu la réponse après validation, un fichier complet ou une nouvelle version peut déjà exister. Inspectez dosya avant de relancer pour éviter un remplacement inutile.

## Étapes

1. Notez le sens en échec, importation ou téléchargement, les chemins source et destination, le dernier message du client et les tailles visibles des deux côtés. N’appuyez pas encore sur un bouton générique **Resume**.
2. Pour un téléchargement, vérifiez que le nom distant, la taille en octets et la version n’ont pas changé depuis le début de la copie locale partielle. Sinon, supprimez ou isolez le fichier local partiel et recommencez à l’octet zéro.
3. Reprenez un téléchargement inchangé via la lecture avec décalage du client. Comparez la taille finale et la somme de contrôle locale à une source fiable. Dès 64 Mio, dosya sert les grandes lectures depuis un cache de plages borné.
4. Pour une importation, inspectez le dossier cible dans **Fichiers** de dosya et relistez-le en SFTP. Gardez toute destination déjà complète. Sinon, recommencez le fichier local entier au décalage zéro sous un nom temporaire unique.
5. Attendez la réponse CLOSE finale de l’importation relancée. Comparez le nom et la taille dans la liste distante, puis retéléchargez le fichier pour vérifier sa somme de contrôle. Ne remplacez ou retirez une autre copie qu’après vérification.
6. En cas de réponse API 429, respectez le délai d’attente annoncé. Si CLOSE est ambigu après une erreur réseau ou 5xx, inspectez encore la destination avant une nouvelle écriture. Gardez les deux fichiers si leurs contenus diffèrent.

<figure class="help-screenshot"><a href="/screenshots/developer-sftp-overview-2026-10-13.webp"><img src="/screenshots/developer-sftp-overview-2026-10-13.webp" alt="Présentation SFTP dosya avec la carte Transfer montrant put et get, les deux sens à distinguer avant récupération." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Présentation SFTP dosya avec la carte Transfer montrant put et get, les deux sens à distinguer avant récupération. <a href="/screenshots/developer-sftp-overview-2026-10-13.webp">Voir la capture en taille réelle</a>.</figcaption></figure>

Une importation complète vers un nom existant suit l’écriture avec versions de dosya : elle peut remplacer les octets actuels en gardant une version antérieure selon les règles de conservation. Recommencer sous un nouveau nom préserve les octets actuels du fichier jusqu’à la fin de la vérification. La passerelle actuelle ne valide pas les importations vides.

Le plafond d’importation déployé est de 352 Mio. La politique de l’espace de travail, le stockage restant et les limites du rôle ou de l’identifiant peuvent bloquer un fichier plus petit. Au-delà du plafond actif, utilisez une autre méthode d’importation prise en charge, pas des astuces de décalage.

## Résultat attendu

Un téléchargement inchangé reprend jusqu’à produire un fichier local complet vérifié, ou une importation recommence à l’octet zéro et valide une seule copie distante vérifiée. Aucun préfixe partiel n’est traité comme une importation dosya valide.

## Guides associés

- [Connecter un client SFTP](/integrations/sftp-connect)
- [Résoudre un problème SFTP](/troubleshooting/sftp)
