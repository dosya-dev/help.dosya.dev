---
{
  "articleId": "hc-webdav-remount-safely",
  "locale": "fr",
  "revision": 1,
  "title": "Démonter et reconnecter WebDAV en toute sécurité",
  "summary": "Terminez les écritures WebDAV, démontez le volume dosya depuis le client ou le système, puis reconnectez-le sans montage en double ni perte de données.",
  "category": "integrations",
  "articleSlug": "webdav-remount-safely",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Sources examinées localement le 2026-10-14 dans apps/web/src/pages/integrations/webdav.tsx, apps/web/src/lib/integrations.ts, apps/api/src/lib/webdav/methods/put.ts, apps/api/src/lib/webdav/methods/get.ts, apps/api/src/lib/webdav/listing-cache.ts et apps/api/src/pages/webdav/[...path].ts. Aucun volume du système d’exploitation démonté en production.",
  "related": [
    "hc-webdav-connect",
    "hc-webdav-lock-permission-errors"
  ],
  "keywords": [
    "remonter WebDAV en toute sécurité",
    "fiabilité de la connexion WebDAV",
    "aide dosya",
    "intégration du stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "9fa84c2cd7d1e3a4759cc401794e1d025839795cc2b90cba433606dc59d1802f"
}
---
Démonter pendant qu’un client envoie encore des octets PUT peut laisser l’application sans certitude sur la validation de l’écriture. Avant d’enregistrer le fichier ou la version finale, dosya vérifie la valeur Content-Length déclarée, la somme de contrôle facultative, le quota, la politique, les verrous et les préconditions. Attendez donc la réponse de fin du client et vérifiez d’abord la destination.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/webdav-remount-safely-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webdav-remount-safely-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webdav-remount-safely-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/webdav-remount-safely-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/webdav-remount-safely-help-workflow-2026-10-14.webp" alt="Processus en quatre étapes : suspendre la synchronisation et fermer les fichiers montés, vérifier les écritures, démonter normalement et reconnecter une fois l’espace de travail vérifié." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Processus en quatre étapes : suspendre la synchronisation et fermer les fichiers montés, vérifier les écritures, démonter normalement et reconnecter une fois l’espace de travail vérifié. <a class="workflow-map-full" href="/screenshots/webdav-remount-safely-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webdav-remount-safely-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webdav-remount-safely-help-workflow-2026-10-14-dark.webp">Voir la capture en taille réelle</a>.</figcaption></figure>

Remonter le volume change la connexion du client, pas le contenu dosya. Cela permet de vider l’état des listes côté client ou de remplacer un point de terminaison, mais ne corrige ni clé révoquée, ni refus lié au rôle, ni restriction à un espace de travail erroné, ni verrou de contenu, ni importation échouée.

## Étapes

1. Suspendez les tâches de synchronisation et n’ajoutez plus de travail au volume. Fermez les documents ouverts depuis le montage pour empêcher leurs applications de les enregistrer en arrière-plan pendant le démontage.
2. Attendez que les importations et téléchargements quittent les états actif, en attente, en nouvelle tentative ou en conflit. Vérifiez les écritures récentes dans **Fichiers** de dosya : espace de travail, dossier, nom et taille exacts.
3. Notez le point de terminaison avec libellé et l’adresse e-mail du compte, sans copier le mot de passe de clé API dans vos notes. Vérifiez que l’ID `ws_…` désigne l’espace à reconnecter.
4. Utilisez l’action normale **Disconnect**, **Eject** ou **Unmount** du client WebDAV ou du système. Ne forcez sa fermeture que si sa procédure de récupération indique que la connexion est déjà fermée.
5. Vérifiez que l’ancien volume disparaît et qu’aucun processus ne signale encore de transfert actif. Si le système indique que le volume est occupé, repérez le fichier ouvert ou le processus en cours au lieu de forcer le retrait.
6. Reconnectez-vous une seule fois avec le point vérifié et la clé actuelle. Ouvrez **All** ou la racine ancrée, puis contrôlez un fichier connu et l’élément récemment écrit. Supprimez les connexions enregistrées en double une fois le bon montage stable.

<figure class="help-screenshot"><a href="/screenshots/developer-webdav-overview-2026-10-13.webp"><img src="/screenshots/developer-webdav-overview-2026-10-13.webp" alt="Présentation WebDAV dosya : titre du lecteur réseau, adresse de montage avec libellé et étape Browse utilisée après la reconnexion." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Présentation WebDAV dosya : titre du lecteur réseau, adresse de montage avec libellé et étape Browse utilisée après la reconnexion. <a href="/screenshots/developer-webdav-overview-2026-10-13.webp">Voir la capture en taille réelle</a>.</figcaption></figure>

Si le remontage renvoie 401, effacez ou remplacez les identifiants Basic obsolètes. Un 403 indique un refus lié à la clé, à une condition, à l’espace de travail, à l’appartenance, au rôle ou à une vue intelligente. Un 423 vient d’un contenu protégé. Une liste obsolète peut nécessiter une actualisation et jusqu’à 60 secondes, délai de secours du cache serveur.

Si le résultat d’une importation était incertain avant le démontage, inspectez les versions et la taille en octets avant d’importer à nouveau le fichier. Répéter un PUT vers un nom existant peut créer une nouvelle version actuelle. Gardez donc la source locale jusqu’à connaître l’état du serveur.

## Résultat attendu

Le volume initial est déconnecté proprement, sans descripteur actif. Un seul montage vérifié rejoint l’espace de travail voulu. Les fichiers connus et les écritures récentes terminées apparaissent aux chemins prévus. Aucune écriture en doublon n’a été effectuée pour tenter de savoir si l’écriture initiale avait abouti.

## Guides associés

- [Se connecter avec WebDAV](/integrations/webdav)
- [Résoudre les erreurs WebDAV de verrou et de droits](/integrations/webdav-lock-permission-errors)
