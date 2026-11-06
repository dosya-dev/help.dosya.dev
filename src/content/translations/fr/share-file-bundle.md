---
{
  "articleId": "hc-share-file-bundle",
  "locale": "fr",
  "revision": 1,
  "title": "Partager plusieurs fichiers avec un seul lien",
  "summary": "Sélectionnez jusqu’à 100 fichiers d’un même espace de travail, créez un lien de lot sur le web et vérifiez que la page vue par le destinataire présente exactement les fichiers voulus.",
  "category": "sharing",
  "articleSlug": "share-file-bundle",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Code source vérifié localement le 2026-10-14 dans apps/web/src/pages/files.tsx, apps/web/src/components/share-modal.tsx, apps/api/src/pages/api/files/share-bundle.ts, apps/api/src/lib/share/lock-gate.ts et apps/api/src/lib/share/access.bundle-lock.unit.test.ts. Production : aucun lot créé.",
  "related": [
    "hc-create-link",
    "hc-link-activity"
  ],
  "keywords": [
    "partager lot de fichiers",
    "plusieurs fichiers un lien",
    "lot de fichiers cloud",
    "partage de fichiers"
  ],
  "sourceRevision": 6,
  "sourceHash": "a17eef17d46eeb6b4b254b3293ec3c5b123282e8512534e5df7f0e1678cbc57a"
}
---
Un lot regroupe plusieurs fichiers sous une URL et une règle d’accès uniques. Créez-le depuis Fichiers dans dosya web si des liens distincts seraient difficiles à gérer. La création mobile porte actuellement sur un fichier ou un dossier : créer un lot de plusieurs fichiers se fait sur le web.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/share-file-bundle-workflow-map-2026-10-14.webp" data-light-href="/screenshots/share-file-bundle-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/share-file-bundle-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/share-file-bundle-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/share-file-bundle-workflow-map-2026-10-14.webp" alt="Processus de partage d’un lot de fichiers sur le web : sélection de plusieurs fichiers, boîte Partager unique et page du destinataire avec les fichiers choisis." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Examinez toute la sélection avant de générer l’adresse unique qui exposera ces fichiers ensemble. <a class="workflow-map-full" href="/screenshots/share-file-bundle-workflow-map-2026-10-14.webp" data-light-href="/screenshots/share-file-bundle-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/share-file-bundle-workflow-map-2026-10-14-dark.webp">Agrandir la capture d’écran</a>.</figcaption></figure>

## Règles des lots

Un lot contient de 1 à 100 fichiers actifs distincts du même espace de travail. Il ne mélange pas fichiers et dossiers et n’inclut rien hors de la sous-arborescence du membre. La barre Fichiers empêche une sélection mixte ; l’API refuse aussi les fichiers de plusieurs espaces avec **All files must be in the same workspace**, et les choix absents, en doublon, supprimés ou masqués avec **Some files were not found**.

L’expéditeur doit disposer du droit **Créer des liens de partage**. Les règles de l’espace de travail peuvent interdire la création, imposer un mot de passe de huit caractères ou raccourcir l’expiration. Avec le forfait gratuit, le créateur a au plus cinq liens actifs, valables sept jours maximum même si le sélecteur demande plus.

## Étapes

1. Dans l’application web, ouvrez **Fichiers** dans l’espace de travail de tous les éléments.
2. Sélectionnez uniquement les fichiers à livrer. Désélectionnez tous les dossiers : chacun exige son propre lien de dossier.
3. Utilisez l’action groupée **Partager**. La cible doit être **N fichiers · un lien pour tous ces éléments**.
4. Choisissez **Par lien** pour transmettre vous-même l’URL, ou **Par e-mail** pour saisir jusqu’à 50 destinataires.
5. Réglez **Expire dans** et un éventuel mot de passe. Pour les destinataires désignés, cochez **Seules ces personnes peuvent l’ouvrir.** dans l’onglet e-mail.
6. Revérifiez le nombre sélectionné avant validation. Choisissez **Générer le lien** ou **Envoyer**.
7. Pour un lot par lien, copiez l’adresse depuis **Lien de partage créé**. Par e-mail, attendez **Partagé avec N destinataires.** ou l’avis d’envoi partiel.
8. Ouvrez l’URL dans un navigateur déconnecté et comparez chaque nom affiché à la sélection de l’étape 2.

<figure class="help-screenshot"><a href="/screenshots/share-activity-overview-2026-10-12.webp"><img src="/screenshots/share-activity-overview-2026-10-12.webp" alt="Activité d’un lien de plusieurs fichiers : ouvertures et téléchargements cumulés, et événements d’accès au lot." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Un lot est un seul partage enregistré : l’activité du lien couvre l’accès à l’ensemble des fichiers livrés. <a href="/screenshots/share-activity-overview-2026-10-12.webp">Agrandir la capture d’écran</a>.</figcaption></figure>

## Changements après création

Les membres du lot sont mémorisés à la création ; sélectionner ensuite un autre fichier ne l’ajoute pas. Le premier fichier est aussi conservé dans le champ historique `file_id`. S’il passe en verrouillage complet, toute la cible est refusée avec **This content has been locked by its owner**. Un autre membre passant en verrouillage complet disparaît seul de la liste du destinataire ; son accès direct répond **File not found or has been deleted**. L’adresse du lien reste identique dans les deux cas. E-mails et notifications décrivent toujours la livraison initiale par son nombre total de fichiers.

Si la requête ne contient aucun fichier, dosya répond **file_ids array is required**. Avec 101 fichiers ou plus, il répond **Maximum 100 files per share link**. Ces refus ne créent pas le lot. Si tous les e-mails échouent après création, l’API indique **Could not send email** ; le lien peut déjà exister. Vérifiez **Partagé** avant de réessayer.

## Résultat attendu

Une URL active ouvre les fichiers vérifiés selon l’expiration, le mot de passe et la règle de destinataires choisis. Partagé enregistre un seul lien de lot pour cette livraison, pas un lien par fichier.

## Guides associés

- [Créer un lien](/sharing/create-link)
- [Lire l’activité d’un lien](/sharing/link-activity)