---
{
  "articleId": "hc-version-history",
  "locale": "fr",
  "revision": 1,
  "title": "Utiliser l’historique et restaurer une version antérieure",
  "summary": "Retrouvez les versions du fichier dans la visionneuse, prévisualisez une ancienne version et rendez-la courante sans supprimer la version qui était jusque-là la dernière.",
  "category": "files",
  "articleSlug": "version-history",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Commandes et métadonnées de restauration vérifiées dans l’application web réelle sur une API locale isolée le 10/10/2026 : restaurer v1 alors que v2 était la dernière a créé v3. Les versions avaient les mêmes données de fichier ; récupération de contenus distincts non testée. Captures des commandes Versions et de l’historique obtenu. Restauration, conservation et droits vérifiés dans le code source actuel ; processus en production non testé.",
  "related": [
    "hc-restore-deleted",
    "hc-upload-files"
  ],
  "keywords": [
    "versions de fichier",
    "historique des versions",
    "restauration",
    "rétablissement",
    "version précédente",
    "importation de nouvelle version"
  ],
  "sourceRevision": 1,
  "sourceHash": "8e48ae679d5ab9cc3a1cab722e8e20e841b19ba6708e575bec5d00c3e97344c5"
}
---
Dans **Fichiers**, faites un clic droit sur le fichier et choisissez **Historique des versions**. Dans la visionneuse, ouvrez au besoin le panneau d’informations, choisissez **Versions**, puis **Restaurer** près de la version à rendre courante.

## Avant de commencer

- Connectez-vous à [l’application dosya](https://app.dosya.dev) et choisissez l’espace de travail du fichier.
- Le fichier doit être disponible dans Fichiers. S’il est supprimé, [restaurez-le ou restaurez son dossier parent](/files/restore-deleted) d’abord.
- Consulter l’historique dépend de votre accès au fichier. Restaurer une version exige aussi le droit d’importer ou de modifier des fichiers.
- Les versions d’un fichier verrouillé ne peuvent être restaurées. Consultez le propriétaire de l’espace de travail au sujet du verrouillage et de votre accès avant toute modification.
- Seules les versions conservées sont accessibles. Consultez les règles ci-dessous si la copie voulue manque.

## Étapes : ouvrez l’historique et restaurez une version

1. Ouvrez **Fichiers** et trouvez le fichier dont vous voulez récupérer une ancienne copie.
2. Faites un clic droit et choisissez **Historique des versions**. La visionneuse complète s’ouvre.
3. Repérez le panneau d’informations à côté de l’aperçu. S’il est fermé, utilisez **Informations (i)** dans la barre d’outils, dont le libellé accessible est **Afficher ou masquer le panneau d’informations**. Sur petit écran, il s’ouvre comme une feuille plutôt qu’un panneau latéral.
4. Choisissez **Versions** à côté de **Détails**. L’onglet indique le nombre de versions disponibles.
5. Comparez les numéros, dates, heures et tailles. La version courante porte **Dernière**. Le nom de la personne ayant importé le fichier apparaît aussi s’il est disponible.
6. Choisissez la ligne d’une ancienne version pour la prévisualiser si le type de fichier le permet. Cela change l’aperçu, sans rendre la version courante.
7. Choisissez **Restaurer** sur cette ligne quand vous êtes prêt. Le bouton restaure directement, sans autre dialogue de confirmation dans ce processus.
8. Attendez **Restauration terminée**, puis vérifiez la liste actualisée. Le contenu restauré apparaît dans une nouvelle version **Dernière** avec un nouveau numéro.
9. Fermez et rouvrez le fichier, ou téléchargez sa copie courante, pour confirmer que la version restaurée est celle à utiliser.

<figure class="help-screenshot">
  <a href="/screenshots/file-versions-2026-10-10.webp">
    <img src="/screenshots/file-versions-2026-10-10.webp" alt="Visionneuse de fichier : v3 marquée Dernière au-dessus de v2 et v1 ; repère 1 sur l’onglet Versions et repère 2 sur Restaurer pour v1." width="400" height="560" loading="lazy" decoding="async" />
  </a>
  <figcaption><strong>1.</strong> Choisissez Versions dans le panneau d’informations. <strong>2.</strong> Choisissez Restaurer près de l’ancienne version. <a href="/screenshots/file-versions-2026-10-10.webp">Ouvrir la capture en taille réelle</a>.</figcaption>
</figure>

## Ajoutez délibérément une version

Pour actualiser un fichier en gardant l’historique disponible, faites un clic droit dans Fichiers et choisissez **Importer une nouvelle version**. Choisissez le fichier de remplacement sur l’appareil, puis suivez sa progression dans le panneau d’importation. Attendez la fin avant de rouvrir l’historique.

Cette action cible le fichier existant. Utilisez-la pour le réviser et vérifiez son nom avant de choisir un remplacement. Consultez [l’importation de fichiers et dossiers](/uploading/files-and-folders) pour choisir la destination et dépanner l’importation.

## Résultat attendu

Restaurer crée une nouvelle version courante avec les données gardées de l’ancienne version choisie. Ci-dessous, restaurer v1 alors que v2 était courante a créé v3. Les versions existantes, dont v2, restent dans l’historique dans les limites de conservation et du nombre de versions.

Le fichier garde sa place dans l’espace de travail ; restaurer une version ne crée pas de fichier nommé séparément dans un autre dossier.

<figure class="help-screenshot">
  <a href="/screenshots/version-restored-2026-10-10.webp">
    <img src="/screenshots/version-restored-2026-10-10.webp" alt="Historique après restauration de v1 : v3 marquée Dernière au-dessus de v2 et v1 conservées ; repère 1 sur la nouvelle dernière version." width="400" height="560" loading="lazy" decoding="async" />
  </a>
  <figcaption><strong>1.</strong> Restaurer v1 crée une nouvelle dernière version, v3 ; les lignes précédentes restent dans l’historique. <a href="/screenshots/version-restored-2026-10-10.webp">Ouvrir la capture en taille réelle</a>.</figcaption>
</figure>

## Limites

- Sur le forfait gratuit, les anciennes versions ont une durée de conservation de 7 jours ; les forfaits payants n’ont pas de limite d’âge. Le plafond de versions de l’espace de travail s’applique aux deux : les 10 plus récentes par défaut, réglable par un administrateur. La plus récente est conservée. Consultez la [politique d’utilisation raisonnable et de conservation](https://dosya.dev/fair-use/).
- Les versions stockées comptent dans le quota de stockage. Un remplacement peut ne pas être importé si l’espace manque ou si les règles d’importation le bloquent.
- L’aperçu dépend du type de fichier. Un historique ne garantit pas l’aperçu de chaque ancienne version dans le navigateur.
- Restaurer ne récupère pas une version dont les données gardées ne sont plus disponibles.

## Dépannage

**Je ne vois que Détails.** Ouvrez le panneau d’informations et son onglet **Versions**. **Historique des versions** dans le menu contextuel ouvre la visionneuse sans choisir automatiquement l’onglet Versions.

**Une seule version, ou une ancienne manque.** Vérifiez le fichier ouvert et la fin de l’importation de remplacement. Un fichier importé séparément n’appartient pas forcément à cet historique. Les règles de conservation ou le plafond de versions de l’espace de travail peuvent aussi avoir retiré d’anciennes versions.

**La restauration ne fonctionne pas.** Vérifiez que le fichier existe encore, que votre rôle permet de le modifier et qu’il n’est pas verrouillé. Rechargez la visionneuse avant de réessayer. Si l’échec se répète pour une version listée, contactez [l’assistance privée](https://app.dosya.dev/support) avec le numéro de version, l’heure approximative et l’erreur ; ne publiez pas de fichiers privés.

## Questions fréquentes

### Choisir une ancienne version change-t-il le fichier pour tout le monde ?

Choisir sa ligne change votre aperçu. **Restaurer** modifie le fichier courant de l’espace de travail en créant une nouvelle dernière version.

### Puis-je retrouver la version courante d’avant la restauration ?

Oui, tant qu’elle reste dans l’historique. Trouvez sa ligne et choisissez à nouveau **Restaurer**. Chaque restauration crée une version ; la conservation et le plafond de l’espace de travail s’appliquent toujours.

### Puis-je plutôt restaurer un fichier supprimé ?

Utilisez [Éléments supprimés](/files/restore-deleted) pour restaurer l’élément d’abord. L’historique restaure une version antérieure gardée d’un fichier disponible.

## Guides associés

- [Restaurer les fichiers et dossiers supprimés](/files/restore-deleted)
- [Importer des fichiers et dossiers](/uploading/files-and-folders)
- [Voir le tutoriel existant sur l’historique des versions](https://dosya.dev/tutorials/use-version-history/)
