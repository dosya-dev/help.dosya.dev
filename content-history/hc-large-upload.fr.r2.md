---
{
  "articleId": "hc-large-upload",
  "locale": "fr",
  "revision": 2,
  "title": "Importez de gros fichiers avec le stockage disponible",
  "summary": "Vérifiez le stockage et les limites de l’espace de travail, gardez le gros transfert actif et vérifiez le fichier terminé avant de retirer l’original.",
  "category": "uploading",
  "articleSlug": "large-files",
  "status": "published",
  "lastReviewed": "2026-11-22",
  "verification": "Sources examinées le 2026-10-14 : apps/web/src/pages/uploads.tsx, apps/web/src/components/uploads/upload-dock.tsx, apps/web/src/lib/upload-runner.ts, apps/web/src/lib/upload-limits.ts, apps/api/src/pages/api/upload/init.ts, apps/api/src/lib/upload/body-pipeline.ts, apps/api/src/lib/upload/init-gates.ts, apps/api/src/lib/upload/extension-policy.ts et tests ciblés. Captures contrôlées avec données locales fictives, aucun fichier de production transféré. Contrôle ciblé des sources le 2026-10-23 : apps/api/src/lib/upload/body-pipeline.ts définit MULTIPART_THRESHOLD à 50 × 1024 × 1024 et PART_SIZE à 10 × 1024 × 1024 octets. Unités explicatives corrigées en 50 Mio et 10 Mio. Le navigateur garde quatre parties simultanées par fichier. Aucun transfert en production effectué. Sources vérifiées le 2026-11-22 : apps/api/src/lib/upload/part-size.ts utilise des parties de 10 Mio, jusqu’à 10 000 parties, puis augmente leur taille par Mio entiers jusqu’à 32 Mio au plus. Un fichier peut donc atteindre au plus 10 000 × 32 Mio = 312,5 Gio. apps/api/src/pages/api/upload/init.ts rejette tout fichier plus volumineux avec une erreur HTTP 413. Le plafond de 10 000 parties est la limite multipart documentée du stockage sous-jacent.",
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
  "sourceRevision": 4,
  "sourceHash": "61cbb72813d71747bd7da2bf7aaa260df5bab58f47d6415d83d16d8087fb2129"
}
---
La taille maximale d’un fichier ne dépend pas du forfait dosya : les comptes gratuits et payants peuvent importer des fichiers aussi volumineux. Un fichier peut atteindre **312,5 Gio** (environ 335 Go). En dessous de cette taille, la limite réelle est la plus basse de celles qui s’appliquent : stockage restant du propriétaire, capacité restante de l’espace de travail, **Taille maximale d’un fichier à importer**, **Stockage par membre** ou limite propre à l’identifiant. Les règles de type et de rôle peuvent refuser un fichier même si sa taille convient.

Dans l’application web, un fichier de plus de **50 Mio** utilise une session multipart avec reprise. Il est divisé en parties de **10 Mio** et le navigateur en envoie jusqu’à **quatre simultanément pour ce fichier**. Les plus petits utilisent une seule requête et repartent de zéro après rechargement. Gardez l’original intact et disponible jusqu’à la fin de la vérification.

## Avant de commencer

- Connectez-vous à [l’application dosya](https://app.dosya.dev), choisissez l’espace de travail de destination et confirmez votre droit d’y importer.
- Vérifiez la jauge de stockage en bas de la barre latérale. Elle concerne l’espace actif : changer d’espace change la capacité affichée.
- Demandez à un propriétaire ou admin si **Paramètres → Plafonds** impose une taille maximale, un stockage par membre ou total, ou une restriction de type.
- Gardez une marge au-delà de la taille source affichée. L’indication de limite reste en cache jusqu’à **60 secondes**. Un autre onglet ou membre peut consommer du stockage avant la mesure serveur.
- Gardez l’onglet actif, l’appareil éveillé et la source en place jusqu’à **Terminé**.

## Étapes : vérifiez capacité et limites de l’espace de travail

1. **Choisissez le bon espace de travail.** Lisez son nom en haut de la barre latérale.
2. **Vérifiez le stockage libre.** Lisez la jauge près du bas de la barre latérale. Comparez la capacité libre à la taille source indiquée par le système.
3. **Vérifiez les règles de l’espace de travail.** Si votre rôle autorise le changement concerné, ouvrez **Paramètres → Plafonds**. Examinez **Taille maximale d’un fichier à importer**, **Stockage par membre**, **Plafond total de stockage de l’espace de travail**, **Nombre maximal d’importations simultanées**, **Types de fichiers autorisés** et **Types de fichiers bloqués**. Sinon, demandez à un administrateur de lire les valeurs.
4. **Appliquez la limite la plus stricte.** Le stockage restant du forfait ne contourne pas une limite inférieure de taille ou de stockage par membre. Un fichier peut tenir dans le forfait et être refusé par les règles de l’espace.
5. **Choisissez un échantillon sûr pour tester.** Utilisez un fichier non confidentiel assez gros pour tester le processus, mais assez petit pour garder une marge confortable.

<figure class="help-screenshot">
  <a href="/screenshots/large-upload-hard-limits-2026-10-12.webp"><img src="/screenshots/large-upload-hard-limits-2026-10-12.webp" alt="Plafonds de l’espace de travail dosya : taille maximale de fichier, stockage par membre et total, importations simultanées et règles de type." width="704" height="529" loading="lazy" decoding="async" /></a>
  <figcaption>Un espace de travail peut imposer des limites inférieures à la capacité libre du forfait. Examinez chaque champ applicable avant de considérer la jauge de stockage comme seule contrainte. Les valeurs sont des données locales fictives. <a href="/screenshots/large-upload-hard-limits-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption>
</figure>

## Étapes : importez et suivez le gros fichier

1. Ouvrez **Importations** et choisissez **Options d’importation → Dossier**. Confirmez la destination avant d’ajouter le fichier.
2. Sélectionnez **Choisir des fichiers**, choisissez l’original et confirmez. Il faut les droits **Accéder aux importations** et **Importer des fichiers**. Si un avis de droit remplace la zone de dépôt, un gestionnaire des rôles doit accorder le droit manquant.
3. Repérez le fichier dans **File d’importation** ou la liste en bas à droite. Un transfert actif montre pourcentage et octets transférés. **Dans la file d’attente** attend une place : un autre fichier passant d’abord ne signifie pas un échec.
4. Gardez l’onglet ouvert et l’appareil éveillé. Vous pouvez naviguer dans l’application web dosya pendant que les importations de la liste globale continuent. Fermer ou recharger peut interrompre l’accès du navigateur à la source.
5. Si la connexion est instable, réduisez **Options d’importation → Importations simultanées**. Le navigateur propose **1–5** et retient la plus petite valeur entre votre choix et le paramètre **Nombre maximal d’importations simultanées** de l’espace de travail. Si un second onglet occupe toutes les places serveur, dosya attend trois secondes et retente la ligne jusqu’à cinq fois avant de laisser une erreur.
6. Attendez **Terminé**. Une progression proche de 100 % ne suffit pas : le service doit encore terminer et enregistrer le fichier.

<figure class="help-screenshot">
  <a href="/screenshots/upload-transfer-states-2026-10-12.webp"><img src="/screenshots/upload-transfer-states-2026-10-12.webp" alt="Page d’importation dosya : grosse archive en cours et exemples aux états Dans la file d’attente, Terminé, Erreur, Interrompu et Annulé." width="1160" height="900" loading="lazy" decoding="async" /></a>
  <figcaption>L’archive active affiche le pourcentage et la progression en octets. L’état Dans la file d’attente indique que le fichier attend une place ; Interrompu propose une reprise avec la source originale. Noms et états sont des exemples locaux contrôlés. <a href="/screenshots/upload-transfer-states-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption>
</figure>

## Étapes : vérifiez le fichier terminé

1. Confirmez **Terminé** sur la ligne exacte.
2. Choisissez **Voir le fichier** ou **Aller à l’emplacement** sur la ligne terminée.
3. Dans **Fichiers**, vérifiez espace de travail, dossier, nom et taille affichée. Pour des données importantes, téléchargez ou ouvrez le fichier terminé et utilisez votre propre somme de contrôle ou vérification applicative si disponible.
4. Gardez l’original jusqu’à réussite de cette vérification. Effacer une ligne terminée retire seulement l’historique de transfert affiché, sans valider ni supprimer le fichier stocké.

<figure class="help-screenshot">
  <a href="/screenshots/upload-completed-2026-10-10.webp"><img src="/screenshots/upload-completed-2026-10-10.webp" alt="File d’importation dosya : échantillon terminé avec Terminé, Voir le fichier et Aller à l’emplacement." width="1160" height="460" loading="lazy" decoding="async" /></a>
  <figcaption><strong>Terminé</strong> confirme que dosya a fini le transfert. Utilisez <strong>Voir le fichier</strong> ou <strong>Aller à l’emplacement</strong> pour examiner le résultat stocké avant de retirer l’original. <a href="/screenshots/upload-completed-2026-10-10.webp">Ouvrir la capture en taille réelle</a>.</figcaption>
</figure>

## Résultat attendu

L’importation atteint **Terminé** et la destination contient le fichier attendu, avec les bons nom et taille. Vous pouvez l’ouvrir ou le télécharger. Toute vérification indépendante d’intégrité utilisée confirme la correspondance avec l’original.

Si le fichier n’atteint pas Terminé, gardez l’original et examinez l’état affiché. Ne concluez pas que le transfert est terminé sur la seule base du temps écoulé, d’une barre apparemment pleine ou d’une ligne disparue.

## Limites et possibilités de reprise

- Un fichier ne peut pas dépasser **312,5 Gio**, quel que soit le forfait. Un fichier plus volumineux est refusé avant le début du transfert avec le message `File is too large. The maximum size for a single file is 312.5 GiB.`
- En dessous de cette taille, la limite réelle est la plus stricte de celles qui s’appliquent : stockage libre, taille maximale, stockage par membre, stockage total de l’espace de travail, règles de type et droit d’importation.
- Une session multipart conserve les parties confirmées par le serveur. Reprendre lui demande leurs numéros et envoie les manquantes. Une requête unique ne peut pas réutiliser d’octets partiels.
- Après rechargement, le navigateur n’a plus l’objet du fichier original. Une ligne **Interrompu** peut demander de le resélectionner. dosya vérifie nom et taille, sans garantir l’intégrité du contenu.
- Seules les **50** dernières lignes sont conservées dans ce navigateur. La destination dans **Fichiers**, pas l’historique de file, est la trace durable de l’importation terminée.
- Le stockage du navigateur peut être effacé, les sessions expirer et les règles changer. La reprise ne garantit pas une récupération indéfinie.
- Stockage et quotas de transfert du forfait gratuit sont distincts. Consultez les [quotas du forfait gratuit](/account/free-plan-allowances) et la politique publique actuelle avant une automatisation soutenue.

## Dépannage

**Le fichier est plus petit que le stockage libre, mais refusé.** Comparez l’erreur de la ligne aux messages exacts : `Le fichier dépasse la taille maximale de N Go pour cet espace de travail.`, `You've reached your N GB per-member storage limit` ou `L’extension .ext n’est pas autorisée dans cet espace de travail.` Le stockage affiché dans la barre latérale ne contourne aucune de ces restrictions.

**Le fichier reste longtemps Dans la file d’attente.** Vérifiez les autres lignes actives et **Importations simultanées**. Si la ligne finit par `You have N uploads in progress. Wait for them to finish before starting more.`, laissez une autre session se terminer au lieu de rajouter la source sans cesse.

**Le transfert affiche Erreur.** Lisez le message exact avant de réessayer. Rétablissez la connexion ou résolvez le problème indiqué de stockage, droit, destination ou type. Cliquer sans cesse sur Réessayer ne retire pas une restriction de l’espace de travail.

**Le transfert affiche Interrompu après rechargement.** Développez la liste en bas à droite, sélectionnez **Reprendre** et choisissez l’original intact. Consultez [Dépannez une importation en échec](/troubleshooting/failed-upload) pour toute la procédure de reprise.

**Le transfert a atteint 100 % sans afficher Terminé.** Gardez l’onglet actif pendant la finalisation dosya. S’il passe à Erreur ou Interrompu, suivez cet état. Vérifiez Fichiers avant de lancer une autre copie.

**L’espace de travail est presque plein.** Vérifiez versions, corbeille et obligations de conservation avant de retirer les données inutiles, ou ajoutez de la capacité. Confirmez l’espace actif avant toute suppression.

## Questions fréquentes

### Quelle est la taille maximale d’un fichier ?

Un fichier peut atteindre **312,5 Gio** (environ 335 Go), quel que soit le forfait, gratuit ou payant. En dessous de cette taille, la limite réelle est l’espace de stockage disponible pour ce fichier, sauf si l’espace de travail impose une taille maximale plus basse ou une autre règle.
### Un propriétaire d’espace de travail peut-il réduire le maximum ?

Oui. Un propriétaire ou admin règle **Taille maximale d’un fichier à importer** sous Plafonds, avec le stockage par membre et total, les importations simultanées et les types de fichiers.

### Puis-je naviguer dans l’application pendant une grosse importation ?

Oui. Vous pouvez naviguer dans l’application web pendant que les importations de la liste globale continuent. Gardez l’onglet ouvert : le fermer ou le recharger peut couper l’accès du navigateur au fichier source.

## Guides associés

- [Importez des fichiers et dossiers](/uploading/files-and-folders)
- [Comprenez la progression et les états d’importation](/uploading/progress-and-states)
- [Dépannez une importation en échec](/troubleshooting/failed-upload)
- [Quotas du forfait gratuit](/account/free-plan-allowances)
- [Pourquoi les grosses importations échouent](https://dosya.dev/blog/why-large-uploads-fail)
