---
{
  "articleId": "hc-share-change-password",
  "locale": "fr",
  "revision": 1,
  "title": "Modifier le mot de passe d’un lien de partage",
  "summary": "Remplacez le lien protégé dans l’application web pour couper aussitôt l’accès, ou mesurez l’effet d’un changement de mot de passe par l’API, à URL inchangée, sur les destinataires déjà autorisés.",
  "category": "sharing",
  "articleSlug": "share-change-password",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Sources locales vérifiées le 2026-10-14 : apps/web/src/pages/shared.tsx, apps/web/src/pages/share-analytics.tsx, apps/web/src/components/share-modal.tsx, apps/api/src/pages/api/shares/[id].ts, apps/api/src/pages/api/shares/[id].unit.test.ts, apps/api/src/lib/share/apply-update.ts, apps/api/src/lib/share/update.ts, apps/api/src/lib/auth.ts, apps/api/src/lib/share/access.ts et apps/api/src/pages/api/share/[token]/unlock.ts. Confirmés : l’interface web crée et révoque les liens sans commande de modification sur place, la révocation est immédiate et définitive, PATCH via l’API conserve l’URL, le changement du mot de passe remet à zéro la limitation des essais incorrects, les autorisations de déverrouillage restent liées au jeton pendant 30 minutes, la vérification des destinataires privés est indépendante, et les politiques de mot de passe obligatoire ou de verrouillage complet interdisent son retrait. La capture de création existante a été inspectée et reste exacte. Correction ciblée des sources vérifiée le 2026-10-23 : apps/web/src/components/share-modal.tsx, apps/api/src/pages/api/files/share-bundle.ts, apps/api/src/lib/share/create.ts, apps/api/src/pages/api/share/[token]/download-all.ts et src/components/share/ShareShell.astro. Champs de création de lots et fonctionnement ZIP corrigés. Consignes de téléchargement précisées pour ne pas promettre des contrôles ignorés pour les lots ni des dérivés pour toutes les images. La date de revue complète et les captures gardent leur portée initiale. Aucune action de partage en production.",
  "related": [
    "hc-password-link",
    "hc-revoke-link",
    "hc-share-preflight-private-window",
    "hc-named-recipients"
  ],
  "keywords": [
    "modifier le mot de passe d’un lien de partage",
    "changer le mot de passe de partage de fichier",
    "remplacer un lien protégé par mot de passe",
    "révoquer une ancienne URL de partage",
    "accès existant à un lien de partage",
    "mot de passe de lien dosya"
  ],
  "sourceRevision": 4,
  "sourceHash": "1e1a582719ee7f83c5b4bf641b615fb2b73946bc72d3da938204a62f9c288688"
}
---
L’application web dosya actuelle ne permet pas de modifier le mot de passe d’un lien de partage existant. Sur le web, révoquez l’ancienne URL et créez un autre lien. Le service cesse immédiatement pour l’ancien jeton, ce qui coupe nettement l’accès des destinataires.

L’API peut changer le mot de passe d’un lien actif en conservant son URL. L’effet sur l’accès diffère : les destinataires déjà munis d’une autorisation de déverrouillage peuvent rester autorisés jusqu’à son expiration après 30 minutes. Choisissez le processus adapté au motif du changement.

## Étapes

### Choisissez la méthode de changement

- **Révoquez et remplacez** après une divulgation accidentelle, le retrait d’un destinataire ou tout événement exigeant de couper aussitôt l’ancienne URL.
- **Modifiez le lien via l’API** uniquement si conserver l’URL importe et si une autorisation de navigateur encore valable jusqu’à 30 minutes est acceptable.
- Aucune méthode ne retire les fichiers déjà téléchargés, exportés ou capturés par les destinataires.

### Avant de remplacer le lien dans l’application web

- Ouvrez le détail du lien et vérifiez le nom de la cible, l’URL, le statut, **Accès**, **Mot de passe**, l’expiration et les paramètres de téléchargement.
- Prévenez les destinataires actifs que l’ancienne URL cessera de fonctionner dès confirmation de la révocation.
- Choisissez un nouveau mot de passe d’au moins huit caractères, distinct de celui de l’ancien lien et de votre compte dosya.
- Notez tous les contrôles à conserver : destinataires désignés, expiration, lecture seule, retrait des métadonnées, limite de téléchargement et titre.
- Prévoyez si possible deux canaux distincts pour le nouveau lien et son mot de passe.

### Révoquez l’ancienne URL

1. Ouvrez **Partagé → Par moi** et trouvez la bonne ligne.
2. Ouvrez son détail et vérifiez **Mot de passe : Défini**.
3. Choisissez **Révoquer** ou **Révoquer le lien**.
4. Lisez la confirmation : tous les détenteurs de l’URL perdent l’accès dès votre confirmation, le journal d’accès est conservé et l’action est définitive.
5. Dans **Révoquer ce lien**, choisissez **Révoquer le lien**. La boîte indique que l’accès cesse immédiatement et définitivement.
6. Ouvrez l’ancienne URL en fenêtre privée et vérifiez qu’elle affiche **Link revoked**.

La révocation invalide ce jeton, même dans un navigateur qui l’avait déverrouillé. Une ancienne autorisation par mot de passe ne peut réactiver un lien révoqué : son état est revérifié avant de fournir contenu ou téléchargements.

### Créez le nouveau lien protégé par mot de passe

1. Ouvrez **Fichiers** et retrouvez le même fichier, dossier ou lot sélectionné.
2. Ouvrez l’action de partage et choisissez **Par e-mail** pour des destinataires désignés, ou **Par lien** pour toute personne recevant l’URL.
3. Définissez l’expiration voulue et ouvrez **Options avancées**.
4. Saisissez le nouveau secret dans **Mot de passe (facultatif)**. L’indication est **Minimum 8 caractères**.
5. Rétablissez si nécessaire **Lecture seule**, **Retirer les métadonnées des photos.**, **Limite de téléchargement (facultative)**, **Titre (facultatif)** et la liste des destinataires.
6. Choisissez **Générer le lien** ou **Envoyer**.
7. Ouvrez la nouvelle URL en fenêtre privée vierge. Vérifiez que l’ancien mot de passe donne **Incorrect password** et que le nouveau déverrouille l’élément.
8. Envoyez la nouvelle URL et le mot de passe aux destinataires prévus. Mettez à jour tout message, document ou automatisation contenant l’URL révoquée.

Pour remplacer un lot, la route de création actuelle applique mot de passe, expiration, destinataires, titre et message, mais ignore les champs de lecture seule, retrait des métadonnées et limite de téléchargement. Définissez et vérifiez la lecture seule ou la limite voulue dans l’éditeur mobile avant d’envoyer ce lot. Ne supposez pas que les cases de création ont appliqué ces contrôles.

<figure class="help-screenshot">
  <a href="/screenshots/share-password-2026-10-10.webp"><img src="/screenshots/share-password-2026-10-10.webp" alt="Boîte Partager de dosya, Options avancées ouvertes, nouveau mot de passe saisi et bouton Générer le lien prêt." width="454" height="748" loading="lazy" decoding="async" /></a>
  <figcaption>Saisissez le nouveau secret dans <strong>Options avancées</strong> avant de choisir <strong>Générer le lien</strong>. Ce processus web crée une nouvelle URL. <a href="/screenshots/share-password-2026-10-10.webp">Agrandir la capture</a>.</figcaption>
</figure>

## Accès des destinataires après remplacement

L’URL révoquée cesse aussitôt de fonctionner, même pour les destinataires ayant encore son cookie de mot de passe. Le nouveau jeton ne reprend pas les anciennes autorisations de destinataire et de mot de passe. Sur la nouvelle URL restreinte, les destinataires désignés doivent vérifier leur adresse invitée, puis saisir le nouveau mot de passe si les deux contrôles sont actifs.

Le nouveau mot de passe ne change pas les droits dans l’espace de travail. Il contrôle uniquement l’accès via le nouveau lien public. Un destinataire ayant déjà enregistré une copie locale la conserve.

## Modifiez le mot de passe sur place via l’API

`PATCH /api/shares/:id` peut changer le mot de passe en conservant le jeton et l’URL. L’appelant doit pouvoir gérer le lien : un membre ayant `view_all_shares`, ou le créateur si son rôle inclut `view_own_shares`.

Une modification sur place :

- hache le nouveau secret sans jamais le stocker sous forme de texte en clair ;
- réinitialise le compteur d’échecs et le blocage temporaire du lien ;
- exige au moins huit caractères pour un mot de passe non vide ;
- conserve l’URL, le nombre de téléchargements, les destinataires et les contrôles non modifiés ;
- exige le nouveau mot de passe pour les nouveaux déverrouillages ;
- n’invalide pas un cookie de déverrouillage existant, car l’autorisation signée est liée au jeton du lien, pas au hachage du mot de passe.

Une autorisation par mot de passe dure 30 minutes. Un navigateur déverrouillé juste avant le changement peut donc conserver l’accès jusqu’à son expiration. Révoquez et remplacez le lien si ce délai est inacceptable.

## Règles de l’espace de travail et de verrouillage

- Un espace de travail peut imposer un mot de passe sur tous les liens de partage. Le retirer renvoie alors le refus `share_password_required`.
- Un lien sous verrouillage complet doit garder son mot de passe. Le retirer renvoie `share_lock_mode_needs_password`, sauf si la même modification change d’abord le mode de verrouillage.
- Un lien révoqué renvoie **This link has been revoked and can no longer be changed**. Créez un autre lien.
- Les essais incorrects sont limités. La route publique autorise cinq essais par jeton et IP en 15 minutes, et bloque aussi le lien après des échecs consécutifs.
- La vérification de l’adresse e-mail des destinataires reste indépendante. Changer le mot de passe n’ajoute ni ne retire d’adresse invitée.

## Résultat attendu

Après remplacement web, vérifiez en fenêtre privée que l’ancienne URL est révoquée et que la nouvelle exige le nouveau mot de passe. Dans **Partagé → Par moi**, vérifiez la nouvelle ligne et son indicateur de mot de passe.

Après changement via l’API, testez la même URL dans un navigateur sans cookies de partage. Vérifiez que l’ancien mot de passe est refusé et le nouveau accepté. Tenez ensuite compte des 30 minutes de validité des autorisations émises avant le changement.

## Dépannage

**Aucun bouton de changement de mot de passe.** C’est normal dans l’interface web actuelle. Révoquez le lien et créez-en un autre.

**L’ancienne URL affiche encore le contenu après un changement via l’API.** Le navigateur peut avoir une autorisation existante. Attendez son expiration après 30 minutes ou révoquez le lien pour couper l’accès aussitôt.

**L’ancien mot de passe semble ouvrir la nouvelle URL.** Vérifiez que vous avez copié le nouveau jeton et ouvrez une nouvelle fenêtre privée. Une session déjà déverrouillée peut fausser le test API d’une URL inchangée.

**Le nouveau lien s’ouvre sans mot de passe.** Vérifiez l’indicateur dans **Partagé → Par moi**. S’il est absent, révoquez ce lien et créez-en un autre en remplissant le champ Mot de passe avant de valider.

**Un destinataire désigné ne peut ouvrir le nouveau lien.** Vérifiez que son adresse figure sur la nouvelle liste d’invités. Il doit d’abord vérifier cette adresse e-mail, puis saisir le mot de passe du lien.

## Guides associés

- [Ajouter un mot de passe à un lien de partage](/sharing/password-link)
- [Révoquer un lien de partage](/sharing/revoke-link)
- [Tester un lien en fenêtre privée](/sharing/share-preflight-private-window)
- [Limiter un lien à des destinataires désignés](/sharing/named-recipients)