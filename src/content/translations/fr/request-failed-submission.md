---
{
  "articleId": "hc-request-failed-submission",
  "locale": "fr",
  "revision": 1,
  "title": "Suivre un envoi qui a échoué à une demande de fichiers",
  "summary": "Diagnostiquez les importations refusées ou interrompues d’après les messages exacts, puis réessayez sans renvoyer les fichiers déjà reçus.",
  "category": "sharing",
  "articleSlug": "request-failed-submission",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Vérifié dans src/pages/upload-request/[token].astro ; apps/api/src/lib/upload-request/guard.ts ; apps/api/src/pages/api/upload-request/[token]/upload.ts ; apps/api/src/pages/api/upload-request/[token]/multipart/init.ts ; et apps/api/src/pages/api/upload-request/[token]/multipart/[sessionId]/complete.ts. Comportement non testé en production.",
  "related": [
    "hc-file-request",
    "hc-request-manage"
  ],
  "keywords": [
    "échec d’envoi à une demande",
    "gestion des demandes de fichiers",
    "aide dosya",
    "partage de fichiers"
  ],
  "sourceRevision": 6,
  "sourceHash": "24316748a29cd239adca4053347ea1e77e74661280d62578484364ee09f0ccc0"
}
---
Un fichier en échec n’a pas atteint la liste active des importations du propriétaire. Examinez son message, conservez les éléments terminés et ne réessayez que ceux en échec ou annulés. Aucun compte dosya n’est requis pour utiliser une demande publique active.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/request-failed-submission-workflow-map-2026-10-14.webp" data-light-href="/screenshots/request-failed-submission-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/request-failed-submission-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/request-failed-submission-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/request-failed-submission-workflow-map-2026-10-14.webp" alt="Schéma clair et sombre : lire l’erreur d’importation, corriger sa cause, réessayer un élément et confirmer le reçu." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Partez de la réponse exacte associée au fichier pour corriger les règles, l’accès, le stockage ou la connexion sans dupliquer les envois réussis. <a class="workflow-map-full" href="/screenshots/request-failed-submission-workflow-map-2026-10-14.webp" data-light-href="/screenshots/request-failed-submission-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/request-failed-submission-workflow-map-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Étapes

1. Gardez la page d’importation ouverte et repérez le fichier en échec. Notez nom, taille en octets et message d’erreur complet.
2. Ne touchez pas aux éléments dont l’importation est terminée. La page conserve les réussites ; relancer toute la sélection peut créer un second fichier dans l’espace de travail, renommé pour éviter un conflit.
3. Corrigez la cause ci-dessous. Si le propriétaire doit changer les règles, faites modifier la demande active avant de réessayer.
4. Choisissez **Retry** sur la ligne en échec. La reprise d’un gros fichier en plusieurs parties réutilise la session active et n’envoie que les parties manquantes.
5. Si un élément bloqué est inutile, choisissez **Discard**. dosya abandonne sa session multipartie incomplète et libère sa place réservée, sans supprimer un autre fichier dont l’importation est déjà terminée.
6. Attendez le reçu final : il confirme la réception par le demandeur, indique le total en octets, l’heure et la référence. Envoyez cette référence au propriétaire pour tout rapprochement.

## Lisez le refus exact

Le navigateur vérifie plusieurs règles avant d’envoyer les octets :

- **This file has no extension, so its type cannot be checked** : seules les extensions listées sont acceptées et le fichier n’en a pas.
- **.ext is not accepted here - send ...** : l’extension ne figure pas dans **Extensions autorisées**.
- **This file is empty** : le fichier de zéro octet est refusé.
- **This file is over the X limit for this request** compare la taille locale à **Taille maximale du fichier (Mo)**.
- **There is no slot left on this request** : le nombre maximal de fichiers configuré est atteint.

Le serveur revérifie les données reçues et peut renvoyer **File type .ext is not allowed. Accepted: ...**, **File is too large. Maximum size is X.Y MB** ou **This request has reached its file limit.** La taille réellement reçue en octets fait foi. Une tentative directe en une partie dépassant 50 Mio est refusée avec **File exceeds the 50 MB limit for a single upload; use the multipart flow**.

Au-delà de 50 Mio, l’importation multipart utilise des parties de 10 Mio. dosya transfère jusqu’à trois fichiers en parallèle, chacun pouvant envoyer trois parties simultanées. La finalisation attend toutes les parties prévues ; **Only X of Y parts uploaded. Upload remaining parts before completing.** signifie que la session peut encore reprendre.

<figure class="help-screenshot"><a href="/screenshots/request-recipient-management-2026-10-12.webp"><img src="/screenshots/request-recipient-management-2026-10-12.webp" alt="Panneau du propriétaire permettant de vérifier si l’adresse personnalisée concernée reste en attente après un échec d’envoi." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Le propriétaire peut comparer le reçu à ce panneau ; un transfert échoué ne fait pas passer un destinataire en attente à **Importé**. <a href="/screenshots/request-recipient-management-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Échecs d’accès, de stockage et de connexion

**This request has expired** ou **This file request has expired** indique une échéance passée ; seul le propriétaire peut prolonger la demande ou en créer une autre. **This request was closed** et **This file request has been revoked** signalent un accès révoqué. Dans les deux cas, les fichiers reçus restent dans l’espace de travail.

**No request at this link** ou **Request not found** indique un jeton invalide ou supprimé. Demandez un nouveau lien à l’expéditeur sans modifier l’URL. **Could not reach dosya.dev** signale un problème réseau au chargement.

Si l’accès par mot de passe expire pendant le transfert, la page suspend la suite et affiche **Your access timed out**. Saisissez le mot de passe actuel pour continuer ; les fichiers reçus sont conservés. Après plusieurs erreurs : **Too many attempts. Unlocking is paused for 15 minutes - ask the sender for the password rather than guessing.** Attendez tout le délai ou obtenez le bon mot de passe.

**This upload request can no longer accept files.** indique un verrouillage complet de la destination après création du lien. Les erreurs de quota exigent que le propriétaire libère du stockage ou ajuste la capacité de l’espace de travail. Changer de navigateur ou multiplier les tentatives ne résout aucun de ces cas.

**The connection dropped. Nothing was saved.** concerne cette tentative échouée. Réessayez une fois la connexion stable. Une session multipartie indiquant **Upload session is no longer active - start the upload again** ne peut reprendre : sélectionnez à nouveau le fichier pour créer une session. **Failed to finalize upload in storage** et **Failed to record file** exigent une nouvelle tentative après rétablissement du service.

## Plateformes et règles

Pour importer, utilisez la page publique du navigateur sur ordinateur ou téléphone. Les appareils à pointeur proposent **Browse files** et **Choose a folder** ; les écrans tactiles, **Photo library**, **Take a photo** et **Browse files**. Le propriétaire gère limites et destination dans l’application web dosya ; les applications ordinateur et mobile ne permettent pas de changer la destination.

L’accès à l’importation ne requiert ni rôle distinct de destinataire ni forfait payant. Le propriétaire de l’espace de travail reste soumis au quota de stockage, à l’expiration, au mot de passe, aux extensions, à la taille en octets, au nombre de fichiers et aux verrous de destination. En cas de refus ou d’abandon, la place réservée est volontairement libérée ; une importation terminée en consomme une.

## Résultat attendu

Seul l’élément en échec est relancé, son importation se termine et le reçu final indique les octets acceptés et l’heure. Le propriétaire voit une seule fois le nouveau fichier actif ; les importations précédentes restent inchangées.

## Dépannage

**Réessayer reproduit l’erreur d’extension ou de taille.** Le fichier enfreint encore les règles. Choisissez un fichier autorisé ou faites modifier **Extensions autorisées** ou **Taille maximale du fichier (Mo)** par le propriétaire ; renommer une extension ne change pas le contenu.

**La page indique que toutes les places sont prises.** Le propriétaire doit augmenter **Fichiers max.**, retirer un ancien fichier importé approprié par une procédure autorisée ou créer une autre demande. Réessayer ne permet pas de dépasser la limite atomique.

**Le propriétaire ne trouve pas le fichier malgré le reçu.** Donnez référence, nom, nombre d’octets et heure. Le propriétaire doit vérifier destination actuelle, périmètre de visibilité et corbeille avant de vous demander une nouvelle importation.

**Un élément annulé semble prêt à nouveau.** L’annulation prépare le fichier pour une autre tentative. Utilisez **Discard** pour abandonner sa session incomplète ou retirez-le de la liste si l’interface le permet.

## Guides associés

- [Créer une demande de fichiers](/sharing/file-request)
- [Gérer une demande de fichiers](/sharing/manage-file-request)
