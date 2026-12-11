---
{
  "articleId": "hc-sftp-verify-host-key-change",
  "locale": "fr",
  "revision": 2,
  "title": "Vérifier un changement de clé d’hôte SFTP",
  "summary": "Quand la clé d’hôte SFTP change, comparez-la à l’empreinte que nous publions. Ne remplacez la clé enregistrée qu’en cas de correspondance exacte, puis reconnectez-vous en confiance.",
  "category": "integrations",
  "articleSlug": "sftp-verify-host-key-change",
  "status": "published",
  "lastReviewed": "2026-12-11",
  "verification": "Sources examinées localement le 2026-10-14 dans apps/web/src/lib/integrations.ts, apps/ftp-server/src/sftp.ts, apps/ftp-server/src/config.ts, apps/status/src/probes/sftp.ts et apps/help/src/content/articles/sftp-connect.md. Aucune rotation réelle n’a été testée. L’empreinte de clé d’hôte de production (sftp.dosya.dev port 2222, ED25519, SHA256:on10rX3hp/rGeg5i9oZ6OUb5+mPgMKmvT/oH1U1k5Mw) a été vérifiée le 2026-12-11 avec ssh-keyscan sur la passerelle de production et correspond au fichier de clé présent sur la passerelle.",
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
  "sourceRevision": 6,
  "sourceHash": "980b0e32f2559aa853cd44dca9a9b60645a7247577a174ac5836c25129525b6f"
}
---
**REMOTE HOST IDENTIFICATION HAS CHANGED!** indique que la clé du serveur diffère de celle enregistrée pour cet hôte et ce port. Cela peut venir d’une rotation légitime, d’un alias obsolète ou d’une connexion au mauvais serveur, mais aussi d’une interception. Ne supprimez pas l’entrée enregistrée tant que la nouvelle empreinte ne correspond pas à la valeur que nous publions.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/sftp-verify-host-key-change-help-workflow-2026-10-14.webp" data-light-href="/screenshots/sftp-verify-host-key-change-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/sftp-verify-host-key-change-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/sftp-verify-host-key-change-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/sftp-verify-host-key-change-help-workflow-2026-10-14.webp" alt="Processus en quatre étapes : annuler la session dont la clé a changé, vérifier le point de terminaison, comparer chaque caractère à l’empreinte publiée, ne remplacer que l’enregistrement vérifié." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Processus en quatre étapes : annuler la session dont la clé a changé, vérifier le point de terminaison, comparer chaque caractère à l’empreinte publiée, ne remplacer que l’enregistrement vérifié. <a class="workflow-map-full" href="/screenshots/sftp-verify-host-key-change-help-workflow-2026-10-14.webp" data-light-href="/screenshots/sftp-verify-host-key-change-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/sftp-verify-host-key-change-help-workflow-2026-10-14-dark.webp">Voir la capture en taille réelle</a>.</figcaption></figure>

La cible documentée de dosya est `sftp.dosya.dev`, port `2222`, avec une clé d’hôte ED25519 dont l’empreinte est `SHA256:on10rX3hp/rGeg5i9oZ6OUb5+mPgMKmvT/oH1U1k5Mw`. Nous publions cette valeur dans le centre d’aide et dans notre livre blanc sur la sécurité. Si nous changeons un jour la clé, ces deux sources l’annonceront à l’avance. Les enregistrements d’hôtes connus pour des ports non standard sont souvent indexés par nom d’hôte et port : vérifiez l’entrée contestée par le client.

## Étapes

1. Annulez la connexion avant d’envoyer la clé API utilisée comme mot de passe et associée à l’adresse e-mail du compte. Gardez le texte d’avertissement, l’algorithme et l’empreinte présentés, le nom d’hôte, le port, la version du client et l’heure.
2. Inspectez le site enregistré : alias, adresse IP brute, proxy ou port 22. Corriger un mauvais point de terminaison est plus sûr que modifier la confiance pour le mauvais hôte.
3. Comparez la nouvelle empreinte, caractère par caractère, à la valeur publiée : ED25519, `SHA256:on10rX3hp/rGeg5i9oZ6OUb5+mPgMKmvT/oH1U1k5Mw`. Pour afficher la clé que présente votre chemin réseau, lancez `ssh-keyscan -p 2222 -t ed25519 sftp.dosya.dev | ssh-keygen -lf -`. Cette commande seule ne prouve rien : c’est la comparaison qui fait foi.
4. Toute différence avec la valeur publiée fait échouer le contrôle, qu’il s’agisse d’un seul caractère ou du type de clé. Conservez l’ancien enregistrement de confiance, laissez la connexion fermée, n’envoyez pas la clé API et écrivez à security@dosya.dev en indiquant l’empreinte observée, l’heure et le réseau utilisé.
5. Si, et seulement si, la nouvelle valeur correspond à l’empreinte publiée, retirez ou remplacez l’entrée unique de `sftp.dosya.dev:2222` dans le gestionnaire de clés d’hôte du client. N’effacez pas toute la base d’hôtes connus et n’activez pas la confiance automatique.
6. Reconnectez-vous, vérifiez que l’invite affiche la clé confirmée, authentifiez-vous avec la clé API dédiée et listez l’espace de travail en lecture seule. Signalez immédiatement tout second changement.

<figure class="help-screenshot"><a href="/screenshots/developer-sftp-overview-2026-10-13.webp"><img src="/screenshots/developer-sftp-overview-2026-10-13.webp" alt="Présentation SFTP dosya montrant le point de terminaison documenté sur le port 2222, vérifié avant de changer la clé d’hôte enregistrée." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Présentation SFTP dosya montrant le point de terminaison documenté sur le port 2222, vérifié avant de changer la clé d’hôte enregistrée. <a href="/screenshots/developer-sftp-overview-2026-10-13.webp">Voir la capture en taille réelle</a>.</figcaption></figure>

Changer la clé d’hôte SSH enregistrée ne change ni la validité, ni la portée, ni la restriction à un espace de travail, ni les droits du rôle de la clé API. Inversement, révoquer une clé API ne met pas à jour la confiance SSH. Ces contrôles d’identité sont indépendants.

Ne nous envoyez ni secret `dos_…`, ni configuration complète du client, ni base privée d’hôtes connus. Les empreintes publiques ancienne et nouvelle, l’algorithme, le point de terminaison, l’horodatage, le réseau et le nom du client suffisent pour examiner une différence.

## Résultat attendu

L’entrée de confiance enregistrée ne change que si la nouvelle empreinte correspond à la valeur publiée dans ce centre d’aide. La connexion suivante atteint `sftp.dosya.dev:2222`, présente la clé vérifiée et liste l’espace de travail sans risque.

## Guides associés

- [Connecter un client SFTP](/integrations/sftp-connect)
- [Résoudre un problème SFTP](/troubleshooting/sftp)
