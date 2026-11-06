---
{
  "articleId": "hc-request-remove-recipient",
  "locale": "fr",
  "revision": 1,
  "title": "Retirer un destinataire d’une demande de fichiers",
  "summary": "Retirez un destinataire d’une demande de fichiers, comprenez pourquoi le lien public peut encore fonctionner et conservez les fichiers déjà importés par cette adresse.",
  "category": "sharing",
  "articleSlug": "request-remove-recipient",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Vérifié dans apps/web/src/pages/file-requests.tsx, apps/desktop/src/renderer/pages/FileRequestsPage.tsx, apps/mobile/app/file-requests/[id].tsx, apps/api/src/pages/api/file-requests/[id]/recipients.ts et apps/api/src/lib/repo/repo-d1/requests.ts. Le comportement en production n’a pas été testé.",
  "related": [
    "hc-file-request",
    "hc-request-manage"
  ],
  "keywords": [
    "retirer un destinataire de demande",
    "gestion des demandes de fichiers",
    "aide dosya",
    "partage de fichiers"
  ],
  "sourceRevision": 6,
  "sourceHash": "d80e8ed525533da0acee50664d4af0a5d2c2e3da53571238954b1c1341732bd6"
}
---
Retirer une adresse e-mail supprime son enregistrement destinataire et invalide son jeton d’identité personnalisé. Cela ne ferme pas la demande de fichiers, n’efface pas ses importations terminées et ne rend pas privée l’URL publique sous-jacente.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/request-remove-recipient-workflow-map-2026-10-14.webp" data-light-href="/screenshots/request-remove-recipient-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/request-remove-recipient-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/request-remove-recipient-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/request-remove-recipient-workflow-map-2026-10-14.webp" alt="Schéma clair et sombre : vérifier l’adresse, comprendre l’effet sur le lien, supprimer la ligne et vérifier les fichiers conservés." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Vérifiez l’effet sur l’accès avant de supprimer la ligne, surtout si la demande publique accepte encore les importations anonymes. <a class="workflow-map-full" href="/screenshots/request-remove-recipient-workflow-map-2026-10-14.webp" data-light-href="/screenshots/request-remove-recipient-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/request-remove-recipient-workflow-map-2026-10-14-dark.webp">Ouvrir la capture en grand</a>.</figcaption></figure>

## Déterminez si le retrait suffit

Retirez un destinataire pour faire disparaître son adresse du suivi ou empêcher son jeton d’identifier les importations. L’ancienne invitation contient toujours l’URL publique de base et peut s’ouvrir tant que la demande reste active. Sans jeton destinataire reconnu, le visiteur peut importer anonymement s’il respecte le mot de passe actuel et les règles actuelles applicables aux fichiers.

Pour bloquer tout nouvel envoi, révoquez la demande. Pour la garder ouverte aux autres avec un secret partagé, définissez ou changez son mot de passe. Retirer une ligne ne garantit pas que la personne ne peut plus atteindre un lien public copié ailleurs.

Le retrait est disponible sur le web, sur ordinateur et sur mobile. L’application mobile affiche **Supprimer ce destinataire ?** et précise que les fichiers déjà importés par cette adresse sont conservés. Sur le web et sur ordinateur, la corbeille retire la ligne sans cet écran de confirmation. Vérifiez donc l’adresse e-mail exacte.

## Étapes

1. Ouvrez la demande voulue, puis choisissez **Destinataires**.
2. Vérifiez l’adresse e-mail complète et son état **En attente** ou **Importé**. Si elle a importé, repérez les fichiers avant de retirer le suivi.
3. Décidez si la demande publique doit rester active. Si personne ne doit ajouter de fichiers, révoquez-la au lieu de compter sur ce retrait.
4. Sur mobile, choisissez le retrait et confirmez **Supprimer ce destinataire ?**. Sur le web ou sur ordinateur, sélectionnez la corbeille près de l’adresse. Le changement est immédiat.
5. Actualisez le panneau des destinataires et vérifiez l’absence de l’adresse.
6. Consultez **Importations** pour vérifier la disponibilité des fichiers précédents. Le point de terminaison de retrait ne les supprime pas.
7. Au besoin, testez l’ancienne invitation personnalisée dans un navigateur privé. Elle ne doit plus identifier ce destinataire, mais la demande de base active peut encore se charger.

<figure class="help-screenshot"><a href="/screenshots/request-recipient-management-2026-10-12.webp"><img src="/screenshots/request-recipient-management-2026-10-12.webp" alt="Liste des destinataires : adresse e-mail, état En attente ou Importé et commande de suppression individuelle." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Vérifiez l’adresse et l’état dans ce panneau pour retirer la bonne identité. Sur le web, il n’y a pas d’étape de confirmation distincte. <a href="/screenshots/request-recipient-management-2026-10-12.webp">Ouvrir la capture en grand</a>.</figcaption></figure>

## Droits et effets définitifs

Il faut **Voir tous les liens partagés**, ou **Voir ses propres liens partagés** pour une demande créée par soi, et une demande dans son périmètre de dossiers. Les Propriétaires et les Admins gèrent normalement toutes les demandes, les Membres les leurs et les Lecteurs aucune. Le traitement de suppression n’impose pas de condition de forfait distincte.

Le retrait de la ligne est irréversible. Réajouter l’adresse crée une nouvelle ligne et un nouveau jeton personnalisé, sans restaurer l’ancien jeton, l’heure d’envoi ni le statut d’importation. dosya n’avertit pas l’adresse retirée.

Les fichiers acceptés restent dans le stockage de l’espace de travail et gardent leurs enregistrements d’importation. Retirer un destinataire diffère donc d’une suppression ou d’un retrait de fichier. Le titre, le message, la destination, l’expiration, le mot de passe, les extensions, la taille maximale et les places restantes ne changent pas.

## Résultat attendu

L’adresse disparaît du suivi, et son ancien jeton ne fournit plus d’identité destinataire vérifiée. Les importations précédentes restent dans l’espace de travail. La demande publique continue d’accepter les envois autorisés jusqu’à expiration ou révocation.

## Dépannage

**La personne retirée ouvre encore le lien.** C’est prévu pour une demande publique active. Révoquez-la pour fermer l’accès à tous, ou ajoutez un mot de passe et transmettez-le seulement aux personnes prévues.

**La ligne revient ou le retrait est indisponible.** Rechargez la demande et vérifiez l’espace actif. Il faut gérer ses propres partages ou tous les partages, selon le cas, et accéder au périmètre de dossiers de la demande.

**Vous avez retiré la mauvaise adresse.** Ajoutez cette adresse e-mail à nouveau. Elle reçoit une URL personnalisée neuve et un nouveau statut destinataire. Le jeton supprimé ne peut pas être récupéré.

**Des fichiers semblent manquer après retrait.** Supprimer un destinataire n’efface pas de fichiers. Vérifiez **Importations**, le dossier d’origine, la visibilité des éléments masqués et la corbeille. Un fichier supprimé séparément peut s’y trouver. L’opération sur le destinataire n’y place jamais de fichier.

## Guides associés

- [Créer une demande de fichiers](/sharing/file-request)
- [Gérer une demande de fichiers](/sharing/manage-file-request)