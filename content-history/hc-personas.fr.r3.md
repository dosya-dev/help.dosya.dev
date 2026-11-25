---
{
  "articleId": "hc-personas",
  "locale": "fr",
  "revision": 3,
  "title": "Trouver et nommer des personnes avec Personas",
  "summary": "Activez le regroupement des visages sur votre appareil, nommez les personnes et gérez ou supprimez vos données.",
  "category": "files",
  "articleSlug": "personas",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "Traduction comparée le 08/11/2026 au guide anglais de révision 1 et à ses étapes. Les contrôles de la source sont décrits dans la vérification du guide anglais. Aucun essai avec un compte réel ni sur un appareil physique n’a été effectué pour cette traduction.",
  "related": [
    "hc-search-files",
    "hc-vault-overview",
    "hc-smart-search"
  ],
  "keywords": [
    "Personas",
    "reconnaissance des visages",
    "nommer une personne"
  ],
  "sourceRevision": 1,
  "sourceHash": "cee6866a6b055f430809dbf05e07ae0b2d01f110777d55a2190c7b39bcc49dac"
}
---
Personas regroupe les photos selon les personnes qu’elles montrent. Vous pouvez ensuite nommer ces personnes et retrouver leurs photos. La fonction est disponible avec tous les forfaits, y compris Gratuit. Elle reste désactivée tant que vous ne l’activez pas pour vous-même dans un espace de travail.

## Étapes : activer Personas

1. Sélectionnez l’espace de travail et ouvrez **Personas** dans la barre latérale de **Fichiers**.
2. Sélectionnez **Lancer la lecture sur cet appareil**.
3. Si l’application le demande, configurez votre mot de passe du Vault ou déverrouillez Vault avec celui que vous utilisez déjà. Conservez votre clé de récupération en lieu sûr. [En savoir plus sur Vault](/files/vault-overview).
4. Laissez dosya ouvert pendant que votre appareil lit les photos. La carte de progression indique le nombre de photos lues sur cet appareil.

Le résultat vous appartient. L’activation de Personas ne l’active pas pour les autres membres et ne partage pas vos noms ou groupes avec eux.

Utilisez **Suspendre** et **Reprendre** sur la carte de progression pour contrôler la lecture sur cet appareil. Si la page indique **Ce navigateur ne peut pas lire les photos. Vos autres appareils, si.**, utilisez un autre appareil compatible. Ce navigateur peut toujours afficher les personnes fournies par vos autres appareils.

Personas lit les images fixes auxquelles vous avez accès. Il exclut les vidéos, les fichiers Vault, les photos masquées ou verrouillées par mot de passe, les dossiers verrouillés, la corbeille et les dossiers que vous choisissez d’ignorer.

## Nommer et retrouver une personne

1. Ouvrez une personne dans **Personas**.
2. Sélectionnez **Ajouter un nom** à côté de la personne sans nom.
3. Saisissez un nom de 1 à 60 caractères, puis sélectionnez **Enregistrer** ou appuyez sur Entrée. Choisissez un nom qui n’est pas déjà attribué à une autre personne.
4. Utilisez la recherche en haut de l’application, ou Commande+K sur Mac et Ctrl+K sur Windows. Saisissez le début du nom, puis choisissez la personne sous **Personnes**. [En savoir plus sur la recherche](/files/search-files).

Pour renommer une personne, utilisez le crayon à côté de son nom. Vos noms et corrections sont synchronisés entre vos appareils connectés grâce à un index chiffré.

## Corriger un groupe

Si une photo montre une autre personne, ouvrez **Options de la photo** et choisissez **Pas cette personne** ou **Pas {name}**. Cela corrige le groupe sans supprimer la photo.

Si deux groupes correspondent à la même personne, ouvrez-en un et sélectionnez **Fusionner avec…**. Choisissez l’autre personne et vérifiez le nom et l’image de couverture indiqués dans la boîte de dialogue.

Sélectionnez **Changer l’image** pour choisir la photo représentative. Vous pouvez aussi utiliser **En faire l’image** dans le menu d’une photo.

## Supprimer une personne ou votre index

Pour retirer une seule personne, ouvrez sa page, sélectionnez **Supprimer la personne**, puis confirmez. Les données de son visage et son nom sont retirés de votre index. Ses photos restent présentes. L’index garde une trace des visages retirés pour éviter qu’une nouvelle lecture des mêmes photos ne recrée immédiatement cette personne.

Pour gérer Personas dans l’espace de travail, ouvrez **Paramètres Personas** :

- **Lire sur cet appareil** suspend ou reprend la lecture ici.
- Sous les dossiers ignorés, utilisez **Ajouter un dossier** pour exclure les photos d’un dossier.
- Désactiver **Personas dans cet espace de travail** ou sélectionner **Supprimer mes personnes de cet espace de travail** ouvre une confirmation. **Désactiver et supprimer** retire vos personnes, noms et corrections pour cet espace.

La suppression est répercutée sur vos autres appareils lors de leur prochaine synchronisation. Désactiver Personas ne supprime pas les photos.

## Données des visages et confidentialité

La lecture des visages se fait sur votre appareil. La reconnaissance des visages ne s’exécute pas sur les serveurs de dosya. Votre index de personnes est chiffré avant de quitter l’appareil. dosya ne peut pas lire les visages, groupes et noms conservés pour la synchronisation.

Votre mot de passe du Vault ou votre clé de récupération déverrouille la clé de cet index. Si vous perdez les deux, dosya ne peut pas restaurer vos noms et groupes. Vos appareils peuvent relire les photos pour créer un nouvel index.

Lisez la [Politique biométrique](https://dosya.dev/biometric-data-policy/) pour en savoir plus sur le traitement des données faciales, l’accès, la suppression et vos responsabilités si les photos montrent d’autres personnes. Selon cette politique, les données chiffrées supprimées peuvent rester dans les sauvegardes de récupération jusqu’à 30 jours.

## Résultat attendu

Après la lecture des photos admissibles par votre appareil, Personas affiche des groupes à nommer et à corriger. Vos appareils synchronisent l’index chiffré sans communiquer ces noms aux autres membres.

## Guides associés

- [Rechercher des fichiers dans le bon espace de travail](/files/search-files)
- [Comprendre dosya Vault](/files/vault-overview)
- [Rechercher avec Smart Search](/files/smart-search)
