---
{
  "articleId": "hc-unavailable-link",
  "locale": "fr",
  "revision": 1,
  "title": "Résoudre un problème de lien de partage indisponible",
  "summary": "Reliez le message public à l’expiration, à la révocation, à la suppression, aux verrous, aux destinataires, aux mots de passe, aux téléchargements, aux règles régionales ou aux quotas de transfert.",
  "category": "sharing",
  "articleSlug": "unavailable-link",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Sources locales vérifiées le 2026-10-14 : src/components/share/ShareShell.astro, src/lib/share-viewers/util.ts, apps/web/src/pages/shared.tsx, apps/web/src/pages/share-analytics.tsx, apps/api/src/lib/share/access.ts, apps/api/src/lib/share/lock-gate.ts, apps/api/src/lib/share/egress.ts, apps/api/src/lib/share/downloads.ts, apps/api/src/pages/api/share/[token].ts, apps/api/src/pages/api/share/[token]/unlock.ts, apps/api/src/pages/api/share/[token]/download.ts, apps/api/src/pages/api/share/[token]/download-all.ts, apps/api/src/pages/api/files/[id]/unlock.ts et apps/api/src/pages/api/files/[id]/lock.ts. Confirmés : messages publics, ordre des contrôles, autorisations de 30 minutes par mot de passe et destinataire, limitation des mots de passe incorrects, réactivation après retrait ou modification du verrouillage complet configuré uniquement, absence d’effet du déverrouillage personnel d’une heure d’un membre sur le partage public, actions distinctes après révocation ou expiration, révocation définitive, limite de téléchargements, refus en lecture seule, quota du forfait gratuit de 10 Go par jour UTC et plafonds d’archives de dossiers. Captures d’expiration et révocation inspectées et toujours exactes.",
  "related": [
    "hc-create-link",
    "hc-link-expiry",
    "hc-revoke-link",
    "hc-named-recipients",
    "hc-share-disable-downloads",
    "hc-link-activity"
  ],
  "keywords": [
    "lien de partage indisponible",
    "lien de partage expiré",
    "lien de partage révoqué",
    "erreur de mot de passe du partage de fichiers",
    "vérification de destinataire privé",
    "limite de téléchargement atteinte",
    "lien de partage en lecture seule"
  ],
  "sourceRevision": 2,
  "sourceHash": "1f65bbcfbf2128c8d0a97dd87d9707c6e553b06548aafb39c03920493ac3264d"
}
---
Ouvrez l’URL exacte en fenêtre privée et choisissez la solution selon le titre de la page ou l’erreur de téléchargement. La page peut s’ouvrir alors que télécharger est volontairement interdit. Distinguez donc « lien inaccessible » et « élément non téléchargeable ».

## Étapes

### Premières vérifications du destinataire

1. Recopiez l’URL entière. Les longues adresses peuvent être coupées sur plusieurs lignes d’e-mail ou de chat.
2. Ouvrez-la en fenêtre privée pour qu’un ancien cookie de mot de passe ou de destinataire ne masque pas le contrôle actuel.
3. Notez titre, message et heure exacts sans publier l’URL privée.
4. Confirmez expéditeur et fichier prévu par un canal de confiance.

### Reliez le message à sa cause

| Message | Signification | Action suivante |
| --- | --- | --- |
| **Link expired** | L’échéance est passée | Le propriétaire ouvre la cible dans **Fichiers** et crée un autre lien avec **Partager** |
| **Link revoked** | Le propriétaire a invalidé le jeton définitivement | Demandez une nouvelle URL de partage |
| **File deleted** | La cible n’est plus un fichier actif | Le propriétaire doit restaurer ou repartager l’élément |
| **Region restricted** | La politique de pays de l’espace de travail refuse le lieu de la requête | Le propriétaire doit revoir la liste de pays autorisés ou bloqués |
| **This file was shared privately** | Le lien n’accepte que les destinataires désignés | Saisissez l’adresse invitée exacte et vérifiez le code e-mail unique |
| **This file is password protected** | Un mot de passe de partage distinct est requis | Saisissez le secret transmis par l’expéditeur |
| **This content has been locked by its owner** | La cible ou un parent a reçu un verrouillage complet après le partage | Un propriétaire autorisé doit retirer ou modifier ce **verrouillage complet** configuré |
| **Link unavailable** | Le jeton, la cible masquée ou un autre état protégé ne peut être détaillé | Demandez au propriétaire d’examiner lien et élément dans **Partagé → Par moi** |

Un lien restreint et protégé par mot de passe vérifie d’abord l’adresse e-mail, puis le mot de passe. Chaque autorisation dure 30 minutes dans ce navigateur. Changer de navigateur ou attendre son expiration impose de repasser le contrôle concerné.

<figure class="help-screenshot">
  <a href="/screenshots/share-link-revoked-2026-10-12.webp"><img src="/screenshots/share-link-revoked-2026-10-12.webp" alt="Page publique dosya titrée Link revoked indiquant que le propriétaire a révoqué cette URL de partage." width="1440" height="1000" loading="lazy" decoding="async" /></a>
  <figcaption><strong>Link revoked</strong> est définitif pour cette URL. L’expéditeur doit créer et distribuer un autre lien pour rétablir l’accès. <a href="/screenshots/share-link-revoked-2026-10-12.webp">Agrandir la capture</a>.</figcaption>
</figure>

### Vérifications du propriétaire dans Partagé

1. Ouvrez **Partagé**, choisissez **Par moi**, puis filtrez sur **Tout** pour garder les liens terminés visibles.
2. Trouvez l’élément et ouvrez le détail du lien. Comparez l’URL affichée à celle utilisée.
3. Lisez **Statut**, **Expire**, **Accès**, **Mot de passe** et **Téléchargements**. Plusieurs liens indépendants peuvent viser le même fichier ou dossier.
4. Ouvrez la cible dans **Fichiers**. Vérifiez qu’elle est active, visible au créateur du lien et hors verrouillage complet.
5. Pour un lien restreint, vérifiez les invités. Le destinataire doit utiliser une adresse inscrite : transmettre l’URL ne l’ajoute pas.
6. Utilisez **Copier l’URL** seulement sur un lien actif. Le détail d’un lien révoqué propose **Créer un lien**. Le détail d’un lien expiré n’a ni éditeur d’expiration ni bouton de remplacement. Retrouvez la cible dans **Fichiers**, choisissez **Partager** et testez la nouvelle URL en privé avant l’envoi.

Retirer ou modifier le **verrouillage complet** configuré de la cible ou d’un parent, ou rendre la cible visible, peut réactiver un lien encore actif : chaque requête revérifie l’accès public. Un déverrouillage par mot de passe accorde une heure d’accès au seul membre connecté, sans changer le verrou ni rétablir le partage anonyme. La révocation est définitive. Son détail propose **Créer un lien**. Après expiration, créez le nouveau lien depuis la cible dans **Fichiers**.

<figure class="help-screenshot">
  <a href="/screenshots/share-link-expired-2026-10-12.webp"><img src="/screenshots/share-link-expired-2026-10-12.webp" alt="Page publique dosya titrée Link expired indiquant que cette URL de partage n’est plus disponible." width="1440" height="1000" loading="lazy" decoding="async" /></a>
  <figcaption>Une URL expirée refuse les nouvelles requêtes. Le fichier reste stocké dans l’espace de travail, sauf suppression distincte par le propriétaire. <a href="/screenshots/share-link-expired-2026-10-12.webp">Agrandir la capture</a>.</figcaption>
</figure>

## Page accessible, téléchargement impossible

**`This file is view-only. Downloads are not allowed.`** L’expéditeur a activé la lecture seule. Le contenu pris en charge peut s’afficher dans le navigateur, mais l’original n’est pas fourni en pièce jointe. Pour une copie locale, demandez un lien autorisant le téléchargement.

**`This folder is view-only. Downloads are not allowed.`** Le dossier reste consultable, mais le contrôle du lien choisi par l’expéditeur désactive son archive.

**`This link has reached the number of downloads its sender allowed.`** La limite de téléchargement du lien est atteinte. Les compteurs sont appliqués atomiquement. Le propriétaire doit créer ou modifier l’accès, pas demander de réessayer sans cesse.

**`This link's owner has reached their free plan's daily share-transfer allowance.`** Les propriétaires au forfait gratuit partagent 10 Go de trafic sortant par jour UTC entre tous leurs liens publics. Réessayez après remise à zéro, ou demandez au propriétaire de mettre à niveau son forfait pour un partage sans quota.

**`Too many files to archive at once (max 10000)` ou `Archive too large (max 5 GiB)`.** Le dossier est accessible, mais un ZIP ne peut contenir toute cette arborescence développée. Demandez au propriétaire de partager ou regrouper de plus petits dossiers.

Une vue réussie ne garantit pas le téléchargement : mot de passe, destinataire et état du lien autorisent la page. Lecture seule, plafond du lien et quota de transfert quotidien décident si les octets peuvent être téléchargés.

## Résolvez les problèmes de mot de passe et de destinataire

- Un mauvais mot de passe renvoie **Incorrect password**. La route permet cinq essais par jeton et IP en 15 minutes. Le lien subit aussi un blocage après échecs consécutifs. Cessez les essais et demandez le mot de passe actuel.
- Les contrôles d’adresse e-mail et de mot de passe sont indépendants. Réussir l’un ne remplace jamais l’autre.
- L’adresse doit être celle d’un invité. Le code unique prouve l’accès à sa boîte, sans imposer de compte dosya.
- Une autorisation destinataire ou mot de passe expire après 30 minutes. Une nouvelle demande lors d’une longue session ne signifie pas que le lien est révoqué.

## Résultat attendu

Le destinataire retrouve l’accès prévu via une URL active testée, ou reçoit la raison exacte que seul le propriétaire peut corriger. Le propriétaire sait si l’URL peut être réactivée ou doit être remplacée et redistribuée.

## Ce que la résolution ne peut annuler

Expiration et révocation ne suppriment pas la source. Fermer un lien ne ferme pas les autres vers la même cible. Ces contrôles ne suppriment aucune copie téléchargée, exportée ou capturée. Utilisez l’activité et les échanges privés avec l’assistance pour examiner un accès inattendu. Renouvelez ou révoquez vite les identifiants si l’URL a dépassé son public prévu.

## Guides associés

- [Créer un lien de partage sécurisé](/sharing/create-link)
- [Définir l’expiration d’un lien](/sharing/link-expiry)
- [Révoquer une URL de partage](/sharing/revoke-link)
- [Partager avec des destinataires désignés](/sharing/named-recipients)
- [Désactiver les téléchargements d’un lien](/sharing/share-disable-downloads)
- [Consulter l’activité du lien](/sharing/link-activity)
- [Modifier le mot de passe d’un lien de partage](/sharing/share-change-password)