---
{
  "articleId": "hc-unhide-item",
  "locale": "fr",
  "revision": 1,
  "title": "Rendre un élément masqué à nouveau visible",
  "summary": "Choisissez Visible pour un fichier ou dossier masqué, conservez les autres contrôles et testez si un parent le masque encore aux membres.",
  "category": "files",
  "articleSlug": "unhide-item",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification du code le 2026-10-14 avec apps/web/src/pages/files.tsx, apps/web/src/components/hide-modal.tsx, apps/api/src/pages/api/files/[id]/hide.ts, apps/api/src/pages/api/folders/[id]/hide.ts, apps/api/src/lib/hidden/decide.ts, apps/api/src/lib/hidden/rest-gate.ts et apps/api/src/lib/repo/types.ts. Contrôles : libellés Afficher/Visible/Valider, droit hide_files, erreurs et notifications exactes, retrait atomique des règles, limite de 200 cibles, visibilité privilégiée et héritage du masquage. Code local et tests ciblés uniquement ; aucune règle de visibilité de production modifiée.",
  "related": [
    "hc-lock-hide",
    "hc-workspace-policies"
  ],
  "keywords": [
    "afficher un élément masqué",
    "protection des fichiers et dossiers",
    "aide dosya",
    "stockage cloud",
    "gestion des fichiers"
  ],
  "sourceRevision": 6,
  "sourceHash": "349ab1cce50d273cc527dc44b6b838ed4d404e0f5bb0e9e6de8a86e40ca027e0"
}
---
Afficher retire le mode et les règles de public propres à l’élément. Cela n’accorde pas l’adhésion à l’espace, n’élargit pas le périmètre d’un membre limité à un dossier, ne retire aucun verrou et ne supplante pas un parent masqué.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/unhide-item-workflow-map-2026-10-14.webp" data-light-href="/screenshots/unhide-item-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/unhide-item-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/unhide-item-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/unhide-item-workflow-map-2026-10-14.webp" alt="Processus d’affichage : menu de l’élément, choix Visible, bouton Valider et vérification distincte avec le membre concerné." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Retirez la règle propre à l’élément avec **Visible**, puis vérifiez l’effet réel avec un compte auparavant exclu. <a class="workflow-map-full" href="/screenshots/unhide-item-workflow-map-2026-10-14.webp" data-light-href="/screenshots/unhide-item-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/unhide-item-workflow-map-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Étapes

1. Connectez-vous avec le droit **Masquer des fichiers et dossiers**. Il donne aussi la visibilité privilégiée : son détenteur voit les éléments masqués invisibles aux membres ordinaires.
2. Dans **Fichiers**, faites un clic droit sur le fichier ou dossier masqué et choisissez **Afficher**. Le titre reste **Hide file** ou **Hide folder** : le même éditeur gère les deux sens.
3. Examinez le choix actif : **Masqué pour tout le monde**, **Masqué pour des utilisateurs spécifiques** ou **Masqué pour des rôles spécifiques**. Les variantes utilisateurs et rôles montrent leurs cibles actuelles.
4. Choisissez **Visible**, décrit par **Visible par tout le monde**, puis **Valider**. Le serveur écrit `hidden_mode: none`, retire l’indicateur de masquage, son auteur et sa date, et supprime les cibles stockées de cet élément dans la même opération.
5. Attendez la notification. Le web indique **Fichier affiché** et **Ce fichier est désormais visible par tout le monde.**, même pour un dossier : cela confirme la visibilité, pas un changement de type.
6. Actualisez le dossier parent comme membre auparavant concerné. La ligne doit apparaître seulement s’il a aussi les accès ordinaires d’espace, de rôle et de dossier.

<figure class="help-screenshot"><a href="/screenshots/file-lock-modes-2026-10-12.webp"><img src="/screenshots/file-lock-modes-2026-10-12.webp" alt="Référence de protection dosya pour distinguer la visibilité des modes distincts Déverrouillé, Lecture seule et Mot de passe." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Visibilité et verrous sont indépendants : afficher l’élément ne change aucune protection **Lecture seule** ou **Mot de passe**. <a href="/screenshots/file-lock-modes-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

Si la ligne manque encore, examinez chaque dossier parent. Son masquage continue de filtrer l’enfant, même si ce dernier devient **Visible**. Vérifiez aussi que le membre test n’est pas limité à une autre racine de dossier et que son rôle inclut **Accéder aux fichiers**.

Sans **Masquer des fichiers et dossiers**, l’API renvoie `You don't have permission to hide files` pour un fichier ou `You don't have permission to hide folders` pour un dossier. Une cible masquée pour le demandeur est volontairement signalée par `File not found` ou `Folder not found` avant révélation du droit. `Access denied` indique que le compte n’est pas membre de l’espace de travail.

Si vous modifiez une règle ciblée plutôt que de l’effacer, l’interface exige au moins un utilisateur ou rôle et empêche de vous viser ou de viser votre propre rôle. Les messages API sont `You must select at least one user` et `You must select at least one role` ; au plus 200 cibles sont stockées. Ces limites comptent si vous réduisez une règle plutôt que de rendre l’élément entièrement visible.

Afficher est réversible par un nouveau masquage, mais l’accès s’élargit pour tous les membres auparavant exclus mais autorisés par les autres règles. Vérifiez le public voulu avant **Valider**, surtout pour un dossier dont les descendants héritent de la visibilité.

## Résultat attendu

L’élément n’a plus de règle directe ni d’anciennes cibles de masquage ; les membres admissibles le listent après actualisation. Le masquage des parents, les verrous, la limite d’appartenance et les droits de rôle continuent de régir l’accès.

## Guides associés

- [Verrouiller et masquer les fichiers](/files/lock-and-hide)
- [Règles de l’espace de travail](/workspaces/policies)
