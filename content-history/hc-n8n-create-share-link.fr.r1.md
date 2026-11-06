---
{
  "articleId": "hc-n8n-create-share-link",
  "locale": "fr",
  "revision": 1,
  "title": "Créer un processus n8n qui génère un lien de partage dosya",
  "summary": "Créez un processus de partage n8n à partir d’un ID dosya obtenu en amont, testez une entrée contrôlée et évitez les liens en double après un résultat réseau ambigu.",
  "category": "integrations",
  "articleSlug": "n8n-create-share-link",
  "status": "published",
  "lastReviewed": "2026-10-29",
  "verification": "Sources examinées localement le 14/10/2026 : apps/n8n/examples/02-store-and-share-pdf.json, apps/n8n/nodes/Dosya/actions.ts, apps/n8n/nodes/Dosya/transport.ts, apps/n8n/test/actions.test.mts et apps/api/src/lib/share/create.ts. Le comportement en production de « Créer un processus n8n qui génère un lien de partage dosya » n’a pas été testé. Cette révision attend sa publication.",
  "related": [
    "hc-n8n-create-share-link-node",
    "hc-n8n-connect"
  ],
  "keywords": [
    "créer un lien de partage n8n",
    "processus n8n de lien de partage",
    "intégration dosya n8n",
    "partage de fichiers cloud n8n"
  ],
  "sourceRevision": 5,
  "sourceHash": "d1c6c329f9f8f6a7873ad0fca204977cc98acf0675272dbc9acf83887f58b32d"
}
---
Un processus de partage n8n complet reçoit ou crée un élément dosya, transmet son ID stable à **Share Link → Create** et utilise l’URL renvoyée. L’étape de partage crée un accès. Elle n’importe pas d’octets et ne prévient pas à elle seule un destinataire.


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/n8n-create-share-link-help-workflow-2026-10-14.webp" data-light-href="/screenshots/n8n-create-share-link-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/n8n-create-share-link-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/n8n-create-share-link-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/n8n-create-share-link-help-workflow-2026-10-14.webp" alt="Processus en quatre étapes : utiliser un ID dosya obtenu en amont, régler les options du lien, faire un essai manuel et vérifier le résultat sans connexion au compte." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Processus en quatre étapes : utiliser un ID dosya obtenu en amont, régler les options du lien, faire un essai manuel et vérifier le résultat sans connexion au compte. <a class="workflow-map-full" href="/screenshots/n8n-create-share-link-help-workflow-2026-10-14.webp" data-light-href="/screenshots/n8n-create-share-link-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/n8n-create-share-link-help-workflow-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Étapes

1. Partez d’un élément non confidentiel. Pour un fichier importé, utilisez le champ `id` du nœud dosya précédent. Pour un dossier, conservez sa sortie `fld_…`.
2. Ajoutez **Create Share Link**, choisissez **Share Link → Create** et fournissez l’ID cible au lieu de sélectionner un ancien échantillon de l’éditeur.
3. Configurez **Access Code**, **Expires In Days** et **View Only** pour le véritable destinataire. Utilisez un code d’accès d’au moins 8 caractères. `0` jour utilise le réglage par défaut de l’espace de travail.
4. Reliez l’envoi en aval uniquement à l’URL renvoyée dans `url`. Gardez le champ `id` pour gérer le lien ensuite et le champ `expires_at` si les destinataires ont besoin d’une échéance.
5. Faites un essai manuel. S’il réussit, il crée un vrai lien actif. Ne répétez pas le test et ne supposez pas que désactiver le processus supprime le lien.
6. Vérifiez le lien sans connexion au compte, puis activez le processus. Surveillez sa première exécution réelle. Confirmez qu’une entrée produit le lien attendu avant d’augmenter le volume.

L’exemple fourni **Store and share a PDF** renvoie `file_id`, `name`, `share_url` et `expires_at` depuis un nœud Upload suivi de Create Share Link. Ajoutez séparément un e-mail ou une réponse webhook si quelqu’un doit recevoir l’URL.


## Résultat attendu

Chaque entrée acceptée correspond à la ressource dosya prévue et produit une URL publique vérifiée avec l’accès effectif configuré. L’étape d’envoi du processus ne reçoit cette URL qu’après la réussite de la création.

Le nœud relance automatiquement la requête après un 429, dans la limite de trois tentatives au total, si l’attente est de 30 secondes ou moins. Il ne répète pas la création après un délai dépassé, un 502, 503 ou 504 : la première requête peut déjà avoir créé un lien. Vérifiez dosya avant de réessayer manuellement.

## Guides associés

- [Configurer le nœud de lien de partage n8n](/integrations/n8n-create-share-link-node)
- [Connecter n8n](/integrations/n8n-connect)
