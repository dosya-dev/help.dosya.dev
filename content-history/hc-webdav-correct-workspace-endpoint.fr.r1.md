---
{
  "articleId": "hc-webdav-correct-workspace-endpoint",
  "locale": "fr",
  "revision": 1,
  "title": "Corriger le point de terminaison WebDAV d’un espace de travail",
  "summary": "Remplacez une URL WebDAV incorrecte par celle de dosya avec libellé, vérifiez son ID d’espace de travail et évitez les montages ambigus fondés sur les noms d’affichage.",
  "category": "integrations",
  "articleSlug": "webdav-correct-workspace-endpoint",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Sources examinées localement le 2026-10-14 dans apps/web/src/pages/integrations/webdav.tsx, apps/web/src/lib/integrations.ts, apps/api/src/lib/webdav/mount-token.ts, apps/api/src/lib/webdav/utils.ts, apps/api/src/pages/webdav/[...path].ts et apps/web/src/lib/integrations.test.ts. Aucun montage de production modifié. Contrôle ciblé le 2026-10-23 : vérification d’interpretPath dans apps/api/src/lib/webdav/views.ts et de apps/api/src/lib/webdav/methods/propfind.ts. Un montage ancré expose directement le dossier autorisé, sans collection virtuelle All. L’étape de vérification d’un élément connu a été précisée pour chaque type de racine. Date de revue complète conservée. Aucun montage en production.",
  "related": [
    "hc-webdav-connect",
    "hc-webdav-lock-permission-errors"
  ],
  "keywords": [
    "corriger le point WebDAV d’un espace de travail",
    "fiabilité de la connexion WebDAV",
    "aide dosya",
    "intégration du stockage cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "9a7de4b63d9765a3b31752fd9ebabbe2a629d6d64449f226306570cd6627c6bc"
}
---
L’adresse WebDAV dosya à privilégier est `https://api.dosya.dev/webdav/mount/{workspace_id}/{label}/`. L’ID `ws_…` choisit l’espace de travail. Le libellé final sert seulement à nommer le volume dans Finder et l’Explorateur. Renommer l’espace de travail ou modifier ce libellé ne redirige pas le montage vers un autre espace.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/webdav-correct-workspace-endpoint-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webdav-correct-workspace-endpoint-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webdav-correct-workspace-endpoint-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/webdav-correct-workspace-endpoint-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/webdav-correct-workspace-endpoint-help-workflow-2026-10-14.webp" alt="Processus en quatre étapes : copier l’URL WebDAV avec libellé, vérifier son ID d’espace de travail, remplacer le point enregistré et contrôler la bonne racine réelle ou ancrée." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Processus en quatre étapes : copier l’URL WebDAV avec libellé, vérifier son ID d’espace de travail, remplacer le point enregistré et contrôler la bonne racine réelle ou ancrée. <a class="workflow-map-full" href="/screenshots/webdav-correct-workspace-endpoint-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webdav-correct-workspace-endpoint-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webdav-correct-workspace-endpoint-help-workflow-2026-10-14-dark.webp">Voir la capture en taille réelle</a>.</figcaption></figure>

Les anciennes URL peuvent utiliser comme premier jeton un ID d’espace de travail, un nom exact ou un slug. Deux espaces accessibles de même nom rendent ce nom ambigu : dosya répond 409 et propose des URL avec libellé fondées sur les ID. Copier l’URL de l’espace actif évite ce conflit.

## Étapes

1. Dans l’application web, choisissez l’espace de travail voulu et ouvrez **Intégrations → WebDAV**. Copiez l’URL complète de **Point d’accès et identifiants**, avec `https://`, `/webdav/mount/`, l’ID `ws_…`, le libellé et la barre oblique finale.
2. Comparez le segment `ws_…` à l’espace voulu. Le libellé peut être ancien ou personnalisé. Ne l’utilisez pas comme limite de sécurité et ne remplacez pas l’ID par un nom d’affichage.
3. Terminez les écritures en attente, déconnectez l’ancien montage et modifiez ou recréez son profil de connexion avec l’URL copiée. Gardez séparément l’adresse e-mail du propriétaire de la clé, la clé API et le point de terminaison.
4. Vérifiez que la clé API inclut WebDAV. Elle doit être soit sans restriction à un espace de travail, soit restreinte à celui-ci. Une restriction incompatible renvoie **This API key is pinned to a different workspace**.
5. Reconnectez-vous et inspectez la racine. Sans ancrage, elle montre **All**, **Documents**, **Videos**, **Images**, **Shared** et **Deleted**. Une clé ancrée ouvre directement son dossier sans espace de noms de vues intelligentes.
6. Sans ancrage, ouvrez **All**. Avec un ancrage, utilisez la racine ouverte directement sur le dossier autorisé. Repérez un élément connu et comparez-le à **Fichiers** de dosya dans le même espace. Retirez le montage obsolète après réussite de ce contrôle sur le bon volume.

<figure class="help-screenshot"><a href="/screenshots/developer-webdav-overview-2026-10-13.webp"><img src="/screenshots/developer-webdav-overview-2026-10-13.webp" alt="Présentation WebDAV dosya montrant le modèle de connexion avec libellé `/webdav/mount/[workspace_id]/[name]/`." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Présentation WebDAV dosya montrant le modèle de connexion avec libellé `/webdav/mount/[workspace_id]/[name]/`. <a href="/screenshots/developer-webdav-overview-2026-10-13.webp">Voir la capture en taille réelle</a>.</figcaption></figure>

Les erreurs précisent le défaut : **Workspace ID is required** signifie que l’URL s’arrête avant un jeton de montage valide. **A labelled mount needs a name segment** indique un libellé absent. **Unknown workspace** signifie que l’ID, le nom ou le slug n’a pas été résolu. **Multiple of your workspaces are named…** fournit des URL valides fondées sur les ID. Un 403 après résolution correcte signale un refus lié à l’appartenance, à une restriction de clé, à un ancrage, à un rôle ou à une condition, pas à la syntaxe de l’URL.

Modifier le point crée ou modifie seulement un montage client. Cela ne déplace aucun fichier, ne renomme pas l’espace de travail et ne modifie pas les données stockées.

## Résultat attendu

La connexion enregistrée utilise l’URL avec libellé de l’ID `ws_…` voulu, ouvre l’espace de travail ou le dossier ancré correspondant et montre un élément connu. Les anciens montages sur une mauvaise racine sont déconnectés sans modifier le contenu cloud.

## Guides associés

- [Se connecter avec WebDAV](/integrations/webdav)
- [Résoudre les erreurs WebDAV de verrou et de droits](/integrations/webdav-lock-permission-errors)
