---
{
  "articleId": "hc-workspace-create-custom-role",
  "locale": "fr",
  "revision": 1,
  "title": "Créer un rôle personnalisé dans un espace de travail",
  "summary": "Créez un rôle personnalisé d’espace de travail : autorisations précises, conditions d’accès et limites d’usage. Vérifiez ensuite qu’il peut être attribué.",
  "category": "workspaces",
  "articleSlug": "workspace-create-custom-role",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Sources vérifiées localement le 14/10/2026 : éditeur de rôles personnalisés, registre des autorisations, API de création/modification des rôles, plafond des droits accordables, validation des entrées et tests d’intégration des rôles. Aucun rôle créé en production.",
  "related": [
    "hc-workspace-roles",
    "hc-workspace-change-role"
  ],
  "keywords": [
    "créer un rôle personnalisé dans un espace de travail",
    "autorisations des rôles personnalisés",
    "conditions d’accès à l’espace de travail",
    "rôles du stockage cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "f8c6b874040d41c4d8ea7924ca8b436a99f948a5974df466014ecd194f65d3eb"
}
---
Un rôle personnalisé associe les autorisations de l’espace de travail à des restrictions facultatives de réseau, d’horaires et d’usage. Créez-en un si les rôles intégrés Propriétaire, Admin, Membre et Lecteur donnent trop ou trop peu de droits pour la tâche.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/workspace-create-custom-role-workflow-map-2026-10-14.webp" data-light-href="/screenshots/workspace-create-custom-role-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/workspace-create-custom-role-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/workspace-create-custom-role-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/workspace-create-custom-role-workflow-map-2026-10-14.webp" alt="Création d’un rôle personnalisé d’espace de travail : nom, autorisations, conditions d’accès, limites d’usage et vérification avant attribution." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Définissez les seules autorisations utiles, ajoutez les restrictions nécessaires et enregistrez le rôle avant de l’attribuer à une personne. <a class="workflow-map-full" href="/screenshots/workspace-create-custom-role-workflow-map-2026-10-14.webp" data-light-href="/screenshots/workspace-create-custom-role-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/workspace-create-custom-role-workflow-map-2026-10-14-dark.webp">Voir la capture en taille réelle</a>.</figcaption></figure>

## Conditions et limites

Le créateur doit appartenir à l’espace de travail et disposer de **Gérer les rôles**. Il ne peut activer que ses propres autorisations. Les lignes au-delà de ce plafond sont désactivées avec **Vous ne disposez pas de cette autorisation et ne pouvez donc pas l’accorder.** Si une requête périmée ou forgée contourne l’interface, le serveur nomme les clés non autorisées.

Choisissez un nom de 1 à 50 caractères. Un nouveau rôle personnalisé est propre à l’espace de travail et toutes ses autorisations sont désactivées au départ. L’enregistrer ne l’attribue à aucun membre actuel ou invité.

L’éditeur répartit 36 commandes entre **Fichiers**, **Dossiers**, **Partage**, **Équipe**, **Identité de l’espace de travail**, **Limites de l’espace de travail**, **Paramètres généraux**, **Gestion des fichiers**, **Accès aux pages** et **Accès aux protocoles**. Une capacité et sa page peuvent être distinctes : **Créer des liens de partage** et **Accéder aux liens partagés** couvrent des étapes différentes du processus.

## Étapes

1. Ouvrez **Équipe**, puis **Créer un rôle sur mesure** dans le **Guide des rôles**, ou la section des rôles dans **Paramètres de l’espace**.
2. Dans **Identité du rôle**, saisissez un **Nom du rôle** précis, par exemple `External reviewer`.
3. Sous **Autorisations**, activez uniquement les actions et pages nécessaires. Vérifiez surtout les commandes destructives : **Supprimer n’importe quel fichier**, **Gérer les rôles**, **Verrouiller des fichiers et dossiers** et **Masquer des fichiers et dossiers**.
4. Pour limiter le réseau, saisissez des valeurs CIDR séparées par des virgules dans **Plages IP autorisées**. REST et la synchronisation vérifient l’adresse de la requête. WebDAV et S3 appliquent la même condition à leurs passerelles. SFTP refuse l’accès aux rôles avec liste d’IP autorisées, car sa passerelle ne peut vérifier l’adresse d’origine du membre.
5. Au besoin, activez **Limiter aux horaires autorisés**, puis choisissez le fuseau horaire, les jours de la semaine et les heures de début et de fin.
6. Sous **Limites d’utilisation**, laissez un champ vide pour ne pas fixer de limite, ou fixez des valeurs positives pour **Appels par minute**, **Données sortantes par jour (Go)**, **Taille maximale du fichier (Mo)** et **Nombre maximal de transferts simultanés**.
7. Sélectionnez **Créer un rôle** et attendez **Rôle créé — Votre nouveau rôle peut désormais être attribué.**
8. Dans **Rôles existants**, vérifiez que la nouvelle ligne porte la mention **sur mesure** et que le nombre d’autorisations actives correspond à votre vérification.

<figure class="help-screenshot"><a href="/screenshots/workspace-custom-role-editor-2026-10-12.webp"><img src="/screenshots/workspace-custom-role-editor-2026-10-12.webp" alt="Éditeur de rôle personnalisé : identité, autorisations par catégorie, conditions d’accès facultatives et limites d’utilisation." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>L’éditeur enregistre ensemble autorisations et restrictions. Un champ d’usage vide laisse cette mesure sans limite au niveau du rôle. <a href="/screenshots/workspace-custom-role-editor-2026-10-12.webp">Voir la capture en taille réelle</a>.</figcaption></figure>

## Combinaison des restrictions

Les conditions du rôle s’appliquent à tous les membres qui le détiennent. Les restrictions de chaque clé API et du rôle se cumulent : aucune ne peut élargir les accès permis par l’autre. Les quatre limites d’usage couvrent tous les protocoles. La liste d’IP autorisées régit REST, la synchronisation, WebDAV et S3. Elle rend SFTP indisponible pour ce rôle, car SFTP ne peut vérifier l’adresse d’origine du client.

Créer la définition n’avertit personne, car le rôle n’a pas encore de titulaire. Si un administrateur modifie ensuite les autorisations d’un rôle personnalisé attribué, tous ses titulaires reçoivent une notification dans l’application détaillant les droits gagnés et perdus. Modifier les conditions ou limites d’usage ne déclenche pas actuellement cet avis de changement d’autorisations.

## Corriger une erreur de création

- **Role name is required** signifie que le nom est vide après retrait des espaces en début et fin.
- **Role name too long (max 50)** demande un nom plus court.
- **You don't have permission to manage roles** signifie que votre rôle n’a pas **Gérer les rôles**.
- **You can't grant permissions you don't hold yourself: ...** liste les droits au-delà de votre plafond. Désactivez-les ou demandez au propriétaire de créer le rôle.
- **Serveur inaccessible. Vérifiez votre connexion, puis réessayez.** Rien n’a été confirmé. Rétablissez la connexion et soumettez à nouveau.

Pour supprimer un rôle personnalisé, attribuez d’abord d’autres rôles à tous ses membres et révoquez chaque invitation en attente ou lien d’invitation actif qui l’utilise. La suppression efface définitivement sa définition : procédez aux réattributions avant ce nettoyage.

## Résultat attendu

Le rôle personnalisé apparaît dans **Rôles existants** avec le nombre d’autorisations prévu. Il conserve ses conditions d’accès et limites chiffrées et figure dans les sélecteurs de rôles des membres et invitations admissibles.

## Guides connexes

- [Comprendre les rôles](/workspaces/roles)
- [Changer le rôle d’un membre](/workspaces/workspace-change-role)
