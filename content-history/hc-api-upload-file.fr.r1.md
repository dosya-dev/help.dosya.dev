---
{
  "articleId": "hc-api-upload-file",
  "locale": "fr",
  "revision": 1,
  "title": "Importer un fichier avec l’API REST",
  "summary": "Initialisez une importation REST, envoyez les octets en une fois ou en multipart avec reprise, vérifiez le fichier stocké et gérez les limites, conflits et réponses perdues.",
  "category": "developers",
  "articleSlug": "api-upload-file",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Code source examiné le 14/10/2026. Éléments vérifiés : src/pages/developer/api.astro ; apps/web/src/components/api-keys/create-key-dialog.tsx ; apps/api/src/pages/api/upload/init.ts ; apps/api/src/pages/api/upload/init.force-multipart.unit.test.ts ; apps/api/src/lib/upload/open.ts ; apps/api/src/lib/upload/init-gates.ts ; apps/api/src/lib/upload/extension-policy.ts ; apps/api/src/lib/upload/body-pipeline.ts ; apps/api/src/lib/upload/finalize-session.ts ; apps/api/src/lib/upload/content-hash.ts ; apps/api/src/lib/upload/stale-multiparts.ts ; apps/api/src/lib/upload/stale-multiparts.unit.test.ts ; apps/api/src/lib/usage/durable-object.ts ; apps/api/src/lib/access/rest-scope.ts ; apps/api/src/pages/api/upload/[sessionId].ts ; apps/api/src/pages/api/upload/[sessionId].abort.unit.test.ts ; apps/api/src/pages/api/upload/[sessionId].content-hash.unit.test.ts ; apps/api/src/pages/api/upload/[sessionId]/status.ts ; apps/api/src/pages/api/upload/[sessionId]/part/[partNumber].ts ; apps/api/src/pages/api/upload/[sessionId]/part/[partNumber].capped-body.unit.test.ts ; apps/api/src/pages/api/upload/[sessionId]/complete.ts ; apps/api/src/pages/api/upload/[sessionId]/complete.response-integrity.unit.test.ts ; apps/api/src/lib/validation-policy.generated.ts ; apps/api/src/lib/versioned-write.ts ; apps/api/src/lib/versioned-write.unit.test.ts ; apps/api/src/pages/api/files/index.ts ; apps/api/src/lib/listing/folder-listing-core.ts ; apps/api/src/lib/versioned-write.allowance.unit.test.ts ; apps/api/src/lib/access/rest-scope.unit.test.ts ; apps/api/src/middleware.ts ; apps/api/src/lib/upload/begin.ts. Contrats du dépôt et tests vérifiés localement, sans requête ni identifiant de production.",
  "related": [
    "hc-rest-api-connect",
    "hc-api-key-scopes"
  ],
  "keywords": [
    "API REST",
    "importation de fichier",
    "stockage cloud",
    "importation multipart",
    "authentification API"
  ],
  "sourceRevision": 6,
  "sourceHash": "a86e962ffe2d04610cc22e3e78d6f39b3d4d9c75aa9f5e9de100de7a310a2b5b"
}
---
Importez un fichier avec l’API REST : ouvrez une session, envoyez les octets du fichier et lisez la réponse finale le concernant. L’initialisation réserve un transfert : elle ne signifie **pas** que le fichier stocké est prêt. L’importation d’un petit fichier se termine par un PUT ; une importation multipart exige un appel de finalisation distinct.

## Identifiant et destination

Ouvrez [Profil → Clés API](https://app.dosya.dev/profile/api), sélectionnez **Créer une clé API**, puis **Importation uniquement**. Ouvrez **Restrictions et expiration → Protocoles**, choisissez **Uniquement les protocoles choisis** et cochez **API REST**. Enregistrez en lieu sûr le jeton affiché une seule fois par **Générer la clé**. La restriction à un espace de travail est prise en charge ; l’ancrage de dossier d’une clé ordinaire ne l’est pas via REST.

Il vous faut le `workspace_id` de destination et, pour un sous-dossier, `folder_id`. Une clé d’importation seule peut ouvrir et consulter les sessions, mais pas lister les fichiers ordinaires ou espaces de travail. Obtenez les ID avec un identifiant de lecture autorisé séparément ou les requêtes de l’application connectée. N’élargissez pas temporairement une clé d’importation de production pour trouver sa destination.

Pour trouver les ID avec une clé de lecture autorisée, fournissez-la en privé via `DOSYA_READ_API_KEY` et demandez la liste des espaces de travail :

```bash
curl --fail-with-body --silent --show-error \
  'https://api.dosya.dev/api/workspaces' \
  -H "Authorization: Bearer $DOSYA_READ_API_KEY"
```

Copiez l’`id` de l’espace de travail voulu dans `workspaces`. Appelez ensuite `GET /api/files?workspace_id=THAT_ID` avec la même autorisation de lecture pour lister sa racine. Copiez l’ID du dossier de destination parmi les dossiers renvoyés. Pour consulter un dossier imbriqué, ajoutez `folder_id`. Utilisez ces ID avec l’identifiant d’importation : les noms lisibles ne sont pas des ID d’API.

Vos droits de membre doivent autoriser **upload_files** et l’accès à la page d’importation. La destination doit être dans le périmètre imposé au membre, visible pour lui et ouverte aux nouveaux contenus. Un verrou de dossier ou de fichier, une règle d’extension, le quota de stockage du propriétaire, le plafond du membre ou le nombre de transferts simultanés de l’espace de travail peuvent bloquer le transfert.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-upload-file-workflow-map-2026-10-14.webp" data-light-href="/screenshots/api-upload-file-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/api-upload-file-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-upload-file-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-upload-file-workflow-map-2026-10-14.webp" alt="Processus « Importer un fichier avec l’API REST » : créer l’importation, transférer les octets et la terminer, puis vérifier que le fichier renvoyé apparaît dans le dossier cible." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Processus « Importer un fichier avec l’API REST » : créez l’importation, transférez les octets et terminez-la. Vérifiez que le fichier renvoyé apparaît dans le dossier cible. <a class="workflow-map-full" href="/screenshots/api-upload-file-workflow-map-2026-10-14.webp" data-light-href="/screenshots/api-upload-file-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/api-upload-file-workflow-map-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Étapes : importer un petit fichier test avec curl

Fournissez `DOSYA_API_KEY` en privé et remplacez la valeur d’exemple de l’espace de travail par un ID réel autorisé. Cet exemple nécessite curl et Python 3. Il crée un fichier de **12 octets** et l’importe à la racine de l’espace de travail :

```bash
set -e
printf 'Hello dosya\n' > dosya-api-test.txt
DOSYA_WORKSPACE_ID='REPLACE_WITH_WORKSPACE_ID'
python3 - "$DOSYA_WORKSPACE_ID" <<'PYTHON' > upload-request.json
import json, sys
print(json.dumps({"workspace_id": sys.argv[1],
                  "file_name": "dosya-api-test.txt", "file_size": 12,
                  "mime_type": "text/plain"}))
PYTHON
curl --fail-with-body --silent --show-error \
  'https://api.dosya.dev/api/upload/init' \
  -H "Authorization: Bearer $DOSYA_API_KEY" \
  -H 'Content-Type: application/json' \
  --data-binary @upload-request.json -o upload-init.json
DOSYA_UPLOAD_PATH=$(python3 -c 'import json; print(json.load(open("upload-init.json"))["upload_url"])')
curl --fail-with-body --silent --show-error --request PUT \
  "https://api.dosya.dev$DOSYA_UPLOAD_PATH" \
  -H "Authorization: Bearer $DOSYA_API_KEY" \
  -H 'Content-Type: text/plain' \
  --data-binary @dosya-api-test.txt -o upload-result.json
python3 -m json.tool upload-result.json
```

Arrêtez si l’initialisation échoue. N’exécutez pas le PUT avec un ancien chemin. Ajoutez `"folder_id": "REPLACE_WITH_FOLDER_ID"` au JSON d’initialisation pour un dossier de destination connu. Les noms sont nettoyés des séparateurs de chemin, éléments de traversée et caractères de contrôle, puis soumis à la limite de **255 caractères**. Dans `file_size`, envoyez la taille réelle en octets entiers, pas en Mo ni sous forme de chaîne formatée.

L’initialisation renvoie **201** avec `session_id`, `upload_url`, `workspace_id`, `file_name`, `file_size`, `mime_type`, `extension`, `region` et `resumable`. Jusqu’à **52 428 800 octets (50 Mio)**, `resumable` vaut null sauf si `force_multipart: true` est demandé. La région vient de l’espace de travail : celle fournie par le client ne déplace pas le fichier.

La réponse **201** du PUT contient `ok: true` et `file`, dont `id`, `name`, `size_bytes`, `version`, `region`, `content_hash`, `hash_verified` et `etag`. Comparez `size_bytes` à la taille du fichier local et gardez l’ID. Une clé d’importation seule peut vérifier la fin via l’état de session. Consultez la liste des fichiers après connexion ou utilisez une clé de lecture pour vérifier le résultat séparément. L’importation seule ne crée aucun lien public et n’envoie aucun e-mail au destinataire.

## Transfert multipart et reprise

Au-delà de 50 Mio, utilisez les valeurs `resumable` renvoyées. Les parties font **10 485 760 octets (10 Mio)**, sauf la dernière, plus courte. `total_parts` est la taille déclarée divisée par celle d’une partie, arrondie à l’entier supérieur. Pour un fichier non vide, `force_multipart: true` peut être demandé ; le multipart forcé à zéro octet est refusé.

Pour un fichier local plus volumineux, créez un corps d’initialisation à partir de sa taille réelle, sans garder les valeurs du test de 12 octets. Cette commande Python remplace `upload-request.json` avec l’espace de travail choisi : changez `path` et ajoutez un `folder_id` connu au besoin :

```bash
python3 - "$DOSYA_WORKSPACE_ID" <<'PYTHON' > upload-request.json
import json, sys
from pathlib import Path
path = Path("REPLACE_WITH_LOCAL_FILE_PATH")
print(json.dumps({"workspace_id": sys.argv[1], "file_name": path.name,
                  "file_size": path.stat().st_size,
                  "mime_type": "application/octet-stream"}))
PYTHON
```

Exécutez le `POST /api/upload/init` précédent avec ce corps et enregistrez sa réponse dans `upload-init.json`. Utilisez le même fichier local inchangé dans le programme ci-dessous. Gardez le JSON d’initialisation réussi pour reprendre la même session après interruption. Ce programme Python 3 envoie les parties manquantes dans l’ordre, puis finalise l’importation. Enregistrez-le sous `resume-upload.py`, définissez la variable privée `DOSYA_API_KEY` et lancez `python3 resume-upload.py PATH_TO_UNCHANGED_FILE upload-init.json`. Il exige une initialisation dont `resumable` n’est pas null :

```python
import json, os, sys
from pathlib import Path
from urllib.request import Request, urlopen

base = "https://api.dosya.dev"
init = json.loads(Path(sys.argv[2]).read_text())
r = init["resumable"]
if r is None:
    raise SystemExit("Use the single PUT flow for this session")
file = Path(sys.argv[1])
if file.stat().st_size != init["file_size"]:
    raise SystemExit("Local size changed; open a new upload session")
headers = {"Authorization": "Bearer " + os.environ["DOSYA_API_KEY"]}

def call(path, method="GET", body=None):
    req = Request(base + path, data=body, method=method,
                  headers={**headers, "Content-Type": "application/octet-stream"})
    with urlopen(req) as response:
        return json.load(response)

state = call(r["status_url"])
if state["status"] == "complete":
    print("Already complete; file:", state["file_id"])
    raise SystemExit(0)
if state["status"] == "failed":
    raise SystemExit("Session failed; open a fresh session and resend the file")
done = set(state["uploaded_parts"])
with file.open("rb") as stream:
    for number in range(1, r["total_parts"] + 1):
        chunk = stream.read(r["part_size"])
        if number not in done:
            call(r["part_upload_url"] + "/" + str(number), "PUT", chunk)
result = call(r["complete_url"], "POST", b"")
print("Stored file:", result["file"]["id"], "bytes:", result["file"]["size_bytes"])
```

Gardez le fichier local inchangé : une taille égale ne garantit pas un contenu identique. Les parties sont numérotées à partir de un, sans dépasser `total_parts`. Renvoyer une partie déjà enregistrée retourne son ETag avec `already_uploaded: true`, sans remplacer ses octets. HTTP **413** avec `Part exceeds the 10 MB part size` indique une partie trop grande. Les parties vides sont refusées avec `Empty part data`.

Finalisez par `POST` vers `complete_url`. Le serveur suit déjà les parties : aucun tableau d’ETag client n’est requis. S’il manque des parties, la réponse indique `Only N of M parts uploaded. Upload remaining parts before completing.` Consultez l’état, envoyez les parties manquantes et finalisez à nouveau. Ne répétez pas l’initialisation comme une opération idempotente : elle ouvre une autre session et aucun en-tête `Idempotency-Key` ne protège cette route.

## Délais dépassés, conflits et reprise sûre

`GET /api/upload/{session_id}/status` renvoie `status`, `bytes_uploaded`, `uploaded_parts`, `part_size`, `total_parts`, `has_multipart` et `file_id`. `file_id` vaut null jusqu’à la fin. Si la réponse finale est perdue, consultez d’abord cette route : une session `complete` et son ID permettent de récupérer le résultat sans importer une autre version.

Une session en attente jamais démarrée peut être retirée après **10 minutes** d’inactivité. Une session multipart démarrée peut l’être après **24 heures** sans écriture aboutie : ce délai n’est pas une expiration exacte. Après retrait, réinitialisez et renvoyez toutes les parties. Un créneau simultané d’identifiant abandonné expire après **15 minutes** sans renouvellement ; les requêtes de parties renouvellent le créneau d’une importation active.

| Erreur | Reprise |
| --- | --- |
| **403**, `You don't have upload permission in this workspace` | Demandez à l’administrateur d’autoriser l’action requise ou choisissez une destination autorisée. |
| **403**, `You don't have access to the upload page` | Le rôle doit autoriser l’accès à la page et l’importation pour importer via REST. |
| **404**, `Destination folder not found` | Vérifiez que l’ID appartient à cet espace de travail et est visible. Ne le remplacez pas par un nom de dossier. |
| **403**, `folder_locked` | Faites résoudre le verrou de destination par un administrateur autorisé avant de réessayer. |
| **400**, `File exceeds the … GB size limit for this workspace` | Utilisez un fichier plus petit ou faites modifier cette règle par l’administrateur. |
| **413** pour la taille de fichier de l’identifiant | Ne remplacez la clé que si un plafond supérieur est autorisé. Le serveur vérifie aussi les octets réellement reçus. |
| **400** avec `error_code: concurrent_upload_limit` | Terminez ou annulez les autres transferts. Consultez `max_concurrent_uploads` dans la réponse. |
| **409**, `Upload session is already complete` | Consultez l’état et récupérez l’ID du fichier stocké. |
| **429** ou **503** réessayable | Respectez `Retry-After`, gardez l’état multipart et renvoyez les parties manquantes sans ouvrir de sessions de remplacement parallèles. |

Les contrôles de stockage, taille/extension, plafond par membre et importations simultanées précèdent ceux de destination/version. La finalisation revérifie les limites applicables sur les octets reçus : réussir l’initialisation ne garantit pas la réussite finale.

Une importation de même nom peut créer une version d’un fichier existant si vos droits le permettent : elle ne crée pas toujours un fichier. Pour un remplacement voulu, envoyez `file_id` et la dernière valeur connue de `expected_version` à l’initialisation. Une version périmée produit **409** `version_conflict` : actualisez et décidez si vous remplacez les données plus récentes. Utilisez un nom de test unique pour éviter un changement de version accidentel. La règle max_versions de l’espace de travail peut supprimer définitivement les objets des anciennes versions après un remplacement réussi. Sans ce réglage, **10 entrées de version sont conservées** par défaut. Sauvegardez les anciennes révisions nécessaires avant de remplacer un fichier : chaque importation ne conserve pas un historique illimité.

Pour abandonner une session inachevée, envoyez `DELETE /api/upload/{session_id}` avec la même autorisation. Cela interrompt le stockage partiel et retire la session. Une session absente ou en échec renvoie `ok: true` avec `already_gone: true`. Une session terminée renvoie **409** et n’est pas supprimée par cette route d’annulation. L’annulation fait perdre la progression non enregistrée du transfert, sans annuler un fichier ou une version déjà finalisés.

Pour un PUT unique, vous pouvez envoyer `X-Dosya-Sha256` avec exactement 64 caractères hexadécimaux du SHA-256 attendu. Si le condensat correspond, `hash_verified: true` est défini. Sinon, **400** `hash_mismatch` renvoie les hachages attendu et reçu. Sans cet en-tête, false indique l’absence de condensat client, pas une vérification ratée. La finalisation multipart n’offre pas cette garantie de hachage en un appel : vérifiez séparément les octets téléchargés si l’intégrité est essentielle.

Excluez les jetons des traces de débogage et gardez privées les métadonnées de session. Un jeton perdu ne se récupère pas depuis sa ligne masquée. Révoquez les identifiants compromis ; n’envoyez pas les en-têtes d’autorisation d’importation à l’assistance.

## Résultat attendu

Une session terminée désigne un fichier durable dans l’espace de travail et le dossier choisis. Le nombre d’octets renvoyé reflète le corps reçu. Une cible existante de même nom peut plutôt recevoir une nouvelle version. Vérifiez l’ID, la taille et la version avant de déclarer le transfert réussi.

## Guides associés

- [Créer un identifiant API à portée limitée](/developers/api-key)
- [Vérifier les octets du fichier en le téléchargeant](/developers/api-download-file)
