---
{
  "articleId": "hc-api-download-file",
  "locale": "fr",
  "revision": 1,
  "title": "Télécharger un fichier avec l’API REST",
  "summary": "Obtenez une URL de téléchargement REST signée, choisissez sa durée ou la version du fichier, récupérez et vérifiez les octets, puis résolvez les blocages de droits, de verrou ou de quota.",
  "category": "developers",
  "articleSlug": "api-download-file",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Code source examiné le 14/10/2026. Éléments vérifiés : apps/api/src/pages/api/files/[id]/download-url.ts ; apps/api/src/lib/download-ttl.ts ; apps/api/src/lib/download-ttl.unit.test.ts ; apps/api/src/lib/files/download-grant-core.ts ; apps/api/src/pages/api/files/[id]/download-url.access.unit.test.ts ; apps/api/src/lib/files/version-one.ts ; apps/api/src/pages/api/files/[id]/unlock.ts ; apps/api/src/lib/access/rest-scope.ts ; apps/api/src/pages/api/files/index.ts ; apps/api/src/middleware.ts ; apps/api/src/lib/r2-presign.ts ; apps/api/src/lib/usage/enforce.ts ; apps/api/src/lib/usage/plan-limits.ts ; apps/web/src/components/api-keys/create-key-dialog.tsx. Contrats du dépôt et tests vérifiés localement, sans requête ni identifiant de production.",
  "related": [
    "hc-rest-api-connect",
    "hc-api-key-scopes"
  ],
  "keywords": [
    "API REST",
    "télécharger un fichier",
    "stockage cloud",
    "URL de téléchargement signée",
    "authentification API"
  ],
  "sourceRevision": 6,
  "sourceHash": "97c9d3f3a1550e770be7e327834f9d58c3e91ebc1a2aa4b7ec893964a80994f5"
}
---
Téléchargez un fichier stocké avec l’API REST en deux requêtes : obtenez une URL temporaire autorisée via `GET /api/files/{file_id}/download-url`, puis récupérez le fichier depuis le stockage. La réponse d’autorisation est du JSON, pas des octets de fichier ni une redirection. Gardez l’URL privée : toute personne qui la possède peut récupérer l’objet autorisé jusqu’à son expiration.

## Choisir un fichier que vous pouvez télécharger

Utilisez une clé API **Read only** ou **Accès total**, avec **API REST** activé. Au besoin, créez-la dans **Profil → Clés API → Créer une clé API**, puis enregistrez le jeton complet lors de son unique affichage, avant de quitter l’écran. Une restriction à un espace de travail peut limiter la clé ; les clés ordinaires avec ancrage de dossier sont refusées sur ce protocole.

Utilisez `GET /api/files?workspace_id=WORKSPACE_ID` pour trouver un identifiant de fichier. Ajoutez `folder_id` pour un dossier précis. Le fichier doit appartenir à un espace de travail dont vous êtes membre, rester dans le périmètre autorisé au membre, être visible pour vous et autoriser le téléchargement. Votre rôle doit permettre l’accès à la page des fichiers et **download_files** : pouvoir afficher un aperçu ne suffit pas.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-download-file-workflow-map-2026-10-14.webp" data-light-href="/screenshots/api-download-file-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/api-download-file-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-download-file-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-download-file-workflow-map-2026-10-14.webp" alt="Processus « Télécharger un fichier avec l’API REST » : demander l’URL autorisée et l’utiliser rapidement, puis vérifier que les octets téléchargés correspondent au fichier source." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Processus « Télécharger un fichier avec l’API REST » : demandez l’URL de téléchargement autorisée et utilisez-la rapidement. Vérifiez que les octets téléchargés correspondent au fichier source. <a class="workflow-map-full" href="/screenshots/api-download-file-workflow-map-2026-10-14.webp" data-light-href="/screenshots/api-download-file-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/api-download-file-workflow-map-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Étapes : demander et utiliser l’autorisation

Définissez `DOSYA_API_KEY` de façon privée et remplacez l’identifiant de fichier ci-dessous. Cet exemple Bash utilise curl et Python 3, enregistre l’autorisation dans un fichier aux droits d’accès restreints et n’affiche pas l’URL signée :

```bash
set -e
umask 077
DOSYA_FILE_ID='REPLACE_WITH_FILE_ID'
DOSYA_GRANT_FILE=$(mktemp)
curl --fail-with-body --silent --show-error \
  "https://api.dosya.dev/api/files/$DOSYA_FILE_ID/download-url" \
  -H "Authorization: Bearer $DOSYA_API_KEY" \
  -o "$DOSYA_GRANT_FILE"
python3 - "$DOSYA_GRANT_FILE" <<'PYTHON'
import json, sys
from urllib.request import urlopen
grant = json.load(open(sys.argv[1]))
with urlopen(grant["url"]) as response, open("dosya-download.bin", "wb") as output:
    while chunk := response.read(1024 * 1024):
        output.write(chunk)
from pathlib import Path
actual = Path("dosya-download.bin").stat().st_size
if actual != grant["size"]:
    raise SystemExit(f"Size mismatch: received {actual}, expected {grant['size']}")
print("Downloaded", grant["name"], "bytes:", actual, "region:", grant["region"])
PYTHON
rm -f "$DOSYA_GRANT_FILE"
```

Arrêtez-vous si l’autorisation échoue, au lieu de lire un ancien fichier JSON. L’exemple exige Python **3.8 ou ultérieur** et écrit dans `dosya-download.bin`. Choisissez un autre nom de sortie local avant de le relancer si vous devez conserver un téléchargement précédent.

Une réponse d’autorisation réussie (**200**) contient exactement les champs utiles : `url`, `size` en octets, `name` et `region`. Cette route n’inclut pas `ok: true`. Récupérez `url` tel que renvoyé, avec tous ses paramètres de signature, sans joindre votre clé API dosya à la requête de stockage. L’autorisation vérifie vos droits ; le stockage utilise la signature de l’URL.

Comparez la taille téléchargée à `size`. Pour mieux vérifier l’intégrité, comparez un SHA-256 local à une empreinte source fiable : un nom ou une longueur identiques ne prouvent pas que le contenu est identique. Conservez l’identité du fichier et de la version choisis avec le résultat de la vérification.

## Validité de l’URL, versions et décompte

| Paramètre de requête | Comportement pris en charge |
| --- | --- |
| `ttl` | Secondes entières, **300 secondes (5 minutes)** par défaut. Les valeurs positives sont plafonnées à **3 600 secondes (1 heure)**. Absence, valeur invalide ou non positive : 300. |
| `version` | Un numéro de version positif sélectionne cette révision stockée. Omettez-le pour le fichier actuel. Une version valide inexistante renvoie **404** `Version not found`. |
| `region` | Région attendue facultative. Une différence renvoie **404** `File not found`, sans rediriger le fichier vers un nouvel emplacement. |
| `ut` | Jeton de déverrouillage valide pour le fichier de cet utilisateur sous verrouillage complet, si requis. Il ne contourne pas les contrôles de rôle ou de visibilité. |

Par exemple, `/api/files/FILE_ID/download-url?version=1&ttl=3600` demande la première version avec une URL valable une heure. La version initiale d’un fichier jamais modifié est prise en charge même sans entrée de version antérieure. Utilisez des entiers positifs explicites : une valeur `version` mal formée ne sélectionne pas une révision de façon fiable.

L’expiration concerne les requêtes Range ultérieures autant que le premier GET. Pour télécharger longtemps ou lire un média, demandez une durée adaptée, au maximum une heure. Si le stockage refuse une URL expirée, obtenez une nouvelle autorisation avec un identifiant toujours autorisé. Modifier l’expiration dans l’ancienne URL invalide sa signature.

Le quota de téléchargement en octets applicable à l’identifiant ou au forfait est débité de la taille complète de la version choisie **dès l’émission de l’autorisation**, même sans téléchargement ou pour une simple plage. Des autorisations répétées peuvent donc débiter le quota plusieurs fois. Gardez en cache une autorisation privée non expirée pour la tâche prévue, au lieu de demander une URL par bloc. L’événement d’audit de téléchargement consigne l’émission : il ne prouve pas que le destinataire a reçu tous les octets.

## Diagnostiquer un téléchargement indisponible

| Statut et erreur | Signification et reprise |
| --- | --- |
| **401**, `Invalid or expired API key` | Remplacez le jeton absent, révoqué ou expiré avant de demander une autre autorisation. |
| **403**, `Access denied` | Vous n’êtes pas membre de l’espace de travail du fichier. |
| **403**, `This file is outside the folder you're confined to` | Le périmètre de dossier du membre exclut ce fichier. |
| **403**, `You don't have download permission` | Demandez à un administrateur le droit de télécharger. L’autorisation d’aperçu ne le remplace pas. |
| **403**, `This file is view-only and cannot be downloaded` | Respectez le verrou de lecture seule : ce point de terminaison ne fournit pas d’octets téléchargeables. |
| **403**, `This file is locked. Enter the lock password to access it.` | Obtenez un jeton de déverrouillage de fichier valide par le processus autorisé, puis envoyez `ut`. |
| **403**, `Invalid or expired unlock token. Please re-enter the password.` | Répétez le déverrouillage autorisé : l’ancien jeton n’est plus valide. |
| **404**, `File not found` | Vérifiez l’identifiant et la région facultative. Contenu masqué et ancêtres verrouillés produisent volontairement la même réponse qu’un contenu absent. |
| **429** avec `Retry-After` | Attendez le délai en secondes. La limite de requêtes ou d’octets téléchargés d’une clé peut refuser l’autorisation avant qu’une URL existe. |
| **500**, `Download failed: …` | La signature de l’URL n’a pas abouti. Conservez l’erreur sans données sensibles et réessayez plus tard. Ne publiez ni détails de stockage ni identifiants dans les journaux. |

Un fichier sous verrouillage complet peut être déverrouillé avec `POST /api/files/{file_id}/unlock` et le JSON `{"password":"REPLACE_WITH_LOCK_PASSWORD"}`. Le `unlock_token` renvoyé est valable **une heure**, appartient à l’appelant et ne retire pas le verrou. Ce POST exige l’accès complet : une clé REST en lecture seule ne peut pas l’appeler. Utilisez un identifiant à accès complet autorisé séparément ou l’application connectée pour cette étape avec mot de passe, puis gardez le jeton privé. Évitez les essais répétés de mots de passe : le déverrouillage est limité en fréquence.

Avant la signature de l’URL, les contrôles portent sur l’appartenance à l’espace de travail, l’accès à la page des fichiers, les restrictions de dossier, le droit de télécharger, les masquages et verrous des ancêtres, le verrou du fichier, la version et le quota d’octets. Une autorisation expirée n’efface pas le fichier stocké. Télécharger ne crée ni lien de partage ni notification à un destinataire choisi.

## Protéger la copie téléchargée et l’URL

Révoquer la clé API empêche de nouvelles autorisations authentifiées, sans révoquer une URL de stockage déjà émise : attendez la fin de sa courte durée de validité. Évitez les URL signées dans les captures, rapports de problème, journaux de requêtes ou analyses. N’exécutez pas de commandes avec le traçage du shell lorsque des secrets sont présents.

Le fichier local est une copie distincte sous votre contrôle. Supprimer ou modifier le fichier cloud n’efface pas cette copie téléchargée. Supprimez le fichier temporaire d’autorisation après usage et stockez les données téléchargées avec les droits requis par leur contenu.

## Résultat attendu

Le fichier local contient la version choisie et a la taille annoncée par l’autorisation. Le fichier stocké reste dans son espace de travail. L’URL temporaire ne donne accès que pendant sa validité ; une copie téléchargée reste disponible indépendamment de cette durée.

## Guides associés

- [Authentification API REST et liste des espaces de travail](/developers/rest-api-quickstart)
- [Gérer l’identifiant des autorisations de téléchargement](/developers/api-key)
