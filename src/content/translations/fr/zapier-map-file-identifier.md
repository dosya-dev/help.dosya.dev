---
{
  "articleId": "hc-zapier-map-file-identifier",
  "locale": "fr",
  "revision": 1,
  "title": "Associer un identifiant de fichier dosya dans Zapier",
  "summary": "Associez le File ID stable de dosya dans Zapier, distinguez la racine d’un dossier inconnu et gardez les actions ciblées sur le bon fichier au fil des versions.",
  "category": "integrations",
  "articleSlug": "zapier-map-file-identifier",
  "status": "published",
  "lastReviewed": "2026-10-29",
  "verification": "Sources examinées localement le 14/10/2026 : apps/zapier/src/lib/file-row.js, apps/zapier/src/triggers/new-file.js, apps/zapier/src/searches/find-file.js, apps/zapier/src/lib/files.js. Le comportement en production de « Associer un identifiant de fichier dosya dans Zapier » n’a pas été testé. Cette révision attend sa publication.",
  "related": [
    "hc-zapier-connect",
    "hc-zapier-troubleshoot"
  ],
  "keywords": [
    "associer un identifiant de fichier Zapier",
    "détails de fiabilité des processus Zapier",
    "aide dosya",
    "intégration de stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "6a307458d91413f172844e7b51a473d35354969fbec6bb9e4d9fd51b786a40a6"
}
---
Les noms de fichiers dosya peuvent se répéter ou changer. Zapier fournit l’ID stable dans `id` et `file_id`. Ces valeurs désignent le même fichier, tandis que `name` est une donnée d’affichage.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/zapier-map-file-identifier-help-workflow-2026-10-14.webp" data-light-href="/screenshots/zapier-map-file-identifier-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/zapier-map-file-identifier-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/zapier-map-file-identifier-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/zapier-map-file-identifier-help-workflow-2026-10-14.webp" alt="Quatre volets : tester un fichier unique, associer File ID ou file_id, interpréter folder_id à null comme la racine et vérifier l’ID en aval avec la source." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Quatre volets : tester un fichier unique, associer File ID ou file_id, interpréter folder_id à null comme la racine et vérifier l’ID en aval avec la source. <a class="workflow-map-full" href="/screenshots/zapier-map-file-identifier-help-workflow-2026-10-14.webp" data-light-href="/screenshots/zapier-map-file-identifier-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/zapier-map-file-identifier-help-workflow-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Étapes

1. Dans le déclencheur dosya source ou l’étape **Find a File**, testez avec un fichier non confidentiel au nom unique et examinez les champs renvoyés.
2. Associez **File ID** (`file_id`) aux actions dosya suivantes qui demandent un fichier. Le champ `id` au premier niveau est identique et permet à Zapier de dédupliquer les envois du déclencheur.
3. N’utilisez pas **File name** comme identité. Deux dossiers peuvent contenir le même nom, et un renommage ultérieur ne change pas l’ID stable.
4. Utilisez `folder_id` uniquement pour le routage. Un ID de dossier `null` indique explicitement la racine de l’espace de travail, pas un échec d’examen du dossier.
5. Si la version compte, utilisez le champ `version` d’un webhook **New File** ou d’un échantillon. **Find a File** ne promet délibérément aucune version : ses deux modes de recherche ne renvoient pas un champ de version cohérent.
6. Faites un test en aval et comparez l’ID renvoyé à la sortie source. Si vous utilisez un échantillon enregistré, actualisez-le avant publication pour que le fichier témoin existe encore dans l’espace de travail choisi.

Le champ `file` du déclencheur est un pointeur à lecture différée. Zapier ne télécharge les octets que si une étape suivante utilise ce champ. Associer le nom ou l’ID seul ne transfère aucun fichier et ne consomme aucun trafic sortant de téléchargement.

<figure class="help-screenshot"><a href="/screenshots/zapier-integration-overview-2026-10-13.webp"><img src="/screenshots/zapier-integration-overview-2026-10-13.webp" alt="Référence pour « Associer un identifiant de fichier dosya dans Zapier » : présentation de l’intégration Zapier de dosya." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Référence pour « Associer un identifiant de fichier dosya dans Zapier » : présentation de l’intégration Zapier de dosya. <a href="/screenshots/zapier-integration-overview-2026-10-13.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

L’action reçoit l’ID stable exact du fichier dosya et cible la bonne fiche, même si des noms se répètent ou si le fichier reçoit des versions. Le routage des dossiers traite `null` comme la racine, et les processus n’inventent pas de version absente de la réponse de recherche.

## Guides associés

- [Connecter dosya à Zapier](/integrations/zapier)
- [Résoudre les problèmes Zapier](/troubleshooting/zapier)
