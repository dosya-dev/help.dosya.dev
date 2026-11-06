---
{
  "articleId": "hc-request-uploader-save-receipt",
  "locale": "fr",
  "revision": 1,
  "title": "Conserver le reçu d’un envoi par demande de fichiers",
  "summary": "Conservez le reçu visible, les noms de fichiers, le total en octets, l’heure locale et la référence avant de changer de navigateur ou de perdre l’historique visiteur.",
  "category": "sharing",
  "articleSlug": "request-uploader-save-receipt",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Comportement actuel des sources locales relu le 14/10/2026, sans vérification du déploiement en production. Sources : src/pages/upload-request/[token].astro, apps/api/src/pages/api/upload-request/[token]/files.ts, apps/api/src/lib/upload-request/visitor.ts. Correction ciblée de l’importation automatique vérifiée le 22/10/2026 dans src/pages/upload-request/[token].astro (addFiles, start, render, annulation et reçus), apps/api/src/pages/api/upload-request/[token]/multipart/[sessionId]/abort.ts et tests ciblés des demandes publiques. Les ajouts acceptés démarrent automatiquement, les lignes actives affichent pourcentage et octets, l’annulation retire les lignes actives et Cancel all retire celles en attente. Anciennes captures de préparation et schémas du processus examinés visuellement. Références obsolètes retirées, images conservées limitées à l’état correspondant vérifié. Date de revue globale inchangée. Aucune demande ni importation en production.",
  "related": [
    "hc-request-upload",
    "hc-request-troubleshoot"
  ],
  "keywords": [
    "conserver le reçu d’une demande",
    "processus d’importation par demande de fichiers",
    "aide dosya",
    "partage de fichiers"
  ],
  "sourceRevision": 6,
  "sourceHash": "878430259e7c4f6c807cfe5136995d8c4a6beb2899803bb0013aa07bb0f1ac37"
}
---
dosya affiche un reçu sur la page dès qu’un fichier au moins est reçu. Aucun fichier de reçu n’est téléchargé. Conservez cette trace visible avant de partir si vous avez besoin d’une preuve indépendante.

## Étapes

1. Gardez l’onglet ouvert tant qu’une ligne affiche une progression active en pourcentage et en octets. Les ajouts acceptés lancent l’importation automatiquement, sans bouton Upload final. Attendez une coche de réussite et un enregistrement de réception pour chaque fichier prévu, puis examinez le reçu. Quitter la page pendant le transfert peut faire perdre tout ce qui n’est pas arrivé. Le navigateur peut avertir avant fermeture.
2. Vérifiez chaque fichier sous **Earlier today** ou une autre séparation datée, avec **Received**. Une ligne en échec, en pause ou refusée ne prouve pas la livraison.
3. Lisez le reçu sous le registre. Il indique qui possède les fichiers, totalise les fichiers reçus et leurs octets, indique la date et l’heure locales et les 12 premiers caractères du jeton de demande sous **reference**.
4. Comparez le nombre de fichiers et le total en octets du reçu aux lignes reçues. Un envoi mixte peut annoncer le nombre de fichiers reçus et le nombre de fichiers en échec. Ne conservez la preuve qu’après avoir traité chaque ligne en échec.
5. Capturez l’écran ou imprimez dans un fichier depuis le navigateur pour garder le reçu et les noms. N’incluez ni mot de passe de la demande, ni code e-mail, ni URL privée complète dans une demande d’assistance.
6. Pour revenir plus tard, utilisez le même navigateur ou l’URL destinataire reçue par e-mail. L’identité destinataire fonctionne sur plusieurs appareils. L’historique anonyme dépend d’un cookie visiteur propre à la demande, valable jusqu’à 30 jours.

<figure class="help-screenshot"><a href="/screenshots/request-upload-receipt-2026-10-12.webp"><img src="/screenshots/request-upload-receipt-2026-10-12.webp" alt="Reçu public de demande : confirmation verte de livraison, octets reçus, heure locale et référence courte de la demande." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>La capture vérifiée montre le reçu de livraison correspondant. Elle ne montre pas les commandes actuelles de démarrage automatique et ne prouve pas la réussite des autres lignes. Conservez aussi la liste des noms de fichiers reçus pour un dossier complet. <a href="/screenshots/request-upload-receipt-2026-10-12.webp">Ouvrir la capture en grand</a>.</figcaption></figure>

## Résultat attendu

La preuve conservée contient les noms des fichiers acceptés, le total en octets, l’heure du reçu et la référence courte, sans prétendre que les fichiers refusés ou en échec sont arrivés.

**Le reçu repose sur l’état de la page et le registre serveur des importations précédentes. Ce n’est pas un certificat envoyé par e-mail ou téléchargeable.**
**Retirer une importation précédente supprime définitivement le fichier et rend une place à la demande.**

## Guides associés

- [Importer par une demande de fichiers](/sharing/request-upload)
- [Dépanner une demande](/sharing/troubleshoot-file-request)