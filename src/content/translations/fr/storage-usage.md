---
{
  "articleId": "hc-storage-usage",
  "locale": "fr",
  "revision": 1,
  "title": "Comprendre le stockage utilisé et les refus liés aux quotas",
  "summary": "Vérifiez le stockage de l’espace de travail actif, versions et corbeille comprises, puis choisissez de libérer de l’espace ou d’ajouter de la capacité.",
  "category": "uploading",
  "articleSlug": "storage-usage",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Sources vérifiées le 2026-10-14 : apps/web/src/pages/dashboard.tsx, apps/web/src/components/layout/dashboard-sidebar.tsx, apps/web/src/pages/settings.tsx, apps/api/src/lib/quota.ts, apps/api/src/pages/api/workspaces/[id]/upload-limits.ts, apps/api/src/pages/api/internal/files/purge-trash.ts, apps/api/src/pages/api/internal/files/trim-versions.ts, apps/api/src/lib/plans.ts et leurs tests de quotas et de conservation. Les captures utilisent un jeu de données fictif isolé de 5 Go. Aucune donnée de facturation de production n’a été consultée.",
  "related": [
    "hc-free-plan",
    "hc-large-upload",
    "hc-upload-files",
    "hc-version-history",
    "hc-restore-deleted"
  ],
  "keywords": [
    "stockage plein",
    "stockage utilisé",
    "quota dépassé",
    "stockage de la corbeille",
    "stockage des versions",
    "plafond de l’espace de travail",
    "limite de stockage par membre",
    "espace libre"
  ],
  "sourceRevision": 2,
  "sourceHash": "a5b149847355f531a3c404ec83c92ba1f80b5bd1c23514cba5fa01dcf7bb2523"
}
---
L’indicateur de stockage concerne l’espace de travail actif. Les droits du propriétaire forment une réserve commune à tous ses espaces de travail. Le serveur n’accepte de nouveaux octets que si cette réserve et l’espace de travail actif ont assez de place. Une limite de **Stockage par membre** peut encore réduire la capacité disponible.

Chaque version de fichier conservée compte pour sa taille stockée entière. Les éléments dans **Supprimé** consomment aussi du quota pour rester restaurables. La corbeille est conservée **7 jours** si le propriétaire relève du forfait gratuit, **30 jours** s’il a un forfait payant. L’action **Supprimer définitivement** met fin à la récupération plus tôt.

## Avant de commencer

- Vérifiez le nom de l’espace de travail actif. Changer d’espace modifie les chiffres de la barre latérale et du tableau de bord.
- Gardez une copie de ce dont vous pourriez avoir besoin. Le processus de restauration ne permet d’annuler ni une suppression définitive ni l’expiration d’une durée de conservation.
- Notez l’erreur d’importation exacte avant d’effacer sa ligne de la file.
- Consultez **Facturation** pour vérifier le forfait, les options et les droits actuels. Le code prévoit **5 Go** par défaut pour le forfait gratuit, mais le catalogue en vigueur et les droits du compte déterminent la capacité affichée.
- Si les paramètres de l’espace de travail sont invisibles, demandez au propriétaire ou à un admin de vérifier **Plafonds**.

## Étapes : examinez l’espace de travail actif

1. Lisez **Stockage** en bas de la barre latérale : la capacité utilisée et la capacité totale effective de l’espace de travail actif y figurent.
2. Ouvrez **Tableau de bord** et repérez **Stockage utilisé** et **Répartition du stockage**.
3. Notez tout volume indiqué **dans la corbeille**. Les éléments supprimés restent restaurables car ils occupent toujours du stockage.
4. Comparez les barres par catégorie au total. Elles regroupent par type les octets des fichiers actuels et de la corbeille. Les anciennes versions conservées peuvent porter le total au-delà de votre estimation à partir des noms de fichiers actuels.
5. Pour un espace de travail d’équipe, examinez **Utilisation de l’équipe** et les règles de stockage par membre. Vos fichiers visibles ne sont pas forcément les seuls à utiliser la réserve.

<figure class="help-screenshot">
  <a href="/screenshots/storage-breakdown-2026-10-12.webp"><img src="/screenshots/storage-breakdown-2026-10-12.webp" alt="Tableau de bord dosya : espace fictif Storage review, 5 Go de stockage utilisés dont 1 Go dans la corbeille, et barres par catégorie." width="1160" height="900" loading="lazy" decoding="async" /></a>
  <figcaption>Cet exemple contrôlé est plein, à 5 Go, dont 1 Go explicitement dans la corbeille. L’ancienne version conservée de l’archive explique le stockage utilisé en plus des deux fichiers actuels. <a href="/screenshots/storage-breakdown-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption>
</figure>

## Étapes : identifiez la limite qui a bloqué l’importation

1. Lisez l’erreur complète de la ligne d’importation dans **Importations → File d’importation**.
2. Si elle indique que la capacité du forfait est utilisée **dans tous vos espaces de travail**, vérifiez tous ceux que vous possédez. L’utilisation du compte ailleurs peut bloquer un espace actif presque vide.
3. Si elle cite **cet espace de travail** et une limite de stockage, demandez au propriétaire ou à un admin de vérifier **Paramètres → Plafonds → Plafond total de stockage de l’espace de travail**.
4. Si elle cite une limite par membre, vérifiez **Stockage par membre** et quel membre a importé les données conservées.
5. Si elle cite une taille maximale de fichier ou un type interdit, libérer du stockage ne résoudra pas cette autre restriction. Suivez la règle indiquée.
6. Après avoir corrigé la limite concernée, réessayez une fois la ligne en erreur, tant que le fichier d’origine est encore disponible.

<figure class="help-screenshot">
  <a href="/screenshots/storage-quota-error-2026-10-12.webp"><img src="/screenshots/storage-quota-error-2026-10-12.webp" alt="File d’importation dosya : refus pour le ZIP fictif new-export, lié au stockage total d’un compte dont les 5 Go sont utilisés." width="1160" height="900" loading="lazy" decoding="async" /></a>
  <figcaption>L’erreur désigne la limite globale du compte : <strong>5 GB of 5 GB across all your workspaces</strong>. Lisez le message actuel, car le forfait suggéré et les valeurs peuvent changer. <a href="/screenshots/storage-quota-error-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption>
</figure>

## Étapes : libérez du stockage sans perdre de données utiles

1. **Examinez d’abord les fichiers actuels.** Téléchargez ou conservez autrement tout ce qu’exige votre politique de conservation.
2. **Examinez l’historique des versions.** Dans le menu d’un fichier, choisissez **Historique des versions**. L’espace de travail garde par défaut au plus **10 versions par fichier**, sauf si ses paramètres fixent un autre plafond positif ou le mode illimité. Les versions du forfait gratuit de plus de **7 jours** peuvent aussi être supprimées automatiquement. La plus récente est toujours conservée.
3. **Examinez les éléments supprimés.** Ouvrez **Fichiers → Supprimé**. Une suppression ordinaire les a déplacés dans la corbeille sans libérer leurs octets.
4. **Restaurez les éléments supprimés par erreur avant la purge.** Aucun quota supplémentaire n’est nécessaire : les octets de la corbeille n’ont jamais cessé de compter.
5. **Ne supprimez définitivement que les éléments vérifiés.** Utilisez **Supprimer définitivement** sur la sélection dans la corbeille pour la supprimer immédiatement. La purge retire les versions stockées et libère leurs octets mesurés. dosya ne permet pas de l’annuler.
6. Actualisez les chiffres une fois le nettoyage terminé. Si vos règles exigent de garder les données, ajoutez de la capacité ou faites ajuster par le propriétaire un plafond d’espace de travail plus restrictif.

<figure class="help-screenshot">
  <a href="/screenshots/file-versions-2026-10-10.webp"><img src="/screenshots/file-versions-2026-10-10.webp" alt="Historique des versions dosya : versions conservées d’un fichier d’exemple, avec leurs numéros, tailles et actions." width="400" height="560" loading="lazy" decoding="async" /></a>
  <figcaption>Examinez les versions conservées avant le nettoyage. Le fichier le plus récent et toutes les anciennes versions encore couvertes par la politique de conservation occupent du stockage. <a href="/screenshots/file-versions-2026-10-10.webp">Ouvrir la capture en taille réelle</a>.</figcaption>
</figure>

## Résultat attendu

Vous pouvez rapprocher les fichiers actuels, les versions conservées et la corbeille de l’espace de travail actif du stockage total, puis identifier le blocage de l’importation : capacité du compte, plafond de l’espace, limite par membre ou autre règle sur les fichiers.

Après une purge définitive réussie ou une hausse de capacité, la place disponible augmente et une importation autorisée peut commencer. Le téléchargement peut rester disponible si les importations sont bloquées : lire un fichier existant n’ajoute pas d’octets stockés.

## Limites et calcul du stockage utilisé

- Les droits du forfait du propriétaire couvrent tous ses espaces de travail. Un plafond explicite restreint davantage un espace : il ne crée aucun stockage supplémentaire et ne réserve pas d’octets aux dépens des autres espaces.
- Chaque version conservée compte. Importer une nouvelle version ajoute sa taille entière, et non sa seule différence avec la précédente.
- Les fichiers et dossiers dans la corbeille comptent jusqu’à leur purge définitive. Leur restauration ne dépend donc pas d’une capacité qui aurait pu être réutilisée entre-temps.
- La conservation planifiée supprime les versions du forfait gratuit de plus de 7 jours, en gardant toujours la plus récente. Les éléments de la corbeille deviennent supprimables après 7 jours avec le forfait gratuit, 30 jours avec un forfait payant. La tâche quotidienne ne garantit aucune minute précise.
- Les indications de stockage et les lignes de quota peuvent rester en cache jusqu’à **60 secondes**. Actualisez après la purge, sans répéter le nettoyage pendant ce délai.
- Les aperçus en cache et les fragments de transfert sont des détails techniques. Fiez-vous au stockage affiché et au refus exact, plutôt qu’aux seuls noms des fichiers locaux.
- La capacité de stockage est distincte des quotas quotidiens de transfert ou de requêtes. Les limites des protocoles et des liens de partage du forfait gratuit peuvent suspendre un transfert sans que le stockage soit plein.

## Dépannage

**Le total du tableau de bord dépasse mes fichiers actuels.** Vérifiez les versions conservées, les éléments supprimés, les autres membres et catégories de fichiers. Les anciennes versions et la corbeille peuvent expliquer les octets absents de la liste des fichiers actifs.

**J’ai supprimé des fichiers sans libérer de stockage.** **Supprimer** les déplace dans la vue Supprimé, où ils comptent encore. Après vérification, utilisez **Supprimer définitivement**, puis attendez la fin du délai de cache du quota avant de considérer le compteur comme périmé.

**L’espace actif paraît vide, mais l’erreur cite tous les espaces de travail.** Le forfait du propriétaire couvre tous ses espaces de travail. Passez de l’un à l’autre pour examiner leur stockage, leurs versions et leur corbeille.

**Je peux télécharger, mais pas importer.** Le téléchargement lit un objet existant. L’importation exige de la capacité supplémentaire et respecte les règles de l’espace de travail. Lisez le refus d’importation pour identifier la restriction.

**Le fichier est plus petit que l’espace libre affiché, mais il est refusé.** Vérifiez la place disponible du compte, le plafond total de l’espace de travail, le stockage par membre, la taille maximale et les types autorisés. La marge applicable la plus faible l’emporte.

**La suppression définitive est terminée, mais le chiffre semble incorrect.** Actualisez une fois l’opération terminée et vérifiez l’espace de travail actif. Notez l’heure, l’espace, les éléments supprimés et les chiffres actuels, puis [contactez l’assistance](/troubleshooting/contact-support) sans envoyer le contenu de fichiers privés.

**Le refus indique une limite de stockage de l’espace de travail.** Sa forme exacte est `This workspace has a N GB storage limit and this doesn't fit.` Un propriétaire ou un rôle disposant de **Modifier le plafond total de stockage** peut l’augmenter uniquement dans la limite des droits non affectés du propriétaire.

**Le message cite tous vos espaces de travail.** Il désigne la réserve du compte propriétaire. Supprimer des données de l’espace actif aide, mais les octets de ses autres espaces, de leurs versions et de leur vue Supprimé consomment les mêmes droits de stockage.

## Questions fréquentes

### Les anciennes versions comptent-elles dans le stockage ?

Oui. Chaque version conservée compte pour sa taille stockée entière jusqu’à sa suppression par élagage des versions ou purge définitive du fichier.

### Les fichiers supprimés comptent-ils dans le stockage ?

Oui, tant qu’ils sont dans la vue Supprimé. Leurs octets sont libérés par une purge définitive, effectuée par une action autorisée ou par le processus de conservation applicable.

### Pourquoi puis-je télécharger des fichiers, mais plus en importer ?

Télécharger lit des données déjà stockées. Importer ajoute des octets et est refusé si cela enfreint une règle du compte, de l’espace de travail, du membre ou du fichier.

### Faut-il de l’espace libre pour restaurer un fichier supprimé ?

Aucune réservation de stockage supplémentaire n’est nécessaire : le fichier a continué de compter dans le stockage pendant son séjour dans la corbeille.

### Quand les données supprimées cessent-elles de compter ?

Dès qu’une purge définitive autorisée actualise l’utilisation mesurée, ou quand la tâche de conservation planifiée purge un élément admissible. Déplacer un fichier dans la vue Supprimé ne réduit pas le total.

## Guides associés

- [Comprendre les quotas du forfait gratuit](/account/free-plan-allowances)
- [Importer des fichiers volumineux avec le stockage disponible](/uploading/large-files)
- [Importer des fichiers et des dossiers](/uploading/files-and-folders)
- [Utiliser l’historique des versions](/files/version-history)
- [Restaurer un fichier ou un dossier supprimé](/files/restore-deleted)
