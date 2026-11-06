---
{
  "articleId": "hc-sftp-upload-file",
  "locale": "fr",
  "revision": 1,
  "title": "Importez un fichier par SFTP",
  "summary": "Importez un fichier par SFTP dosya, attendez la validation CLOSE, vérifiez les octets distants et évitez la reprise et les fichiers vides non pris en charge.",
  "category": "integrations",
  "articleSlug": "sftp-upload-file",
  "status": "published",
  "lastReviewed": "2026-10-29",
  "verification": "Revue locale des sources le 14/10/2026 : apps/ftp-server/src/sftp.ts, apps/ftp-server/src/api.ts, apps/ftp-server/src/config.ts, apps/ftp-server/src/memory-limit.ts, apps/ftp-server/dosya-sftp.service et packages/test-harness/tests/sftp.int.test.ts. Aucun fichier importé en production.",
  "related": [
    "hc-sftp-connect",
    "hc-sftp-restricted-key"
  ],
  "keywords": [
    "importation de fichier SFTP",
    "opérations du client SFTP",
    "aide dosya",
    "intégration au stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "0e933a71af1b56ed4f037188922c17cf80eaac5e4a35c55b879fc97420ee372a"
}
---
SFTP reçoit les blocs d’écriture pendant le transfert, mais ne lance l’importation cloud dosya qu’à la fermeture du descripteur de fichier. La preuve décisive est un CLOSE réussi, puis le nom et la taille distants attendus. Une barre à 100 % avant cette réponse ne confirme pas la fin.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/sftp-upload-file-help-workflow-2026-10-14.webp" data-light-href="/screenshots/sftp-upload-file-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/sftp-upload-file-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/sftp-upload-file-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/sftp-upload-file-help-workflow-2026-10-14.webp" alt="Processus en quatre étapes : choisir un dossier dosya inscriptible, vérifier la limite de fichier active, importer sous un nom unique depuis l’octet zéro et attendre le résultat CLOSE final." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Processus en quatre étapes : choisir un dossier dosya inscriptible, vérifier la limite de fichier active, importer sous un nom unique depuis l’octet zéro et attendre le résultat CLOSE final. <a class="workflow-map-full" href="/screenshots/sftp-upload-file-help-workflow-2026-10-14.webp" data-light-href="/screenshots/sftp-upload-file-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/sftp-upload-file-help-workflow-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

Utilisez **Accès total** pour un client qui doit parcourir et importer. **Importation uniquement** peut envoyer des octets mais pas télécharger, et souvent pas lister comme l’attend un client graphique. Le rôle de l’espace de travail doit aussi autoriser SFTP et l’importation de fichiers.

## Étapes

1. Connectez-vous à `sftp.dosya.dev:2222`, ouvrez l’espace de travail voulu et entrez dans un dossier existant inscriptible. Confirmez la destination avant de choisir le fichier local.
2. Choisissez une source non vide sous le plafond SFTP actif par fichier. Le service déployé fixe 352 Mio. Les règles de taille de l’espace de travail, les limites de clé ou de rôle, le quota et les extensions peuvent abaisser la limite effective.
3. Importez sous un nom unique avec `put` ou **Importer** dans le client. N’utilisez ni ajout ni reprise : le descripteur ne contient pas le début du fichier précédent, et les modes lecture-écriture/ajout incompatibles sont refusés.
4. Gardez la session ouverte après la fin du compteur d’octets. Attendez CLOSE, qui peut encore signaler **Permission denied**, `close failed: API 429`, un détail de règles/quota ou **access to this workspace was revoked while the upload was in flight**.
5. Relistez le dossier et comparez la taille distante à celle de la source locale. Ouvrez **Fichiers** dans le même espace de travail dosya et vérifiez le nom et l’emplacement. Le cache de dossiers est invalidé après validation réussie.
6. Téléchargez l’objet dans un autre chemin local et comparez les empreintes SHA-256 si l’intégrité importe. Supprimez le test seulement par une voie approuvée après comparaison.

<figure class="help-screenshot"><a href="/screenshots/developer-sftp-overview-2026-10-13.webp"><img src="/screenshots/developer-sftp-overview-2026-10-13.webp" alt="Vue SFTP dosya : l’étape Transfer montre la commande put qui envoie un fichier local." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Vue SFTP dosya : l’étape Transfer montre la commande put qui envoie un fichier local. <a href="/screenshots/developer-sftp-overview-2026-10-13.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

Importer sous un nom existant transmet son identifiant au circuit de gestion des versions, modifie les octets courants et ajoute une version, sans copie indépendante. Gardez l’original ou utilisez un nouveau nom avant le remplacement. Un CLOSE à zéro octet ne crée actuellement aucun fichier.

La passerelle réessaie en cas de limite de fréquence des requêtes si la reprise est sûre, ainsi que pour certaines parties multipart, mais ne permet pas de reprise durable d’importation après déconnexion. Si le résultat de fermeture est ambigu, inspectez la destination et les versions avant de réécrire.

## Résultat attendu

CLOSE réussit. La liste distante et Fichiers dosya montrent le nom, le dossier et la taille en octets voulus. La copie de vérification téléchargée est identique à la source locale. Un écrasement est identifié comme une nouvelle version courante.

## Guides associés

- [Connectez un client SFTP](/integrations/sftp-connect)
- [Connectez SFTP avec une clé restreinte](/integrations/sftp-restricted-key)