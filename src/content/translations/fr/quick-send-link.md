---
{
  "articleId": "hc-quick-send-link",
  "locale": "fr",
  "revision": 1,
  "title": "Ouvrir un lien Quick Send, ou réparer un lien qui ne fonctionne pas",
  "summary": "Téléchargez un fichier qu’on vous a envoyé avec Quick Send, lisez le temps restant et découvrez pourquoi un lien Quick Send indique qu’il ne fonctionne plus.",
  "category": "sharing",
  "articleSlug": "quick-send-link",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "Vérification locale dans le code source le 18/12/2026, d’après src/pages/send/[code].astro, src/lib/send/{limits,faq}.ts, apps/api/src/lib/send/{limits,ids,store}.ts, apps/api/src/pages/api/send/[code]/{meta,download,report}.ts et apps/api/migrations/0563_quick_send.sql. Les téléchargements, les reprises de téléchargement et le formulaire de signalement n’ont pas été testés en production.",
  "related": [
    "hc-quick-send",
    "hc-unavailable-link",
    "hc-create-link"
  ],
  "keywords": [
    "lien quick send expiré",
    "this link no longer works",
    "télécharger un fichier quick send",
    "lien dosya.dev/send",
    "code quick send incorrect",
    "signaler un fichier quick send",
    "échec du téléchargement quick send"
  ],
  "sourceRevision": 1,
  "sourceHash": "ff461ccbf74af57d24f314e84afe1385479513e4bf647d6e5b617798dae06b81"
}
---
Quand quelqu’un vous envoie un fichier avec Quick Send, vous recevez un lien qui commence par dosya.dev/send/. Vous n’avez besoin ni d’un compte ni d’une application pour le télécharger. Le lien ne fonctionne que pendant six heures après la fin de l’importation par l’expéditeur : téléchargez donc le fichier peu après l’avoir reçu.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/quick-send-link-help-workflow-2026-12-18.webp" data-light-href="/screenshots/quick-send-link-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/quick-send-link-help-workflow-2026-12-18-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/quick-send-link-help-workflow-2026-12-18-dark.webp" type="image/webp" /><img src="/screenshots/quick-send-link-help-workflow-2026-12-18.webp" alt="Quatre volets : la page Quick Send avec le nom et la taille du fichier, le compte à rebours, le bouton Download et le fichier enregistré dans le dossier de téléchargements." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Le compte à rebours de la page est la seule échéance. Quand il atteint zéro, le fichier disparaît pour tout le monde. <a class="workflow-map-full" href="/screenshots/quick-send-link-help-workflow-2026-12-18.webp" data-light-href="/screenshots/quick-send-link-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/quick-send-link-help-workflow-2026-12-18-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Ce qu’affiche la page

Un lien valide affiche le nom du fichier, sa taille et « available for » suivi des heures et minutes restantes. En dessous se trouve le bouton **Download**. Le fichier est toujours enregistré en téléchargement et ne s’ouvre jamais dans le navigateur. N’ouvrez que les fichiers que vous attendiez.

Vous pouvez télécharger de nouveau le fichier, ou transmettre le lien, autant de fois que vous le souhaitez jusqu’à la fin du délai.

## Étapes

1. Ouvrez le lien exactement tel que vous l’avez reçu, sans ajouter ni retirer de caractères.
2. Comparez le nom et la taille du fichier avec ce que l’expéditeur vous a indiqué.
3. Notez le temps restant à côté de « available for ».
4. Sélectionnez **Download** et choisissez l’emplacement d’enregistrement si votre navigateur le demande.
5. Attendez que votre navigateur termine le téléchargement, puis ouvrez le fichier depuis votre dossier de téléchargements.
6. Si le fichier semble incorrect ou dangereux, ouvrez **Report this file**, choisissez un motif et sélectionnez **Send report**.

## Quand la page indique This link no longer works

Tous les problèmes affichent le même message, **This link no longer works** : la page ne peut donc pas vous dire lequel s’est produit. Les causes habituelles :

- **Les six heures sont écoulées.** Nous supprimons le fichier peu après l’expiration du lien et ne pouvons pas le restaurer. Demandez à l’expéditeur de le renvoyer.
- **Le code est incorrect.** Un code comporte 12 caractères : des lettres minuscules et les chiffres de 2 à 9. Il ne contient jamais 0, 1, o, l ni i. Un code recopié depuis une capture d’écran ou dicté à voix haute est facile à mal saisir : demandez le lien sous forme de texte.
- **L’importation n’a jamais abouti.** Si l’expéditeur a fermé l’onglet trop tôt, aucun lien n’a été créé.
- **Le fichier a été signalé ou retiré.** Quand plusieurs personnes différentes signalent un fichier, le lien cesse de fonctionner le temps que nous l’examinions.

## Problèmes de téléchargement

Si un gros téléchargement s’arrête en cours de route, relancez-le. Les gestionnaires de téléchargement qui reprennent là où ils s’étaient arrêtés sont pris en charge. Demander le fichier de nombreuses fois en une minute depuis une même connexion entraîne une courte attente avant l’essai suivant. Quand le compte à rebours atteint zéro, la page se recharge et le lien cesse de fonctionner : lancez donc un gros téléchargement bien avant.

## Résultat attendu

Le fichier se trouve dans votre dossier de téléchargements sous le nom affiché sur la page, et sa taille correspond à celle indiquée par la page.

## Guides associés

- [Envoyer un fichier sans compte avec Quick Send](/sharing/quick-send)
- [Résoudre un problème de lien de partage indisponible](/sharing/unavailable-link)
- [Créer un lien de partage de fichier sécurisé](/sharing/create-link)
