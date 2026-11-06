---
{
  "articleId": "hc-free-plan",
  "locale": "fr",
  "revision": 1,
  "title": "Comprendre les quotas du forfait gratuit",
  "summary": "Découvrez les quotas du forfait gratuit : stockage, transferts par protocole, liens de partage, espaces de travail, membres et conservation. Vérifiez l’usage et les conséquences lorsqu’un quota est atteint.",
  "category": "account",
  "articleSlug": "free-plan-allowances",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Consultation des pages publiques d’utilisation raisonnable du forfait gratuit et des tarifs le 2026-10-12, puis vérification de l’indicateur de stockage actuel de l’application web locale. Le tableau publié confirmait les 5 Go de stockage de base permanent, le stockage par parrainage, les quotas de transfert et de simultanéité par identifiant, les nombres de clés API et de webhooks, les quotas de téléchargement et de liens de partage actifs, les nombres d’espaces possédés et de membres, les 46 emplacements et les durées de conservation du forfait gratuit. Les prix des forfaits payants ont été omis volontairement : la page des tarifs en ligne fait référence. Correction ciblée des limites de protocole vérifiée dans le code source le 2026-10-22 dans apps/api/src/lib/usage/plan-limits.ts, apps/api/src/lib/usage/plan-limits.unit.test.ts, apps/api/src/pages/s3/[...path].ts, apps/api/src/pages/s3/[...path].byte-metering.unit.test.ts, apps/api/src/pages/webdav/[...path].ts, apps/api/src/pages/webdav/[...path].byte-metering.unit.test.ts, apps/api/src/lib/plans.ts et src/pages/fair-use.astro. Confirmation des exemptions WebDAV/S3/SFTP aux plafonds d’appels et de simultanéité des forfaits, maintien des contraintes explicites de clé/rôle et de trafic sortant quotidien, et examen visuel de la capture historique du tableau public. Le tableau publié le 2026-10-12 est conservé uniquement comme état daté de la politique. Ni le catalogue des forfaits en production ni le comportement réel des protocoles n’ont été interrogés. La date lastReviewed de l’article complet reste inchangée. Correction ciblée de la disponibilité des fonctionnalités vérifiée le 2026-10-26 dans le comparatif des tarifs, les droits de personnalisation visuelle, l’invitation familiale et les conditions d’accès au chat d’assistance. Correction de l’affirmation d’accès à toutes les fonctionnalités dans l’introduction et la FAQ, avec distinction entre partager un forfait familial payant et en rejoindre un avec le forfait gratuit. La disponibilité du chat en direct suit la politique publiée des forfaits payants et les conditions de déploiement, sans nouvelle interrogation d’un paramètre de production. Les états historiques de la politique et la date de révision de l’article complet restent inchangés.",
  "related": [
    "hc-create-account",
    "hc-create-link",
    "hc-create-workspace-region",
    "hc-api-key"
  ],
  "keywords": [
    "forfait gratuit",
    "5 Go de stockage",
    "utilisation raisonnable",
    "limite de transfert quotidienne",
    "limite de liens de partage",
    "limite d’espaces de travail",
    "limite de membres",
    "quota API",
    "durée de conservation"
  ],
  "sourceRevision": 3,
  "sourceHash": "18a5e212a3b30e76304723441a4678ba55e6bea559bbd0652f3306ceabeb5cb5"
}
---
Le forfait gratuit est permanent et inclut au départ 5 Go de stockage, sans carte bancaire, expiration ni compte à rebours. Le parrainage peut ajouter 5 Go par personne, pour cinq personnes au maximum, soit jusqu’à 25 Go supplémentaires selon la politique publiée actuelle.

Le forfait gratuit inclut les applications, l’API, WebDAV, S3, SFTP, les liens de partage et Vault, avec des quotas de transfert, de nombre d’objets, de taille d’équipe et de conservation de l’historique. Personnaliser l’identité visuelle d’un espace de travail ou partager votre stockage en famille exige un forfait payant. Vous pouvez rejoindre le forfait familial d’un tiers avec le forfait gratuit. La [page des tarifs](https://dosya.dev/pricing/) actuelle réserve le chat en direct aux forfaits payants et propose les demandes d’assistance à tous. Consultez la [page d’utilisation raisonnable](https://dosya.dev/fair-use/) en ligne avant de concevoir un processus automatisé ou à fort volume : les quotas peuvent changer après la révision de ce guide.

## Avant de commencer

- Vérifiez que l’espace de travail actif affiché dans l’application web est bien celui dont vous souhaitez consulter le stockage.
- Distinguez **Stockage utilisé** de **data transferred**. Un fichier de 2 Go stocké une fois utilise environ 2 Go de stockage. Le télécharger ou le transférer ensuite peut consommer un quota de transfert quotidien sans créer une autre copie stockée.
- Distinguez l’utilisation directe de l’application de celle d’un identifiant. Les quotas d’octets par identifiant et les quotas du compte pour les liens de partage publics ont des compteurs distincts. Le code actuel de WebDAV, S3 et SFTP exempte les appels et transferts simultanés des plafonds du forfait. Les limites explicites de clé ou de rôle restent applicables.
- Consultez la [page des tarifs](https://dosya.dev/pricing/) en ligne pour connaître les capacités et prix actuels des forfaits payants.

## Étapes : identifier le quota applicable

1. Ouvrez l’application web et lisez le nom de l’espace de travail actif en haut de la barre latérale.
2. Consultez son indicateur de stockage en bas de la barre latérale pour connaître la capacité utilisée et disponible.
3. Identifiez l’action interrompue : transfert par API ou protocole, téléchargement par lien de partage, création d’une clé ou d’un lien, invitation dans un espace de travail ou accès à un historique ancien.
4. Repérez-la dans le tableau ci-dessous. Vérifiez si le quota se réinitialise, se libère à l’expiration ou à la suppression d’un élément, ou exige un autre forfait.
5. Lisez le message de dosya avant de réessayer. Un quota quotidien se réinitialise à la fin de sa période. Un plafond d’objets exige généralement de supprimer un ancien objet ou d’attendre son expiration.

<figure class="help-screenshot">
  <a href="/screenshots/web-app-navigation-2026-10-12.webp"><img src="/screenshots/web-app-navigation-2026-10-12.webp" alt="Tableau de bord web dosya avec l’espace de travail actif et son indicateur de stockage en bas de la barre latérale." width="1160" height="900" loading="lazy" decoding="async" /></a>
  <figcaption>Vérifiez le nom de l’espace de travail au-dessus de la barre latérale et son indicateur de stockage près du coin inférieur gauche. Le stockage affiché concerne l’espace de travail actif. <a href="/screenshots/web-app-navigation-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption>
</figure>

## Quotas gratuits publiés : état à la date de vérification

Ces valeurs de la politique publique ont été vérifiées le 12/10/2026. Cet état daté ne garantit pas que toutes les anciennes limites de transfert restent appliquées à l’identique. Avant d’analyser un refus de protocole, lisez ci-dessous les différences de mise en œuvre :

| Domaine | Quota gratuit | Libération ou réinitialisation |
| --- | --- | --- |
| Stockage de base | 5 Go permanents | Supprimez les données inutiles, videz la corbeille si nécessaire, ajoutez du stockage par parrainage ou changez de forfait. |
| Stockage par parrainage | 5 Go par personne, 5 personnes maximum | Capacité régie par le programme de parrainage. Consultez son état sur l’écran de parrainage du compte. |
| API, WebDAV et S3 par identifiant : état publié | Tableau public vérifié : 60 requêtes/minute, 5 Go/jour, 2 transferts simultanés | Les exemptions d’appels/simultanéité ci-dessous remplacent cet ancien résumé. Les plafonds d’octets suivent le catalogue actif des forfaits. |
| Clés API | 3 | Supprimez une clé inutilisée avant d’en créer une autre. |
| Points de terminaison webhook | 3 au total | Supprimez un point inutilisé avant d’en créer un autre. |
| Téléchargements par lien de partage | 10 Go/jour/compte | Réinitialisation quotidienne. Quota épuisé : page d’indisponibilité temporaire pour les visiteurs. |
| Liens de partage actifs | 5 à la fois, jusqu’à 7 jours chacun | Révoquez un lien inutilisé ou attendez son expiration. |
| Espaces de travail dont vous êtes propriétaire | 3 | Les espaces existants restent. Un espace appartenant à un tiers ne compte pas, sauf si vous en devenez propriétaire. |
| Membres par espace de travail | 5, vous compris | Retirez un membre inutile ou changez de forfait. Rejoindre l’espace d’un tiers ne compte pas dans le plafond des trois espaces possédés. |
| Emplacements de stockage | Les 46 emplacements publiés | Choisissez à la création de l’espace. Le forfait ne restreint pas le catalogue. |
| Historique des versions | 7 jours et les 10 dernières versions par défaut | Le nettoyage planifié supprime les anciennes versions, pas la version actuelle. La politique de l’espace peut modifier le plafond de versions. |
| Corbeille | 7 jours | Suppression définitive des fichiers supprimés après la durée de conservation. |
| Historique d’activité | 7 jours | Les activités plus anciennes sortent de la période visible. |

<figure class="help-screenshot">
  <a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp"><img src="/screenshots/free-plan-at-a-glance-2026-10-12.webp" alt="Tableau dosya des quotas gratuits et payants pour les transferts, les liens, les équipes et la conservation, selon l’utilisation raisonnable." width="704" height="657" loading="lazy" decoding="async" /></a>
  <figcaption>Cette capture du 12/10/2026, examinée lors de la vérification, conserve le tableau de la politique publiée. La ligne indiquant 60 requêtes et deux transferts est un état historique de la politique, pas la preuve que ces plafonds de forfait s’appliquent aux requêtes WebDAV ou S3 actuelles. Lisez la note de mise en œuvre ci-dessous. <a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption>
</figure>

## Application actuelle des limites de protocole

Le code source vérifié le 22/10/2026 distingue WebDAV, S3 et SFTP des requêtes REST classiques : les plafonds du forfait ne limitent ni le nombre de requêtes ni les transferts simultanés de ces protocoles. Les limites explicites de requêtes ou de simultanéité par clé ou rôle restent applicables, tout comme les plafonds quotidiens de trafic sortant du forfait. La passerelle applique séparément sa propre limitation contre les abus. Le plafond d’octets provient du catalogue actif des forfaits. Une valeur de repli statique ne prouve pas le quota actuellement configuré en production.

Analysez donc chaque refus S3 ou WebDAV actuel selon son motif. Les 60 requêtes par minute et deux transferts simultanés de l’ancien tableau public ne suffisent pas à l’expliquer. Fiez-vous au message propre à la clé, au rôle ou à la limitation, ainsi qu’à Retry-After s’il est fourni.

## Que se passe-t-il lorsqu’un quota est atteint ?

Les quotas de transfert pour utilisation raisonnable suspendent les nouvelles opérations au lieu de ralentir chaque transfert. Les requêtes excédentaires sont refusées jusqu’à la réinitialisation de la période. Un lien de partage peut afficher une page d’indisponibilité temporaire. Tout transfert en cours peut se terminer. Atteindre un quota ne supprime aucun fichier et ne révoque pas l’identifiant.

Les plafonds du nombre d’éléments fonctionnent autrement. Avec trois clés API, les clés existantes fonctionnent encore, mais vous devez en supprimer une ou changer de forfait pour en créer une autre. Avec cinq liens gratuits actifs, les liens restent actifs. Révoquez-en un ou attendez son expiration avant d’en créer un autre.

La conservation relève d’un nettoyage planifié, pas d’un compteur d’usage. Avec le forfait gratuit, une version dépassant la durée de conservation peut être supprimée automatiquement. La corbeille est vidée définitivement selon son calendrier et les anciennes activités sortent de l’historique visible. Le nettoyage des versions préserve la version actuelle d’un fichier non supprimé.

## Pas de frais de trafic sortant, mais des transferts gratuits limités

dosya n’ajoute pas de frais de trafic sortant par gigaoctet à votre facture. Le forfait gratuit conserve des quotas quotidiens documentés d’utilisation raisonnable pour les identifiants API ou de protocole et les téléchargements par lien public. Quota atteint, les opérations sont suspendues jusqu’à sa réinitialisation, sans frais de transfert imprévus.

Les forfaits payants n’affichent actuellement aucun quota par défaut pour l’API, WebDAV et S3, ni pour les téléchargements par lien de partage. Les limites générales contre les abus et pour la sécurité restent possibles sur tous les forfaits. Consultez la référence développeur pour vos transferts par protocole et l’assistance avant d’utiliser un compte de stockage personnel pour la distribution publique.

## Résultat attendu

Vous savez si le comportement vient de la capacité de stockage, d’un quota de transfert sur une période, d’un nombre d’objets ou d’une durée de conservation. Vous savez où consulter le stockage de l’espace actif et s’il faut attendre une réinitialisation, supprimer un élément inutilisé, restaurer un élément encore conservé ou consulter les forfaits payants actuels.

## Limites et date de révision

Ce guide conserve la politique publique vérifiée le 12/10/2026 et ajoute une vérification ciblée du code datée du 22/10/2026. La [page d’utilisation raisonnable](https://dosya.dev/fair-use/) et la [page des tarifs](https://dosya.dev/pricing/) décrivent la politique publique. Le code actuel des protocoles distingue les plafonds du forfait des limites d’accès explicites. Les quotas d’octets effectivement appliqués, le moment de réinitialisation et le compteur concerné proviennent du catalogue de forfaits chargé et de la réponse du produit. Cet examen du code source n’a pas interrogé de catalogue en production. Ne supposez pas que créer un autre identifiant modifie le quota de partage du compte.

## Dépannage

**Une importation signale un stockage insuffisant.** Vérifiez l’espace actif et son indicateur dans la barre latérale. Supprimez les données inutiles, examinez la corbeille et les versions stockées, ou ajoutez de la capacité. Changer d’espace change la capacité affichée.

**Un client API, WebDAV ou S3 reçoit une réponse signalant une limite de fréquence des requêtes.** Arrêtez les tentatives automatiques rapprochées et lisez le refus exact. WebDAV, S3 et SFTP sont exempts des plafonds de requêtes et de simultanéité du forfait. Les limites explicites de clé/rôle, de trafic sortant quotidien et les limitations indépendantes contre les abus restent applicables. REST peut aussi subir les plafonds du forfait chargés pour cette interface. Respectez Retry-After s’il est fourni. Réduisez les transferts parallèles en cas de refus explicite de simultanéité. Attendez la réinitialisation du quota d’octets concerné : un code 429 ne désigne pas nécessairement la limite gratuite de 60 requêtes.

**Un lien public affiche une page d’indisponibilité temporaire.** Le compte a peut-être épuisé ses 10 Go quotidiens de partage gratuit. Le lien et le fichier source restent intacts. Les visiteurs peuvent revenir après la réinitialisation quotidienne.

**dosya refuse de créer un autre lien de partage.** Le forfait gratuit permet cinq liens actifs à la fois. Révoquez un lien inutilisé ou attendez son expiration. Un lien gratuit peut durer jusqu’à sept jours.

**dosya refuse de créer un espace de travail ou d’inviter un membre de plus.** Le forfait gratuit permet actuellement de posséder trois espaces, avec cinq membres chacun, propriétaire compris. Atteindre un plafond ne supprime ni les espaces ni les membres existants.

**Une ancienne version, un fichier supprimé ou une activité manque.** Vérifiez la durée de conservation applicable au forfait gratuit : sept jours. Restaurez les éléments à temps : changer de forfait après le nettoyage ne permet pas de récupérer l’historique expiré.

## Questions fréquentes

### Le forfait gratuit expire-t-il ?

Non. Le forfait gratuit publié est permanent, inclut au départ 5 Go et ne nécessite pas de carte bancaire.

### Des fonctionnalités sont-elles désactivées avec le forfait gratuit ?

Certaines fonctions exigent un forfait payant : personnaliser l’identité visuelle d’un espace ou partager votre stockage en famille. Le forfait gratuit permet de rejoindre le forfait familial d’un tiers. La page des tarifs actuelle réserve le chat en direct aux forfaits payants. Les demandes d’assistance restent accessibles avec le forfait gratuit. Le forfait gratuit a des quotas plus bas et une conservation plus courte. Consultez le [comparatif actuel des forfaits](https://dosya.dev/pricing/) avant de choisir.

### dosya me facturera-t-il si je transfère trop de données ?

Aucuns frais de trafic sortant par gigaoctet. Le quota gratuit concerné suspend les requêtes ou téléchargements jusqu’à sa réinitialisation.

### Rejoindre l’espace d’un tiers compte-t-il dans mes trois espaces possédés ?

Non. Le plafond vise les espaces de travail dont vous êtes propriétaire.

## Guides associés

- [Créer un compte et vérifier votre adresse e-mail](/account/create-and-verify-account)
- [Créer un lien de partage](/sharing/create-link)
- [Créer un espace de travail et choisir son emplacement de stockage](/workspaces/create-and-choose-region)
- [Créer et protéger une clé API](/developers/api-key)
