---
{
  "articleId": "hc-sftp-connect",
  "locale": "fr",
  "revision": 2,
  "title": "Connectez un client SFTP",
  "summary": "Réglez l’hôte, le port et le mot de passe SFTP, vérifiez la clé d’hôte SSH et testez les transferts de l’espace de travail dans les limites de la passerelle.",
  "category": "integrations",
  "articleSlug": "sftp-connect",
  "status": "published",
  "lastReviewed": "2026-12-11",
  "verification": "Revu le 14/10/2026 sur apps/web/src/pages/integrations/sftp.tsx ; apps/web/src/lib/integrations.ts ; apps/web/src/components/api-keys/create-key-dialog.tsx ; src/pages/developer/sftp.astro ; apps/ftp-server/src/sftp.ts ; apps/ftp-server/src/api.ts ; apps/ftp-server/src/vfs.ts ; apps/ftp-server/src/config.ts ; apps/ftp-server/src/access.ts ; apps/ftp-server/src/memory-limit.ts ; apps/ftp-server/src/streaming-writer.ts ; apps/ftp-server/dosya-sftp.service ; apps/api/src/middleware.ts ; apps/api/src/middleware.sftp-metering.unit.test.ts ; apps/api/src/lib/usage/plan-limits.ts ; apps/api/src/lib/upload/open.ts ; apps/api/src/lib/upload/finalize-session.ts ; apps/api/src/lib/versioned-write.ts ; apps/api/src/pages/api/files/[id]/index.ts ; apps/api/src/lib/folder-trash.ts ; apps/api/src/pages/api/internal/files/purge-trash.ts ; apps/api/src/pages/api/internal/files/trim-versions.ts. Procédure de connexion et schéma établis à partir des sources, sans test sur un client réel. L’empreinte de clé d’hôte de production (sftp.dosya.dev port 2222, ED25519, SHA256:on10rX3hp/rGeg5i9oZ6OUb5+mPgMKmvT/oH1U1k5Mw) a été vérifiée le 11/12/2026 avec ssh-keyscan sur la passerelle de production et correspond au fichier de clé présent sur la passerelle. OPEN/CLOSE inspectés : les descripteurs d’écriture commencent vides, CLOSE à zéro octet n’importe rien et la passerelle actuelle ne permet pas de reprise durable d’importation. Références officielles : https://man.openbsd.org/sftp.1 ; https://man.openbsd.org/ssh_config.5. Correction ciblée vérifiée le 23/10/2026 sur apps/ftp-server/src/api.ts, apps/ftp-server/src/access.ts, apps/ftp-server/src/config.ts, apps/api/src/lib/api-key-auth.ts et apps/api/src/lib/kv-cache.ts. Durées de cache SFTP distinguées de la propagation des caches d’autorisation API. Latence de liste configurable et remplacement de version précisés si applicable. Date de revue complète et captures gardent leur portée initiale. Aucune action en production.",
  "related": [
    "hc-api-key-protocols",
    "hc-api-key-folder"
  ],
  "keywords": [
    "connexion SFTP",
    "hôte SFTP",
    "identifiant SFTP",
    "stockage cloud"
  ],
  "sourceRevision": 8,
  "sourceHash": "4f6c993d0ef4f90039c09d23ab38269ba18f5e5dd73778ca53b40cc92c361555"
}
---
Connectez-vous à **sftp.dosya.dev**, port **2222**, en **SFTP sur SSH**. Utilisez l’adresse e-mail de votre compte dosya et une clé API complète comme mot de passe. Ce service ne gère que les fichiers : ni FTP, ni FTPS, ni interpréteur SSH interactif.

## Créez les identifiants utilisables par ce client

Dans l’application web, choisissez l’espace de travail et ouvrez **Intégrations → SFTP**. Si **Votre rôle ne permet pas d’utiliser SFTP** apparaît, demandez l’accès au propriétaire ou à l’administrateur avant de créer un profil client. Le rôle distingue l’accès SFTP des droits d’importation, de téléchargement et de suppression.

Ouvrez **Profil → Clés API → Créer une clé API**. Sous **À quoi sert-elle ?**, nommez la clé pour cet ordinateur. Choisissez **Read only** pour lister et télécharger, ou **Accès total** pour importer et gérer. Sélectionnez **Restrictions et expiration → Quel périmètre d’accès ? → Protocoles → Uniquement les protocoles choisis**, cochez **SFTP** et la restriction **Espace** voulue. Générez la clé et conservez son secret affiché une seule fois en lieu privé.

Ne choisissez pas **Choisir un dossier…** pour un identifiant SFTP : les clés ancrées à un dossier sont refusées par ce protocole. Les clés restreintes à un espace de travail sont acceptées. **Importation uniquement** ne permet pas les requêtes de liste de ce guide de connexion. Évitez aussi les restrictions d’IP : la passerelle appelle l’API pour vous. Celle-ci ne peut vérifier votre adresse originale et refuse une clé restreinte par IP. L’expiration, les horaires actifs et les restrictions d’usage applicables restent à respecter.

## Configurez la connexion

| Paramètre client | Valeur dosya |
| --- | --- |
| Protocole | SFTP / SSH File Transfer Protocol |
| Hôte | `sftp.dosya.dev` |
| Port | `2222` |
| Utilisateur | Adresse e-mail du propriétaire de la clé, casse identique |
| Authentification | Mot de passe |
| Mot de passe | Clé API `dos_…` complète |
| Dossier initial | `/` pour la liste des espaces de travail |

Le serveur accepte l’authentification par mot de passe, pas par clé publique SSH. Votre adresse e-mail n’est pas un nom d’espace de travail. Le mot de passe du compte ne permet pas cet accès. Enregistrez la clé uniquement dans le magasin privé d’identifiants du client.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/sftp-connect-process-2026-10-14.webp" data-light-href="/screenshots/sftp-connect-process-2026-10-14.webp" data-dark-href="/screenshots/sftp-connect-process-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/sftp-connect-process-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/sftp-connect-process-2026-10-14.webp" alt="Connexion SFTP : hôte sftp.dosya.dev, port 2222, vérification de clé d’hôte, choix d’espace de travail et comparaison des octets de test." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Utilisez l’authentification par mot de passe avec la clé API, puis choisissez l’espace de travail avant le transfert test. <a class="workflow-map-full" href="/screenshots/sftp-connect-process-2026-10-14.webp" data-light-href="/screenshots/sftp-connect-process-2026-10-14.webp" data-dark-href="/screenshots/sftp-connect-process-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

Avec OpenSSH, séparez l’adresse e-mail de l’hôte avec l’option utilisateur SSH :

```sh
sftp -P 2222 -o User=you@example.com -o PreferredAuthentications=password -o PubkeyAuthentication=no sftp.dosya.dev
```

Remplacez l’adresse e-mail donnée en exemple par la vôtre. Saisissez la clé API seulement à l’invite du mot de passe. Les commandes, les scripts et l’historique du terminal ne doivent contenir aucun secret. `-P` choisit le port SFTP. `-p` en minuscule a un autre sens. Installez le client sur votre ordinateur.

## Vérifiez l’hôte avant l’authentification

Lors de la première connexion, le client affiche l’empreinte de clé d’hôte SSH du serveur et vous demande si vous lui faites confiance. La clé d’hôte identifie le serveur, la clé API votre compte. Nous publions l’empreinte de la clé de production ici, dans le centre d’aide accessible en HTTPS, ainsi que dans notre livre blanc sur la sécurité. Ces deux sources sont indépendantes de la connexion SSH elle-même.

| Hôte et port | Type de clé | Empreinte |
| --- | --- | --- |
| `sftp.dosya.dev`, port `2222` | ED25519 | `SHA256:on10rX3hp/rGeg5i9oZ6OUb5+mPgMKmvT/oH1U1k5Mw` |

Avant d’accepter, comparez caractère par caractère l’empreinte affichée par votre client à cette valeur. OpenSSH l’affiche sous cette forme exacte, préfixe `SHA256:` compris. Pour l’obtenir avant de vous connecter, exécutez `ssh-keyscan -p 2222 -t ed25519 sftp.dosya.dev | ssh-keygen -lf -`. Cette commande ne fait que récupérer la clé présentée sur votre chemin réseau : c’est la comparaison avec la valeur publiée qui prouve l’identité du serveur.

Si l’empreinte diffère, ne vous connectez pas et n’envoyez pas votre clé API. Écrivez à security@dosya.dev en indiquant l’empreinte observée, l’heure et le réseau utilisé. Si nous changeons un jour cette clé, le centre d’aide et le livre blanc l’annonceront à l’avance.

Si **REMOTE HOST IDENTIFICATION HAS CHANGED!** apparaît, arrêtez-vous et comparez la nouvelle empreinte à la valeur publiée avant de modifier les entrées d’hôtes connus. N’utilisez pas `StrictHostKeyChecking=no` comme solution courante. La confiance enregistrée est indépendante du mot de passe client. Changer la clé API ne résout pas une différence de clé d’hôte.

## Étapes : parcourez et vérifiez un transfert

1. Connectez-vous, puis utilisez `pwd` et `ls`. À `/`, SFTP liste les espaces de travail accessibles à cette clé et ce rôle, sans collections All ni vues intelligentes WebDAV.
2. Utilisez `cd "My Workspace"` avec un nom listé. L’identifiant lisible de l’espace de travail fonctionne aussi. `ls` affiche ses dossiers et fichiers réels.
3. Entrez dans un dossier de destination existant, ou créez-en un temporaire avec `mkdir "sftp-check"` si autorisé. La racine SFTP ne permet pas de créer des espaces de travail.
4. Importez un échantillon local non vide au nom unique avec `put sample.txt sftp-check-20261014.txt`. Attendez la fin et la réponse finale de fermeture éventuelle. La passerelle valide l’importation à la fermeture : 100 % peut précéder la fin cloud.
5. Vérifiez le nom et la taille dans **Fichiers** de dosya, dans le même espace de travail et le même dossier. Téléchargez avec `get sftp-check-20261014.txt ./sftp-check-downloaded.txt` et comparez les octets ou les empreintes SHA-256 des deux fichiers.
6. Reconnectez-vous et relistez pour vérifier l’emplacement enregistré. Les changements d’un autre client peuvent tarder : le cache de dossiers dure 10 secondes par défaut, mais les absences sont vérifiées à nouveau.

En lecture seule, validez un échantillon distant connu avec `get`. Les téléchargements ordinaires peuvent lire par décalage. Dès 64 Mio, les lectures utilisent des plages bornées : le délai du premier octet et le débit peuvent varier. Ni commande de hachage serveur ni session shell ne sont disponibles. Calculez les empreintes sur la source locale et la copie téléchargée.

## Résultat attendu

Le chemin de l’espace de travail liste les fichiers voulus et le téléchargement test est identique à l’original. Un échantillon importé devient un fichier ordinaire dans Fichiers seulement après validation cloud réussie, pas un lien de partage public.

## Opérations acceptées et limites

La passerelle gère liste/stat, `get`, `put`, `mkdir`, renommage/déplacement, `rm` et `rmdir`. Les requêtes d’attributs `chmod`/`chown` sont acquittées sans modifier les droits de l’espace de travail dosya. Les liens symboliques et shell/exec SSH sont incompatibles. Un client qui cherche un shell doit continuer en mode SFTP seul.

La configuration fournie plafonne l’importation à **352 Mio (369 098 752 octets)**. Un déploiement peut abaisser ce plafond : son erreur indique la valeur active en Mo. Ce plafond est indépendant du stockage cloud total du forfait. Les règles de taille/extension de l’espace de travail, le stockage restant et les limites explicites d’usage d’identifiant ou de rôle peuvent refuser un fichier plus petit. Les comptes gratuits et payants peuvent utiliser SFTP. Les plafonds de requêtes et de simultanéité du forfait sont exclus pour ce protocole, mais le trafic sortant quotidien et les limites explicites s’appliquent. Commencez par un transfert et réduisez la simultanéité si le service signale une limitation.

Les importations sont gardées en mémoire dans la session SFTP jusqu’à CLOSE. Une importation vide ne crée actuellement aucun fichier. Un transfert interrompu n’a pas de reprise durable. **N’utilisez pas Resume, Append, `reput` ni `put -a` à l’importation** : le serveur ne recharge pas le début existant à l’ouverture en écriture. Recommencez le fichier entier au décalage zéro, de préférence sous un nouveau nom.

Importer un fichier complet sous un nom existant transmet son identifiant au circuit d’importation avec versions dosya. Cela peut remplacer les octets courants et ajouter une version. L’historique garde 10 versions par défaut, sauf configuration différente, avec conservation/nettoyage. Gardez des originaux indépendants avant remplacement. `rm` et la suppression de dossiers affectent le cloud, mettent les éléments admissibles à la corbeille et révoquent leurs liens de partage. Conservation : sept jours pour les propriétaires utilisant le forfait gratuit, 30 pour les autres forfaits. La purge est irréversible. Restaurer ne réactive pas une ancienne URL de partage révoquée.

## Diagnostiquez les refus

| Message ou statut | Action |
| --- | --- |
| Échec d’authentification par mot de passe | Vérifiez la casse exacte de l’adresse e-mail, la clé API complète, le protocole SFTP, l’espace de travail imposé, l’expiration et les restrictions de dossier/IP. Des essais répétés d’identifiants peuvent bloquer temporairement l’IP. |
| **Votre rôle ne permet pas d’utiliser SFTP** | Demandez l’accès à l’espace de travail. Changer de client ne contourne pas le rôle. |
| **access to that workspace is not permitted for this credential** (statut SFTP 3) | Vérifiez l’appartenance à l’espace de travail et le droit SFTP du rôle. |
| **no such file or directory** (statut 2) | Vérifiez le nom d’espace de travail listé et le chemin. Une ressource invisible peut paraître absente. |
| **the parent directory does not exist or is not writable by this credential** | Entrez dans un espace de travail/dossier existant et vérifiez les droits de création/importation. |
| **write past the 352 MB per-file limit** (ou autre valeur active) | Utilisez l’importation web ou un protocole adapté au fichier dépassant le plafond. Ne contournez pas la limite en fractionnant les décalages. |
| **close failed: API 403 …** ou **close failed: API 429 (rate limited - back off and retry) …** | Examinez le détail des droits/règles ou attendez. WRITE réussi ne prouve pas que CLOSE pouvait valider. |
| **access to this workspace was revoked while the upload was in flight** | La validation finale a été refusée. Contactez le propriétaire au lieu de reprendre l’écriture partielle. |

SFTP traduit le code 403 de l’API en refus d’accès, 404 en fichier absent et les autres échecs en statut 4. Le client peut n’afficher que ces noms génériques. Les détails serveur sont limités à 180 caractères et masquent les secrets au format d’une clé. Notez l’opération, l’erreur et l’heure sans exposer d’identifiants.

## Déconnectez et révoquez

Utilisez `bye` ou déconnectez le client. Retirez séparément les identifiants enregistrés et révoquez la clé dédiée dans **Profil → Clés API** à la fin de l’accès. Les caches SFTP de connexion réussie et de droits de rôle durent chacun jusqu’à 60 secondes. L’autorisation API a ses propres caches : 60 secondes ne constituent donc pas un délai maximal de révocation. Après propagation, reconnectez-vous et vérifiez le refus de l’action voulue. Une connexion déjà ouverte ne prouve pas qu’une clé révoquée peut encore valider des opérations. Révoquer ne supprime pas les fichiers existants de l’espace de travail.

## Guides associés

- [Récupérez un transfert SFTP interrompu](/integrations/sftp-resume-transfer)
- [Configuration et restrictions des clés API](/developers/api-key)