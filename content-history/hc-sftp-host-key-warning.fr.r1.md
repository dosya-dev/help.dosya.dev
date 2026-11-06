---
{
  "articleId": "hc-sftp-host-key-warning",
  "locale": "fr",
  "revision": 1,
  "title": "Résolvez une alerte de clé d’hôte SFTP",
  "summary": "Arrêtez-vous à l’alerte de clé d’hôte SFTP, vérifiez l’empreinte du serveur par un canal dosya fiable et connectez-vous sans contourner les contrôles d’identité SSH.",
  "category": "integrations",
  "articleSlug": "sftp-host-key-warning",
  "status": "published",
  "lastReviewed": "2026-10-29",
  "verification": "Revue locale des sources le 14/10/2026 : apps/web/src/lib/integrations.ts, apps/ftp-server/src/sftp.ts, apps/ftp-server/src/config.ts, apps/help/src/content/articles/sftp-connect.md et apps/status/src/probes/sftp.ts. Aucune empreinte de production certifiée ni invite réelle de clé d’hôte n’était disponible localement.",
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
  "sourceRevision": 5,
  "sourceHash": "d918ae14151998b6d8bec0d6023d37ed9aa92e85406bcd9dc27685deb539f482"
}
---
Une alerte de clé d’hôte SSH concerne l’identité du serveur, pas votre mot de passe dosya ni votre clé API. Arrêtez-vous avant authentification si l’invite est inattendue, indique un autre hôte ou port, ou signale une clé enregistrée modifiée. Renouveler l’identifiant `dos_…` ne résout pas une différence de clé d’hôte.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/sftp-host-key-warning-help-workflow-2026-10-14.webp" data-light-href="/screenshots/sftp-host-key-warning-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/sftp-host-key-warning-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/sftp-host-key-warning-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/sftp-host-key-warning-help-workflow-2026-10-14.webp" alt="Processus en quatre étapes : annuler à l’alerte de clé d’hôte, confirmer l’adresse dosya, obtenir séparément l’empreinte fiable et accepter seulement une correspondance exacte." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Processus en quatre étapes : annuler à l’alerte de clé d’hôte, confirmer l’adresse dosya, obtenir séparément l’empreinte fiable et accepter seulement une correspondance exacte. <a class="workflow-map-full" href="/screenshots/sftp-host-key-warning-help-workflow-2026-10-14.webp" data-light-href="/screenshots/sftp-host-key-warning-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/sftp-host-key-warning-help-workflow-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

La cible de connexion en production est `sftp.dosya.dev`, port `2222`. Le serveur charge sa clé d’hôte au démarrage, mais le dépôt ne contient pas d’empreinte de production certifiée que ce guide puisse publier. `ssh-keyscan` recueille la clé présentée sur le même chemin réseau, sans prouver à lui seul qu’elle appartient à dosya.

## Étapes

1. Annulez la connexion sans accepter la clé ni saisir la clé API utilisée comme mot de passe. Gardez l’hôte et le port exacts, l’algorithme de clé, l’empreinte, le nom du client et l’heure de l’invite.
2. Confirmez que le site enregistré vise `sftp.dosya.dev:2222`. Une alerte pour le port 22, une IP brute, un hôte de proxy, FTP ou FTPS ne vise pas le point d’accès SFTP dosya documenté.
3. Distinguez une première connexion, un nouvel appareil sans enregistrement de confiance et l’alerte **REMOTE HOST IDENTIFICATION HAS CHANGED!** sur un enregistrement existant. Le changement de clé présente plus de risques.
4. Obtenez l’empreinte actuelle de l’assistance dosya ou d’un administrateur par un canal de confiance distinct. Comparez chaque caractère et le type de clé. L’alerte ne peut pas servir de source de confirmation.
5. Si tout correspond, acceptez la clé dans le client initial et poursuivez l’authentification par mot de passe. Sinon, ou sans référence fiable, gardez la connexion fermée et envoyez les détails non secrets recueillis à l’assistance.
6. Après acceptation, connectez-vous avec l’adresse e-mail exacte du compte et la clé API dédiée, listez l’espace de travail voulu et faites un test en lecture seule. N’activez jamais durablement « accepter toute clé d’hôte » ni `StrictHostKeyChecking=no`.

<figure class="help-screenshot"><a href="/screenshots/developer-sftp-overview-2026-10-13.webp"><img src="/screenshots/developer-sftp-overview-2026-10-13.webp" alt="Vue SFTP dosya : commande du terminal au port 2222, dont l’hôte et le port doivent correspondre à ceux de l’invite de clé d’hôte." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Vue SFTP dosya : commande du terminal au port 2222, dont l’hôte et le port doivent correspondre à ceux de l’invite de clé d’hôte. <a href="/screenshots/developer-sftp-overview-2026-10-13.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

Une invite au premier usage peut être normale si le client n’a aucune clé d’hôte de confiance enregistrée. Une alerte de changement peut suivre une rotation légitime, mais effacer l’ancienne entrée avant vérification indépendante retire sa protection. Une interception réseau et un mauvais hôte enregistré produisent le même symptôme : l’invite seule ne les distingue pas.

Ne collez ni clés API, ni fichiers d’hôtes enregistrés, ni journaux complets dans une demande d’assistance publique. L’hôte, le port, l’algorithme, l’empreinte, l’horodatage et la version du client suffisent à vérifier l’identité.

## Résultat attendu

Le client n’enregistre une clé d’hôte qu’après correspondance avec une empreinte fournie indépendamment, puis s’authentifie sur `sftp.dosya.dev:2222`. En cas de différence, la session reste fermée et les identifiants ne sont pas envoyés.

## Guides associés

- [Connectez un client SFTP](/integrations/sftp-connect)
- [Connectez SFTP avec une clé restreinte](/integrations/sftp-restricted-key)