---
{
  "articleId": "hc-sftp-host-key-warning",
  "locale": "fr",
  "revision": 2,
  "title": "Résolvez une alerte de clé d’hôte SFTP",
  "summary": "En cas d’alerte de clé d’hôte SFTP, arrêtez-vous, comparez l’empreinte du serveur à la valeur que nous publions, puis connectez-vous sans contourner les contrôles d’identité SSH.",
  "category": "integrations",
  "articleSlug": "sftp-host-key-warning",
  "status": "published",
  "lastReviewed": "2026-12-11",
  "verification": "Revue locale des sources le 14/10/2026 : apps/web/src/lib/integrations.ts, apps/ftp-server/src/sftp.ts, apps/ftp-server/src/config.ts, apps/help/src/content/articles/sftp-connect.md et apps/status/src/probes/sftp.ts. Aucune alerte de clé d’hôte n’a été testée dans un vrai client. L’empreinte de clé d’hôte de production (sftp.dosya.dev port 2222, ED25519, SHA256:on10rX3hp/rGeg5i9oZ6OUb5+mPgMKmvT/oH1U1k5Mw) a été vérifiée le 11/12/2026 avec ssh-keyscan sur la passerelle de production et correspond au fichier de clé présent sur la passerelle.",
  "related": [
    "hc-sftp-connect",
    "hc-sftp-restricted-key"
  ],
  "keywords": [
    "alerte de clé d’hôte SFTP",
    "opérations du client SFTP",
    "aide dosya",
    "intégration au stockage cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "3048475d536d0fa83243a0f407c747bfbce6d1bb82e8c196f19d1c40cebe0a5c"
}
---
Une alerte de clé d’hôte SSH concerne l’identité du serveur, pas votre mot de passe dosya ni votre clé API. Arrêtez-vous avant authentification si l’invite est inattendue, indique un autre hôte ou port, ou signale une clé enregistrée modifiée. Renouveler l’identifiant `dos_…` ne résout pas une différence de clé d’hôte.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/sftp-host-key-warning-help-workflow-2026-10-14.webp" data-light-href="/screenshots/sftp-host-key-warning-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/sftp-host-key-warning-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/sftp-host-key-warning-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/sftp-host-key-warning-help-workflow-2026-10-14.webp" alt="Processus en quatre étapes : annuler en cas d’alerte de clé d’hôte, vérifier l’adresse dosya, comparer l’empreinte à la valeur publiée, n’accepter qu’une correspondance exacte." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Processus en quatre étapes : annuler en cas d’alerte de clé d’hôte, vérifier l’adresse dosya, comparer l’empreinte à la valeur publiée, n’accepter qu’une correspondance exacte. <a class="workflow-map-full" href="/screenshots/sftp-host-key-warning-help-workflow-2026-10-14.webp" data-light-href="/screenshots/sftp-host-key-warning-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/sftp-host-key-warning-help-workflow-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

La cible de connexion en production est `sftp.dosya.dev`, port `2222`. Sa clé d’hôte est de type ED25519, avec l’empreinte `SHA256:on10rX3hp/rGeg5i9oZ6OUb5+mPgMKmvT/oH1U1k5Mw`. Nous publions cette valeur dans le centre d’aide accessible en HTTPS et dans notre livre blanc sur la sécurité, des canaux distincts de la connexion SSH. La commande `ssh-keyscan -p 2222 -t ed25519 sftp.dosya.dev | ssh-keygen -lf -` affiche la clé présentée sur votre chemin réseau. Elle ne prouve pas à elle seule que la clé appartient à dosya : c’est la comparaison avec la valeur publiée qui le prouve.

## Étapes

1. Annulez la connexion sans accepter la clé ni saisir la clé API utilisée comme mot de passe. Gardez l’hôte et le port exacts, l’algorithme de clé, l’empreinte, le nom du client et l’heure de l’invite.
2. Confirmez que le site enregistré vise `sftp.dosya.dev:2222`. Une alerte pour le port 22, une IP brute, un hôte de proxy, FTP ou FTPS ne vise pas le point d’accès SFTP dosya documenté.
3. Distinguez une première connexion, un nouvel appareil sans enregistrement de confiance et l’alerte **REMOTE HOST IDENTIFICATION HAS CHANGED!** sur un enregistrement existant. Le changement de clé présente plus de risques.
4. Comparez chaque caractère de l’empreinte affichée, ainsi que le type de clé, à la valeur publiée ci-dessus. OpenSSH l’affiche sous cette forme exacte, préfixe `SHA256:` compris. L’alerte ne peut pas servir de source de confirmation.
5. Si tout correspond, acceptez la clé dans le client initial et poursuivez l’authentification par mot de passe. Sinon, gardez la connexion fermée, n’envoyez pas la clé API et écrivez à security@dosya.dev en indiquant l’empreinte observée, l’heure et le réseau utilisé. Si nous changeons un jour la clé, le centre d’aide et le livre blanc l’annonceront à l’avance.
6. Après acceptation, connectez-vous avec l’adresse e-mail exacte du compte et la clé API dédiée, listez l’espace de travail voulu et faites un test en lecture seule. N’activez jamais durablement « accepter toute clé d’hôte » ni `StrictHostKeyChecking=no`.

<figure class="help-screenshot"><a href="/screenshots/developer-sftp-overview-2026-10-13.webp"><img src="/screenshots/developer-sftp-overview-2026-10-13.webp" alt="Vue SFTP dosya : commande du terminal au port 2222, dont l’hôte et le port doivent correspondre à ceux de l’invite de clé d’hôte." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Vue SFTP dosya : commande du terminal au port 2222, dont l’hôte et le port doivent correspondre à ceux de l’invite de clé d’hôte. <a href="/screenshots/developer-sftp-overview-2026-10-13.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

Une invite au premier usage peut être normale si le client n’a aucune clé d’hôte de confiance enregistrée. Une alerte de changement peut suivre une rotation légitime, mais effacer l’ancienne entrée avant vérification indépendante retire sa protection. Une interception réseau et un mauvais hôte enregistré produisent le même symptôme : l’invite seule ne les distingue pas.

Ne collez ni clés API, ni fichiers d’hôtes enregistrés, ni journaux complets dans un signalement. L’hôte, le port, l’algorithme, l’empreinte, l’horodatage, le réseau et la version du client suffisent à vérifier l’identité.

## Résultat attendu

Le client n’enregistre la clé d’hôte que si l’empreinte affichée correspond à la valeur publiée dans ce centre d’aide, puis s’authentifie sur `sftp.dosya.dev:2222`. En cas de différence, la session reste fermée et les identifiants ne sont pas envoyés.

## Guides associés

- [Connectez un client SFTP](/integrations/sftp-connect)
- [Connectez SFTP avec une clé restreinte](/integrations/sftp-restricted-key)