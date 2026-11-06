---
{
  "articleId": "hc-sftp-resolve-authentication-failure",
  "locale": "fr",
  "revision": 1,
  "title": "Résoudre un échec d’authentification SFTP",
  "summary": "Corrigez les échecs d’authentification SFTP dosya : adresse e-mail exacte, restrictions de clé API, blocages IP temporaires et méthode d’authentification exclusivement par mot de passe.",
  "category": "integrations",
  "articleSlug": "sftp-resolve-authentication-failure",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Sources examinées localement le 2026-10-14 dans apps/web/src/pages/integrations/sftp.tsx, apps/web/src/lib/integrations.ts, apps/web/src/components/api-keys/create-key-dialog.tsx, apps/ftp-server/src/sftp.ts, apps/ftp-server/src/api.ts et apps/ftp-server/src/config.ts. Aucune authentification tentée en production.",
  "related": [
    "hc-sftp-connect",
    "hc-sftp-troubleshoot"
  ],
  "keywords": [
    "résoudre un échec d’authentification SFTP",
    "fiabilité de la connexion SFTP",
    "aide dosya",
    "intégration du stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "169157ae947c6e5462c3656e39f82db9de52734e9550ead525dba725d5607647"
}
---
SFTP dosya accepte seulement l’authentification par mot de passe. Le nom d’utilisateur doit être l’adresse e-mail exacte du propriétaire de la clé API ; le mot de passe, la valeur complète commençant par `dos_`. Le mot de passe du compte, une clé privée SSH, la méthode par clé publique, un nom d’espace de travail ou l’adresse e-mail d’un autre membre sont refusés.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/sftp-resolve-authentication-failure-help-workflow-2026-10-14.webp" data-light-href="/screenshots/sftp-resolve-authentication-failure-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/sftp-resolve-authentication-failure-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/sftp-resolve-authentication-failure-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/sftp-resolve-authentication-failure-help-workflow-2026-10-14.webp" alt="Processus en quatre étapes : vérifier l’authentification SFTP par mot de passe et l’adresse e-mail exacte du propriétaire de la clé, retirer les restrictions incompatibles et attendre la fin du blocage de 15 minutes." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Processus en quatre étapes : vérifier l’authentification SFTP par mot de passe et l’adresse e-mail exacte du propriétaire de la clé, retirer les restrictions incompatibles et attendre la fin du blocage de 15 minutes. <a class="workflow-map-full" href="/screenshots/sftp-resolve-authentication-failure-help-workflow-2026-10-14.webp" data-light-href="/screenshots/sftp-resolve-authentication-failure-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/sftp-resolve-authentication-failure-help-workflow-2026-10-14-dark.webp">Voir la capture en taille réelle</a>.</figcaption></figure>

Distinguez l’échec de connexion du refus ultérieur d’un chemin. L’authentification peut réussir, mais un espace de travail rester masqué ou renvoyer **Permission denied** si le rôle n’autorise pas SFTP. Changer de client ne contourne pas cette restriction d’espace.

## Étapes

1. Vérifiez que le profil utilise SFTP sur `sftp.dosya.dev`, port `2222`, avec authentification par mot de passe, sans réglage imposant une clé publique SSH. Le port 22 ou le protocole FTP sortent de ce service.
2. Dans **Profil → Clés API**, repérez la clé par son nom ou son préfixe visible. Vérifiez qu’elle n’est ni expirée ni révoquée. Saisissez l’adresse e-mail du propriétaire en respectant exactement la casse renvoyée par dosya pour cette clé.
3. Développez les restrictions. **Protocoles** doit inclure SFTP. Un ancrage **Dossier** ou des **Plages IP autorisées** non vides rendent l’identifiant incompatible. Une restriction à un espace de travail doit désigner celui à utiliser.
4. Vérifiez les horaires actifs et les conditions d’utilisation. Le secret doit être la valeur complète `dos_…` affichée une seule fois, pas le préfixe masqué visible ensuite. Ne l’affichez jamais dans un argument de terminal ou un journal de dépannage.
5. Arrêtez les essais répétés après plusieurs échecs. Cinq refus d’identifiants depuis une adresse en une minute déclenchent un blocage de 15 minutes. Corrigez le profil, puis attendez la fin du délai complet.
6. Reconnectez-vous une fois. Si la connexion réussit, lancez `ls` et entrez dans l’espace de travail. Sinon, notez l’horodatage et si le client signale un délai dépassé ou un mot de passe refusé. Révoquez et recréez ensuite la clé dédiée plutôt que de continuer les essais.

<figure class="help-screenshot"><a href="/screenshots/developer-sftp-overview-2026-10-13.webp"><img src="/screenshots/developer-sftp-overview-2026-10-13.webp" alt="Page SFTP dosya montrant Get API Key puis la commande de connexion avec l’adresse e-mail et l’hôte sur le port 2222." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Page SFTP dosya montrant Get API Key puis la commande de connexion avec l’adresse e-mail et l’hôte sur le port 2222. <a href="/screenshots/developer-sftp-overview-2026-10-13.webp">Voir la capture en taille réelle</a>.</figcaption></figure>

Le serveur termine les tentatives d’authentification inachevées après 30 secondes. Un dépassement de délai côté serveur ou une erreur 5xx peut entraîner le refus de la session, mais ces erreurs de disponibilité ne comptent pas comme mauvais identifiants : réessayer plus tard peut réussir. Les réponses API 401 et 403 pour clé incompatible comptent dans le blocage de l’adresse.

Après connexion, **access to that workspace is not permitted for this credential** indique un problème d’appartenance ou de `access_sftp`. Demandez à un propriétaire ou administrateur de corriger le rôle au lieu d’élargir une clé API sans rapport.

## Résultat attendu

Une connexion corrigée s’authentifie avec l’adresse e-mail exacte et la clé API, puis liste les espaces de travail autorisés par la clé et le rôle. Si elle reste impossible, les preuves distinguent le refus d’identifiants, le blocage temporaire et le délai de service dépassé, sans exposer le secret.

## Guides associés

- [Connecter un client SFTP](/integrations/sftp-connect)
- [Résoudre un problème SFTP](/troubleshooting/sftp)
