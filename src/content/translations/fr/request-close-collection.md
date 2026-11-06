---
{
  "articleId": "hc-request-close-collection",
  "locale": "fr",
  "revision": 1,
  "title": "Fermer une demande après réception des fichiers",
  "summary": "Vérifiez les envois reçus et attendus, révoquez le lien de la demande, puis confirmez l’arrêt des nouvelles importations et la disponibilité des fichiers déjà reçus.",
  "category": "sharing",
  "articleSlug": "request-close-collection",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Liste web des demandes, détail, action Révoquer, notification des destinataires et API publique d’importation examinés dans le code source local et les tests pertinents le 2026-10-14. La révocation rend la demande publique indisponible tout en conservant les fichiers reçus. La capture utilise des données de demande isolées.",
  "related": [
    "hc-file-request",
    "hc-request-manage",
    "hc-request-review-uploads"
  ],
  "keywords": [
    "fermer une demande de fichiers",
    "arrêter les importations de fichiers des clients",
    "révoquer le lien de demande d’importation",
    "date limite de collecte de fichiers",
    "conserver les fichiers reçus"
  ],
  "sourceRevision": 2,
  "sourceHash": "93635d9a5a1a44ce60c3261be47b73368ddaf8bd5e23cc12847a1cc4bb79c46b"
}
---
Fermez une demande après réception de tous les fichiers attendus ou lorsque son URL ne doit plus en accepter. Dans l’application web dosya actuelle, utilisez **Révoquer**. La révocation arrête immédiatement les nouvelles importations et conserve les fichiers reçus.

## Avant de commencer

1. Ouvrez **Partagé**, puis **Demandes de fichiers**.
2. Confirmez l’espace de travail actif et la demande exacte. Des titres proches peuvent désigner des dossiers ou destinataires différents.
3. Dans le détail, vérifiez l’état, le nombre de fichiers et l’expiration.
4. Développez **Destinataires** pour une demande envoyée par e-mail. Comparez les nombres de personnes **ayant importé** et **en attente**, puis relancez celles qui doivent encore envoyer un fichier.
5. Examinez les fichiers reçus : noms, tailles, détails des expéditeurs et dates de réception. Téléchargez ou prévisualisez un échantillon inoffensif si une vérification du contenu est requise.
6. Confirmez leur présence dans le dossier de destination. Révoquer ne les déplace pas.

Pour garder la demande ouverte en changeant le délai, le mot de passe, le message ou la limite d’importation, utilisez **Modifier**. Réservez **Révoquer** à la fermeture du canal public d’importation.

## Étapes : fermez la demande

1. Dans le détail de la demande active, choisissez **Révoquer**.
2. Attendez son rechargement et l’état **Révoqué**.
3. Vérifiez l’absence de **Modifier** et **Révoquer**. La liste des fichiers reste accessible aux membres autorisés de l’espace de travail.
4. Si des destinataires nommés existent, dosya doit les informer de la fermeture. Contactez directement les destinataires essentiels si la confirmation de réception compte.
5. Ouvrez l’ancienne URL en navigation privée. Elle doit indiquer la révocation et ne proposer aucune commande d’importation.

<figure class="help-screenshot">
  <a href="/screenshots/request-revoked-owner-2026-10-12.webp"><img src="/screenshots/request-revoked-owner-2026-10-12.webp" alt="Détail d’une demande dosya à l’état Révoqué, avec les fichiers reçus toujours présents." width="1440" height="1000" loading="lazy" decoding="async" /></a>
  <figcaption>La vue propriétaire passe à <strong>Révoqué</strong>. Les fichiers reçus restent disponibles ; l’ancienne URL publique refuse les nouvelles importations. <a href="/screenshots/request-revoked-owner-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption>
</figure>

## Résultat attendu

La demande affiche **Révoqué** dans dosya. Son URL publique signale la révocation et refuse les tentatives d’importation. Les fichiers reçus avant restent dans le détail de la demande et le dossier de destination.

## Limites et points importants

- L’URL refuse les importations en une partie comme celles avec reprise.
- Le déverrouillage par mot de passe et les URL d’invitation personnalisées ne rouvrent pas la demande.
- Les fichiers reçus restent des fichiers ordinaires de l’espace de travail, soumis à ses droits, verrous et règles de conservation et de corbeille.
- L’application web actuelle ne permet pas d’annuler la révocation. Créez une demande pour reprendre la collecte et envoyez sa nouvelle URL.
- Une demande expirée est déjà fermée par son échéance. Le détail actuel ne propose plus **Révoquer** après expiration.

## Dépannage

**Révoquer est absent.** Vérifiez l’état. Les demandes révoquées ou expirées sont déjà fermées. Pour une demande active, confirmez que vous l’avez créée ou avez le droit de gérer les demandes de fichiers de cet espace de travail.

**Un destinataire voit encore la page ouverte.** Demandez-lui d’actualiser la page et de tenter une importation inoffensive. Une page ouverte avant révocation ne peut terminer une nouvelle importation une fois la demande refusée par le serveur.

**Un fichier est arrivé autour de la révocation.** Vérifiez sa date de réception, son nom et sa taille dans le détail. Une importation terminée avant révocation peut rester ; un transfert inachevé ne peut reprendre ensuite.

**Vous avez fermé la mauvaise demande.** La révocation est irréversible. Gardez les fichiers reçus, créez une demande avec la bonne destination et les bons paramètres, puis envoyez la nouvelle URL aux seuls destinataires prévus.

**Des fichiers reçus semblent manquer.** Confirmez l’espace de travail et la demande, effacez la recherche et inspectez la destination. Si le nombre de fichiers de la demande diffère de celui du dossier, contactez l’assistance en privé avec l’ID de demande et des horodatages non secrets.

## Guides associés

- [Créer une demande de fichiers](/sharing/file-request)
- [Modifier ou fermer une demande de fichiers](/sharing/manage-file-request)
- [Examiner les fichiers reçus par une demande](/sharing/request-review-uploads)
