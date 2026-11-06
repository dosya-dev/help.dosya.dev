---
{
  "articleId": "hc-search-files",
  "locale": "fr",
  "revision": 1,
  "title": "Rechercher des fichiers dans le bon espace de travail",
  "summary": "Recherchez les noms de fichiers et dossiers dans la vue Fichiers de l’espace actif, puis effacez ou ajustez les filtres si un élément manque.",
  "category": "files",
  "articleSlug": "search-files",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Page Fichiers anglaise et code web/API actuels vérifiés le 2026-10-14. La capture locale isolée utilise des données API maîtrisées et confirme la recherche de roadmap dans Acme Studio. Code et tests confirment la requête de nom différée, le périmètre espace/dossier/filtre/groupe, la réinitialisation à la première page, la normalisation de casse, le traitement littéral du pourcentage et du souligné, les contrôles de visibilité par masquage, verrou et rôle. L’indexation du contenu et les résultats entre espaces n’ont pas été observés ni revendiqués. Ajout d’un schéma d’interface propre à la tâche, issu des commandes vérifiées. Visuel et textes répétés relus selon les instructions existantes du guide et le sujet de la capture ; migration : apps/help/scripts/rewrite-task-copy.mjs. Aucun comportement produit ni image modifiés.",
  "related": [
    "hc-organize-files",
    "hc-move-rename",
    "hc-navigate-web-app",
    "hc-contact-support"
  ],
  "keywords": [
    "rechercher des fichiers",
    "trouver un fichier",
    "nom de fichier",
    "recherche de dossiers",
    "recherche dans l’espace",
    "périmètre de recherche",
    "résultat de recherche absent",
    "filtres"
  ],
  "sourceRevision": 3,
  "sourceHash": "2d2d6ba1427089ba692e97530e5dd5c82b6f6d6fc0adeb353307cf465f75302e"
}
---
Ouvrez **Fichiers** dans l’espace censé contenir l’élément, puis le petit champ **Rechercher des fichiers…** de sa barre d’outils. Il recherche les noms de fichiers et dossiers dans la vue actuelle, sans chercher leur contenu ni réunir tous les espaces en une liste.

Le grand champ d’en-tête peut chercher des destinations plus larges : paramètres, intégrations et aide. Utilisez celui de la barre d’outils Fichiers pour limiter la liste affichée sur la page.

<figure class="help-screenshot"><a href="/screenshots/file-search-scope-map-2026-10-14.webp"><img src="/screenshots/file-search-scope-map-2026-10-14.webp" alt="Schéma en quatre étapes : espace de travail, vue Fichiers, requête de nom et vérification du résultat de recherche." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Schéma d’interface : choisissez l’espace et la vue Fichiers avant de saisir un nom. <a href="/screenshots/file-search-scope-map-2026-10-14.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Avant de commencer

- Vérifiez le nom de l’espace dans le sélecteur en haut à gauche.
- Vérifiez le fil d’Ariane du dossier et la sélection latérale. Le dossier, le filtre de type et le groupe changent la vue limitée par la recherche.
- Commencez par une partie distinctive du nom, pas un chemin complet supposé.
- Un autre membre peut avoir accès à un élément invisible pour vous. Les résultats suivent les règles de rôle, de masquage et de verrou de dossier.
- Si l’élément a pu être supprimé, recherchez dans la vue **Supprimé le** appropriée seulement si votre rôle y donne accès.

## Étapes : recherchez dans la vue Fichiers actuelle

1. Ouvrez **Fichiers**.
2. Choisissez le bon espace de travail.
3. Pour chercher à sa racine, choisissez l’icône d’accueil et **Tout**. Pour un seul dossier, type ou groupe, ouvrez d’abord cette vue.
4. Saisissez une partie du nom de fichier ou dossier dans **Rechercher des fichiers…**. dosya attend brièvement pendant la frappe, puis repart de la première page des résultats.
5. Examinez les lignes restantes : comparez le nom, le type, la taille, la date et l’origine si ces colonnes sont disponibles.
6. Ouvrez le résultat pour vérifier qu’il s’agit du bon élément.
7. Videz le champ pour retrouver le dossier ou la vue filtrée actuelle.

<figure class="help-screenshot">
  <a href="/screenshots/search-files-results-2026-10-12.webp"><img src="/screenshots/search-files-results-2026-10-12.webp" alt="Page Fichiers dosya dans l’espace Acme Studio : roadmap saisi dans Search files et Q4 product roadmap.pdf comme seule ligne correspondante." width="1160" height="900" loading="lazy" decoding="async" /></a>
  <figcaption>La recherche de la barre d’outils limite la vue active par nom. L’espace reste Acme Studio et le PDF roadmap correspondant est la seule ligne affichée. <a href="/screenshots/search-files-results-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption>
</figure>

## Étapes : élargissez une recherche sans résultat

1. Videz le champ de recherche.
2. Choisissez l’icône d’accueil pour revenir à la racine de l’espace actuel.
3. Choisissez **Tout** si **Documents**, **Vidéos**, **Images**, **Partagés**, **Masqué**, **Supprimé le** ou un groupe est sélectionné.
4. Cherchez une partie plus courte et distinctive du nom. La casse est normalisée ; les majuscules ne devraient pas être décisives.
5. Parcourez les dossiers probables et répétez la recherche si l’élément n’est pas à la racine.
6. Changez d’espace seulement si l’élément lui appartient, puis cherchez-y de nouveau.
7. Si un autre membre voit l’élément et pas vous, demandez à un propriétaire de vérifier votre rôle, votre restriction au dossier, le masquage et le verrou de dossier.

## Résultat attendu

La liste Fichiers affiche les fichiers et dossiers dont le nom correspond à la requête dans la vue active. Vider la requête rétablit cette vue sans changer d’espace de travail.

Un résultat ouvre l’élément existant. La recherche ne crée pas de copie, ne le déplace pas et ne change pas ses droits.

## Limites de recherche et visibilité

- La recherche utilise l’espace actif ; elle ne renvoie rien d’un autre espace avant que vous y passiez.
- Un dossier courant limite la liste à ce dossier. Revenez à l’accueil ou ouvrez un autre dossier pour un élément situé ailleurs.
- Les filtres de type, les groupes et les vues Supprimé le et Masqué gardent leur périmètre pendant une recherche de nom.
- La requête compare les noms enregistrés de fichiers et dossiers. Ce guide ne revendique pas la recherche intégrale dans les PDF, documents, archives, images ou métadonnées multimédias.
- Les éléments masqués ou inaccessibles restent soumis à leurs règles de visibilité. La recherche ne contourne ni les règles de rôle, ni les restrictions au dossier, ni les verrous.
- Les caractères littéraux `%` et `_` sont des caractères du nom, pas des jokers de recherche.
- Changer la requête ramène à la page un : un ancien numéro de page ne peut pas masquer les premiers résultats.

## Dépannage

**Aucun fichier ne correspond.** Videz le champ, choisissez l’accueil et **Tout**, puis saisissez une partie plus courte du nom. Vérifiez si vous étiez dans un dossier, groupe ou filtre de type.

**Un fichier apparaît dans un espace mais pas l’autre.** Les contenus sont séparés. Passez à l’espace du fichier ; changer de contexte ne le déplace pas.

**Un collègue trouve le fichier et pas vous.** Comparez d’abord l’espace et le dossier exacts. Demandez ensuite à un propriétaire de vérifier l’accès, le masquage, le verrou et le rôle limité à un dossier.

**La recherche trouve le nom, pas les mots du document.** La recherche Fichiers décrite ici compare les noms. Ouvrez un aperçu compatible et ses commandes internes, ou téléchargez le fichier pour chercher dans une application locale adaptée.

**La liste semble trop limitée.** Effacez la vue Documents, Vidéos, Images, Partagés, Masqué, Supprimé le ou le groupe actif avant de chercher à nouveau.

**Un fichier renommé ne correspond plus à l’ancienne requête.** Cherchez son nouveau nom enregistré ; c’est celui qu’indexe et affiche la recherche de noms.

## Questions fréquentes

### Puis-je chercher des fichiers dans un autre espace ?

Oui, après être passé dans cet espace. La page Fichiers recherche dans un seul espace actif à la fois.

### Fichiers recherche-t-il le contenu des documents ?

Le processus décrit ici compare les noms de fichiers et dossiers. Il ne revendique pas d’indexation intégrale du contenu des documents.

### Pourquoi un fichier manque-t-il malgré son nom connu ?

Causes courantes : mauvais espace, autre dossier, filtre ou groupe actif, état Supprimé le/Masqué, restrictions d’accès. Élargissez la vue dans cet ordre avant de demander de l’aide.

## Guides associés

- [Organiser les fichiers par dossiers, favoris et groupes](/files/organize-files)
- [Déplacer et renommer des fichiers ou dossiers](/files/move-and-rename)
- [Naviguer dans l’application web](/account/navigate-web-app)
- [Contacter l’assistance avec des informations utiles](/troubleshooting/contact-support)
