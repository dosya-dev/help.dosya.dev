---
{
  "articleId": "hc-cloud-import-choose-provider-account",
  "locale": "fr",
  "revision": 1,
  "title": "Choisissez le bon compte du fournisseur cloud",
  "summary": "Identifiez le compte connecté par son adresse e-mail, changez de compte sans garder l’état précédent et confirmez la source avant de lancer l’importation.",
  "category": "integrations",
  "articleSlug": "cloud-import-choose-provider-account",
  "status": "published",
  "lastReviewed": "2026-10-29",
  "verification": "Revue locale des sources le 14/10/2026 : apps/web/src/components/cloud-import/connected-accounts-card.tsx, apps/web/src/components/cloud-import/provider-picker-dialog.tsx, apps/web/src/api/cloud-import.ts, apps/api/src/pages/api/cloud/accounts/index.ts. Le comportement en production du guide « Choisissez le bon compte du fournisseur cloud » n’a pas été testé. Cette révision attend sa publication. Nouvelle vérification ciblée des libellés d’importation le 22/10/2026 sur apps/web/src/pages/integrations/google.tsx, apps/web/src/pages/integrations/onedrive.tsx, apps/web/src/pages/integrations/dropbox.tsx et apps/web/src/components/cloud-import/connected-accounts-card.tsx : les pages utilisent un libellé propre au fournisseur, les lignes de compte utilisent Importer. La date lastReviewed de l’article entier reste inchangée.",
  "related": [
    "hc-cloud-import-connect",
    "hc-cloud-import-browse-provider"
  ],
  "keywords": [
    "choisir un compte d’importation cloud",
    "contrôles du fournisseur d’importation cloud",
    "aide dosya",
    "intégration au stockage cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "c85a235d2f45d78181b51de580f78fa9146a2bbe942fbdcfbb9fc248f68ff8ce"
}
---
dosya conserve chaque identité Google Drive, OneDrive ou Dropbox liée dans une ligne de compte distincte. Le sélecteur d’adresses e-mail n’apparaît que si plusieurs comptes du même fournisseur sont connectés.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cloud-import-choose-provider-account-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cloud-import-choose-provider-account-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cloud-import-choose-provider-account-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cloud-import-choose-provider-account-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/cloud-import-choose-provider-account-help-workflow-2026-10-14.webp" alt="Processus en quatre étapes : retrouver l’adresse e-mail voulue dans Comptes connectés, la choisir dans le sélecteur, vérifier le passage au Dossier racine et l’effacement des sélections, puis lancer l’importation et vérifier l’adresse dans la confirmation." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Le schéma commence par « Vérifier l’adresse e-mail du fournisseur voulu dans Comptes connectés » et se termine par « Lancer l’importation et vérifier que la confirmation indique la même adresse ». <a class="workflow-map-full" href="/screenshots/cloud-import-choose-provider-account-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cloud-import-choose-provider-account-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cloud-import-choose-provider-account-help-workflow-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Étapes

1. Ouvrez la page du fournisseur et examinez **Comptes connectés**. Chaque ligne indique l’adresse e-mail et l’ancienneté de la connexion.
2. Utilisez **Importer** sur la ligne voulue si disponible. Son identifiant de compte est présélectionné dans le sélecteur.
3. Si vous avez utilisé le bouton général d’importation du fournisseur, et non **Importer** d’une ligne de compte, choisissez la bonne adresse e-mail dans le sélecteur de comptes.
4. Après le changement, vérifiez que le fil d’Ariane affiche **Dossier racine**, que la liste est rechargée et que le nombre d’éléments sélectionnés est remis à zéro, sans conserver les identifiants de dossiers d’un autre compte.
5. Sous l’adresse e-mail choisie, repérez un nom de dossier ou de fichier permettant d’identifier le compte. Sélectionnez seulement les racines à importer.
6. Choisissez **Importer** et vérifiez que la notification **Importation lancée** indique **Depuis**, puis l’adresse e-mail vérifiée.

Le nom fourni par le fournisseur est enregistré, mais la sélection utilise actuellement `account_email`. Cette adresse e-mail est l’identifiant décisif. Les comptes sont liés à l’utilisateur, pas à l’espace de travail. L’importation écrit dans l’espace de travail actif de dosya. Changer de compte réinitialise volontairement le fil d’Ariane et décoche les cases.

## Résultat attendu

L’adresse e-mail source dans la notification de lancement et la carte de progression correspond au compte choisi sur la page d’intégration. Les noms distants proviennent de cette identité. Aucune sélection d’un autre compte lié ne subsiste après le changement.

## Guides associés

- [Connectez un compte cloud](/integrations/connect-cloud-account)
- [Parcourez les fichiers du fournisseur](/integrations/cloud-import-browse-provider)