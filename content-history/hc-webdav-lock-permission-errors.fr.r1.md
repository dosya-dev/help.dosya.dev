---
{
  "articleId": "hc-webdav-lock-permission-errors",
  "locale": "fr",
  "revision": 1,
  "title": "Résoudre les erreurs WebDAV de verrou et de droits",
  "summary": "Distinguez les refus de droits WebDAV 403, les conflits de précondition 412 et les verrous de contenu 423. Ne réessayez qu’après avoir corrigé la cause signalée.",
  "category": "integrations",
  "articleSlug": "webdav-lock-permission-errors",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Sources examinées localement le 2026-10-14 dans apps/api/src/pages/webdav/[...path].ts, apps/api/src/lib/webdav/methods/lock.ts, apps/api/src/lib/webdav/methods/put.ts, apps/api/src/lib/webdav/methods/move.ts, apps/api/src/lib/webdav/methods/delete.ts, apps/api/src/lib/webdav/views.ts et apps/api/src/lib/backup-lock.ts. Erreurs de production non reproduites.",
  "related": [
    "hc-webdav-connect",
    "hc-webdav-cyberduck"
  ],
  "keywords": [
    "erreurs de verrou et de droits WebDAV",
    "opérations sur un lecteur WebDAV monté",
    "aide dosya",
    "intégration du stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "cc1446f51263da4e44e70b09e7d258148574cd48a5e7964e5aa68f8ef95dcff7"
}
---
Les clients WebDAV résument souvent diverses réponses serveur par « permission denied » ou « file locked ». Gardez le statut HTTP et le corps avant de changer les identifiants : dosya utilise 403 pour un refus d’autorisation ou de politique, 412 pour une précondition d’état non satisfaite, 423 pour du contenu protégé et 429 pour une limite de débit ou d’utilisation.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/webdav-lock-permission-errors-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webdav-lock-permission-errors-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webdav-lock-permission-errors-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/webdav-lock-permission-errors-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/webdav-lock-permission-errors-help-workflow-2026-10-14.webp" alt="Processus en quatre étapes : relever le statut WebDAV, corriger le droit indiqué par le 403, résoudre la précondition 412 et lever le verrou du produit signalé par le 423." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Processus en quatre étapes : relever le statut WebDAV, corriger le droit indiqué par le 403, résoudre la précondition 412 et lever le verrou du produit signalé par le 423. <a class="workflow-map-full" href="/screenshots/webdav-lock-permission-errors-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webdav-lock-permission-errors-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webdav-lock-permission-errors-help-workflow-2026-10-14-dark.webp">Voir la capture en taille réelle</a>.</figcaption></figure>

dosya annonce le verrouillage WebDAV de classe 2 pour la compatibilité des clients. Un LOCK normal reçoit un jeton opaque expirant après une heure, sans créer de verrou persistant sur le contenu dosya. Les vrais 423 viennent d’un fichier ou dossier protégé, d’un verrou d’ancêtre, d’une destination Vault scellée ou d’une sauvegarde WordPress verrouillée.

## Étapes

1. Arrêtez les nouvelles tentatives automatiques. Notez le verbe, les chemins source et destination, le statut HTTP, le texte de réponse, l’heure et la version du client. Retirez les en-têtes d’autorisation et les secrets `dos_…` avant d’enregistrer un journal.
2. Pour un 403, lisez le corps : la portée de la clé, la sélection du protocole WebDAV, les conditions d’IP ou d’horaires de la clé ou du rôle, la restriction à un espace de travail, l’appartenance, l’autorisation WebDAV du rôle, le droit d’action, la vue intelligente ciblée, la politique d’extension et l’ancrage de dossier ont chacun leur solution.
3. Pour un 412 **Precondition Failed**, actualisez la cible et comparez-la à l’élément local. `If-Match` refuse l’écrasement après un changement d’ETag ; `If-None-Match: *` ou `Overwrite: F` refuse de remplacer un nom désormais existant.
4. Pour un 423 **Locked**, inspectez la cible et tous les ancêtres de destination dans dosya. Déverrouillez via la commande du fichier, du dossier, du Vault ou de la sauvegarde concernés. Répéter UNLOCK en WebDAV ne contourne pas un verrou du produit.
5. Pour un 429, suspendez les tâches simultanées et respectez `Retry-After`. dosya limite à 1 200 requêtes/minute par IP, à 600 requêtes/minute par utilisateur et applique les limites d’utilisation explicites de clé ou de rôle.
6. Après correction de la cause, réessayez une opération non destructive, puis actualisez le dossier parent. Si le statut persiste, conservez les preuves et signalez le problème sans élargir les droits sans rapport.

<figure class="help-screenshot"><a href="/screenshots/developer-webdav-overview-2026-10-13.webp"><img src="/screenshots/developer-webdav-overview-2026-10-13.webp" alt="Présentation WebDAV dosya avec les étapes Get API Key, Connect et Browse pour le processus de lecteur monté." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Présentation WebDAV dosya avec les étapes Get API Key, Connect et Browse pour le processus de lecteur monté. <a href="/screenshots/developer-webdav-overview-2026-10-13.webp">Voir la capture en taille réelle</a>.</figcaption></figure>

Une clé en lecture seule renvoie 403 avant une écriture. MOVE exige une portée complète, plus le droit de renommer si le nom change, d’importer si le parent change et de supprimer si une destination existante est écrasée. Une source ou destination verrouillée renvoie 423. Une destination modifiée simultanément peut renvoyer 409 avec un message de nouvelle tentative plutôt que 412.

Évitez de supprimer puis recréer le montage en premier : cela peut effacer des détails utiles du statut sans changer un rôle, un verrou, une portée de clé ou une précondition de contenu côté serveur.

## Résultat attendu

Le client ne réessaie qu’après correction de la cause du statut : droits ou politique pour un 403, conciliation de l’état modifié pour un 412, déverrouillage autorisé pour un 423, délai d’attente pour un 429. Aucune limite d’accès n’est élargie pour simplement faire disparaître le message.

## Guides associés

- [Se connecter avec WebDAV](/integrations/webdav)
- [Connecter dosya à Cyberduck](/integrations/webdav-cyberduck)
