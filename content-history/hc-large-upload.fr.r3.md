---
{
  "articleId": "hc-large-upload",
  "locale": "fr",
  "revision": 3,
  "title": "Importer de gros fichiers dans la limite du stockage disponible",
  "summary": "Vérifiez le stockage et les limites de l’espace de travail, gardez l’importation active jusqu’au bout et contrôlez le fichier avant de supprimer l’original.",
  "category": "uploading",
  "articleSlug": "large-files",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "Sources examinées le 2026-10-14 : apps/web/src/pages/uploads.tsx, apps/web/src/components/uploads/upload-dock.tsx, apps/web/src/lib/upload-runner.ts, apps/web/src/lib/upload-limits.ts, apps/api/src/pages/api/upload/init.ts, apps/api/src/lib/upload/body-pipeline.ts, apps/api/src/lib/upload/init-gates.ts, apps/api/src/lib/upload/extension-policy.ts et leurs tests ciblés. Les captures contrôlées utilisent des données locales fictives, aucun fichier de production n’a été transféré. Contrôle ciblé des sources le 2026-10-23 : apps/api/src/lib/upload/body-pipeline.ts définit MULTIPART_THRESHOLD à 50 × 1024 × 1024 et PART_SIZE à 10 × 1024 × 1024 octets. Unités explicatives corrigées en 50 Mio et 10 Mio. Le navigateur garde quatre parties simultanées par fichier. Aucun transfert en production effectué. Contrôle des sources le 2026-11-22 : apps/api/src/lib/upload/part-size.ts fixe les parties à 10 Mio jusqu’à 10 000 parties, puis les agrandit par Mio entiers jusqu’à 32 Mio au maximum, si bien qu’un fichier peut atteindre au plus 10 000 × 32 Mio = 312,5 Gio ; apps/api/src/pages/api/upload/init.ts refuse un fichier plus gros avec HTTP 413. Le plafond de 10 000 parties est la limite multipart documentée du système de stockage.",
  "related": [
    "hc-upload-files",
    "hc-upload-states",
    "hc-failed-upload",
    "hc-free-plan"
  ],
  "keywords": [
    "importation de gros fichiers",
    "taille maximale des fichiers",
    "stockage restant",
    "limite d’importation de l’espace de travail",
    "importation multipart",
    "importation avec reprise",
    "quota de stockage"
  ],
  "sourceRevision": 5,
  "sourceHash": "06716753243d837e30f5982f697f95ee087eb34ffdfa873a9dedbe54800d34d9"
}
---
dosya ne fixe pas de taille maximale par fichier selon le forfait : les comptes gratuits et payants peuvent importer des fichiers de même taille. Un fichier peut atteindre **312,5 Gio** (environ 335 Go) dans l’application web. WebDAV est différent : une importation WebDAV s’arrête à environ 100 Mo, comme l’explique le [guide de transfert WebDAV](/integrations/webdav-transfer-files). En deçà, la limite réelle est la plus stricte des règles applicables : stockage restant du compte propriétaire, capacité restante de l’espace de travail, **Taille maximale d’un fichier à importer**, **Stockage par membre** ou limite propre à l’identifiant. Les règles de type de fichier et de rôle peuvent refuser un fichier même si sa taille convient.

Dans l’application web, un fichier de plus de **50 Mio** utilise une session multipart avec reprise. Il est divisé en parties de **10 Mio** et le navigateur en envoie jusqu’à **quatre simultanément pour ce fichier**. Les fichiers plus petits sont envoyés en une seule requête et repartent de zéro après un rechargement de la page. Gardez l’original intact et disponible jusqu’à la fin de la vérification.

## Avant de commencer

- Connectez-vous à [l’application dosya](https://app.dosya.dev), choisissez l’espace de travail de destination et vérifiez que vous avez le droit d’y importer.
- Vérifiez la jauge de stockage en bas de la barre latérale. Elle concerne l’espace actif : changer d’espace change la capacité affichée.
- Demandez à un propriétaire ou admin si **Paramètres → Plafonds** impose une taille maximale, un stockage par membre ou total, ou une restriction de type.
- Prévoyez une marge au-delà de la taille du fichier source. L’indication de limite est mise en cache jusqu’à **60 secondes**. Un autre onglet ou membre peut consommer du stockage avant la vérification par le serveur.
- Gardez l’onglet actif, l’appareil éveillé et la source en place jusqu’à **Terminé**.

## Étapes : vérifiez la capacité et les limites de l’espace de travail

1. **Choisissez le bon espace de travail.** Lisez son nom en haut de la barre latérale.
2. **Vérifiez le stockage libre.** Lisez la jauge près du bas de la barre latérale. Comparez la capacité libre à la taille du fichier source indiquée par votre système.
3. **Vérifiez les règles de l’espace de travail.** Si votre rôle vous permet de modifier ces réglages, ouvrez **Paramètres → Plafonds**. Examinez **Taille maximale d’un fichier à importer**, **Stockage par membre**, **Plafond total de stockage de l’espace de travail**, **Nombre maximal d’importations simultanées**, **Types de fichiers autorisés** et **Types de fichiers bloqués**. Sinon, demandez à un administrateur de lire les valeurs.
4. **Appliquez la limite la plus stricte.** Le stockage restant du forfait ne contourne pas une limite inférieure de taille ou de stockage par membre. Un fichier peut tenir dans le forfait et être refusé par les règles de l’espace.
5. **Choisissez un échantillon sûr pour tester.** Utilisez un fichier non confidentiel assez gros pour tester le processus, mais assez petit pour garder une marge confortable.

<figure class="help-screenshot">
  <a href="/screenshots/large-upload-hard-limits-2026-10-12.webp"><img src="/screenshots/large-upload-hard-limits-2026-10-12.webp" alt="Plafonds de l’espace de travail dosya : taille maximale de fichier, stockage par membre et total, importations simultanées et règles de type." width="704" height="529" loading="lazy" decoding="async" /></a>
  <figcaption>Un espace de travail peut imposer des limites inférieures à la capacité libre du forfait. Examinez chaque champ applicable avant de considérer la jauge de stockage comme seule contrainte. Les valeurs sont des données locales fictives. <a href="/screenshots/large-upload-hard-limits-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption>
</figure>

## Étapes : importez le gros fichier et suivez sa progression

1. Ouvrez **Importations** et choisissez **Options d’importation → Dossier**. Confirmez la destination avant d’ajouter le fichier.
2. Sélectionnez **Choisir des fichiers**, choisissez l’original et confirmez. Il faut les droits **Accéder aux importations** et **Importer des fichiers**. Si un avis de droit remplace la zone de dépôt, un gestionnaire des rôles doit accorder le droit manquant.
3. Repérez le fichier dans **File d’importation** ou la liste en bas à droite. Un transfert actif affiche le pourcentage et les octets transférés. **Dans la file d’attente** signifie que le fichier attend une place : si un autre fichier passe avant lui, ce n’est pas un échec.
4. Gardez l’onglet ouvert et l’appareil éveillé. Vous pouvez naviguer dans l’application web dosya pendant que les importations de la liste globale continuent. Fermer ou recharger peut interrompre l’accès du navigateur à la source.
5. Si la connexion est instable, réduisez **Options d’importation → Importations simultanées**. Le navigateur propose **1–5** et retient la plus petite valeur entre votre choix et le paramètre **Nombre maximal d’importations simultanées** de l’espace de travail. Si un second onglet occupe toutes les places serveur, dosya attend trois secondes et réessaie jusqu’à cinq fois avant d’afficher une erreur.
6. Attendez **Terminé**. Une progression proche de 100 % ne suffit pas : le service doit encore terminer et enregistrer le fichier.

<figure class="help-screenshot">
  <a href="/screenshots/upload-transfer-states-2026-10-12.webp"><img src="/screenshots/upload-transfer-states-2026-10-12.webp" alt="Page d’importation dosya : grosse archive en cours et exemples d’états Dans la file d’attente, Terminé, Erreur, Interrompu et Annulé." width="1160" height="900" loading="lazy" decoding="async" /></a>
  <figcaption>L’archive active affiche le pourcentage et la progression en octets. L’état Dans la file d’attente indique que le fichier attend une place ; Interrompu propose une reprise avec la source originale. Noms et états sont des exemples locaux contrôlés. <a href="/screenshots/upload-transfer-states-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption>
</figure>

## Étapes : vérifiez le fichier terminé

1. Confirmez **Terminé** sur la ligne exacte.
2. Choisissez **Voir le fichier** ou **Aller à l’emplacement** sur la ligne terminée.
3. Dans **Fichiers**, vérifiez l’espace de travail, le dossier, le nom et la taille affichée. Pour des données importantes, téléchargez ou ouvrez le fichier terminé et comparez une somme de contrôle ou utilisez la vérification de votre application, si elle existe.
4. Gardez l’original tant que cette vérification n’a pas réussi. Effacer une ligne terminée retire seulement l’historique de transfert affiché, sans valider ni supprimer le fichier stocké.

<figure class="help-screenshot">
  <a href="/screenshots/upload-completed-2026-10-10.webp"><img src="/screenshots/upload-completed-2026-10-10.webp" alt="File d’importation dosya : échantillon terminé avec Terminé, Voir le fichier et Aller à l’emplacement." width="1160" height="460" loading="lazy" decoding="async" /></a>
  <figcaption><strong>Terminé</strong> confirme que dosya a fini le transfert. Utilisez <strong>Voir le fichier</strong> ou <strong>Aller à l’emplacement</strong> pour examiner le résultat stocké avant de retirer l’original. <a href="/screenshots/upload-completed-2026-10-10.webp">Ouvrir la capture en taille réelle</a>.</figcaption>
</figure>

## Résultat attendu

L’importation atteint **Terminé** et la destination contient le fichier attendu, avec le bon nom et la bonne taille. Vous pouvez l’ouvrir ou le télécharger. Si vous contrôlez l’intégrité séparément, le résultat correspond à l’original.

Si le fichier n’atteint pas Terminé, gardez l’original et examinez l’état affiché. Ne concluez pas que le transfert est terminé sur la seule base du temps écoulé, d’une barre apparemment pleine ou d’une ligne disparue.

## Limites et possibilités de reprise

- Un fichier peut peser au maximum **312,5 Gio** avec tous les forfaits. Un fichier plus gros est refusé avant le début du transfert avec `File is too large. The maximum size for a single file is 312.5 GiB.`
- En dessous, le maximum effectif est la contrainte pertinente la plus stricte : stockage disponible, taille maximale par fichier de l’espace de travail, stockage par membre, stockage total de l’espace de travail, règles de type de fichier et droit d’importation.
- Une session multipart conserve les parties confirmées par le serveur. La reprise demande au serveur quels numéros de partie sont arrivés et envoie ceux qui manquent. Une importation en une seule requête ne peut pas réutiliser d’octets partiels.
- Après un rechargement, le navigateur ne détient plus l’objet du fichier original. Une ligne **Interrompu** peut vous demander de le sélectionner à nouveau. dosya vérifie son nom et sa taille, ce qui ne garantit pas l’intégrité du contenu.
- Seules les **50** dernières lignes de transfert sont conservées dans ce navigateur. Considérez la destination dans **Fichiers**, et non l’historique de la file, comme la trace durable d’une importation terminée.
- Le stockage du navigateur peut être effacé, les sessions peuvent expirer et les règles de l’espace de travail changer. La reprise des transferts ne garantit donc pas une récupération indéfinie.
- Le stockage et les quotas de transfert du forfait gratuit sont distincts. Consultez les [quotas du forfait gratuit](/account/free-plan-allowances) et la politique publique actuelle avant de prévoir un usage automatisé intensif.

## Dépannage

**Le fichier est plus petit que le stockage libre, mais refusé.** Comparez l’erreur affichée sur la ligne à ces messages exacts : `File exceeds the N GB size limit for this workspace`, `You've reached your N GB per-member storage limit` ou `File type .ext is not allowed in this workspace`. Le stockage affiché dans la barre latérale ne contourne aucune de ces restrictions.

**Le fichier reste longtemps Dans la file d’attente.** Vérifiez les autres lignes actives et **Importations simultanées**. Si la ligne finit par `You have N uploads in progress. Wait for them to finish before starting more.`, laissez une autre session se terminer au lieu d’ajouter le fichier encore et encore.

**Le transfert affiche Erreur.** Lisez le message exact avant de réessayer. Rétablissez la connexion ou résolvez le problème signalé (stockage, droit, destination ou type de fichier). Cliquer sans cesse sur Réessayer ne retire pas une restriction de l’espace de travail.

**Le transfert affiche Interrompu après rechargement.** Développez la liste en bas à droite, sélectionnez **Reprendre** et choisissez l’original intact. Consultez [Résoudre l’échec d’une importation](/troubleshooting/failed-upload) pour toute la procédure de reprise.

**Le transfert a atteint 100 % sans afficher Terminé.** Gardez l’onglet actif pendant que dosya finalise le fichier. Si l’état passe à Erreur ou Interrompu, suivez les consignes correspondantes. Vérifiez dans Fichiers avant de relancer une copie.

**L’espace de travail est presque plein.** Vérifiez les versions, la corbeille et vos obligations de conservation avant de supprimer les données inutiles, ou ajoutez de la capacité. Confirmez l’espace actif avant toute suppression.

## Questions fréquentes

### Quelle est la taille maximale d’un fichier ?

Un fichier peut atteindre **312,5 Gio** (environ 335 Go), et la limite est la même avec les forfaits gratuit et payants. Dans cette limite, le maximum pratique est le stockage disponible pour ce fichier, sauf si l’espace de travail fixe un maximum inférieur ou applique une autre règle.

### Un propriétaire d’espace de travail peut-il réduire le maximum ?

Oui. Un propriétaire ou un admin règle **Taille maximale d’un fichier à importer** dans Plafonds, avec le stockage par membre et total, les importations simultanées et les types de fichiers.

### Puis-je naviguer dans l’application pendant une grosse importation ?

Oui. Vous pouvez naviguer dans l’application web pendant que les importations de la liste globale continuent. Gardez l’onglet ouvert : le fermer ou le recharger peut couper l’accès du navigateur au fichier source.

Pour comparer la somme de contrôle d’un fichier avant et après l’importation, utilisez le calcul gratuit de somme de contrôle présenté dans les [outils gratuits de dosya pour navigateur](/files/free-browser-tools).

## Guides associés

- [Importer des fichiers et des dossiers](/uploading/files-and-folders)
- [Comprendre la progression et les états d’importation](/uploading/progress-and-states)
- [Résoudre l’échec d’une importation](/troubleshooting/failed-upload)
- [Quotas du forfait gratuit](/account/free-plan-allowances)
- [Pourquoi les grosses importations échouent](https://dosya.dev/blog/why-large-uploads-fail)
