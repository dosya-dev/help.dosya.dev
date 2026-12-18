---
{
  "articleId": "hc-report-content",
  "locale": "fr",
  "revision": 1,
  "title": "Signaler un fichier, un commentaire ou un lien partagé",
  "summary": "Signalez un contenu qu’une autre personne a placé sous vos yeux dans l’application mobile ou de bureau dosya, choisissez un motif et dites-nous ce qui ne va pas.",
  "category": "account",
  "articleSlug": "report-content",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "Vérification locale dans le code source le 18/12/2026, d’après apps/mobile/app/report.tsx, apps/mobile/src/moderation/{api,openReport}.ts, apps/mobile/src/files/{FileActionsSheet,FolderActionsSheet}.tsx, apps/mobile/app/(tabs)/(files)/file/[id].tsx, apps/mobile/app/comments.tsx, apps/mobile/app/shares/index.tsx, apps/desktop/src/renderer/lib/safety-api.ts, apps/desktop/src/renderer/components/safety/ReportDialog.tsx, apps/desktop/src/renderer/components/files/{FileContextMenu,FileDetailPanel}.tsx, apps/desktop/src/renderer/pages/{FileBrowserPage,SharedLinksPage}.tsx, apps/api/src/pages/api/reports.ts et les catalogues en.json mobile et bureau. L’application web n’a pas d’action de signalement de contenu (son bouton Report this sur les pages d’erreur envoie un rapport de bug). Non testé en production ; les délais d’examen et les réponses ne sont pas définis dans le code.",
  "related": [
    "hc-block-people",
    "hc-share-recipient-report-problem",
    "hc-report-security-issue",
    "hc-comments-open-file-thread"
  ],
  "keywords": [
    "signaler un fichier",
    "signaler un abus",
    "signaler un commentaire",
    "signaler un lien partagé",
    "signaler un contenu",
    "signaler un harcèlement",
    "signaler du spam",
    "contenu inapproprié"
  ],
  "sourceRevision": 1,
  "sourceHash": "7c001920aee1a99f59ae4c9588e149237e1ff5518c7f43260924e340c2a019b5"
}
---
Si quelqu’un importe un fichier nuisible dans un espace de travail, écrit un commentaire injurieux ou vous envoie un lien non sollicité, vous pouvez le signaler depuis l’application mobile ou l’application de bureau dosya. Le signalement parvient à notre équipe avec le motif que vous choisissez. Signaler ne masque pas l’élément : bloquez aussi la personne si vous ne voulez plus avoir de ses nouvelles.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/report-content-help-workflow-2026-12-18.webp" data-light-href="/screenshots/report-content-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/report-content-help-workflow-2026-12-18-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/report-content-help-workflow-2026-12-18-dark.webp" type="image/webp" /><img src="/screenshots/report-content-help-workflow-2026-12-18.webp" alt="Quatre volets : ouvrir le menu du fichier d’une autre personne, choisir un motif, ajouter des détails et le message de remerciement après l’envoi." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Un signalement parvient à notre équipe, mais le fichier, le commentaire ou le lien reste en place jusqu’à notre intervention. <a class="workflow-map-full" href="/screenshots/report-content-help-workflow-2026-12-18.webp" data-light-href="/screenshots/report-content-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/report-content-help-workflow-2026-12-18-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Ce que vous pouvez signaler

- **Application mobile :** un fichier ou un dossier ajouté par une autre personne (ouvrez son menu d’actions, ou ouvrez le fichier et utilisez son menu), le commentaire d’une autre personne (le bouton **Autres actions** à côté) et un lien sous **Partagés avec moi** dans l’écran **Partages**.
- **Application de bureau :** un fichier (clic droit dans Fichiers), le commentaire d’une autre personne dans le panneau de détails du fichier (l’icône de drapeau) et un lien dans l’onglet **Partagés avec moi** de la page **Partagés**.

Vous signalez l’élément, pas le compte. Le signalement enregistre qui l’a créé, pour que notre équipe voie la personne derrière. L’application dans le navigateur, sur app.dosya.dev, ne propose pas encore cette action. Si vous avez reçu un lien de partage public, utilisez plutôt **Signaler un abus** en bas de la page de partage.

## Motifs possibles

L’application mobile propose : Contenu illégal, Abus sexuels sur mineurs, Logiciel malveillant, Hameçonnage ou arnaque, Harcèlement ou intimidation, Discours haineux, Contenu sexuel, Informations privées, Violation du droit d’auteur, Spam et Autre motif.

L’application de bureau formule certains motifs autrement, par exemple **Contenu pédopornographique**, **Harcèlement ou menaces**, **Haine ou violence**, **Atteinte à la vie privée** et **Violation du droit d’auteur**. Ils correspondent aux mêmes choix.

## Étapes

1. Trouvez le fichier, le dossier, le commentaire ou le lien partagé à signaler, aux emplacements indiqués ci-dessus.
2. Sélectionnez **Signaler**. L’écran nomme l’élément et indique que notre équipe examine chaque signalement.
3. Sous **Pourquoi signalez-vous ce contenu ?**, choisissez le motif qui correspond le mieux.
4. Dans **Détails (facultatif)**, ajoutez ce qui nous aidera à l’examiner, par exemple où vous l’avez vu ou pourquoi il est nuisible. Vous pouvez écrire jusqu’à 5 000 caractères.
5. Sélectionnez **Envoyer le signalement**.
6. Vérifiez que le message **Merci pour votre signalement. Notre équipe va l’examiner.** s’affiche. Si une erreur apparaît à la place, réessayez un peu plus tard.

## Et ensuite

Votre signalement rejoint la même file que ceux envoyés par le formulaire public de signalement d’abus, avec votre nom et l’adresse e-mail de votre compte. La personne signalée n’est pas informée que vous l’avez signalée. L’application n’affiche pas l’état de votre signalement, mais nous pouvons vous répondre à l’adresse e-mail de votre compte si nous avons besoin de précisions. Vous pouvez envoyer jusqu’à 20 signalements par heure.

Pour une faille de sécurité dans dosya même, suivez plutôt [Signaler une vulnérabilité de sécurité sans risque](/troubleshooting/report-security-issue).

## Résultat attendu

Le message de remerciement s’affiche et vous revenez là où vous étiez. L’élément reste visible jusqu’à ce que notre équipe intervienne. Pour ne plus voir immédiatement les commentaires, partages et invitations de cette personne, [bloquez-la](/account/block-people).

## Guides associés

- [Bloquer ou débloquer une personne](/account/block-people)
- [Signaler un problème d’accès à un lien de partage](/sharing/share-recipient-report-problem)
- [Ouvrir le fil de commentaires d’un fichier](/files/comments-open-file-thread)
