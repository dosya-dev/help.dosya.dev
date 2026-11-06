---
{
  "articleId": "hc-cloud-import-reconnect-expired",
  "locale": "fr",
  "revision": 1,
  "title": "Reconnectez un compte d’importation cloud expiré",
  "summary": "Rétablissez une connexion refusée par le service distant, effectuez un nouveau parcours OAuth et vérifiez que la même identité peut parcourir les fichiers.",
  "category": "integrations",
  "articleSlug": "cloud-import-reconnect-expired",
  "status": "published",
  "lastReviewed": "2026-10-29",
  "verification": "Revue locale des sources le 14/10/2026 : apps/web/src/components/cloud-import/use-cloud-browser.ts, apps/web/src/components/cloud-import/provider-picker-dialog.tsx, apps/api/src/pages/api/cloud/browse.ts, apps/api/src/lib/cloud-import/tokens.ts, apps/api/src/pages/api/cloud/callback/[provider].ts. Le comportement en production du guide « Reconnectez un compte d’importation cloud expiré » n’a pas été testé. Cette révision attend sa publication. Nouvelle vérification ciblée des libellés d’importation le 22/10/2026 sur apps/web/src/pages/integrations/google.tsx, apps/web/src/pages/integrations/onedrive.tsx et apps/web/src/pages/integrations/dropbox.tsx : chaque page utilise un libellé propre au fournisseur. La date lastReviewed de l’article entier reste inchangée.",
  "related": [
    "hc-cloud-import-connect",
    "hc-cloud-import-progress"
  ],
  "keywords": [
    "reconnexion d’un compte d’importation cloud expiré",
    "opérations d’importation cloud",
    "aide dosya",
    "intégration au stockage cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "fd35f3d0f0d9c53b7f27e612cfa9e2f6ae891c4defe892f47873d7f62ae3b3d0"
}
---
dosya n’affiche la reconnexion que si la navigation reçoit 401 avec `RECONNECT_REQUIRED`. Une limitation ordinaire du fournisseur déclenche une reprise automatique après délai, tandis qu’une erreur passagère de chargement de la liste propose **Réessayer**. Aucun de ces deux cas ne doit déclencher OAuth.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cloud-import-reconnect-expired-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cloud-import-reconnect-expired-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cloud-import-reconnect-expired-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cloud-import-reconnect-expired-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/cloud-import-reconnect-expired-help-workflow-2026-10-14.webp" alt="Processus en quatre étapes : vérifier la présence du message Vous devez reconnecter ce compte avant de pouvoir importer, choisir Reconnecter pour une nouvelle autorisation, vérifier que l’adresse e-mail apparaît une seule fois dans Comptes connectés, puis parcourir un élément connu pour tester le jeton renouvelé de bout en bout." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Le schéma commence par « Vérifier la présence du message Vous devez reconnecter ce compte avant de pouvoir importer » et se termine par « Parcourir un élément connu pour tester le jeton renouvelé de bout en bout ». <a class="workflow-map-full" href="/screenshots/cloud-import-reconnect-expired-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cloud-import-reconnect-expired-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cloud-import-reconnect-expired-help-workflow-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Étapes

1. Ouvrez le sélecteur avec le bouton d’importation propre au fournisseur et vérifiez la présence du message exact **Vous devez reconnecter ce compte avant de pouvoir importer.**
2. Choisissez **Reconnecter**. Le même parcours OAuth signé que pour une nouvelle connexion commence.
3. Chez le fournisseur cloud, choisissez l’adresse e-mail de la ligne dosya périmée et autorisez l’accès en lecture.
4. Revenez à sa page et vérifiez que **Comptes connectés** affiche cette adresse une seule fois. Le rappel seul ne prouve pas la réussite.
5. Choisissez **Importer** sur cette ligne et attendez la liste **Dossier racine**, sans alerte de reconnexion.
6. Parcourez un élément distant connu, puis fermez le sélecteur sans importer ou lancez une petite importation pour vérifier le jeton renouvelé de bout en bout.

L’enregistrement des comptes crée ou met à jour la ligne selon l’identité stable du fournisseur, avec les jetons d’accès et de renouvellement actualisés. Reconnecter le même compte met donc à jour sa ligne, sans créer volontairement un doublon. Une autre identité fournisseur crée une ligne de compte connecté distincte.

## Résultat attendu

Le sélecteur liste la racine du compte réautorisé et n’affiche plus **Reconnecter**. L’adresse e-mail reste celle voulue et une navigation ou une importation test réussit.

## Guides associés

- [Connectez un compte cloud](/integrations/connect-cloud-account)
- [Suivez une importation](/integrations/import-progress)