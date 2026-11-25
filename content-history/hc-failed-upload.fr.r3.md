---
{
  "articleId": "hc-failed-upload",
  "locale": "fr",
  "revision": 3,
  "title": "Résoudre un échec d’importation",
  "summary": "Lisez l’erreur d’importation, réessayez tant que le fichier original est disponible ou utilisez Reprendre après rechargement, puis vérifiez la copie terminée.",
  "category": "troubleshooting",
  "articleSlug": "failed-upload",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Application web Chrome vérifiée avec API/D1/R2 isolés le 2026-10-11. Un vrai PUT d’importation interrompu a produit Erreur réseau ; connexion rétablie et nouvel essai. Rechargement pendant un autre PUT suspendu, refus d’un fichier différent, puis Reprendre avec l’original. Les deux exemples de 49 octets téléchargés correspondaient aux originaux. Captures locales réelles : file, Reprendre dans la liste flottante et transferts terminés. Reprise multipart, autres navigateurs, refus de l’espace de travail et production examinés dans le code source, sans test manuel.",
  "related": [
    "hc-upload-files",
    "hc-file-request"
  ],
  "keywords": [
    "importation échouée",
    "importation bloquée",
    "réessayer",
    "Reprendre",
    "interrompu",
    "recharger",
    "fichier source",
    "connexion",
    "quota de stockage",
    "autorisation"
  ],
  "sourceRevision": 1,
  "sourceHash": "4fb779a1532805e0d0b1638a36350938e35e742ca485deeecdd0ad221b7200f7"
}
---
Lisez le message dans **Importations → File d’importation**. Corrigez la cause, puis choisissez **Réessayer** tant que l’onglet détient le fichier original. Après interruption par rechargement, utilisez **Reprendre** dans la liste d’importation en bas à droite et resélectionnez l’original. Vérifiez la copie terminée à destination avant de supprimer votre source.

## Avant de commencer

- Gardez l’original disponible sur l’appareil. Une ligne en file ou une barre de progression ne prouve pas la fin de la copie cloud.
- Notez l’erreur exacte, l’heure approximative, le nom et l’espace ou le dossier prévu. Survolez au besoin une erreur tronquée pour la lire en entier.
- Vérifiez l’espace sélectionné et **Options d’importation → Dossier**. Un élément déjà en file garde sa destination ; changer de dossier affecte les nouvelles importations.
- Ces étapes concernent les importations connectées ordinaires. Les [demandes de fichiers](/sharing/file-request) anonymes ont leurs propres règles d’expiration, type, taille et nombre.
- Gardez l’onglet ouvert et l’ordinateur éveillé pour tester. Ne fermez pas pour rafraîchir une progression bloquée : cela peut imposer une nouvelle sélection de la source.

## Étapes : diagnostiquez une importation échouée ou bloquée

1. **Ouvrez Importations dans la barre latérale.** Repérez la ligne dans **File d’importation**. Une erreur donne sa cause et **Réessayer**. La petite liste en bas à droite indique aussi la progression et les actions ; développez-la avec sa flèche.
2. **Distinguez Dans la file d’attente, Erreur et Interrompu.** L’attente peut venir d’un autre transfert occupant les places. Un transfert actif affiche le nombre d’octets ou le pourcentage transféré. Une erreur doit être corrigée. Interrompu dans la liste en bas à droite signifie que l’onglet a de nouveau besoin de la source.
3. **Vérifiez la connexion réseau et le compte.** Rétablissez le réseau et connectez-vous si demandé. Si tous les petits tests échouent, vérifiez aussi [l’état du service](https://status.dosya.dev). Un seul échec ne prouve pas une panne générale.
4. **Vérifiez le refus avant de réessayer.** Pour un problème de droits ou de dossier, faites confirmer l’autorisation d’importation et la destination par le propriétaire de l’espace de travail. Pour un problème de stockage, de taille ou de type, corrigez d’abord la limite. Réessayer ne change ni votre rôle ni votre capacité de stockage.
5. **Évitez les doublons.** Conservez la ligne de l’importation en échec jusqu’à avoir vérifié sa destination et son résultat. Ne rajoutez pas le même gros fichier tant qu’une autre tentative peut encore transférer.

<figure class="help-screenshot">
  <a href="/screenshots/upload-error-retry-2026-10-11.webp">
    <img src="/screenshots/upload-error-retry-2026-10-11.webp" alt="Page Importer des fichiers : Erreur réseau pour recovery-example.txt, Réessayer dans File d’importation et Tout réessayer." width="1160" height="800" loading="lazy" decoding="async" />
  </a>
  <figcaption>L’importation de l’exemple affiche l’erreur <strong>Erreur réseau</strong>. Lisez la cause dans <strong>File d’importation</strong>, puis utilisez <strong>Réessayer</strong> après rétablissement de la connexion. <a href="/screenshots/upload-error-retry-2026-10-11.webp">Ouvrir la capture en taille réelle</a>.</figcaption>
</figure>

## Étapes : réessayez dans l’onglet actuel

1. **Corrigez la cause.** Rétablissez la connexion réseau après une coupure. Résolvez le problème de droits ou de règles avant de réessayer une importation refusée par l’espace de travail.
2. **Choisissez Réessayer sur la ligne.** Utilisez **Réessayer** à côté du nom dans File d’importation, ou la flèche circulaire Réessayer en bas à droite.
3. **Utilisez Tout réessayer à bon escient.** L’action relance les échecs dont les sources restent dans l’onglet. Après rechargement, elle passe les erreurs conservées à **Interrompu** pour utiliser Reprendre et resélectionner les originaux.
4. **Attendez Terminé.** Vérifiez la destination via **Voir le fichier** ou **Aller à l’emplacement** sur la ligne terminée. Ouvrez votre copie et confirmez la version attendue.

Si Réessayer est désactivé, l’onglet ne détient plus la source. L’infobulle demande de rajouter le fichier. **Tout réessayer** peut aussi passer les erreurs conservées à Interrompu dans la liste flottante ; suivez ensuite Reprendre ci-dessous. Le seul libellé Réessayer au clic droit ne prouve pas la disponibilité de la source.

## Étapes : reprenez après rechargement

1. **Repérez Interrompu dans la liste en bas à droite.** Recharger conserve les entrées récentes, pas les objets File des fichiers en mémoire. La page File d’importation peut montrer une ligne neutre ; la liste en bas à droite propose **Reprendre**.

<figure class="help-screenshot">
  <a href="/screenshots/upload-interrupted-resume-2026-10-11.webp">
    <img src="/screenshots/upload-interrupted-resume-2026-10-11.webp" alt="Après rechargement, resume-example.txt est Interrompu ; Reprendre figure dans la liste d’importation en bas à droite." width="1160" height="800" loading="lazy" decoding="async" />
  </a>
  <figcaption>Trouvez <strong>Interrompu → Reprendre</strong> dans la <strong>liste d’importation en bas à droite</strong>. La file principale ne propose pas ce sélecteur de fichier source. <a href="/screenshots/upload-interrupted-resume-2026-10-11.webp">Ouvrir la capture en taille réelle</a>.</figcaption>
</figure>

2. **Choisissez Reprendre.** Sélectionnez l’original sur votre appareil dans le sélecteur système.
3. **Vérifiez tout écart.** Le nom et la taille doivent correspondre à la ligne. Sinon, l’application indique **Ce fichier ne correspond pas : son nom ou sa taille diffère.** Resélectionnez le bon original ; ne renommez pas un fichier sans rapport pour passer le contrôle.
4. **Laissez finir l’importation.** Un petit fichier en une requête recommence son transfert. Une importation multipart avec une session sauvegardée valide peut réutiliser les parties enregistrées côté serveur. Reprendre ne garantit pas la validité de toutes les sessions interrompues.
5. **Vérifiez la copie terminée.** Cherchez **Terminé**, puis Voir le fichier ou Aller à l’emplacement. Pour un travail important, comparez votre copie à destination à l’original avant de supprimer la source.

<figure class="help-screenshot">
  <a href="/screenshots/upload-recovered-2026-10-11.webp">
    <img src="/screenshots/upload-recovered-2026-10-11.webp" alt="Deux exemples terminés dans la file d’importation : Terminé, Voir le fichier et Aller à l’emplacement." width="1160" height="800" loading="lazy" decoding="async" />
  </a>
  <figcaption>Les deux exemples affichent <strong>Terminé</strong>. <strong>Voir le fichier</strong> et <strong>Aller à l’emplacement</strong> permettent de vérifier la destination prévue. <a href="/screenshots/upload-recovered-2026-10-11.webp">Ouvrir la capture en taille réelle</a>.</figcaption>
</figure>

## Résultat attendu

L’importation relancée se termine après correction ou donne une erreur plus précise. Une importation interrompue peut continuer après resélection de l’original si la session et la destination restent valides. Le fichier terminé apparaît dans le bon espace et dossier.

Vérifiez aussi la destination réelle. Une progression à 100 %, une entrée en file ou une erreur masquée ne prouve pas que le bon fichier et sa bonne version y sont disponibles.

## Limites et actions à manier avec soin

- **Reprendre vérifie le nom et la taille, pas l’identité.** Un autre fichier de mêmes nom et taille peut passer. Choisissez le vrai original, non modifié pendant la reprise.
- Les entrées récentes sont stockées dans ce navigateur. Son stockage peut être indisponible ou effacé ; seules les plus récentes restent. Se déconnecter efface l’état des importations. Un autre navigateur ne reprend pas cette liste.
- **Effacer les éléments terminés** dans la file et **Effacer** dans la liste flottante masquent aussi les échecs et annulations, sans corriger la cause ni prouver une réussite. Gardez le message jusqu’à avoir relevé les informations utiles.
- **Annuler** termine ce transfert. Ce n’est pas un état Interrompu récupérable : démarrez une nouvelle importation après annulation volontaire si le fichier reste nécessaire.
- Une session multipart sauvegardée peut expirer ou être refusée. Ne promettez pas la reprise après modification de la source, retrait des droits ou disparition de la destination.
- L’importation ordinaire diffère du processus de chiffrement côté client de Vault. Ces commandes ne convertissent pas un fichier en contenu Vault.

## Dépannage

**Réessayer donne la même erreur.** La cause peut persister. Revérifiez le message, l’espace, le dossier, le rôle et les règles de stockage ou de fichier. Les clics répétés ne lèvent pas un refus.

**La progression semble bloquée.** Vérifiez le nombre d’octets transférés, la connexion et les places occupées par les transferts actifs. Un élément peut attendre une autre importation. Gardez l’onglet ouvert ; après correction des restrictions, testez un petit fichier inoffensif dans la même destination.

**Reprendre manque.** Développez la liste en bas à droite. Si la ligne affiche Erreur après rechargement, utilisez Tout réessayer pour permettre la sélection de la source. Si elle est effacée, annulée ou liée à un ancien compte connecté, vérifiez d’abord la copie à destination, puis ajoutez l’original via Importations.

**Nom et taille correspondent, mais le contenu a changé.** Ce contrôle n’est pas une preuve. Utilisez un fichier original intact si disponible. Si vous ne pouvez l’identifier, gardez les versions et demandez de l’aide en privé avant de compter sur une reprise partielle.

**Une demande refuse le même fichier.** Vérifiez ses règles et contactez son propriétaire. Les importations dans l’espace de travail avec un compte connecté et les demandes adressées aux destinataires ont des restrictions distinctes.

**Le petit exemple passe, mais l’original échoue.** Signalez cet écart, l’erreur exacte, la taille et le type approximatifs, les versions du navigateur et du système, l’heure et la destination. Commencez par [l’assistance privée](https://app.dosya.dev/support) ou [contactez l’assistance](https://dosya.dev/contact/) si la connexion au compte échoue. Excluez les mots de passe, les clés, les liens privés et le fichier original des questions publiques.

## Questions fréquentes

### Actualiser reprend-il automatiquement l’importation ?

Non. Le rechargement fait perdre le fichier source en mémoire. Un élément actif devient Interrompu et nécessite Reprendre avec l’original.

### Faut-il resélectionner chaque fichier dont l’importation a échoué ?

Non. Réessayer fonctionne tant que l’onglet garde l’objet File du fichier. Après rechargement, resélectionnez la source avant un nouveau transfert.

### Effacer les éléments terminés supprime-t-il les fichiers cloud ?

Non. Cela retire les entrées de file. Supprimer les fichiers cloud est une autre action dans Fichiers.

### Supprimer mon original dès que la barre atteint 100 % ?

Gardez-le jusqu’à ce que la file confirme la fin de l’importation et que vous ayez vérifié la copie à destination et sa version.

## Guides associés

- [Importer des fichiers et des dossiers](/uploading/files-and-folders)
- [Recevoir des fichiers clients par une demande](/sharing/file-request)
- [Comprendre les échecs de grosses importations](https://dosya.dev/blog/why-large-uploads-fail)
