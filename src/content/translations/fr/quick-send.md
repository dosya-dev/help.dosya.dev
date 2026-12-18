---
{
  "articleId": "hc-quick-send",
  "locale": "fr",
  "revision": 1,
  "title": "Envoyer un fichier sans compte avec Quick Send",
  "summary": "Utilisez Quick Send sur dosya.dev/send pour importer un fichier de 1 Go au plus, copier un lien valable six heures, et savoir quand un lien de partage depuis votre compte convient mieux.",
  "category": "sharing",
  "articleSlug": "quick-send",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "Vérification locale dans le code source le 18/12/2026, d’après src/pages/send/index.astro, src/pages/send/[code].astro, src/components/send/{SendWidget,SendLimitsTable}.astro, src/lib/send/{limits,faq}.ts, apps/api/src/lib/send/{limits,ids}.ts, apps/api/src/pages/api/send/init.ts, apps/api/src/pages/api/send/[code]/{complete,download,meta}.ts et apps/api/migrations/0563_quick_send.sql. Les importations, la vérification anti-robot et la limite quotidienne n’ont pas été testées en production.",
  "related": [
    "hc-quick-send-link",
    "hc-create-link",
    "hc-link-expiry",
    "hc-password-link",
    "hc-lan-transfer"
  ],
  "keywords": [
    "quick send",
    "envoyer un fichier sans compte",
    "envoyer un gros fichier gratuitement",
    "importer un fichier anonymement",
    "lien de fichier temporaire",
    "dosya.dev/send",
    "lien d’envoi de fichier sans inscription"
  ],
  "sourceRevision": 1,
  "sourceHash": "f02faf3215025afe047171a3d0470acbaaaa7f2d17be39aa241ecda3a14e07d2"
}
---
Quick Send est une page de dosya.dev qui transforme un fichier en lien de téléchargement, sans compte ni adresse e-mail, ni pour l’expéditeur ni pour le destinataire. Le lien reste valable six heures après la fin de l’importation, puis nous supprimons le fichier. C’est utile pour une transmission ponctuelle, comme une vidéo à faire relire rapidement ou un programme d’installation pour un ami.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/quick-send-help-workflow-2026-12-18.webp" data-light-href="/screenshots/quick-send-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/quick-send-help-workflow-2026-12-18-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/quick-send-help-workflow-2026-12-18-dark.webp" type="image/webp" /><img src="/screenshots/quick-send-help-workflow-2026-12-18.webp" alt="Quatre volets : choisir un fichier sur dosya.dev/send, le pourcentage d’importation, le lien prêt avec Copy link, et l’heure à laquelle le lien cesse de fonctionner." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Un fichier, un lien, six heures. Gardez votre propre copie : un fichier expiré ne peut pas être récupéré. <a class="workflow-map-full" href="/screenshots/quick-send-help-workflow-2026-12-18.webp" data-light-href="/screenshots/quick-send-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/quick-send-help-workflow-2026-12-18-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Les limites

- **Taille du fichier :** un fichier par lien, 1 Go au plus. Pour envoyer un dossier ou plusieurs fichiers, compressez-les d’abord en zip et envoyez le zip.
- **Durée du lien :** six heures, à compter de la fin de l’importation. Cette durée ne peut pas être modifiée.
- **Importations :** cinq fichiers par jour et par connexion. Une connexion partagée, comme le réseau d’un bureau ou une sortie VPN, partage ce quota.
- **Téléchargements :** autant que le destinataire le souhaite tant que le lien est valable.

Quick Send fonctionne de la même façon que vous soyez connecté à dosya ou non. Le fichier ne va dans aucun espace de travail et n’utilise pas votre stockage.

## Étapes

1. Ouvrez [dosya.dev/send](https://dosya.dev/send/) dans n’importe quel navigateur, sur un ordinateur ou un téléphone.
2. Sélectionnez **Choose a file**, ou déposez le fichier dans le cadre.
3. Patientez pendant l’affichage de **One moment…**. Une courte vérification anti-robot s’exécute à ce moment, en général sans énigme à résoudre.
4. Suivez le pourcentage sous **Sending your file…** et gardez l’onglet ouvert jusqu’à la fin.
5. Quand **Your link is ready** apparaît, sélectionnez **Copy link** et collez le lien dans une conversation, un e-mail ou un SMS.
6. Lisez la ligne sous le bouton, qui indique quand le lien cessera de fonctionner, et prévenez le destinataire.

Pour envoyer autre chose, sélectionnez **Send another file**.

## Si l’importation s’arrête

La page indique le problème. **That file is too big** signifie que le fichier dépasse 1 Go. **You have sent 5 files today** indique l’heure à laquelle vous pourrez de nouveau envoyer un fichier. **We could not check you are a person** vous demande de recharger la page et de réessayer. **The upload stopped** signale en général une connexion interrompue : sélectionnez **Try again**. Si vous fermez l’onglet pendant l’importation, elle ne peut pas reprendre : recommencez depuis le début.

## Quand un lien de partage depuis votre compte convient mieux

Quick Send n’a qu’un seul réglage, et c’est voulu. Si vous avez besoin d’un mot de passe, de votre propre date d’expiration, d’une limite de téléchargements, d’un historique des personnes qui ont ouvert le fichier, ou d’envoyer un fichier de plus de 1 Go, importez-le dans votre espace de travail dosya et créez-y un lien de partage. Un compte gratuit inclut 5 Go de stockage. Consultez [Créer un lien de partage de fichier sécurisé](/sharing/create-link).

## Résultat attendu

Vous disposez d’un lien de la forme dosya.dev/send/ suivi d’un code de 12 caractères. En l’ouvrant, on voit le nom du fichier, sa taille, le temps restant et un bouton **Download**. Après six heures, ce même lien affiche **This link no longer works**.

## Guides associés

- [Ouvrir un lien Quick Send, ou réparer un lien qui ne fonctionne pas](/sharing/quick-send-link)
- [Créer un lien de partage de fichier sécurisé](/sharing/create-link)
- [Définir l’expiration d’un lien et vérifier sa date effective](/sharing/link-expiry)
- [Protéger un lien de partage de fichier par mot de passe](/sharing/password-link)
- [Transférer des fichiers sur un réseau local](/sharing/lan-transfer)
