---
{
  "articleId": "hc-switch-workspaces",
  "locale": "fr",
  "revision": 1,
  "title": "Passer d’un espace de travail à l’autre en toute sécurité",
  "summary": "Changez d’espace de travail dans dosya, vérifiez son nom et votre rôle pour éviter d’importer, de partager ou de modifier les paramètres dans le mauvais espace.",
  "category": "account",
  "articleSlug": "switch-workspaces",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification du sélecteur d’espace de travail, de l’espace de travail actif et du passage au tableau de bord dans l’application web locale actuelle le 2026-10-12. La capture montre deux espaces de travail représentatifs et isolés.",
  "related": [
    "hc-navigate-web-app",
    "hc-upload-files",
    "hc-create-link",
    "hc-create-workspace-region"
  ],
  "keywords": [
    "changer d’espace de travail",
    "espace de travail actif",
    "fichiers manquants",
    "contexte de l’espace de travail",
    "mauvais espace de travail",
    "rôle dans l’espace de travail"
  ],
  "sourceRevision": 1,
  "sourceHash": "5eebccb686761a597838dfde00fa4b72dee9e7094a48619ab791abf9064aacf2"
}
---
L’espace de travail actif détermine les fichiers, importations, membres, intégrations, règles et volume de stockage affichés dans l’application web. Changer d’espace change ce contexte, sans déplacer ni regrouper les fichiers.

## Avant de commencer

- Terminez toute action dont la destination est déjà définie, notamment une importation ou un formulaire de paramètres.
- Repérez le nom de l’espace de travail à utiliser.
- Si les noms se ressemblent, repérez un fichier, un membre ou un volume de stockage connu à vérifier après le changement.
- Gardez à l’esprit que votre rôle peut varier selon l’espace de travail, et donc les menus aussi.

## Étapes : passer à un autre espace de travail

1. Sélectionnez le nom de l’espace de travail en haut de la barre latérale gauche.
2. Sous **Espaces de travail**, trouvez le nom voulu. Une coche indique l’espace de travail actif.
3. Sélectionnez l’espace de travail voulu.
4. Attendez la fin du changement d’espace et le chargement du tableau de bord.
5. Vérifiez le nouveau nom au-dessus de la barre latérale.
6. Avant d’importer ou de partager, ouvrez **Fichiers** et vérifiez un dossier ou un fichier connu. Avant de modifier les règles, ouvrez **Paramètres** et vérifiez aussi le nom de l’espace de travail.

<figure class="help-screenshot"><a href="/screenshots/workspace-switcher-navigation-2026-10-12.webp"><img src="/screenshots/workspace-switcher-navigation-2026-10-12.webp" alt="Sélecteur d’espace de travail de dosya affichant deux espaces de travail représentatifs, avec une coche à côté de l’espace actuellement actif." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>La coche indique l’espace de travail actif. Sélectionnez une autre ligne, attendez le chargement de son tableau de bord, puis vérifiez le nom de l’espace de travail avant toute action. <a href="/screenshots/workspace-switcher-navigation-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

Le nom choisi apparaît au-dessus de la barre latérale, son tableau de bord se charge et ses pages n’affichent que les données auxquelles votre statut de membre donne accès. Revenez à l’espace de travail précédent pour retrouver ses fichiers.

## Limites et séparation des espaces de travail

- Changer d’espace de travail ne copie, ne déplace ni ne supprime aucun fichier.
- Recherche, stockage utilisé, **Fichiers**, **Shared**, **Team**, **Integrations** et **Paramètres** dépendent de l’espace actif.
- Un rôle ou une restriction de dossier peut masquer des menus et fichiers visibles dans un autre espace.
- Les paramètres de profil et de sécurité du compte restent applicables au compte connecté.
- Un transfert déjà en attente vers une destination ne devient pas un déplacement sûr entre espaces de travail simplement parce que vous changez l’espace affiché.

## Dépannage

**Des fichiers semblent manquer.** Vérifiez le nom au-dessus de la barre latérale. Revenez à l’espace de travail où les fichiers ont été importés et consultez **Fichiers**.

**Une entrée de menu a disparu.** Comparez vos rôles dans les deux espaces de travail. Le nouvel espace de travail peut accorder moins de droits sur les pages ou dossiers.

**Un espace de travail manque dans le sélecteur.** Vérifiez que vous êtes toujours membre et que vous êtes connecté au bon compte. Un propriétaire peut avoir supprimé votre accès, ou une invitation peut encore être en attente.

**La page affiche toujours les anciennes données.** Attendez la fin du changement d’espace de travail, puis ouvrez l’espace de destination dans la barre latérale. Si le nom change mais pas les données, rechargez une fois la page et vérifiez l’état du service.

**Vous avez importé dans le mauvais espace de travail.** Gardez le fichier source, vérifiez la copie terminée et importez-le dans le bon espace. Changer d’espace ne déplace pas la copie existante. Supprimez la copie au mauvais endroit uniquement si vous en avez l’autorisation et après avoir confirmé le bon résultat.

## Guides associés

- [Se repérer dans l’application web](/account/navigate-web-app)
- [Importer des fichiers et des dossiers](/uploading/files-and-folders)
- [Créer et tester un lien de partage](/sharing/create-link)
- [Créer un espace de travail et choisir son emplacement de stockage](/workspaces/create-and-choose-region)
