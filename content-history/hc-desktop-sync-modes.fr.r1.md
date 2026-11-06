---
{
  "articleId": "hc-desktop-sync-modes",
  "locale": "fr",
  "revision": 1,
  "title": "Choisir un mode de synchronisation sur ordinateur",
  "summary": "Comparez les cinq modes, repérez les suppressions propagées et choisissez une règle de conflit avant de créer une paire de synchronisation de dossiers.",
  "category": "desktop",
  "articleSlug": "sync-modes",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Les cinq modes, leurs sens de transfert et règles de suppression ont été vérifiés dans le code source actuel de l’application de bureau le 2026-10-10. États réels de l’assistant local capturés, dont les choix de conflit de Full Sync. Protect & Upload a effectué un transfert test vérifié octet par octet dans un environnement D1/R2 isolé. Les quatre autres modes, conflits et suppressions n’ont pas été testés manuellement de bout en bout ni en production. Le visuel et les textes répétés ont été vérifiés selon les consignes existantes de ce guide et le sujet de la capture. Migration : apps/help/scripts/rewrite-task-copy.mjs. Aucun comportement du produit ni fichier image modifié.",
  "related": [
    "hc-desktop-sync-folder",
    "hc-version-history",
    "hc-restore-deleted"
  ],
  "keywords": [
    "synchronisation complète",
    "envoi vers le cloud",
    "protéger et importer",
    "récupération depuis le cloud",
    "enregistrer sur l’appareil",
    "mode de synchronisation",
    "conflit",
    "suppression",
    "sauvegarde"
  ],
  "sourceRevision": 3,
  "sourceHash": "d040b6fccf59a6f494651cc993c455630e3707e005a10db26c91fdf30957645a"
}
---
Choisissez le mode dans **Synchronisation → Ajouter un dossier à synchroniser → Mode de synchronisation**. Utilisez **Synchronisation complète** pour les changements dans les deux sens, **Protéger et importer** pour importer vers le cloud sans y supprimer les fichiers supprimés localement, ou **Enregistrer sur l’appareil** pour télécharger sans supprimer les fichiers locaux supprimés du cloud. Les deux autres modes à sens unique propagent aussi les suppressions depuis la source.

## Avant de commencer

- Déterminez la source de vos changements : cet ordinateur, le dossier cloud ou les deux.
- Gardez une copie distincte des fichiers importants pendant l’essai d’une nouvelle paire. Testez les suppressions et conflits avec un petit dossier jetable.
- Vérifiez l’espace de travail et la destination cloud. Une erreur de destination peut affecter les fichiers qui s’y trouvent déjà.
- Lisez la colonne des suppressions ci-dessous. Un mode qui conserve les fichiers à destination après suppression peut encore les mettre à jour lorsque sa source change.

## Comparer les cinq modes

<div class="help-table" role="region" aria-label="Desktop sync mode comparison; scroll horizontally on narrow screens" tabindex="0">
<table>
<thead><tr><th scope="col">Mode dans l’application</th><th scope="col">Sens des changements</th><th scope="col">Suppressions</th><th scope="col">À utiliser si…</th></tr></thead>
<tbody>
<tr><th scope="row">Synchronisation complète</th><td>Local ↔ cloud</td><td>Propagées dans les deux sens</td><td>Vous modifiez les deux côtés et voulez un contenu identique.</td></tr>
<tr><th scope="row">Push to Cloud</th><td>Local → cloud</td><td>Une suppression locale peut supprimer la copie cloud</td><td>Cet ordinateur est la source à suivre pour le cloud.</td></tr>
<tr><th scope="row">Protéger et importer</th><td>Local → cloud</td><td>Une suppression locale ne supprime pas la copie cloud</td><td>Vous voulez importer les changements locaux et garder les copies cloud des fichiers supprimés localement.</td></tr>
<tr><th scope="row">Pull from Cloud</th><td>Cloud → local</td><td>Une suppression cloud peut supprimer la copie locale</td><td>Le cloud est la source à suivre pour cet ordinateur.</td></tr>
<tr><th scope="row">Enregistrer sur l’appareil</th><td>Cloud → local</td><td>Une suppression cloud ne supprime pas la copie locale</td><td>Vous voulez télécharger les changements du cloud et garder les copies locales des fichiers supprimés du cloud.</td></tr>
</tbody>
</table>
</div>

En mode à sens unique, les changements faits à destination ne remontent pas à la source. Les mises à jour ultérieures de la source peuvent encore les affecter. Ainsi, une modification apportée à un fichier téléchargé avec Enregistrer sur l’appareil n’est pas importée.

## Étapes : choisir le mode

1. **Ouvrez l’assistant de synchronisation.** Sélectionnez **Synchronisation → Ajouter un dossier à synchroniser**, choisissez les deux dossiers dans **Dossiers**, puis **Continuer**.
2. **Choisissez le sens.** Sélectionnez le mode adapté à votre source. L’assistant actuel présélectionne **Protéger et importer**, et non Synchronisation complète.
3. **Vérifiez les suppressions.** Lisez la description du mode sélectionné. Pour garder une copie à destination après suppression à la source, utilisez le mode protecteur correspondant et vérifiez ce comportement avec des fichiers jetables.
4. **Choisissez la règle de conflit de Synchronisation complète.** Ce mode affiche **Résolution des conflits**. Choisissez **Conserver les deux copies** pour garder les deux versions en cas de conflit, ou **Conserver la dernière modification** pour que la modification la plus récente remplace l’autre version. Par défaut : Conserver les deux copies.
5. **Vérifiez les options avancées.** Sélectionnez **Continuer**, vérifiez les exclusions et tout avertissement sur la taille du dossier, puis **Commencer la synchronisation**.
6. **Testez le sens avec un fichier.** Ajoutez un fichier test sans importance à la source et vérifiez son arrivée à destination. Pour Synchronisation complète, recommencez avec un autre fichier créé de l’autre côté. Vérifiez aussi Problèmes et l’état de la ligne.

<figure class="help-screenshot">
  <a href="/screenshots/desktop-sync-modes-2026-10-10.webp">
    <img src="/screenshots/desktop-sync-modes-2026-10-10.webp" alt="Les cinq modes de l’assistant de synchronisation sur ordinateur, avec Protect and Upload sélectionné et la description de chaque mode visible." width="512" height="676" loading="lazy" decoding="async" />
  </a>
  <figcaption>Chaque mode comporte une <strong>description du sens et des suppressions</strong>. Choisissez le comportement voulu avant de sélectionner Continuer. <a href="/screenshots/desktop-sync-modes-2026-10-10.webp">Ouvrir la capture en taille réelle</a>.</figcaption>
</figure>

<figure class="help-screenshot">
  <a href="/screenshots/desktop-sync-conflicts-2026-10-10.webp">
    <img src="/screenshots/desktop-sync-conflicts-2026-10-10.webp" alt="Full Sync sélectionné dans l’assistant de bureau, avec Conflict resolution affichant Last write wins et Keep both copies." width="512" height="752" loading="lazy" decoding="async" />
  </a>
  <figcaption>Sélectionner <strong>Synchronisation complète</strong> affiche les choix de conflit sous la liste des modes. <strong>Conserver les deux copies</strong> est le choix par défaut. Conserver la dernière modification peut remplacer une version. <a href="/screenshots/desktop-sync-conflicts-2026-10-10.webp">Ouvrir la capture en taille réelle</a>.</figcaption>
</figure>

## Résultat attendu

La colonne **Mode** de la paire correspond à votre choix. Les fichiers tests créés à la source arrivent à la destination prévue. En mode à sens unique, le fichier créé uniquement à destination n’est ni importé ni téléchargé vers la source.

Pour vérifier une règle de suppression, utilisez un fichier test jetable déjà présent des deux côtés. Supprimez-le à la source, attendez la fin de la synchronisation et vérifiez les deux dossiers. Ne testez pas une règle destructive avec un fichier à conserver.

## Changer le mode d’une paire enregistrée

L’application actuelle affiche le mode enregistré, sans commande pour le modifier dans Overview. Notez le chemin local et la destination cloud, mettez la paire en pause, sélectionnez **Retirer** dans son menu à trois points, puis créez une paire avec le mode voulu. Retirer arrête la liaison sans supprimer les fichiers existants.

Vérifiez les fichiers présents avant de relancer. Recréer une paire lance une nouvelle comparaison, sans annuler les suppressions ou remplacements antérieurs. Utilisez [Fichiers supprimés](/files/restore-deleted) ou [Historique des versions](/files/version-history) si ces options de récupération s’appliquent.

## Limites

Les modes protecteurs gardent les copies à destination après suppression à la source. Ils transfèrent toujours les changements et ne figent donc pas indéfiniment chaque version passée. La récupération et les versions conservées dépendent des limites applicables au fichier et au compte.

Les règles de conflit s’appliquent si Synchronisation complète détecte des changements concurrents. Conservez les deux copies pour éviter de trancher automatiquement, mais cela peut laisser des copies supplémentaires à réconcilier. Conservez la dernière modification, mais cela ne garantit pas de garder la version voulue. Consultez **Problèmes** pour les conflits non résolus et les fichiers ignorés.

## Dépannage

**Une modification locale n’arrive pas dans le cloud.** Vérifiez si la paire utilise Pull from Cloud ou Enregistrer sur l’appareil. Ces modes reçoivent les changements du cloud et n’importent pas les modifications locales via cette paire.

**Un changement du cloud n’arrive pas sur cet ordinateur.** Vérifiez si le mode est Push to Cloud ou Protéger et importer. Ces modes importent les changements locaux sans récupérer ceux du cloud.

**Une copie à destination a disparu après suppression à la source.** Vérifiez si le mode est Synchronisation complète, Push to Cloud ou Pull from Cloud : ils propagent ces suppressions. Mettez la paire en pause avant de restaurer un fichier, puis revoyez son mode pour éviter que la liaison répète la suppression.

**Des copies en conflit font doublon.** Vérifiez Problèmes et la règle de conflit. Avec Conserver les deux copies, comparez vos copies, gardez la version voulue et résolvez le conflit avant de poursuivre un travail important.

**Mode correct, mais fichier de test manquant.** Vérifiez la pause, l’espace de travail, les exclusions, le stockage et les erreurs par fichier. Suivez les étapes de dépannage de la configuration des dossiers avant de recréer la paire.

## Questions fréquentes

### Quel mode est sélectionné par défaut ?

L’assistant actuel présélectionne Protéger et importer.

### La synchronisation à sens unique interdit-elle de modifier la destination ?

Non. Elle définit le sens du transfert, pas les permissions. Les modifications à destination ne remontent pas à la source, dont les mises à jour ultérieures peuvent les affecter.

### Un mode protecteur permet-il une sauvegarde à l’abri des suppressions ?

Il bloque la propagation des suppressions dans le sens indiqué. Les mises à jour de la source sont transférées. Gardez une sauvegarde indépendante si vous avez besoin d’une copie récupérable séparément.

## Guides associés

- [Configurer la synchronisation sur ordinateur](/desktop/sync-folder)
- [Restaurer une version antérieure](/files/version-history)
- [Restaurer des fichiers supprimés](/files/restore-deleted)
