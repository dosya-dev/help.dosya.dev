---
{
  "articleId": "hc-restore-deleted",
  "locale": "fr",
  "revision": 1,
  "title": "Restaurer des fichiers et dossiers supprimés",
  "summary": "Trouvez un élément dans Supprimé, restaurez-le dans votre espace et comprenez les limites de récupération des dossiers et de conservation.",
  "category": "files",
  "articleSlug": "restore-deleted",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Récupération de fichier vérifiée dans l’application web réelle avec une API locale isolée le 2026-10-10. Les captures montrent le menu Supprimé et le fichier restauré. Récupération des dossiers et conservation vérifiées avec le comportement actuel du produit ; processus en production non testé.",
  "related": [
    "hc-version-history",
    "hc-upload-files"
  ],
  "keywords": [
    "restaurer",
    "supprimé",
    "corbeille",
    "récupérer",
    "dossier",
    "conservation"
  ],
  "sourceRevision": 1,
  "sourceHash": "c71323d5dd5e2ce960e38228fd2829066e9a296027e0037d26aa1e88030389a2"
}
---
Ouvrez **Fichiers**, choisissez **Supprimé** dans la barre latérale, puis ouvrez le menu à trois points de l’élément supprimé et choisissez **Restaurer**. Restaurez d’abord le dossier si le fichier voulu était dedans.

## Avant de commencer

- Connectez-vous à [l’application dosya](https://app.dosya.dev) et sélectionnez l’espace où l’élément a été supprimé.
- Votre rôle doit autoriser sa restauration. dosya utilise aussi pour cette action le droit de supprimer vos propres fichiers ou ceux d’autrui. **Supprimé** peut manquer si votre rôle n’a aucun de ces droits.
- L’élément doit encore être dans Supprimé. Les fichiers purgés ne sont pas récupérables par ce processus.
- Restaurez rapidement. La corbeille suit le forfait du propriétaire : 7 jours avec Free, 30 jours avec un forfait payant.

## Étapes : restaurez un fichier

1. Ouvrez **Fichiers** depuis la navigation de l’application.
2. Choisissez **Supprimé** dans la barre latérale. Si elle est repliée, utilisez **Développer** pour afficher ses libellés. La vue est aussi accessible par [Fichiers → Supprimé](https://app.dosya.dev/files?filter=deleted).
3. Trouvez le fichier par son nom. S’il a été supprimé avec un dossier, trouvez d’abord ce dossier. Vous pouvez ouvrir un dossier supprimé pour voir ses éléments supprimés restants.
4. Ouvrez le menu à trois points du fichier et choisissez **Restaurer**. Vous pouvez aussi faire un clic droit et choisir **Restaurer** sur les appareils avec menu contextuel. Cliquer simplement sur un fichier supprimé le sélectionne, sans le restaurer.
5. Attendez le message **Restauration terminée**. Le fichier disparaît de Supprimé à l’actualisation de la liste.
6. Revenez à **Tout**, ouvrez son dossier d’origine et vérifiez sa présence. Ouvrez-le ou téléchargez-le pour confirmer que c’est le fichier voulu.

<figure class="help-screenshot">
  <a href="/screenshots/deleted-restore-2026-10-10.webp">
    <img src="/screenshots/deleted-restore-2026-10-10.webp" alt="Vue Supprimé avec le menu d’un fichier : le repère 1 indique Supprimé dans la barre latérale, le 2 Restaurer au-dessus de Supprimer définitivement." width="1440" height="650" loading="lazy" decoding="async" />
  </a>
  <figcaption><strong>1.</strong> Ouvrez Supprimé dans la barre latérale des fichiers. <strong>2.</strong> Choisissez Restaurer dans le menu de l’élément. <a href="/screenshots/deleted-restore-2026-10-10.webp">Ouvrir la capture en taille réelle</a>.</figcaption>
</figure>


<figure class="help-screenshot">
  <a href="/screenshots/restored-file-2026-10-10.webp">
    <img src="/screenshots/restored-file-2026-10-10.webp" alt="Fichiers après récupération : le repère 1 souligne restore-example.txt parmi les autres fichiers disponibles." width="1140" height="570" loading="lazy" decoding="async" />
  </a>
  <figcaption><strong>1.</strong> Le fichier restauré est à nouveau disponible dans Fichiers. <a href="/screenshots/restored-file-2026-10-10.webp">Ouvrir la capture en taille réelle</a>.</figcaption>
</figure>


## Restaurez un dossier ou plusieurs éléments

Pour récupérer un dossier, trouvez celui supprimé dans son ensemble, ouvrez son menu à trois points et choisissez **Restaurer**. L’action rétablit le dossier et les fichiers et sous-dossiers restants supprimés avec lui. Un dossier imbriqué supprimé avec son parent n’a pas sa propre action **Restaurer** : restaurez le parent.

Si le parent d’origine est indisponible, le dossier revient à la racine de l’espace de travail. Le message **Restauration terminée** le précise. Si un dossier actif porte déjà ce nom à destination, dosya choisit un nom disponible, par exemple avec un suffixe numéroté. Vérifiez le nom restauré dans le message.

Pour restaurer plusieurs éléments, cochez-les dans Supprimé, vérifiez le nombre sélectionné et utilisez **Restaurer** dans la barre de sélection. Lisez le résultat : l’opération groupée peut restaurer certains éléments et signaler des échecs pour d’autres. Restaurez le parent avant de réessayer un fichier dont le dossier reste supprimé.

## Résultat attendu

Un fichier restauré redevient disponible dans son dossier d’origine sous son nom existant. Un dossier revient avec les éléments restants liés à sa suppression, à la destination et sous le nom décrits plus haut. Les fichiers supprimés séparément avant le dossier restent dans Supprimé jusqu’à leur restauration distincte.

## Limites

- **Supprimer définitivement** est irréversible. Les fichiers purgés ne peuvent pas être récupérés dans Supprimé.
- Les fichiers supprimés comptent dans le stockage jusqu’à la purge définitive. Les restaurer n’ajoute pas une seconde copie au total.
- Un dossier supprimé peut rester visible après expiration de la durée de conservation de certains fichiers. Le restaurer ne récupère pas les fichiers déjà purgés.

## Dépannage

**L’application demande de restaurer le dossier d’abord.** Le parent du fichier est encore dans Supprimé. Trouvez-le, restaurez-le et vérifiez si le fichier est revenu avec lui. Si le fichier avait été supprimé séparément, restaurez-le ensuite.

**Restaurer manque dans le menu d’un dossier imbriqué.** Revenez au dossier supprimé initialement dans son ensemble. Un dossier supprimé avec son parent se restaure par ce parent. Si Restaurer y manque aussi, demandez au propriétaire de l’espace de vérifier vos droits.

**Le fichier manque dans Supprimé.** Vérifiez l’espace choisi, effacez la recherche et regardez dans son dossier parent supprimé. L’expiration de la durée de conservation ou une purge définitive peut l’avoir déjà retiré. N’utilisez pas **Supprimer définitivement** en tentant de récupérer un élément.

Si **Restauration impossible** persiste, contactez [l’assistance privée](https://app.dosya.dev/support) avec le nom de l’espace, l’heure approximative de suppression et l’erreur exacte. Gardez les fichiers privés et les détails du compte hors des questions publiques.

## Questions fréquentes

### Puis-je restaurer un fichier après sa durée de conservation en corbeille ?

Restaurer n’est possible que si le fichier supprimé est encore disponible. Le retrait automatique s’applique après la durée de conservation du forfait : ne comptez pas sur une récupération au-delà. Consultez les délais publiés dans la [politique d’usage raisonnable et de conservation](https://dosya.dev/fair-use/).

### Restaurer un dossier rétablit-il tout son ancien contenu ?

Cela rétablit les éléments restants supprimés avec ce dossier. Les éléments supprimés auparavant et les fichiers déjà purgés ne reviennent pas automatiquement.

### Comment récupérer une ancienne copie d’un fichier encore dans Fichiers ?

Utilisez [l’historique des versions](/files/version-history). Supprimé restaure un élément supprimé ; l’historique choisit une version antérieure enregistrée d’un fichier actif.

## Guides associés

- [Utiliser l’historique des versions et restaurer une version antérieure](/files/version-history)
- [Importer des fichiers et dossiers](/uploading/files-and-folders)
- [Regarder le tutoriel existant sur les fichiers supprimés](https://dosya.dev/tutorials/restore-a-deleted-file/)
