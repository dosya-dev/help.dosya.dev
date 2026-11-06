---
{
  "articleId": "hc-sftp-restricted-key",
  "locale": "fr",
  "revision": 1,
  "title": "Connectez SFTP avec une clé restreinte",
  "summary": "Créez une clé API dosya réservée à SFTP, connectez-vous au port 2222 avec l’adresse e-mail du compte et identifiez les restrictions qui bloquent l’authentification.",
  "category": "integrations",
  "articleSlug": "sftp-restricted-key",
  "status": "published",
  "lastReviewed": "2026-10-29",
  "verification": "Revue locale des sources le 14/10/2026 : apps/web/src/pages/integrations/sftp.tsx, apps/web/src/lib/integrations.ts, apps/web/src/components/api-keys/create-key-dialog.tsx, apps/api/src/lib/access/anchor.ts, apps/ftp-server/src/api.ts, apps/ftp-server/src/access.ts et apps/ftp-server/src/sftp.ts. Aucune connexion SFTP de production tentée. Correction ciblée vérifiée le 23/10/2026 sur apps/ftp-server/src/api.ts, apps/ftp-server/src/access.ts, apps/ftp-server/src/config.ts, apps/api/src/lib/api-key-auth.ts et apps/api/src/lib/kv-cache.ts. Durées de cache SFTP distinguées de la propagation des caches d’autorisation API. Latence de liste configurable et remplacement de version précisés si applicable. Date de revue complète et captures gardent leur portée initiale. Aucune action en production.",
  "related": [
    "hc-webdav-connect",
    "hc-api-key-protocols"
  ],
  "keywords": [
    "clé SFTP restreinte",
    "clé API réservée à SFTP",
    "connexion sftp.dosya.dev port 2222",
    "transfert sécurisé de stockage cloud"
  ],
  "sourceRevision": 7,
  "sourceHash": "1e52d2795ef343b02f7359d5ea8d8008d71912d99f472d64415ed573749e2db3"
}
---
SFTP dosya utilise une clé API pour l’authentification par mot de passe, pas une clé privée SSH. Votre adresse e-mail dosya est le nom d’utilisateur et la clé API `dos_…` complète se saisit à l’invite du mot de passe.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/sftp-restricted-key-workflow-map-2026-10-14.webp" data-light-href="/screenshots/sftp-restricted-key-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/sftp-restricted-key-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/sftp-restricted-key-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/sftp-restricted-key-workflow-map-2026-10-14.webp" alt="Processus SFTP : identifiant limité au protocole, restriction à un espace de travail facultative, connexion avec l’adresse e-mail, port 2222 et liste d’un espace autorisé." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Limitez l’identifiant à SFTP, laissez désactivées les restrictions incompatibles de dossier et d’IP, puis vérifiez que l’espace de travail voulu peut être listé. <a class="workflow-map-full" href="/screenshots/sftp-restricted-key-workflow-map-2026-10-14.webp" data-light-href="/screenshots/sftp-restricted-key-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/sftp-restricted-key-workflow-map-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Créez des restrictions compatibles

Dans **Profil → Clés API**, créez un identifiant dédié et ouvrez **Restrictions et expiration** :

1. Sous **Quel périmètre d’accès ? → Protocoles**, choisissez **Uniquement les protocoles choisis**, puis cochez uniquement **SFTP**. Le formulaire précise que les protocoles non cochés refuseront la clé.
2. Utilisez **Espace** pour limiter l’identifiant à un espace de travail au besoin. Cette restriction à un espace de travail est acceptée en SFTP et empêche la clé d’atteindre les autres.
3. Ne choisissez pas d’ancrage **Dossier**. Les identifiants ancrés à un dossier ne fonctionnent que sur WebDAV et la passerelle S3. SFTP les refuse volontairement.
4. Laissez **Plages IP autorisées** vide. Le formulaire avertit **SFTP cesse de fonctionner avec cette clé**, car le serveur SFTP appelle l’API pour vous sans pouvoir présenter votre adresse client.
5. **Horaires autorisés :** une plage hebdomadaire facultative s’applique à l’identifiant. Hors plage, attendez-vous à un refus d’authentification ou d’opération.
6. Choisissez **Read only** pour lister et télécharger. Réservez **Accès total** aux clients devant importer, créer des dossiers, renommer, déplacer ou supprimer. Le rôle de l’espace de travail peut encore refuser ces actions.

Votre rôle dans chaque espace de travail visible doit autoriser `access_sftp`. La page affiche **Votre rôle ne permet pas d’utiliser SFTP** si l’espace de travail actif le refuse. Le propriétaire ou un administrateur doit modifier le rôle. Une autre clé ne contourne pas ce droit.

## Étapes

1. Depuis un terminal, lancez la connexion `sftp` documentée :

   ```sh
   sftp -P 2222 your-email@example.com@sftp.dosya.dev
   ```

2. Saisissez la clé API `dos_…` à l’invite du mot de passe. Ne la mettez pas dans la commande : l’historique du terminal et les sorties de processus peuvent l’exposer.
3. À l’invite `sftp>`, lancez `ls` pour voir les racines autorisées par l’identifiant et vos appartenances aux espaces de travail.
4. Entrez dans l’espace de travail imposé ou voulu, listez un chemin connu et téléchargez un fichier test sans risque avec `get`.
5. Si la clé est en accès total et que l’écriture est nécessaire, importez un petit fichier temporaire avec `put`, vérifiez-le dans Fichiers dosya puis retirez le fichier test par une voie approuvée.

Pour enregistrer un raccourci OpenSSH, utilisez :

```text
Host dosya
    HostName sftp.dosya.dev
    Port 2222
    User your-email@example.com
```

Lancez ensuite `sftp dosya` et saisissez la clé API à l’invite.

<figure class="help-screenshot"><a href="/screenshots/developer-sftp-overview-2026-10-13.webp"><img src="/screenshots/developer-sftp-overview-2026-10-13.webp" alt="Intégration SFTP dosya : hôte sftp.dosya.dev, port 2222, adresse e-mail comme nom d’utilisateur et clé API comme mot de passe." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Reprenez exactement les valeurs SFTP : hôte `sftp.dosya.dev`, port `2222`, adresse e-mail du propriétaire de la clé comme nom d’utilisateur et clé API complète comme mot de passe. <a href="/screenshots/developer-sftp-overview-2026-10-13.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Dépannage

- Un refus immédiat du mot de passe peut indiquer une clé invalide/révoquée, un nom d’utilisateur différent de l’adresse e-mail du propriétaire, SFTP exclu, un ancrage de dossier, une restriction d’IP ou une plage horaire inactive.
- Cinq échecs d’authentification depuis une adresse en **1 minute** déclenchent un blocage IP temporaire de **15 minutes**. Corrigez l’identifiant sans multiplier les essais.
- Une connexion réussie puis un chemin d’espace de travail refusé indique un espace non autorisé par la restriction de la clé, hors du périmètre autorisé par votre appartenance ou où votre rôle n’autorise pas SFTP.
- Une clé en lecture seule se connecte et télécharge mais refuse l’écriture. **Accès total** ne contourne ni les droits d’importation/suppression de l’espace de travail ni les verrous.
- dosya n’expose que le sous-système SFTP. L’accès au shell et l’exécution distante sont refusés : `ssh host command` n’est pas un test de connexion pris en charge.
- SFTP garde les connexions réussies en cache jusqu’à **60 secondes**, avec des caches d’autorisation API distincts. Ce n’est pas un délai total garanti de révocation. Après propagation, vérifiez le refus par une nouvelle connexion et une opération sans risque. Les opérations existantes revérifient aussi l’accès à l’espace de travail aux points sensibles.

Révoquer ou laisser expirer la clé API coupe les accès futurs, sans supprimer les fichiers transférés. Une suppression effectuée dans une session autorisée en accès total modifie réellement le cloud. Sa récupération dépend du mécanisme de conservation dosya applicable, s’il existe.

## Résultat attendu

Le client s’authentifie sur `sftp.dosya.dev:2222`, ne liste que les espaces de travail autorisés par la restriction de clé et l’accès actuel du membre, et ne permet que les opérations autorisées par le périmètre de la clé API et le rôle.

## Guides associés

- [Connectez-vous avec WebDAV](/integrations/webdav)
- [Limitez l’accès aux protocoles](/developers/api-key-protocols)