---
{
  "articleId": "hc-revoke-link",
  "locale": "fr",
  "revision": 1,
  "title": "Révoquer un lien de partage",
  "summary": "Trouvez le lien dans Partagé, révoquez-le et vérifiez que son ancienne URL n’est plus accessible aux destinataires.",
  "category": "sharing",
  "articleSlug": "revoke-link",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Révocation vérifiée dans l’application web réelle avec une API locale isolée le 2026-10-10 : confirmation terminée et état Révoqué dans Partagé. Les captures montrent la confirmation et l’état obtenu. Règles d’accès et de permission comparées au comportement actuel ; processus non testé en production.",
  "related": [
    "hc-create-link",
    "hc-folder-link",
    "hc-password-link"
  ],
  "keywords": [
    "révoquer",
    "partage",
    "lien",
    "arrêter le partage",
    "retirer l’accès",
    "partagé"
  ],
  "sourceRevision": 1,
  "sourceHash": "0d793c3ddda2615806f5ca62d4c5ca749d74ae6ebe7e327cc866a513493059a5"
}
---
Ouvrez **Partagé**, trouvez le lien sous **Par moi** et choisissez **Révoquer le lien de partage**. Confirmez avec **Révoquer**. Le lien est révoqué : cette URL ne donne plus de nouvel accès aux destinataires.

## Avant de commencer

- Connectez-vous à [l’application dosya](https://app.dosya.dev) et choisissez l’espace de travail du lien.
- Il vous faut le droit de gérer ce lien. Avec un rôle limité à vos propres partages, vous pouvez révoquer les liens que vous avez créés ; avec un rôle donnant accès à tous les partages, vous pouvez gérer les autres liens de l’espace de travail, sous réserve de votre accès aux dossiers.
- Repérez le lien exact à arrêter. Un fichier ou dossier peut avoir plusieurs liens : en révoquer un ne révoque pas les autres.
- La révocation est irréversible. Pour partager à nouveau l’élément, créez un nouveau lien et transmettez sa nouvelle URL.

## Étapes

1. Ouvrez **Partagé** dans la navigation principale, ou accédez à [Partagé](https://app.dosya.dev/shared). C’est la gestion des liens. Le filtre **Partagé** de Fichiers est une autre vue de vos fichiers.
2. Choisissez **Par moi**. **Partagés avec moi** liste les partages reçus sans proposer l’action Révoquer de l’expéditeur.
3. Filtrez avec **Actif** ou **Expire bientôt**, ou cherchez l’élément avec **Filtrer par nom ou personne…**. Choisissez **Tout** si l’état du lien est incertain.
4. Vérifiez le nom du fichier ou dossier, l’état et l’expiration. Si plusieurs liens visent le même élément, repérez celui de l’URL envoyée. **Copier le lien de partage** sur une ligne active permet de comparer cette URL avant révocation.
5. Survolez la ligne ou placez le focus clavier sur ses actions. À droite, choisissez le bouton en X au libellé accessible **Révoquer le lien de partage**. Cliquer sur le nom ouvre les détails du partage.
6. Dans **Révoquer le lien de partage**, vérifiez le nom affiché. Choisissez **Révoquer** pour confirmer ou **Annuler** pour garder le lien actif.
7. Attendez **Lien révoqué**. Retrouvez la ligne avec le filtre **Révoqué** et vérifiez son état.
8. Ouvrez l’ancienne URL dans une nouvelle fenêtre privée et vérifiez son indisponibilité. Pour cesser tout partage de l’élément, examinez et révoquez aussi ses autres liens actifs.

<figure class="help-screenshot">
  <a href="/screenshots/revoke-confirm-2026-10-10.webp">
    <img src="/screenshots/revoke-confirm-2026-10-10.webp" alt="Confirmation Révoquer le lien de partage pour project-notes.txt ; le repère 1 désigne Révoquer près d’Annuler." width="439" height="222" loading="lazy" decoding="async" />
  </a>
  <figcaption><strong>1.</strong> Vérifiez le nom, puis choisissez Révoquer pour fermer ce lien. <a href="/screenshots/revoke-confirm-2026-10-10.webp">Agrandir la capture d’écran</a>.</figcaption>
</figure>

<figure class="help-screenshot">
  <a href="/screenshots/revoked-links-2026-10-10.webp">
    <img src="/screenshots/revoked-links-2026-10-10.webp" alt="Page Partagé après révocation : le repère 1 désigne le filtre Révoqué, le 2 l’état Révoqué de project-notes.txt." width="1160" height="650" loading="lazy" decoding="async" />
  </a>
  <figcaption><strong>1.</strong> Choisissez le filtre Révoqué. <strong>2.</strong> Vérifiez que le lien a l’état Révoqué. <a href="/screenshots/revoked-links-2026-10-10.webp">Agrandir la capture d’écran</a>.</figcaption>
</figure>

## Résultat attendu

Le lien choisi est marqué **Révoqué** et son ancienne URL ne donne plus de nouvel accès. Le fichier ou dossier original reste dans l’espace de travail. Vous pouvez créer un autre lien si votre rôle et les règles de l’espace le permettent.

La révocation concerne l’accès par ce lien précis. Elle ne retire pas l’adhésion à l’espace de travail et ne supprime pas les copies déjà téléchargées, enregistrées ou capturées.

## Limites

- Aucun bouton n’annule la révocation ni ne réactive le lien. Changer les paramètres ou renvoyer l’ancienne URL ne le rétablit pas.
- Révoquer apparaît pour les liens actifs ou proches de l’expiration. Les liens expirés et révoqués sont déjà indisponibles et n’ont pas cette commande ici.
- Un destinataire ne peut pas révoquer le lien d’un autre depuis **Partagés avec moi**. Contactez son propriétaire pour modifier cet accès.
- La révocation ne garantit ni l’arrêt d’un téléchargement en cours ni le retrait d’une page ou copie déjà sur l’appareil du destinataire. Vérifiez avec une nouvelle requête.

## Dépannage

**Le lien est introuvable.** Vérifiez l’espace de travail, choisissez **Par moi**, effacez la recherche et utilisez **Tout**. Votre rôle peut limiter l’affichage à vos liens. Pour un partage reçu, contactez l’expéditeur.

**Révoquer manque.** Survolez la ligne ou placez le focus sur ses actions à droite. Vérifiez aussi l’état : les liens expirés ou révoqués n’offrent pas Révoquer ici. Demandez au propriétaire de l’espace de travail si vos droits ou accès aux dossiers ont changé.

**L’application indique Révocation impossible.** Actualisez Partagé et vérifiez l’état avant de réessayer. Une autre personne autorisée peut avoir révoqué le lien, ou sa ressource être devenue indisponible. Si le lien reste actif et la révocation échoue encore, contactez [l’assistance en privé](https://app.dosya.dev/support) avec l’espace de travail, l’heure et l’erreur. Ne transmettez les URL confidentielles qu’à l’assistance en privé si nécessaire.

## Questions fréquentes

### Révoquer le lien supprime-t-il le fichier original ?

Non. Seul l’accès par ce lien change. Le fichier ou dossier reste dans l’espace de travail.

### Puis-je réactiver la même URL ?

Non. Créez un [nouveau lien de partage](/sharing/create-link) avec les paramètres voulus et envoyez sa nouvelle URL.

### Pourquoi le fichier reste-t-il accessible après révocation ?

La personne peut avoir une copie téléchargée, un autre lien actif ou un accès direct à l’espace de travail. Testez l’ancienne URL exacte en fenêtre privée, puis examinez ses autres moyens d’accès.

## Guides associés

- [Créer un lien de partage](/sharing/create-link)
- [Partager un dossier par lien](/sharing/folder-link)
- [Ajouter un mot de passe au lien](/sharing/password-link)
- [Voir le tutoriel de partage de dossier, dont la révocation](https://dosya.dev/tutorials/share-a-folder-with-a-link/)