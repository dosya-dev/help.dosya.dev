---
{
  "articleId": "hc-sftp-verify-host-key-change",
  "locale": "fr",
  "revision": 1,
  "title": "Vérifier un changement de clé d’hôte SFTP",
  "summary": "Vérifiez une clé d’hôte SFTP modifiée par un canal dosya fiable. Ne remplacez la clé enregistrée qu’après correspondance exacte, puis reconnectez-vous en confiance.",
  "category": "integrations",
  "articleSlug": "sftp-verify-host-key-change",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Sources examinées localement le 2026-10-14 dans apps/web/src/lib/integrations.ts, apps/ftp-server/src/sftp.ts, apps/ftp-server/src/config.ts, apps/status/src/probes/sftp.ts et apps/help/src/content/articles/sftp-connect.md. L’empreinte de production et une rotation réelle n’ont pas été vérifiées.",
  "related": [
    "hc-sftp-connect",
    "hc-sftp-troubleshoot"
  ],
  "keywords": [
    "vérifier un changement de clé d’hôte SFTP",
    "fiabilité de la connexion SFTP",
    "aide dosya",
    "intégration du stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "5a36b9186a8c80a0cc4eb602eca9131636303a4e93388df054ade725335abafb"
}
---
**REMOTE HOST IDENTIFICATION HAS CHANGED!** indique que la clé du serveur diffère de celle enregistrée pour cet hôte et ce port. Cela peut venir d’une rotation légitime, d’un alias obsolète ou d’une connexion au mauvais serveur, mais aussi d’une interception. Ne supprimez pas l’enregistrement tant qu’une comparaison fiable n’explique pas le changement.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/sftp-verify-host-key-change-help-workflow-2026-10-14.webp" data-light-href="/screenshots/sftp-verify-host-key-change-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/sftp-verify-host-key-change-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/sftp-verify-host-key-change-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/sftp-verify-host-key-change-help-workflow-2026-10-14.webp" alt="Processus en quatre étapes : annuler la session à clé modifiée, demander séparément l’empreinte de production, comparer chaque caractère et remplacer seulement l’enregistrement vérifié." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Processus en quatre étapes : annuler la session à clé modifiée, demander séparément l’empreinte de production, comparer chaque caractère et remplacer seulement l’enregistrement vérifié. <a class="workflow-map-full" href="/screenshots/sftp-verify-host-key-change-help-workflow-2026-10-14.webp" data-light-href="/screenshots/sftp-verify-host-key-change-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/sftp-verify-host-key-change-help-workflow-2026-10-14-dark.webp">Voir la capture en taille réelle</a>.</figcaption></figure>

La cible documentée de dosya est `sftp.dosya.dev`, port `2222`. Les enregistrements d’hôtes connus pour des ports non standard sont souvent indexés par nom d’hôte et port : vérifiez l’entrée contestée par le client. Le dépôt contient la configuration de démarrage du serveur, mais aucune empreinte de production certifiée.

## Étapes

1. Annulez la connexion avant d’envoyer la clé API utilisée comme mot de passe et associée à l’adresse e-mail du compte. Gardez le texte d’avertissement, l’algorithme et l’empreinte présentés, le nom d’hôte, le port, la version du client et l’heure.
2. Inspectez le site enregistré : alias, adresse IP brute, proxy ou port 22. Corriger un mauvais point de terminaison est plus sûr que modifier la confiance pour le mauvais hôte.
3. Demandez l’empreinte de production actuelle à l’assistance dosya ou à votre administrateur via un canal distinct de cette connexion SFTP. Demandez si une rotation était prévue et quel type de clé doit être présenté.
4. Comparez l’empreinte fiable à la nouvelle valeur, caractère par caractère. Un autre algorithme ou un seul caractère différent fait échouer le contrôle. Gardez l’ancien enregistrement de confiance et la connexion fermée.
5. Après correspondance exacte seulement, retirez ou remplacez l’unique entrée de `sftp.dosya.dev:2222` via le gestionnaire de clés d’hôte du client. N’effacez pas toute la base d’hôtes connus et n’activez pas la confiance automatique.
6. Reconnectez-vous, vérifiez que l’invite affiche la clé confirmée, authentifiez-vous avec la clé API dédiée et listez l’espace de travail en lecture seule. Signalez immédiatement tout second changement.

<figure class="help-screenshot"><a href="/screenshots/developer-sftp-overview-2026-10-13.webp"><img src="/screenshots/developer-sftp-overview-2026-10-13.webp" alt="Présentation SFTP dosya montrant le point de terminaison documenté sur le port 2222, vérifié avant de changer la clé d’hôte enregistrée." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Présentation SFTP dosya montrant le point de terminaison documenté sur le port 2222, vérifié avant de changer la clé d’hôte enregistrée. <a href="/screenshots/developer-sftp-overview-2026-10-13.webp">Voir la capture en taille réelle</a>.</figcaption></figure>

Changer la clé d’hôte SSH enregistrée ne change ni la validité, ni la portée, ni la restriction à un espace de travail, ni les droits du rôle de la clé API. Inversement, révoquer une clé API ne met pas à jour la confiance SSH. Ces contrôles d’identité sont indépendants.

N’envoyez à l’assistance ni secret `dos_…`, ni configuration complète du client, ni base privée d’hôtes connus. Les empreintes publiques ancienne et nouvelle, l’algorithme, le point de terminaison, l’horodatage et le nom du client suffisent pour décider de la vérification.

## Résultat attendu

L’entrée de confiance enregistrée change seulement après correspondance de la nouvelle empreinte avec une valeur dosya confirmée séparément. La connexion suivante atteint `sftp.dosya.dev:2222`, présente la clé vérifiée et liste l’espace de travail sans risque.

## Guides associés

- [Connecter un client SFTP](/integrations/sftp-connect)
- [Résoudre un problème SFTP](/troubleshooting/sftp)
