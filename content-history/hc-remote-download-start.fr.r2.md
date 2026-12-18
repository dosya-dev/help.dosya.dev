---
{
  "articleId": "hc-remote-download-start",
  "locale": "fr",
  "revision": 2,
  "title": "Lancez un téléchargement à distance depuis une URL directe",
  "summary": "Lancez un téléchargement côté serveur depuis l’URL HTTPS directe d’un fichier, choisissez son dossier dosya et résolvez les refus liés aux droits, à la taille, au quota ou à l’URL.",
  "category": "integrations",
  "articleSlug": "remote-download-start",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "Sources vérifiées localement le 2026-10-14 : apps/web/src/pages/integrations/remote-download.tsx, apps/api/src/pages/api/remote-downloads/index.ts, apps/api/src/lib/remote-download/probe.ts, apps/api/src/lib/remote-download/types.ts et apps/api/src/lib/ingest/register.ts. Aucune URL externe ni aucun espace de travail de production n’a été consulté. Révision du 18/12/2026 pour les limites de téléchargement à distance selon le forfait, dans apps/api/src/lib/remote-download/daily-cap.ts.",
  "related": [
    "hc-remote-download",
    "hc-storage-usage"
  ],
  "keywords": [
    "téléchargement à distance URL directe",
    "importation de fichier côté serveur",
    "stockage cloud récupération URL",
    "dosya limites téléchargement à distance"
  ],
  "sourceRevision": 6,
  "sourceHash": "3a8b4cd9b1a7cfdf7b289cfddeceed185d7f0f7173e3bcec9849f7ce5deafb5d"
}
---
Le téléchargement à distance récupère un fichier HTTPS public sur les serveurs dosya et l’enregistre dans le dossier choisi de l’espace de travail. Le transfert n’utilise pas la connexion de votre navigateur. Vous pouvez fermer la page dès que la tâche démarre.

<figure class="help-screenshot"><a href="/screenshots/remote-download-start-help-workflow-2026-10-14.webp"><img src="/screenshots/remote-download-start-help-workflow-2026-10-14.webp" alt="Lancement du téléchargement : URL HTTPS directe du fichier, destination Home ou dossier choisi, bouton Fetch file et tâche en attente." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Envoyez un objet HTTPS directement téléchargeable vers le dossier voulu et vérifiez que dosya crée une tâche en attente côté serveur. <a href="/screenshots/remote-download-start-help-workflow-2026-10-14.webp">Agrandir la capture d’écran</a>.</figcaption></figure>

## Conditions et limites

Votre rôle doit autoriser l’ajout de fichiers à destination. Les membres limités à un dossier doivent rester dans leur sous-arborescence. Le quota de stockage, la taille par fichier, les extensions autorisées ou bloquées et les règles de sauvegarde verrouillée de l’espace de travail s’appliquent avant ou à la fin du transfert.

La source doit être une URL `https` résoluble publiquement qui renvoie les octets du fichier et une taille positive. Les pages de partage Google Drive ou Dropbox sont en HTML et sont refusées. Obtenez une adresse de téléchargement direct. dosya suit au plus **5 redirections** et contrôle chaque destination avec sa protection contre les adresses privées.

Le nombre de tâches possibles dépend du forfait du propriétaire de l’espace de travail. Avec le forfait Free, et avec un forfait payant dont le paiement n’est plus à jour, un espace de travail peut exécuter au plus **3** tâches distantes à la fois et en lancer **20** sur une période glissante de **24 heures**. Les forfaits payants, essais compris, permettent **30** tâches simultanées par espace de travail, sans décompte quotidien par espace de travail. Tous les forfaits comptent aussi les tâches lancées dans l’ensemble des espaces de travail dont un même compte est propriétaire : jusqu’à **1 000** sur 24 heures glissantes, sauf si nous avons convenu d’une autre limite avec vous. Masquer une ancienne ligne ne libère sa place dans aucun des deux décomptes.

Le bandeau en bas de la carte du lien affiche le décompte qui s’applique à vous, par exemple **4 sur 20 au cours des dernières 24 heures**. Un espace de travail Free y voit aussi un lien **Passer au forfait supérieur** tant qu’il reste sous 80 % de sa limite. À partir de 80 % de la limite, le bandeau ajoute **Vous approchez de votre limite quotidienne.** Quand la limite est atteinte, il indique **Limite quotidienne atteinte.** avec **La prochaine place se libère dans** suivi d’une durée, et **Récupérer le fichier** reste désactivé jusque-là. Pendant les téléchargements, la fenêtre de progression de l’élément **Intégrations** de la barre latérale affiche le même décompte.

Les sources gérant les plages d’octets avec un ETag fort peuvent atteindre **1 To**. Sans reprise possible, la limite est de **10 Gio**. Une limite d’espace de travail plus basse peut bloquer le fichier dans les deux cas.

## Étapes

1. Passez à l’espace de travail de destination et ouvrez **Intégrations → Téléchargement à distance**.
2. Collez l’URL directe dans le champ affichant `https://example.com/big-file.zip`.
3. Gardez **Dossier racine** pour la racine de l’espace de travail, ou cliquez sur ce bouton pour ouvrir **Télécharger dans le dossier**. Choisissez un dossier non supprimé et cliquez sur **Sélectionner**.
4. Cliquez sur **Récupérer le fichier**. dosya vérifie d’abord l’URL, la taille annoncée, le type de contenu, la gestion des plages d’octets, le quota et les règles de l’espace de travail.
5. Attendez **Téléchargement lancé**. Le message indique **dosya récupère le fichier pour vous. Vous pouvez fermer cette page.** Une nouvelle ligne apparaît avec l’état **queued**.

<figure class="help-screenshot"><a href="/screenshots/remote-downloads-overview-2026-10-13.webp"><img src="/screenshots/remote-downloads-overview-2026-10-13.webp" alt="Page Remote Downloads de dosya : URL du fichier, destination Home, commande Fetch file et tableau des tâches." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>La page de lancement réunit l’envoi de l’URL, le choix de la destination et l’état initial en attente dans une vue propre à l’espace de travail. <a href="/screenshots/remote-downloads-overview-2026-10-13.webp">Agrandir la capture d’écran</a>.</figcaption></figure>

## Résolvez un refus de lancement

- **Impossible de lancer le téléchargement – You don't have permission to add files** nécessite un changement de rôle ou de destination.
- **That looks like a web page, not a file – paste a direct link to the file itself** indique que la source a renvoyé du HTML.
- **The server didn't report a file size, so this link can't be fetched** indique que dosya n’a pas pu établir la taille positive requise.
- **This address isn't allowed** bloque les destinations réseau privées, de bouclage ou autrement interdites.
- **This file is too large to fetch** indique que le fichier dépasse 1 To avec reprise ou 10 Gio en flux continu.
- **Only 3 downloads can run at once - wait for one to finish** indique la limite simultanée du forfait Free ; avec un forfait payant, le message indique 30. **Daily limit of 20 remote downloads reached** est le décompte par espace de travail du forfait Free et ne disparaît qu’à mesure que les lancements antérieurs sortent de la période glissante d’un jour. **Daily limit of 1,000 remote downloads per account reached** est le décompte à l’échelle du compte, valable pour tous les forfaits.
- **Folder not found in this workspace** indique un dossier de destination obsolète, dans la corbeille ou appartenant à un autre espace de travail.

Le nom enregistré provient de `Content-Disposition` si disponible, sinon de l’URL finale. Il est nettoyé pour former un seul segment de chemin de 200 caractères au plus. Si un fichier non supprimé porte déjà ce nom, un suffixe est ajouté au nouveau, comme `report (2).pdf`. Le fichier existant n’est pas écrasé.

## Résultat attendu

La notification de lancement apparaît. La nouvelle ligne affiche le nom nettoyé, l’état `queued`, zéro octet transféré et la destination choisie dans l’espace de travail. Aucun fichier n’apparaît dans Fichiers avant que le serveur atteigne **Terminé** et enregistre l’objet complet.

## Guides associés

- [Téléchargez un fichier depuis une URL distante](/integrations/remote-download)
- [Comprenez les limites de stockage](/uploading/storage-usage)
