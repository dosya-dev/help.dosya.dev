---
{
  "articleId": "hc-webdav-diagnose-read-only",
  "locale": "fr",
  "revision": 1,
  "title": "Diagnostiquer un montage WebDAV en lecture seule",
  "summary": "Identifiez la cause d’un montage WebDAV dosya en lecture seule : portée de clé API, rôle dans l’espace de travail, vue intelligente ciblée, ancrage de dossier et verrous du contenu.",
  "category": "integrations",
  "articleSlug": "webdav-diagnose-read-only",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Sources examinées localement le 2026-10-14 dans apps/web/src/pages/integrations/webdav.tsx, apps/api/src/pages/webdav/[...path].ts, apps/api/src/lib/webdav/views.ts, apps/api/src/lib/webdav/methods/put.ts, apps/api/src/lib/webdav/methods/mkcol.ts, apps/api/src/lib/webdav/methods/move.ts et apps/api/src/lib/webdav/methods/get.ts. Aucune écriture tentée en production.",
  "related": [
    "hc-webdav-connect",
    "hc-webdav-lock-permission-errors"
  ],
  "keywords": [
    "diagnostiquer WebDAV en lecture seule",
    "fiabilité de la connexion WebDAV",
    "aide dosya",
    "intégration du stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "dd612265dc96de3ed79fcbd4b911c1b882ab604bce8cb60989a85be75bc8da31"
}
---
Un montage peut lister les fichiers mais refuser les modifications pour plusieurs raisons : clé API en **Lecture seule**, rôle dans l’espace de travail sans droit d’importer, de créer, de renommer, de déplacer ou de supprimer, cible dans une vue intelligente en lecture seule, fichier ou dossier parent verrouillé, Vault ou sauvegarde WordPress verrouillés.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/webdav-diagnose-read-only-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webdav-diagnose-read-only-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webdav-diagnose-read-only-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/webdav-diagnose-read-only-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/webdav-diagnose-read-only-help-workflow-2026-10-14.webp" alt="Processus en quatre étapes : relever l’action WebDAV refusée, vérifier la portée pour le verbe, tester sous All ou dans l’arborescence ancrée et vérifier les verrous du produit." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Processus en quatre étapes : relever l’action WebDAV refusée, vérifier la portée pour le verbe, tester sous All ou dans l’arborescence ancrée et vérifier les verrous du produit. <a class="workflow-map-full" href="/screenshots/webdav-diagnose-read-only-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webdav-diagnose-read-only-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webdav-diagnose-read-only-help-workflow-2026-10-14-dark.webp">Voir la capture en taille réelle</a>.</figcaption></figure>

Sans ancrage, **All** représente l’arborescence réelle modifiable. **Documents**, **Videos**, **Images**, **Shared** et **Deleted** sont des vues à plat en lecture seule, même si le fichier est modifiable via **All**. Un montage ancré à un dossier n’a pas de vue intelligente réservée : un vrai dossier nommé Documents reste ordinaire.

## Étapes

1. Reproduisez une opération sans risque avec un dossier vide ou un petit fichier au nom unique. Relevez le statut HTTP ou le texte du client. Notez l’action en échec : liste, téléchargement, importation, création de dossier, renommage, déplacement ou suppression.
2. Dans **Profil → Clés API**, vérifiez l’**Autorisation** de l’identifiant. **Lecture seule** interdit PUT, MKCOL, MOVE, DELETE et LOCK. **Importation uniquement** permet d’importer, mais pas de télécharger. MOVE/renommage et DELETE exigent **Accès total**.
3. Vérifiez que la clé inclut WebDAV, atteint cet espace de travail ou cet ancrage et respecte ses conditions d’IP, d’horaires actifs, d’utilisation, de taille et de simultanéité. Vérifiez ensuite que le rôle autorise WebDAV et l’action exacte demandée sur le fichier.
4. Si le chemin commence par un libellé de vue intelligente, retestez dans le dossier réel du fichier sous **All**. Lire dans **Documents** ou **Shared** ne prouve pas que la vue accepte les écritures.
5. Vérifiez les verrous de la cible et du parent. dosya renvoie 423 pour un fichier verrouillé, un ancêtre scellé, une sauvegarde protégée ou une destination refusant du nouveau contenu. Déverrouillez via la fonction du produit concernée, pas avec un jeton LOCK WebDAV.
6. Une fois la cause corrigée, réessayez une fois, puis actualisez le client et Fichiers dans dosya. Supprimez l’élément de test seulement après avoir confirmé la validation réelle de sa création ou de son importation.

<figure class="help-screenshot"><a href="/screenshots/developer-webdav-overview-2026-10-13.webp"><img src="/screenshots/developer-webdav-overview-2026-10-13.webp" alt="Page WebDAV dosya dont l’étape Browse indique Open, edit, save files après connexion du montage." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Page WebDAV dosya dont l’étape Browse indique Open, edit, save files après connexion du montage. <a href="/screenshots/developer-webdav-overview-2026-10-13.webp">Voir la capture en taille réelle</a>.</figcaption></figure>

Messages serveur exacts courants : **API key scope 'read' cannot upload files**, **Upload not allowed**, **Folder creation not allowed**, **API key scope must be 'full' to move/rename**, **Delete not allowed**, **This is a read-only smart view** et **This role is not permitted to use WebDAV**. Un 412 indique une précondition liée à un état modifié, pas un accès en lecture seule. Un 429 indique une limite d’utilisation ou de requêtes : respectez `Retry-After`.

Élargir la portée d’une clé ne contourne ni un rôle restrictif dans l’espace de travail ni un verrou de contenu. Préférez une clé dédiée aux seules opérations nécessaires au client.

## Résultat attendu

La clé, le rôle, le chemin, la condition ou le verrou responsable est identifié. Après une correction autorisée, une écriture de test réussit dans **All** ou l’arborescence ancrée et apparaît dans Fichiers de dosya. Sinon, le montage reste volontairement en lecture seule.

## Guides associés

- [Se connecter avec WebDAV](/integrations/webdav)
- [Résoudre les erreurs WebDAV de verrou et de droits](/integrations/webdav-lock-permission-errors)
