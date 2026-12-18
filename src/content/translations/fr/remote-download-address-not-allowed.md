---
{
  "articleId": "hc-remote-download-address-not-allowed",
  "locale": "fr",
  "revision": 2,
  "title": "Comprenez l’erreur « Adresse non autorisée » du téléchargement à distance",
  "summary": "Remplacez l’adresse locale, privée, non HTTPS ou redirigée bloquée par une URL HTTPS publique de fichier, puis vérifiez que dosya accepte la nouvelle tâche de téléchargement.",
  "category": "integrations",
  "articleSlug": "remote-download-address-not-allowed",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "Revue locale le 2026-10-14 du guide « Comprenez l’erreur Adresse non autorisée du téléchargement à distance » face à l’implémentation publiée : `apps/web/src/pages/integrations/remote-download.tsx`, `apps/api/src/lib/ssrf-guard.ts`, `apps/api/src/lib/remote-download/probe.ts`, `apps/api/src/pages/api/remote-downloads/index.ts`. L’interface de production reste routée par `apps/web/src/router.tsx` et les gestionnaires API correspondants. Aucun comportement non publié n’est décrit. Révision du 18/12/2026 pour les limites de téléchargement à distance selon le forfait, dans apps/api/src/lib/remote-download/daily-cap.ts.",
  "related": [
    "hc-remote-download-errors",
    "hc-remote-download-start"
  ],
  "keywords": [
    "téléchargement à distance adresse non autorisée",
    "détails des erreurs de téléchargement à distance",
    "aide dosya",
    "intégration stockage cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "6353497320193fd96ba56c6f91a1b8885fc28249782a2796204ab307bf00a845"
}
---
dosya n’accepte que des sources HTTPS publiques pour les téléchargements côté serveur. La protection refuse les adresses à risque avant de créer une tâche. Le refus apparaît donc dans la notification **Impossible de lancer le téléchargement** avec **This address isn’t allowed**, sans tâche en erreur dans le tableau.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/remote-download-address-not-allowed-help-workflow-2026-10-14.webp" data-light-href="/screenshots/remote-download-address-not-allowed-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/remote-download-address-not-allowed-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/remote-download-address-not-allowed-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/remote-download-address-not-allowed-help-workflow-2026-10-14.webp" alt="Processus en quatre étapes : inspectez l’URL refusée et ses redirections, notez le protocole, l’hôte, le port et l’adresse finale. Écartez les destinations locales et privées : HTTPS public et port 443 requis. Envoyez une seule fois l’URL publique du fichier avec Fetch file et attendez la notification. Exigez Download started comme confirmation et repérez la nouvelle ligne Queued correspondante." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Ce processus explique le refus d’une adresse de téléchargement à distance. Inspectez l’URL refusée et ses redirections, puis notez le protocole, l’hôte, le port et l’adresse finale. Écartez les destinations locales et privées : HTTPS public et port 443 requis. Envoyez une seule fois l’URL publique du fichier avec Récupérer le fichier et attendez la notification. Exigez Téléchargement lancé comme confirmation et repérez la nouvelle ligne Queued correspondante. <a class="workflow-map-full" href="/screenshots/remote-download-address-not-allowed-help-workflow-2026-10-14.webp" data-light-href="/screenshots/remote-download-address-not-allowed-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/remote-download-address-not-allowed-help-workflow-2026-10-14-dark.webp">Agrandir la capture d’écran</a>.</figcaption></figure>

## Avant de commencer

Ouvrez **Intégrations → Téléchargement à distance** dans l’espace de travail voulu. Vous devez en être membre et votre rôle doit autoriser l’ajout de fichiers. Obtenez une URL source dont le propriétaire autorise la récupération par le serveur dosya.

La protection refuse les protocoles autres que HTTPS, les ports explicites autres que `443` et les hôtes `localhost`, `.local` ou `.internal`. En IPv4, elle bloque le bouclage, les adresses privées, la liaison locale, le NAT opérateur, l’origine de dosya et la plage multicast/réservée `224.0.0.0/3`. En IPv6, elle bloque `::`, `::1`, `fc00::/7`, `fe80::/10`, ainsi que les formes IPv4 mappées ou compatibles contenant une IPv4 bloquée. Les réponses DNS sont aussi contrôlées, de même que chaque redirection. Cinq redirections sont autorisées.

## Étapes

1. Copiez l’adresse refusée dans une note privée. Repérez le protocole, le nom d’hôte, le port éventuel et la destination des redirections sans exposer les jetons inclus.
2. Remplacez `http://` par une véritable URL de téléchargement `https://` fournie par le service. Modifier le texte ne suffit pas si cette URL HTTPS se résout toujours vers une adresse bloquée.
3. Retirez tout port autre que 443. Évitez les noms de machines locales, adresses de routeurs, points d’accès cloud privés et URL redirigées vers un réseau interne.
4. Testez la nouvelle URL dans une fenêtre privée. Elle doit renvoyer un fichier public sans VPN, DNS local, cookies ni connexion interactive.
5. Collez-la dans le champ de Téléchargement à distance, gardez la destination voulue et cliquez une fois sur **Récupérer le fichier**.
6. Exigez la notification **Téléchargement lancé** et une nouvelle ligne **Queued**. Si le refus persiste, inspectez chaque redirection au lieu de renvoyer l’URL d’origine en boucle.

<figure class="help-screenshot"><a href="/screenshots/remote-downloads-overview-2026-10-13.webp"><img src="/screenshots/remote-downloads-overview-2026-10-13.webp" alt="Vue d’ensemble de Remote Downloads dans dosya, pour comprendre l’erreur d’adresse non autorisée du téléchargement à distance." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Vue d’ensemble de Remote Downloads dans dosya, pour comprendre l’erreur d’adresse non autorisée du téléchargement à distance. <a href="/screenshots/remote-downloads-overview-2026-10-13.webp">Agrandir la capture d’écran</a>.</figcaption></figure>

## Résultat attendu

dosya accepte la source HTTPS publique et crée une tâche en attente. Vous pouvez fermer le navigateur après la notification de réussite : le transfert s’exécute sur les serveurs dosya.

Un échec de résolution DNS affiche **Couldn’t reach that URL**. Une URL publique redirigée vers une destination privée reste refusée comme adresse à risque. L’essai bloqué ne prend ni une place de tâche active ni une place dans aucun décompte de téléchargements à distance sur 24 heures, car aucune tâche n’a été insérée.

## Guides associés

- [Résolvez les problèmes de téléchargement à distance](/integrations/remote-download-errors)
- [Lancez un téléchargement à distance](/integrations/remote-download-start)
