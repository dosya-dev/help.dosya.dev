---
{
  "articleId": "hc-request-troubleshoot",
  "locale": "fr",
  "revision": 1,
  "title": "Corriger une importation refusée ou incomplète par demande de fichiers",
  "summary": "Reliez l’erreur exacte à sa cause, reprenez un transfert interrompu et confirmez la réception du fichier par dosya avant de réessayer.",
  "category": "sharing",
  "articleSlug": "troubleshoot-file-request",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Code source local examiné le 2026-10-14 dans src/pages/upload-request/[token].astro, apps/api/src/pages/api/upload-request/[token].ts, apps/api/src/pages/api/upload-request/[token]/upload.ts, apps/api/src/pages/api/upload-request/[token]/multipart/init.ts, apps/api/src/pages/api/upload-request/[token]/multipart/[sessionId]/part/[partNumber].ts, apps/api/src/pages/api/upload-request/[token]/multipart/[sessionId]/complete.ts, apps/api/src/pages/api/upload-request/[token]/multipart/[sessionId]/abort.ts, apps/api/src/pages/api/upload-request/[token]/files.ts, apps/api/src/lib/upload-request/access.ts, apps/api/src/lib/quota.ts et leurs tests ciblés. Confirmés : messages visiteurs exacts, sélection multipart à 50 Mio, parties de 10 Mio, trois transferts de fichiers et trois parties par fichier en parallèle, reprise sur la même page depuis la partie 1 avec confirmation idempotente des parties existantes, nouveau déverrouillage, désactivation de session et libération de place tentées séparément sans garantie, vérification du reçu entre onglets et retrait définitif par le visiteur. Captures existantes inspectées et toujours exactes.",
  "related": [
    "hc-request-upload",
    "hc-request-limits",
    "hc-request-password",
    "hc-request-manage",
    "hc-storage-usage"
  ],
  "keywords": [
    "échec d’importation par demande de fichiers",
    "demande de fichiers refusée",
    "importation client incomplète",
    "reprendre une importation interrompue",
    "limite de fichiers par demande",
    "message d’erreur d’importation",
    "quota de stockage cloud"
  ],
  "sourceRevision": 2,
  "sourceHash": "137b9d3246fc9595f92a3c9f420c04774ee9b8abfb4744d81b2c55a536082f1a"
}
---
Lisez le message du fichier avant un nouveau transfert. dosya vérifie à différents moments le nom, la taille en octets, les places restantes, l’état de la demande, le verrou de destination et le stockage de l’espace de travail. Réessayer aide après une panne de connexion, mais ne contourne pas une règle et ne rouvre pas une demande fermée.

## Étapes : repérez l’arrêt de l’importation

| Étape | Indice sur la page | Signification |
| --- | --- | --- |
| Avant importation | Motif rouge sous le nom du fichier préparé | Aucun octet envoyé pour ce fichier |
| Pendant l’importation | Pourcentage, puis **Retry** et erreur | Le navigateur n’a pas terminé le transfert |
| Après importation | Fichier dans la liste datée des reçus, page confirmant sa réception par le demandeur | dosya a enregistré le fichier |
| Après réouverture | Fichier sous une date antérieure avec **Received** | Ce navigateur ou lien destinataire peut voir l’envoi terminé |

Après une coupure de connexion, la page peut afficher **The connection dropped. Nothing was saved.** Ce message réseau du navigateur ne prouve pas que le serveur n’avait pas terminé avant la perte de réponse. Gardez la page d’origine ouverte pour conserver fichier sélectionné et session multipart éventuelle. Ouvrez la même demande dans un autre onglet, inspectez l’historique des fichiers reçus, puis réessayez sur la page d’origine seulement si aucun reçu ne confirme la fin.

## Corrigez un fichier refusé avant transfert

La page publique effectue les contrôles de base avant d’activer **Upload N files** :

- **This file has no extension, so its type cannot be checked** : la demande impose une liste d’extensions et le nom n’a aucun suffixe. Demandez au propriétaire le format réel à fournir.
- Un message comme **.exe is not accepted here - send .pdf, .docx** indique une extension finale absente de **Accepts**. Renommer un contenu d’un autre type ne le convertit pas.
- Un message comme **84 MB is over the 50 MB limit for this request** compare un fichier au maximum affiché sous **Per file**.
- **This file is empty** refuse un fichier de zéro octet.
- **There is no slot left on this request** signifie que les fichiers dont l’importation est terminée et les sessions en cours réservées ont consommé les places prévues par **Fichiers max.**.

Retirez la ligne refusée, corrigez le problème et resélectionnez le fichier. La comparaison des extensions ignore la casse. Le serveur peut encore refuser si une autre personne prend la dernière place ou si le propriétaire change une règle après chargement.

<figure class="help-screenshot">
  <a href="/screenshots/request-upload-ready-2026-10-12.webp">
    <img src="/screenshots/request-upload-ready-2026-10-12.webp" alt="Demande de fichiers publique : SVG accepté prêt au transfert et EXE refusé par la règle d’extension." width="1440" height="1000" loading="lazy" decoding="async" />
  </a>
  <figcaption>Le fichier accepté reste préparé ; la ligne refusée indique la règle d’extension à corriger. <a href="/screenshots/request-upload-ready-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption>
</figure>

## Reliez les erreurs serveur aux actions du propriétaire

| Erreur ou état | Changement | Solution |
| --- | --- | --- |
| **This request has expired** | Échéance passée | Le propriétaire définit une date future ou **Jamais** |
| **This request was closed** | Demande révoquée | Révocation irréversible : le propriétaire crée une demande |
| **This request has reached its file limit.** | Aucune capacité pour la réservation atomique de place | Le propriétaire relève ou efface **Fichiers max.**, ou crée une demande |
| **This upload request can no longer accept files.** | Verrouillage complet de la destination ou d’un dossier parent | Le propriétaire retire ou modifie le verrou configuré, ou change la destination |
| **File is too large. Maximum size is N MB** | Taille mesurée ou déclarée supérieure au maximum actuel | Fournissez un fichier autorisé plus petit ou faites revoir la limite |
| **File type .ext is not allowed. Accepted: ...** | Extension finale refusée par le serveur | Envoyez un format listé |
| Message de limite de stockage | Capacité disponible insuffisante dans l’espace destinataire | Le propriétaire libère définitivement du stockage, modifie la capacité de stockage ou choisit un autre espace de travail |

Le propriétaire peut consulter **Demandes de fichiers**, ouvrir la demande, puis choisir **Modifier** pour vérifier **Expire**, **Destination de l’importation**, **Extensions autorisées**, **Taille maximale du fichier (Mo)** et **Fichiers max.**. Modifier ne rétablit pas un jeton révoqué.

<figure class="help-screenshot">
  <a href="/screenshots/request-advanced-limits-2026-10-12.webp">
    <img src="/screenshots/request-advanced-limits-2026-10-12.webp" alt="Formulaire de demande avec extensions autorisées, taille maximale et nombre maximal de fichiers à recevoir." width="1440" height="1000" loading="lazy" decoding="async" />
  </a>
  <figcaption>Comparez le fichier en échec aux réglages actuels du propriétaire : extension, taille par fichier et nombre total avant de réessayer. <a href="/screenshots/request-advanced-limits-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption>
</figure>

## Reprenez un transfert interrompu

Au-delà de 50 Mio, une session permet la reprise. dosya divise le fichier en parties de 10 Mio, jusqu’à trois simultanées par fichier et trois fichiers en parallèle. Tant que la même page garde le fichier source et l’ID de session, **Retry** réutilise la session mais relance les requêtes depuis la partie 1. Le navigateur retente chaque partie ; pour un numéro déjà enregistré, le serveur renvoie le résultat stocké sans réécrire ces octets au stockage objet.

1. Gardez l’onglet de demande ouvert et le fichier original disponible sur l’appareil.
2. Quand la ligne passe en échec, lisez l’erreur exacte.
3. Rétablissez une connexion stable, puis choisissez **Retry** sur cette ligne.
4. Si la demande protégée par mot de passe affiche **Your access timed out**, saisissez le mot de passe actuel et choisissez **Unlock and continue**. Les fichiers restants reprennent ; les lignes terminées du reçu le restent.
5. Attendez le reçu daté et le message confirmant que le demandeur a le fichier.

Actualiser ferme la file en mémoire et fait perdre l’accès aux objets File sélectionnés. Une nouvelle page ne peut reconstruire cette session depuis le disque. Après actualisation, vérifiez le reçu ; si le fichier manque, resélectionnez-le pour une nouvelle importation.

Les petits fichiers utilisent une requête, pas une session multipart. Ils ne reprennent pas à un octet antérieur. Réessayer renvoie le fichier entier, après confirmation de son absence du reçu.

## Annulez, écartez ou retirez

- **Cancel all** arrête les requêtes actives du navigateur. Un élément préparé reste disponible pour un nouvel envoi.
- Retirer une ligne multipart en échec tente un abandon serveur. Désactivation de session et libération de place sont deux écritures distinctes sans garantie ; chacune peut rester en attente malgré une réponse de réussite. Un mot de passe refusé ou une demande inactive peut bloquer l’appel avant les deux écritures. Si la désactivation échoue, la session en attente ou en cours d’importation reste à traiter par le nettoyage des sessions périmées. Si la libération échoue, la place peut rester comptée sans expiration automatique ; le propriétaire ou l’assistance dosya peut devoir corriger le nombre de places occupées. Si la session est terminée, l’abandon renvoie un conflit : le fichier enregistré conserve sa place.
- Retirer un élément préparé jamais démarré ne change que la liste du navigateur.
- Retirer un ancien élément **Received** constitue un retrait, accessible uniquement avec le même jeton destinataire ou la même identité visiteur que lors de l’importation.

Le retrait purge définitivement le fichier de l’espace de travail, ses versions et partages associés, décrémente le compteur de la demande et libère le stockage mesuré. Il ne passe pas par **Supprimé** : ni son auteur ni le propriétaire ne peuvent le restaurer depuis la corbeille dosya. Une suppression par le propriétaire depuis **Fichiers** est différente : elle est réversible, occupe du stockage tant que le fichier est conservé et ne restitue pas de place à la demande.

Le retrait public cesse de fonctionner après expiration ou révocation. Interrogez le propriétaire sur la conservation si la demande est déjà fermée.

## Mot de passe et invitations

Le mot de passe de demande diffère de celui du compte dosya. Cinq tentatives de déverrouillage sont permises par jeton et IP client en 15 minutes. Au-delà, la page annonce une pause de 15 minutes. Un déverrouillage réussi accorde 30 minutes d’accès à ce navigateur.

L’invitation par e-mail ajoute un jeton destinataire à l’URL. Il associe les importations à l’adresse invitée sans envoyer ni vérifier de code reçu par e-mail. Transférer cette URL peut donc attribuer l’envoi d’autrui à cette adresse. Utilisez le lien original du destinataire pour le suivi, sans traiter **Importé** comme preuve d’identité.

## Résultat attendu

Le transfert n’est terminé que lorsque le fichier reçu figure dans le registre daté et que le cachet confirme le nombre, la taille reçue, l’heure et la référence de la demande. Le propriétaire doit aussi le voir dans le tableau des importations et le dossier de destination.

Si un petit test autorisé échoue encore, envoyez au propriétaire titre de demande, heure et fuseau, navigateur, taille approximative, vraie extension et message exact expurgé des données sensibles. Ne publiez ni URL, ni mot de passe, ni contenu des fichiers. Le propriétaire doit vérifier état, accès à la destination et stockage de l’espace de travail avant de contacter [l’assistance dosya](https://dosya.dev/contact/).

## Guides associés

- [Importer via une demande de fichiers](/sharing/request-upload)
- [Définir types, tailles et nombres de fichiers](/sharing/request-limits)
- [Protéger une demande par mot de passe](/sharing/request-password)
- [Modifier ou fermer une demande](/sharing/manage-file-request)
- [Comprendre l’utilisation du stockage de l’espace de travail](/uploading/storage-usage)
