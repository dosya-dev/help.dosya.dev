---
{
  "articleId": "hc-slow-transfer",
  "locale": "fr",
  "revision": 1,
  "title": "Résoudre une importation ou un téléchargement lent",
  "summary": "Comparez un petit transfert, vérifiez état du service et file d’attente, réduisez les tâches concurrentes et distinguez lenteur réseau, règles et stockage.",
  "category": "troubleshooting",
  "articleSlug": "slow-transfer",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "États de transfert web anglais, commandes d’importation, page d’état, documentation des régions et code source web/API examinés le 2026-10-12. Les captures isolées existantes montrent vrais libellés de file et progression. Code et documentation publique confirment emplacement fixe du stockage de l’espace de travail, routage par le point de présence le plus proche, importations multipart, réglages de concurrence et téléchargements distants côté serveur. Aucun test de bande passante en production ni vitesse garantie ; limitation réseau, VPN et incidents varient selon personne et moment.",
  "related": [
    "hc-upload-states",
    "hc-large-upload",
    "hc-download-files",
    "hc-failed-upload",
    "hc-storage-usage"
  ],
  "keywords": [
    "importation lente",
    "téléchargement lent",
    "vitesse de transfert",
    "problème réseau",
    "incident de service",
    "région de l’espace de travail",
    "importation en file d’attente",
    "bande passante"
  ],
  "sourceRevision": 1,
  "sourceHash": "eaf7d3a697be39434bfe1c7cf772456c385324adda0e7e0b602508b1c510d7b5"
}
---
Identifiez l’état, puis comparez un petit transfert sur le même appareil et la même connexion. Une importation **Dans la file d’attente** attend ; **Erreur** signale refus ou échec ; un nombre d’octets transférés qui augmente lentement indique un problème de vitesse.

Consultez [l’état du service dosya](https://status.dosya.dev/) si plusieurs actions ou appareils échouent. Si l’état est normal et une seule connexion touchée, testez réseau local, navigateur et trafic concurrent avant de modifier le processus.

## Avant de commencer

- Gardez la source d’importation et tout téléchargement local incomplet.
- Relevez nom, taille approximative, heure de début et fuseau, espace de travail, client et état ou erreur visible.
- Évitez de relancer le même gros transfert : les doublons se partagent la bande passante et brouillent les preuves.
- Vérifiez [le stockage utilisé](/uploading/storage-usage), les droits du rôle et les règles de fichier en cas de refus. Une erreur de quota ou de droits n’est pas un débit lent.
- Comparez avec un petit fichier inoffensif. N’importez pas de données confidentielles pour tester la vitesse.

## Étapes : identifiez la lenteur

1. Ouvrez **Importations** pour une importation, ou l’indicateur de téléchargement du navigateur.
2. Lisez l’état : **Dans la file d’attente** attend une place ; **Importation** progresse ; **Erreur** indique une cause ; **Interrompu** demande une reprise ; **Annulé** a été arrêté.
3. Observez brièvement les octets transférés. Leur évolution indique un transfert actif, parfois lent. Le pourcentage peut rester fixe pendant la fin d’une partie ou la finalisation du fichier.
4. Comparez un petit fichier dans le même espace et sens. S’il passe, la connexion peut fonctionner, mais l’original révèle les coûts de durée, taille ou nombre de fichiers.
5. Comparez séparément importation et téléchargement. Le débit montant domestique est souvent inférieur : un téléchargement rapide ne promet pas une grosse importation aussi rapide.

<figure class="help-screenshot">
  <a href="/screenshots/upload-transfer-states-2026-10-12.webp"><img src="/screenshots/upload-transfer-states-2026-10-12.webp" alt="Importations dosya : progression en octets et exemples des états Dans la file d’attente, Terminé, Erreur, Interrompu et Annulé." width="1160" height="900" loading="lazy" decoding="async" /></a>
  <figcaption>Lisez l’état avant de conclure à une lenteur. <strong>Dans la file d’attente</strong> attend une place ; l’archive active indique pourcentage et octets transférés. Exemples locaux contrôlés. <a href="/screenshots/upload-transfer-states-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption>
</figure>

## Étapes : distinguez réseau, client et service

1. Ouvrez [status.dosya.dev](https://status.dosya.dev/) dans un autre onglet. Un incident correspondant chez plusieurs utilisateurs ou composants indique un problème du service ; une page normale ne prouve pas que chaque route locale fonctionne.
2. Suspendez synchronisations cloud, vidéos, sauvegardes et gros transferts sans rapport. Sur le web, réduisez **Options d’importation → Importations simultanées** pour partager la connexion entre moins de fichiers.
3. Gardez appareil éveillé et onglet ouvert. Privilégiez une connexion filaire stable si possible. Itinérance Wi-Fi, veille, reconnexion VPN et bascule mobile/Wi-Fi peuvent interrompre les longues requêtes.
4. Testez sans VPN ni proxy seulement si votre organisation l’autorise. Le réseau d’entreprise peut être en cause, mais ne contournez pas un contrôle imposé.
5. Essayez un autre navigateur à jour ou le processus ordinateur/CLI avec le même exemple sûr. Un résultat propre au client pointe vers lui ; propre à la connexion, vers le réseau.
6. Si la source possède une URL publique de téléchargement direct, envisagez **Téléchargement à distance**. Cette intégration transfère entre serveurs et peut continuer sans passer par votre appareil.

## Étapes : gérez de nombreux petits fichiers

1. Vérifiez si la tâche lente contient des milliers de petits fichiers. Chaque élément exige un listage, l’application des règles et un transfert, même pour peu d’octets au total.
2. Si votre processus le permet, archivez localement le dossier et importez une archive. Gardez le dossier original jusqu’à vérification de l’archive et de la destination.
3. Pour synchronisation répétée ou automatisation, utilisez l’application de bureau, le CLI, rclone, WebDAV ou S3 selon la tâche. Réglez prudemment la concurrence et respectez les limites des identifiants.
4. Vérifiez le contenu final. Gagner en vitesse ne sert pas si l’archive altère les métadonnées requises ou complique la collaboration.

## Résultat attendu

Vous classez le problème : attente de place, bande passante limitée, interruption, refus de règle/quota, client/réseau particulier ou incident du service. Petit transfert contrôlé et état du service donnent des faits à l’assistance.

Aucun test ne garantit une vitesse. Le débit dépend de l’appareil source, des capacités montante et descendante, de la route, du trafic concurrent, du nombre de fichiers, du protocole et de la réponse de destination.

## Limites et fonctionnement des régions

- L’emplacement du stockage est choisi à la création de l’espace de travail et reste fixe. Sélectionner ou créer un autre espace ne déplace pas les fichiers existants.
- Importations et téléchargements passent par le point de présence Cloudflare le plus proche avant le stockage. Résidence des données et route réseau sont distinctes.
- Créer un espace dans une autre région ne déplace ni n’accélère un transfert existant : cela crée une destination distincte pour de nouveaux fichiers.
- L’importation multipart réduit le coût d’une reprise après coupure, sans dépasser la bande passante montante disponible.
- Les identifiants API, WebDAV et S3 gratuits et les liens publics ont des limites d’usage équitable documentées. Une réponse de limite de débit ou d’usage exige réinitialisation ou action sur les règles, pas un réglage de vitesse. Diagnostiquez le web connecté ordinaire selon son propre message.
- dosya ne promet aucun délai de fin pour un fichier ou une connexion.

## Dépannage

**Une importation reste dans la file d’attente.** Vérifiez les lignes actives et **Importations simultanées**. L’espace peut imposer moins d’importations simultanées. Un élément en attente n’utilise pas encore la bande passante d’envoi.

**Le transfert actif avance à peine.** Arrêtez le trafic concurrent, gardez l’appareil éveillé, testez une connexion filaire stable et un petit exemple. Mesurez les octets transférés sur un intervalle au lieu de dire seulement « lent ».

**Toutes les pages et tous les transferts échouent.** Vérifiez l’état du service et un autre réseau si possible. Notez composants et heure. Ne répétez pas d’action destructrice ou payante pendant un incident.

**Seules les importations sont lentes.** Mesurez le débit montant et vérifiez les autres envois. Les connexions grand public offrent souvent beaucoup moins de bande passante pour importer que pour télécharger.

**Un seul gros fichier est touché.** Vérifiez stockage restant, taille maximale par fichier de l’espace, règles de type et message de la ligne. Consultez [l’importation de gros fichiers](/uploading/large-files) et [la reprise après échec](/troubleshooting/failed-upload).

**Une nouvelle région semble plus rapide.** C’est un autre espace et un autre test, sans migration ni garantie. L’espace initial et ses fichiers restent au même emplacement ; la variation normale des routes peut influer sur une mesure.

## Questions fréquentes

### Changer la région de l’espace accélère-t-il une importation existante ?

Non. L’emplacement d’un espace est fixe, donc le transfert existant ne bouge pas. Un nouvel espace est une autre destination. dosya utilise déjà le point de présence le plus proche, indépendamment de la résidence du stockage.

### Distinguer un problème réseau d’un incident du service ?

Comparez état du service, autre connexion ou appareil et petit transfert. Un incident correspondant chez plusieurs utilisateurs pointe vers le service ; un seul réseau ou client, vers une cause locale. Gardez heure et état exact pour l’assistance.

### Augmenter les importations simultanées ?

Seulement si la connexion a de la marge et l’espace le permet. Une concurrence réduite offre souvent plus de stabilité pour un gros fichier ; davantage peut aider les petits fichiers, mais aussi ralentir chacun.

## Guides associés

- [Comprendre progression et états de transfert](/uploading/progress-and-states)
- [Importer de gros fichiers avec le stockage disponible](/uploading/large-files)
- [Télécharger un ou plusieurs fichiers](/uploading/download-files)
- [Dépanner une importation échouée](/troubleshooting/failed-upload)
- [Comprendre le stockage utilisé et les refus de quota](/uploading/storage-usage)
