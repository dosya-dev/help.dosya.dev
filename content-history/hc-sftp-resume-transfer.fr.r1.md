---
{
  "articleId": "hc-sftp-resume-transfer",
  "locale": "fr",
  "revision": 1,
  "title": "Reprenez un transfert SFTP interrompu",
  "summary": "Reprenez par décalage les téléchargements SFTP de fichiers inchangés. Redémarrez les importations à l’octet zéro pour éviter un début manquant et vérifiez tous les octets.",
  "category": "integrations",
  "articleSlug": "sftp-resume-transfer",
  "status": "published",
  "lastReviewed": "2026-10-29",
  "verification": "Revu le 14/10/2026 sur apps/web/src/pages/integrations/sftp.tsx ; apps/web/src/lib/integrations.ts ; apps/web/src/components/api-keys/create-key-dialog.tsx ; src/pages/developer/sftp.astro ; apps/ftp-server/src/sftp.ts ; apps/ftp-server/src/api.ts ; apps/ftp-server/src/vfs.ts ; apps/ftp-server/src/config.ts ; apps/ftp-server/src/access.ts ; apps/ftp-server/src/memory-limit.ts ; apps/ftp-server/src/streaming-writer.ts ; apps/ftp-server/dosya-sftp.service ; apps/api/src/middleware.ts ; apps/api/src/middleware.sftp-metering.unit.test.ts ; apps/api/src/lib/usage/plan-limits.ts ; apps/api/src/lib/upload/open.ts ; apps/api/src/lib/upload/finalize-session.ts ; apps/api/src/lib/versioned-write.ts ; apps/api/src/pages/api/files/[id]/index.ts ; apps/api/src/lib/folder-trash.ts ; apps/api/src/pages/api/internal/files/purge-trash.ts ; apps/api/src/pages/api/internal/files/trim-versions.ts ; apps/ftp-server/src/sftp.unit.test.ts ; apps/ftp-server/src/sftp.write-size-limit.unit.test.ts ; apps/ftp-server/src/streaming-writer.unit.test.ts ; apps/ftp-server/src/sftp.stale-read.unit.test.ts ; apps/api/src/pages/api/files/[id]/download.ts ; apps/api/src/lib/usage/enforce.ts. Comptabilisation du trafic sortant à la taille source entière lors de l’autorisation examinée avec getFileDownloadUrl/openRangeReader dans apps/ftp-server/src/api.ts. Reprise de téléchargement par décalage déduite de READ, absence de reprise d’importation déduite de l’ouverture en écriture vide et de l’assemblage CLOSE. Le schéma remplace un ancien visuel trompeur. Aucun test de transfert en production. Références officielles : https://man.openbsd.org/sftp.1 ; https://man.openbsd.org/ssh_config.5. Correction ciblée vérifiée le 23/10/2026 sur apps/ftp-server/src/api.ts, apps/ftp-server/src/access.ts, apps/ftp-server/src/config.ts, apps/api/src/lib/api-key-auth.ts et apps/api/src/lib/kv-cache.ts. Durées de cache SFTP distinguées de la propagation des caches d’autorisation API. Latence configurable de liste et remplacement de version précisés si applicable. Date de revue complète et captures gardent leur portée initiale. Aucune action en production. Correction ciblée des commandes vérifiée le 23/10/2026 sur fichiers locaux temporaires : shasum -a 256 affiche des empreintes différentes pour des entrées différentes et renvoie exit0 sans comparer leur égalité. Les instructions macOS et PowerShell exigent désormais explicitement de comparer les empreintes affichées. Date de revue complète et captures gardent leur portée initiale. Aucun transfert en production.",
  "related": [
    "hc-sftp-connect",
    "hc-sftp-restricted-key"
  ],
  "keywords": [
    "reprise de transfert SFTP",
    "opérations du client SFTP",
    "aide dosya",
    "intégration au stockage cloud"
  ],
  "sourceRevision": 7,
  "sourceHash": "7163ea3b370196b19442ab140d1d6e22272e2942c5c17f453e7d4680a08643fc"
}
---
**Ne reprenez un téléchargement que si le fichier local partiel est le début inchangé du fichier distant actuel. Redémarrez une importation à l’octet zéro.** SFTP dosya accepte les lectures par décalage, mais chaque OPEN en écriture commence avec un tampon vide. L’option Resume d’importation ne peut pas reconstruire de manière fiable le début existant.

Cette différence compte même si le client propose **Resume** et **Overwrite**. Une capacité générale du client SFTP ne prouve pas que le serveur de stockage connecté la prend en charge.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/sftp-resume-transfer-process-2026-10-14.webp" data-light-href="/screenshots/sftp-resume-transfer-process-2026-10-14.webp" data-dark-href="/screenshots/sftp-resume-transfer-process-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/sftp-resume-transfer-process-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/sftp-resume-transfer-process-2026-10-14.webp" alt="Décision après interruption SFTP : distinguer téléchargement et importation, vérifier le début inchangé, reprendre la copie locale avec reget et comparer tous les octets." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>La reprise de téléchargement exige des octets sources inchangés. La récupération d’importation renvoie l’original complet depuis le décalage zéro. <a class="workflow-map-full" href="/screenshots/sftp-resume-transfer-process-2026-10-14.webp" data-light-href="/screenshots/sftp-resume-transfer-process-2026-10-14.webp" data-dark-href="/screenshots/sftp-resume-transfer-process-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Décidez si vous pouvez reprendre

| Sens interrompu | Récupération sûre |
| --- | --- |
| Téléchargement de dosya vers l’ordinateur | Utilisez un client lisant par décalage, tel OpenSSH `reget`, seulement si le fichier distant et le début local sont inchangés. |
| Importation de l’ordinateur vers dosya | Désactivez Resume/Append et renvoyez tout l’original, idéalement sous un nom unique de test/récupération. |
| Sens du transfert ou identité de la copie partielle incertains | Gardez une copie du fichier partiel local et recommencez vers un autre chemin. |

Pour reprendre un téléchargement, le client commence normalement la lecture à la longueur du fichier local partiel. Le serveur accepte READ avec un décalage en octets et renvoie EOF quand ce décalage atteint la taille distante. Il ne compare pas les octets partiels au début distant et ne négocie pas d’instantané verrouillé entre sessions déconnectées. Des noms ou des tailles identiques ne prouvent pas un contenu inchangé.

## Étapes : reprenez un téléchargement inchangé avec OpenSSH

1. Gardez le fichier interrompu à son chemin local actuel. Confirmez l’espace de travail, le dossier distant et le nom dont il provient. Ne renommez pas un autre fichier pour le faire passer pour cette copie partielle.
2. Reconnectez-vous avec l’adresse e-mail, la clé API et la clé d’hôte SSH fiable :

```sh
sftp -P 2222 -o User=you@example.com -o PreferredAuthentications=password -o PubkeyAuthentication=no sftp.dosya.dev
```

3. À l’invite, entrez dans le même espace de travail/dossier distant. Comparez le résultat de `ls -l` au transfert initial : une source plus petite, une version changée ou un autre fichier exigent un nouveau téléchargement. Si un membre ou une intégration a pu le remplacer, utilisez plutôt `get` vers un nouveau chemin local.
4. Pour une source inchangée et sa véritable copie partielle, lancez :

```text
sftp> cd "My Workspace"
sftp> reget source.bin ./source.partial.bin
```

Remplacez les deux noms par vos chemins. Le [manuel sftp d’OpenSSH](https://man.openbsd.org/sftp.1) décrit `reget` comme reprise de téléchargement et avertit qu’un contenu existant modifié peut corrompre le résultat. Vérifiez cette commande dans le manuel du client installé. Ne la remplacez pas par `reput`, qui reprend une importation.
5. Après la fin, comparez le nombre total d’octets et l’empreinte SHA-256 complète à ceux d’un original fiable ou d’une référence téléchargée indépendamment. Une reprise peut atteindre la taille voulue avec un début incorrect.

Sur macOS, lancez `shasum -a 256 source.partial.bin source.reference.bin` pour afficher les deux empreintes, puis comparez vous-même les valeurs hexadécimales. La commande ne vérifie pas leur égalité. Sous Windows PowerShell, utilisez `Get-FileHash -Algorithm SHA256` pour chaque copie locale et comparez les valeurs affichées. Des SHA-256 identiques confirment l’égalité de tous les octets, contrairement aux noms de fichiers.

## Résultat attendu

Le téléchargement repris a tous les octets et le SHA-256 de l’original. L’importation redémarrée apparaît comme fichier cloud complet après une fermeture finale réussie, sans dépendre d’un ancien fichier partiel côté serveur.

## Test de reprise de téléchargement sans risque

Utilisez un échantillon distant temporaire dont vous avez l’original local, avec un nouveau nom et sans modification simultanée. Évitez les fichiers sensibles ou irremplaçables. Téléchargez vers `resume-check.partial.bin`, interrompez après réception d’octets et gardez la copie locale partielle. Reconnectez-vous à la même source et utilisez `reget` vers ce chemin partiel exact.

Comparez la taille de la source distante, la taille locale finale et l’empreinte SHA-256 aux valeurs de l’original. Si le client a retiré la copie partielle ou terminé avant interruption, rien ne peut être repris. Répétez seulement avec un échantillon sans risque assez gros. Ce test valide le téléchargement de ce client, sans affirmer une reprise d’importation en production. Aucun test réel du protocole n’a été fait pour ce guide.

## Récupérez une importation interrompue

La passerelle collecte les blocs par connexion et commence la validation d’importation dosya à **CLOSE**. Avant cela, elle n’expose pas les blocs comme fichier distant partiel persistant. Une perte avant CLOSE ne laisse donc aucun début enregistré à reprendre. Pendant ou après CLOSE, le service peut avoir déjà validé : examinez **Fichiers**, la taille et les octets téléchargés avant de conclure à un échec.

Chaque OPEN en écriture repart de blocs vides, même si le nom existe. Les indicateurs d’ajout, de troncature ou de création exclusive ne garantissent ni la conservation des octets antérieurs ni la protection contre les collisions. Pour de petits fichiers, les plages non envoyées peuvent devenir des octets nuls à l’assemblage. L’assemblage multipart des fichiers plus gros refuse les plages non contiguës. Une reprise par décalage seul peut donc échouer ou remplacer un fichier par un contenu corrompu. Évitez **Resume**, **Append**, `reput`, `put -a` et la reprise automatique d’importation du client.

Gardez l’original local complet. Choisissez un nouveau nom de destination, reconnectez-vous et utilisez un `put` ordinaire envoyant tout le fichier depuis zéro. Attendez la fermeture, puis téléchargez la copie cloud dans un autre chemin local et comparez tous les octets ou l’empreinte. Organisez ou remplacez volontairement la destination seulement après vérification.

Si le nom cloud existe, l’importation entière ordinaire utilise le remplacement avec versions dosya. Les anciennes versions ont une conservation limitée : 10 par défaut et nettoyage des anciennes versions des propriétaires au forfait gratuit après sept jours. Écraser ne garantit pas une sauvegarde indéfinie. `rm`/`rmdir` mettent le contenu cloud à la corbeille si cette action est autorisée et révoquent les liens de partage associés. Ne retirez pas un original distant fiable pour faciliter la reprise. La purge détruit irréversiblement le contenu stocké.

## Limites, délais et erreurs

La passerelle SFTP fournie autorise les importations jusqu’à **352 Mio**, mais le stockage disponible, les règles de taille/type de l’espace de travail ou les limites explicites de clé/rôle peuvent imposer une limite plus stricte. Envoyer seulement la fin ne contourne pas le plafond : le décalage maximal écrit compte. Les téléchargements lisent par décalage et, dès 64 Mio, par plages bornées plutôt que tout le fichier d’un coup. Reprendre peut réduire les octets retransmis au client local, mais chaque autorisation de téléchargement nouvelle ou renouvelée est comptée à la taille source entière. Rouvrir un téléchargement demande une nouvelle autorisation. Actualiser une URL de plage expirée peut en demander une autre. La reprise ne garantit donc pas que le quota de trafic sortant ne débite que la fin restante.

Une pause à la fermeture finale est attendue : le transfert vers le stockage cloud commence alors. Ce n’est pas un fichier partiel SFTP persistant en attente de Resume. Attendez une réussite ou un échec explicite, puis inspectez la destination. Aucun délai de fin n’est garanti.

| Erreur ou résultat suspect | Action suivante |
| --- | --- |
| **no such file** / **no such file or directory** | Revérifiez l’espace de travail et le chemin distants. Cherchez si la source a été déplacée ou retirée. |
| **handle is not open for reading** ou **unknown or already-closed file handle** | Reconnectez-vous avec un nouveau descripteur de téléchargement. Un descripteur déconnecté est inutilisable. |
| **write past the … MB per-file limit** | Envoyez le fichier complet par un autre outil adapté. Réessayer par décalage ne relève pas le plafond. |
| **upload finished with … bytes of non-contiguous data still parked** | Recommencez l’importation depuis zéro. Le client a laissé une plage manquante. |
| **close failed: API …** | Examinez le statut API, les règles et Fichiers. Un pourcentage n’est pas une preuve de validation. |
| Bonne taille mais autre empreinte | Gardez la copie suspecte, puis téléchargez tout le fichier d’une source confirmée dans un nouveau chemin. |

Le cache SFTP de connexion ou de rôle concerné peut garder une décision jusqu’à 60 secondes. L’autorisation API a ses propres caches : ce délai ne garantit pas la propagation complète de la révocation. Vérifiez la nouvelle limite d’accès après propagation. Les droits sont revérifiés à la fermeture d’importation : une destination révoquée peut refuser la validation après acceptation des octets. Corrigez l’accès ou la limitation avant de recommencer et utilisez une clé SFTP dédiée sans ancrage de dossier ni restriction d’IP.

## Guides associés

- [Connexion SFTP, confiance et identifiants](/integrations/sftp-connect)
- [Versions de fichiers et récupération](/files/version-history)