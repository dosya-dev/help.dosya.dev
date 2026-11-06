---
{
  "articleId": "hc-cloud-import-connect",
  "locale": "fr",
  "revision": 1,
  "title": "Connectez un compte cloud pour importer",
  "summary": "Connectez Google Drive, OneDrive ou Dropbox par le parcours OAuth publié, vérifiez l’identité reçue et résolvez les erreurs à partir des messages exacts du rappel.",
  "category": "integrations",
  "articleSlug": "connect-cloud-account",
  "status": "published",
  "lastReviewed": "2026-10-29",
  "verification": "Revue locale des sources le 14/10/2026 : apps/web/src/pages/profile/integrations.tsx, apps/web/src/components/cloud-import/cloud-connect-notice.tsx, apps/api/src/pages/api/cloud/connect/[provider].ts, apps/api/src/pages/api/cloud/callback/[provider].ts, apps/api/src/pages/api/cloud/providers.ts. Le comportement en production du guide « Connectez un compte cloud pour importer » n’a pas été testé. Cette révision attend sa publication.",
  "related": [
    "hc-import-google-drive",
    "hc-import-onedrive",
    "hc-import-dropbox",
    "hc-cloud-import-disconnect"
  ],
  "keywords": [
    "connexion de compte cloud",
    "connexion Google Drive",
    "connexion OneDrive",
    "connexion Dropbox",
    "importation OAuth",
    "comptes connectés",
    "transfert de fichiers"
  ],
  "sourceRevision": 6,
  "sourceHash": "e79c134b45df8f4ccaa4195a007bda1f9bdb028a93b89367ea66e6dc0eff2a19"
}
---
Connectez-vous depuis la page d’intégration dosya : le serveur crée une requête OAuth signée, liée à la session. Le fournisseur accorde un accès en lecture pour l’importation. dosya ne vous demande jamais de coller votre mot de passe ou votre jeton d’accès.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/connect-cloud-account-workflow-map-2026-10-14.webp" data-light-href="/screenshots/connect-cloud-account-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/connect-cloud-account-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/connect-cloud-account-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/connect-cloud-account-workflow-map-2026-10-14.webp" alt="Processus en quatre étapes pour connecter un compte cloud : choisir Connecter un compte pour le fournisseur voulu, vérifier son adresse e-mail et l’accès en lecture demandé avant accord, retrouver la même adresse dans Comptes connectés, puis ouvrir Importer et vérifier qu’un élément connu apparaît." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Le schéma commence par « Choisir Connecter un compte pour le fournisseur cloud voulu » et se termine par « Ouvrir Importer pour ce compte et vérifier qu’un élément connu apparaît dans le sélecteur ». <a class="workflow-map-full" href="/screenshots/connect-cloud-account-workflow-map-2026-10-14.webp" data-light-href="/screenshots/connect-cloud-account-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/connect-cloud-account-workflow-map-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Étapes

1. Connectez-vous à dosya dans le navigateur. Ouvrez **Intégrations** et choisissez **Connecter un compte** pour un fournisseur configuré.
2. Sur l’écran de consentement Google Drive, OneDrive ou Dropbox, vérifiez l’adresse e-mail du compte connecté et l’accès en lecture demandé avant d’autoriser dosya.
3. Revenez à la page du fournisseur et retrouvez cette adresse dans **Comptes connectés**. La ligne du compte confirme la réussite.
4. Si la page indique **Connexion annulée**, **La tentative de connexion a expiré**, **Le fournisseur a refusé la connexion** ou **Impossible d’enregistrer le compte pendant la connexion**, relancez une connexion depuis dosya.
5. Choisissez **Importer** à côté du nouveau compte et vérifiez que le sélecteur peut lister un fichier ou un dossier sans risque.
6. Fermez le sélecteur sans importer pour un simple test de connexion, ou sélectionnez le contenu vérifié et poursuivez avec le guide d’importation.

Seuls les fournisseurs configurés dans l’API déployée sont listés : Google Drive, OneDrive et Dropbox sont enregistrés. L’état OAuth est à usage unique et lié à la session connectée. La connexion appartient à l’utilisateur dosya. Il peut ensuite l’utiliser pour importer dans un espace de travail où il possède le droit `upload_files`.

## Résultat attendu

La page du fournisseur affiche une ligne dans **Comptes connectés**, avec l’adresse e-mail autorisée et l’ancienneté de la connexion. Son action **Importer** ouvre la racine distante. Après lecture des paramètres de rappel, la page les retire de l’URL : l’actualiser ne réaffiche pas un ancien avis.

## Guides associés

- [Importez depuis Google Drive](/integrations/google-drive)
- [Importez depuis OneDrive](/integrations/onedrive)
- [Importez depuis Dropbox](/integrations/dropbox)
- [Déconnectez un compte d’importation cloud](/integrations/disconnect-cloud-account)