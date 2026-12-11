---
{
  "articleId": "hc-sftp-troubleshoot",
  "locale": "fr",
  "revision": 4,
  "title": "Résoudre un problème de connexion ou de transfert SFTP dosya",
  "summary": "Résolvez les problèmes SFTP liés à la clé d’hôte, au mot de passe, aux restrictions de clé, au rôle, au chemin, à la fermeture de l’importation, à la taille, au quota, à la limite de fréquence des requêtes ou à un transfert interrompu.",
  "category": "troubleshooting",
  "articleSlug": "sftp",
  "status": "published",
  "lastReviewed": "2026-12-11",
  "verification": "Sources examinées le 2026-10-14 dans apps/web/src/pages/integrations/sftp.tsx ; apps/web/src/lib/integrations.ts ; apps/ftp-server/src/config.ts ; apps/ftp-server/src/sftp.ts ; apps/ftp-server/src/api.ts ; apps/ftp-server/src/access.ts ; apps/ftp-server/src/vfs.ts ; apps/ftp-server/src/memory-limit.ts ; apps/ftp-server/src/sftp.ban.unit.test.ts ; apps/api/src/lib/usage/plan-limits.ts ; apps/api/src/lib/upload/finalize-session.ts. Aucune session SFTP réelle n’a été testée. L’empreinte de clé d’hôte de production (sftp.dosya.dev port 2222, ED25519, SHA256:on10rX3hp/rGeg5i9oZ6OUb5+mPgMKmvT/oH1U1k5Mw) a été vérifiée le 2026-12-11 avec ssh-keyscan sur la passerelle de production et correspond au fichier de clé présent sur la passerelle. Correction ciblée vérifiée le 2026-10-23 dans apps/ftp-server/src/api.ts, apps/ftp-server/src/access.ts, apps/ftp-server/src/config.ts, apps/api/src/lib/api-key-auth.ts et apps/api/src/lib/kv-cache.ts. Distinction des durées de vie des caches SFTP et de la propagation séparée des caches d’autorisation API ; latence de liste configurable et remplacement de version précisés si applicable. La date de revue complète et les captures gardent leur portée initiale. Aucune action en production.",
  "related": [
    "hc-sftp-connect",
    "hc-api-key-revoke"
  ],
  "keywords": [
    "authentification SFTP dosya échouée",
    "autorisation SFTP refusée",
    "fermeture SFTP échouée",
    "clé d’hôte SFTP modifiée"
  ],
  "sourceRevision": 8,
  "sourceHash": "83819bc888d84ecf9b8898534a576f812ea5c53b6d481f345312173912ea663d"
}
---
Repérez si l’échec précède l’authentification, survient lors de la consultation de la liste d’un espace de travail, pendant le transfert des octets ou à la fermeture du fichier. dosya valide une importation SFTP à **CLOSE** : une barre à 100 % ne prouve pas que le fichier cloud a été accepté.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/sftp-workflow-map-2026-10-14.webp" data-light-href="/screenshots/sftp-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/sftp-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/sftp-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/sftp-workflow-map-2026-10-14.webp" alt="Séquence de récupération SFTP : vérification de l’hôte SSH, authentification par mot de passe, liste de l’espace de travail, transfert de test, réponse CLOSE et vérification du fichier cloud." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Lister un dossier prouve la connexion et l’accès au chemin. L’importation d’un échantillon n’est complète qu’après un CLOSE réussi et la vérification de la correspondance des octets retéléchargés depuis le cloud. <a class="workflow-map-full" href="/screenshots/sftp-workflow-map-2026-10-14.webp" data-light-href="/screenshots/sftp-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/sftp-workflow-map-2026-10-14-dark.webp">Voir la capture en taille réelle</a>.</figcaption></figure>

## Étapes

| Paramètre | Valeur dosya |
| --- | --- |
| Protocole | SFTP / SSH File Transfer Protocol |
| Hôte | `sftp.dosya.dev` |
| Port | `2222` |
| Nom d’utilisateur | Adresse e-mail du compte propriétaire de la clé API, avec la même casse |
| Authentification | Mot de passe |
| Mot de passe | Clé API `dos_…` complète |
| Dossier de départ | `/` |

La passerelle n’accepte ni le mot de passe du compte dosya, ni jeton OAuth/MCP, ni clé publique SSH, ni FTP ni FTPS. Elle n’offre pas de shell interactif. Dans OpenSSH, `-P 2222` majuscule choisit le port ; `-p` minuscule a un autre sens.

Créez une clé dédiée dans **Profil → Clés API**. Elle doit autoriser **SFTP**, viser un espace de travail accessible si elle est restreinte, et utiliser **Lecture seule** pour lister/télécharger ou **Accès total** pour écrire. Une clé **Importation uniquement** ne peut pas obtenir les listes nécessaires à la plupart des clients SFTP. La passerelle refuse les clés ancrées à un dossier et celles assorties de restrictions d’IP : utilisez une restriction à un espace de travail. L’expiration, les horaires actifs et les limites explicites d’utilisation restent applicables.

## Distinguez l’identité de l’hôte du mot de passe

À la première connexion, comparez le nom d’hôte, le port, le type de clé et l’empreinte aux valeurs que nous publions : `sftp.dosya.dev` sur le port `2222`, ED25519, `SHA256:on10rX3hp/rGeg5i9oZ6OUb5+mPgMKmvT/oH1U1k5Mw`. Vérifiez la correspondance caractère par caractère avant d’accepter. En cas de différence, ne vous connectez pas et n’envoyez pas la clé API. Écrivez à security@dosya.dev en indiquant l’empreinte observée, l’heure et le réseau utilisé.

Si le client affiche **REMOTE HOST IDENTIFICATION HAS CHANGED!**, arrêtez-vous. Comparez la nouvelle empreinte à la valeur publiée avant de modifier `known_hosts`. Nous annonçons tout changement de clé à l’avance dans le centre d’aide et dans le livre blanc sur la sécurité. Remplacer la clé API ne corrige pas une clé d’hôte discordante. Désactiver sa vérification supprime la protection de l’avertissement.

## Corrigez les échecs d’authentification

Vérifiez l’adresse e-mail exacte, la clé complète, la sélection du protocole SFTP, la restriction à un espace de travail et l’expiration. Cinq échecs de mot de passe depuis une adresse source pendant la fenêtre de suivi peuvent la bloquer 15 minutes. Arrêtez les essais, corrigez l’identifiant et attendez la fin du blocage avant un seul nouvel essai.

Par défaut, le serveur coupe une connexion non authentifiée après 30 secondes. Un échec temporaire de vérification API ne compte pas comme mauvais mot de passe. Notez l’heure du client et réessayez une fois au lieu de remplacer immédiatement une clé fiable.

Les caches SFTP de connexion réussie et de droits du rôle durent chacun jusqu’à 60 secondes. L’autorisation API a ses propres caches : ce délai ne garantit pas une révocation totale. Après révocation ou changement de rôle, vérifiez le refus par une nouvelle connexion et une opération sans risque, une fois l’invalidation propagée. Un canal déjà ouvert ne prouve pas qu’une opération ultérieure sera validée.

## Comprenez les messages de chemin et de droits

- **Votre rôle ne permet pas d’utiliser SFTP** indique que le rôle actif de l’espace n’a pas `access_sftp`. Demandez à un propriétaire ou administrateur de le modifier.
- **access to that workspace is not permitted for this credential** (statut 3) indique que l’appartenance à l’espace de travail, la restriction à un espace de travail ou le rôle ne couvre pas ce chemin.
- **no such file or directory** (statut 2) peut désigner un nom listé mal orthographié ou une ressource masquée à cet identifiant. Repartez de `/` et utilisez un nom ou slug d’espace renvoyé à cet endroit.
- **the parent directory does not exist or is not writable by this credential** exige une destination existante et le droit de créer/importer.
- **this server supports open for reading or writing, not append or read-write** indique un mode d’ajout ou de reprise non pris en charge choisi par le client.

La racine liste les espaces de travail autorisés, sans collection WebDAV **All**. SFTP ne permet pas de créer les espaces eux-mêmes. Les requêtes `chmod` et `chown` sont acquittées sans changer les droits dosya. Les liens symboliques ne sont pas pris en charge.

## Diagnostiquez la fin d’une importation

Le plafond déployé est de **352 Mio (369 098 752 octets)** par importation SFTP ; un déploiement peut annoncer un plafond actif inférieur. La politique de fichiers de l’espace de travail, le stockage cloud disponible ou les limites de clé ou de rôle peuvent bloquer un fichier plus petit.

| Résultat du transfert | Action |
| --- | --- |
| **write past the 352 MB per-file limit** (ou autre valeur affichée) | Utilisez une méthode dosya adaptée pour importer le fichier complet. Un autre décalage d’écriture ne contourne pas le plafond. |
| **close failed: API 403 …** | Lisez le motif de droits/politique joint. La réussite de WRITE ne prouve pas une validation cloud. |
| **close failed: API 429 (rate limited - back off and retry) …** | Arrêtez les transferts parallèles, attendez, puis relancez le fichier entier une fois le quota applicable disponible ou un créneau libéré. |
| **access to this workspace was revoked while the upload was in flight** | Rétablissez l’appartenance à l’espace de travail ou le rôle autorisé, ou choisissez une destination permise. Ne reprenez pas le descripteur partiel. |
| `SSH_FX_FAILURE` générique | Relevez l’opération et le message serveur de longueur limitée. API 403 correspond à permission denied, 404 à no-such-file, les autres échecs au statut 4. |

Les importations sont mises en mémoire tampon pendant la session SFTP et validées à la fermeture. Une importation vide ne crée actuellement aucun fichier. Aucune reprise durable côté serveur pour une écriture interrompue : évitez **Resume**, **Append**, `reput` et `put -a`. Repartez du décalage zéro, de préférence sous un nouveau nom de test : rouvrir ne charge pas le préfixe précédent.

Remplacer un chemin existant peut ajouter une version du fichier dosya et changer ses octets actuels. `rm` et la suppression de dossier mettent le contenu admissible à la corbeille et révoquent les liens associés. Conservation : sept jours pour les propriétaires au forfait gratuit, 30 jours pour les autres. La purge définitive est irréversible.

## Résultat attendu

1. Connectez-vous et lancez `pwd` et `ls` dans `/`.
2. Entrez dans l’espace de travail nommé par le serveur et listez un dossier existant.
3. Téléchargez un fichier connu sans risque et comparez ses octets localement.
4. Si vous y êtes autorisé, importez un échantillon non vide au nom unique, puis attendez le résultat final de fermeture.
5. Actualisez **Fichiers** de dosya, comparez le nom et la taille, puis téléchargez la copie cloud et vérifiez son SHA-256.

Les modifications de dossier faites via un autre protocole peuvent tarder à apparaître jusqu’à l’expiration du cache configuré, de 10 secondes par défaut. Attendez le délai applicable, puis relistez avant de signaler une vue obsolète.

<figure class="help-screenshot"><a href="/screenshots/api-key-restrictions-2026-10-10.webp"><img src="/screenshots/api-key-restrictions-2026-10-10.webp" alt="Restrictions de clé API dosya : protocole SFTP, restriction à un espace de travail, portée, expiration et restrictions de dossier ou d’IP incompatibles." width="582" height="867" loading="lazy" decoding="async" /></a><figcaption>Inspectez la clé exacte utilisée comme mot de passe SFTP : un secret valide peut être refusé à cause de restrictions de portée ou de périmètre d’accès. <a href="/screenshots/api-key-restrictions-2026-10-10.webp">Voir la capture en taille réelle</a>.</figcaption></figure>

Pour l’assistance, indiquez le nom du client et sa version, l’hôte, le port, l’opération, l’espace et le chemin en masquant les noms privés, le statut et le message, la taille, l’heure, le fuseau et l’étape d’échec : connexion, WRITE ou CLOSE. Ne joignez jamais la clé API, le contenu de l’invite de mot de passe ni les octets de fichiers privés.

## Guides associés

- [Se connecter en SFTP](/integrations/sftp-connect)
- [Révoquer une clé](/developers/revoke-api-key)
