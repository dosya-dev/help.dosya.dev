---
{
  "articleId": "hc-workspace-folder-access",
  "locale": "fr",
  "revision": 1,
  "title": "Limiter un membre de l’espace de travail à un dossier",
  "summary": "Limitez un membre à un dossier et son contenu dans l’application web, la synchronisation de bureau, WebDAV et la passerelle S3.",
  "category": "workspaces",
  "articleSlug": "folder-access",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Boîte de dialogue d’accès aux dossiers de la page Équipe et ancrage de dossier côté serveur examinés dans l’application web, l’API et les tests locaux actuels le 12/10/2026. Données de capture isolées. Aucun membre de production restreint.",
  "related": [
    "hc-workspace-roles",
    "hc-workspace-activity",
    "hc-organize-files"
  ],
  "keywords": [
    "accès aux dossiers",
    "restreindre un membre",
    "limite de dossier",
    "accès d’équipe",
    "dossier WebDAV",
    "dossier S3"
  ],
  "sourceRevision": 1,
  "sourceHash": "4cbd2afa26302658b79c1bd03fa0c72f0feb90e1f4552e53783f43bb71f7d1a7"
}
---
Une restriction de dossier limite un membre à un dossier choisi et à toute son arborescence. Utilisez-la pour un client, un prestataire ou une équipe projet qui doit travailler dans une branche de l’espace de travail sans voir le reste des fichiers.

Ce réglage s’applique avec le rôle du membre. Le rôle définit les actions autorisées, la restriction de dossier définit le périmètre visible.

## Avant de commencer

- Sélectionnez le bon espace de travail et ouvrez **Équipe**.
- Vous devez détenir **Gérer les rôles**.
- La cible doit être un autre membre non propriétaire. Vous ne pouvez restreindre ni votre compte ni le propriétaire de l’espace de travail.
- Créez et organisez d’abord le dossier de destination. Il doit appartenir au même espace de travail et ne pas être dans la corbeille.
- Examinez le rôle du membre avant de limiter son accès à un dossier. Cette restriction n’ajoute aucun droit d’importation, de téléchargement, de partage ou de suppression.
- Prévenez le membre avant le changement : les pages hors du périmètre restreint deviennent indisponibles.

## Étapes : limiter un membre à un dossier

1. Ouvrez **Équipe** et trouvez le membre sous **Membres**.
2. À droite de sa ligne, sélectionnez le bouton de dossier dont l’infobulle est **Définir l’accès aux dossiers**.
3. Dans **Accès aux dossiers**, sélectionnez **Choisir un dossier…**.
4. Parcourez l’arborescence de l’espace de travail, choisissez le dossier racine que le membre doit voir et confirmez.
5. Lisez **Conséquences pour ce membre**. Vérifiez que le périmètre choisi correspond au projet voulu.
6. Sélectionnez **Enregistrer**.
7. Vérifiez la colonne du rôle du membre. Le nom du dossier choisi apparaît sous le rôle à la place de **Tout l’espace de travail**.
8. Demandez au membre d’actualiser ou de reconnecter son client et de vérifier l’accès aux fichiers prévus.

<figure class="help-screenshot">
  <a href="/screenshots/workspace-folder-access-dialog-2026-10-12.webp">
    <img src="/screenshots/workspace-folder-access-dialog-2026-10-12.webp" alt="Boîte Accès aux dossiers de dosya pour Maya Chen : Choisir un dossier… et explication du périmètre dans l’application web, WebDAV et la passerelle S3." width="1440" height="1000" loading="lazy" decoding="async" />
  </a>
  <figcaption>Sélectionnez Choisir un dossier…, choisissez la racine autorisée, lisez l’explication du périmètre et enregistrez. <a href="/screenshots/workspace-folder-access-dialog-2026-10-12.webp">Voir la capture en taille réelle</a>.</figcaption>
</figure>

## Ce qui change pour le membre

Après enregistrement, le membre voit le dossier choisi et ses descendants dans l’application web, la synchronisation de bureau, WebDAV et la passerelle S3. Son tableau de bord, ses résultats de recherche et ses vues de liens de partage se limitent à cette arborescence.

Les paramètres de l’espace de travail, la page Équipe et le journal d’activité complet restent indisponibles pour un membre limité à un dossier. Les données d’administration ou d’audit hors du dossier ne donnent ainsi pas un autre aperçu de l’espace.

<figure class="help-screenshot">
  <a href="/screenshots/workspace-team-overview-2026-10-12.webp">
    <img src="/screenshots/workspace-team-overview-2026-10-12.webp" alt="Tableau des membres dosya : Tout l’espace de travail sous deux rôles et Client review sous un rôle personnalisé limité à un dossier." width="1440" height="1000" loading="lazy" decoding="async" />
  </a>
  <figcaption>Le texte sous le rôle de chaque membre indique Tout l’espace de travail ou le dossier qui sert d’ancrage à son accès. <a href="/screenshots/workspace-team-overview-2026-10-12.webp">Voir la capture en taille réelle</a>.</figcaption>
</figure>

## Étapes : modifier ou lever la restriction

1. Revenez dans **Équipe** et ouvrez **Accès aux dossiers** pour le même membre.
2. Pour déplacer la limite, effacez le dossier actuel, choisissez-en un autre et enregistrez.
3. Pour rétablir la visibilité de tout l’espace de travail, sélectionnez **Effacer**, ne sélectionnez aucun dossier et sélectionnez **Enregistrer**.
4. Vérifiez que la ligne du membre affiche le nouveau dossier ou **Tout l’espace de travail**.
5. Demandez au membre d’actualiser ou de se reconnecter avant de tester ce périmètre.

## Résultat attendu

Selon son rôle, le membre peut ouvrir le dossier choisi et ses descendants. Les éléments ailleurs dans l’espace de travail n’apparaissent pas dans les vues web, de bureau et de protocoles prises en charge.

La ligne Équipe consigne la limite. Le journal d’activité de l’espace de travail enregistre le changement d’accès aux dossiers pour examen ultérieur.

## Limites et comportement

- Un membre peut avoir une seule restriction de dossier racine. Le dossier choisi inclut ses descendants.
- Le propriétaire de l’espace de travail ne peut être restreint.
- Vous ne pouvez vous restreindre vous-même : cela pourrait retirer l’accès nécessaire pour annuler le changement.
- Le dossier choisi doit être actif et appartenir au même espace de travail.
- La restriction ne copie ni ne déplace de fichiers.
- Elle n’accorde aucun droit absent du rôle du membre.
- Déplacer, supprimer ou réorganiser le dossier choisi peut modifier ce que le membre peut atteindre. Vérifiez l’accès du membre après tout changement de structure.
- Les clés API et intégrations existantes restent soumises à leurs propres identifiants et conditions. Vérifiez l’identité et le périmètre voulus, sans supposer qu’un réglage du membre modifie tous les identifiants sans lien avec ce membre.

## Dépannage

**Le bouton de dossier manque.** Vous n’avez pas **Gérer les rôles**, la ligne est la vôtre ou la cible est le propriétaire.

**Le dossier ne peut être choisi.** Vérifiez qu’il appartient à l’espace de travail actif et n’est pas dans la corbeille. Restaurez-le ou recréez-le avant de le choisir.

**Le membre voit une zone vide.** Vérifiez le dossier nommé dans Équipe, la présence d’éléments actifs dans ce dossier et les droits de page et de fichier requis dans le rôle du membre.

**Le membre voit encore d’anciens résultats.** Faites-lui actualiser l’application web et reconnecter ses clients de bureau ou de protocoles. Les caches d’autorisations et d’adhésion peuvent prendre un peu de temps pour converger entre connexions actives.

**Le membre ne peut ouvrir Équipe, Paramètres ou Activité.** C’est normal pour un membre limité à un dossier. Un administrateur ayant accès à tout l’espace de travail doit effectuer ces tâches.

## Questions fréquentes

### Peut-on choisir plusieurs dossiers sans lien entre eux ?

Non. Choisissez un dossier parent commun ou réorganisez l’espace de travail pour placer les dossiers requis sous une seule racine contrôlée.

### Le membre restreint peut-il créer des sous-dossiers ?

Seulement si son rôle accorde les droits de dossier et d’importation requis. Tout élément créé reste dans l’arborescence restreinte.

### Lever la restriction change-t-il le rôle du membre ?

Non. Cela rétablit le périmètre de tout l’espace de travail sans changer le rôle attribué.

## Guides connexes

- [Choisir des rôles intégrés et personnalisés d’espace de travail](/workspaces/roles)
- [Lire l’activité et les détails d’audit de l’espace de travail](/workspaces/activity)
- [Organiser les fichiers avec des dossiers et des groupes](/files/organize-files)
