---
{
  "articleId": "hc-webdav-clear-stale-credentials",
  "locale": "fr",
  "revision": 1,
  "title": "Effacer les anciens identifiants WebDAV",
  "summary": "Retirez les anciens identifiants WebDAV dosya du client ou du gestionnaire système, puis reconnectez-vous avec la bonne adresse e-mail et la bonne clé API sans risque.",
  "category": "integrations",
  "articleSlug": "webdav-clear-stale-credentials",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Sources examinées localement le 2026-10-14 dans apps/web/src/pages/integrations/webdav.tsx, apps/web/src/lib/integrations.ts, apps/api/src/lib/webdav/auth.ts, apps/api/src/pages/webdav/[...path].ts et apps/web/src/components/api-keys/api-keys-section.tsx. Les boîtes de dialogue d’identifiants système et l’authentification en production n’ont pas été testées. Contrôle ciblé le 2026-10-23 : vérification d’interpretPath dans apps/api/src/lib/webdav/views.ts et de apps/api/src/lib/webdav/methods/propfind.ts. Un montage ancré expose directement le dossier autorisé, sans collection virtuelle All. L’étape de vérification d’un élément connu a été précisée pour chaque racine. Date de revue complète conservée. Aucun montage en production.",
  "related": [
    "hc-webdav-connect",
    "hc-webdav-lock-permission-errors"
  ],
  "keywords": [
    "effacer les anciens identifiants WebDAV",
    "fiabilité de la connexion WebDAV",
    "aide dosya",
    "intégration du stockage cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "4849289e95a3ebd7fc85318d8983833daceb5ad343c77d87cfd2aa59df826841"
}
---
Un client WebDAV peut continuer à envoyer un ancien mot de passe après mise à jour du montage visible. dosya utilise HTTP Basic : le nom d’utilisateur doit correspondre à l’adresse e-mail du propriétaire de la clé API, sans distinction de casse, et le mot de passe doit être une clé `dos_…` complète et valide. L’utilisation du mot de passe du compte, d’un préfixe masqué ou d’une clé révoquée ou liée à une autre adresse provoque une réponse **401 Unauthorized**.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/webdav-clear-stale-credentials-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webdav-clear-stale-credentials-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webdav-clear-stale-credentials-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/webdav-clear-stale-credentials-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/webdav-clear-stale-credentials-help-workflow-2026-10-14.webp" alt="Processus en quatre étapes : déconnecter le montage WebDAV, retirer seulement les anciens identifiants dosya, vérifier la clé de remplacement et se reconnecter au point indiqué." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Processus en quatre étapes : déconnecter le montage WebDAV, retirer seulement les anciens identifiants dosya, vérifier la clé de remplacement et se reconnecter au point indiqué. <a class="workflow-map-full" href="/screenshots/webdav-clear-stale-credentials-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webdav-clear-stale-credentials-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webdav-clear-stale-credentials-help-workflow-2026-10-14-dark.webp">Voir la capture en taille réelle</a>.</figcaption></figure>

Avant d’effacer des identifiants, copiez le point de terminaison actuel depuis **Intégrations → WebDAV** et notez l’ID d’espace de travail voulu. Effacer un identifiant commun à l’hôte peut affecter d’autres montages utilisant volontairement les mêmes identifiants `api.dosya.dev`. Retirez l’entrée correspondante la plus précise et prévoyez de reconnecter ces montages.

## Étapes

1. Terminez les transferts actifs, fermez les fichiers ouverts depuis le montage et déconnectez ou démontez le volume dosya concerné. Le client peut garder une connexion authentifiée jusqu’à la fermeture du montage.
2. Ouvrez le gestionnaire d’identifiants utilisé par le client : il peut s’agir de Keychain Access sur macOS ou de Credential Manager sur Windows. Certaines applications WebDAV gardent les mots de passe dans leur propre profil de connexion.
3. Cherchez `api.dosya.dev`, le point WebDAV ou l’adresse e-mail enregistrée. Supprimez seulement l’ancien identifiant Internet/réseau ou effacez le mot de passe du profil client concerné. Ne retirez pas les connexions navigateur ou système sans rapport.
4. Dans **Profil → Clés API** de dosya, vérifiez que la clé de remplacement est active, inclut **WebDAV**, atteint l’espace de travail du point et appartient à l’adresse e-mail que vous saisirez. Générez une clé dédiée si l’ancien secret complet n’est plus disponible.
5. Reconnectez-vous avec l’URL indiquée copiée de la page d’intégration. Saisissez l’adresse du propriétaire de la clé comme nom d’utilisateur et la clé API complète comme mot de passe. Refusez toute invite demandant votre mot de passe de compte dosya habituel.
6. Sans ancrage, ouvrez **All**. Pour un montage ancré, utilisez le dossier autorisé qui s’ouvre à la racine. Listez un dossier connu de cette arborescence. Téléchargez un fichier sans risque, puis faites une écriture jetable seulement si la portée de la clé et le rôle l’autorisent : cela distingue une authentification réussie d’un refus de droits ultérieur.

<figure class="help-screenshot"><a href="/screenshots/developer-webdav-overview-2026-10-13.webp"><img src="/screenshots/developer-webdav-overview-2026-10-13.webp" alt="Présentation WebDAV dosya avec Get API Key, l’URL de montage indiquée et les étapes Browse après effacement des identifiants enregistrés." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Présentation WebDAV dosya avec Get API Key, l’URL de montage indiquée et les étapes Browse après effacement des identifiants enregistrés. <a href="/screenshots/developer-webdav-overview-2026-10-13.webp">Voir la capture en taille réelle</a>.</figcaption></figure>

Un 401 après effacement indique encore un problème d’entrée Basic : en-tête mal formé, mot de passe `dos_` absent, clé invalide ou révoquée, mauvaise adresse e-mail du propriétaire ou clé de site WordPress. Un 403 signifie que l’authentification a réussi, mais que la requête a été refusée en raison du protocole, d’une condition d’horaire/IP, d’une restriction à un espace de travail, de l’appartenance ou du rôle. Une erreur de recherche d’authentification côté serveur renvoie 500, pas une nouvelle invite de mot de passe.

Révoquer l’ancienne clé API dans dosya empêche son usage ultérieur sans effacer les copies sur les appareils. Supprimer un identifiant local ne révoque pas la clé ailleurs. Faites les deux pour mettre fin complètement à l’accès.

## Résultat attendu

Le client demande et enregistre la paire adresse e-mail/clé API voulue. Le bon espace de travail s’ouvre et la lecture d’un élément connu réussit. Un refus restant indique désormais une règle de portée WebDAV, d’espace de travail, de rôle, de condition ou de contenu, pas un ancien mot de passe caché.

## Guides associés

- [Se connecter avec WebDAV](/integrations/webdav)
- [Résoudre les erreurs WebDAV de verrou et de droits](/integrations/webdav-lock-permission-errors)
