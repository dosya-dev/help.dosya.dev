---
{
  "articleId": "hc-contact-support",
  "locale": "fr",
  "revision": 1,
  "title": "Contacter l’assistance avec les informations utiles",
  "summary": "Ouvrez une demande d’assistance privée avec des étapes pour reproduire le problème, des diagnostics sûrs et des captures expurgées pour permettre une enquête sans transmettre de secrets de compte.",
  "category": "troubleshooting",
  "articleSlug": "contact-support",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Page anglaise Obtenir de l’aide vérifiée localement le 2026-10-12 avec un compte et un espace de travail isolés servant d’exemples. La capture confirme Nouvelle demande, catégorie technique, objet, description, ajout d’images et onglets Ouvert/Clôturée. Code source web et API actuel : validation des longueurs, trois images PNG, JPEG, WebP ou GIF maximum par message, de 5 Mio (5 242 880 octets) maximum chacune, et diagnostics distincts Signaler un bogue. Aucune demande d’assistance envoyée ni créée en production. Visuel et textes répétés revus selon les instructions existantes du guide et l’objet de la capture ; migration : apps/help/scripts/rewrite-task-copy.mjs. Aucun changement de comportement ou d’image. Plafond exact : MAX_BYTES = 5 * 1024 * 1024 (5 242 880 octets), l’erreur du formulaire disant « under 5 MB ».",
  "related": [
    "hc-failed-upload",
    "hc-sessions",
    "hc-navigate-web-app",
    "hc-two-factor"
  ],
  "keywords": [
    "contacter l’assistance",
    "demande d’assistance",
    "signaler un bogue",
    "informations de diagnostic",
    "joindre une capture",
    "problème technique",
    "informations sûres pour l’assistance"
  ],
  "sourceRevision": 3,
  "sourceHash": "e45b8cd978121b701aaadc84f0af2775828f54c1d7094eb8fb3a7ff20c9e6fb2"
}
---
Utilisez la page **Obtenir de l’aide** après connexion pour une question privée concernant votre compte, la facturation ou un problème technique. Une demande utile décrit la tâche, le résultat attendu, le résultat réel et le moment du problème. Donnez assez de contexte pour le reproduire, sans mot de passe, code de vérification, clé ni lien privé.

Consultez d’abord [status.dosya.dev](https://status.dosya.dev/) si plusieurs pages ne fonctionnent pas à la fois. Un incident connu peut expliquer le problème et éviter de répéter une action risquée.

## Avant de commencer

- Connectez-vous au compte dosya concerné. La demande lui est rattachée et peut inclure l’espace de travail actif.
- Ne retentez l’action que si c’est sans risque. Relevez l’erreur exacte sans soumettre à répétition paiement, invitation, suppression ou gros transfert.
- Notez date et heure approximatives et fuseau horaire. Pour un problème intermittent, notez la dernière réussite.
- Expurgez les captures avant ajout : masquez noms privés, e-mails, jetons de partage, codes de récupération, données de paiement et contenu sans rapport.
- N’envoyez jamais mot de passe, code de vérification à six chiffres ou à deux facteurs, code de récupération, cookie de session, clé API, secret WebDAV/S3, URL de partage privée ni numéro complet de carte bancaire.

## Étapes : ouvrez une demande d’assistance privée

1. Dans l’application web, ouvrez le menu du profil en haut à droite, puis **Obtenir de l’aide**.
2. Choisissez **Nouvelle demande**.
3. Rédigez un objet bref indiquant action et résultat, par exemple « L’importation s’arrête après reconnexion ». Évitez « À l’aide », qui ne décrit pas le problème.
4. Choisissez la catégorie adaptée : **Problème technique** pour un dysfonctionnement ; compte, facturation, demande de fonctionnalité ou autre si plus pertinent.
5. Décrivez tâche, étapes exactes, résultat attendu et réel, heure et fuseau, application ou navigateur, version du système et erreur visible.
6. Joignez seulement des images expurgées aidant à situer la commande ou l’erreur.
7. Vérifiez l’absence de secrets, puis choisissez **Créer une demande** une fois.

<figure class="help-screenshot">
  <a href="/screenshots/support-ticket-form-2026-10-12.webp"><img src="/screenshots/support-ticket-form-2026-10-12.webp" alt="Nouvelle demande d’assistance dosya avec objet concis et détails d’un problème technique reproductible." width="1160" height="900" loading="lazy" decoding="async" /></a>
  <figcaption>Un signalement utile décrit la tâche, les résultats attendu et réel, l’heure, l’environnement et l’erreur. Le compte et les détails présentés en exemple sont des données locales fictives ; la demande n’a pas été envoyée. <a href="/screenshots/support-ticket-form-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption>
</figure>

## Utilisez ce modèle de description

Copiez les rubriques utiles et remplacez les exemples :

```text
Task: Upload a 2 GB sample file to Onboarding samples.
Steps: Open Uploads, choose the file, disconnect Wi-Fi, then reconnect.
Expected: The upload resumes.
Actual: The item remains paused.
Time: 12 Oct 2026, 14:20 AEST.
Environment: Chrome 140 on macOS 15.
Error: Upload paused.
Frequency: Reproduced twice with this sample file.
Already tried: Reloaded once and confirmed enough workspace storage.
```

Utilisez si possible un exemple de nom de fichier sans risque. Si seul un fichier confidentiel déclenche le problème, décrivez d’abord son type et sa taille approximative. L’assistance indiquera si un transfert privé est nécessaire ; ne joignez pas le fichier source via l’ajout de captures.

## Détails utiles selon le problème

| Problème | À inclure | À exclure |
| --- | --- | --- |
| Importation ou téléchargement | Type, taille approximative, destination, changement de connexion, progression, erreur exacte | Contenu confidentiel, URL de téléchargement signées, cookies de session |
| Lien de partage | Création, ouverture ou téléchargement concerné ; navigateur ; expiration ; heure | Jeton privé ou mot de passe du lien dans le premier message |
| Synchronisation ordinateur | Version de l’application de bureau, système, mode de synchronisation, chemin relatif concerné, dernière réussite | Chemins complets du dossier personnel révélant noms, mots de passe ou fichiers de clés |
| API, WebDAV ou S3 | Protocole, méthode de requête ou client, statut HTTP, horodatage, identifiant de requête expurgé | En-têtes d’autorisation, clés API, secrets de clés d’accès, corps de requête complets avec données privées |
| Accès au compte | Adresse e-mail du compte, méthode de connexion, heure approximative, erreur affichée | Mots de passe, codes de vérification/récupération, jetons du fournisseur d’identité |
| Facturation | Forfait, date de facture ou quatre derniers chiffres seulement si nécessaires, erreur | Numéro complet de carte, cryptogramme, identifiants bancaires |

## Limites des demandes et pièces jointes

L’objet accepte 200 caractères et la description 10 000. Chaque message peut inclure trois images maximum, aux formats PNG, JPEG, WebP ou GIF, de 5 Mio (5 242 880 octets) maximum chacune.

Recadrez ou compressez une image trop grande en gardant libellés et erreurs lisibles. L’ajout d’images refuse vidéos d’écran et documents : décrivez la séquence en texte et attendez que l’assistance demande un autre moyen de transfert si nécessaire.

Pour un défaut du produit, **Signaler un bogue** sur Obtenir de l’aide ouvre un signalement distinct pouvant recueillir des diagnostics structurés. Relisez-les avant envoi. Utilisez **Nouvelle demande** pour une conversation d’assistance ou un problème propre au compte.

## Résultat attendu

La demande apparaît sous **Ouvert** avec sa catégorie et votre premier message. Revenez dans Obtenir de l’aide pour lire les réponses et compléter cette demande. Après résolution du problème, la conversation peut passer sous **Clôturée**.

## Sécurité et confidentialité

L’assistance n’a pas besoin de secrets d’authentification. Une réponse légitime ne doit demander ni mot de passe, ni code à deux facteurs, ni code de récupération, ni secret API complet. Retirez des journaux les en-têtes d’autorisation, cookies, URL privées, noms d’utilisateurs locaux et chemins de fichiers avant collage.

Une capture jointe appartient à la conversation d’assistance, mais peut révéler des données au personnel traitant la demande. Limitez-vous à la zone pertinente et reproduisez les problèmes visuels avec données fictives ou expurgées.

## Dépannage

**Obtenir de l’aide ne s’ouvre pas.** Confirmez votre connexion et actualisez une fois l’application web. Consultez la page d’état publique. Si l’accès au compte est bloqué, utilisez l’assistance proposée par l’écran de connexion ou de vérification.

**Créer une demande reste désactivé.** Remplissez l’objet et la description. Respectez les plafonds de 200 et 10 000 caractères.

**Une image est refusée.** Joignez uniquement des images PNG, JPEG, WebP ou GIF : 5 Mio (5 242 880 octets) maximum par image et trois images maximum par message.

**Le problème concerne un lien de partage privé ou une clé API.** Ne collez pas le secret. Décrivez action, heure et identifiant expurgé. Révoquez immédiatement une valeur déjà exposée, puis signalez son remplacement à l’assistance.

**Une demande existe déjà pour ce problème.** Répondez-y pour garder l’historique. Ajoutez les nouveaux horodatages ou résultats de reproduction sans créer de doublon.

**L’erreur ne donne aucun détail.** Relevez page ou fonction, heure, version et dernière action réussie. Utilisez Signaler un bogue si ses diagnostics couvrent l’échec, ou demandez à l’assistance quel journal supplémentaire fournir sans risque.

## Questions fréquentes

### Envoyer mon mot de passe par e-mail pour que l’assistance reproduise le problème ?

Non. L’assistance n’a besoin ni de votre mot de passe ni d’un code d’authentification temporaire.

### Joindre le fichier dont l’importation échoue ?

Le formulaire accepte des images, pas tous les fichiers sources. Décrivez type et taille, puis joignez une capture expurgée. Si l’original est nécessaire, attendez un moyen de transfert privé approuvé par l’assistance.

### Ouvrir une autre demande pour donner des nouvelles ?

Non. Complétez la demande existante sous Ouvert pour regrouper enquête et horodatages.

### Quelles informations horaires fournir ?

Indiquez date, heure locale et fuseau pour que l’assistance rapproche votre action des relevés du service et d’audit.

## Guides associés

- [Reprendre une importation échouée ou interrompue](/troubleshooting/failed-upload)
- [Examiner les sessions actives](/account/sessions)
- [Naviguer dans l’application web](/account/navigate-web-app)
- [Activer l’authentification à deux facteurs](/account/two-factor)
