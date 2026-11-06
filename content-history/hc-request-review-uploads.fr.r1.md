---
{
  "articleId": "hc-request-review-uploads",
  "locale": "fr",
  "revision": 1,
  "title": "Examiner les fichiers reçus par une demande",
  "summary": "Vérifiez nom, taille, expéditeur et date des fichiers reçus sur le web et les applications natives, puis traitez les fichiers inattendus en conservant les éléments utiles.",
  "category": "sharing",
  "articleSlug": "request-review-uploads",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Vérifié dans apps/web/src/pages/file-request-detail.tsx ; apps/desktop/src/renderer/pages/FileRequestsPage.tsx ; apps/mobile/app/file-requests/[id].tsx ; apps/api/src/pages/api/file-requests/[id]/uploads.ts ; et apps/api/src/lib/repo/repo-d1/requests.ts. Comportement non testé en production. Correction ciblée du résultat d’importation vérifiée le 2026-10-22 dans src/pages/upload-request/[token].astro, apps/api/src/pages/api/upload-request/[token]/multipart/[sessionId]/complete.ts, apps/api/src/pages/api/upload-request/[token]/multipart/[sessionId]/abort.ts et apps/api/src/pages/api/file-requests/[id]/uploads.ts : une réponse perdue ou une interruption côté client ne prouve pas l’absence du fichier après finalisation côté serveur ; vérifiez le reçu et la destination visible avant de réessayer. La date de revue globale et les captures gardent leur portée initiale. Aucune importation effectuée en production.",
  "related": [
    "hc-file-request",
    "hc-request-manage"
  ],
  "keywords": [
    "examiner les fichiers reçus",
    "gestion des demandes de fichiers",
    "aide dosya",
    "partage de fichiers"
  ],
  "sourceRevision": 7,
  "sourceHash": "4ddb419fbce5fe259c7ebf14aa9705942d6e0901760210578c6a6bc0541cf283"
}
---
Le détail de la demande rapproche les fichiers acceptés par dosya des fichiers attendus. Vérifiez d’abord le nom et la taille, puis utilisez l’identité et l’horodatage comme contexte, sans y voir une preuve d’innocuité du contenu.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/request-review-uploads-workflow-map-2026-10-14.webp" data-light-href="/screenshots/request-review-uploads-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/request-review-uploads-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/request-review-uploads-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/request-review-uploads-workflow-map-2026-10-14.webp" alt="Schéma clair et sombre comparant noms, tailles, identités, dates et traitement final des fichiers reçus." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Rapprochez chaque envoi attendu du relevé de la demande avant de télécharger, renommer, partager ou déplacer un fichier inconnu. <a class="workflow-map-full" href="/screenshots/request-review-uploads-workflow-map-2026-10-14.webp" data-light-href="/screenshots/request-review-uploads-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/request-review-uploads-workflow-map-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Choisissez le bon client

Le détail web offre l’examen le plus complet des importations : colonnes **Nom**, **Taille**, **Importé par** et **Importé**, recherche et tri par **Plus récents**, **Plus anciens**, **Nom A-Z**, **Nom Z-A**, **Plus gros** ou **Plus petits**. Vous pouvez prévisualiser, télécharger, renommer, supprimer, sélectionner plusieurs fichiers et créer un téléchargement ZIP.

Sur ordinateur, le détail des importations indique nom et taille. Sur mobile, il ajoute l’identité de la personne, mais reste en lecture seule. Utilisez l’application web pour examiner les horodatages ou agir sur un fichier.

Il faut **Voir tous les liens partagés**, ou **Voir ses propres liens partagés** si vous avez créé la demande. Les personnes ayant le rôle intégré Propriétaire ou Admin voient normalement toutes les demandes, Membre les leurs, Lecteur aucune. Les restrictions de dossier et de fichiers masqués restent applicables. Une clé API en lecture seule peut lister les entrées autorisées, sans recevoir le jeton public de la demande.

## Étapes

1. Ouvrez **Demandes de fichiers** et choisissez la demande dont le titre, l’état et la date de création correspondent à la collecte attendue.
2. Choisissez **Téléversements (n)** sur le web, ou ouvrez **Téléversements (n)** (ordinateur) ou **Fichiers reçus (n)** (mobile) dans le détail de la demande.
3. Comparez le nombre affiché à l’envoi attendu. L’endpoint propriétaire ne liste que les fichiers actifs visibles dans votre périmètre : corbeille ou masquage peuvent expliquer un écart.
4. Sur le web, recherchez par nom et triez pour repérer doublons, tailles inhabituelles ou dates inattendues.
5. Lisez bien **Importé par**. dosya privilégie le nom saisi, puis l’adresse e-mail vérifiée du destinataire, puis **Anonyme**. Une adresse e-mail n’est associée au fichier que si le jeton personnalisé du destinataire a été résolu.
6. Comparez **Importé** à l’heure annoncée, en tenant compte de la durée d’importation. L’état du destinataire date sa première importation vérifiée, pas chaque fichier ultérieur.
7. Prévisualisez un fichier inoffensif pris en charge ou téléchargez-le selon la procédure d’analyse de votre organisation. Un nom ou libellé connu ne valide pas son contenu.
8. Renommez ou classez au besoin un fichier confirmé. Pour un fichier indésirable, relevez les détails utiles à votre équipe, puis supprimez-le sur le web.

<figure class="help-screenshot"><a href="/screenshots/request-recipient-management-2026-10-12.webp"><img src="/screenshots/request-recipient-management-2026-10-12.webp" alt="État des destinataires comparant les adresses en attente à celles associées à une première importation vérifiée terminée." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>L’état du destinataire peut corroborer le premier envoi authentifié ; le tableau des importations reste le relevé de chaque fichier. <a href="/screenshots/request-recipient-management-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Identité, conservation et suppression

Un lien personnalisé valide peut associer l’adresse e-mail vérifiée du destinataire à l’importation. Un visiteur anonyme peut saisir un nom ou une adresse e-mail pour classer les dossiers ; le relevé propriétaire ne traite pas cette adresse e-mail saisie comme une identité vérifiée. Les empreintes d’adresses réseau ne sont pas affichées comme identité humaine.

Depuis l’interface web du propriétaire, supprimer un fichier reçu par importation suit la procédure de l’espace de travail et le place dans la corbeille. Il est restaurable jusqu’au vidage, qui le supprime définitivement. Sur la page publique, retirer son propre envoi antérieur suit une procédure distincte : elle purge définitivement le fichier, ses versions, liens de partage et fragments associés.

La liste des importations est liée aux fichiers actifs de l’espace de travail : un fichier à la corbeille en disparaît. Le renommage modifie le fichier lui-même. Le téléchargement ZIP groupé lit les fichiers sélectionnés sans supprimer les originaux.

## Résultat attendu

Chaque importation visible correspond à un fichier attendu ou à un fichier isolé pour suivi, avec taille réelle en octets, identité disponible et date d’acceptation relevées. Toute suppression côté propriétaire est récupérable dans la corbeille jusqu’à la purge.

## Dépannage

**La page affiche « Aucun fichier importé pour le moment. »** Vérifiez titre et espace de travail, puis comparez le reçu de fin d’envoi à la liste des importations et à la destination. Sélectionner ne prouve pas que l’envoi est terminé. Après interruption, annulation ou perte de réponse, actualisez la demande et inspectez la destination avant de conclure à l’absence du fichier : le serveur peut déjà l’avoir validé.

**La recherche indique « Aucune importation ne correspond à votre recherche. »** Effacez la recherche et réinitialisez le tri. Le filtre actuel n’a rien trouvé ; cela ne prouve pas que la demande est vide.

**La demande entière est indisponible.** Le web affiche **Cette demande de fichiers n’existe pas ou vous n’y avez pas accès.** Vérifiez les droits sur vos partages ou tous les partages, le périmètre de dossiers et le compte sélectionné.

**Le destinataire est indiqué comme ayant importé, mais des fichiers manquent.** **Importé** marque la première réussite vérifiée, sans garantir un nombre de fichiers. Vérifiez corbeille et masquage, puis demandez le reçu ou la référence de réussite.

**Un expéditeur apparaît comme Anonyme.** L’envoi n’a pas été associé à une identité vérifiée conservée. Demandez la référence de fin d’envoi et comparez nom exact, taille et horodatage, sans deviner à qui appartient le fichier.

## Guides associés

- [Créer une demande de fichiers](/sharing/file-request)
- [Gérer une demande de fichiers](/sharing/manage-file-request)
