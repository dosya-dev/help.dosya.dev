---
{
  "articleId": "hc-password-link",
  "locale": "fr",
  "revision": 1,
  "title": "Protéger un lien de partage de fichier par mot de passe",
  "summary": "Créez et testez un lien de fichier, dossier ou lot protégé par mot de passe : destinataires privés, limites de déverrouillage et règles de l’espace de travail.",
  "category": "sharing",
  "articleSlug": "password-link",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Sources locales vérifiées le 2026-10-14 : apps/web/src/components/share-modal.tsx, src/components/share/ShareShell.astro, apps/api/src/lib/share/create.ts, apps/api/src/lib/share/recipients.ts, apps/api/src/lib/auth.ts, apps/api/src/pages/api/share/[token]/unlock.ts, apps/api/src/pages/api/share/[token]/request-code.ts, apps/api/src/pages/api/share/[token]/verify-code.ts, apps/api/src/pages/api/files/[id]/share.ts, apps/api/src/pages/api/folders/[id]/share.ts et tests ciblés de création, déverrouillage, codes destinataires et accès. Confirmés : droit de création de liens, minimum de huit caractères après suppression des espaces, mot de passe obligatoire et verrouillage complet, cinq essais par jeton et IP en 15 minutes, vérification distincte des destinataires privés avec codes valables 15 minutes et cinq essais, autorisations distinctes de 30 minutes pour le destinataire et le mot de passe, et diffusion des images en lecture seule selon leur format. Les captures web et destinataire restent exactes.",
  "related": [
    "hc-create-link",
    "hc-share-change-password",
    "hc-named-recipients",
    "hc-revoke-link",
    "hc-share-preflight-private-window"
  ],
  "keywords": [
    "partage de fichier protégé par mot de passe",
    "mot de passe de lien de partage sécurisé",
    "lien privé de partage de fichier",
    "mot de passe de partage incorrect",
    "code de vérification du destinataire",
    "accès au partage de 30 minutes",
    "sécurité du partage de fichiers"
  ],
  "sourceRevision": 3,
  "sourceHash": "b86e54b5870eeb382c1051e6ce9316148d4fa749e1530d67fa07eff726e27738"
}
---
Ajoutez le mot de passe avant de générer ou d’envoyer le lien de partage. Chaque lien a ses paramètres : protéger une nouvelle URL ne modifie pas les anciennes URL du même fichier ou dossier.

Le secret contrôle l’accès via ce jeton public. Il ne chiffre pas l’élément stocké, n’identifie pas le destinataire, ne modifie pas les membres de l’espace de travail et ne retire aucune copie déjà téléchargée.

## Créez un lien public protégé

1. Ouvrez **Fichiers** et trouvez le fichier, le dossier ou le lot sélectionné.
2. Ouvrez **Partager**, puis **Par lien**.
3. Vérifiez **Expire dans**. Expiration et mot de passe sont indépendants.
4. Développez **Options avancées**.
5. Saisissez le secret à transmettre dans **Mot de passe (facultatif)**. L’indication est **Minimum 8 caractères**.
6. Choisissez les autres contrôles utiles, comme **Lecture seule.**, **Retirer les métadonnées des photos.** ou **Limite de téléchargement (facultative)**.
7. Sélectionnez **Générer le lien**.
8. Sous **Lien de partage créé**, copiez l’URL et sélectionnez **Terminer**.

dosya retire les espaces autour du mot de passe. Si le résultat non vide compte moins de huit caractères, la réponse est **Password must be at least 8 characters**.

Le rôle du membre doit inclure le droit **create_share_links**. La politique de l’espace de travail peut refuser la création avec **Share links are disabled for this workspace**. Si les mots de passe sont obligatoires, un champ vide entraîne **Tous les liens de partage de cet espace de travail exigent un mot de passe.** Un lien **full_lock** exige aussi un mot de passe.

<figure class="help-screenshot">
  <a href="/screenshots/share-password-2026-10-10.webp" target="_blank" rel="noopener noreferrer" aria-label="Open the full sharing-dialog password screenshot"><img src="/screenshots/share-password-2026-10-10.webp" width="454" height="748" loading="lazy" decoding="async" alt="Boîte de partage, Options avancées ouvertes, mot de passe masqué et bouton Générer le lien prêt à créer l’URL protégée." /></a>
  <figcaption>Remplissez <strong>Mot de passe (facultatif)</strong> avant de choisir <strong>Générer le lien</strong>. Le mot de passe ne concerne que l’URL créée. <a href="/screenshots/share-password-2026-10-10.webp" target="_blank" rel="noopener noreferrer">Agrandir la capture</a>.</figcaption>
</figure>

## Testez l’accès d’un nouveau destinataire

1. Ouvrez une nouvelle fenêtre privée qui n’a jamais visité cette URL.
2. Collez le lien complet. Pour un fichier, la page verrouillée affiche **This file is password protected**.
3. Saisissez le secret transmis dans **Password**.
4. Effectuez la vérification humaine si elle apparaît, puis choisissez **Unlock**.
5. Vérifiez le nom du fichier, du dossier ou du lot affiché.
6. Vérifiez que l’aperçu et les téléchargements respectent les paramètres du lien. Un téléchargement de test peut consommer une utilisation d’un lien à téléchargements limités.

Un mot de passe correct crée une autorisation signée de 30 minutes dans le navigateur pour ce jeton de lien. Une actualisation peut réutiliser cette autorisation sans redemander le mot de passe. Ouvrez une nouvelle fenêtre privée pour reproduire l’accès d’un nouveau destinataire.

<figure class="help-screenshot">
  <a href="/screenshots/password-recipient-2026-10-10.webp" target="_blank" rel="noopener noreferrer" aria-label="Open the full recipient password-prompt screenshot"><img src="/screenshots/password-recipient-2026-10-10.webp" width="660" height="600" loading="lazy" decoding="async" alt="Page publique du fichier protégé par mot de passe, avec This file is password protected, le champ Password et Unlock repérés." /></a>
  <figcaption>Le destinataire saisit le mot de passe du lien et choisit <strong>Unlock</strong>. Cette étape est distincte de la connexion à un compte dosya. <a href="/screenshots/password-recipient-2026-10-10.webp" target="_blank" rel="noopener noreferrer">Agrandir la capture</a>.</figcaption>
</figure>

<figure class="help-screenshot">
  <a href="/screenshots/password-unlocked-2026-10-10.webp" target="_blank" rel="noopener noreferrer" aria-label="Open the full unlocked-file header screenshot"><img src="/screenshots/password-unlocked-2026-10-10.webp" width="400" height="80" loading="lazy" decoding="async" alt="En-tête de la page publique déverrouillée affichant project-notes.txt après validation du mot de passe." /></a>
  <figcaption>Vérifiez le nom de l’élément après déverrouillage pour ne pas tester un mot de passe copié sur la mauvaise URL de partage. <a href="/screenshots/password-unlocked-2026-10-10.webp" target="_blank" rel="noopener noreferrer">Agrandir la capture</a>.</figcaption>
</figure>

## Comprenez les limites d’essais du mot de passe

La route du mot de passe autorise cinq essais par jeton de partage et IP cliente en 15 minutes. Un verrou après échecs consécutifs protège aussi le lien contre les essais répartis sur plusieurs IP. Les erreurs incluent **Incorrect password** et **Too many attempts, try again later.**

Cessez les essais si le secret ne fonctionne pas. Confirmez l’URL et le mot de passe avec l’expéditeur par un canal privé connu. Des essais répétés peuvent bloquer le bon destinataire jusqu’à la fin du blocage ou au changement du mot de passe par le propriétaire via l’API.

Le mot de passe respecte la casse. Les espaces au début et à la fin sont retirés avant vérification.

## Combinez mot de passe et destinataires désignés

Dans **Partager → Par e-mail**, l’expéditeur peut cocher **Seules ces personnes peuvent l’ouvrir.** Le lien devient restreint. Détenir l’URL et le mot de passe ne suffit alors plus :

1. Le destinataire saisit l’adresse qui a reçu le partage.
2. **Send code** affiche le même message générique, adresse invitée ou non, pour ne pas révéler la liste des destinataires.
3. Une adresse invitée reçoit un code à six chiffres valable 15 minutes.
4. Ce code tolère cinq essais incorrects. Après expiration ou cinq échecs, demandez-en un autre.
5. La vérification crée une autorisation distincte de 30 minutes pour le destinataire.
6. Si le lien exige aussi un mot de passe, la page le demande ensuite et crée une autre autorisation de 30 minutes propre à ce mot de passe.

Les deux autorisations ont des cookies et des sujets signés distincts. Vérifier l’adresse e-mail ne remplace pas le mot de passe. L’autorisation par mot de passe ne contourne pas le contrôle des destinataires désignés.

Les demandes de fichiers publiques ont un autre modèle d’invitation. Leur URL destinataire associe une adresse sans code de vérification envoyé par e-mail.

## Transmettez et conservez les accès en sécurité

Envoyez si possible l’URL testée et le mot de passe exact par deux canaux de confiance distincts. Quiconque obtient les deux peut les transmettre, sauf si le lien est aussi limité à des destinataires désignés.

Après l’envoi, ouvrez **Partagé → Par moi** et vérifiez la cible, l’indicateur de mot de passe, l’expiration, le mode d’accès et les paramètres de téléchargement. Examinez les anciens liens du même élément. Révoquez les URL à désactiver : leur jeton cesse aussitôt de fonctionner, définitivement.

Le mot de passe ne supprime pas les copies déjà téléchargées. **Lecture seule.** retire les commandes de téléchargement ordinaires et affiche les contenus admissibles. Les images JPEG, PNG et HEIC sont réencodées en WebP, avec un grand côté limité à 1 600 px. Les WebP, AVIF, GIF, SVG, BMP et ICO peuvent s’afficher avec leurs octets d’origine. La lecture seule ne garantit donc pas que les octets sources de toute image affichable restent inaccessibles. Le contenu visible reste capturable.

## Modifiez ou retirez le mot de passe plus tard

L’application web actuelle ne modifie pas le mot de passe d’un lien existant. Révoquez l’ancienne URL, puis créez-en une avec le nouveau secret. L’accès est coupé immédiatement, car le nouveau lien utilise un autre jeton.

L’API peut modifier un lien actif sans changer l’URL. Les nouveaux déverrouillages exigent le nouveau mot de passe, mais une autorisation déjà émise peut rester valable jusqu’au terme de ses 30 minutes. L’API ne peut retirer le mot de passe si la politique de l’espace de travail l’impose ou si le lien utilise le verrouillage complet.

Consultez [Modifier le mot de passe d’un lien de partage](/sharing/share-change-password) pour ces deux processus.

## Dépannage

**Le mot de passe n’est pas demandé.** Ouvrez une nouvelle fenêtre privée et vérifiez que vous avez copié l’URL protégée, pas un ancien lien sans protection.

**Le bon mot de passe entraîne une erreur de lien privé.** Vérifiez d’abord l’adresse e-mail du destinataire désigné. Le serveur contrôle ce droit d’accès avant le mot de passe.

**Le lien reste ouvert après un changement de mot de passe via l’API.** Le navigateur peut détenir une autorisation de 30 minutes valide. Révoquez le lien pour couper l’accès aussitôt.

**Le lien protégé est expiré ou révoqué.** Le mot de passe ne peut le rouvrir. L’expéditeur doit prolonger un lien actif modifiable, ou en créer un autre après révocation.

**La page indique que l’élément est indisponible.** La cible partagée peut avoir été supprimée, placée sous verrouillage complet ou masquée à son créateur. Le propriétaire doit corriger son état ou émettre un autre lien.

## Résultat attendu

Un nouveau destinataire public doit saisir le mot de passe du lien avant que dosya révèle le contenu partagé. Si les deux contrôles sont actifs, un destinataire privé doit d’abord prouver l’accès à une boîte e-mail invitée, puis fournir le mot de passe.

## Guides associés

- [Créer un lien de partage de fichier sécurisé](/sharing/create-link)
- [Modifier le mot de passe d’un lien de partage](/sharing/share-change-password)
- [Limiter un lien à des destinataires désignés](/sharing/named-recipients)
- [Révoquer un lien de partage de fichier](/sharing/revoke-link)
- [Tester un lien dans un navigateur privé](/sharing/share-preflight-private-window)