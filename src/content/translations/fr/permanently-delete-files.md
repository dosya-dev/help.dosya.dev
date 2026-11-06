---
{
  "articleId": "hc-permanent-delete",
  "locale": "fr",
  "revision": 1,
  "title": "Supprimer définitivement des fichiers et libérer du stockage",
  "summary": "Examinez les éléments de Supprimé, ne retirez définitivement que les fichiers ou dossiers voulus et comprenez quand leurs octets ne comptent plus dans le stockage de l’espace.",
  "category": "files",
  "articleSlug": "permanently-delete-files",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification de la vue anglaise Supprimé, du code web/API actuel et de tests ciblés le 2026-10-12. Captures d’un espace propriétaire local isolé, avec données contrôlées de l’API actuelle et éléments supprimés fictifs. Contrôles : avertissement de stockage de la corbeille, suppression définitive par ligne et par lot, confirmation irréversible, droits de suppression propres/tous, purge de version actuelle et d’historique, stockage libéré et purge de dossiers par passages limités. Aucun élément de production purgé ; aucune purge de très gros dossier actif exécutée de bout en bout.",
  "related": [
    "hc-restore-deleted",
    "hc-storage-usage",
    "hc-review-duplicates",
    "hc-version-history"
  ],
  "keywords": [
    "supprimer définitivement un fichier",
    "vider la corbeille",
    "vue Supprimé",
    "libérer du stockage",
    "purger un fichier",
    "purger un dossier",
    "irréversible",
    "quota de stockage"
  ],
  "sourceRevision": 1,
  "sourceHash": "2fa93f27d9e552da3e05490f84733fedec9544dcf6fca9abfe76dd75ced77b08"
}
---
La première action **Supprimer** place un fichier ou dossier dans **Supprimé** pour permettre sa restauration. Il y compte toujours dans le stockage de l’espace. **Supprimer définitivement** retire l’élément de corbeille sélectionné, ses versions stockées et les données d’aperçu associées ; cette action est irréversible.

## Avant de commencer

- Apprenez ce processus avec des éléments dont vous n’avez plus besoin.
- Vérifiez l’espace actif. Chaque espace de travail a sa vue Supprimé et son total de stockage.
- Restaurez d’abord ce qui peut vous être utile. L’historique des versions ne permet pas de récupérer un fichier lui-même purgé.
- Vérifiez que votre rôle peut supprimer l’élément. **Supprimer ses propres fichiers** concerne vos fichiers importés et dossiers créés ; **Supprimer n’importe quel fichier** couvre ceux d’autrui.
- Pour un dossier, vérifiez soigneusement le nom et le nombre de fichiers. La purge inclut la racine de corbeille choisie et tout son contenu restant.
- Envisagez de télécharger une copie indépendante si des obligations légales, de conservation ou de transmission s’appliquent.

## Étapes : examinez Supprimé avant tout retrait

1. Ouvrez **Fichiers** dans le bon espace de travail.
2. Choisissez **Supprimé** dans la barre latérale Fichiers.
3. Lisez l’avertissement au-dessus de la liste : la corbeille compte toujours dans le stockage.
4. Comparez le nom, la taille, la date de création, la date de suppression et l’origine.
5. Si vous hésitez sur un élément, ouvrez son menu et choisissez **Restaurer** plutôt que de le supprimer définitivement.

<figure class="help-screenshot">
  <a href="/screenshots/deleted-items-2026-10-12.webp"><img src="/screenshots/deleted-items-2026-10-12.webp" alt="Vue Supprimé de dosya : dossier fictif d’une campagne retirée et deux fichiers sous l’avertissement que la corbeille compte dans le stockage." width="1440" height="1000" loading="lazy" decoding="async" /></a>
  <figcaption>La vue Supprimé conserve les éléments récupérables visibles et énonce la règle de stockage avant toute action irréversible. Les noms et les données sont fictifs et locaux. <a href="/screenshots/deleted-items-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption>
</figure>


## Étapes : supprimez définitivement un fichier ou dossier

1. Ouvrez le menu à trois points de l’élément voulu ou faites un clic droit sur sa ligne.
2. Choisissez **Supprimer définitivement**.
3. Lisez la confirmation. Pour un dossier, elle indique aussi le nombre de fichiers si disponible.
4. Vérifiez que le nom correspond à l’élément à retirer.
5. Choisissez **Supprimer définitivement**.
6. Attendez le message de réussite et l’actualisation de Supprimé. Ne renvoyez pas la requête pendant la première suppression.

<figure class="help-screenshot">
  <a href="/screenshots/permanent-delete-confirmation-2026-10-12.webp"><img src="/screenshots/permanent-delete-confirmation-2026-10-12.webp" alt="Confirmation Supprimer définitivement pour le fichier fictif Old campaign archive.zip, avec avertissement sur l’irréversibilité." width="1440" height="1000" loading="lazy" decoding="async" /></a>
  <figcaption>La confirmation de suppression répète le nom exact et précise que la suppression est irréversible. <a href="/screenshots/permanent-delete-confirmation-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption>
</figure>


## Étapes : supprimez définitivement plusieurs éléments

1. Dans **Supprimé**, cochez les fichiers et dossiers voulus.
2. Vérifiez le nombre sélectionné dans la barre groupée.
3. Choisissez **Supprimer définitivement**.
4. Lisez les nombres de fichiers et dossiers dans la confirmation. Tout le contenu d’un dossier sélectionné est inclus.
5. Confirmez et gardez la page ouverte pendant l’opération.
6. Lisez le résultat final. Si dosya signale des échecs, des annulations ou des dossiers encore en cours de vidage, considérez comme purgés uniquement les éléments annoncés terminés.

## Résultat attendu

Un fichier purgé ou dossier entièrement traité disparaît de **Supprimé**. Ses octets actuels et versions stockées ne comptent plus dans le stockage mesuré de l’espace. Actualisez le résumé du stockage si une autre vue ouverte affiche encore un total en cache.

Un très gros dossier peut être vidé en plusieurs passages limités. dosya affiche la progression et garde le dossier inachevé dans Supprimé pour continuer le travail sans risque.

## Limites et droits de suppression définitive

- La suppression définitive est irréversible. L’assistance ne peut promettre de récupération après une purge réussie.
- Une suppression ordinaire ne libère pas le quota : l’élément passe dans Supprimé. Le stockage est libéré quand la purge retire les fichiers stockés et leurs versions.
- Un verrou de fichier ou dossier, une règle de masquage, un rôle limité à un dossier ou un droit de propriété peut empêcher la purge.
- Seule une racine de corbeille peut être purgée directement. Un descendant supprimé avec son parent doit être traité par cette racine.
- La purge d’un dossier vérifie son contenu avant l’étape irréversible. Un descendant verrouillé ou un élément que le membre ne peut pas supprimer peut arrêter l’opération.
- Les gros dossiers sont traités par passages. Annuler arrête les suivants ; cela ne restaure pas les fichiers retirés par les passages terminés.
- Une action groupée peut finir partiellement. Le message final et la liste actualisée font foi pour ce qui reste.

## Dépannage

**Supprimé manque dans la barre latérale.** Votre rôle peut n’avoir ni **Supprimer ses propres fichiers** ni **Supprimer n’importe quel fichier**. Demandez au propriétaire de l’espace de revoir le rôle.

**Supprimer définitivement manque pour un élément.** Avec seulement **Supprimer ses propres fichiers**, il doit s’agir d’un fichier importé ou dossier créé par vous. Les verrous et les règles de racine de corbeille peuvent aussi limiter l’action.

**Le dossier est encore en cours de vidage.** Gardez-le dans Supprimé et continuez plus tard. Les très gros dossiers sont traités par lots limités pour éviter une requête indéfinie.

**L’opération s’est arrêtée après quelques retraits.** Lisez le compteur et l’erreur. Les retraits terminés sont déjà définitifs. Résolvez le problème de verrou, de droit ou de service indiqué avant de réessayer le dossier restant.

**Le stockage semble inchangé.** Vérifiez la disparition de l’élément dans Supprimé, puis actualisez le sélecteur d’espace de travail ou la page de stockage. Un élément supprimé de façon réversible occupe toujours du stockage ; un dossier inachevé contient encore des octets non purgés.

**J’ai purgé le mauvais élément.** Arrêtez l’opération groupée ou la purge du dossier si elle est encore en cours, préservez les autres copies et contactez l’assistance avec l’espace, le nom et l’heure approximative. Ne comptez pas sur une récupération après purge réussie.

## Questions fréquentes

### Supprimer libère-t-il immédiatement du stockage ?

Non. Une suppression ordinaire place l’élément dans Supprimé et garde ses octets comptabilisés. Une opération **Supprimer définitivement** réussie libère les octets purgés.

### Peut-on annuler une suppression définitive ?

Non. En cas d’incertitude, restaurez l’élément avant de confirmer.

### Que deviennent les versions antérieures ?

La purge d’un fichier retire ses versions stockées avec le fichier actuel. L’historique des versions est disponible uniquement tant que le fichier existe.

## Guides associés

- [Restaurer un fichier ou dossier supprimé](/files/restore-deleted)
- [Comprendre le stockage utilisé et les refus de quota](/uploading/storage-usage)
- [Examiner les doublons exacts avant de retirer des copies](/files/review-duplicates)
- [Restaurer une version antérieure](/files/version-history)
