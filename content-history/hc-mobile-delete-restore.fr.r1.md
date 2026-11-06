---
{
  "articleId": "hc-mobile-delete-restore",
  "locale": "fr",
  "revision": 1,
  "title": "Supprimer et restaurer un fichier cloud sur mobile",
  "summary": "Placez un fichier dans la corbeille de l’application mobile dosya, restaurez-le et comprenez quand la suppression définitive le retire du stockage cloud.",
  "category": "files",
  "articleSlug": "mobile-delete-restore",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Vérifié le 2026-10-14 dans le code source local actuel : actions de fichiers mobiles, écran Corbeille, mutation de restauration, confirmation de suppression définitive et espace de travail actif.",
  "related": [
    "hc-mobile-browse",
    "hc-mobile-permissions"
  ],
  "keywords": [
    "restaurer un fichier supprimé sur mobile",
    "corbeille de stockage cloud",
    "supprimer un fichier cloud",
    "récupération de fichiers mobiles",
    "restaurer un fichier dosya"
  ],
  "sourceRevision": 2,
  "sourceHash": "c3f5f76243ef0328a47d5b5c3f8dfd7327a510c53c03f7c8ab7a7327fc44a959"
}
---
Supprimer place d’abord le fichier dans la **Corbeille** de l’espace actif. Vous pouvez le restaurer dans l’application mobile tant qu’il y reste. L’action distincte de suppression définitive le retire du stockage cloud sans possibilité d’annulation.

<figure class="help-screenshot"><a href="/screenshots/mobile-trash-restore-map-2026-10-14.webp"><img src="/screenshots/mobile-trash-restore-map-2026-10-14.webp" alt="Schéma distinguant la flèche Restaurer mobile de la suppression définitive." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Schéma : dans la corbeille mobile, utilisez la flèche Restaurer pour récupérer et la corbeille rouge uniquement pour supprimer définitivement. <a href="/screenshots/mobile-trash-restore-map-2026-10-14.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Avant de commencer

Confirmez espace actif, nom exact et droits de suppression/restauration. Utilisez un élément jetable pour le premier test.

## Étapes : mettez un fichier à la corbeille

1. Ouvrez **Fichiers** et vérifiez l’espace dans l’en-tête.
2. Trouvez le fichier et vérifiez nom, taille et dossier.
3. Ouvrez ses actions, puis choisissez **Supprimer**.
4. Confirmez si demandé. dosya affiche **Déplacé vers la corbeille** après réussite.
5. Revenez à la liste et confirmez l’absence du fichier dans son dossier d’origine.

Pour une Live Photo, l’application peut proposer de garder la vidéo associée ou de supprimer les deux parties. Lisez bien ce choix : image fixe et mouvement peuvent être deux fichiers stockés distincts.

## Restaurez le fichier sur mobile

1. Ouvrez **Paramètres**, puis **Corbeille**.
2. Confirmez l’espace où le fichier a été supprimé : la corbeille dépend de l’espace actif.
3. Repérez l’élément par nom, taille et date.
4. Touchez sa flèche **Restaurer** de couleur d’accent. L’icône de corbeille voisine supprime définitivement.
5. Attendez **Restauration terminée**, revenez à **Fichiers** et actualisez le dossier d’origine.

<figure class="help-screenshot"><a href="/screenshots/deleted-items-2026-10-12.webp"><img src="/screenshots/deleted-items-2026-10-12.webp" alt="Vue des éléments supprimés dosya : fichiers et dossiers stockés dans le cloud jusqu’à leur suppression définitive." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>La vue des éléments supprimés au format ordinateur montre la même corbeille de l’espace. Son contenu utilise encore le stockage cloud jusqu’à suppression définitive. <a href="/screenshots/deleted-items-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

Le fichier restauré retrouve normalement son emplacement. Si le dossier parent n’existe plus, le serveur peut le restaurer à la racine de l’espace. Recherchez son nom exact s’il ne réapparaît pas à l’endroit attendu.

## Supprimez définitivement un fichier

Dans **Corbeille** sur mobile, touchez la corbeille rouge d’un fichier pour ouvrir **Supprimer définitivement ?**. La boîte indique le retrait du stockage et l’irréversibilité. **Vider**, en haut, retire tous les éléments actuellement listés dans la corbeille de cet espace après une confirmation distincte.

Supprimer définitivement peut libérer du stockage de l’espace. Restaurer le fichier ne crée pas de seconde copie et ne recompte pas ses octets : cela remet l’élément stocké à l’état actif.

## Résultat attendu

Le fichier redevient actif dans son dossier d’origine ou, si celui-ci n’existe plus, à la racine de l’espace de travail.

## Dépannage

**Le fichier manque dans la corbeille.** Vérifiez espace actif et réussite de la suppression. Si quelqu’un l’a déjà supprimé définitivement, dosya ne peut le restaurer.

**La restauration est refusée.** Le rôle peut interdire suppression et restauration de fichiers, ou un verrou de sauvegarde peut bloquer les changements. Faites confirmer vos droits par un propriétaire de l’espace et réessayez après levée du verrou.

**Le fichier restauré reste introuvable.** Recherchez son nom exact dans l’espace et vérifiez racine et dossier d’origine.

## Limites et points importants

La corbeille est propre à chaque espace de travail. La suppression définitive est irréversible ; les éléments à la corbeille occupent du stockage jusqu’à leur suppression définitive.

## Guides associés

- [Parcourir les fichiers sur mobile](/files/mobile-browse-files)
- [Gérer les autorisations mobiles](/account/mobile-permissions)
