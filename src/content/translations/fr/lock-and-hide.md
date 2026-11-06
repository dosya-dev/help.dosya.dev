---
{
  "articleId": "hc-lock-hide",
  "locale": "fr",
  "revision": 1,
  "title": "Verrouiller ou masquer un fichier et comprendre l’accès",
  "summary": "Choisissez lecture seule, mot de passe ou masquage par rôle et comprenez l’effet de chaque paramètre sur l’accès dans l’espace et par lien de partage.",
  "category": "files",
  "articleSlug": "lock-and-hide",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification de la page anglaise Fichiers, des dialogues de verrouillage/masquage, du code web/API et de tests ciblés le 2026-10-12. Captures d’un espace propriétaire local isolé, avec données contrôlées de l’API actuelle et membres fictifs. Contrôles : modes déverrouillé, lecture seule et mot de passe ; minimum de huit caractères et accès d’une heure ; masquage pour tous, utilisateurs ou rôles ; droit de masquage ; restrictions héritées et exclusion des descendants masqués ou entièrement verrouillés des partages de dossiers. Aucun fichier ni destinataire réel de production utilisé. Contrôle ciblé le 2026-10-23 : apps/api/src/pages/api/files/[id]/editor-config.ts, apps/api/src/lib/repo/file-rename.ts, file-move.ts et file-delete.ts : l’autorisation de lecture temporaire conserve le verrou propre et n’autorise pas ces modifications ; tableau précisé. Date de revue de l’article complet conservée ; aucun accès de production modifié.",
  "related": [
    "hc-file-comments",
    "hc-folder-link",
    "hc-named-recipients",
    "hc-review-duplicates"
  ],
  "keywords": [
    "verrouiller un fichier",
    "masquer un fichier",
    "lecture seule",
    "verrou par mot de passe",
    "masqué pour des utilisateurs",
    "masqué pour des rôles",
    "exclusions du partage de dossier",
    "accès au fichier"
  ],
  "sourceRevision": 2,
  "sourceHash": "059013c560ba553e28a9b14c357dc8a8f52fdd3cbdc1d20125b1ac0f80d4f407"
}
---
Le verrouillage contrôle les actions après découverte d’un élément. Le masquage détermine si des membres de l’espace choisis peuvent le trouver ou l’ouvrir. Utilisez **Lecture seule** ou **Mot de passe** pour garder l’élément visible avec un accès restreint, et **Masquer** pour le faire disparaître pour tous, des utilisateurs ou des rôles précis.

Ces contrôles réduisent l’accès ordinaire. Tout contenu affiché peut encore être photographié ou capturé : la lecture seule n’empêche pas les captures d’écran.

## Avant de commencer

- Choisissez le bon espace et un élément test inoffensif pour comparer les rôles.
- Votre rôle doit autoriser le verrouillage ou le masquage. Si l’action manque au menu du fichier, demandez au propriétaire ou à un administrateur de vérifier vos droits.
- Décidez s’il faut empêcher le téléchargement, exiger un mot de passe ou retirer l’élément des vues de certains membres. Ces résultats utilisent des contrôles distincts.
- Vérifiez les liens existants. Un verrouillage complet par mot de passe bloque les liens tant qu’il reste actif ; la lecture seule et le masquage ont d’autres effets.

## Étapes : choisissez un mode de verrouillage

1. Ouvrez **Fichiers** et trouvez le fichier ou dossier.
2. Ouvrez son menu et choisissez **Verrouiller**. Un verrou existant peut faire afficher **Déverrouiller**, qui ouvre le même dialogue.
3. Choisissez un mode :
   - **Déverrouillé** autorise l’ouverture, le téléchargement et le travail aux personnes ayant déjà accès.
   - **Lecture seule** autorise l’aperçu mais bloque le téléchargement et l’édition. Sur un dossier, les membres peuvent parcourir et prévisualiser le contenu, sans le télécharger.
   - **Mot de passe** exige un mot de passe à l’ouverture. Sur un dossier, il empêche aussi les ajouts tant que le verrouillage complet est actif.
4. Pour **Mot de passe**, saisissez au moins huit caractères. Modifier un secret existant remplace l’ancien.
5. Appliquez et vérifiez l’icône de verrou sur la ligne.

<figure class="help-screenshot">
  <a href="/screenshots/file-lock-modes-2026-10-12.webp"><img src="/screenshots/file-lock-modes-2026-10-12.webp" alt="Dialogue Verrouiller le fichier de dosya pour le PDF fictif Launch review : Déverrouillé, Lecture seule et Mot de passe ; Lecture seule sélectionné." width="1440" height="1000" loading="lazy" decoding="async" /></a>
  <figcaption>Choisissez le comportement voulu. Lecture seule garde l’élément visible sans téléchargement ni édition ; Mot de passe exige un secret à l’ouverture. <a href="/screenshots/file-lock-modes-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption>
</figure>


Un déverrouillage par mot de passe accepté dure une heure pour ce membre et conserve le verrou stocké. Pour un fichier, ce droit de lecture n’autorise pas toute modification : l’éditeur refuse son mode propre **Mot de passe** ; le renommage, le déplacement et la suppression sont refusés en présence de tout verrou propre jusqu’à son retrait par un gestionnaire autorisé. Un verrouillage complet de dossier s’étend à ses descendants. Retirez le verrou pour rétablir l’accès ordinaire de l’espace.

## Masquez un élément aux membres de l’espace

1. Ouvrez le menu de l’élément et choisissez **Masquer**.
2. Choisissez la visibilité :
   - **Visible** retire le masquage.
   - **Masqué pour tout le monde** masque l’élément aux membres ordinaires ne gérant pas les éléments masqués.
   - **Masqué pour des utilisateurs spécifiques** permet de choisir des membres de l’espace individuellement.
   - **Masqué pour des rôles spécifiques** vise chaque membre ayant un rôle sélectionné.
3. Pour les modes ciblant des utilisateurs ou des rôles, choisissez au moins une cible. Vous ne pouvez sélectionner ni vous-même ni votre propre rôle.
4. Choisissez **Valider**.
5. Ouvrez **Fichiers → Masqué** pour examiner les éléments gérables, puis comparez le résultat comme membre test concerné.

<figure class="help-screenshot">
  <a href="/screenshots/file-hide-by-role-2026-10-12.webp"><img src="/screenshots/file-hide-by-role-2026-10-12.webp" alt="Dialogue de fichier Hide file de dosya : Masqué pour des rôles spécifiques sélectionné, avec le rôle fictif Contractor." width="1440" height="1000" loading="lazy" decoding="async" /></a>
  <figcaption>Le masquage par rôle retire l’élément aux membres du rôle choisi. Ceux autorisés à gérer les fichiers masqués continuent de le voir. <a href="/screenshots/file-hide-by-role-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption>
</figure>


## Limites d’accès et comparaison

| Paramètre | Visible dans Fichiers | Aperçu | Téléchargement ou édition | Liens existants |
| --- | --- | --- | --- | --- |
| Déverrouillé | Oui, selon l’accès ordinaire | Oui | Oui, selon les droits du rôle | Selon leurs propres paramètres |
| Lecture seule | Oui | Oui | Ni téléchargement ni édition via l’élément protégé | Aperçu seul ; captures encore possibles |
| Mot de passe | Oui, avec verrou | Après déverrouillage | Téléchargement après déverrouillage et autres droits ; édition et modifications peuvent encore exiger le retrait du verrou | Bloqués tant que la cible est entièrement verrouillée |
| Masqué | Non pour le lecteur visé | Non | Non | Descendants masqués ou verrouillés exclus des partages de dossiers ; accès direct aussi contrôlé |

Les droits de rôle, la restriction à un dossier et les règles des parents restent applicables dans chaque cas. Verrouiller ou masquer ne peut accorder un accès absent auparavant.

## Partages de dossiers et descendants masqués

À la création d’un lien de dossier, le dialogue Partager indique combien d’éléments internes masqués ou verrouillés seront exclus. Le lien peut être créé pour le reste. Un fichier masqué ne doit donc pas apparaître simplement parce qu’un parent est partagé.

Même principe si un élément devient masqué ou entièrement verrouillé après création du lien : l’accès public est revérifié, sans faire du lien d’origine un contournement permanent.

## Résultat attendu

Le mode choisi change les actions autorisées sans élargir l’appartenance à l’espace. Le masquage ciblé retire l’élément et ses descendants protégés des vues des membres concernés et des partages. Ceux autorisés à gérer les fichiers masqués les voient encore pour changer ou retirer la règle.

## Dépannage

**Verrouiller ou Masquer manque.** Le rôle peut manquer du droit correspondant, l’élément être dans Supprimé ou la vue ne pas permettre cette modification. Revenez aux fichiers actifs et demandez au propriétaire de vérifier le rôle.

**Un membre voit encore l’élément masqué.** Vérifiez le rôle actuel ou le compte exact ciblé. Le droit de gérer les fichiers masqués donne volontairement leur visibilité. Les règles des parents et celles propres à l’élément peuvent aussi différer : examinez toute la chaîne de dossiers.

**Un lien de dossier contient moins de fichiers que prévu.** Rouvrez Partager et lisez le nombre exclu. Les descendants masqués et entièrement verrouillés sont omis. Retirez uniquement la protection voulue, puis recréez ou retestez le lien.

**Le mot de passe ne fonctionne plus.** Vérifiez si un gestionnaire a changé ou retiré le verrou. Les secrets sont remplacés, pas conservés en liste. Saisissez le mot de passe actuel ; le déverrouillage expire après une heure.

**Lecture seule autorise encore une capture.** C’est normal. Elle retire les voies de téléchargement et d’édition prises en charge, sans contrôler les outils de capture du système d’un autre appareil ni son appareil photo.

## Questions fréquentes

### Un fichier masqué peut-il apparaître dans un partage de dossier ?

Il doit être exclu pour un lecteur non autorisé à le voir. Le dialogue Partager du dossier signale les descendants masqués et verrouillés non inclus.

### La lecture seule empêche-t-elle les captures d’écran ?

Non. Elle bloque les actions de téléchargement et d’édition prises en charge, tout en gardant l’aperçu. Tout contenu visible peut encore être capturé.

### Masquer revient-il à supprimer ?

Non. L’élément reste actif dans l’espace. Masquer contrôle sa visibilité ; Supprimé est un état de corbeille récupérable.

## Guides associés

- [Commenter un fichier et gérer les réponses](/files/comments-and-replies)
- [Partager un dossier par lien](/sharing/folder-link)
- [Partager avec des destinataires nommés par e-mail](/sharing/named-recipients)
- [Examiner les doublons exacts avant de retirer des copies](/files/review-duplicates)
