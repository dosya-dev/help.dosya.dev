---
{
  "articleId": "hc-request-upload",
  "locale": "fr",
  "revision": 1,
  "title": "Importer des fichiers via une demande de fichiers",
  "summary": "Envoyez sans compte dosya, respectez les règles d’extension, de taille et de places, reprenez les transferts interrompus et conservez le reçu.",
  "category": "sharing",
  "articleSlug": "request-upload",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Code local examiné le 2026-10-14 dans src/pages/upload-request/[token].astro, apps/api/src/pages/api/upload-request/[token].ts, apps/api/src/pages/api/upload-request/[token]/upload.ts, apps/api/src/pages/api/upload-request/[token]/files.ts, apps/api/src/pages/api/upload-request/[token]/unlock.ts, apps/api/src/pages/api/upload-request/[token]/multipart/init.ts, apps/api/src/pages/api/upload-request/[token]/multipart/[sessionId]/part/[partNumber].ts, apps/api/src/pages/api/upload-request/[token]/multipart/[sessionId]/complete.ts, apps/api/src/pages/api/upload-request/[token]/multipart/[sessionId]/abort.ts, apps/api/src/lib/upload-request/guard.ts, apps/api/src/lib/upload-request/visitor.ts et les tests unitaires ciblés des demandes d’importation. Vérifiés : choix des sources, états exacts de fermeture et d’erreur, concurrence de trois fichiers et trois parties, seuil multipart de 50 Mio, parties de 10 Mio, réutilisation de session sur la même page seulement avec toutes les requêtes de parties relancées depuis la première, confirmation serveur des parties enregistrées sans nouvel envoi au stockage objet, récupération après perte de réponse ambiguë via anciens envois et reçu, tentative d’abandon multipart et de libération de place, annulation après session terminée ou autorisation expirée, autorisation par mot de passe de 30 minutes, identité visiteur de 30 jours, contrôles serveur des places, extensions, taille, quota et verrou de dossier, contenu du reçu et suppression par retrait. L’ancienne capture de préparation, obsolète, est retirée par la correction d’importation automatique ci-dessous ; celle du reçu illustre encore le cachet correspondant. Correction ciblée vérifiée le 2026-10-22 dans src/pages/upload-request/[token].astro (addFiles, start, render, annulation et reçu), apps/api/src/pages/api/upload-request/[token]/multipart/[sessionId]/abort.ts et les tests ciblés des demandes publiques. Les ajouts acceptés démarrent automatiquement, les lignes actives affichent pourcentage/octets, l’annulation retire les lignes actives et Cancel all retire celles en attente. Captures et schémas de processus historiques de préparation examinés visuellement ; références obsolètes retirées, images conservées limitées à l’état correspondant inspecté. Date lastReviewed globale inchangée. Aucune demande ni importation en production.",
  "related": [
    "hc-file-request",
    "hc-request-limits",
    "hc-request-password",
    "hc-request-recipients",
    "hc-request-troubleshoot",
    "hc-request-uploader-save-receipt"
  ],
  "keywords": [
    "importer des fichiers sans compte",
    "importation client par demande de fichiers",
    "importation cloud en tant qu’invité",
    "limites des demandes de fichiers",
    "reprendre une importation de fichier demandée",
    "reçu d’importation de fichiers",
    "envoyer un dossier à dosya"
  ],
  "sourceRevision": 4,
  "sourceHash": "1301f0cacd1b61efeacdaf4c808e61dbf67a986f455d1ec32afabcc9c3e31b55"
}
---
Une demande dosya permet d’importer dans le dossier cloud choisi par l’expéditeur sans créer de compte. L’importation des fichiers acceptés démarre dès leur ajout ; il n’y a pas de bouton Upload distinct. Vérifiez la demande et les fichiers sources avant leur ajout. L’expéditeur reçoit un fichier une fois sa ligne terminée et le reçu affiché.

## Étapes

### Vérifiez la demande avant l’envoi

- Confirmez l’expéditeur par un canal de confiance si le lien était inattendu.
- Lisez les informations affichées : espace de travail, demandeur, titre, message et conditions.
- Vérifiez les extensions acceptées, la taille maximale par fichier et les places restantes.
- Gardez la page ouverte jusqu’à réception ou échec explicite de chaque ligne prévue.
- Utilisez le vrai fichier source. Renommer une extension ne convertit pas son contenu.

Une page expirée affiche **This request has expired** ; une demande révoquée, **This request was closed** ; une URL inconnue ou erronée, **No request at this link**. Dans ces trois cas, demandez un lien actuel à l’expéditeur sans soumettre l’ancienne adresse à répétition.

### Déverrouillez une demande protégée

1. Saisissez le mot de passe sous **Password**, puis choisissez **Unlock**.
2. S’il est incorrect, la page affiche l’erreur serveur sans dévoiler les règles de la demande.
3. **Too many attempts. Unlocking is paused for 15 minutes - ask the sender for the password rather than guessing.** Cessez de saisir des mots de passe jusqu’à la fin de la pause.

L’autorisation par mot de passe dure 30 minutes. Si elle expire pendant un transfert, la page affiche **Your access timed out** et **Unlock and continue**. Ressaisir le mot de passe actuel permet de poursuivre l’importation des fichiers restants sans renvoyer les lignes reçues.

### Ajoutez des fichiers ou un dossier

1. Avant ajout, renseignez **Your name (optional)** si utile. Un lien public permet aussi de saisir **Your email (optional)** ; ces libellés ne constituent pas une identité vérifiée.
2. Si l’expéditeur a activé les dossiers par personne, vérifiez **Your folder** et **Your code**. dosya les utilise pour séparer les envois sans révéler l’arborescence de l’espace de travail.
3. Vérifiez noms, contenus, tailles et arborescence dans le sélecteur de votre appareil avant confirmation. Sur ordinateur : **Drop files here**, **Browse files** ou **Choose a folder**. Sur écran tactile compatible : **Photo library**, **Take a photo** et **Browse files**. Déposer ou coller des fichiers les ajoute aussi immédiatement.
4. L’importation des fichiers acceptés démarre automatiquement. Surveillez **This transfer** : pourcentage et octets transférés sur les lignes actives ; motif conservé sur celles refusées.
5. Retirez une ligne indésirable en attente ou refusée via la commande annoncée **Remove _filename_**. Une ligne active propose **Cancel _filename_**. L’envoi peut avoir commencé : annuler ne garantit pas qu’aucun octet n’a atteint le serveur. Vérifiez reçu ou anciens envois avant de décider d’un retrait.

Un dossier sélectionné conserve les sous-dossiers relatifs sûrs sous la destination choisie. Un chemin tentant d’en sortir est refusé avec **That folder path is not accepted - upload the files directly instead.**

### Importez et attendez le reçu

1. Ajouter des fichiers acceptés démarre automatiquement la file d’importation. Gardez la page ouverte ; il n’existe pas de bouton Upload avec compteur à actionner.
2. Surveillez les octets transférés et le pourcentage de chaque ligne. La page envoie jusqu’à trois fichiers à la fois.
3. L’action **Cancel** arrête le transfert et retire sa ligne. **Cancel all** annule les transferts actifs et retire les lignes en attente. Avant de rajouter un fichier annulé pour le renvoyer, vérifiez qu’aucune copie reçue n’existe.
4. Pour une ligne en échec, lisez le message exact et choisissez **Retry** après correction de la cause.
5. Attendez le cachet vert indiquant que le demandeur **has this file** ou **has these _N_ files**. Il inclut la taille totale reçue, la date et l’heure locales, et une référence formée des 12 premiers caractères du jeton de demande.
6. Choisissez **Add more files** seulement s’il reste des places et si vous souhaitez un autre envoi.

<figure class="help-screenshot">
  <a href="/screenshots/request-upload-receipt-2026-10-12.webp"><img src="/screenshots/request-upload-receipt-2026-10-12.webp" alt="Demande de fichiers dosya terminée : reçu vert avec demandeur, date de réception, taille totale et référence de la demande." width="1440" height="1000" loading="lazy" decoding="async" /></a>
  <figcaption>Le reçu avec cachet signale la livraison. Un nom dans la file ou un pourcentage ne prouve pas que l’expéditeur a reçu le fichier cloud. <a href="/screenshots/request-upload-receipt-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption>
</figure>

## Gros fichiers et nouvelles tentatives

Jusqu’à 50 Mio inclus, un fichier utilise une requête. Une coupure de connexion peut afficher **The connection dropped. Nothing was saved.** ; ce message client ne prouve pas un échec serveur avant l’enregistrement du fichier et la perte de réponse. Vérifiez reçu et anciens envois réaffichés, puis faites vérifier la destination par l’expéditeur avant de relancer une importation ambiguë. Sans copie reçue, **Retry** renvoie le fichier entier.

Au-delà de 50 Mio, l’importation multipart avec reprise utilise des parties de 10 Mio, jusqu’à trois simultanées par fichier. Tant que la même page chargée détient le fichier source et l’ID de session, **Retry** réutilise cette session mais relance les requêtes depuis la partie 1. Le navigateur retente chaque partie ; pour un numéro déjà enregistré, le serveur renvoie le résultat stocké sans renvoyer ces octets au stockage objet. La finalisation vérifie le total reçu avant d’enregistrer le fichier. L’actualisation fait perdre la file préparée en mémoire, les octets sources et le contexte de reprise : une nouvelle sélection démarre une autre importation. Une erreur après la requête finale est ambiguë : avant **Retry**, ouvrez la même demande dans un autre onglet pour vérifier les anciens envois réaffichés et interrogez l’expéditeur si aucun reçu ne confirme le résultat.

Annuler ou écarter une ligne multipart arrête les requêtes du navigateur et tente un abandon serveur. Lorsque l’abandon est accepté, deux écritures distinctes sont tentées : désactiver la session d’importation et libérer la place réservée. Chacune peut rester en attente : ni l’annulation locale ni une réponse d’abandon réussie ne garantissent la récupération immédiate de la place. Une autorisation par mot de passe expirée peut empêcher ces écritures ; une session déjà terminée renvoie un conflit car son fichier conserve légitimement la place comptée. Vérifiez l’état de la demande sans supposer qu’annuler localement a inversé la finalisation serveur.

## Limites et contrôles serveur

L’expéditeur définit les extensions, la taille maximale par fichier et le nombre maximal de fichiers. dosya revérifie ces règles lors de l’importation : un autre visiteur peut prendre la dernière place après chargement de votre page.

Réponses exactes courantes :

- **This request has reached its file limit.** Le propriétaire peut relever ou retirer le maximum, ou créer une autre demande. Pour retirer un envoi indésirable, son auteur peut le supprimer définitivement depuis la page publique encore active ; une suppression ordinaire par le propriétaire ne restitue pas cette place.
- **File type ._ext_ is not allowed. Accepted: ...** Choisissez une source autorisée ou faites modifier la règle.
- **File is too large. Maximum size is _N.N_ MB.** Utilisez un fichier plus petit ou une demande avec une limite par fichier supérieure.
- **This upload request can no longer accept files.** La destination a été verrouillée après création de la demande.
- Un message de quota signale une capacité insuffisante du forfait ou de l’espace de travail destinataire. Seul le propriétaire peut libérer ou ajouter du stockage.

Le serveur mesure les octets reçus sans se fier à la taille annoncée par le navigateur. Un fichier peut donc être refusé après un premier contrôle du navigateur si le transfert final enfreint une règle en vigueur.

## Retrouvez vos envois

Pour un lien public ordinaire, dosya conserve un secret visiteur à forte entropie dans un cookie HttpOnly durant 30 jours, et seulement son empreinte avec l’importation. Rouvrir la même demande dans ce navigateur permet de lister et retirer uniquement les anciens envois de ce visiteur. Une URL d’invitation utilise son jeton destinataire pour la même séparation.

Effacer les cookies, changer de navigateur ou perdre l’URL personnalisée peut supprimer cette vue des anciens envois sans effacer les fichiers reçus. La page publique ne liste jamais les fichiers d’autrui ni le reste de l’espace de travail destinataire.

Retirer une importation antérieure supprime ce fichier reçu de l’espace de travail. C’est irréversible depuis la page publique. Ne le faites qu’avec l’accord de l’expéditeur pour supprimer la copie livrée.

## Résultat attendu

Chaque ligne prévue atteint l’état reçu, le cachet atteste la livraison et l’expéditeur voit les fichiers dans le détail de la demande et la destination choisie sous Fichiers. Aucun compte n’a été requis et la page publique n’a révélé aucun autre contenu de l’espace de travail.

## Dépannage

**Une ligne est rouge avant importation.** Corrigez le problème affiché : extension, fichier vide, taille ou place. Resélectionner la même source invalide ne change pas la règle.

**Certains fichiers ont réussi, d’autres échoué.** Gardez le reçu des lignes terminées. Ne relancez que les échecs après correction des causes indiquées par leurs messages.

**L’accès expire en cours de lot.** Choisissez **Unlock and continue**. Les fichiers restants reprennent après un mot de passe valide ; les lignes reçues le restent.

**Le reçu existe, mais l’expéditeur ne trouve pas le fichier.** Transmettez référence privée, nom, taille et heure du reçu. Le propriétaire doit vérifier détail de la demande, espace de travail actif et destination configurée.

## Guides associés

- [Créer une demande de fichiers](/sharing/file-request)
- [Définir les limites d’une demande](/sharing/request-limits)
- [Protéger une demande par mot de passe](/sharing/request-password)
- [Inviter les personnes et suivre leurs envois](/sharing/request-recipients)
- [Dépanner une importation refusée](/sharing/troubleshoot-file-request)
- [Conserver un reçu d’envoi](/sharing/request-uploader-save-receipt)
