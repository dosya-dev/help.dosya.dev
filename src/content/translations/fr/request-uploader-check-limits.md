---
{
  "articleId": "hc-request-uploader-check-limits",
  "locale": "fr",
  "revision": 1,
  "title": "Vérifier les limites d’une demande de fichiers avant d’importer",
  "summary": "Vérifiez les extensions acceptées, la taille par fichier et les places restantes avant transfert. Reconnaissez les refus de quota ou dus à des importations simultanées.",
  "category": "sharing",
  "articleSlug": "request-uploader-check-limits",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Comportement actuel des sources locales relu le 14/10/2026, sans vérification du déploiement en production. Sources : src/pages/upload-request/[token].astro, apps/api/src/pages/api/upload-request/[token]/upload.ts, apps/api/src/pages/api/upload-request/[token]/multipart/init.ts, apps/api/src/lib/upload-request/guard.ts. Correction ciblée de l’importation automatique vérifiée le 22/10/2026 dans src/pages/upload-request/[token].astro (addFiles, start, render, annulation et reçus), apps/api/src/pages/api/upload-request/[token]/multipart/[sessionId]/abort.ts et tests ciblés des demandes publiques. Les ajouts acceptés démarrent automatiquement, les lignes actives affichent pourcentage et octets, l’annulation retire les lignes actives et Cancel all retire les lignes en attente. Anciennes captures et schémas du processus de préparation examinés visuellement. Références obsolètes retirées ; les images conservées décrivent uniquement l’état correspondant vérifié. Date de revue globale inchangée. Aucune demande ni importation en production.",
  "related": [
    "hc-request-upload",
    "hc-request-troubleshoot"
  ],
  "keywords": [
    "vérifier les limites avant importation",
    "processus d’importation par demande de fichiers",
    "aide dosya",
    "partage de fichiers"
  ],
  "sourceRevision": 6,
  "sourceHash": "bbe21bde82501115a33dda18fde9a7726886a2e7cdd29508dd41c858f435777a"
}
---
La page n’affiche que les limites définies par le propriétaire. Vérifiez **Accepts**, **Per file** et **Slots** avant de choisir des fichiers. Les limites de stockage de l’espace peuvent encore bloquer une sélection conforme.

## Étapes

1. Ouvrez l’URL complète. Si la page affiche **This request has expired**, **This request was closed** ou **No request at this link**, demandez un lien actuel à l’expéditeur avant toute sélection.
2. Lisez les conditions. **Accepts** liste les extensions autorisées, **Per file** plafonne chaque fichier et **Slots** indique les places restantes sur le maximum de la demande.
3. Comparez les extensions sans tenir compte de la casse, point initial inclus. Sans extension, un fichier est refusé si des types sont imposés. Un fichier de zéro octet est toujours refusé.
4. Comparez la taille réelle de chaque fichier à **Per file**, sans additionner plusieurs petits fichiers. Au-delà de 50 Mio, le transfert utilise le mode multipart reprenable par parties de 10 Mio. Le même plafond par fichier s’applique.
5. Ne dépassez pas les places affichées. Ajouter un fichier accepté le compte aussitôt dans le nombre provisoire local et lance l’importation. Une autre personne peut toutefois prendre la dernière place serveur avant sa réservation par votre transfert.
6. Ajoutez uniquement les fichiers à envoyer, puis surveillez chaque ligne. Il n’y a pas de bouton Upload distinct. Les lignes refusées précisent le motif. Le quota de stockage serveur, un nouveau verrouillage de destination ou **This request has reached its file limit.** peut encore bloquer un fichier pourtant valide.

## Résultat attendu

Seuls les fichiers conformes aux extensions, tailles et places affichées entrent dans la file d’importation. Les refus serveur ultérieurs restent visibles sur leurs lignes en échec.

**La page ne peut pas afficher le stockage restant de l’espace du propriétaire. Vous n’avez donc aucun quota chiffré à vérifier avant l’importation.**
**La demande peut se fermer entre le contrôle local et la réception serveur. Le serveur revérifie chaque condition.**

## Guides associés

- [Importer par une demande de fichiers](/sharing/request-upload)
- [Dépanner une demande](/sharing/troubleshoot-file-request)