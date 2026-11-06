---
{
  "articleId": "hc-folder-link",
  "locale": "fr",
  "revision": 1,
  "title": "Partager un dossier cloud avec un seul lien",
  "summary": "Créez et testez l’URL d’un dossier cloud : sous-dossiers évolutifs, éléments masqués ou verrouillés exclus, lecture seule et limites ZIP.",
  "category": "sharing",
  "articleSlug": "folder-link",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Code source examiné localement le 2026-10-14 dans apps/web/src/components/share-modal.tsx, apps/api/src/pages/api/folders/[id]/share.ts, apps/api/src/lib/share/create.ts, apps/api/src/lib/share/visibility.ts, apps/api/src/lib/share/lock-gate.ts, apps/api/src/pages/api/share/[token].ts, apps/api/src/pages/api/share/[token]/download.ts, apps/api/src/pages/api/share/[token]/download-all.ts, apps/api/src/lib/archive-entries.ts, apps/api/src/lib/share/egress.ts, apps/api/src/lib/share/download-session.ts et tests ciblés de partage de dossiers. Vérification des droits/règles de sous-arborescence, contenu dynamique, comptage des exclusions, verrouillage/masquage de racine et descendants, absence d’effet du déverrouillage personnel, lecture seule, plafonds de 10 000 entrées/5 Gio, 10 tentatives ZIP par heure, comptage par place d’archive et session d’aperçu, plafonds gratuits et résultats distincts par lien/par e-mail. La capture actuelle du partage de dossier reste exacte.",
  "related": [
    "hc-create-link",
    "hc-password-link",
    "hc-share-disable-downloads",
    "hc-revoke-link",
    "hc-file-request"
  ],
  "keywords": [
    "partager dossier cloud par lien",
    "URL partage dossier",
    "télécharger dossier partagé ZIP",
    "lien dossier lecture seule",
    "partager sous-dossiers en sécurité",
    "livraison dossier cloud"
  ],
  "sourceRevision": 4,
  "sourceHash": "0a8e505791c81482dfc709322f2a988969c19c29da6fd4a47150f4529e9db98e"
}
---
Le lien d’un dossier donne accès aux fichiers et sous-dossiers admissibles sous une même adresse. C’est une vue actualisée, pas un instantané : les ajouts peuvent apparaître et les descendants masqués ou en verrouillage complet sont exclus à chaque ouverture ou téléchargement.

## Avant de commencer

- Choisissez l’espace de travail voulu et terminez l’importation du contenu à livrer.
- Utilisez si possible un dossier dédié. Réutiliser un dossier de travail peut exposer les fichiers admissibles ajoutés après l’envoi de l’URL.
- Votre rôle doit inclure le droit **Créer des liens de partage** et permettre l’accès au dossier. Un membre limité à un dossier ne partage que les cibles de sa sous-arborescence.
- Un lien cible une arborescence. La boîte ne combine pas plusieurs dossiers, ni un dossier avec des fichiers sélectionnés séparément.
- Décidez si l’URL doit être publique, protégée par mot de passe, restreinte à des adresses e-mail désignées ou en lecture seule.

## Étapes

1. Ouvrez **Fichiers** et repérez le dossier depuis son répertoire parent. Choisissez **Partager** dans le menu de sa ligne/carte ou par clic droit.
2. Vérifiez le nom affiché. La boîte s’ouvre sur **Par e-mail** ; choisissez **Par lien** si quiconque détient l’adresse peut y accéder.
3. Vérifiez **Expire dans**. Choisissez **1 heure**, **24 heures**, **7 jours**, **30 jours**, **90 jours**, **Date personnalisée…** ou **Jamais**. L’espace de travail et le forfait gratuit peuvent raccourcir la durée enregistrée.
4. Ouvrez **Options avancées** au besoin :
   - **Mot de passe (facultatif)** exige au moins huit caractères.
   - **Lecture seule.** autorise la navigation et les aperçus admissibles sans ZIP du dossier ni téléchargement habituel de fichier.
   - **Retirer les métadonnées des photos.** retire lieu, appareil photo et date/heure de prise de vue des photos livrées, sans modifier les originaux.
   - **Limite de téléchargement (facultative)** accepte un entier de 1 à 10 000. Un ZIP **Download all** réussi consomme une place, pas une par fichier archivé. Ouvrir un aperçu admissible consomme aussi une place à sa première session d’octets, même en lecture seule ; les lectures Range suivantes du même fichier dans sa session signée d’une heure réutilisent cette place.
5. Lisez l’avis d’exclusion. Il compte les éléments masqués ou en verrouillage complet non partagés, chacun une seule fois, sans compter tous les descendants d’un dossier exclu.
6. Terminez le parcours choisi :
   - Avec **Par lien**, choisissez **Générer le lien**, attendez **Lien de partage créé**, copiez l’adresse avec l’icône, puis choisissez **Terminer**.
   - Avec **Par e-mail**, ajoutez au plus 50 adresses, décidez si **Seules ces personnes peuvent l’ouvrir.** reste coché et choisissez **Envoyer**. Lisez le nombre d’envois réussis et les adresses en échec. La boîte se réinitialise et se ferme sans afficher d’URL générée.
7. Ouvrez **Partagé → Par moi** et la ligne du dossier. Vérifiez côté propriétaire les paramètres et l’URL enregistrés ; les invitations par e-mail sont déjà parties.
8. Ouvrez l’adresse en privé, parcourez chaque sous-dossier prévu, vérifiez l’absence des branches protégées et passez les contrôles de mot de passe ou de code e-mail configurés.
9. Si les téléchargements sont permis, téléchargez un fichier représentatif. Utilisez **Download all** seulement si la consommation d’une place et la taille du ZIP vous conviennent. Avec une seule place, n’ouvrez ni aperçu ni archive pendant le test : augmentez la limite ou réservez l’unique session d’octets au destinataire.
10. Pour **Par lien**, transmettez l’adresse vérifiée, avec le mot de passe séparément si possible. Pour **Par e-mail**, corrigez les adresses en échec et relancez l’envoi sans attendre de résultat à copier puis fermer avec Terminer.

<figure class="help-screenshot">
  <a href="/screenshots/folder-share-2026-10-10.webp">
    <img src="/screenshots/folder-share-2026-10-10.webp" alt="Boîte Partager du dossier Client delivery, Par lien choisi, avis d’exclusion d’un élément masqué ou verrouillé et bouton Générer le lien prêt." width="454" height="442" loading="lazy" decoding="async" />
  </a>
  <figcaption>Ce partage de dossier exclut un descendant protégé ; examinez le nombre d’exclusions avant <strong>Générer le lien</strong>, puis vérifiez l’arborescence en privé. <a href="/screenshots/folder-share-2026-10-10.webp">Agrandir la capture d’écran</a>.</figcaption>
</figure>

## Résultat attendu

L’URL testée ouvre l’arborescence actualisée du dossier voulu, exclut tous les descendants protégés annoncés et ne propose que les aperçus ou téléchargements permis par les paramètres du lien et de la cible. Le destinataire ne devient pas membre de l’espace de travail.

## Ce que reçoivent les destinataires

La page publique liste les descendants admissibles sans faire du visiteur un membre de l’espace de travail. Le contenu admissible ajouté sous la racine partagée peut apparaître par la même URL active. Renommages et déplacements internes sont pris en compte lors de la nouvelle lecture du dossier.

Les éléments suivants ne sont pas livrés normalement :

- Les fichiers et dossiers masqués, ainsi que toute la branche d’un dossier masqué exclu.
- Les éléments en **verrouillage complet**, dont les descendants protégés par un parent ainsi verrouillé.
- Les éléments supprimés de l’arborescence active de l’espace de travail.
- Le téléchargement habituel d’un descendant en **Lecture seule**. Son aperçu peut rester accessible, mais il est exclu du ZIP.

Si la racine devient masquée au créateur du lien ou passe en **verrouillage complet**, toute l’URL devient indisponible. Retirer cet état peut rétablir un lien non révoqué et non expiré. Le déverrouillage personnel d’une heure du membre ne rétablit pas l’accès public : ses autorisations ne sont jamais transmises avec l’URL.

## Limites du ZIP de dossier

**Download all** transmet un ZIP contenant les descendants exposables à cet instant.

- Maximum d’entrées d’archive : 10 000.
- Taille totale maximale des sources : 5 Gio.
- Limite de tentatives : 10 requêtes ZIP par heure pour le même lien et la même IP cliente.
- Sans élément admissible : **There is nothing in this folder to download**.
- Trop d’entrées : **Too many files to archive at once (max 10000)**.
- Taille excessive : **Archive too large (max 5 GiB)**.
- Dossier en lecture seule : **This folder is view-only. Downloads are not allowed.**

Avant transfert, la taille totale des sources du ZIP est comparée au quota quotidien de partage public du propriétaire gratuit. Les comptes gratuits ont 10 Gio par jour UTC pour tous leurs liens publics. Une seule place est décomptée de la limite de téléchargement configurée pour tout le ZIP ; une archive refusée qui ne démarre pas n’est pas une livraison réussie. Lister le dossier ne consomme pas de place d’octets ; ouvrir l’aperçu d’un descendant admissible, si.

Scindez un dossier dépassant un plafond d’archive, ou laissez télécharger les fichiers admissibles individuellement si les règles le permettent. Pouvoir parcourir une grande arborescence ne garantit pas qu’elle tienne dans un ZIP.

## Forfait, règles et accès

- Un créateur au forfait gratuit peut avoir cinq liens actifs, limités chacun à sept jours. Révocation et expiration libèrent une place.
- Les paramètres de l’espace de travail peuvent interdire le partage, exiger des mots de passe ou fixer une expiration par défaut ou maximale plus courte.
- **Par lien** est public pour quiconque détient l’URL. **Par e-mail** avec **Seules ces personnes peuvent l’ouvrir.** coché exige un code e-mail à usage unique pour chaque adresse invitée.
- Une cible hors périmètre est refusée avec **This folder is outside the folder you're confined to**.
- Une racine masquée entraîne la réponse **Folder not found**. Un parent verrouillé entraîne la réponse **This folder is inside a locked folder and cannot be shared** ; une racine verrouillée, **This folder is fully locked and cannot be shared**.
- Déverrouiller le dossier pour votre session ne satisfait aucun de ces contrôles de verrouillage public.

## Révocation et changements du dossier

Ouvrez **Partagé → Par moi** et révoquez la ligne exacte du lien de dossier pour arrêter la livraison. La révocation est immédiate et irréversible pour ce jeton. Elle ne supprime ni le dossier ni une autre URL le visant, et ne retire pas les ZIP téléchargés.

Déplacer le dossier hors de la cible résoluble du lien ou le supprimer rend la livraison indisponible. Tout ajout peut être exposé automatiquement : révoquez le lien avant de réutiliser le dossier pour un autre travail.

## Dépannage

**Générer le lien signale un dossier verrouillé.** Un verrouillage complet de la racine ou d’un parent bloque l’accès public persistant. Un déverrouillage personnel ne le contourne pas. Demandez au propriétaire autorisé de modifier le verrouillage ou partagez ailleurs une copie de livraison approuvée.

**Le destinataire voit moins d’éléments que le propriétaire.** Comparez sa vue privée aux paramètres de masquage et de verrouillage. Le décompte indique combien d’éléments protégés sont exclus, sans révéler leurs noms au visiteur public.

**Download all est absent.** Vérifiez d’abord **Lecture seule**. La lecture seule sur la cible peut aussi bloquer le fichier concerné, même si le lien du dossier autorise les téléchargements.

**Le ZIP échoue mais les fichiers s’ouvrent.** Rapprochez l’erreur des limites ci-dessus : 10 000 entrées, 5 Gio, tentatives horaires, nombre de téléchargements ou quota gratuit. Ne relancez pas sans cesse un téléchargement refusé en raison de sa taille ; scindez la livraison.

**Un nouveau fichier apparaît sans prévenir.** Les liens de dossier lisent le contenu dynamiquement. Déplacez les éléments sans rapport hors de la racine partagée, ou révoquez l’URL et créez un dossier dédié.

## Questions fréquentes

### Puis-je partager seulement certains fichiers du dossier ?

Utilisez un lien multifichier pour 100 fichiers sélectionnés au plus, ou placez-les dans un dossier dédié. Une URL de dossier représente son arborescence admissible actualisée.

### Puis-je limiter le dossier à des adresses e-mail ?

Oui. Choisissez **Par e-mail**, ajoutez au plus 50 destinataires et gardez **Seules ces personnes peuvent l’ouvrir.** coché. Chacun prouve son accès avec un code e-mail.

### Révoquer le lien supprime-t-il son dossier ?

Non. Seul ce jeton public est invalidé. Le dossier source et ses accès dans l’espace de travail restent jusqu’à modification distincte.

## Guides associés

- [Créer un lien de partage sécurisé](/sharing/create-link)
- [Ajouter un mot de passe au lien](/sharing/password-link)
- [Désactiver les téléchargements du dossier](/sharing/share-disable-downloads)
- [Révoquer une URL de dossier](/sharing/revoke-link)
- [Collecter des fichiers dans un dossier](/sharing/file-request)